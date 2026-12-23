const $ = id => document.getElementById(id);
const board = $('board'), tray = $('tray');
const sizes = { 6: [3, 2], 12: [4, 3], 20: [5, 4], 30: [6, 5], 40: [8, 5], 50: [10, 5] };
let picture, cols, rows, solved, selected, drag, uploadId = 0;

// Built-in pictures work immediately, even offline.
// Original cartoon fan illustration.
const popStars = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#43318d"/><stop offset="1" stop-color="#b27fe8"/></linearGradient>
  <linearGradient id="stage" x2="0" y2="1"><stop stop-color="#6fcdd5"/><stop offset="1" stop-color="#477cae"/></linearGradient>
</defs>
<rect width="800" height="600" fill="url(#sky)"/>
<g opacity=".40"><path d="M138 0 L60 495 353 495Z" fill="#ffb4e9"/><path d="M400 0 L253 495 H551Z" fill="#ffecb5"/><path d="M662 0 L447 495 H745Z" fill="#aafff2"/></g>
<g fill="none" stroke="#9485e6" stroke-width="4" opacity=".55"><circle cx="400" cy="265" r="226"/><circle cx="400" cy="265" r="252"/><circle cx="400" cy="265" r="289"/></g>
<path d="M0 0 H80 Q85 80 46 154 Q20 213 26 291 L0 329Z" fill="#e77aa7"/><path d="M800 0 H720 Q715 80 754 154 Q780 213 774 291 L800 329Z" fill="#e77aa7"/>
<path d="M0 471 Q400 449 800 471 V600 H0Z" fill="url(#stage)"/>
<ellipse cx="400" cy="491" rx="344" ry="37" fill="#5d57a6"/>
<path d="M0 546 Q400 575 800 546 M0 587 Q400 616 800 587" stroke="#a2f0e0" stroke-width="5" fill="none" opacity=".55"/>
<polygon points="55,85 61.61258408829032,100.89855881328184 78.77641290737884,102.27457514062631 65.69938580832047,113.47644118671816 69.69463130731182,130.22542485937367 55,121.25 40.30536869268818,130.22542485937367 44.30061419167952,113.47644118671816 31.22358709262116,102.27457514062633 48.387415911709674,100.89855881328184" fill="#ffe16e"/><polygon points="222,45 228.0835773612271,59.62667410821929 243.87429987478853,60.89260912937621 231.84343494365484,71.19832589178071 235.51906080272687,86.60739087062379 222,78.35 208.48093919727313,86.60739087062379 212.15656505634516,71.19832589178071 200.12570012521147,60.89260912937621 215.9164226387729,59.6266741082193" fill="#ffb5d1"/><polygon points="400,19 406.8770874518219,35.53450116581311 424.727469423674,36.96555814625137 411.1273612406533,48.61549883418689 415.2824165596043,66.03444185374863 400,56.7 384.7175834403957,66.03444185374863 388.8726387593467,48.61549883418689 375.272530576326,36.96555814625137 393.1229125481781,35.53450116581311" fill="#fff0a4"/><polygon points="580,42 586.0835773612271,56.62667410821929 601.8742998747886,57.89260912937621 589.8434349436549,68.19832589178071 593.5190608027269,83.60739087062379 580,75.35 566.4809391972731,83.60739087062379 570.1565650563451,68.19832589178071 558.1257001252114,57.89260912937621 573.9164226387729,56.6266741082193" fill="#b8f9ff"/><polygon points="746,85 752.6125840882903,100.89855881328184 769.7764129073788,102.27457514062631 756.6993858083205,113.47644118671816 760.6946313073119,130.22542485937367 746,121.25 731.3053686926881,130.22542485937367 735.3006141916795,113.47644118671816 722.2235870926212,102.27457514062633 739.3874159117097,100.89855881328184" fill="#ffd66f"/><polygon points="53,340 58.81907399769548,353.99073175568805 73.92324335849338,355.20162612375117 62.41545951132202,365.05926824431197 65.9312755504344,379.79837387624883 53,371.9 40.06872444956559,379.79837387624883 43.58454048867798,365.05926824431197 32.07675664150662,355.20162612375117 47.18092600230452,353.99073175568805" fill="#f5b5e6"/><polygon points="747,350 752.2900672706322,362.71884705062547 766.0211303259031,363.819660112501 755.5595086466564,372.78115294937453 758.7557050458495,386.180339887499 747,379 735.2442949541505,386.180339887499 738.4404913533436,372.78115294937453 727.9788696740969,363.8196601125011 741.7099327293678,362.71884705062547" fill="#c5ffde"/><polygon points="98,490 102.76106054356903,501.44696234556295 115.11901729331277,502.43769410125094 105.70355778199074,510.5030376544371 108.58013454126451,522.5623058987491 98,516.1 87.41986545873549,522.5623058987491 90.29644221800926,510.5030376544371 80.88098270668723,502.43769410125094 93.23893945643097,501.44696234556295" fill="#ffdc77"/><polygon points="710,491 714.4965571800374,501.81101999303166 726.1679607770176,502.74671109562587 717.275582349658,510.36398000696835 719.992349288972,521.7532889043741 710,515.65 700.007650711028,521.7532889043741 702.724417650342,510.36398000696835 693.8320392229824,502.74671109562587 705.5034428199626,501.81101999303166" fill="#ffd99d"/>
<g fill="#fce0a9" opacity=".9"><circle cx="96" cy="175" r="7"/><circle cx="690" cy="191" r="6"/><circle cx="302" cy="84" r="6"/><circle cx="505" cy="85" r="7"/><circle cx="135" cy="102" r="5"/><circle cx="670" cy="116" r="5"/><circle cx="30" cy="431" r="7"/><circle cx="775" cy="427" r="6"/></g>
<g fill="#d7ffed" transform="translate(105 209) rotate(-14)"><ellipse cx="0" cy="15" rx="11" ry="8"/><path d="M7 15 V-22 L26 -16 V-8 L13 -12 V15Z"/></g>
<g fill="#ffd2ec" transform="translate(706 230) rotate(14)"><ellipse cx="0" cy="15" rx="11" ry="8"/><path d="M7 15 V-22 L26 -16 V-8 L13 -12 V15Z"/></g>
<g transform="translate(-110 176) scale(0.8)" stroke="#362c53" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"><path d="M224 108 Q218 36 317 32 Q410 26 433 98 L446 230 Q470 294 448 347 Q424 316 401 303 Q382 335 352 345 L283 285 Q258 330 222 350 Q238 291 213 253 Q189 212 224 108 Z" fill="#ED7C91"/><g><path d="M231 178 Q212 264 242 304 M416 175 Q428 243 446 285" fill="none" stroke-width="3"/></g><path d="M294 199 H346 L347 242 Q320 268 293 242 Z" fill="#F6CDAE"/><path d="M261 229 Q235 226 210 250 L183 227 L155 253 Q184 300 231 307 L260 286 Z" fill="#DE6D87"/><path d="M379 231 Q412 229 429 261 L455 336 L420 350 L385 297 Z" fill="#DE6D87"/><path d="M435 331 Q453 326 465 342 Q470 357 457 365 Q439 371 427 349 Z" fill="#F6CDAE"/><path d="M275 229 Q320 249 365 229 L397 273 L397 369 H243 L243 273 Z" fill="#F6D8EE"/><path d="M275 229 Q248 231 232 259 L232 369 H292 L286 282 Z" fill="#DE6D87"/><path d="M365 229 Q392 231 408 259 L408 369 H348 L354 282 Z" fill="#DE6D87"/><path d="M243 355 H397 V380 H243 Z" fill="#53556D"/><polygon points="320,286 325.2900672706323,298.71884705062547 339.0211303259031,299.819660112501 328.55950864665635,308.78115294937453 331.7557050458495,322.180339887499 320,315 308.2442949541505,322.180339887499 311.44049135334365,308.78115294937453 300.9788696740969,299.8196601125011 314.7099327293677,298.71884705062547" fill="#A88AE0"/><path d="M164 211 L184 216 L172 257 L152 251 Z" fill="#8892AE"/><path d="M156 182 Q168 170 181 179 Q194 186 190 201 L184 218 L161 212 Q147 205 151 192 Z" fill="#626781"/><path d="M153 237 Q146 221 159 215 L173 219 Q189 223 182 242 Q172 255 157 250 Z" fill="#F6CDAE"/><circle cx="234" cy="156" r="17" fill="#F6CDAE"/><circle cx="406" cy="156" r="17" fill="#F6CDAE"/><path d="M245 102 Q259 64 320 65 Q381 64 395 102 L397 162 Q393 196 357 216 Q320 236 283 216 Q247 196 243 162 Z" fill="#F6CDAE"/><path d="M225 137 Q211 94 243 57 Q276 28 320 40 Q370 26 402 59 Q430 87 414 141 L397 159 L386 117 Q345 105 320 76 Q292 107 250 117 L242 160 Z" fill="#ED7C91"/><path d="M250 77 Q271 51 305 53 L285 70 L261 97 Z" fill="#F8A6AF"/><g>
        <path d="M266 134 Q280 127 295 134 M345 134 Q360 127 374 134" fill="none" stroke-width="3"/>
        <ellipse cx="282" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <ellipse cx="358" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <circle cx="285" cy="146" r="3" fill="white" stroke="none"/>
        <circle cx="361" cy="146" r="3" fill="white" stroke="none"/>
        <path d="M319 164 Q313 172 322 175 M303 188 Q320 204 337 188" fill="none" stroke-width="3"/>
    </g><path d="M393 110 L411 98 L420 117 L402 129 Z" fill="#FFD75D"/></g>
