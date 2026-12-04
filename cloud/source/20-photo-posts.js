/** Postagens de fotos (galeria contextual) — atleta, time, lenda, evento/confronto */

const PHOTO_POST_CLASS = 'PhotoPost';
const PHOTO_REACTION_CLASS = 'PhotoReaction';
const PHOTO_COMMENT_CLASS = 'PhotoComment';
const PHOTO_REACTION_KINDS = new Set(['like', 'gol', 'garra', 'risada']);
const PHOTO_CAPTION_MAX = 280;
const PHOTO_COMMENT_MAX = 280;
const PHOTO_SUBJECT_KINDS = new Set([
  'event',
  'athlete_user',
  'amateur_team',
  'legend_athlete',
  'legend_team',
]);

const PHOTO_POST_LIMITS = {
  event: 120,
  athlete_user: 40,
  amateur_team: 30,
  legend_athlete: 10,
  legend_team: 10,
};

function normalizePhotoSubjectKind(value) {
  const kind = String(value || '').trim();
  if (!PHOTO_SUBJECT_KINDS.has(kind)) {
    throw new Parse.Error(Parse.Error.INVALID_QUERY, 'Tipo de galeria invalido.');
  }
  return kind;
}

function assertPhotoPublicUrl(url, label) {
  const value = String(url || '').trim();
  if (!/^https?:\/\//i.test(value)) {
    throw new Parse.Error(
      Parse.Error.INVALID_QUERY,
      `${label} deve ser uma URL publica (http ou https). Envie a foto novamente.`
    );
  }
  return value;
}

function trimPhotoCaption(value) {
  return String(value || '').trim().slice(0, PHOTO_CAPTION_MAX);
}

function personDisplayFromUser(user) {
  if (!user || !user.get) {
    return { name: 'Usuario', avatarUrl: undefined };
  }
  const name =
    user.get('apelido') ||
    user.get('name') ||
    user.getUsername() ||
    'Usuario';
  let avatarUrl = String(user.get('avatarUrl') || '').trim() || undefined;
  const avatar = user.get('avatar');
  if (!avatarUrl && avatar && typeof avatar.url === 'function') {
    avatarUrl = avatar.url();
  }
  return { name, avatarUrl };
}

function emptyPhotoReactionCounts() {
  return { like: 0, gol: 0, garra: 0, risada: 0 };
}

function normalizePhotoReactionKind(value) {
  if (value == null) return null;
  const reaction = String(value).trim();
  if (!reaction) return null;
  if (!PHOTO_REACTION_KINDS.has(reaction)) {
    throw new Parse.Error(Parse.Error.INVALID_QUERY, 'Reacao invalida.');
  }
  return reaction;
}

async function attachPhotoReactionsToPosts(posts, user) {
  const postIds = posts.map((p) => p.objectId).filter(Boolean);
  if (!postIds.length) {
    return posts;
  }
  const countsByPost = {};
  const myByPost = {};
  for (const id of postIds) {
    countsByPost[id] = emptyPhotoReactionCounts();
    myByPost[id] = null;
  }
  const reactions = await new Parse.Query(PHOTO_REACTION_CLASS)
    .containedIn('photoPostId', postIds)
    .limit(Math.min(postIds.length * 200, 5000))
    .find({ useMasterKey: true });
  const userId = user && user.id ? user.id : '';
  for (const row of reactions) {
    const postId =
      String(row.get('photoPostId') || '').trim() ||
      (row.get('photoPost') && row.get('photoPost').id ? row.get('photoPost').id : '');
    const kind = row.get('reaction');
    if (!postId || !PHOTO_REACTION_KINDS.has(kind) || !countsByPost[postId]) {
      continue;
    }
    countsByPost[postId][kind] += 1;
    if (userId && String(row.get('userId') || '') === userId) {
      myByPost[postId] = kind;
    }
  }
  return posts.map((p) => ({
    ...p,
    reactionCounts: countsByPost[p.objectId] || emptyPhotoReactionCounts(),
    myReaction: myByPost[p.objectId] ?? null,
  }));
}

