const overlay = document.getElementById('overlay');
const tryMe = document.getElementById('tryMe');
const envelopeButton = document.getElementById('envelopeButton');
const hint = document.getElementById('hint');
const counter = document.getElementById('counter');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

window.enterTimepass = function(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const overlayEl = document.getElementById('overlay');
  const envelopeEl = document.getElementById('envelopeButton');

  if (overlayEl) {
    overlayEl.classList.add('hidden');
    overlayEl.style.pointerEvents = 'none';
  }

  setTimeout(() => {
    if (envelopeEl) envelopeEl.focus();
  }, 650);
};

const retrievalOrder = ['postcard', 'music', 'crossword', 'letter', 'stamps', 'rating'];
let retrieved = 0;
let nextIndex = 0;
let openedEnvelope = false;
const revealed = new Set();

const labels = {
  postcard: 'postcard retrieved',
  music: 'playlist retrieved',
  crossword: 'lore retrieved',
  letter: 'letter retrieved',
  stamps: 'photo-stamps retrieved',
  rating: 'final card retrieved'
};

// tryMe.addEventListener('click', () => {
//   overlay.classList.add('hidden');
//   setTimeout(() => envelopeButton.focus(), 650);
// });

if (tryMe && overlay) {
  tryMe.addEventListener('click', window.enterTimepass);
}

envelopeButton.addEventListener('click', () => {
  if (!openedEnvelope) {
    openedEnvelope = true;
    envelopeButton.classList.add('open');
    hint.textContent = 'keep pulling';
    setTimeout(retrieveNext, 420);
    return;
  }
  retrieveNext();
});

function retrieveNext() {
  if (nextIndex >= retrievalOrder.length) {
    hint.textContent = 'all little somethings retrieved';
    envelopeButton.classList.add('finished');
    return;
  }
  const itemName = retrievalOrder[nextIndex++];
  const item = document.querySelector(`[data-item="${itemName}"]`);
  item.hidden = false;
  item.setAttribute('aria-label', labels[itemName] || itemName);
  requestAnimationFrame(() => item.classList.add('revealed'));
  if (!revealed.has(itemName)) {
    revealed.add(itemName);
    retrieved += 1;
    counter.textContent = `${retrieved} / 6 retrieved`;
  }
  if (nextIndex >= retrievalOrder.length) {
    hint.textContent = 'all little somethings retrieved';
  }
}

document.querySelectorAll('.table-item').forEach(item => {
  item.addEventListener('click', () => { item.classList.add("clicked"); openItem(item.dataset.item)});
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.open) closeModal();
});

function openItem(item) {
  const template = document.getElementById(`${item}Template`);
  if (!template) return;
  if (item === 'stamps') {
    const poster = document.querySelector('[data-item="stamps"]');
    if (poster) poster.classList.add('poster-clicked');
  }
  if (item === 'crossword') {
    const crosswordCover = document.querySelector('[data-item="crossword"]');
    if (crosswordCover) crosswordCover.classList.add('crossword-clicked');
  }
  if (item === 'postcard') {
    const postcardCover = document.querySelector('[data-item="postcard"]');
    if (postcardCover) postcardCover.classList.add('postcard-clicked');
  }
  if (item === 'music') {
    const musicCover = document.querySelector('[data-item="music"]');
    if (musicCover) musicCover.classList.add('music-clicked');
  }
  if (item === 'rating') {
    const ratingCover = document.querySelector('[data-item="rating"]');
    if (ratingCover) ratingCover.classList.add('rating-clicked');
  }
  if (item === 'letter') {
    const letterCover = document.querySelector('[data-item="letter"]');
    if (letterCover) letterCover.classList.add('letter-clicked');
  }

  modalContent.innerHTML = '';
  modalContent.appendChild(template.content.cloneNode(true));
  if (!modal.open) modal.showModal();

  if (item === 'postcard') setupPostcard();
  if (item === 'crossword') setupCrossword();
  if (item === 'stamps') setupStamps();
  if (item === 'rating') setupRating();
}

function closeModal() {
  modal.close();
  modalContent.innerHTML = '';
}

function setupPostcard() {
  const flip = modalContent.querySelector('#postcardFlip');
  flip.addEventListener('click', () => flip.classList.toggle('flipped'));
}

const crosswordCells = [
  ['','','V','','','','','','','',''],
  ['','B','I','O','P','O','N','D','','',''],
  ['','','N','','','','','U','','','D'],
  ['M','A','T','C','H','A','','N','','','U'],
  ['','','A','','','','','K','','','C'],
  ['M','A','G','G','I','','','I','','','K'],
  ['','','E','','','P','E','N','N','O','S']
];

const numbering = {
  '0-2': '1',
  '1-1': '2',
  '1-7': '3',
  '2-10': '4',
  '3-0': '5',
  '5-0': '6',
  '6-5': '7'
};

