/**
 * Moderação de texto e denúncias de conteúdo (fase 1 — regras/listas, sem API de imagem).
 */

const CONTENT_REPORT_CLASS = 'ContentReport';
const NEW_ACCOUNT_PHOTO_MODERATION_DAYS = 7;

/** Termos adicionais (grooming / explícitos) além de 01b-comment-discipline.js */
const TEXT_DISCIPLINE_EXTRA_TERMS = [
  'nudez infantil',
  'pornografia infantil',
  'menor de idade',
  'só menor',
  'vc e menor',
  'voce e menor',
  'manda nude',
  'foto pelada',
  'foto intima',
];

function assertTextDiscipline(text, context) {
  const raw = String(text || '').trim();
  if (!raw) return;
  if (typeof assertCommentDiscipline === 'function') {
    assertCommentDiscipline(raw);
  }
  const normalized =
    typeof normalizeCommentDisciplineText === 'function'
      ? normalizeCommentDisciplineText(raw)
      : raw.toLowerCase();
  for (const term of TEXT_DISCIPLINE_EXTRA_TERMS) {
    const needle =
      typeof normalizeCommentDisciplineText === 'function'
        ? normalizeCommentDisciplineText(term)
        : term;
    if (needle && normalized.includes(needle)) {
      throw new Parse.Error(
        Parse.Error.VALIDATION_ERROR,
        'Texto fora das normas do app (proteção de menores e comunicação saudável).'
      );
    }
  }
}

function isNewAppAccountForModeration(user) {
  if (!user || !user.get) return false;
  const createdAt = user.get('createdAt') || user.createdAt;
  if (!(createdAt instanceof Date)) return false;
  const ageMs = Date.now() - createdAt.getTime();
  return ageMs < NEW_ACCOUNT_PHOTO_MODERATION_DAYS * 24 * 60 * 60 * 1000;
}

function defaultPhotoModerationStatusForUser(user) {
  return isNewAppAccountForModeration(user) ? 'pending' : 'approved';
}

Parse.Cloud.define('reportPhotoPost', async (request) => {
  const user = request.user;
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const photoPostId = request.params.photoPostId ? String(request.params.photoPostId) : '';
  const reason = String(request.params.reason || '').trim().slice(0, 500);
  if (!photoPostId) {
    throw new Parse.Error(Parse.Error.INVALID_QUERY, 'photoPostId obrigatorio.');
  }

  const post = await new Parse.Query('PhotoPost').get(photoPostId, {
    useMasterKey: true,
  });
  if (!post) {
    throw new Parse.Error(Parse.Error.OBJECT_NOT_FOUND, 'Publicacao nao encontrada.');
  }

  const existing = await new Parse.Query(CONTENT_REPORT_CLASS)
    .equalTo('subjectKind', 'photo_post')
    .equalTo('subjectId', photoPostId)
    .equalTo('reporter', user)
    .equalTo('status', 'open')
    .first({ useMasterKey: true });
  if (existing) {
    return { ok: true, objectId: existing.id, duplicate: true };
  }

  const report = new Parse.Object(CONTENT_REPORT_CLASS);
  report.set('subjectKind', 'photo_post');
  report.set('subjectId', photoPostId);
  report.set('reporter', user);
  report.set('reason', reason);
  report.set('status', 'open');
  const author = post.get('author');
  if (author && author.id) {
    report.set('author', author);
    report.set('authorId', author.id);
  }
  const acl = new Parse.ACL();
  acl.setPublicReadAccess(false);
  acl.setPublicWriteAccess(false);
  acl.setReadAccess(user.id, true);
  report.setACL(acl);
  await report.save(null, { useMasterKey: true });
  await notifyPlatformModeratorsOfReport(report.id);

  return { ok: true, objectId: report.id };
});

async function assertPlatformModerator(user) {
  if (!user) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Faca login.');
  }
  const fresh = await new Parse.Query(Parse.User).get(user.id, { useMasterKey: true });
  if (fresh.get('platformModerator') !== true) {
    throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, 'Somente moderadores da plataforma.');
  }
  return fresh;
}

async function listPlatformModeratorIds() {
  const rows = await new Parse.Query(Parse.User)
    .equalTo('platformModerator', true)
    .select(['objectId'])
    .limit(50)
    .find({ useMasterKey: true });
  return rows.map((row) => row.id).filter(Boolean);
}

async function notifyPlatformModeratorsOfReport(reportId) {
  const ids = await listPlatformModeratorIds();
  if (!ids.length) {
    console.warn('reportPhotoPost: nenhum platformModerator marcado.');
    return;
  }
  const title = 'Denúncia de foto';
  const body = 'Há uma denúncia de foto para analisar.';
  const actionRoute = '/moderation';
  if (typeof createAppMessages === 'function') {
    await createAppMessages(ids, {
      kind: 'content_report',
      title,
      body,
      relatedClass: 'ContentReport',
      relatedId: reportId,
      actionRoute,
    });
  }
  if (typeof sendPushToUsers === 'function') {
    await sendPushToUsers(
      ids,
      { title, alert: body, data: { actionRoute } },
      { throwOnError: false }
    );
  }
}