<g transform="translate(410 176) scale(0.8)" stroke="#362c53" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"><circle cx="229" cy="64" r="34" fill="#41485D"/><circle cx="413" cy="65" r="34" fill="#41485D"/><path d="M232 167 Q203 124 222 82 Q247 38 320 39 Q393 38 419 79 Q445 123 411 174 L390 220 H247 Z" fill="#41485D"/><path d="M294 199 H346 L347 242 Q320 268 293 242 Z" fill="#F4C59F"/><path d="M261 229 Q235 226 210 250 L183 227 L155 253 Q184 300 231 307 L260 286 Z" fill="#45C6B4"/><path d="M379 231 Q412 229 429 261 L455 336 L420 350 L385 297 Z" fill="#45C6B4"/><path d="M435 331 Q453 326 465 342 Q470 357 457 365 Q439 371 427 349 Z" fill="#F4C59F"/><path d="M275 229 Q320 249 365 229 L397 273 L397 369 H243 L243 273 Z" fill="#FEE0A3"/><path d="M275 229 Q248 231 232 259 L232 369 H292 L286 282 Z" fill="#45C6B4"/><path d="M365 229 Q392 231 408 259 L408 369 H348 L354 282 Z" fill="#45C6B4"/><path d="M243 355 H397 V380 H243 Z" fill="#53556D"/><polygon points="320,286 325.2900672706323,298.71884705062547 339.0211303259031,299.819660112501 328.55950864665635,308.78115294937453 331.7557050458495,322.180339887499 320,315 308.2442949541505,322.180339887499 311.44049135334365,308.78115294937453 300.9788696740969,299.8196601125011 314.7099327293677,298.71884705062547" fill="#F9A7DA"/><path d="M164 211 L184 216 L172 257 L152 251 Z" fill="#8892AE"/><path d="M156 182 Q168 170 181 179 Q194 186 190 201 L184 218 L161 212 Q147 205 151 192 Z" fill="#626781"/><path d="M153 237 Q146 221 159 215 L173 219 Q189 223 182 242 Q172 255 157 250 Z" fill="#F4C59F"/><circle cx="234" cy="156" r="17" fill="#F4C59F"/><circle cx="406" cy="156" r="17" fill="#F4C59F"/><path d="M245 102 Q259 64 320 65 Q381 64 395 102 L397 162 Q393 196 357 216 Q320 236 283 216 Q247 196 243 162 Z" fill="#F4C59F"/><path d="M230 130 Q209 92 241 58 Q278 31 324 44 Q369 30 403 62 Q434 92 409 130 L389 112 Q367 109 358 85 Q337 111 307 117 L281 95 Q263 117 242 123 L238 153 Z" fill="#41485D"/><path d="M244 81 Q257 62 278 58 L273 80 L250 99 Z" fill="#68728D"/><g>
        <path d="M266 134 Q280 127 295 134 M345 134 Q360 127 374 134" fill="none" stroke-width="3"/>
        <ellipse cx="282" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <ellipse cx="358" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <circle cx="285" cy="146" r="3" fill="white" stroke="none"/>
        <circle cx="361" cy="146" r="3" fill="white" stroke="none"/>
        <path d="M319 164 Q313 172 322 175 M303 188 Q320 204 337 188" fill="none" stroke-width="3"/>
    </g><circle cx="239" cy="181" r="7" fill="#FFD75D"/><circle cx="401" cy="181" r="7" fill="#FFD75D"/></g>
