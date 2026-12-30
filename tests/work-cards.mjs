export const attr = (markup, name) => markup.match(new RegExp('(?:^|\\s)' + name + '="([^"]*)"'))?.[1];
export const tokens = (markup, name) => (attr(markup, name) || '').split(/\s+/).filter(Boolean);

export function workCards(html) {
  return [...html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)]
    .filter(([, attributes]) => tokens(attributes, 'class').includes('folio-item'))
    .map(([markup, attributes, body]) => ({
      markup,
      categories: tokens(attributes, 'data-categories'),
      href: attr(body.match(/<a\b([^>]*)>/)?.[1] || '', 'href')
    }));
}
