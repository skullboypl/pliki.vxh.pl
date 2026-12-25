export const OFFICIAL_SITE_URL =
  process.env.NEXT_PUBLIC_OFFICIAL_SITE_URL?.replace(/\/$/, '') || 'https://pliki.vxh.pl';

export function isDevBannerEnabled(): boolean {
  const flag = process.env.NEXT_PUBLIC_DEV_BANNER?.trim().toLowerCase();
  return flag === '1' || flag === 'true' || flag === 'yes';
}

/** Camera share tab + /camera — włącz: CAMERA_SHARE=true (runtime, force-dynamic layout). */
export function isCameraShareEnabled(): boolean {
  const flag = process.env.CAMERA_SHARE?.trim().toLowerCase();
  return flag === '1' || flag === 'true' || flag === 'yes';
}

/** Notes tab + /notes — wspólne notatki i rysowanie w LAN. NOTES_SHARE=true */
export function isNotesShareEnabled(): boolean {
  const flag = process.env.NOTES_SHARE?.trim().toLowerCase();
  return flag === '1' || flag === 'true' || flag === 'yes';
}

export function isDevAppsTabsEnabled(): boolean {
  return isCameraShareEnabled() || isNotesShareEnabled();
}