async function reactionTotalsForPhotoPost(photoPostId, userId) {
  const reactions = await new Parse.Query(PHOTO_REACTION_CLASS)
    .equalTo('photoPostId', photoPostId)
    .limit(5000)
    .find({ useMasterKey: true });
  const reactionCounts = emptyPhotoReactionCounts();
  let myReaction = null;
  for (const row of reactions) {
    const kind = row.get('reaction');
    if (!PHOTO_REACTION_KINDS.has(kind)) continue;
    reactionCounts[kind] += 1;
    if (userId && String(row.get('userId') || '') === userId) {
      myReaction = kind;
    }
  }
  return { reactionCounts, myReaction };
}

function photoPostEventId(postOrRow) {
  if (postOrRow && typeof postOrRow.get === 'function') {
    const fromPointer =
      postOrRow.get('event') && postOrRow.get('event').id ? postOrRow.get('event').id : '';
    return (
      String(postOrRow.get('eventId') || '').trim() ||
      fromPointer ||
      (postOrRow.get('subjectKind') === 'event' ? String(postOrRow.get('subjectId') || '').trim() : '')
    );
  }
  return (
    String((postOrRow && postOrRow.eventId) || '').trim() ||
    (postOrRow && postOrRow.subjectKind === 'event' ? String(postOrRow.subjectId || '').trim() : '')
  );
}

async function assertCanInteractWithPhoto(post, user) {
  if (post.get('subjectKind') !== 'event') return;
  const eventId = photoPostEventId(post);
  if (!eventId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Evento da foto nao encontrado.');
  }
  await assertEffectivelyConfirmedOnEvent(user, eventId);
}

async function viewerCanReactToMappedPost(mapped, user, cache) {
  if (!user) return false;
  if (!mapped || mapped.subjectKind !== 'event') return !!user;
  const eventId = photoPostEventId(mapped);
  if (!eventId) return false;
  if (cache.has(eventId)) return cache.get(eventId);
  let ok = false;
  try {
    await assertEffectivelyConfirmedOnEvent(user, eventId);
    ok = true;
  } catch (error) {
    if (!(error && error.code === Parse.Error.OPERATION_FORBIDDEN)) throw error;
  }
  cache.set(eventId, ok);
  return ok;
}

function mapPhotoCommentRow(row) {
  const author = row.get('author');
  return {
    objectId: row.id,
    photoPostId: String(row.get('photoPostId') || ''),
    authorId: author && author.id ? author.id : String(row.get('authorId') || ''),
    authorName: row.get('authorName') || personDisplayFromUser(author).name,
    text: String(row.get('text') || ''),
    createdAt: row.get('createdAt') ? row.get('createdAt').toISOString() : null,
  };
}

async function attachPhotoCommentsToPosts(posts) {
  const ids = posts.map((p) => p.objectId).filter(Boolean);
  if (!ids.length) return posts;
  const rows = await new Parse.Query(PHOTO_COMMENT_CLASS)
    .containedIn('photoPostId', ids)
    .descending('createdAt')
    .limit(Math.min(ids.length * 30, 500))
    .find({ useMasterKey: true });
  const byPost = {};
  for (const row of rows) {
    const postId = String(row.get('photoPostId') || '');
    if (!postId) continue;
    if (!byPost[postId]) byPost[postId] = [];
    if (byPost[postId].length >= 30) continue;
    byPost[postId].push(mapPhotoCommentRow(row));
  }
  return posts.map((p) => ({
    ...p,
    comments: (byPost[p.objectId] || []).slice().reverse(),
  }));
}

async function omitPhotoPostsReportedByUser(posts, user) {
  if (!user || !posts.length) return posts;
  const ids = posts.map((p) => p.objectId).filter(Boolean);
  if (!ids.length) return posts;
  const reports = await new Parse.Query('ContentReport')
    .equalTo('subjectKind', 'photo_post')
    .equalTo('reporter', user)
    .containedIn('subjectId', ids)
    .limit(ids.length)
    .find({ useMasterKey: true });
  const hidden = new Set(reports.map((row) => String(row.get('subjectId') || '')));
  if (!hidden.size) return posts;
  return posts.filter((p) => !hidden.has(p.objectId));
}

