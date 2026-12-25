import DOMPurify from 'dompurify';

const STYLE_KEYS = ['fontSize', 'color', 'backgroundColor', 'fontWeight', 'fontStyle', 'textDecorationLine', 'textAlign'] as const;

/** Treść karteczki przychodzi od innych osób w sesji i z plików, więc przepuszczamy samo formatowanie. */
export const sanitizeCardHtml = (html: string): string => {
  const root = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'strong', 'i', 'em', 'u', 's', 'strike', 'br', 'div', 'p', 'span', 'font', 'ul', 'ol', 'li'],
    ALLOWED_ATTR: ['style', 'color', 'size'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
    RETURN_DOM: true,
  }) as HTMLElement;
  root.querySelectorAll<HTMLElement>('[style]').forEach((el) => {
    const kept = STYLE_KEYS.map((key) => [key, el.style[key]] as const);
    el.removeAttribute('style');
    for (const [key, value] of kept) if (value) el.style[key] = value;
  });
  return root.innerHTML;
};