function setupCrossword() {
  const flipper = modalContent.querySelector('#crosswordFlip');
  const coverFace = modalContent.querySelector('.crossword-cover-face');
  if (coverFace && flipper) {
    coverFace.addEventListener('click', () => flipper.classList.add('flipped'));
  }

  const grid = modalContent.querySelector('#crosswordGrid');
  crosswordCells.forEach((row, r) => {
    row.forEach((letter, c) => {
      const cell = document.createElement('div');
      cell.className = letter ? 'cell' : 'cell block';
      if (letter) {
        const input = document.createElement('input');
        input.maxLength = 1;
        input.dataset.answer = letter;
        input.dataset.row = r;
        input.dataset.col = c;
        input.setAttribute('aria-label', `crossword cell row ${r + 1} column ${c + 1}`);
        input.addEventListener('input', handleCrosswordInput);
        input.addEventListener('keydown', handleCrosswordKeys);
        if (numbering[`${r}-${c}`]) {
          const num = document.createElement('span');
          num.className = 'num';
          num.textContent = numbering[`${r}-${c}`];
          cell.appendChild(num);
        }
        cell.appendChild(input);
      }
      grid.appendChild(cell);
    });
  });

  modalContent.querySelector('#checkCrossword').addEventListener('click', checkCrossword);
  modalContent.querySelector('#clearCrossword').addEventListener('click', () => {
    modalContent.querySelectorAll('.cell input').forEach(input => {
      input.value = '';
      input.parentElement.classList.remove('correct', 'wrong');
    });
    modalContent.querySelector('#crosswordSuccess').hidden = true;
  });
}

function handleCrosswordInput(event) {
  const input = event.target;
  input.value = input.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
  if (input.value) moveToNextCell(input);
}

function handleCrosswordKeys(event) {
  const input = event.target;
  const r = Number(input.dataset.row);
  const c = Number(input.dataset.col);
  const deltas = {
    ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0]
  };
  if (event.key in deltas) {
    event.preventDefault();
    focusCell(r + deltas[event.key][0], c + deltas[event.key][1], deltas[event.key]);
  }
  if (event.key === 'Backspace' && !input.value) {
    event.preventDefault();
    focusCell(r, c - 1, [0, -1]);
  }
}

function moveToNextCell(input) {
  const r = Number(input.dataset.row);
  const c = Number(input.dataset.col);
  focusCell(r, c + 1, [0, 1]);
}

function focusCell(r, c, delta) {
  while (r >= 0 && r < crosswordCells.length && c >= 0 && c < crosswordCells[0].length) {
    const target = modalContent.querySelector(`input[data-row="${r}"][data-col="${c}"]`);
    if (target) { target.focus(); return; }
    r += delta[0]; c += delta[1];
  }
}

function checkCrossword() {
  let allCorrect = true;
  modalContent.querySelectorAll('.cell input').forEach(input => {
    const ok = input.value.toUpperCase() === input.dataset.answer;
    input.parentElement.classList.toggle('correct', ok);
    input.parentElement.classList.toggle('wrong', !ok);
    if (!ok) allCorrect = false;
  });
  const success = modalContent.querySelector('#crosswordSuccess');
  success.hidden = !allCorrect;
  if (allCorrect) success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function setupStamps() {
  const flip = modalContent.querySelector('#posterFlip');
  const strip = modalContent.querySelector('#posterStampStrip');
  const preview = modalContent.querySelector('#stampPreview');
  if (!flip || !strip || !preview) return;

  flip.addEventListener('click', (event) => {
    if (event.target.closest('#posterStampStrip')) return;
    flip.classList.toggle('flipped');
  });

  strip.addEventListener('click', (event) => {
    const img = event.target.closest('img');
    if (!img) return;
    event.stopPropagation();
    preview.innerHTML = '';
    const big = img.cloneNode();
    preview.appendChild(big);
    preview.hidden = false;
  });

  preview.addEventListener('click', (event) => {
    event.stopPropagation();
    preview.hidden = true;
    preview.innerHTML = '';
  });
}
function setupRating() {
  const result = modalContent.querySelector('#ratingResult');

  const messages = {
    'send her coffee': 'acceptable.<br/><span>(but like... umm... are you fr?)</span>',

    'send her flowers': 'romantic. traditional. slightly repetrtive, but approved.<br/><span>(I mean, they are nice and all...)</span>',

    'send her food': 'strong choice. honestly, maybe the strongest after all of the above.<br/><span>(please note: chicken nuggets are your best friend.)</span>',

    'book a ticket to seattle': 'system alert: elite response detected.<br/><span>please proceed to checkout immediately. no further questions.</span>',

    'all of the above': '7 Crore! (read it like Amitabh Bachchan)<br/>your “time pass” privileges have been renewed.<br/><span>please allow 3–5 business days for emotional processing.</span>'
  };

  modalContent.querySelectorAll('.rating-options button').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.textContent.trim().toLowerCase();
      result.hidden = false;
      result.innerHTML = messages[key] || 'interesting choice.<br/>the system is confused but intrigued.';
    });
  });
}