async function decoratePhotoSocial(posts, user) {
  const withReactions = await attachPhotoReactionsToPosts(posts, user);
  const withComments = await attachPhotoCommentsToPosts(withReactions);
  const cache = new Map();
  const out = [];
  for (const post of withComments) {
    out.push({
      ...post,
      canReact: await viewerCanReactToMappedPost(post, user, cache),
    });
  }
  return out;
}

function mapPhotoPostRow(row) {
  const author = row.get('author');
  const event = row.get('event');
  return {
    objectId: row.id,
    subjectKind: row.get('subjectKind') || '',
    subjectId: row.get('subjectId') || '',
    eventId: event && event.id ? event.id : row.get('eventId') || '',
    imageUrl: row.get('imageUrl') || '',
    caption: row.get('caption') || '',
    authorId: author && author.id ? author.id : '',
    authorName: row.get('authorName') || personDisplayFromUser(author).name,
    authorAvatarUrl: row.get('authorAvatarUrl') || personDisplayFromUser(author).avatarUrl,
    createdAt: row.get('createdAt') ? row.get('createdAt').toISOString() : null,
  };
}

async function countPhotoPosts(subjectKind, subjectId) {
  return new Parse.Query(PHOTO_POST_CLASS)
    .equalTo('subjectKind', subjectKind)
    .equalTo('subjectId', subjectId)
    .count({ useMasterKey: true });
}

async function assertEffectivelyConfirmedOnEvent(user, eventId) {
  const event = await new Parse.Query('Event').get(eventId, { useMasterKey: true });
  const registration = await new Parse.Query('EventRegistration')
    .equalTo('event', event)
    .equalTo('user', user)
    .first({ useMasterKey: true });
  if (!registration) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Inscricao no evento obrigatoria.');
  }
  const fee = Number(event.get('participationFee') || 0);
  const ok =
    typeof computeRegistrationEffectiveConfirmation === 'function'
      ? computeRegistrationEffectiveConfirmation(registration, fee)
      : !!registration.get('isEffectivelyConfirmed');
  if (!ok) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Participacao ainda nao confirmada.');
  }
  return { event, registration };
}

async function userAccountIsRestricted(user) {
  if (!user || !user.id) return false;
  if (user.get && user.get('restricted') === true) return true;
  const fresh = await new Parse.Query(Parse.User).get(user.id, { useMasterKey: true });
  return fresh.get('restricted') === true;
}

async function userCanPostPhoto(subjectKind, subjectId, user) {
  if (!user) return false;
  if (await userAccountIsRestricted(user)) return false;
  try {
    if (subjectKind === 'event') {
      await assertEffectivelyConfirmedOnEvent(user, subjectId);
      return true;
    }
    if (subjectKind === 'athlete_user') {
      return String(subjectId) === String(user.id);
    }
    if (subjectKind === 'amateur_team') {
      await assertTeamPresident(subjectId, user);
      return true;
    }
    if (subjectKind === 'legend_athlete') {
      const row = await new Parse.Query('AmateurLegendAthlete').get(subjectId, {
        useMasterKey: true,
      });
      assertLegendRegisteredBy(row, user);
      return true;
    }
    if (subjectKind === 'legend_team') {
      const row = await new Parse.Query('AmateurLegendTeam').get(subjectId, {
        useMasterKey: true,
      });
      assertLegendRegisteredBy(row, user);
      return true;
    }
  } catch (error) {
    if (error && error.code === Parse.Error.OPERATION_FORBIDDEN) {
      return false;
    }
    throw error;
  }
  return false;
}

async function assertCanCreatePhotoPost(subjectKind, subjectId, user) {
  const allowed = await userCanPostPhoto(subjectKind, subjectId, user);
  if (!allowed) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Sem permissao para publicar nesta galeria.');
  }
}

