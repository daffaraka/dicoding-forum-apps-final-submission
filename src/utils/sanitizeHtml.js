import DOMPurify from 'dompurify';
import parse from 'html-react-parser';

function parseSafeHtml(html = '') {
  return parse(DOMPurify.sanitize(html));
}

function stripHtml(html = '') {
  return DOMPurify.sanitize(html, { ALLOWED_TAGS: [] })
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export { parseSafeHtml, stripHtml };