<g transform="translate(118 122) scale(0.88)" stroke="#362c53" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"><path d="M237 165 C208 138 202 91 239 59 Q281 22 335 37 Q400 29 429 94 Q447 142 407 192 L378 230 H250 Z" fill="#8F67CE"/><path d="M406 151 Q455 146 459 188 Q480 216 461 238 Q482 267 464 291 Q474 322 448 343 L412 329 Q406 306 421 287 Q401 262 418 240 Q398 214 412 191 Z" fill="#8F67CE"/><g><path d="M429 176 Q448 190 440 207 M428 229 Q447 244 440 263 M433 282 Q453 297 443 314" fill="none" stroke-width="3"/></g><path d="M294 199 H346 L347 242 Q320 268 293 242 Z" fill="#F6CDAE"/><path d="M261 229 Q235 226 210 250 L183 227 L155 253 Q184 300 231 307 L260 286 Z" fill="#A88AE0"/><path d="M379 231 Q412 229 429 261 L455 336 L420 350 L385 297 Z" fill="#A88AE0"/><path d="M435 331 Q453 326 465 342 Q470 357 457 365 Q439 371 427 349 Z" fill="#F6CDAE"/><path d="M275 229 Q320 249 365 229 L397 273 L397 369 H243 L243 273 Z" fill="#FFF0B5"/><path d="M275 229 Q248 231 232 259 L232 369 H292 L286 282 Z" fill="#A88AE0"/><path d="M365 229 Q392 231 408 259 L408 369 H348 L354 282 Z" fill="#A88AE0"/><path d="M243 355 H397 V380 H243 Z" fill="#53556D"/><polygon points="320,286 325.2900672706323,298.71884705062547 339.0211303259031,299.819660112501 328.55950864665635,308.78115294937453 331.7557050458495,322.180339887499 320,315 308.2442949541505,322.180339887499 311.44049135334365,308.78115294937453 300.9788696740969,299.8196601125011 314.7099327293677,298.71884705062547" fill="#70BFF2"/><path d="M164 211 L184 216 L172 257 L152 251 Z" fill="#8892AE"/><path d="M156 182 Q168 170 181 179 Q194 186 190 201 L184 218 L161 212 Q147 205 151 192 Z" fill="#626781"/><path d="M153 237 Q146 221 159 215 L173 219 Q189 223 182 242 Q172 255 157 250 Z" fill="#F6CDAE"/><circle cx="234" cy="156" r="17" fill="#F6CDAE"/><circle cx="406" cy="156" r="17" fill="#F6CDAE"/><path d="M245 102 Q259 64 320 65 Q381 64 395 102 L397 162 Q393 196 357 216 Q320 236 283 216 Q247 196 243 162 Z" fill="#F6CDAE"/><path d="M231 128 Q215 91 245 59 Q275 28 326 39 Q386 31 411 74 Q426 104 402 138 L383 116 Q355 110 342 85 Q307 116 245 123 L238 149 Z" fill="#8F67CE"/><path d="M258 82 Q285 48 337 53 Q304 62 286 89 Z" fill="#BBA2EE"/><g>
        <path d="M266 134 Q280 127 295 134 M345 134 Q360 127 374 134" fill="none" stroke-width="3"/>
        <ellipse cx="282" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <ellipse cx="358" cy="150" rx="10" ry="14" fill="#362C53" stroke="none"/>
        <circle cx="285" cy="146" r="3" fill="white" stroke="none"/>
        <circle cx="361" cy="146" r="3" fill="white" stroke="none"/>
        <path d="M319 164 Q313 172 322 175 M303 188 Q320 204 337 188" fill="none" stroke-width="3"/>
    </g><polygon points="395,86 398.43854372591096,94.26725058290656 407.36373471183697,94.98277907312568 400.56368062032664,100.80774941709345 402.64120827980213,109.51722092687432 395,104.85 387.35879172019787,109.51722092687432 389.43631937967336,100.80774941709345 382.63626528816303,94.98277907312568 391.56145627408904,94.26725058290656" fill="#FFD75D"/></g>