async function assertCanDeletePhotoPost(row, user) {
  const author = row.get('author');
  if (author && author.id === user.id) {
    return;
  }
  const kind = row.get('subjectKind');
  const subjectId = String(row.get('subjectId') || '').trim();
  if (kind === 'amateur_team' && subjectId) {
    await assertTeamPresident(subjectId, user);
    return;
  }
  if (kind === 'legend_athlete' && subjectId) {
    const legend = await new Parse.Query('AmateurLegendAthlete').get(subjectId, {
      useMasterKey: true,
    });
    assertLegendRegisteredBy(legend, user);
    return;
  }
  if (kind === 'legend_team' && subjectId) {
    const legend = await new Parse.Query('AmateurLegendTeam').get(subjectId, {
      useMasterKey: true,
    });
    assertLegendRegisteredBy(legend, user);
    return;
  }
  if (kind === 'event') {
    const authorId = author && author.id ? author.id : '';
    if (authorId === user.id) {
      return;
    }
  }
  throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Sem permissao para remover esta foto.');
}

Parse.Cloud.define('createPhotoPost', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const subjectKind = normalizePhotoSubjectKind(request.params.subjectKind);
  const subjectId = String(request.params.subjectId || '').trim();
  if (!subjectId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe o alvo da galeria.');
  }
  const imageUrl = assertPhotoPublicUrl(request.params.imageUrl, 'Foto');
  let caption = trimPhotoCaption(request.params.caption);
  if (caption) {
    if (typeof assertTextDiscipline === 'function') {
      assertTextDiscipline(caption, 'photo_caption');
    } else if (typeof assertCommentDiscipline === 'function') {
      assertCommentDiscipline(caption);
    }
  }

  await assertCanCreatePhotoPost(subjectKind, subjectId, user);

  const limit = PHOTO_POST_LIMITS[subjectKind] || 40;
  const count = await countPhotoPosts(subjectKind, subjectId);
  if (count >= limit) {
    throw new Parse.Error(
      Parse.Error.VALIDATION_ERROR,
      `Limite de ${limit} fotos nesta galeria. Remova uma publicacao antiga.`
    );
  }

  const row = new Parse.Object(PHOTO_POST_CLASS);
  row.set('author', user);
  row.set('subjectKind', subjectKind);
  row.set('subjectId', subjectId);
  row.set('imageUrl', imageUrl);
  row.set('caption', caption);
  const display = personDisplayFromUser(user);
  row.set('authorName', display.name);
  if (display.avatarUrl) {
    row.set('authorAvatarUrl', display.avatarUrl);
  }

  if (subjectKind === 'event') {
    const { event, registration } = await assertEffectivelyConfirmedOnEvent(user, subjectId);
    row.set('event', event);
    row.set('eventId', event.id);
    const regApelido = registration.get('apelido');
    if (regApelido && String(regApelido).trim()) {
      row.set('authorName', String(regApelido).trim());
    }
    const regAvatar = registration.get('avatarUrl');
    if (regAvatar && String(regAvatar).trim()) {
      row.set('authorAvatarUrl', String(regAvatar).trim());
    }
  } else if (request.params.eventId) {
    const eventId = String(request.params.eventId || '').trim();
    if (eventId) {
      row.set('event', Parse.Object.extend('Event').createWithoutData(eventId));
      row.set('eventId', eventId);
    }
  }

  const moderationStatus =
    typeof defaultPhotoModerationStatusForUser === 'function'
      ? defaultPhotoModerationStatusForUser(user)
      : 'approved';
  row.set('moderationStatus', moderationStatus);

  await row.save(null, { useMasterKey: true });
  return { ok: true, post: mapPhotoPostRow(row) };
});

