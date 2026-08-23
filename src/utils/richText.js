const ALLOWED_TAGS = new Set([
  'P', 'BR', 'DIV', 'SPAN',
  'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL',
  'UL', 'OL', 'LI',
  'H2', 'H3',
]);

const STYLE_ALLOWED = new Set(['P', 'DIV', 'SPAN', 'H2', 'H3', 'LI']);

const ALIGN_VALUES = new Set(['left', 'center', 'right', 'justify']);

const FONT_SIZE_MAP = {
  1: 10, 2: 13, 3: 16, 4: 18, 5: 24, 6: 32, 7: 48,
};

function isValidAlign(value) {
  return ALIGN_VALUES.has(value.trim().toLowerCase());
}

function isValidFontFamily(value) {
  return /^[\w'"\s,-]+$/.test(value) && value.length <= 100;
}

function isValidFontSize(value) {
  const match = value.trim().match(/^(\d{1,3})(\.\d+)?(px|rem|%)$/);
  if (!match) return false;
  const num = parseFloat(match[1] + (match[2] || ''));
  if (match[3] === '%') return num >= 50 && num <= 300;
  return num >= 8 && num <= 72;
}

function isValidFontWeight(value) {
  const v = value.trim().toLowerCase();
  return ['bold', 'bolder'].includes(v) || /^[6-9]00$/.test(v);
}

function isValidFontStyle(value) {
  return ['italic', 'oblique'].includes(value.trim().toLowerCase());
}

function isValidTextDecoration(value) {
  const parts = value.trim().toLowerCase().split(/\s+/);
  return parts.length > 0 && parts.every((p) => ['underline', 'line-through'].includes(p));
}

const STYLE_VALIDATORS = {
  'text-align': isValidAlign,
  'font-family': isValidFontFamily,
  'font-size': isValidFontSize,
  'font-weight': isValidFontWeight,
  'font-style': isValidFontStyle,
  'text-decoration': isValidTextDecoration,
};

function sanitizeStyleAttr(styleStr) {
  if (!styleStr) return '';
  const kept = String(styleStr)
    .split(';')
    .map((decl) => decl.trim())
    .filter(Boolean)
    .map((decl) => {
      const idx = decl.indexOf(':');
      if (idx < 0) return null;
      const prop = decl.slice(0, idx).trim().toLowerCase();
      const value = decl.slice(idx + 1).trim();
      const validator = STYLE_VALIDATORS[prop];
      if (!validator || !validator(value)) return null;
      return `${prop}: ${value}`;
    })
    .filter(Boolean);
  return kept.join('; ');
}

function convertFontElement(el, doc) {
  const span = doc.createElement('span');
  const styles = [];
  const size = el.getAttribute('size');
  if (size && FONT_SIZE_MAP[size]) {
    styles.push(`font-size: ${FONT_SIZE_MAP[size]}px`);
  }
  const face = el.getAttribute('face');
  if (face && isValidFontFamily(face)) {
    styles.push(`font-family: ${face}`);
  }
  if (styles.length > 0) {
    span.setAttribute('style', styles.join('; '));
  }
  while (el.firstChild) {
    span.appendChild(el.firstChild);
  }
  el.replaceWith(span);
  return span;
}

export function sanitizeRichText(input) {
  if (!input) return '';
  const html = String(input);
  if (!html.includes('<')) {
    const escaped = html
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return escaped ? `<p>${escaped}</p>` : '';
  }

  const doc = new DOMParser().parseFromString(html, 'text/html');

  const cleanChildren = (parent) => {
    let changed = true;
    while (changed) {
      changed = false;
      for (const child of Array.from(parent.children)) {
        const tag = child.tagName;
        if (tag === 'FONT') {
          const replacement = convertFontElement(child, doc);
          cleanChildren(replacement);
          changed = true;
          break;
        }
        if (!ALLOWED_TAGS.has(tag)) {
          const frag = doc.createDocumentFragment();
          while (child.firstChild) {
            frag.appendChild(child.firstChild);
          }
          child.replaceWith(frag);
          changed = true;
          break;
        }
        Array.from(child.attributes).forEach((attr) => {
          if (attr.name !== 'style' || !STYLE_ALLOWED.has(tag)) {
            child.removeAttribute(attr.name);
            return;
          }
          const cleanValue = sanitizeStyleAttr(attr.value);
          if (cleanValue) {
            child.setAttribute('style', cleanValue);
          } else {
            child.removeAttribute('style');
          }
        });
        cleanChildren(child);
      }
    }
  };

  cleanChildren(doc.body);

  const cleaned = doc.body.innerHTML.trim();
  if (!cleaned || cleaned === '<br>') return '';
  return cleaned;
}

export function stripRichText(input) {
  if (!input) return '';
  const html = String(input);
  if (!html.includes('<')) return html.replace(/\s+/g, ' ').trim();
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
}
