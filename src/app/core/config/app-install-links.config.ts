/** Ficha publica na Google Play (Controle de Bola). */
export const APP_INSTALL_ANDROID_URL =
  'https://play.google.com/store/apps/details?id=com.minhapelada.app';

/** Ficha publica na App Store (Controle de Bola). */
export const APP_INSTALL_IOS_URL = 'https://apps.apple.com/app/id6801505260';

export const APP_INVITE_LANDING_URL = 'https://controledebola.com/app';

export function buildAppInviteLandingUrl(options?: { src?: string; medium?: string; campaign?: string }): string {
  const url = new URL(APP_INVITE_LANDING_URL);
  const src = options?.src?.trim() || 'invite';
  url.searchParams.set('utm_source', src);
  url.searchParams.set('utm_medium', options?.medium?.trim() || 'app');
  if (options?.campaign?.trim()) {
    url.searchParams.set('utm_campaign', options.campaign.trim());
  }
  return url.toString();
}

export function formatAppInviteShareText(options?: {
  src?: string;
  medium?: string;
  campaign?: string;
  headline?: string;
  downloadLabel?: string;
  androidLabel?: string;
  iosLabel?: string;
  hashtag?: string;
}): string {
  const landing = buildAppInviteLandingUrl(options);
  const headline =
    options?.headline?.trim() ||
    'Controle de Bola — rede social do futebol amador. Organize pelada, rachão e society.';
  const downloadLabel = options?.downloadLabel?.trim() || 'Baixe:';
  const androidLabel = options?.androidLabel?.trim() || 'Android (Google Play):';
  const iosLabel = options?.iosLabel?.trim() || 'iPhone (App Store):';
  const hashtag = options?.hashtag?.trim() || '#ControleDeBolaApp';
  return [
    headline,
    `${downloadLabel} ${landing}`,
    `${androidLabel} ${APP_INSTALL_ANDROID_URL}`,
    `${iosLabel} ${APP_INSTALL_IOS_URL}`,
    hashtag,
  ].join('\n');
}
