// A card's own words, without Markdown or HTML.
export const plainWords = (body = '') =>
  body
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<small>[\s\S]*?<\/small>/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
