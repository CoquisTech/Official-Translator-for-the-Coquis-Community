// Standard Coquisian Alphabet dictionary (Terran -> Coquisian)
const sga = {
  a: 'ᔑ', b: 'ʖ', c: 'ᓵ', d: '↸', e: 'ᒷ',
  f: '⎓', g: '⊣', h: '⍑', i: '╎', j: '⋮',
  k: 'ꖌ', l: 'ꖎ', m: 'ᒲ', n: 'リ', o: '𝙹',
  p: '!¡', q: 'ᑑ', r: '∷', s: 'ᓭ', t: 'ℸ',
  u: '⚍', v: '⍊', w: '∴', x: '̇/', y: '||', z: '⨅'
};

// Reverse dictionary (Coquisian -> Terran), sorted from longest to
// shortest glyph so multi-character sequences such as "!¡", "||"
// and "̇/" are matched correctly before any shorter prefix.
const sgaReversed = Object.entries(sga)
  .map(([letter, glyph]) => ({ letter, glyph }))
  .sort((a, b) => b.glyph.length - a.glyph.length);

const inputField = document.getElementById('inputField');
const outputField = document.getElementById('outputField');
const glyphCount = document.getElementById('glyphCount');
const conversionLine = document.getElementById('conversionLine');
const toast = document.getElementById('toast');
const inputHint = document.getElementById('inputHint');

const translateBtn = document.getElementById('translateBtn');
const copyBtn = document.getElementById('copyBtn');
const clearBtn = document.getElementById('clearBtn');
const swapBtn = document.getElementById('btnSwap');
const dirToCoquisian = document.getElementById('dirToCoquisian');
const dirToHuman = document.getElementById('dirToHuman');

// 'toCoquisian' | 'toHuman'
let direction = 'toCoquisian';

function translateToCoquisian(text) {
  outputField.innerHTML = '';
  let total = 0;

  for (const character of text.toLowerCase()) {
    const span = document.createElement('span');
    if (sga[character]) {
      span.textContent = sga[character];
      span.classList.add('glow');
      total++;
    } else {
      span.textContent = character;
    }
    outputField.appendChild(span);
  }

  return total;
}

function translateToHuman(text) {
  outputField.innerHTML = '';
  let total = 0;
  let i = 0;

  while (i < text.length) {
    let matched = false;

    for (const { letter, glyph } of sgaReversed) {
      if (text.startsWith(glyph, i)) {
        const span = document.createElement('span');
        span.textContent = letter;
        span.classList.add('glow');
        outputField.appendChild(span);
        total++;
        i += glyph.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      const span = document.createElement('span');
      span.textContent = text[i];
      outputField.appendChild(span);
      i++;
    }
  }

  return total;
}

function translate() {
  const text = inputField.value;

  if (!text.trim()) {
    showPlaceholder();
    pulseLine(false);
    glyphCount.textContent = '0 glyphs';
    return;
  }

  const total = direction === 'toCoquisian'
    ? translateToCoquisian(text)
    : translateToHuman(text);

  glyphCount.textContent = `${total} ${total === 1 ? 'glyph' : 'glyphs'}`;
  pulseLine(true);
}

function copyOutput() {
  const text = outputField.textContent.trim();

  if (!text) {
    showToast('Nothing to copy yet');
    return;
  }

  navigator.clipboard.writeText(text)
    .then(() => showToast('Signal copied to clipboard'))
    .catch(() => showToast('Unable to copy'));
}

function clearAll() {
  inputField.value = '';
  showPlaceholder();
  pulseLine(false);
  glyphCount.textContent = '0 glyphs';
  inputField.focus();
}

function showPlaceholder() {
  outputField.innerHTML = '<span class="placeholder">Translated signal will appear here.</span>';
}

function pulseLine(active) {
  conversionLine.classList.toggle('active', active);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2200);
}

function setDirection(newDirection) {
  direction = newDirection;

  const isToCoquisian = direction === 'toCoquisian';
  dirToCoquisian.classList.toggle('dir-btn--active', isToCoquisian);
  dirToHuman.classList.toggle('dir-btn--active', !isToCoquisian);

  inputField.placeholder = isToCoquisian
    ? 'Enter text here...'
    : 'Paste Coquisian text here...';
  inputHint.textContent = isToCoquisian ? 'terran' : 'Coquisian';

  translate();
}

function reverseDirection() {
  // Moves the translated content back into the input field, swapping sides
  const currentOutput = outputField.textContent.trim();
  const hasOutput = currentOutput && !outputField.querySelector('.placeholder');

  setDirection(direction === 'toCoquisian' ? 'toHuman' : 'toCoquisian');

  if (hasOutput) {
    inputField.value = currentOutput;
    translate();
  }
}

translateBtn.addEventListener('click', translate);
copyBtn.addEventListener('click', copyOutput);
clearBtn.addEventListener('click', clearAll);
swapBtn.addEventListener('click', reverseDirection);
dirToCoquisian.addEventListener('click', () => setDirection('toCoquisian'));
dirToHuman.addEventListener('click', () => setDirection('toHuman'));

// Translate automatically as the user types
inputField.addEventListener('input', translate);