<g fill="#fff3bd" opacity=".95"><path d="M239 514 L244 527 258 532 244 537 239 550 234 537 220 532 234 527Z"/><path d="M562 514 L567 527 581 532 567 537 562 550 557 537 543 532 557 527Z"/></g>
<g font-family="Arial, sans-serif" font-weight="bold" text-anchor="middle" fill="#fff" font-size="25"><text x="146" y="522">MIRA</text><text x="400" y="522" font-size="30">RUMI</text><text x="666" y="522">ZOEY</text></g>
</svg>`;

// Rabbit and house.
const sample = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
<rect width="800" height="600" fill="#a9e0ff"/><circle cx="660" cy="100" r="60" fill="#ffd34c"/>
<path d="M0 380 Q180 160 400 380 T800 340 V600 H0Z" fill="#96d67e"/>
<path d="M0 460 Q250 380 440 480 T800 420 V600 H0Z" fill="#63b85f"/>
<rect x="95" y="290" width="200" height="170" rx="5" fill="#ffd68e"/><path d="M70 300 L195 190 320 300Z" fill="#e66c56"/><rect x="170" y="367" width="50" height="93" rx="5" fill="#865e50"/><rect x="110" y="320" width="40" height="40" fill="#fff"/><rect x="240" y="320" width="40" height="40" fill="#fff"/>
<ellipse cx="525" cy="461" rx="86" ry="75" fill="#fff5df"/><ellipse cx="492" cy="315" rx="24" ry="78" transform="rotate(-12 492 315)" fill="#fff5df"/><ellipse cx="560" cy="315" rx="24" ry="78" transform="rotate(12 560 315)" fill="#fff5df"/><ellipse cx="492" cy="315" rx="12" ry="50" transform="rotate(-12 492 315)" fill="#efb1ba"/><ellipse cx="560" cy="315" rx="12" ry="50" transform="rotate(12 560 315)" fill="#efb1ba"/><circle cx="525" cy="390" r="67" fill="#fff5df"/><circle cx="502" cy="380" r="7" fill="#34434e"/><circle cx="548" cy="380" r="7" fill="#34434e"/><ellipse cx="525" cy="401" rx="9" ry="6" fill="#e990a3"/><path d="M510 413 Q525 430 540 413" fill="none" stroke="#966d68" stroke-width="4" stroke-linecap="round"/>
<g fill="#fff3a4"><circle cx="50" cy="510" r="13"/><circle cx="345" cy="530" r="13"/><circle cx="720" cy="505" r="13"/></g></svg>`;