function moderationPersonName(user) {
  if (!user || !user.get) return '';
  return (
    String(user.get('apelido') || '').trim() ||
    String(user.get('name') || '').trim() ||
    String(user.get('username') || '').trim()
  );
}

async function loadOpenPhotoReport(reportId) {
  const report = await new Parse.Query(CONTENT_REPORT_CLASS).include('reporter').get(reportId, {
    useMasterKey: true,
  });
  if (report.get('subjectKind') !== 'photo_post') {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Denuncia nao e de foto.');
  }
  if (report.get('status') !== 'open') {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Denuncia ja tratada.');
  }
  return report;
}

Parse.Cloud.define('getMyModerationAccess', async (request) => {
  const user = request.user;
  if (!user) {
    return { ok: true, moderator: false };
  }
  const fresh = await new Parse.Query(Parse.User).get(user.id, { useMasterKey: true });
  return { ok: true, moderator: fresh.get('platformModerator') === true };
});

Parse.Cloud.define('listOpenContentReports', async (request) => {
  await assertPlatformModerator(request.user);
  const reports = await new Parse.Query(CONTENT_REPORT_CLASS)
    .equalTo('subjectKind', 'photo_post')
    .equalTo('status', 'open')
    .include('reporter')
    .descending('createdAt')
    .limit(40)
    .find({ useMasterKey: true });
  const items = [];
  for (const report of reports) {
    const photoPostId = String(report.get('subjectId') || '').trim();
    let post = null;
    if (photoPostId) {
      try {
        post = await new Parse.Query('PhotoPost').include('author').get(photoPostId, {
          useMasterKey: true,
        });
      } catch {
        post = null;
      }
    }
    const author = post ? post.get('author') : null;
    const reporter = report.get('reporter');
    items.push({
      reportId: report.id,
      photoPostId,
      createdAt: report.get('createdAt') ? report.get('createdAt').toISOString() : null,
      imageUrl: post ? String(post.get('imageUrl') || '') : '',
      caption: post ? String(post.get('caption') || '') : '',
      authorId: author && author.id ? author.id : String(report.get('authorId') || ''),
      authorName: post
        ? String(post.get('authorName') || moderationPersonName(author) || '')
        : '',
      reporterName: moderationPersonName(reporter),
      photoMissing: !post,
    });
  }
  return { ok: true, reports: items };
});

Parse.Cloud.define('removeReportedPhoto', async (request) => {
  await assertPlatformModerator(request.user);
  const reportId = String(request.params.reportId || '').trim();
  if (!reportId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a denuncia.');
  }
  const report = await loadOpenPhotoReport(reportId);
  const photoPostId = String(report.get('subjectId') || '').trim();
  if (photoPostId) {
    try {
      const post = await new Parse.Query('PhotoPost').get(photoPostId, { useMasterKey: true });
      await post.destroy({ useMasterKey: true });
    } catch (error) {
      if (!(error && error.code === Parse.Error.OBJECT_NOT_FOUND)) throw error;
    }
  }
  report.set('status', 'removed');
  report.set('resolvedAt', new Date());
  report.set('resolvedBy', request.user);
  await report.save(null, { useMasterKey: true });
  return { ok: true };
});

Parse.Cloud.define('dismissContentReport', async (request) => {
  await assertPlatformModerator(request.user);
  const reportId = String(request.params.reportId || '').trim();
  if (!reportId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a denuncia.');
  }
  const report = await loadOpenPhotoReport(reportId);
  report.set('status', 'dismissed');
  report.set('resolvedAt', new Date());
  report.set('resolvedBy', request.user);
  await report.save(null, { useMasterKey: true });
  return { ok: true };
});

Parse.Cloud.define('restrictReportedAuthor', async (request) => {
  await assertPlatformModerator(request.user);
  const reportId = String(request.params.reportId || '').trim();
  if (!reportId) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, 'Informe a denuncia.');
  }
  const report = await loadOpenPhotoReport(reportId);
  let authorId = String(report.get('authorId') || '').trim();
  if (!authorId) {
    const photoPostId = String(report.get('subjectId') || '').trim();
    if (photoPostId) {
      const post = await new Parse.Query('PhotoPost').include('author').get(photoPostId, {
        useMasterKey: true,
      });
      const author = post.get('author');
      authorId = author && author.id ? author.id : '';
    }
  }
  if (!authorId) {
    throw new Parse.Error(Parse.Error.OBJECT_NOT_FOUND, 'Autor da foto nao encontrado.');
  }
  const author = await new Parse.Query(Parse.User).get(authorId, { useMasterKey: true });
  author.set('restricted', true);
  await author.save(null, { useMasterKey: true });
  return { ok: true, authorId };
});

Parse.Cloud.define('configureContentReportClassPermissions', async () => {
  const clp = {
    find: { requiresAuthentication: true },
    get: { requiresAuthentication: true },
    count: { requiresAuthentication: true },
    create: {},
    update: {},
    delete: {},
    addField: {},
    protectedFields: { '*': [] },
  };
  const schema = new Parse.Schema(CONTENT_REPORT_CLASS);
  schema.setCLP(clp);
  await schema.update();
  return { ok: true, message: 'CLP ContentReport atualizado.' };
});