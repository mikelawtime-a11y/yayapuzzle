const $ = id => document.getElementById(id);
const board = $('board'), tray = $('tray');
const sizes = { 6: [3, 2], 12: [4, 3], 20: [5, 4], 30: [6, 5], 40: [8, 5], 50: [10, 5] };
let picture, cols, rows, solved, selected, drag, uploadId = 0;

// Built-in picture so the game works immediately, even offline.
const sample = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
<rect width="800" height="600" fill="#a9e0ff"/><circle cx="660" cy="100" r="60" fill="#ffd34c"/>
<path d="M0 380 Q180 160 400 380 T800 340 V600 H0Z" fill="#96d67e"/>
<path d="M0 460 Q250 380 440 480 T800 420 V600 H0Z" fill="#63b85f"/>
<rect x="95" y="290" width="200" height="170" rx="5" fill="#ffd68e"/><path d="M70 300 L195 190 320 300Z" fill="#e66c56"/><rect x="170" y="367" width="50" height="93" rx="5" fill="#865e50"/><rect x="110" y="320" width="40" height="40" fill="#fff"/><rect x="240" y="320" width="40" height="40" fill="#fff"/>
<ellipse cx="525" cy="461" rx="86" ry="75" fill="#fff5df"/><ellipse cx="492" cy="315" rx="24" ry="78" transform="rotate(-12 492 315)" fill="#fff5df"/><ellipse cx="560" cy="315" rx="24" ry="78" transform="rotate(12 560 315)" fill="#fff5df"/><ellipse cx="492" cy="315" rx="12" ry="50" transform="rotate(-12 492 315)" fill="#efb1ba"/><ellipse cx="560" cy="315" rx="12" ry="50" transform="rotate(12 560 315)" fill="#efb1ba"/><circle cx="525" cy="390" r="67" fill="#fff5df"/><circle cx="502" cy="380" r="7" fill="#34434e"/><circle cx="548" cy="380" r="7" fill="#34434e"/><ellipse cx="525" cy="401" rx="9" ry="6" fill="#e990a3"/><path d="M510 413 Q525 430 540 413" fill="none" stroke="#966d68" stroke-width="4" stroke-linecap="round"/>
<g fill="#fff3a4"><circle cx="50" cy="510" r="13"/><circle cx="345" cy="530" r="13"/><circle cx="720" cy="505" r="13"/></g></svg>`;

function loadPicture(url, onDone = () => {}) {
  const img = new Image();
  img.onload = () => onDone(img);
  img.onerror = () => $('message').textContent = 'Please choose a different picture.';
  img.src = url;
}

function start() {
  if (!picture) return;
  clearDrag();
  [cols, rows] = sizes[$('difficulty').value];
  solved = 0; selected = null;
  board.replaceChildren(); tray.replaceChildren();
  $('celebration').hidden = true;
  const ratio = (picture.naturalWidth / cols) / (picture.naturalHeight / rows);
  for (const area of [board, tray]) {
    area.style.setProperty('--cols', cols);
    area.style.setProperty('--piece-ratio', ratio);
    area.style.setProperty('--picture', `url("${picture.src}")`);
  }
  const order = Array.from({ length: cols * rows }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (let i = 0; i < order.length; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot'; slot.dataset.id = i;
    slot.addEventListener('click', () => { if (selected) place(selected, slot); });
    board.append(slot);
  }
  for (const id of order) {
    const piece = document.createElement('button');
    piece.className = 'piece'; piece.dataset.id = id;
    piece.setAttribute('aria-label', 'Puzzle piece');
    piece.style.backgroundSize = `${cols * 100}% ${rows * 100}%`;
    piece.style.backgroundPosition = `${id % cols / (cols - 1) * 100}% ${Math.floor(id / cols) / (rows - 1) * 100}%`;
    piece.addEventListener('pointerdown', beginDrag);
    piece.addEventListener('click', () => { if (piece.parentNode === tray && !drag) choose(piece); });
    tray.append(piece);
  }
  $('message').textContent = 'Drag a piece to its place, or tap a piece and then a square.';
  updateScore();
}

function choose(piece) {
  selected?.classList.remove('selected');
  selected = piece;
  piece.classList.add('selected');
}
function updateScore() { $('score').textContent = `${solved} / ${cols * rows}`; }
function place(piece, slot) {
  if (!slot || slot.classList.contains('correct') || piece.parentNode !== tray) return;
  if (piece.dataset.id !== slot.dataset.id) {
    slot.classList.remove('wrong'); void slot.offsetWidth; slot.classList.add('wrong');
    $('message').textContent = 'Almost! Try another square.';
    return;
  }
  piece.classList.remove('selected');
  piece.disabled = true;
  slot.append(piece); slot.classList.add('correct');
  selected = null; solved++; updateScore();
  $('message').textContent = 'Great job! Keep going! ⭐';
  if (solved === cols * rows) $('celebration').hidden = false;
}

// Pointer events support mouse, touch and stylus without a library.
function beginDrag(e) {
  if (e.button !== 0 || drag || e.currentTarget.parentNode !== tray) return;
  e.preventDefault();
  const piece = e.currentTarget;
  choose(piece);
  drag = { piece, pointer: e.pointerId, x: e.clientX, y: e.clientY, ghost: null };
  piece.setPointerCapture(e.pointerId);
}
function moveDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  if (!drag.ghost && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
  if (!drag.ghost) {
    const rect = board.firstElementChild.getBoundingClientRect();
    const ghost = drag.piece.cloneNode();
    ghost.className = 'piece ghost'; ghost.style.setProperty('--picture', `url("${picture.src}")`);
    ghost.style.width = `${rect.width}px`; ghost.style.height = `${rect.height}px`;
    document.body.append(ghost); drag.ghost = ghost;
    drag.piece.classList.add('moving');
  }
  drag.ghost.style.left = `${e.clientX - drag.ghost.offsetWidth / 2}px`;
  drag.ghost.style.top = `${e.clientY - drag.ghost.offsetHeight / 2}px`;
}
function clearDrag() {
  if (!drag) return;
  const old = drag; drag = null;
  old.ghost?.remove(); old.piece.classList.remove('moving');
  if (old.piece.hasPointerCapture(old.pointer)) old.piece.releasePointerCapture(old.pointer);
}
function endDrag(e) {
  if (!drag || e.pointerId !== drag.pointer) return;
  const { piece, ghost } = drag;
  const slot = ghost ? document.elementFromPoint(e.clientX, e.clientY)?.closest('.slot') : null;
  clearDrag();
  if (slot) place(piece, slot);
}
window.addEventListener('pointermove', moveDrag);
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', e => { if (drag?.pointer === e.pointerId) clearDrag(); });

$('photo').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const id = ++uploadId;
  const reader = new FileReader();
  reader.onload = () => loadPicture(reader.result, img => {
    if (id !== uploadId) return;
    picture = img; start();
  });
  reader.readAsDataURL(file);
});
$('difficulty').addEventListener('change', start);
$('shuffle').addEventListener('click', start);
$('again').addEventListener('click', start);
$('hint').addEventListener('change', e => board.classList.toggle('no-guide', !e.target.checked));
loadPicture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sample), img => {
  if (uploadId === 0) { picture = img; start(); }
});
