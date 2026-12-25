import { OFFICIAL_SITE_URL, isDevBannerEnabled } from '@/lib/devSite';

export default function DevBanner() {
  if (!isDevBannerEnabled()) return null;

  const officialHost = OFFICIAL_SITE_URL.replace(/^https?:\/\//, '');

  return (
    <div className="dev-banner" role="status" aria-live="polite">
      <span className="dev-banner__badge">DEV</span>
      <span className="dev-banner__msg">
        Ta wersja testowa zniknie 1.01.2027. Notatki pobierz do pliku i wczytaj na{' '}
        <a href={`${OFFICIAL_SITE_URL}/notes`}>{officialHost}/notes</a>. This test site closes on 1 Jan 2027: download
        your notes and load them there.
      </span>
    </div>
  );
}