Parse.Cloud.define('listPhotoPosts', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const subjectKind = normalizePhotoSubjectKind(request.params.subjectKind);
  const subjectId = String(request.params.subjectId || '').trim();
  if (!subjectId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe o alvo da galeria.');
  }
  const limit = Math.min(Math.max(Number(request.params.limit) || 40, 1), 80);
  const includeEventPhotos =
    subjectKind === 'athlete_user' && request.params.includeEventPhotos === true;

  const posts = [];

  const direct = await new Parse.Query(PHOTO_POST_CLASS)
    .equalTo('subjectKind', subjectKind)
    .equalTo('subjectId', subjectId)
    .descending('createdAt')
    .limit(limit)
    .find({ useMasterKey: true });
  posts.push(...direct.map(mapPhotoPostRow));

  if (includeEventPhotos) {
    const targetUser = Parse.User.createWithoutData(subjectId);
    const regByUser = new Parse.Query('EventRegistration').equalTo('user', targetUser);
    const regByParticipant = new Parse.Query('EventRegistration').equalTo(
      'participantUserId',
      subjectId
    );
    const registrations = await Parse.Query.or(regByUser, regByParticipant)
      .limit(500)
      .find({ useMasterKey: true });
    const eventIds = new Set();
    for (const reg of registrations) {
      const event = reg.get('event');
      if (event && event.id) eventIds.add(event.id);
    }
    if (eventIds.size) {
      const eventPosts = await new Parse.Query(PHOTO_POST_CLASS)
        .equalTo('subjectKind', 'event')
        .containedIn('subjectId', Array.from(eventIds).slice(0, 80))
        .descending('createdAt')
        .limit(40)
        .find({ useMasterKey: true });
      const seen = new Set(posts.map((p) => p.objectId));
      for (const row of eventPosts) {
        const mapped = mapPhotoPostRow(row);
        if (seen.has(mapped.objectId)) continue;
        seen.add(mapped.objectId);
        posts.push(mapped);
      }
      posts.sort((a, b) => {
        const ta = a.createdAt ? Date.parse(a.createdAt) : 0;
        const tb = b.createdAt ? Date.parse(b.createdAt) : 0;
        return tb - ta;
      });
    }
  }

  const trimmed = posts.slice(0, limit);
  const visible = await omitPhotoPostsReportedByUser(trimmed, user);
  const enriched = await decoratePhotoSocial(visible, user);
  const canPost = await userCanPostPhoto(subjectKind, subjectId, user);
  const canReact =
    subjectKind === 'event' ? await userCanPostPhoto('event', subjectId, user) : !!user;
  return {
    ok: true,
    subjectKind,
    subjectId,
    posts: enriched,
    canPost,
    canReact,
  };
});

Parse.Cloud.define('setPhotoReaction', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const photoPostId = String(request.params.photoPostId || '').trim();
  if (!photoPostId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a foto.');
  }
  const reaction = normalizePhotoReactionKind(request.params.reaction);

  const post = await new Parse.Query(PHOTO_POST_CLASS).get(photoPostId, { useMasterKey: true });
  await assertCanInteractWithPhoto(post, user);
  const subjectKind = post.get('subjectKind') || '';
  const eventId = photoPostEventId(post);

  const existing = await new Parse.Query(PHOTO_REACTION_CLASS)
    .equalTo('photoPostId', photoPostId)
    .equalTo('userId', user.id)
    .first({ useMasterKey: true });

  if (!reaction) {
    if (existing) {
      await existing.destroy({ useMasterKey: true });
    }
  } else if (existing) {
    const current = existing.get('reaction');
    if (current === reaction) {
      await existing.destroy({ useMasterKey: true });
    } else {
      existing.set('reaction', reaction);
      await existing.save(null, { useMasterKey: true });
    }
  } else {
    const row = new Parse.Object(PHOTO_REACTION_CLASS);
    row.set('photoPost', post);
    row.set('photoPostId', photoPostId);
    row.set('user', user);
    row.set('userId', user.id);
    if (subjectKind === 'event' && eventId) {
      row.set('event', post.get('event') || Parse.Object.extend('Event').createWithoutData(eventId));
      row.set('eventId', eventId);
    }
    row.set('reaction', reaction);
    row.set('subjectKind', subjectKind);
    await row.save(null, { useMasterKey: true });
  }

  const totals = await reactionTotalsForPhotoPost(photoPostId, user.id);
  return {
    ok: true,
    photoPostId,
    myReaction: totals.myReaction,
    reactionCounts: totals.reactionCounts,
  };
});

