function slugify(text) {
  return String(text)
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function capitalize(text) {
  return text ? text[0].toUpperCase() + text.slice(1) : '';
}

/* cuts at a word boundary where it can and adds an ellipsis; the result is never longer than max */
function truncate(text, max) {
  if (text.length <= max) return text;
  if (max <= 3) return '.'.repeat(Math.max(0, max));
  const cut = text.slice(0, max - 3);
  const space = cut.lastIndexOf(' ');
  return (space > 0 ? cut.slice(0, space) : cut).trimEnd() + '...';
}

function camelToSnake(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase();
}

function snakeToCamel(name) {
  return name.replace(/_+([a-z0-9])/g, (_, c) => c.toUpperCase());
}

function countWords(text) {
  const words = text.trim().split(/\s+/);
  return words[0] === '' ? 0 : words.length;
}

module.exports = { slugify, capitalize, truncate, camelToSnake, snakeToCamel, countWords };