const svgData = svg => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);

// Add more default pictures here. The first one opens automatically.
const defaultPictures = [
  { name: "💜 Rumi, Mira & Zoey", src: svgData(popStars) },
  { name: "🐰 Rabbit & house", src: svgData(sample) },
  // { name: "My new picture", src: "images/new-photo.jpg" },
];

const pictureSelect = $('default-picture');
let customPhoto = null, activePicture = "0";

defaultPictures.forEach((item, i) => {
  pictureSelect.add(new Option(item.name, String(i)));
});

function loadPicture(url, onDone = () => {}, onError = () => {}) {
  const img = new Image();
  img.onload = () => onDone(img);
  img.onerror = onError;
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

// Changing the dropdown starts a new puzzle with that picture.
function selectPicture(value) {
  const id = ++uploadId;
  const src = value === 'custom' ? customPhoto : defaultPictures[Number(value)]?.src;
  if (!src) return;
  loadPicture(src, img => {
    if (id !== uploadId) return;
    picture = img;
    activePicture = value;
    pictureSelect.value = value;
    start();
  }, () => {
    if (id !== uploadId) return;
    pictureSelect.value = activePicture;
    $('message').textContent = 'Please choose a different picture.';
  });
}

pictureSelect.addEventListener('change', () => selectPicture(pictureSelect.value));

$('photo').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  e.target.value = '';
  const id = ++uploadId;
  const reader = new FileReader();
  const failed = () => {
    if (id !== uploadId) return;
    pictureSelect.value = activePicture;
    $('message').textContent = 'Please choose a different picture.';
  };
  reader.onload = () => {
    if (id !== uploadId) return;
    loadPicture(reader.result, img => {
      if (id !== uploadId) return;
      customPhoto = reader.result;
      if (!Array.from(pictureSelect.options).some(option => option.value === 'custom')) {
        pictureSelect.add(new Option('📷 My photo', 'custom'));
      }
      picture = img;
      activePicture = 'custom';
      pictureSelect.value = 'custom';
      start();
    }, failed);
  };
  reader.onerror = failed;
  reader.readAsDataURL(file);
});

$('difficulty').addEventListener('change', start);
$('shuffle').addEventListener('click', start);
$('again').addEventListener('click', start);
$('hint').addEventListener('change', e => board.classList.toggle('no-guide', !e.target.checked));

// Open the first built-in picture automatically.
selectPicture('0');