Parse.Cloud.define('addPhotoComment', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const photoPostId = String(request.params.photoPostId || '').trim();
  const text = String(request.params.text || '').trim().slice(0, PHOTO_COMMENT_MAX);
  if (!photoPostId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a foto.');
  }
  if (!text) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Escreva um comentario.');
  }
  if (await userAccountIsRestricted(user)) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Conta restrita nao pode comentar.');
  }
  if (typeof assertTextDiscipline === 'function') {
    assertTextDiscipline(text, 'photo_comment');
  } else if (typeof assertCommentDiscipline === 'function') {
    assertCommentDiscipline(text);
  }
  const post = await new Parse.Query(PHOTO_POST_CLASS).get(photoPostId, { useMasterKey: true });
  await assertCanInteractWithPhoto(post, user);
  const display = personDisplayFromUser(user);
  const row = new Parse.Object(PHOTO_COMMENT_CLASS);
  row.set('photoPost', post);
  row.set('photoPostId', photoPostId);
  row.set('author', user);
  row.set('authorId', user.id);
  row.set('authorName', display.name);
  row.set('text', text);
  row.set('subjectKind', post.get('subjectKind') || '');
  await row.save(null, { useMasterKey: true });
  return { ok: true, comment: mapPhotoCommentRow(row) };
});

Parse.Cloud.define('deletePhotoComment', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const commentId = String(request.params.commentId || '').trim();
  if (!commentId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe o comentario.');
  }
  const row = await new Parse.Query(PHOTO_COMMENT_CLASS).include('author').get(commentId, {
    useMasterKey: true,
  });
  const author = row.get('author');
  const authorId = author && author.id ? author.id : String(row.get('authorId') || '');
  if (authorId !== user.id) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Sem permissao para remover este comentario.');
  }
  await row.destroy({ useMasterKey: true });
  return { ok: true };
});

Parse.Cloud.define('deletePhotoPost', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const postId = String(request.params.postId || '').trim();
  if (!postId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a foto.');
  }
  const row = await new Parse.Query(PHOTO_POST_CLASS).include('author').get(postId, {
    useMasterKey: true,
  });
  await assertCanDeletePhotoPost(row, user);
  await row.destroy({ useMasterKey: true });
  return { ok: true };
});

Parse.Cloud.define('configurePhotoPostClassPermissions', async (request) => {
  if (!request.master && !request.user) {
    throw new Parse.Error(
      Parse.Error.OPERATION_FORBIDDEN,
      'Faca login no app ou chame com Master Key / REST API Key.'
    );
  }

  const authRead = { requiresAuthentication: true };
  const authAddField = { requiresAuthentication: true };
  const cloudOnlyWrite = {
    find: authRead,
    get: authRead,
    count: authRead,
    create: {},
    update: {},
    delete: {},
    addField: authAddField,
    protectedFields: {},
  };

  const created = [];
  const updated = [];
  const schema = new Parse.Schema(PHOTO_POST_CLASS);
  schema.setCLP(cloudOnlyWrite);
  try {
    await schema.update();
    updated.push(PHOTO_POST_CLASS);
  } catch {
    await schema.save();
    created.push(PHOTO_POST_CLASS);
  }

  const reactionClp = {
    find: {},
    get: {},
    count: {},
    create: {},
    update: {},
    delete: {},
    addField: {},
    protectedFields: {},
  };
  const reactionSchema = new Parse.Schema(PHOTO_REACTION_CLASS);
  reactionSchema.setCLP(reactionClp);
  try {
    await reactionSchema.update();
    updated.push(PHOTO_REACTION_CLASS);
  } catch {
    await reactionSchema.save();
    created.push(PHOTO_REACTION_CLASS);
  }

  const commentSchema = new Parse.Schema(PHOTO_COMMENT_CLASS);
  commentSchema.setCLP(reactionClp);
  try {
    await commentSchema.update();
    updated.push(PHOTO_COMMENT_CLASS);
  } catch {
    await commentSchema.save();
    created.push(PHOTO_COMMENT_CLASS);
  }

  return { ok: true, classes: 3, created, updated };
});