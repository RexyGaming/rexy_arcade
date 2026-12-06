// =====================================================================
//  RUBY'S ROOM — a 6-year-old's bedroom, mapped from Rob's photos. Layout (items, guns) is levels/ruby.json.
//  The pea shooter sits on a little table in the middle, laid out as a teddy bears' picnic.
//    North wall: sash window (ombre curtains, bunting), white desk with a hutch, pink soft-toy rack in the corner.
//    West wall:  4×4 cube shelves with fabric bins, books and toys; bean bag in front.
//    South wall: boxed-in stair bulkhead with a picket fence on top, radiator, door (shelf above), wall shelves.
//    East wall:  pink with gold stars; pine loft bed with the doll's house underneath; purple chimney breast.
//    Dolls sit on little ledges all round the walls.
//  Puzzles (no written clues):
//    🏠 Doll's house — pop off its door, windows and chimney; then the front swings open on the ∞ frozen-pea supply
//    🪟 Curtains     — hit each curtain until it comes off its rings
//    🎀 Dolls        — knock every doll off the wall ledges
//    💡 / 🛎️ Lamp    — pop the bulb under the tulip shade, swing the shade
//    🔥 Bunting      — shoot one end pin (it half falls), then the other: it lands on the desk lamp and catches fire
//    🪞 / 🪟 Glass   — smash the mirror; smash all 12 window panes
//    🦖 Poster       — shoot all four drawing pins off the Rexy poster and it falls
//    🎨 Drawers      — every drawer opens when shot and spills paint pots; each pot bursts when shot
//    🟢 Slime        — 3 hits burst the slime tub: on its shelf it slimes the wall, knocked off first only the floor
//    🧸 Picnic       — knock all 4 teddies over and the whole toy tea set off the table
//    📦 Door shelf   — shoot both brackets off the teal shelf over the door: it crashes down, boxes and all
//    🪑 Chairs       — a hit rocks a chair back; three quick hits while it is still rocked back tip it right over
//  The rainbow kitty sits on the south shelves, as far from the fire as the room allows (Ruby's rule).
//  Clappy: in the cardboard box on the shelf over the door. 3 frozen peas knock the lid off.
// =====================================================================
let X = null;
const S = {};
const texCache = new Map();
const once = (k, f) => { if (!texCache.has(k)) texCache.set(k, f()); return texCache.get(k); };
const hex = c => '#' + c.toString(16).padStart(6, '0');

// ---------- textures ----------
const gingham = (X, a, b) => once('ging' + a + b, () => X.canvasTex(64, 64, (g, w, h) => {
  g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
  g.fillStyle = a; g.globalAlpha = 0.55; for (let i = 0; i < 4; i++) { g.fillRect(i * 16, 0, 8, h); g.fillRect(0, i * 16, w, 8); }
  g.globalAlpha = 1; g.fillStyle = b; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) g.fillRect(i * 16, j * 16, 8, 8);
}, [6, 4]));
function curtainTex(X) {
  return once('curtain', () => X.canvasTex(64, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#c9a8e8'); gr.addColorStop(0.45, '#e8c4dc'); gr.addColorStop(0.7, '#f2dcc4'); gr.addColorStop(1, '#a8dcc8');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) { g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(x, 0, 3, h); }
  }));
}
const starWall = X => once('starwall', () => X.canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = '#f48cc6'; g.fillRect(0, 0, w, h);
  const star = (x, y, r) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * 0.22 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
  g.fillStyle = '#e8b048';
  for (const [x, y, r] of [[60, 60, 18], [180, 150, 12], [300, 50, 22], [420, 170, 14], [470, 60, 10], [110, 210, 10], [250, 220, 16], [360, 110, 9]]) star(x, y, r);
}, [3, 1]));
const viewTex = X => once('garden', () => X.canvasTex(256, 256, (g, w, h) => {
  g.fillStyle = '#6a9a3a'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) {
    g.fillStyle = ['#4f7f2a', '#8ab83a', '#c8d84a', '#3a6a22', '#a8c840', '#e0d050'][i % 6];
    g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 6 + Math.random() * 14, 4 + Math.random() * 8, Math.random() * 3, 0, 7); g.fill();
  }
  g.fillStyle = 'rgba(255,255,240,.18)'; g.fillRect(0, 0, w, h * 0.3);
}));
const tulipTex = X => once('tulips', () => X.canvasTex(512, 128, (g, w, h) => {
  g.fillStyle = '#fbf6ee'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 85, y = 50 + (i % 2) * 14;
    g.strokeStyle = '#4a8a3a'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 10); g.lineTo(x + 2, h - 6); g.stroke();
    g.fillStyle = '#5aa04a'; g.beginPath(); g.ellipse(x + 10, y + 40, 4, 14, 0.6, 0, 7); g.fill();
    g.fillStyle = i % 3 ? '#e0283a' : '#f04a8a';
    g.beginPath(); g.moveTo(x - 14, y - 12); g.lineTo(x - 7, y - 2); g.lineTo(x, y - 14); g.lineTo(x + 7, y - 2); g.lineTo(x + 14, y - 12); g.quadraticCurveTo(x + 14, y + 16, x, y + 16); g.quadraticCurveTo(x - 14, y + 16, x - 14, y - 12); g.fill();
  }
}));
function binTex(X, kind) {
  return once('bin:' + kind, () => X.canvasTex(64, 64, (g, w, h) => {
    const bg = { grey: '#5a5e66', yellow: '#d8a92a', cats: '#1c1c1e', dots: '#f2f0ea', diamonds: '#d9a33a', pink: '#e87ab0' }[kind] || '#5a5e66';
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (kind === 'yellow') { g.strokeStyle = '#f6edd6'; g.lineWidth = 3; for (let x = 6; x < w; x += 12) { g.beginPath(); for (let y = 0; y <= h; y += 4) g.lineTo(x + Math.sin(y / 5) * 2, y); g.stroke(); } }
    if (kind === 'cats') { g.fillStyle = '#f2f0ea'; for (let i = 0; i < 9; i++) { const x = 10 + (i % 3) * 21, y = 10 + Math.floor(i / 3) * 21; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); g.beginPath(); g.moveTo(x - 5, y - 2); g.lineTo(x - 4, y - 8); g.lineTo(x - 1, y - 4); g.moveTo(x + 5, y - 2); g.lineTo(x + 4, y - 8); g.lineTo(x + 1, y - 4); g.fill(); } }
    if (kind === 'dots') { g.fillStyle = '#1c1c1e'; for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 2.5, 0, 7); g.fill(); } }
    if (kind === 'diamonds') { g.fillStyle = '#f6edd6'; for (let y = 0; y < h; y += 10) for (let x = (y / 10) % 2 * 6; x < w; x += 12) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4, y + 5); g.lineTo(x, y + 10); g.lineTo(x - 4, y + 5); g.fill(); } }
    if (kind === 'pink') { g.fillStyle = '#ffffff'; for (let i = 0; i < 12; i++) { const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.arc(x - 2, y, 2.5, 0, 7); g.arc(x + 2, y, 2.5, 0, 7); g.moveTo(x - 4.5, y + 1); g.lineTo(x, y + 6); g.lineTo(x + 4.5, y + 1); g.fill(); } }
    g.fillStyle = 'rgba(0,0,0,.55)'; g.beginPath(); g.ellipse(w / 2, 12, 10, 4, 0, 0, 7); g.fill();   // the handle hole
  }));
}
function bookTex(X, color, n) {
  return once('kbook:' + color + n, () => X.canvasTex(64, 80, (g, w, h) => {
    g.fillStyle = hex(color); g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc(w / 2, 46, 16, 0, 7); g.fill();
    g.fillStyle = ['#e0283a', '#2a8ae0', '#f2b134', '#3cb878', '#a060e0'][n % 5]; g.beginPath(); g.arc(w / 2, 46, 10, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.fillRect(8, 8, w - 16, 10); g.fillStyle = hex(color); g.fillRect(12, 11, w - 24, 4);
  }));
}
const houseFront = X => once('dollfront', () => X.canvasTex(256, 220, (g, w, h) => {
  g.fillStyle = '#f7c6d9'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffe3ee'; for (let y = 6; y < h; y += 14) g.fillRect(0, y, w, 2);
  g.fillStyle = '#ffffff'; g.fillRect(0, h / 2 - 3, w, 6);   // the floor line (the windows and door are real, and pop off)
  g.fillStyle = '#e04a8a'; g.beginPath(); g.arc(122, 92, 9, 0, 7); g.arc(136, 92, 9, 0, 7); g.moveTo(114, 96); g.lineTo(129, 112); g.lineTo(144, 96); g.fill();
}));
const posterCats = X => once('cats', () => X.canvasTex(200, 256, (g, w, h) => {
  g.fillStyle = '#fbe8b8'; g.fillRect(0, 0, w, h);
  const cols = ['#f2a03a', '#7ac0e8', '#e86aa8', '#f2d24a', '#8ad08a', '#c8a0f0'];
  for (let i = 0; i < 6; i++) {
    const x = 40 + (i % 3) * 60, y = 70 + Math.floor(i / 3) * 110;
    g.fillStyle = cols[i]; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill();
    g.beginPath(); g.moveTo(x - 24, y - 8); g.lineTo(x - 18, y - 40); g.lineTo(x - 4, y - 22); g.moveTo(x + 24, y - 8); g.lineTo(x + 18, y - 40); g.lineTo(x + 4, y - 22); g.fill();
    g.fillStyle = '#111'; g.fillRect(x - 18, y - 6, 14, 8); g.fillRect(x + 4, y - 6, 14, 8); g.fillRect(x - 4, y - 4, 8, 2);
    g.fillStyle = cols[(i + 2) % 6]; g.fillRect(x - 22, y + 26, 44, 40);
  }
  g.strokeStyle = '#d8a060'; g.lineWidth = 14; g.setLineDash([4, 3]); g.strokeRect(4, 4, w - 8, h - 8);   // tinsel
}));
const growTex = X => once('grow', () => X.canvasTex(80, 300, (g, w, h) => {
  g.fillStyle = '#f2ece0'; g.fillRect(0, 0, w, h); g.fillStyle = '#1c1c1e';
  g.font = '900 20px Arial Black, sans-serif'; g.textAlign = 'center'; g.fillText('GROW', w / 2, 30); g.font = '12px Arial'; g.fillText('wild', w / 2, 44);
  for (let i = 0; i < 4; i++) { const y = 80 + i * 55; g.beginPath(); g.ellipse(w / 2, y, 18, 14, 0, 0, 7); g.fill(); g.fillStyle = '#f2ece0'; g.beginPath(); g.arc(w / 2 - 6, y - 3, 3, 0, 7); g.arc(w / 2 + 6, y - 3, 3, 0, 7); g.fill(); g.fillStyle = '#1c1c1e'; }
  for (let y = 60; y < h; y += 10) g.fillRect(w - 10, y, 6, 1);
}));
const nameTex = X => once('name', () => X.canvasTex(128, 48, (g, w, h) => {
  g.fillStyle = '#e8287a'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 30px Arial Black, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('RUBY', w / 2, h / 2 + 2);
}));
const abcTex = X => once('abc', () => X.canvasTex(128, 128, (g, w, h) => {
  g.fillStyle = '#3a6ad0'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#f2d24a'; g.font = 'bold 13px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const s = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 - Math.PI / 2; g.fillText(s[i], 64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52); }
  g.fillStyle = '#fff'; g.font = '900 16px Arial Black, sans-serif'; g.fillText('LEARNING', 64, 56); g.fillText('LETTERS', 64, 76);
}));
const photoTex = (X, seed) => once('photo' + seed, () => X.canvasTex(96, 72, (g, w, h) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, ['#9ad0f0', '#f0d0a0', '#b0e0b0', '#e0b0d0'][seed % 4]); gr.addColorStop(1, ['#4a8a3a', '#c08050', '#5a9ad0', '#8a6aa0'][seed % 4]);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2 + seed % 2; i++) { const x = 25 + i * 24; g.fillStyle = '#f2c8a8'; g.beginPath(); g.arc(x, 30, 8, 0, 7); g.fill(); g.fillStyle = ['#e0283a', '#2a8ae0', '#f2b134'][i]; g.fillRect(x - 9, 38, 18, 26); }
}));

const rainbowTex = X => once('rainbow', () => X.canvasTex(32, 128, (g, w, h) => {
  ['#ff5a7a', '#ffa04a', '#ffe04a', '#6ad86a', '#5ab0ff', '#b07aff'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * h / 6, w, h / 6 + 1); });
}));
const blobTex = X => once('blob', () => X.canvasTex(128, 128, g => {
  g.fillStyle = '#ffffff'; g.beginPath();
  for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = 28 + Math.random() * 18; const x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.fill();
  for (let i = 0; i < 12; i++) { const a = Math.random() * 6.3, r = 44 + Math.random() * 16; g.beginPath(); g.arc(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 2 + Math.random() * 6, 0, 7); g.fill(); }
}));
const scorchTex = X => once('scorch', () => X.canvasTex(128, 128, g => {
  for (let i = 0; i < 7; i++) {
    const x = 64 + (Math.random() - 0.5) * 30, y = 64 + (Math.random() - 0.5) * 30, r = 30 + Math.random() * 26, gr = g.createRadialGradient(x, y, 2, x, y, r);
    gr.addColorStop(0, 'rgba(12,8,6,.55)'); gr.addColorStop(0.55, 'rgba(36,22,12,.35)'); gr.addColorStop(1, 'rgba(90,55,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
}));
const paneTex = (X, broken) => once('pane' + broken, () => X.canvasTex(128, 128, (g, w, h) => {
  if (!broken) {   // whole glass: a faint tint and two diagonal glints
    g.fillStyle = 'rgba(220,240,255,.16)'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.moveTo(18, h); g.lineTo(48, h); g.lineTo(w, 30); g.lineTo(w, 8); g.fill();
    g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.moveTo(60, h); g.lineTo(70, h); g.lineTo(w, 66); g.lineTo(w, 56); g.fill();
    return;
  }
  // smashed: jagged shards left round the frame, a hole in the middle
  g.fillStyle = 'rgba(225,242,255,.5)'; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.2;
  const edge = (x0, y0, x1, y1, nx, ny) => { g.beginPath(); g.moveTo(x0, y0); for (let i = 1; i < 7; i++) { const t = i / 7, d = 6 + Math.random() * 26; g.lineTo(x0 + (x1 - x0) * t + nx * d, y0 + (y1 - y0) * t + ny * d); } g.lineTo(x1, y1); g.closePath(); g.fill(); g.stroke(); };
  edge(0, 0, w, 0, 0, 1); edge(w, 0, w, h, -1, 0); edge(w, h, 0, h, 0, -1); edge(0, h, 0, 0, 1, 0);
}));
const crackTex = X => once('crack', () => X.canvasTex(128, 128, g => {
  g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    let x = 64, y = 64, a = i / 9 * Math.PI * 2 + Math.random() * 0.4; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 5; k++) { a += (Math.random() - 0.5) * 0.7; x += Math.cos(a) * 12; y += Math.sin(a) * 12; g.lineTo(x, y); }
    g.stroke();
  }
  g.globalAlpha = 0.7; g.beginPath(); g.arc(64, 64, 13, 0, 7); g.stroke(); g.globalAlpha = 0.4; g.beginPath(); g.arc(64, 64, 30, 0, 7); g.stroke();
}));

// ---------- props (all the movable things) ----------
const props = {
  // a sitting toy kitten; o.rainbow makes Ruby's rainbow kitty
  kitten(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), rb = !!o.rainbow;
    const fur = rb ? std(0xffffff, { map: rainbowTex(X), roughness: 0.8 }) : std(o.color ?? 0xf2a03a, { roughness: 1 });
    const m = (geo, mat, x, y, z) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, z); g.add(q); return q; };
    m(new THREE.SphereGeometry(0.045, 16, 12), fur, 0, -0.012, 0).scale.set(1, 1.05, 1.12);
    m(new THREE.SphereGeometry(0.036, 16, 12), fur, 0, 0.056, 0.012);
    for (const s of [-1, 1]) {
      const e = m(new THREE.ConeGeometry(0.013, 0.028, 8), fur, s * 0.021, 0.092, 0.008); e.rotation.z = -s * 0.3;
      m(new THREE.SphereGeometry(0.0065, 8, 6), std(0x1c1c1e), s * 0.013, 0.062, 0.044);
      m(new THREE.SphereGeometry(0.012, 8, 6), fur, s * 0.02, -0.05, 0.04);
      for (const k of [-1, 1]) m(new THREE.BoxGeometry(0.018, 0.0015, 0.0015), std(0x3a3a3a), s * 0.03, 0.05 + k * 0.004, 0.044).rotation.z = s * k * 0.2;   // whiskers
    }
    m(new THREE.SphereGeometry(0.006, 8, 6), std(0xf28aa0), 0, 0.052, 0.047);
    const tail = m(new THREE.TorusGeometry(0.036, 0.008, 6, 12, Math.PI * 1.1), fur, 0, -0.05, -0.01); tail.rotation.x = Math.PI / 2;
    m(new THREE.TorusGeometry(0.02, 0.005, 6, 12), std(o.bow ?? (rb ? 0xffffff : 0xe0283a)), 0, 0.028, 0.012).rotation.x = Math.PI / 2;   // collar
    if (rb) { const st = m(new THREE.OctahedronGeometry(0.01), std(0xf2c84a, { metalness: 0.6, roughness: 0.25 }), 0, 0.022, 0.045); st.scale.z = 0.4; }
    return { g, shapes: [[new CANNON.Sphere(0.048), [0, -0.01, 0]], [new CANNON.Sphere(0.035), [0, 0.056, 0.012]]], mass: 0.12, base: 0.058, name: rb ? 'Rainbow kitty' : 'Toy kitten', pts: rb ? 600 : 250 };
  },
  // a teddy bear guest at the picnic (sits on a chair; the room scores him itself when he's knocked over)
  picnicbear(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), s = o.s ?? 1, col = o.color ?? 0xb07a4a;
    const ted = new THREE.Group(); ted.position.y = -0.13 * s; g.add(ted);
    const f = std(col, { roughness: 1 }), muz = std(0xf6dcc0, { roughness: 1 });
    const m = (geo, mat, px, py, pz) => { const q = new THREE.Mesh(geo, mat); q.position.set(px * s, py * s, pz * s); q.scale.setScalar(s); q.castShadow = true; ted.add(q); return q; };
    m(new THREE.SphereGeometry(0.11, 14, 10), f, 0, 0.1, 0).scale.set(s, s * 1.1, s * 0.9);
    m(new THREE.SphereGeometry(0.085, 14, 10), f, 0, 0.27, 0);
    m(new THREE.SphereGeometry(0.035, 10, 8), muz, 0, 0.255, 0.075);
    for (const sd of [-1, 1]) {
      m(new THREE.SphereGeometry(0.032, 8, 6), f, sd * 0.065, 0.34, 0);
      m(new THREE.SphereGeometry(0.011, 8, 6), std(0x111111), sd * 0.03, 0.29, 0.075);
      m(new THREE.SphereGeometry(0.04, 8, 6), f, sd * 0.1, 0.12, 0.05);
      m(new THREE.SphereGeometry(0.045, 8, 6), f, sd * 0.06, 0.02, 0.1);
    }
    m(new THREE.TorusGeometry(0.02, 0.009, 6, 10), std(o.bow ?? 0xe0283a), 0, 0.2, 0.07);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.1 * s, 0.05 * s, 0.09 * s)), [0, -0.08 * s, 0]], [new CANNON.Sphere(0.1 * s), [0, -0.02 * s, 0]], [new CANNON.Sphere(0.085 * s), [0, 0.14 * s, 0]]],
      mass: 0.35 * s, base: 0.13 * s, name: 'Picnic teddy', pts: 0, course: true, hit: teddyHit };
  },
  // Ruby's toy tea set on the picnic table: plastic, so it bounces rather than breaks
  toytea(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), k = o.kind || 'cup', c = std(o.color ?? 0xf28ac0, { roughness: 0.35 }), wh = std(0xffffff, { roughness: 0.3 });
    const m = (geo, mat, x, y, z) => { const q = new THREE.Mesh(geo, mat); q.position.set(x, y, z); q.castShadow = true; g.add(q); return q; };
    if (k === 'teapot') {
      m(new THREE.SphereGeometry(0.05, 14, 10), wh, 0, 0, 0).scale.y = 0.85;
      m(new THREE.CylinderGeometry(0.007, 0.01, 0.06, 6), wh, 0.05, 0.015, 0).rotation.z = -0.9;
      m(new THREE.TorusGeometry(0.025, 0.007, 6, 12, Math.PI), c, -0.05, 0.005, 0).rotation.z = Math.PI / 2;
      m(new THREE.CylinderGeometry(0.025, 0.03, 0.012, 12), c, 0, 0.042, 0);
      m(new THREE.SphereGeometry(0.012, 8, 6), c, 0, 0.054, 0);
      return { g, shapes: [[new CANNON.Sphere(0.048)]], mass: 0.08, base: 0.042, name: 'Toy teapot', pts: 150 };
    }
    if (k === 'cake') {
      m(new THREE.CylinderGeometry(0.022, 0.017, 0.026, 10), std(0xe8b880), 0, -0.008, 0);
      m(new THREE.SphereGeometry(0.024, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), c, 0, 0.004, 0);
      m(new THREE.SphereGeometry(0.007, 6, 4), std(0xe0283a), 0, 0.03, 0);
      return { g, shapes: [[new CANNON.Cylinder(0.024, 0.018, 0.045, 8), [0, 0.001, 0]]], mass: 0.03, base: 0.021, name: 'Toy cupcake', pts: 100 };
    }
    m(new THREE.CylinderGeometry(0.038, 0.033, 0.006, 14), c, 0, -0.015, 0);
    m(new THREE.CylinderGeometry(0.024, 0.017, 0.032, 12), wh, 0, 0.004, 0);
    m(new THREE.TorusGeometry(0.009, 0.003, 6, 10), wh, 0.026, 0.006, 0);
    return { g, shapes: [[new CANNON.Cylinder(0.038, 0.034, 0.038, 10), [0, 0.001, 0]]], mass: 0.03, base: 0.018, name: 'Toy teacup', pts: 100 };
  },
  // spills out of the drawers; bursts when shot
  paintpot(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), c = o.color ?? 0xe0283a;
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.028, 0.045, 16), std(0xfafafa, { roughness: 0.35 })));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0305, 0.0295, 0.022, 16), std(c, { roughness: 0.3 })); g.add(band);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.012, 16), std(c, { roughness: 0.4 })); lid.position.y = 0.028; g.add(lid);
    return { g, shapes: [[new CANNON.Cylinder(0.032, 0.03, 0.058, 10), [0, 0.006, 0]]], mass: 0.08, base: 0.023, name: 'Paint pot', pts: 0, hit: paintPop };
  },
  // the big tub of slime: 3 hits and it bursts (see slimeHit)
  slime(o, X) {
    const { THREE, CANNON, std, canvasTex } = X, g = new THREE.Group(), r = 0.085, h = 0.13;
    const label = once('slimelabel', () => canvasTex(256, 64, (c, w, hh) => {
      c.fillStyle = '#e8287a'; c.fillRect(0, 0, w, hh); c.fillStyle = '#ffffff'; c.font = '900 28px Arial Black, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('SLIME!', w / 4, hh / 2 + 2); c.fillText('SLIME!', w * 3 / 4, hh / 2 + 2);
    }));
    const goo = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.95, r * 0.88, h * 0.82, 24), std(0x5ad82a, { roughness: 0.15, emissive: 0x1a4a0a })); goo.position.y = -h * 0.08;
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, h, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xc8ffb0, transparent: true, opacity: 0.45, roughness: 0.1, side: THREE.DoubleSide, depthWrite: false }));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.006, r * 0.975, 0.045, 24, 1, true), std(0xffffff, { map: label, roughness: 0.5 })); band.position.y = -0.005;
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.04, r * 1.04, 0.022, 24), std(0xa060e0, { roughness: 0.4 })); lid.position.y = h / 2 + 0.008;
    g.add(goo, tub, band, lid);
    return { g, shapes: [[new CANNON.Cylinder(r, r * 0.92, h + 0.02, 14), [0, 0.01, 0]]], mass: 1.2, base: h / 2, name: 'Slime tub', pts: 150, hit: slimeHit };
  },
  doll(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), style = o.style || 'rag';
    const dress = std(o.dress ?? 0xff7ab8, { roughness: 0.9 }), skin = std(o.skin ?? 0xf6d2b8, { roughness: 0.8 }), hair = std(o.hair ?? 0x8a4a22, { roughness: 1 });
    const m = (geo, mat, x, y, z, r) => { const k = new THREE.Mesh(geo, mat); k.position.set(x, y, z); if (r) k.rotation.set(...r); g.add(k); return k; };
    m(new THREE.ConeGeometry(0.068, 0.1, 18), dress, 0, -0.05, 0);                                     // skirt (sitting)
    m(new THREE.CylinderGeometry(0.024, 0.03, 0.06, 12), dress, 0, 0.025, 0);                         // body
    m(new THREE.SphereGeometry(0.038, 16, 12), skin, 0, 0.088, 0);                                    // head
    m(new THREE.SphereGeometry(0.041, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), hair, 0, 0.09, -0.004);
    for (const s of [-1, 1]) {
      m(new THREE.SphereGeometry(0.006, 6, 4), std(0x1c1c1e), s * 0.014, 0.092, 0.034);              // eyes
      m(new THREE.SphereGeometry(0.007, 6, 4), std(0xf28aa0), s * 0.022, 0.078, 0.03);               // cheeks
      m(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 6), skin, s * 0.034, 0.02, 0.008, [0.4, 0, s * 0.35]);   // arms
      m(new THREE.CylinderGeometry(0.01, 0.01, 0.07, 6), std(0xffffff), s * 0.022, -0.088, 0.05, [Math.PI / 2, 0, 0]);   // legs (tights)
      m(new THREE.SphereGeometry(0.012, 8, 6), std(o.shoes ?? 0xe0283a), s * 0.022, -0.088, 0.088);   // shoes
      if (style === 'rag') m(new THREE.SphereGeometry(0.016, 8, 6), hair, s * 0.042, 0.075, -0.006); // bunches
    }
    m(new THREE.BoxGeometry(0.012, 0.003, 0.003), std(0xc0283a), 0, 0.072, 0.036);                    // smile
    if (style === 'princess') { const c = m(new THREE.CylinderGeometry(0.02, 0.022, 0.018, 10, 1, true), std(0xf2c84a, { metalness: 0.6, roughness: 0.3, side: THREE.DoubleSide }), 0, 0.13, 0); c.rotation.x = -0.2; }
    if (style === 'fairy') for (const s of [-1, 1]) { const wg = m(new THREE.CircleGeometry(0.04, 12), new THREE.MeshStandardMaterial({ color: 0xc8f0ff, transparent: true, opacity: 0.6, side: THREE.DoubleSide }), s * 0.035, 0.03, -0.035); wg.scale.set(0.7, 1.2, 1); wg.rotation.y = s * 0.5; }
    if (style === 'ballerina') { const t = m(new THREE.TorusGeometry(0.06, 0.016, 6, 18), std(0xffd6ea, { roughness: 1 }), 0, -0.01, 0); t.rotation.x = Math.PI / 2; m(new THREE.SphereGeometry(0.016, 8, 6), hair, 0, 0.128, -0.01); }
    return { g, shapes: [[new CANNON.Cylinder(0.055, 0.066, 0.2, 10)]], mass: 0.15, base: 0.1, name: 'Doll', pts: 200 };
  },
  softtoy(o, X) {
    const { THREE, CANNON, std } = X, k = o.kind || 'bear', s = o.s || 1, g = new THREE.Group();
    const col = o.color ?? { bear: 0xb07a4a, bunny: 0xf2eee8, cat: 0x9a9aa2, penguin: 0x1c1c22, unicorn: 0xfaf6fa, pig: 0xf6a8c0, dog: 0xe8d0a8 }[k];
    const f = std(col, { roughness: 1 }), inner = std(k === 'penguin' ? 0xf6f6f6 : 0xf8d8e0, { roughness: 1 });
    const m = (geo, mat, x, y, z) => { const q = new THREE.Mesh(geo, mat); q.position.set(x * s, y * s, z * s); q.scale.setScalar(s); g.add(q); return q; };
    m(new THREE.SphereGeometry(0.07, 14, 10), f, 0, -0.02, 0).scale.set(s, s * 1.1, s * 0.9);
    m(new THREE.SphereGeometry(0.04, 10, 8), inner, 0, -0.02, 0.045);
    m(new THREE.SphereGeometry(0.056, 14, 10), f, 0, 0.08, 0);
    for (const sd of [-1, 1]) {
      if (k === 'bunny') { const e = m(new THREE.CapsuleGeometry(0.014, 0.07, 4, 8), f, sd * 0.022, 0.16, 0); e.rotation.z = sd * 0.15; }
      else if (k === 'cat' || k === 'unicorn') m(new THREE.ConeGeometry(0.018, 0.04, 8), f, sd * 0.034, 0.135, 0);
      else if (k !== 'penguin') m(new THREE.SphereGeometry(0.02, 8, 6), f, sd * 0.042, 0.125, 0);
      m(new THREE.SphereGeometry(0.009, 8, 6), std(0x111111), sd * 0.02, 0.09, 0.05);
      m(new THREE.SphereGeometry(0.024, 8, 6), f, sd * 0.068, -0.005, 0.02);                         // arms
      m(new THREE.SphereGeometry(0.026, 8, 6), f, sd * 0.04, -0.085, 0.04);                          // feet
    }
    if (k === 'penguin') m(new THREE.ConeGeometry(0.012, 0.03, 8), std(0xf2a020), 0, 0.075, 0.062).rotation.x = Math.PI / 2;
    else m(new THREE.SphereGeometry(0.018, 8, 6), inner, 0, 0.07, 0.05);                            // muzzle
    if (k === 'unicorn') { const h = m(new THREE.ConeGeometry(0.01, 0.05, 8), std(0xf2c84a, { metalness: 0.5, roughness: 0.3 }), 0, 0.15, 0.025); h.rotation.x = 0.4; m(new THREE.SphereGeometry(0.03, 8, 6), std(0xd890f0, { roughness: 1 }), 0, 0.1, -0.04); }
    if (k === 'pig') m(new THREE.CylinderGeometry(0.016, 0.016, 0.01, 10), std(0xf08aa8), 0, 0.075, 0.056).rotation.x = Math.PI / 2;
    if (o.bow) m(new THREE.TorusGeometry(0.012, 0.006, 6, 10), std(o.bow), 0.03, 0.125, 0.02);
    return { g, shapes: [[new CANNON.Sphere(0.08 * s), [0, -0.01 * s, 0]], [new CANNON.Sphere(0.055 * s), [0, 0.08 * s, 0]]], mass: 0.22 * s, base: 0.09 * s, name: k === 'bear' ? 'Teddy' : 'Soft toy', pts: 150 };
  },
  bin(o, X) {
    const { THREE, CANNON, std } = X, sz = 0.3, g = new THREE.Group(), kind = o.kind || 'grey';
    const face = std(0xffffff, { map: binTex(X, kind), roughness: 1 }), side = std({ grey: 0x55595f, yellow: 0xc89a24, cats: 0x1c1c1e, dots: 0xe8e6e0, diamonds: 0xc8962e, pink: 0xd86aa0 }[kind] ?? 0x55595f, { roughness: 1 });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), [side, side, side, side, face, side]));
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(sz / 2, sz / 2, sz / 2))]], mass: 0.2, base: sz / 2, slide: true, name: 'Toy bin', pts: 100 };
  },
  kbook(o, X) {
    const { THREE, CANNON, std } = X, flat = !!o.flat, col = o.color ?? 0x3cb878;
    const w = flat ? 0.24 : (o.w || 0.03), h = flat ? 0.018 : (o.h || 0.24), d = flat ? 0.22 : (o.d || 0.2);
    const cover = std(0xffffff, { map: bookTex(X, col, o.n || 0), roughness: 0.7 }), plain = std(col, { roughness: 0.7 }), pages = std(0xf6f0e0, { roughness: 0.9 });
    const mats = flat ? [plain, plain, cover, pages, pages, plain] : [cover, cover, pages, pages, plain, pages];
    const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mats));
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2))]], mass: flat ? 0.25 : 0.3, base: h / 2, slide: true, name: 'Book', pts: 60 };
  },
  snowglobe(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.035, 18), std(o.color ?? 0xd8283a, { roughness: 0.4 })); base.position.y = -0.047; g.add(base);
    const glass = new THREE.Mesh(new THREE.SphereGeometry(0.05, 18, 14), new THREE.MeshStandardMaterial({ color: 0xe8f6ff, transparent: true, opacity: 0.3, roughness: 0.05, depthWrite: false })); glass.position.y = 0.015; g.add(glass);
    const tree = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.045, 8), std(0x2a8a4a)); tree.position.y = 0.0; g.add(tree);
    for (let i = 0; i < 12; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.003, 4, 3), std(0xffffff)); f.position.set((Math.random() - 0.5) * 0.06, 0.015 + (Math.random() - 0.5) * 0.06, (Math.random() - 0.5) * 0.06); g.add(f); }
    return { g, shapes: [[new CANNON.Cylinder(0.048, 0.05, 0.13, 12)]], mass: 0.35, base: 0.065, name: 'Snow globe', pts: 400, brk: { glass: true, shard: 0xdff4ff, n: 14, spill: 0xffffff, spillR: 0.1 } };
  },
  globe(o, X) {
    const { THREE, CANNON, std, canvasTex } = X, g = new THREE.Group();
    const map = once('earth', () => canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#3a7ad8'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8d070'; for (let i = 0; i < 14; i++) { c.beginPath(); c.ellipse(Math.random() * w, 10 + Math.random() * 44, 6 + Math.random() * 12, 4 + Math.random() * 8, Math.random() * 3, 0, 7); c.fill(); } }));
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.02, 16), std(0x6a4a2a)); b.position.y = -0.09; g.add(b);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.06, 6), std(0xc8a050, { metalness: 0.6 })); st.position.y = -0.06; g.add(st);
    const s = new THREE.Mesh(new THREE.SphereGeometry(0.065, 20, 14), std(0xffffff, { map, roughness: 0.4 })); s.position.y = 0.025; s.rotation.z = 0.4; g.add(s);
    return { g, shapes: [[new CANNON.Cylinder(0.035, 0.045, 0.04, 10), [0, -0.08, 0]], [new CANNON.Sphere(0.065), [0, 0.025, 0]]], mass: 0.4, base: 0.1, name: 'Globe', pts: 250 };
  },
  pencilpot(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.09, 16), std(o.color ?? 0x7ac8e8, { roughness: 0.5 })));
    [0xe0283a, 0xf2b134, 0x3cb878, 0x2a8ae0, 0xa060e0].forEach((c, i) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 6), std(c)); p.position.set(Math.cos(i * 1.3) * 0.018, 0.04, Math.sin(i * 1.3) * 0.018); p.rotation.set(Math.sin(i) * 0.15, 0, Math.cos(i) * 0.15); g.add(p); });
    return { g, shapes: [[new CANNON.Cylinder(0.035, 0.035, 0.09, 10)]], mass: 0.2, base: 0.045, name: 'Pencil pot', pts: 80 };
  },
  jewelbox(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), c = std(o.color ?? 0xf28ac0, { roughness: 0.4 });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, 0.09), c));
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.135, 0.02, 0.095), c); lid.position.y = 0.04; g.add(lid);
    const heart = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), std(0xf2c84a, { metalness: 0.7, roughness: 0.25 })); heart.position.set(0, 0.02, 0.048); g.add(heart);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.067, 0.04, 0.047)), [0, 0.01, 0]]], mass: 0.25, base: 0.03, slide: true, name: 'Jewellery box', pts: 500 };
  },
  musicbox(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.08), std(o.color ?? 0x8ad8c8, { roughness: 0.4 })));
    const d = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.03, 8), std(0xffc0dc)); d.position.y = 0.05; g.add(d);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), std(0xf6d2b8)); hd.position.y = 0.07; g.add(hd);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.055, 0.035, 0.04))]], mass: 0.25, base: 0.035, slide: true, name: 'Music box', pts: 450 };
  },
  unicornlamp(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), w = std(0xffffff, { roughness: 0.35, emissive: 0x302820 });
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), w); b.scale.set(1, 0.9, 1.2); b.position.y = -0.03; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), w); h.position.set(0, 0.05, 0.03); g.add(h);
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.01, 0.05, 8), std(0xf2c84a, { metalness: 0.6, roughness: 0.25 })); horn.position.set(0, 0.105, 0.04); horn.rotation.x = 0.3; g.add(horn);
    for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), std(0x1c1c1e)); e.position.set(s * 0.02, 0.055, 0.07); g.add(e); }
    return { g, shapes: [[new CANNON.Sphere(0.06), [0, -0.03, 0]], [new CANNON.Sphere(0.045), [0, 0.05, 0.03]]], mass: 0.4, base: 0.085, name: 'Unicorn lamp', pts: 350, brk: { shard: 0xffffff, n: 12 } };
  },
  desklamp(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), c = std(o.color ?? 0x8ac8b8, { roughness: 0.4 });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.02, 16), c); b.position.y = -0.1; g.add(b);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.18, 6), c); arm.position.set(0, -0.01, 0); arm.rotation.x = -0.25; g.add(arm);
    const sh = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.07, 16, 1, true), std(o.color ?? 0x8ac8b8, { side: THREE.DoubleSide, roughness: 0.4 })); sh.position.set(0, 0.08, 0.04); sh.rotation.x = 0.9; g.add(sh);
    return { g, shapes: [[new CANNON.Cylinder(0.05, 0.06, 0.02, 10), [0, -0.1, 0]], [new CANNON.Box(new CANNON.Vec3(0.03, 0.09, 0.04)), [0, 0.0, 0.02]]], mass: 0.4, base: 0.11, name: 'Desk lamp', pts: 200 };
  },
  hamper(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), r = 0.19, h = 0.44;
    g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.95, h, 20, 1, true), new THREE.MeshStandardMaterial({ color: o.color ?? 0xf03a9a, transparent: true, opacity: 0.8, side: THREE.DoubleSide, roughness: 0.9 })));
    const rim = new THREE.Mesh(new THREE.TorusGeometry(r, 0.01, 6, 24), std(0xc8287a)); rim.rotation.x = Math.PI / 2; rim.position.y = h / 2; g.add(rim);
    const cl = new THREE.Mesh(new THREE.SphereGeometry(r * 0.9, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(0xe8b0d0, { roughness: 1 })); cl.scale.y = 0.4; cl.position.y = h / 2 - 0.04; g.add(cl);
    return { g, shapes: [[new CANNON.Cylinder(r, r * 0.95, h, 12)]], mass: 0.35, base: h / 2, name: 'Laundry basket', pts: 120 };
  },
  storebox(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), w = 0.46, h = 0.24, d = 0.3;
    const clear = new THREE.MeshStandardMaterial({ color: 0xe8f0f4, transparent: true, opacity: 0.45, roughness: 0.2, depthWrite: false });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clear));
    [0xf2a8c8, 0xb0e0f0, 0xf6f0a0, 0xffffff].forEach((c, i) => { const k = new THREE.Mesh(new THREE.BoxGeometry(w - 0.06, 0.045, d - 0.05), std(c, { roughness: 1 })); k.position.y = -h / 2 + 0.03 + i * 0.048; k.rotation.y = (i - 1.5) * 0.08; g.add(k); });
    const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.01, 0.02, d + 0.01), std(o.color ?? 0x8a6a9a, { roughness: 0.6 })); lid.position.y = h / 2; g.add(lid);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(w / 2, h / 2 + 0.01, d / 2))]], mass: 0.4, base: h / 2 + 0.01, slide: true, name: 'Storage box', pts: 100 };
  },
  pirateship(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.09, 0.12), std(0x5a3a22, { roughness: 0.7 })); hull.position.y = -0.08; g.add(hull);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.12), std(0x7a5232)); deck.position.set(-0.1, -0.015, 0); g.add(deck);
    for (const x of [-0.04, 0.07]) {
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 6), std(0x3a2414)); mast.position.set(x, 0.07, 0); g.add(mast);
      const sail = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.09), std(0x1c1c1e, { side: THREE.DoubleSide })); sail.position.set(x, 0.08, 0.008); sail.rotation.y = Math.PI / 2; g.add(sail);
    }
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 0.025), std(0xe0283a, { side: THREE.DoubleSide })); flag.position.set(0.09, 0.17, 0); flag.rotation.y = Math.PI / 2; g.add(flag);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.15, 0.045, 0.06)), [0, -0.08, 0]], [new CANNON.Box(new CANNON.Vec3(0.08, 0.1, 0.01)), [0.015, 0.06, 0]]], mass: 0.5, base: 0.125, name: 'Pirate ship', pts: 300 };
  },
  snowman(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), w = std(0xfafafa, { roughness: 1 });
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 10), w); b.position.y = -0.04; g.add(b);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), w); h.position.y = 0.06; g.add(h);
    const n = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.05, 8), std(0xf2802a)); n.position.set(0, 0.06, 0.06); n.rotation.x = Math.PI / 2; g.add(n);
    for (const s of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.006, 6, 4), std(0x111111)); e.position.set(s * 0.016, 0.075, 0.04); g.add(e);
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.08, 4), std(0x5a3a22)); a.position.set(s * 0.08, 0.0, 0); a.rotation.z = s * 1.0; g.add(a);
    }
    return { g, shapes: [[new CANNON.Sphere(0.065), [0, -0.04, 0]], [new CANNON.Sphere(0.045), [0, 0.06, 0]]], mass: 0.2, base: 0.105, name: 'Snowman', pts: 150 };
  },
  lunchbox(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group(), c = std(o.color ?? 0xf2c43a, { roughness: 0.4 });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.13), c));
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 12, Math.PI), std(0xe0283a)); hd.position.y = 0.05; g.add(hd);
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.1, 0.05, 0.065))]], mass: 0.3, base: 0.05, slide: true, name: 'Lunch box', pts: 80 };
  },
  basket(o, X) {
    const { THREE, CANNON, std, canvasTex } = X, g = new THREE.Group(), w = 0.28, h = 0.2, d = 0.28;
    const weave = std(0xffffff, { map: once('wicker', () => canvasTex(64, 64, (c, W, H) => { c.fillStyle = '#9a6a3a'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8945a'; for (let y = 0; y < H; y += 8) for (let x = (y / 8 % 2) * 8; x < W; x += 16) c.fillRect(x, y, 8, 6); })), roughness: 1 });
    g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), weave));
    [[0xe0283a, -0.06], [0x2a8ae0, 0.02], [0xf2b134, 0.08]].forEach(([c, x]) => { const t = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), std(c, { roughness: 0.8 })); t.position.set(x, h / 2, (x * 3) % 0.06); g.add(t); });
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(w / 2, h / 2 + 0.02, d / 2))]], mass: 0.5, base: h / 2, slide: true, name: 'Toy basket', pts: 100 };
  },
  crayons(o, X) {
    const { THREE, CANNON, std } = X, g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.03, 0.07), std(o.color ?? 0xf2d24a, { roughness: 0.6 })));
    [0xe0283a, 0x2a8ae0, 0x3cb878, 0xa060e0, 0xf2802a].forEach((c, i) => { const k = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.08, 6), std(c)); k.rotation.z = Math.PI / 2; k.position.set(0.005, 0.017, -0.025 + i * 0.012); g.add(k); });
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.05, 0.02, 0.035))]], mass: 0.12, base: 0.015, slide: true, name: 'Crayons', pts: 60 };
  },
  clothes(o, X) {
    const { THREE, CANNON, std } = X, cols = o.colors || [0xf2a8c8, 0x7ac8e8, 0xe0283a], g = new THREE.Group();
    let y = -0.04;
    cols.forEach((c, i) => { const k = new THREE.Mesh(new THREE.BoxGeometry(0.28 - i * 0.04, 0.035, 0.22 - i * 0.03), std(c, { roughness: 1 })); k.position.set(i % 2 ? 0.02 : -0.015, y + 0.0175, i % 2 ? -0.015 : 0.01); k.rotation.y = (i - 1) * 0.35; g.add(k); y += 0.032; });
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(0.14, 0.05, 0.11))]], mass: 0.4, base: 0.05, slide: true, name: 'Clothes pile', pts: 60 };
  },
  // tiny things inside the doll's house
  mini(o, X) {
    const { THREE, CANNON, std } = X, k = o.kind || 'doll', g = new THREE.Group();
    const m = (geo, c, x, y, z) => { const q = new THREE.Mesh(geo, std(c, { roughness: 0.6 })); q.position.set(x, y, z); g.add(q); return q; };
    let sh, base, name;
    if (k === 'bed') { m(new THREE.BoxGeometry(0.12, 0.03, 0.08), 0xffffff, 0, -0.01, 0); m(new THREE.BoxGeometry(0.1, 0.012, 0.075), o.color ?? 0xf28ac0, 0.005, 0.01, 0); m(new THREE.BoxGeometry(0.01, 0.06, 0.08), 0xf2c4dc, -0.06, 0.005, 0); sh = [0.06, 0.025, 0.04]; base = 0.025; name = "Doll's bed"; }
    else if (k === 'sofa') { m(new THREE.BoxGeometry(0.11, 0.03, 0.05), o.color ?? 0x8ad8c8, 0, -0.01, 0); m(new THREE.BoxGeometry(0.11, 0.04, 0.012), o.color ?? 0x8ad8c8, 0, 0.02, -0.02); sh = [0.055, 0.025, 0.025]; base = 0.025; name = "Doll's sofa"; }
    else if (k === 'bath') { m(new THREE.CylinderGeometry(0.04, 0.035, 0.035, 14), 0xffffff, 0, 0, 0).scale.set(1.4, 1, 0.8); m(new THREE.CylinderGeometry(0.034, 0.034, 0.002, 14), 0x9ad4f0, 0, 0.017, 0).scale.set(1.4, 1, 0.8); sh = [0.055, 0.018, 0.03]; base = 0.018; name = "Doll's bath"; }
    else if (k === 'piano') { m(new THREE.BoxGeometry(0.09, 0.07, 0.035), 0x1c1c22, 0, 0, 0); m(new THREE.BoxGeometry(0.08, 0.006, 0.015), 0xffffff, 0, 0.0, 0.024); sh = [0.045, 0.035, 0.025]; base = 0.035; name = "Doll's piano"; }
    else { m(new THREE.CylinderGeometry(0.012, 0.02, 0.045, 10), o.color ?? 0xe0283a, 0, -0.01, 0); m(new THREE.SphereGeometry(0.012, 10, 8), 0xf6d2b8, 0, 0.022, 0); m(new THREE.SphereGeometry(0.013, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), o.hair ?? 0xf2c84a, 0, 0.024, -0.002); sh = [0.016, 0.035, 0.016]; base = 0.033; name = 'Tiny doll'; }
    return { g, shapes: [[new CANNON.Box(new CANNON.Vec3(...sh))]], mass: 0.06, base, slide: true, name, pts: 400 };
  },
};

// ---------- puzzles ----------
function buildLamp(X) {
  const { THREE, CANNON, std, addMesh, mats, scene, world, syncBodyTo, rnd } = X;
  const pivot = new THREE.Group(); pivot.position.set(0.05, 2.4, -0.55); scene.add(pivot);
  addMesh(new THREE.CylinderGeometry(0.004, 0.004, 0.33, 6), std(0xffffff), 0, -0.165, 0, { cast: false, parent: pivot });
  addMesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 12), std(0xffffff), 0, -0.01, 0, { cast: false, parent: pivot });
  const shade = addMesh(new THREE.CylinderGeometry(0.2, 0.2, 0.24, 28, 1, true), std(0xffffff, { map: tulipTex(X), side: THREE.DoubleSide, roughness: 0.8, emissive: 0x4a3a30 }), 0, -0.45, 0, { cast: false, parent: pivot });
  const bulb = addMesh(new THREE.SphereGeometry(0.05, 12, 8), new THREE.MeshBasicMaterial({ color: 0xfff2c4 }), 0, -0.6, 0, { cast: false, parent: pivot });
  const light = new THREE.PointLight(0xffe2c0, 2.2, 6, 1.5); light.position.set(0, -0.62, 0); pivot.add(light);
  const sb = new CANNON.Body({ mass: 0, material: mats.mWall, shape: new CANNON.Cylinder(0.19, 0.19, 0.22, 12) }); world.addBody(sb);
  const bb = new CANNON.Body({ mass: 0, material: mats.mWall, shape: new CANNON.Sphere(0.055) }); world.addBody(bb);
  const L = { pivot, shade, bulb, light, sb, bb, ax: 0, az: 0, wx: 0, wz: 0, broken: false };
  sb.decalParent = shade; sb.label = 'Lampshade'; bb.label = 'Light bulb';
  sb.onPea = (p, pt, n, P) => {
    const v = p.body.velocity, k = 0.12 * Math.sqrt(P.mass / X.PEA.mass);
    L.wz += v.x * k; L.wx -= v.z * k; X.sfx.swing();
    if (!X.secret('swing', 250, '🛎️ LAMPSHADE SWING! +£25')) X.award(20, pt);
    return true;
  };
  bb.onPea = (p, pt) => {
    if (L.broken) return false;
    L.broken = true; bulb.visible = false; light.intensity = 0; world.removeBody(bb);
    for (let i = 0; i < 18; i++) X.addDebris(X.geoShard, X.dmat(0xfffbe8, { op: 0.6 }), pt, rnd(0.006, 0.016), new THREE.Vector3(rnd(-1, 1), rnd(-0.5, 1), rnd(-1, 1)), { sy: 0.3 });
    X.flash(pt, 0xfff2c4, 8); X.sfx.pop(); X.sfx.shatter();
    if (!X.secret('bulb', 300, '💡 BULB POPPED! +£30')) X.award(300, pt);
    return false;
  };
  pivot.updateMatrixWorld(true); syncBodyTo(sb, shade); syncBodyTo(bb, bulb);
  S.lamp = L;
}
function updateLamp(dt) {
  const L = S.lamp, k = 9.82 / 0.5;
  if (Math.abs(L.wx) + Math.abs(L.wz) + Math.abs(L.ax) + Math.abs(L.az) < 1e-4) return;
  L.wx += (-k * Math.sin(L.ax) - 0.35 * L.wx) * dt; L.ax += L.wx * dt;
  L.wz += (-k * Math.sin(L.az) - 0.35 * L.wz) * dt; L.az += L.wz * dt;
  L.pivot.rotation.set(L.ax, 0, L.az);
  X.syncBodyTo(L.sb, L.shade); if (!L.broken) X.syncBodyTo(L.bb, L.bulb);
}

// curtains: each panel ripples when hit; enough hits (a frozen pea counts double) tear it off its rings
function buildCurtain(X, x0, x1, top, z, len) {
  const { THREE, std, addMesh, staticBody, mats, scene } = X;
  const w = x1 - x0, cx = (x0 + x1) / 2, grp = new THREE.Group(); grp.position.set(cx, top, z); scene.add(grp);
  const geo = new THREE.PlaneGeometry(w, len, 18, 8); geo.translate(0, -len / 2, 0);
  const pos = geo.attributes.position, base = Float32Array.from(pos.array);
  for (let i = 0; i < pos.count; i++) pos.setZ(i, Math.sin((pos.getX(i) / w + 0.5) * Math.PI * 7) * 0.03);
  base.set(pos.array); geo.computeVertexNormals();
  const mesh = addMesh(geo, std(0xffffff, { map: curtainTex(X), side: THREE.DoubleSide, roughness: 1 }), 0, 0, 0, { parent: grp });
  for (let i = 0; i < 6; i++) addMesh(new THREE.TorusGeometry(0.02, 0.004, 4, 10), std(0xb8a0d0), -w / 2 + 0.03 + i * (w - 0.06) / 5, 0.015, 0, { parent: grp, cast: false });
  const body = staticBody(w, len, 0.06, cx, top - len / 2, z, mats.mWall); body.decalParent = mesh; body.label = 'Curtain';
  const C = { grp, mesh, geo, base, body, w, len, hits: 0, rip: 0, t: 0, state: 'up', vy: 0, crumple: 1 };
  body.onPea = (p) => {
    if (C.state !== 'up') return false;
    C.hits += p.kind === 'f' ? 2 : 1; C.rip = Math.min(1.5, C.rip + 0.8); X.sfx.swing();
    if (C.hits >= 5) { C.state = 'fall'; X.world.removeBody(body); X.sfx.creak(); }
    return true;
  };
  (S.curtains ||= []).push(C);
}
function updateCurtains(dt) {
  for (const C of S.curtains) {
    if (C.state === 'up' && C.rip > 0.001) {
      C.t += dt; C.rip *= Math.exp(-dt * 2.2);
      const pos = C.geo.attributes.position;
      for (let i = 0; i < pos.count; i++) { const y = C.base[i * 3 + 1], k = -y / C.len; pos.setZ(i, C.base[i * 3 + 2] + Math.sin(C.t * 9 + y * 6 + C.base[i * 3] * 4) * 0.05 * C.rip * k); }
      pos.needsUpdate = true;
    } else if (C.state === 'fall') {
      C.vy -= 9.8 * dt * 0.7; C.grp.position.y += C.vy * dt; C.grp.position.z += dt * 0.12;
      if (C.grp.position.y - C.len * C.crumple <= 0.01) { C.crumple = Math.max(0.12, C.crumple - dt * 2.5); C.grp.scale.y = C.crumple; C.grp.position.y = 0.01 + C.len * C.crumple; }
      if (C.crumple <= 0.12) { C.state = 'down'; X.sfx.slam(); }
    }
  }
  if (!S.curtainsDone && S.curtains.every(C => C.state !== 'up')) { S.curtainsDone = true; X.secret('curtains', 600, '🪟 CURTAINS DOWN! +£60'); }
}

// the doll's house under the bed: its front swings open after enough hits (a frozen pea counts triple)
function buildDollHouse(X, x0, x1, z0, z1) {
  const { THREE, std, addMesh, staticBox, staticBody, mats, makeDoor, SURF, CABS } = X;
  const d = x1 - x0, w = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, H = 0.6;
  const pink = std(0xf7c6d9, { roughness: 0.7 }), white = std(0xffffff, { roughness: 0.6 }), roof = std(0xe04a8a, { roughness: 0.6 });
  staticBox(d, 0.04, w, cx, 0.02, cz, white);                                                  // base
  staticBox(0.02, H, w, x1 - 0.01, H / 2, cz, pink, mats.mWall);                               // back
  for (const z of [z0 + 0.01, z1 - 0.01]) staticBox(d, H, 0.02, cx, H / 2, z, pink, mats.mWall);
  staticBox(d - 0.02, 0.02, w - 0.04, cx - 0.01, 0.31, cz, white);                             // first floor
  staticBox(d, 0.02, w, cx, H + 0.01, cz, white);                                              // attic floor
  SURF.push({ x0, x1, z0, z1, y: 0.04 }, { x0, x1, z0, z1, y: 0.32 });
  CABS.push({ x0: x0 - 0.02, x1, z0, z1 });
  // wallpaper in the four rooms + a divider between left and right rooms (looks only)
  [[0.04, z0, 0xfff0b0], [0.04, cz, 0xc8f0e0], [0.32, z0, 0xe8d0ff], [0.32, cz, 0xd0e8ff]].forEach(([y, za, c]) =>
    addMesh(new THREE.PlaneGeometry(w / 2 - 0.02, 0.26), std(c, { roughness: 1 }), x1 - 0.021, y + 0.13, za + w / 4, { ry: -Math.PI / 2, cast: false }));
  addMesh(new THREE.BoxGeometry(d - 0.06, 0.26, 0.01), white, cx + 0.02, 0.17, cz, { cast: false });
  addMesh(new THREE.BoxGeometry(d - 0.06, 0.26, 0.01), white, cx + 0.02, 0.45, cz, { cast: false });
  // gable roof, ridge running front to back
  for (const s of [-1, 1]) {
    const run = w / 2 + 0.03, rise = 0.22, len = Math.hypot(run, rise);
    const r = addMesh(new THREE.BoxGeometry(d + 0.04, 0.02, len), roof, cx, H + rise / 2 + 0.02, cz + s * run / 2);
    r.rotation.x = s * Math.atan2(rise, run);
    staticBody(d + 0.04, 0.02, len, cx, H + rise / 2 + 0.02, cz + s * run / 2, mats.mWall).quaternion.setFromEuler(s * Math.atan2(rise, run), 0, 0);
  }
  const gable = new THREE.Shape(); gable.moveTo(-w / 2, 0); gable.lineTo(w / 2, 0); gable.lineTo(0, 0.22); gable.closePath();
  addMesh(new THREE.ShapeGeometry(gable), std(0xf7c6d9, { side: THREE.DoubleSide }), x0 - 0.001, H + 0.02, cz, { ry: -Math.PI / 2, cast: false });
  // the opening front: it only swings open once every door, window and the chimney has been shot off
  const frontMat = std(0xffffff, { map: houseFront(X), roughness: 0.7 });
  const D = S.house = makeDoor({
    hinge: [x0 - 0.001, H / 2 + 0.02, z0], dir: [0, 1], n: [-1, 0], w, h: H - 0.02, t: 0.02, mat: frontMat, label: "Doll's house", openAng: 1.6,
    onHit(D) { if (!D.isOpen) D.rattle(); },
  });
  buildPeaSupply(X, cx + 0.015, 0.04, z1 - 0.19);
  const glass = std(0x9ad4f0, { roughness: 0.15, emissive: 0x1a3a4a }), gap = std(0x2a1a30, { roughness: 1 }), fz = 0.01;   // fz: the front face, in the panel's own frame
  const P = S.pieces = [];
  // a piece: grp is already placed; its static body follows it; one hit and it flies off
  const piece = (grp, bw, bh, bd, label, r) => {
    grp.parent.updateMatrixWorld(true);
    const body = new X.CANNON.Body({ mass: 0, material: mats.mWall }); body.addShape(new X.CANNON.Box(new X.CANNON.Vec3(bw / 2, bh / 2, bd / 2)));
    X.world.addBody(body); X.syncBodyTo(body, grp); body.decalParent = grp; body.label = label;
    const Pc = { grp, body, off: false };
    body.onPea = (p, pt) => {
      if (Pc.off) return false;
      Pc.off = true; X.world.removeBody(body);
      const v = p.body.velocity;
      flyOff(grp, new THREE.Vector3(-0.9 + v.x * 0.08, X.rnd(0.9, 1.5), X.rnd(-0.5, 0.5) + v.z * 0.08), r);
      X.sfx.pop(); X.award(100, pt);
      if (P.every(q => q.off)) { D.openDoor(); X.secret('dollhouse', 800, "🏠 DOLL'S HOUSE OPEN! ∞ frozen peas inside! +£80"); }
      return true;
    };
    P.push(Pc);
  };
  const win = (lx, ly) => {
    const g = new THREE.Group(); g.position.set(lx, ly, fz + 0.006); D.mesh.add(g);
    addMesh(new THREE.BoxGeometry(0.13, 0.12, 0.01), white, 0, 0, 0, { parent: g });
    addMesh(new THREE.PlaneGeometry(0.1, 0.09), glass, 0, 0, 0.0055, { parent: g, cast: false });
    addMesh(new THREE.BoxGeometry(0.008, 0.09, 0.004), white, 0, 0, 0.007, { parent: g, cast: false });
    addMesh(new THREE.BoxGeometry(0.1, 0.008, 0.004), white, 0, 0, 0.007, { parent: g, cast: false });
    addMesh(new THREE.BoxGeometry(0.15, 0.02, 0.03), std(0xf080b0), 0, -0.07, 0.012, { parent: g });   // window box
    [0xe0283a, 0xffd24a, 0xa060e0].forEach((c, i) => addMesh(new THREE.SphereGeometry(0.012, 8, 6), std(c), -0.04 + i * 0.04, -0.054, 0.014, { parent: g, cast: false }));
    addMesh(new THREE.PlaneGeometry(0.12, 0.11), gap, lx, ly, fz + 0.0007, { parent: D.mesh, cast: false });   // the dark hole it leaves
    piece(g, 0.15, 0.15, 0.03, "Doll's house window", 0.015);
  };
  win(-0.2, 0.13); win(0.2, 0.13); win(-0.2, -0.13);
  {   // front door
    const g = new THREE.Group(); g.position.set(0.17, -0.185, fz + 0.007); D.mesh.add(g);
    addMesh(new THREE.BoxGeometry(0.14, 0.21, 0.008), white, 0, 0.005, -0.002, { parent: g });
    addMesh(new THREE.BoxGeometry(0.115, 0.19, 0.012), std(0xe04a8a, { roughness: 0.5 }), 0, 0, 0.002, { parent: g });
    addMesh(new THREE.SphereGeometry(0.009, 8, 6), std(0xf2c84a, { metalness: 0.6, roughness: 0.3 }), 0.04, 0, 0.01, { parent: g, cast: false });
    addMesh(new THREE.CircleGeometry(0.025, 14), glass, 0, 0.05, 0.0085, { parent: g, cast: false });
    addMesh(new THREE.PlaneGeometry(0.115, 0.19), gap, 0.17, -0.185, fz + 0.0007, { parent: D.mesh, cast: false });
    piece(g, 0.14, 0.21, 0.02, "Doll's house door", 0.01);
  }
  {   // round window in the gable
    const g = new THREE.Group(); g.position.set(x0 - 0.008, H + 0.09, cz); g.rotation.y = -Math.PI / 2; X.scene.add(g);
    addMesh(new THREE.TorusGeometry(0.032, 0.008, 8, 20), white, 0, 0, 0, { parent: g });
    addMesh(new THREE.CircleGeometry(0.03, 16), glass, 0, 0, -0.001, { parent: g, cast: false });
    addMesh(new THREE.CircleGeometry(0.03, 16), gap, x0 - 0.002, H + 0.09, cz, { ry: -Math.PI / 2, cast: false });
    piece(g, 0.11, 0.11, 0.02, "Doll's house window", 0.008);
  }
  {   // chimney on the roof slope
    const dz = 0.13, ry = H + 0.02 + 0.22 * (1 - dz / (w / 2 + 0.03));
    const g = new THREE.Group(); g.position.set(x0 + 0.09, ry + 0.035, cz + dz); X.scene.add(g);
    addMesh(new THREE.BoxGeometry(0.06, 0.13, 0.06), std(0xc8504a, { roughness: 0.9 }), 0, 0, 0, { parent: g });
    addMesh(new THREE.BoxGeometry(0.075, 0.02, 0.075), white, 0, 0.065, 0, { parent: g });
    addMesh(new THREE.BoxGeometry(0.035, 0.003, 0.035), std(0x1c1c1e), 0, 0.076, 0, { parent: g, cast: false });
    piece(g, 0.075, 0.15, 0.075, "Doll's house chimney", 0.03);
  }
}

// the ∞ frozen-pea supply in the doll's house (ground floor): once the front is open, every hit gives 3 frozen peas
function buildPeaSupply(X, x, y, z) {
  const { THREE, std, addMesh, staticBody, canvasTex } = X;
  const tex = once('peabox', () => canvasTex(128, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#d8f3ff'); gr.addColorStop(1, '#5aa8e0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2e6f9e'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = '#123a5a'; g.textAlign = 'center'; g.font = 'bold 22px Arial Black, Arial'; g.fillText('FROZEN', w / 2, 32); g.font = 'bold 44px Arial Black, Arial'; g.fillText('∞', w / 2, 76);
    for (let i = 0; i < 10; i++) { g.fillStyle = '#7cc63a'; g.beginPath(); g.arc(22 + Math.random() * 84, 92 + Math.random() * 22, 6, 0, 7); g.fill(); }
  }));
  const face = std(0xffffff, { map: tex, roughness: 0.3, emissive: 0x2f7fbf, emissiveIntensity: 0.3 }), side = std(0x7cc3ea, { roughness: 0.3 }), s = 0.15, h = 0.14;
  const crate = addMesh(new THREE.BoxGeometry(s, h, s), [side, face, face, side, side, side], x, y + h / 2, z);
  const cb = staticBody(s, h, s, x, y + h / 2, z); cb.decalParent = crate; cb.label = 'Frozen pea supply';
  S.supply = { cool: 0 };
  cb.onPea = (p, pt) => {
    if (!S.house.isOpen || S.supply.cool > 0) return true;
    S.supply.cool = 0.25;
    const who = p.owner || X.players[0];
    for (let i = 0; i < 3; i++) who.ammo.unshift('f');
    X.floatText('+3 ❄', pt, 'big'); X.sfx.frost(); X.renderPod(who);
    for (let i = 0; i < 6; i++) X.puff(pt, 0xeaf8ff, 0.03, 0.8, new THREE.Vector3(X.rnd(-0.5, -0.1), X.rnd(0.1, 0.5), X.rnd(-0.3, 0.3)));
    return true;
  };
}

// ---------- shared effects ----------
// decals that grow in: paint, slime and scorch marks, cast out from a point onto whatever is around it
const decalMat = (kind, color) => once('dm:' + kind + color, () => new X.THREE.MeshStandardMaterial({
  map: kind === 'scorch' ? scorchTex(X) : blobTex(X), color: kind === 'scorch' ? 0xffffff : color, transparent: true, depthWrite: false,
  roughness: kind === 'slime' ? 0.12 : kind === 'paint' ? 0.35 : 1, polygonOffset: true, polygonOffsetFactor: -4 }));
function splatter(from, n, reach, kind, color, size, bias, aimAt) {
  const { THREE, CANNON, world, scene, rnd } = X;
  const res = new CANNON.RaycastResult(), a = new CANNON.Vec3(from.x, from.y, from.z), b = new CANNON.Vec3(), Z = new THREE.Vector3(0, 0, 1);
  const geo = once('decalGeo', () => new THREE.PlaneGeometry(1, 1));
  for (let i = 0; i < n; i++) {
    let d, r;
    if (aimAt) { const t = aimAt(i); d = t.clone().sub(from); r = d.length() + 0.1; d.normalize(); }
    else { d = new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(); if (bias) d.add(bias).normalize(); r = reach * rnd(0.5, 1); }
    b.set(from.x + d.x * r, from.y + d.y * r, from.z + d.z * r);
    res.reset(); world.raycastClosest(a, b, { collisionFilterMask: 1, skipBackfaces: true }, res);
    let bd = null, hp, nrm, dist;
    if (res.hasHit) { bd = res.body; hp = new THREE.Vector3().copy(res.hitPointWorld); nrm = new THREE.Vector3().copy(res.hitNormalWorld); dist = res.distance; }
    else if (d.y < 0 && -from.y / d.y <= r) { dist = -from.y / d.y; hp = from.clone().addScaledVector(d, dist); hp.y = 0; nrm = new THREE.Vector3(0, 1, 0); }   // the floor (rays don't see its plane)
    else continue;
    if (bd && bd.item && (bd.item.gone || bd.item.name === 'Rainbow kitty')) continue;   // Ruby's rule: nothing messes up the rainbow kitty
    const m = new THREE.Mesh(geo, decalMat(kind, color));
    m.position.copy(hp).addScaledVector(nrm, 0.002 + Math.random() * 0.003);
    m.quaternion.setFromUnitVectors(Z, nrm); m.rotateZ(Math.random() * 6.3);
    m.renderOrder = 2; m.scale.set(0.001, 0.001, 1); scene.add(m);
    const parent = bd ? (bd.item ? bd.item.g : bd.decalParent) : null;
    if (parent) { parent.updateMatrixWorld(true); parent.attach(m); }
    const far = aimAt ? 0 : dist / reach;
    (S.grow ||= []).push({ m, s: size * rnd(0.7, 1.3) * (1 - far * 0.4), t: -i * 0.004, dur: kind === 'scorch' ? 2.5 : 0.3 });
  }
}
function updateGrow(dt) {
  if (!S.grow) return;
  for (let i = S.grow.length - 1; i >= 0; i--) {
    const g = S.grow[i]; g.t += dt; if (g.t < 0) continue;
    const k = Math.min(1, g.t / g.dur), s = g.s * (1 - Math.pow(1 - k, 3)); g.m.scale.set(s, s, 1);
    if (k >= 1) S.grow.splice(i, 1);
  }
}
// a crack mark on a sheet of glass, where the pea hit
function crackOn(glassMesh, pt, size) {
  const { THREE } = X;
  const m = new THREE.Mesh(once('crackGeo', () => new THREE.PlaneGeometry(1, 1)), once('crackMat', () => new THREE.MeshBasicMaterial({ map: crackTex(X), transparent: true, depthWrite: false })));
  glassMesh.add(m); m.position.copy(glassMesh.worldToLocal(pt.clone())); m.position.z = 0.001; m.rotation.z = Math.random() * 6.3; m.scale.setScalar(size); m.renderOrder = 5;
}
// something shot off (doll's house windows, drawing pins): tumbles away and settles on whatever is below
function flyOff(obj, v, r = 0.02) {
  X.scene.attach(obj);
  (S.fly ||= []).push({ m: obj, v, av: new X.THREE.Vector3(X.rnd(-9, 9), X.rnd(-9, 9), X.rnd(-9, 9)), r, rest: false });
}
function updateFly(dt) {
  for (const f of S.fly || []) {
    if (f.rest) continue;
    const p = f.m.position; f.v.y -= 9.8 * dt; p.addScaledVector(f.v, dt);
    f.m.rotation.x += f.av.x * dt; f.m.rotation.y += f.av.y * dt; f.m.rotation.z += f.av.z * dt;
    if (p.x < -2.28) { p.x = -2.28; f.v.x *= -0.3; } if (p.x > 2.28) { p.x = 2.28; f.v.x *= -0.3; }
    if (p.z < -1.98) { p.z = -1.98; f.v.z *= -0.3; } if (p.z > 1.98) { p.z = 1.98; f.v.z *= -0.3; }
    const fl = X.surfaceAt(p.x, p.z, p.y) + f.r;
    if (p.y <= fl && f.v.y < 0) {
      p.y = fl;
      if (f.v.y < -1.2) { f.v.y *= -0.3; f.v.x *= 0.5; f.v.z *= 0.5; f.av.multiplyScalar(0.4); }
      else { f.rest = true; const q = Math.PI / 2; f.m.rotation.x = Math.round(f.m.rotation.x / q) * q; f.m.rotation.z = Math.round(f.m.rotation.z / q) * q; }
    }
  }
}

// ---------- the new puzzles ----------
// bunting: a short swag from a pin over the desk to a knot on the curtain pole's end, then a long swag across the
// window to a second pin. Shoot one pin: its swag drops and dangles from the knot. Shoot the other: the whole lot
// slips off the pole, lands across the desk lamp and catches fire.
function buildBunting(X, z) {
  const { THREE, std, addMesh, staticBody, mats, scene } = X;
  const pW = new THREE.Vector3(-1.62, 2.12, z + 0.1), tie = new THREE.Vector3(-0.96, 2.15, z + 0.105), pE = new THREE.Vector3(1.25, 2.2, z + 0.12);
  const nW = 5, nE = 11, n = nW + nE, up = [];
  for (let i = 0; i <= nW; i++) { const t = i / nW; up.push(new THREE.Vector3().lerpVectors(pW, tie, t).add(new THREE.Vector3(0, -Math.sin(t * Math.PI) * 0.12, 0))); }
  for (let i = 1; i <= nE; i++) { const t = i / nE; up.push(new THREE.Vector3().lerpVectors(tie, pE, t).add(new THREE.Vector3(0, -Math.sin(t * Math.PI) * 0.3, 0))); }
  const cols = [0x2a4ab0, 0x2a9a5a, 0xf2c43a, 0xe0283a, 0xf06aa8, 0x1c8ab0];
  const tri = new THREE.Shape(); tri.moveTo(-0.055, 0); tri.lineTo(0.055, 0); tri.lineTo(0, -0.12); tri.closePath();
  const triGeo = new THREE.ShapeGeometry(tri), flags = [];
  for (let i = 1; i < n; i++) if (i !== nW) flags.push({ i, m: addMesh(triGeo, std(cols[i % cols.length], { side: THREE.DoubleSide, roughness: 1 }), 0, 0, 0, { cast: false }), burn: 0 });
  addMesh(new THREE.SphereGeometry(0.013, 8, 6), std(0xf6f0e0), tie.x, tie.y + 0.012, tie.z, { cast: false });   // the knot on the pole
  const Bt = S.bunt = { up, cur: up.map(v => v.clone()), from: null, to: null, t: 1, dur: 1, n, nW, flags, ropeMat: std(0xf6f0e0), rope: null, state: 0, lie: 0, fire: -1, acc: 0, done: {} };
  setRope();
  [pW, pE].forEach((p, k) => {
    const pin = new THREE.Group(); pin.position.set(p.x, p.y, z + 0.012); scene.add(pin);
    const c = std([0xe0283a, 0x2a8ae0][k], { roughness: 0.3 });
    addMesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), c, 0, 0, 0.008, { parent: pin, rx: Math.PI / 2 });
    addMesh(new THREE.CylinderGeometry(0.008, 0.013, 0.022, 10), c, 0, 0, 0.024, { parent: pin, rx: Math.PI / 2 });
    const b = staticBody(0.1, 0.1, 0.14, p.x, p.y, z + 0.07, mats.mWall); b.label = 'Drawing pin';
    let off = false;
    b.onPea = (pea, pt) => {
      if (off) return false;
      off = true; X.world.removeBody(b); flyOff(pin, new THREE.Vector3(X.rnd(-0.5, 0.5), 0.8, 1.2), 0.012); X.sfx.pop(); X.award(50, pt);
      buntingDrop(k); return true;
    };
  });
}
function setRope() {
  const Bt = S.bunt, { THREE } = X, pts = Bt.cur;
  if (Bt.rope) { X.scene.remove(Bt.rope); Bt.rope.geometry.dispose(); }
  Bt.rope = X.addMesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.003, 4), Bt.ropeMat, 0, 0, 0, { cast: false });
  for (const f of Bt.flags) {
    const p = pts[f.i], a = pts[f.i - 1], b = pts[f.i + 1];
    f.m.position.copy(p); f.m.rotation.set(-Math.PI / 2 * Bt.lie, 0, Math.atan2(b.y - a.y, b.x - a.x) * (1 - Bt.lie) + (f.i % 3 - 1) * 0.3 * Bt.lie);
  }
}
function buntingDrop(k) {
  const Bt = S.bunt;
  Bt.state++; Bt.from = Bt.cur.map(v => v.clone()); Bt.t = 0;
  if (Bt.state === 1) { Bt.to = dangle(k); Bt.dur = 0.8; X.sfx.swing(); }
  else { Bt.to = drape(); Bt.dur = 0.9; X.sfx.creak(); }
}
function dangle(k) {   // the swag on side k (0 west, 1 east) hangs straight down from the knot, piling up on anything below
  const { THREE } = X, Bt = S.bunt, to = Bt.cur.map(v => v.clone()), sg = k ? 1 : -1;
  const idx = []; if (k) for (let i = Bt.nW + 1; i <= Bt.n; i++) idx.push(i); else for (let i = Bt.nW - 1; i >= 0; i--) idx.push(i);
  let p = Bt.cur[Bt.nW].clone(); p.z += 0.015;
  for (const i of idx) {
    const L = Bt.up[i].distanceTo(Bt.up[i - sg]), s = X.surfaceAt(p.x, p.z, p.y) + 0.008;
    if (p.y - L >= s) p = new THREE.Vector3(p.x + sg * 0.01, p.y - L, p.z);
    else { const drop = Math.max(0, p.y - s), nx = p.x + sg * Math.sqrt(Math.max(0, L * L - drop * drop)); p = new THREE.Vector3(nx, X.surfaceAt(nx, p.z, s + 0.01) + 0.008, p.z); }
    to[i] = p.clone();
  }
  return to;
}
function drape() {     // where it all lands: along the desk, over the lamp, then off the end of the desk onto the floor
  const { THREE } = X, Bt = S.bunt, L = S.dlamp, to = [];
  let s = 0;
  for (let i = 0; i <= Bt.n; i++) {
    if (i) s += Bt.up[i].distanceTo(Bt.up[i - 1]);
    const x = -1.58 + s * 0.8, z = L.z - 0.02 + Math.sin(s * 4) * 0.035;
    let y = X.surfaceAt(x, z, 1.0) + 0.006;
    const dl = Math.hypot(x - L.x, z - L.z); if (dl < 0.12) y = Math.max(y, L.top + 0.006 - dl * 0.6);
    to.push(new THREE.Vector3(x, y, z));
  }
  return to;
}
function updateBunting(dt) {
  const Bt = S.bunt, { THREE } = X;
  if (Bt.t < 1) {
    Bt.t = Math.min(1, Bt.t + dt / Bt.dur);
    const e = Bt.t * Bt.t;
    for (let i = 0; i <= Bt.n; i++) Bt.cur[i].lerpVectors(Bt.from[i], Bt.to[i], e);
    if (Bt.state === 2) Bt.lie = e;
    setRope();
    if (Bt.t >= 1 && Bt.state === 2) { Bt.fire = 0; X.sfx.boom(); X.flash(new THREE.Vector3(S.dlamp.x, S.dlamp.top, S.dlamp.z), 0xff8a2a, 6, 0.5); }
  }
  if (Bt.fire < 0 || Bt.fire > 9) return;
  // 🔥 the bunting on the lamp burns: flames spread along it, flags char and drop away, scorch marks bloom on desk and wall
  Bt.fire += dt;
  const f = Bt.fire, L = S.dlamp, k = f < 0.8 ? f / 0.8 : f < 6 ? 1 : Math.max(0, (9 - f) / 3), reach = Math.min(0.55, 0.12 + f * 0.12);
  const near = []; for (let i = 0; i <= Bt.n; i++) if (Math.abs(Bt.cur[i].x - L.x) < reach) near.push(Bt.cur[i]);
  near.push(new THREE.Vector3(L.x, L.top, L.z));
  Bt.acc += dt * 70 * k;
  while (Bt.acc > 1) {
    Bt.acc--;
    const p = near[(Math.random() * near.length) | 0].clone().add(new THREE.Vector3(X.rnd(-0.02, 0.02), 0.01, X.rnd(-0.02, 0.02)));
    X.puff(p, [0xffd24a, 0xff8a1f, 0xff4a1f][(Math.random() * 3) | 0], X.rnd(0.015, 0.04), X.rnd(0.25, 0.55), new THREE.Vector3(X.rnd(-0.1, 0.1), X.rnd(0.3, 0.8), X.rnd(-0.1, 0.1)), { glow: true, grow: 1.2, lift: 1 });
    if (Math.random() < 0.3) X.puff(p.add(new THREE.Vector3(0, 0.08, 0)), 0x3a3634, X.rnd(0.03, 0.06), X.rnd(1.8, 3), new THREE.Vector3(X.rnd(-0.1, 0.1), X.rnd(0.3, 0.6), X.rnd(-0.05, 0.05)), { grow: 3, lift: 0.25 });
    if (Math.random() < 0.05) X.sfx.crackle();
  }
  L.fireLight.intensity = k * (2.5 + Math.random() * 1.5);
  const black = new THREE.Color(0x1a1410);
  for (const fl of Bt.flags) {
    if (fl.gone || Math.abs(Bt.cur[fl.i].x - L.x) > reach) continue;
    fl.burn = Math.min(1, fl.burn + dt * 0.7); fl.m.material.color.lerp(black, dt * 1.5);
    if (fl.burn >= 1) { fl.gone = true; fl.m.visible = false; for (let j = 0; j < 4; j++) X.addDebris(X.geoShard, X.dmat(0x2a2420), fl.m.position, X.rnd(0.01, 0.02), new THREE.Vector3(X.rnd(-0.3, 0.3), X.rnd(0.2, 0.6), X.rnd(-0.3, 0.3)), { sy: 0.2 }); }
  }
  Bt.ropeMat.color.lerp(black, dt * 0.25);
  L.shade.material.color.lerp(black, dt * 0.3);
  const top = new THREE.Vector3(L.x, L.top, L.z);
  if (f > 0.5 && !Bt.done.a) {
    Bt.done.a = true;
    splatter(top, 6, 0.5, 'scorch', 0, 0.32, new THREE.Vector3(0, -1.5, 0));            // the desk round the lamp
    splatter(top, 10, 0.9, 'scorch', 0, 0.38, new THREE.Vector3(0, 0.9, -1.3));          // the hutch and the wall behind
    X.secret('bunting', 1200, '🔥 THE BUNTING CAUGHT FIRE! +£120');
  }
  if (f > 2.5 && !Bt.done.b) {
    Bt.done.b = true;
    splatter(top, 12, 1.3, 'scorch', 0, 0.45, new THREE.Vector3(0, 1.6, -1.2));         // up the wall: big black marks
    splatter(new THREE.Vector3(L.x + 0.3, 0.6, L.z), 6, 0.6, 'scorch', 0, 0.3, new THREE.Vector3(0, -1.2, -0.5));
    L.bulb.visible = false; L.light.intensity = 0; X.sfx.pop();
  }
}

// a little bedside lamp on the desk (the bunting lands on it)
function buildDeskLamp(X, x, y, z) {
  const { THREE, std, addMesh, staticBody, mats, scene } = X;
  const pink = std(0xf6a8c8, { roughness: 0.4 });
  addMesh(new THREE.CylinderGeometry(0.045, 0.05, 0.016, 16), pink, x, y + 0.008, z);
  addMesh(new THREE.CylinderGeometry(0.006, 0.006, 0.15, 6), std(0xffffff), x, y + 0.09, z);
  const shade = addMesh(new THREE.CylinderGeometry(0.035, 0.07, 0.08, 18, 1, true), std(0xfff0f6, { side: THREE.DoubleSide, roughness: 0.8, emissive: 0x4a3a30 }), x, y + 0.19, z, { cast: false });
  const bulb = addMesh(new THREE.SphereGeometry(0.022, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff2c4 }), x, y + 0.165, z, { cast: false });
  const light = new THREE.PointLight(0xffd8a0, 0.5, 1.2, 2); light.position.set(x, y + 0.15, z); scene.add(light);
  const fireLight = new THREE.PointLight(0xff7a2a, 0, 2.6, 1.6); fireLight.position.set(x, y + 0.35, z + 0.05); scene.add(fireLight);
  const b = staticBody(0.1, 0.24, 0.1, x, y + 0.12, z, mats.mWall); b.decalParent = shade; b.label = 'Desk lamp';
  S.dlamp = { x, z, top: y + 0.23, shade, bulb, light, fireLight };
}

// the mirror on the bulkhead: cracks, then smashes (a frozen pea smashes it straight away)
function buildMirror(X, x, y, z) {
  const { THREE, std, addMesh, staticBody, mats, rnd } = X;
  addMesh(new THREE.BoxGeometry(0.02, 0.36, 0.6), std(0x5a3a22), x + 0.01, y, z);
  const backing = addMesh(new THREE.PlaneGeometry(0.54, 0.3), std(0x3a3a40, { roughness: 0.9 }), x + 0.0205, y, z, { ry: Math.PI / 2, cast: false });
  const glass = addMesh(new THREE.PlaneGeometry(0.54, 0.3), std(0xd6e6f0, { metalness: 0.1, roughness: 0.1, emissive: 0x2a3a44 }), x + 0.022, y, z, { ry: Math.PI / 2, cast: false });
  for (const dz of [-0.13, 0.06, 0.1]) addMesh(new THREE.PlaneGeometry(dz > 0.08 ? 0.012 : 0.03, 0.26), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }), dz, 0, 0.0008, { parent: glass, rz: 0.45, cast: false });
  const body = staticBody(0.014, 0.3, 0.54, x + 0.016, y, z, mats.mWall); body.decalParent = glass; body.label = 'Mirror';
  let hits = 0, broken = false;
  body.onPea = (p, pt) => {
    if (broken) return true;
    hits += p.kind === 'f' ? 3 : 1;
    if (hits < 3) { crackOn(glass, pt, 0.2); X.sfx.tink(p.kind); return true; }
    broken = true; glass.visible = false; body.decalParent = backing;
    for (let i = 0; i < 26; i++) X.addDebris(X.geoShard, X.dmat(0xdff4ff, { op: 0.6 }), pt, rnd(0.01, 0.03), new THREE.Vector3(rnd(0.3, 2), rnd(0.2, 1.5), rnd(-1, 1)), { sy: 0.35 });
    X.sfx.shatter(); X.flash(pt, 0xffffff, 2, 0.2);
    X.secret('mirror', 500, '🪞 MIRROR SMASHED! +£50');
    return true;
  };
}

// the 12 window panes: a pea cracks a pane, the next one smashes it (a frozen pea smashes it straight away)
function buildPanes(X, wx0, wx1, wy0, wy1, z) {
  const { THREE, staticBody, mats, addMesh, rnd } = X, pw = (wx1 - wx0) / 3, ph = (wy1 - wy0) / 4;
  const mat = new THREE.MeshBasicMaterial({ map: paneTex(X, false), transparent: true, depthWrite: false });
  const broke = new THREE.MeshBasicMaterial({ map: paneTex(X, true), transparent: true, depthWrite: false });
  S.panes = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    const cx = wx0 + pw * (c + 0.5), cy = wy0 + ph * (r + 0.5);
    const glass = addMesh(new THREE.PlaneGeometry(pw - 0.015, ph - 0.015), mat, cx, cy, z + 0.009, { cast: false }); glass.renderOrder = 3;
    const body = staticBody(pw - 0.01, ph - 0.01, 0.012, cx, cy, z + 0.009, mats.mWall); body.decalParent = glass; body.label = 'Window pane';
    const Pn = { glass, body, cracked: false, broken: false };
    body.onPea = (p, pt) => {
      if (Pn.broken) return false;
      if (p.kind !== 'f' && !Pn.cracked) { Pn.cracked = true; crackOn(glass, pt, 0.22); X.sfx.tink('n'); return true; }
      Pn.broken = true; X.world.removeBody(body);
      glass.material = broke; for (const c of [...glass.children]) glass.remove(c);   // jagged bits left in the frame (the cracks and splats go with the glass)
      for (let i = 0; i < 14; i++) X.addDebris(X.geoShard, X.dmat(0xdff4ff, { op: 0.55 }), pt, rnd(0.01, 0.03), new THREE.Vector3(rnd(-0.6, 0.6), rnd(-0.2, 0.8), rnd(0.3, 1.2)), { sy: 0.35 });
      X.sfx.shatter(); X.award(60, pt);
      if (S.panes.every(q => q.broken)) X.secret('panes', 1200, '🪟 EVERY WINDOW PANE SMASHED! +£120');
      return false;   // the pea carries on through
    };
    S.panes.push(Pn);
  }
}

// the Rexy poster: four drawing pins hold it up; each one shot off lets its corner curl; all four and it falls
function buildPoster(X, cx, cy, z) {
  const { THREE, std, addMesh, staticBody, mats, scene, canvasTex } = X, w = 0.44, h = 0.58;
  const draw = (g, W, H, img) => {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2a1a6a'); gr.addColorStop(0.6, '#8a2a9a'); gr.addColorStop(1, '#e8287a');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 73) % W, (i * 131) % H, 1 + (i % 3), 0, 7); g.fill(); }
    g.textAlign = 'center'; g.fillStyle = '#ffd24a'; g.font = '900 54px Arial Black, sans-serif'; g.fillText('REXY', W / 2, 62);
    g.fillStyle = '#ffffff'; g.font = '900 30px Arial Black, sans-serif'; g.fillText('ARCADE', W / 2, 96);
    if (img) { const s = Math.min(200 / img.width, 170 / img.height), iw = img.width * s, ih = img.height * s; g.drawImage(img, (W - iw) / 2, 112 + (170 - ih) / 2, iw, ih); }
    g.fillStyle = '#7aff5a'; g.font = '900 24px Arial Black, sans-serif'; g.fillText('PRESS START!', W / 2, H - 46);
    g.fillStyle = '#ffffff'; g.font = 'bold 15px Arial, sans-serif'; g.fillText('★ PLAYER 1: RUBY ★', W / 2, H - 20);
  };
  const tex = canvasTex(256, 338, (g, W, H) => draw(g, W, H, null));
  const img = new Image(); img.onload = () => { draw(tex.image.getContext('2d'), 256, 338, img); tex.needsUpdate = true; }; img.src = 'rexy-arcade-logo.webp';
  const grp = new THREE.Group(); grp.position.set(cx, cy, z - 0.004); grp.rotation.y = Math.PI; scene.add(grp);
  const geo = new THREE.PlaneGeometry(w, h, 10, 12), base = Float32Array.from(geo.attributes.position.array);
  const mesh = addMesh(geo, std(0xffffff, { map: tex, roughness: 0.7, side: THREE.DoubleSide }), 0, 0, 0, { parent: grp, cast: false });
  const body = staticBody(w, h, 0.02, cx, cy, z - 0.012, mats.mWall); body.decalParent = mesh; body.label = 'Poster';
  const Pt = S.poster = { grp, mesh, geo, base, w, h, loose: [0, 0, 0, 0], bend: [0, 0, 0, 0], corner: [], state: 'up', t: 0, y0: cy, z0: z - 0.004 };
  [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([sx, sy], k) => {
    const lx = sx * (w / 2 - 0.025), ly = sy * (h / 2 - 0.025);
    Pt.corner.push([sx * w / 2, sy * h / 2]);
    const pin = new THREE.Group(); pin.position.set(lx, ly, 0.004); grp.add(pin);
    addMesh(new THREE.SphereGeometry(0.014, 10, 8), std([0xffd24a, 0x5ad8ff, 0x7aff5a, 0xff6ab0][k], { roughness: 0.3 }), 0, 0, 0.006, { parent: pin });
    grp.updateMatrixWorld(true); const wp = pin.getWorldPosition(new THREE.Vector3());
    const b = staticBody(0.08, 0.08, 0.05, wp.x, wp.y, z - 0.03, mats.mWall); b.label = 'Drawing pin';
    b.onPea = (p, pt) => {
      if (Pt.loose[k]) return false;
      Pt.loose[k] = 1; X.world.removeBody(b); flyOff(pin, new THREE.Vector3(X.rnd(-0.4, 0.4), 0.6, -1.1), 0.012); X.sfx.pop(); X.award(50, pt);
      if (Pt.loose.every(Boolean)) { Pt.state = 'fall'; X.world.removeBody(body); X.sfx.swing(); X.secret('poster', 600, '🦖 THE REXY POSTER FELL DOWN! +£60'); }
      return true;
    };
  });
}
function updatePoster(dt) {
  const Pt = S.poster;
  if (Pt.state === 'up' || (Pt.state === 'fall' && Pt.t < 0.3)) {
    let ch = false;
    for (let k = 0; k < 4; k++) if (Pt.bend[k] < Pt.loose[k]) { Pt.bend[k] = Math.min(1, Pt.bend[k] + dt * 3); ch = true; }
    if (ch) {
      const pos = Pt.geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = Pt.base[i * 3], y = Pt.base[i * 3 + 1]; let dz = 0, dy = 0;
        for (let k = 0; k < 4; k++) if (Pt.bend[k]) { const [cx, cy] = Pt.corner[k], f = Math.max(0, 1 - Math.hypot(x - cx, y - cy) / 0.3) ** 2; dz += f * 0.07 * Pt.bend[k]; dy -= f * (cy > 0 ? 0.035 : 0.01) * Pt.bend[k]; }
        pos.setXYZ(i, x, y + dy, dz);
      }
      pos.needsUpdate = true; Pt.geo.computeVertexNormals();
    }
  }
  if (Pt.state === 'fall') {
    Pt.t += dt;
    const u = Math.min(1, (Pt.t / 0.9) ** 2);
    Pt.grp.position.set(Pt.grp.position.x, Pt.y0 + (0.006 - Pt.y0) * u, Pt.z0 - 0.42 * u);
    Pt.grp.rotation.set(u * Math.PI / 2 + Math.sin(Pt.t * 12) * 0.15 * (1 - u), Math.PI, 0);
    if (u >= 1) { Pt.state = 'down'; X.sfx.slam(); }
  }
}

// drawers (desk + chest): a shot slides the drawer open and paint pots tumble out
const POTS = [0xe0283a, 0x2a8ae0, 0xf2c43a, 0x3cb878, 0xa060e0, 0xf06aa8, 0xf2802a, 0x1cb8b0];
let potN = 0;
function buildDrawer(X, o) {   // o: { x, y, z (front face), w, h, nx, nz (which way it faces), pots, col }
  const { THREE, std, addMesh, staticBody, mats } = X;
  const g = new THREE.Group(); g.position.set(o.x, o.y, o.z); g.rotation.y = Math.atan2(o.nx, o.nz); X.scene.add(g);
  const front = addMesh(new THREE.BoxGeometry(o.w, o.h, 0.014), std(o.col, { roughness: 0.5 }), 0, 0, 0.007, { parent: g });
  addMesh(new THREE.SphereGeometry(0.013, 8, 6), std(0xfafafa), 0, 0, 0.02, { parent: g, cast: false });
  const tray = std(0xf4ece4, { roughness: 0.8 }), d = 0.22;
  addMesh(new THREE.BoxGeometry(o.w - 0.03, 0.008, d), tray, 0, -o.h / 2 + 0.02, -d / 2, { parent: g, cast: false });
  for (const s of [-1, 1]) addMesh(new THREE.BoxGeometry(0.008, o.h - 0.04, d), tray, s * (o.w / 2 - 0.02), 0, -d / 2, { parent: g, cast: false });
  const cols = [], potMeshes = [];
  for (let i = 0; i < o.pots; i++) {
    const c = POTS[potN++ % POTS.length], px = (o.pots > 1 ? i / (o.pots - 1) - 0.5 : 0) * (o.w - 0.1);
    cols.push(c);
    potMeshes.push(addMesh(new THREE.CylinderGeometry(0.03, 0.028, 0.045, 12), std(c, { roughness: 0.4 }), px, -o.h / 2 + 0.047, -0.08, { parent: g, cast: false }));
  }
  g.updateMatrixWorld(true);
  const body = staticBody(o.w, o.h, 0.02, 0, 0, 0, mats.mWall); X.syncBodyTo(body, front); body.decalParent = front; body.label = 'Drawer';
  const Dr = { g, body, front, open: 0, opening: false, spilled: false, o, cols, potMeshes, base: g.position.clone() };
  body.onPea = () => { if (!Dr.opening) { Dr.opening = true; X.sfx.creak(); } else X.sfx.clunk(); return true; };
  (S.drawers ||= []).push(Dr);
}
function updateDrawers(dt) {
  for (const Dr of S.drawers) {
    if (!Dr.opening || Dr.open >= 1) continue;
    Dr.open = Math.min(1, Dr.open + dt * 4);
    const out = 0.2 * (1 - (1 - Dr.open) ** 3), o = Dr.o;
    Dr.g.position.set(Dr.base.x + o.nx * out, Dr.base.y, Dr.base.z + o.nz * out);
    Dr.g.updateMatrixWorld(true); X.syncBodyTo(Dr.body, Dr.front);
    if (Dr.open >= 1 && !Dr.spilled) spillPots(Dr);
  }
}
function spillPots(Dr) {
  const o = Dr.o, rnd = X.rnd; Dr.spilled = true; Dr.potMeshes.forEach(m => m.visible = false); X.sfx.crash(0.3);
  Dr.cols.forEach((c, i) => {
    const k = (Dr.cols.length > 1 ? i / (Dr.cols.length - 1) - 0.5 : 0) * (o.w - 0.1);
    const x = Dr.g.position.x + o.nz * k + o.nx * -0.04, z = Dr.g.position.z - o.nx * k + o.nz * -0.04;
    const it = X.spawn({ t: 'paintpot', x, y: o.y - o.h / 2 + 0.03, z, o: { color: c }, optional: true, rot: rnd(0, 6) });
    if (!it) return;
    it.knocked = true;   // pots aren't targets: shooting them is the fun
    it.body.velocity.set(o.nx * rnd(0.9, 1.5) + rnd(-0.3, 0.3), rnd(1.0, 1.6), o.nz * rnd(0.9, 1.5) + rnd(-0.3, 0.3));
    it.body.angularVelocity.set(rnd(-6, 6), rnd(-6, 6), rnd(-6, 6));
  });
  if (S.drawers.every(q => q.spilled)) X.secret('drawers', 600, '🎨 EVERY DRAWER OPEN! +£60');
}
function paintPop(it) {
  if (it.gone) return;
  const { THREE } = X, c = it.def.o?.color ?? 0xe0283a, pos = new THREE.Vector3().copy(it.body.position);
  it.brk = { shard: c, n: 8, spill: c, spillR: 0.1, splash: 0.35 };
  X.shatter(it);
  splatter(pos, 16, 0.7, 'paint', c, 0.13, new THREE.Vector3(0, 0.3, 0));
  for (let i = 0; i < 10; i++) X.puff(pos, c, X.rnd(0.015, 0.03), X.rnd(0.3, 0.6), new THREE.Vector3(X.rnd(-1.2, 1.2), X.rnd(0.4, 1.6), X.rnd(-1.2, 1.2)), { grow: 0.5, lift: -6 });
  X.award(150, pos, '🎨 SPLAT! +£15'); X.sfx.splash(); X.sfx.pop();
}

// the slime tub on the top south shelf: 3 hits and it bursts. Still on its shelf, it slimes the wall; knocked off first, just the floor.
const SLIME_SHELF = [0.45, 1.6, 1.55, 1.85, 1.7, 2.0];   // (x reaches past the shelf end: it slides, it can't tip, so it hangs on till it's right off)
function slimeHit(it, p, pt) {
  if (it.gone) return;
  it.goo = (it.goo || 0) + 1; it.wob = 0.35; X.sfx.boing();
  X.floatText(it.goo < 3 ? '🟢'.repeat(it.goo) : '💥', pt);
  if (it.goo >= 3) slimeBoom(it);
}
function slimeBoom(it) {
  const { THREE, rnd } = X, pos = new THREE.Vector3().copy(it.body.position), green = 0x5ad82a;
  const onShelf = X.inBox(pos, ...SLIME_SHELF);
  X.world.removeBody(it.body); X.scene.remove(it.g); it.gone = true;
  if (!it.knocked) { it.knocked = true; X.award(it.pts, pos); }
  for (let i = 0; i < 26; i++) X.puff(pos, [0x7aff4a, 0x5ad82a, 0xb8ff9a][i % 3], rnd(0.03, 0.07), rnd(0.5, 1.2), new THREE.Vector3(rnd(-2, 2), rnd(0, 2.5), rnd(-2, 2)), { grow: 1.2, lift: -3 });
  X.sfx.splash(); X.sfx.pop();
  if (onShelf) {
    X.explode(pos, { radius: 0.5, power: 1.4, fire: 0, smoke: 0, sparks: 0, flash: 6, flashColor: 0x7aff5a, white: 0.15, shake: 0.35 });
    // the wall behind and around: aim at spots spread over it, then a wild spray at everything else
    splatter(pos, 34, 0, 'slime', green, 0.26, null, () => new THREE.Vector3(rnd(0.0, 2.0), rnd(1.25, 2.38), 2.0));
    splatter(pos, 40, 1.6, 'slime', green, 0.18, new THREE.Vector3(0, 0.1, 0.35));
    X.puddle(pos.x, pos.z - 0.3, green, 0.3, 0.9, 0.2);
    X.secret('slime', 1000, '🟢 SLIME BOMB! The wall is covered in slime! +£100');
  } else {
    splatter(pos, 16, 0.5, 'slime', green, 0.14, new THREE.Vector3(0, -1.2, 0));
    X.puddle(pos.x, pos.z, green, 0.22, 0.9, pos.y);
    X.award(300, pos, '🟢 Slime on the floor! +£30');
  }
}

// Clappy is in the cardboard box on the shelf over the door. 3 frozen peas knock the lid off and up he pops.
function hideClappyInBox(X, x, y, z) {
  const { THREE, std, addMesh, staticBody, mats } = X, w = 0.24, h = 0.16, d = 0.14;
  const card = std(0xc8a06a, { roughness: 0.9 });
  const box = new THREE.Group(); box.position.set(x, y, z); X.scene.add(box);
  addMesh(new THREE.BoxGeometry(w, h, d), card, 0, h / 2, 0, { parent: box });
  addMesh(new THREE.BoxGeometry(w * 0.6, 0.025, 0.002), std(0xd8c8a0), 0, h * 0.6, -d / 2 - 0.001, { parent: box, cast: false });   // tape
  const lid = addMesh(new THREE.BoxGeometry(w + 0.01, 0.025, d + 0.01), card, 0, h + 0.012, 0, { parent: box });
  const C = X.hideClappy(x, y + h - 0.105, z - 0.01, Math.PI, 0.2);
  const body = staticBody(w, h + 0.02, d, x, y + (h + 0.02) / 2, z, mats.mWall); body.label = 'Box';
  const hitBox = new THREE.Object3D(); hitBox.position.set(0, (h + 0.02) / 2, 0); box.add(hitBox);   // the body follows this if the shelf falls
  let hits = 0;
  S.cbox = { box, lid, C, t: 9, lidV: null, rise: 0, y0: C.m.position.y, body, hitBox };
  body.onPea = (p) => {
    S.cbox.t = 0;
    if (p.kind === 'f' && ++hits >= 3 && !S.cbox.lidV) { S.cbox.lidV = { vx: X.rnd(-0.6, 0.6), vy: 1.6, vz: -0.9 }; X.sfx.pop(); C.reveal(); }
    return true;
  };
}
function updateClappyBox(dt) {
  const B = S.cbox;
  if (B.t < 0.5) { B.t += dt; B.box.rotation.z = Math.sin(B.t * 50) * 0.04 * (1 - B.t / 0.5); }
  if (B.lidV && !B.lidV.done) {
    const v = B.lidV; v.vy -= 9.8 * dt; B.lid.position.x += v.vx * dt; B.lid.position.y += v.vy * dt; B.lid.position.z += v.vz * dt; B.lid.rotation.x += dt * 6;
    const by = B.box.getWorldPosition(new X.THREE.Vector3()).y;   // (the box may be on the fallen shelf)
    if (B.lid.position.y + by < 0.015) { B.lid.position.y = 0.015 - by; v.vx = v.vz = v.vy = 0; B.lid.rotation.x = 0; B.lidV = { vx: 0, vy: 0, vz: 0, done: true }; }
  }
  if (B.lidV && B.rise < 1) { B.rise = Math.min(1, B.rise + dt * 2.5); B.C.m.position.y = B.y0 + 0.13 * Math.sin(B.rise * Math.PI / 2); }
}

// The teal shelf over the door hangs on two brackets. Shoot one off: that end sags. Shoot the other: the whole shelf,
// boxes, Clappy's box and all, crashes down in front of the door.
function buildDoorShelf(X, z, teal) {
  const { THREE, std, addMesh, staticBody, mats } = X, x0 = -0.8, x1 = 0.4, y = 2.08, t = 0.025, d = 0.17;
  const G = new THREE.Group(); G.position.set((x0 + x1) / 2, y - t / 2, z - d / 2); X.scene.add(G);
  const parts = [];   // [mesh, body]: each body follows its mesh
  const part = (sx, sy, sz, lx, ly, lz, mat) => {
    const m = addMesh(new THREE.BoxGeometry(sx, sy, sz), mat, lx, ly, lz, { parent: G });
    const b = staticBody(sx, sy, sz, 0, 0, 0, mats.mWall); b.decalParent = m; parts.push([m, b]); return m;
  };
  part(x1 - x0, t, d, 0, 0, 0, teal);
  part(0.22, 0.12, 0.14, -0.6 - G.position.x, t / 2 + 0.06, -0.005, std(0xc8a06a, { roughness: 0.9 }));
  part(0.16, 0.18, 0.12, -0.35 - G.position.x, t / 2 + 0.09, 0.005, std(0xd8b880, { roughness: 0.9 }));
  X.SURF.push({ x0, x1, z0: z - d, z1: z, y });
  G.updateMatrixWorld(true); for (const [m, b] of parts) X.syncBodyTo(b, m);
  // Clappy's box rides on the shelf too
  G.attach(S.cbox.box); G.attach(S.cbox.C.m); S.cbox.y0 = S.cbox.C.m.position.y;
  const Sh = S.shelf = { G, parts, c0: G.position.clone(), brackets: [], a: 0, av: 0, pivot: null, state: 'up', vy: 0, y0: G.position.y };
  const dark = std(0x1c1c1e, { roughness: 0.4 });
  for (const bx of [-0.7, 0.3]) {
    const g = new THREE.Group(); g.position.set(bx, y - t - 0.06, z - 0.09); X.scene.add(g);
    addMesh(new THREE.BoxGeometry(0.035, 0.12, 0.012), dark, 0, 0, 0.075, { parent: g });          // the arm you see from the room
    addMesh(new THREE.BoxGeometry(0.035, 0.012, 0.15), dark, 0, 0.054, 0, { parent: g });          // under the shelf
    const brace = addMesh(new THREE.BoxGeometry(0.03, 0.15, 0.01), dark, 0, 0, 0, { parent: g }); brace.rotation.x = 0.8;
    const body = staticBody(0.08, 0.14, 0.17, bx, g.position.y, g.position.z, mats.mWall); body.label = 'Shelf bracket'; body.decalParent = g;
    const Br = { g, body, x: bx, off: false };
    body.onPea = (p, pt) => {
      if (Br.off || Sh.state === 'fall' || Sh.state === 'down') return false;
      Br.off = true; X.world.removeBody(body);
      flyOff(g, new THREE.Vector3(X.rnd(-0.4, 0.4), X.rnd(0.4, 0.9), -X.rnd(0.8, 1.3)), 0.03);
      X.sfx.clunk(); X.sfx.creak(); X.award(100, pt);
      const left = Sh.brackets.filter(b => !b.off);
      if (left.length) { Sh.state = 'sag'; Sh.pivot = left[0].x; Sh.av += (Br.x < Sh.pivot ? 1 : -1) * 2.5; }
      else { Sh.state = 'fall'; Sh.vy = 0; X.sfx.creak(); }
      wakeNear(Sh.c0, 1.2);
      return true;
    };
    Sh.brackets.push(Br);
  }
}
function wakeNear(c, r) { for (const it of X.items) if (!it.gone && it.body.position.distanceTo(c) < r) it.body.wakeUp(); }
function updateDoorShelf(dt) {
  const Sh = S.shelf; if (!Sh || Sh.state === 'up' || Sh.state === 'down') return;
  const G = Sh.G;
  if (Sh.state === 'sag') {   // swings down on the remaining bracket and settles at a droop
    const target = (Sh.pivot > Sh.c0.x ? 1 : -1) * 0.16;   // the free end hangs down
    Sh.av += (-(Sh.a - target) * 70 - Sh.av * 5) * dt; Sh.a += Sh.av * dt;
    const dx = Sh.c0.x - Sh.pivot;
    G.position.set(Sh.pivot + dx * Math.cos(Sh.a), Sh.y0 + dx * Math.sin(Sh.a), Sh.c0.z); G.rotation.z = Sh.a;
  } else {                    // falling: down it goes, tipping forward a little
    Sh.vy -= 9.8 * dt; G.position.y += Sh.vy * dt; G.position.z -= dt * 0.12;
    G.rotation.z *= 1 - dt * 2; G.rotation.x = Math.min(0.12, G.rotation.x + dt * 0.25);
    if (G.position.y <= 0.0125) {
      G.position.y = 0.0125; G.rotation.set(0, 0, 0); Sh.state = 'down';
      X.sfx.crash(1); X.shake = Math.max(X.shake || 0, 0.2);
      for (let i = 0; i < 18; i++) X.puff(new X.THREE.Vector3(G.position.x + X.rnd(-0.6, 0.6), 0.05, G.position.z), 0xd8d0c0, X.rnd(0.04, 0.08), X.rnd(0.6, 1.2), new X.THREE.Vector3(X.rnd(-0.4, 0.4), X.rnd(0.1, 0.4), X.rnd(-0.6, -0.1)), { grow: 3, lift: 0.2 });
      X.secret('shelf', 1500, '📦 SHELF DOWN! +£150');
      wakeNear(G.position, 1.2);
    }
  }
  G.updateMatrixWorld(true);
  for (const [m, b] of Sh.parts) X.syncBodyTo(b, m);
  if (S.cbox.body) X.syncBodyTo(S.cbox.body, S.cbox.hitBox);
}

// The toy bins sit snug in their cubes: a bin nudged half in can rattle between the boards for ever. Once one has
// been shaking about on the spot for a moment, inside the unit, it's damped down and set straight.
const CUBES = { x0: -2.3, x1: -1.91, z0: -0.55, z1: 0.92, rows: [0.03, 0.4, 0.77, 1.14], pitch: 0.36 };
function settleBins(dt) {
  const { CANNON } = X;
  for (const it of X.items) {
    if (it.gone || it.name !== 'Toy bin') continue;
    const b = it.body, p = b.position;
    if (b.sleepState === CANNON.Body.SLEEPING || p.x > CUBES.x1 + 0.1 || p.z < CUBES.z0 || p.z > CUBES.z1 || p.y > 1.5) { it.jig = null; continue; }
    const J = it.jig ||= { t: 0, x: p.x, y: p.y, z: p.z };
    J.t += dt;
    if (Math.hypot(p.x - J.x, p.y - J.y, p.z - J.z) > 0.04) { it.jig = null; continue; }   // really moving: leave it be
    if (J.t < 0.5) continue;
    // stuck shaking in its hole. Balanced on the front edge: tip it out. Otherwise square it up in its cube and let it rest.
    it.jig = null;
    if (p.x > CUBES.x1 - 0.04) { b.velocity.set(0.6, 0.2, 0); b.angularVelocity.set(0, 0, -2); continue; }
    const k = Math.max(0, Math.min(3, Math.round((p.z - (CUBES.z0 + 0.03 + 0.165)) / CUBES.pitch)));
    const row = CUBES.rows.reduce((a, r) => Math.abs(r + 0.15 - p.y) < Math.abs(a + 0.15 - p.y) ? r : a);
    b.velocity.set(0, 0, 0); b.angularVelocity.set(0, 0, 0);
    b.quaternion.setFromEuler(0, Math.PI / 2, 0);
    b.position.set(Math.min(p.x, CUBES.x1 - 0.16), row + 0.151, CUBES.z0 + 0.03 + 0.165 + k * CUBES.pitch);
    b.sleep(); it.jig = null;
  }
}

// ---------- the teddy bears' picnic: rocking chairs, teddies that topple, the tea set ----------
// a teddy still sitting on his chair: the hit shoves him back into it, so the chair rocks too
function teddyHit(it, p, pt, P) {
  const b = it.body.position;
  for (const C of S.chairs || []) {
    if (C.fall) continue;
    const st = C.seatAt();
    if (Math.hypot(b.x - st.x, b.z - st.z) < 0.16 && b.y > 0.25) { C.kick(p, P); break; }
  }
}
function updateHorse() {
  const H = S.horse; if (!H) return;
  const b = H.body; H.g.position.copy(b.position); H.g.quaternion.copy(b.quaternion);
  if (!H.down && b.type === X.CANNON.Body.DYNAMIC && (b.quaternion.vmult(new X.CANNON.Vec3(0, 1, 0)).y < 0.5 || b.position.y < 0.3)) {
    H.down = true; X.sfx.crash(0.5); X.award(150, b.position);
  }
}
function updateChairs(dt) {
  const { CANNON } = X;
  for (const C of S.chairs || []) {
    if (C.down) continue;
    if (C.fall) {   // tipping right over onto its back
      C.av += 14 * dt; C.a += C.av * dt;
      if (C.a >= Math.PI / 2) {
        C.a = Math.PI / 2; C.av = 0; C.down = true;
        X.sfx.crash(1); X.shake = Math.max(X.shake || 0, 0.15);
        X.award(300, C.body.position);
        if (S.chairs.every(q => q.down)) X.secret('chairs', 800, '🪑 EVERY PICNIC CHAIR TIPPED OVER! +£80');
      }
    } else {        // rocking on its back legs: a springy, damped swing back to all four feet
      C.av += (-60 * C.a - 4 * C.av) * dt; C.a += C.av * dt;
      if (C.a < 0) { C.a = 0; C.av = Math.abs(C.av) > 0.4 ? -C.av * 0.25 : 0; }
    }
    C.piv.rotation.x = -C.a;
    const q = new CANNON.Quaternion(), qx = new CANNON.Quaternion();
    q.setFromAxisAngle(new CANNON.Vec3(0, 1, 0), C.ry); qx.setFromAxisAngle(new CANNON.Vec3(1, 0, 0), -C.a);
    C.body.quaternion.copy(q.mult(qx));
    const w = C.down ? 0 : -C.av;   // turning speed, so a teddy on the seat gets carried with it
    C.body.angularVelocity.set(Math.cos(C.ry) * w, 0, -Math.sin(C.ry) * w);
  }
  // a teddy counts as knocked over once he's tipped well over or is down on the floor
  let all = !!(S.chairs && S.chairs.length);
  for (const it of X.items) {
    if (it.name === 'Picnic teddy') {
      if (!it.down) {
        const b = it.body, up = b.quaternion.vmult(new CANNON.Vec3(0, 1, 0)).y;
        const st = it.chair || (it.chair = (S.chairs || []).map(C => C.seatAt()).sort((a, c) => a.distanceTo(b.position) - c.distanceTo(b.position))[0]);
        const offSeat = st && Math.hypot(b.position.x - st.x, b.position.z - st.z) > 0.22;   // pushed right off his chair
        if (up < 0.45 || b.position.y < 0.12 || offSeat) { it.down = true; X.award(200, b.position); X.sfx.boing(); }
      }
      if (!it.down) all = false;
    } else if (/^Toy (teapot|teacup|cupcake)$/.test(it.name) && !it.knocked && !it.gone && X.inBox(it.body.position, -0.6, 0.6, 0.45, 0.8, 0.0, 0.7)) all = false;   // still on the table
  }
  if (all && !S.picnicDone) { S.picnicDone = true; X.secret('picnic', 1000, '🧸 PICNIC WRECKED! Every teddy and the whole tea set! +£100'); }
}

export default {
  noun: 'bedroom',
  goal: 'off the shelves, desk, cubes and ledges',
  bounds: { x0: -2.3, x1: 2.3, z0: -2.0, z1: 2.0 },
  secrets: {
    dollhouse: "🏠 Doll's house opened", dolls: '🎀 Every doll off the walls', curtains: '🪟 Curtains pulled down', bulb: '💡 Bulb popped', swing: '🛎️ Lampshade swung',
    bunting: '🔥 Bunting on fire', mirror: '🪞 Mirror smashed', panes: '🪟 Every window pane smashed', poster: '🦖 Rexy poster down', slime: '🟢 Slime bomb on the shelf', drawers: '🎨 Every drawer open',
    picnic: '🧸 Picnic wrecked (every teddy and the whole tea set down)', chairs: '🪑 Every picnic chair tipped over', shelf: '📦 Shelf over the door brought down',
  },
  sun: { pos: [1.2, 6, -4], target: [0, 0, 0], intensity: 1.35, color: 0xfff2e0 },
  hemi: { sky: 0xfff0f6, ground: 0x8a7a84, intensity: 1.0 },
  background: 0xbfe3a0,
  tour: { c: [0, -0.1], r: 0.9, h: 1.4, corner: [1.1, 2.0, 1.55], look: [-0.9, 0.6, -1.2] },
  props,

  build(XX) {
    X = XX;
    const { THREE, CANNON, addMesh, staticBox, staticBody, std, SURF, CABS, mats, canvasTex, scene, world } = X;
    const B = this.bounds, H = 2.4, W = B.x1 - B.x0, D = B.z1 - B.z0;
    for (const k in S) delete S[k];
    window.__room = S; S.splatter = splatter;   // (splatter exposed for testing)

    // ---- shell: grey carpet, walls, ceiling ----
    const carpet = canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#b8b4b2'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 9000; i++) { g.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.08)'; g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
    }, [5, 5]);
    addMesh(new THREE.PlaneGeometry(W, D), std(0xffffff, { map: carpet, roughness: 1 }), 0, 0, 0, { rx: -Math.PI / 2, cast: false });
    const fb = new CANNON.Body({ mass: 0, material: mats.mStatic, shape: new CANNON.Plane() }); fb.quaternion.setFromEuler(-Math.PI / 2, 0, 0); world.addBody(fb);
    addMesh(new THREE.PlaneGeometry(W, D), std(0xfbf6f4, { roughness: 1 }), 0, H, 0, { rx: Math.PI / 2, cast: false });
    const wall = std(0xf6eaee, { roughness: 0.95 });
    addMesh(new THREE.PlaneGeometry(W, H), wall, 0, H / 2, B.z0, { cast: false });
    addMesh(new THREE.PlaneGeometry(W, H), wall, 0, H / 2, B.z1, { ry: Math.PI, cast: false });
    addMesh(new THREE.PlaneGeometry(D, H), wall, B.x0, H / 2, 0, { ry: Math.PI / 2, cast: false });
    addMesh(new THREE.PlaneGeometry(D, H), std(0xffffff, { map: starWall(X), roughness: 0.95 }), B.x1, H / 2, 0, { ry: -Math.PI / 2, cast: false });
    staticBody(W + 1, H, 0.4, 0, H / 2, B.z0 - 0.2, mats.mWall); staticBody(W + 1, H, 0.4, 0, H / 2, B.z1 + 0.2, mats.mWall);
    staticBody(0.4, H, D + 1, B.x0 - 0.2, H / 2, 0, mats.mWall); staticBody(0.4, H, D + 1, B.x1 + 0.2, H / 2, 0, mats.mWall);
    staticBody(W, 0.2, D, 0, H + 0.1, 0, mats.mWall);
    const skirt = std(0xffffff, { roughness: 0.6 });
    addMesh(new THREE.BoxGeometry(W, 0.08, 0.015), skirt, 0, 0.04, B.z0 + 0.008, { cast: false });
    addMesh(new THREE.BoxGeometry(0.015, 0.08, D), skirt, B.x0 + 0.008, 0.04, 0, { cast: false });

    const pine = std(0xe0b47a, { roughness: 0.6 }), whiteWood = std(0xfafafa, { roughness: 0.5 }), teal = std(0x7ac8b8, { roughness: 0.5 });
    const board = (x0, x1, z0, z1, y, mat, t = 0.025) => { staticBox(x1 - x0, t, z1 - z0, (x0 + x1) / 2, y - t / 2, (z0 + z1) / 2, mat); SURF.push({ x0, x1, z0, z1, y }); };
    const ledge = (x0, x1, z0, z1, y) => {   // a little doll ledge on brackets
      board(x0, x1, z0, z1, y, whiteWood, 0.02);
      const alongX = x1 - x0 > z1 - z0;
      for (const f of [0.15, 0.85]) {
        const bx = alongX ? x0 + (x1 - x0) * f : (x0 + x1) / 2, bz = alongX ? (z0 + z1) / 2 : z0 + (z1 - z0) * f;
        addMesh(new THREE.BoxGeometry(alongX ? 0.02 : x1 - x0 - 0.02, 0.07, alongX ? z1 - z0 - 0.02 : 0.02), whiteWood, bx, y - 0.055, bz, { cast: false });
      }
    };

    // ---- the teddy bears' picnic table in the middle (the guns stand on it) ----
    {
      const tx = 0, tz = 0.35, tw = 1.1, td = 0.6, th = 0.5;
      staticBody(tw, th, td, tx, th / 2, tz);
      SURF.push({ x0: tx - tw / 2, x1: tx + tw / 2, z0: tz - td / 2, z1: tz + td / 2, y: th });
      const cloth = std(0xffffff, { map: gingham(X, '#e0283a', '#c0182a'), roughness: 1 });
      addMesh(new THREE.BoxGeometry(tw + 0.04, 0.012, td + 0.04), cloth, tx, th - 0.006, tz);
      for (const s of [-1, 1]) {
        addMesh(new THREE.BoxGeometry(tw + 0.04, 0.16, 0.006), cloth, tx, th - 0.08, tz + s * (td / 2 + 0.02), { cast: false });
        addMesh(new THREE.BoxGeometry(0.006, 0.16, td + 0.04), cloth, tx + s * (tw / 2 + 0.02), th - 0.08, tz, { cast: false });
      }
      for (const [x, z] of [[-0.5, 0.1], [0.5, 0.1], [-0.5, 0.6], [0.5, 0.6]]) addMesh(new THREE.CylinderGeometry(0.025, 0.025, th - 0.16, 8), whiteWood, x, (th - 0.16) / 2, z);
      // the tea set and the teddy guests are level items (levels/ruby.json); the chairs are built here.
      // A hit rocks a chair back on its back legs; three quick hits while it's still rocked back tip it right over.
      const chair = (x, z, ry, col) => {
        const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; scene.add(g);
        const PZ = -0.115, piv = new THREE.Group(); piv.position.z = PZ; g.add(piv);   // the pivot: the back edge of the back legs
        const seat = 0.22, cm = std(col, { roughness: 0.5 }), o = { parent: piv };
        addMesh(new THREE.BoxGeometry(0.24, 0.025, 0.22), cm, 0, seat - 0.0125, -PZ, o);
        for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) addMesh(new THREE.CylinderGeometry(0.012, 0.012, seat - 0.025, 6), cm, a * 0.1, (seat - 0.025) / 2, b * 0.09 - PZ, o);
        addMesh(new THREE.BoxGeometry(0.24, 0.26, 0.02), cm, 0, seat + 0.13, -0.105 - PZ, o);
        const body = new CANNON.Body({ mass: 0, type: CANNON.Body.KINEMATIC, material: mats.mStatic });
        body.addShape(new CANNON.Box(new CANNON.Vec3(0.12, 0.11, 0.11)), new CANNON.Vec3(0, 0.11, -PZ));
        body.addShape(new CANNON.Box(new CANNON.Vec3(0.12, 0.13, 0.01)), new CANNON.Vec3(0, seat + 0.13, -0.105 - PZ));
        body.position.set(x + Math.sin(ry) * PZ, 0, z + Math.cos(ry) * PZ); body.quaternion.setFromEuler(0, ry, 0);
        world.addBody(body); body.decalParent = piv; body.label = 'Picnic chair';
        const C = { piv, body, ry, a: 0, av: 0, hits: 0, lastHit: -9, fall: false, down: false };
        const back = new THREE.Vector3(-Math.sin(ry), 0, -Math.cos(ry));
        C.kick = (p, P) => {
          const v = p.body.velocity, sp = v.length() || 1, push = Math.max(0.35, (v.x * back.x + v.z * back.z) / sp);
          const now = S.time || 0;
          C.hits = C.a > 0.06 && now - C.lastHit < 0.7 ? C.hits + 1 : 1;   // only counts while it's still rocked back
          C.lastHit = now;
          C.av += (P === X.FROZEN ? 4.2 : 2.8) * push;
          X.sfx.boing();
          if (C.hits >= 3) { C.fall = true; C.av = Math.max(C.av, 2.5); }
        };
        C.seatAt = () => new THREE.Vector3(x, 0.22, z);
        body.onPea = (p, pt, n, P) => { if (!C.fall) C.kick(p, P); return true; };
        (S.chairs ||= []).push(C);
      };
      chair(-0.86, 0.35, Math.PI / 2, 0xf6a8c8);
      chair(0.86, 0.35, -Math.PI / 2, 0x8ad8c8);
      chair(-0.3, 0.97, Math.PI, 0xfff0a0);
      chair(0.32, 0.97, Math.PI, 0xc8a8f0);
    }

    // ---- north wall: sash window, curtains, bunting ----
    {
      const wx0 = -0.55, wx1 = 0.75, wy0 = 0.82, wy1 = 2.05, cx = (wx0 + wx1) / 2, cy = (wy0 + wy1) / 2, ww = wx1 - wx0, wh = wy1 - wy0, z = B.z0;
      addMesh(new THREE.PlaneGeometry(ww, wh), new THREE.MeshBasicMaterial({ map: viewTex(X) }), cx, cy, z + 0.004, { cast: false });
      const frame = std(0xffffff, { roughness: 0.4 });
      addMesh(new THREE.BoxGeometry(ww + 0.1, 0.05, 0.05), frame, cx, wy1 + 0.025, z + 0.025);
      for (const x of [wx0 - 0.025, wx1 + 0.025]) addMesh(new THREE.BoxGeometry(0.05, wh + 0.1, 0.05), frame, x, cy, z + 0.025);
      for (const f of [1 / 3, 2 / 3]) addMesh(new THREE.BoxGeometry(0.02, wh, 0.02), frame, wx0 + ww * f, cy, z + 0.015, { cast: false });
      for (const f of [0.25, 0.75]) addMesh(new THREE.BoxGeometry(ww, 0.02, 0.02), frame, cx, wy0 + wh * f, z + 0.015, { cast: false });
      addMesh(new THREE.BoxGeometry(ww, 0.045, 0.04), frame, cx, cy, z + 0.03);                                     // meeting rail
      board(wx0 - 0.05, wx1 + 0.05, z, z + 0.14, wy0, frame, 0.04);                                                  // sill
      const glow = new THREE.PointLight(0xfff6e0, 1.6, 4.5, 1.4); glow.position.set(cx, 1.5, z + 0.5); scene.add(glow);
      // curtain pole + the two ombre curtains
      addMesh(new THREE.CylinderGeometry(0.014, 0.014, 2.12, 10), std(0xc8b0e0, { roughness: 0.4 }), 0.1, 2.17, z + 0.08, { rz: Math.PI / 2 });
      for (const x of [-0.96, 1.16]) addMesh(new THREE.SphereGeometry(0.028, 10, 8), std(0xc8b0e0), x, 2.17, z + 0.08);
      buildCurtain(X, -0.9, -0.47, 2.15, z + 0.08, 1.3);
      buildCurtain(X, 0.67, 1.1, 2.15, z + 0.08, 1.3);
      buildBunting(X, z);
      buildPanes(X, wx0, wx1, wy0, wy1, z);
    }

    // ---- north-west: white desk with a hutch shelf (pink drawers), pink soft-toy rack in the corner ----
    {
      const x0 = -1.6, x1 = -0.8, z0 = B.z0, z1 = -1.55, top = 0.55;
      board(x0, x1, z0, z1, top, whiteWood, 0.03);
      for (const x of [x0 + 0.02, x1 - 0.02]) staticBox(0.03, top - 0.03, z1 - z0, x, (top - 0.03) / 2, (z0 + z1) / 2, whiteWood, mats.mWall);
      staticBox(0.26, top - 0.06, 0.4, x1 - 0.17, (top - 0.03) / 2, z0 + 0.22, whiteWood, mats.mWall);   // drawer stack
      for (const y of [0.13, 0.3, 0.45]) buildDrawer(X, { x: x1 - 0.17, y, z: z0 + 0.42, w: 0.24, h: 0.13, nx: 0, nz: 1, pots: 2, col: 0xf6c8d8 });
      buildDeskLamp(X, -1.22, top, -1.62);
      // hutch: back panel + a shallow shelf
      staticBox(x1 - x0, 0.42, 0.02, (x0 + x1) / 2, top + 0.21, z0 + 0.01, whiteWood, mats.mWall);
      board(x0, x1, z0, z0 + 0.17, top + 0.26, whiteWood, 0.02);
      for (const x of [x0 + 0.01, x1 - 0.01]) addMesh(new THREE.BoxGeometry(0.02, 0.42, 0.17), whiteWood, x, top + 0.21, z0 + 0.085, { cast: false });
      // a little desk stool
      addMesh(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 18), std(0xf6c8d8), -1.28, 0.33, -1.25);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) addMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), pine, -1.28 + a * 0.08, 0.16, -1.25 + b * 0.08);
      staticBody(0.3, 0.34, 0.3, -1.28, 0.17, -1.25);

      // soft-toy rack (pink frame, three tiers with a lip bar on the front)
      const rx0 = B.x0, rx1 = -1.88, rz0 = B.z0, rz1 = -1.2, rp = std(0xf2a8c8, { roughness: 0.6 });
      for (const z of [rz0 + 0.02, rz1 - 0.02]) staticBox(rx1 - rx0, 1.3, 0.04, (rx0 + rx1) / 2, 0.65, z, rp, mats.mWall);
      for (const y of [0.4, 0.73, 1.06]) {
        board(rx0, rx1, rz0 + 0.04, rz1 - 0.04, y, rp, 0.025);
        addMesh(new THREE.BoxGeometry(0.025, 0.025, rz1 - rz0 - 0.08), rp, rx1 - 0.0125, y + 0.045, (rz0 + rz1) / 2);   // front bar (looks only: toys tumble out under it)
      }
      board(rx0, rx1, rz0, rz1, 1.32, rp, 0.04);
    }

    // ---- west wall: 4×4 cube shelf unit (bottom row: bins that stay put), bean bag ----
    {
      const x0 = B.x0, x1 = -1.91, z0 = -0.55, z1 = 0.92, top = 1.49, t = 0.03, cx = (x0 + x1) / 2, d = x1 - x0;
      const ys = [0.03, 0.4, 0.77, 1.14, top];
      for (const y of ys) board(x0, x1, z0, z1, y, whiteWood, t);
      for (let k = 0; k <= 4; k++) staticBox(d, top, t, cx, top / 2, z0 + t / 2 + k * 0.36, whiteWood, mats.mWall);
      const cell = k => z0 + t + 0.165 + k * 0.36;
      ['grey', 'cats', 'diamonds', 'dots'].forEach((kind, k) => {
        const face = std(0xffffff, { map: binTex(X, kind), roughness: 1 });
        const m = addMesh(new THREE.BoxGeometry(0.3, 0.32, 0.3), [face, face, face, face, face, face], cx + 0.03, 0.03 + 0.16, cell(k));
        staticBody(0.3, 0.32, 0.3, cx + 0.03, 0.19, cell(k)).decalParent = m;
      });
      // photos and pictures above
      [[-0.2, 2.05, 0.3, 0.22, 0], [0.3, 2.0, 0.22, 0.28, 1], [0.75, 2.08, 0.26, 0.2, 2]].forEach(([z, y, w, h, s]) => {
        addMesh(new THREE.BoxGeometry(0.02, h + 0.04, w + 0.04), pine, B.x0 + 0.01, y, z, { cast: false });
        addMesh(new THREE.PlaneGeometry(w, h), std(0xffffff, { map: photoTex(X, s) }), B.x0 + 0.022, y, z, { ry: Math.PI / 2, cast: false });
      });
      // bean bag (soft heap in front of the cubes)
      const bb = addMesh(new THREE.SphereGeometry(0.42, 22, 14), std(0xd8ccb4, { roughness: 1 }), -1.5, 0.12, 0.2);
      bb.scale.set(1, 0.42, 1.1);
      const bbb = new CANNON.Body({ mass: 0, material: mats.mStatic, shape: new CANNON.Cylinder(0.4, 0.42, 0.26, 14) }); bbb.position.set(-1.5, 0.13, 0.2); world.addBody(bbb);
      addMesh(new THREE.BoxGeometry(0.28, 0.02, 0.36), std(0xf28ac0, { roughness: 1 }), -1.45, 0.29, 0.35, { rx: 0.15, ry: 0.4 });   // the busy-board bag on it
    }

    // ---- south-west: boxed-in stair bulkhead with a picket fence on top, mirror, radiator ----
    {
      const x0 = B.x0, x1 = -1.35, z0 = 0.95, z1 = B.z1, top = 1.15;
      staticBox(x1 - x0, top, z1 - z0, (x0 + x1) / 2, top / 2, (z0 + z1) / 2, std(0xf8f4f0, { roughness: 0.8 }));
      SURF.push({ x0, x1, z0, z1, y: top });
      const picket = std(0xffffff, { roughness: 0.5 });
      for (let z = z0 + 0.04; z < z1 - 0.02; z += 0.07) { addMesh(new THREE.BoxGeometry(0.02, 0.2, 0.045), picket, x1 - 0.02, top + 0.1, z); addMesh(new THREE.ConeGeometry(0.023, 0.03, 4), picket, x1 - 0.02, top + 0.215, z, { ry: Math.PI / 4 }); }
      for (let x = x0 + 0.04; x < x1 - 0.02; x += 0.07) { addMesh(new THREE.BoxGeometry(0.045, 0.2, 0.02), picket, x, top + 0.1, z0 + 0.02); addMesh(new THREE.ConeGeometry(0.023, 0.03, 4), picket, x, top + 0.215, z0 + 0.02, { ry: Math.PI / 4 }); }
      for (const y of [top + 0.05, top + 0.16]) { addMesh(new THREE.BoxGeometry(0.015, 0.025, z1 - z0), picket, x1 - 0.035, y, (z0 + z1) / 2, { cast: false }); addMesh(new THREE.BoxGeometry(x1 - x0, 0.025, 0.015), picket, (x0 + x1) / 2, y, z0 + 0.035, { cast: false }); }
      // (the fence is for looks: peas fly through the gaps and things tumble over it)
      // mirror on its front face, coats + backpack on its north face
      buildMirror(X, x1, 0.75, 1.5);
      addMesh(new THREE.BoxGeometry(0.2, 0.36, 0.08), std(0xf06aa8, { roughness: 0.8 }), -1.7, 0.82, z0 - 0.045);
      addMesh(new THREE.BoxGeometry(0.18, 0.5, 0.05), std(0xf6b8c8, { roughness: 1 }), -1.5, 0.8, z0 - 0.03);
      // radiator on the south wall
      addMesh(new THREE.BoxGeometry(0.6, 0.55, 0.08), std(0xffffff, { roughness: 0.4 }), -0.98, 0.4, B.z1 - 0.06);
      for (let x = -1.25; x <= -0.72; x += 0.035) addMesh(new THREE.BoxGeometry(0.012, 0.5, 0.01), std(0xe8e8e8), x, 0.4, B.z1 - 0.105, { cast: false });
      staticBody(0.6, 0.55, 0.08, -0.98, 0.4, B.z1 - 0.06, mats.mWall);
      buildPoster(X, -0.98, 1.42, B.z1);
    }

    // ---- south wall: door (shelf above with Clappy's box), wall shelves by the chimney ----
    {
      const dx0 = -0.6, dx1 = 0.2, z = B.z1;
      addMesh(new THREE.BoxGeometry(dx1 - dx0, 2.0, 0.04), std(0xfafafa, { roughness: 0.5 }), (dx0 + dx1) / 2, 1.0, z - 0.02);
      for (const [y, h] of [[1.45, 0.7], [0.55, 0.8]]) for (const xo of [-0.18, 0.18]) addMesh(new THREE.BoxGeometry(0.28, h, 0.01), std(0xf0f0f0), (dx0 + dx1) / 2 + xo, y, z - 0.045, { cast: false });
      addMesh(new THREE.SphereGeometry(0.03, 10, 8), std(0x3a2a22, { roughness: 0.4 }), dx1 - 0.08, 1.0, z - 0.07);
      addMesh(new THREE.PlaneGeometry(0.2, 0.75), std(0xffffff, { map: growTex(X), roughness: 1 }), (dx0 + dx1) / 2, 1.2, z - 0.052, { ry: Math.PI, cast: false });
      addMesh(new THREE.PlaneGeometry(0.2, 0.075), std(0xffffff, { map: nameTex(X) }), (dx0 + dx1) / 2, 1.68, z - 0.052, { ry: Math.PI, cast: false });
      // teal shelf over the door, with stored boxes
      hideClappyInBox(X, 0.12, 2.08, z - 0.09);
      buildDoorShelf(X, z, teal);

      // wall shelves between the door and the chimney breast
      const sx0 = 0.45, sx1 = 1.45;
      for (const y of [1.2, 1.6]) {
        board(sx0, sx1, z - (y > 1.5 ? 0.28 : 0.2), z, y, pine, 0.03);   // the top one is deeper: the slime tub sits on it
        for (const x of [sx0 + 0.12, sx1 - 0.12]) addMesh(new THREE.BoxGeometry(0.02, 0.12, 0.16), std(0x1c1c1e), x, y - 0.09, z - 0.09, { cast: false });
      }
      addMesh(new THREE.CircleGeometry(0.2, 32), std(0xffffff, { map: abcTex(X) }), 0.75, 1.95, z - 0.005, { ry: Math.PI, cast: false });
      addMesh(new THREE.BoxGeometry(0.2, 0.26, 0.02), std(0x1c1c1e), 1.2, 1.98, z - 0.01, { cast: false });
      addMesh(new THREE.PlaneGeometry(0.16, 0.22), std(0xffffff, { map: photoTex(X, 3) }), 1.2, 1.98, z - 0.021, { ry: Math.PI, cast: false });
    }

    // ---- east wall: pine loft bed (doll's house + cot underneath), cat poster, purple chimney breast, chest ----
    {
      const x0 = 1.33, x1 = B.x1, z0 = B.z0, z1 = 0.05, deck = 0.95, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, L = z1 - z0;
      staticBox(x1 - x0, 0.03, L, cx, deck + 0.015, cz, pine);
      staticBox(x1 - x0 - 0.1, 0.15, L - 0.1, cx + 0.03, deck + 0.105, cz, std(0xf6f0f4, { roughness: 1 }));
      const duvet = std(0xffffff, { map: once('duvet', () => canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#f272b4'; g.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { g.fillStyle = ['#ffffff', '#ffe060', '#7ad8f0', '#c890f0', '#ff9ad0'][i % 5]; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 3 + Math.random() * 5, 0, 7); g.fill(); } }, [2, 3])), roughness: 1 });
      const dv = addMesh(new THREE.BoxGeometry(x1 - x0 - 0.1, 0.07, L - 0.4), duvet, cx + 0.03, deck + 0.21, cz + 0.15, { cast: false }); dv.rotation.x = 0.02;
      addMesh(new THREE.BoxGeometry(0.5, 0.09, 0.3), std(0xf6dcec, { roughness: 1 }), cx + 0.05, deck + 0.22, z0 + 0.25, { cast: false });
      // white rail panels (room side + both ends) in a pine frame; ladder gap at the window end
      const panel = std(0xffffff, { roughness: 0.5 });
      staticBox(0.025, 0.32, L - 0.32, x0 + 0.0125, deck + 0.2, cz + 0.16, panel, mats.mWall);
      for (const z of [z0 + 0.0125, z1 - 0.0125]) staticBox(x1 - x0, 0.32, 0.025, cx, deck + 0.2, z, panel, mats.mWall);
      staticBox(0.05, 0.05, L, x0 + 0.025, deck + 0.385, cz, pine, mats.mWall);
      staticBox(0.05, 0.08, L, x0 + 0.025, deck - 0.04, cz, pine);
      staticBox(0.05, 0.07, L, x0 + 0.025, 0.035, cz, pine);
      for (const z of [z0 + 0.03, z1 - 0.03]) staticBox(0.055, deck + 0.41, 0.055, x0 + 0.028, (deck + 0.41) / 2, z, pine, mats.mWall);
      staticBox(0.055, deck + 0.41, 0.055, x0 + 0.028, (deck + 0.41) / 2, z0 + 0.32, pine, mats.mWall);
      for (const y of [0.3, 0.55, 0.8, 1.1]) addMesh(new THREE.BoxGeometry(0.035, 0.03, 0.28), pine, x0 + 0.028, y, z0 + 0.175);
      // under the bed: the doll's house, a doll's cot, a big pink ball
      buildDollHouse(X, 1.95, 2.28, -1.6, -0.9);
      const cot = std(0xf2d8f0, { roughness: 0.6 });
      for (const z of [-0.7, -0.3]) addMesh(new THREE.BoxGeometry(0.4, 0.3, 0.02), cot, 1.98, 0.17, z);
      for (const x of [1.79, 2.17]) for (let z = -0.68; z < -0.3; z += 0.05) addMesh(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 4), cot, x, 0.19, z, { cast: false });
      addMesh(new THREE.BoxGeometry(0.4, 0.03, 0.4), cot, 1.98, 0.08, -0.5);
      staticBody(0.4, 0.32, 0.42, 1.98, 0.16, -0.5, mats.mWall);
      addMesh(new THREE.SphereGeometry(0.17, 20, 14), std(0xf06ac0, { roughness: 0.35 }), 1.6, 0.17, -0.05);
      staticBody(0.3, 0.32, 0.3, 1.6, 0.17, -0.05, mats.mWall);
      // cat poster with tinsel
      addMesh(new THREE.PlaneGeometry(0.42, 0.54), std(0xffffff, { map: posterCats(X), roughness: 0.8 }), B.x1 - 0.006, 1.85, -0.25, { ry: -Math.PI / 2, cast: false });
      // purple chimney breast (south end of the east wall) and the chest of drawers in front of it
      const purple = std(0xc79be6, { roughness: 0.95 });
      staticBox(0.3, H, B.z1 - 0.4, B.x1 - 0.15, H / 2, (0.4 + B.z1) / 2, purple, mats.mWall);
      const chx0 = 1.55, chx1 = 2.0 - 0.001, chz0 = 0.95, chz1 = 1.65, chTop = 0.75;
      staticBox(chx1 - chx0, chTop, chz1 - chz0, (chx0 + chx1) / 2, chTop / 2, (chz0 + chz1) / 2, whiteWood);
      SURF.push({ x0: chx0, x1: chx1, z0: chz0, z1: chz1, y: chTop });
      for (const y of [0.15, 0.38, 0.6]) buildDrawer(X, { x: chx0, y, z: (chz0 + chz1) / 2, w: 0.64, h: 0.19, nx: -1, nz: 0, pots: 3, col: 0xf2f2f2 });
      // hobby horse leaning on the chimney breast: it stands still until the first hit knocks it off the wall,
      // then it's a loose toy like everything else (see updateHorse)
      const hh = new THREE.Group(); scene.add(hh);
      const hs = new THREE.Group(); hs.position.y = -0.55; hh.add(hs);   // the body's middle is 0.55 up the stick
      addMesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 6), pine, 0, 0.5, 0, { parent: hs });
      const head = addMesh(new THREE.CapsuleGeometry(0.06, 0.16, 4, 10), std(0xf6eee0, { roughness: 1 }), -0.04, 1.05, 0, { parent: hs }); head.rotation.z = 1.0;
      addMesh(new THREE.SphereGeometry(0.03, 8, 6), std(0xe0283a), -0.02, 1.12, 0.05, { parent: hs });
      const hb = new CANNON.Body({ mass: 0, material: mats.mItem });
      hb.addShape(new CANNON.Box(new CANNON.Vec3(0.015, 0.5, 0.015)), new CANNON.Vec3(0, -0.05, 0));
      hb.addShape(new CANNON.Box(new CANNON.Vec3(0.09, 0.05, 0.04)), new CANNON.Vec3(-0.04, 0.5, 0));
      hb.quaternion.setFromEuler(0, 0, -0.14);   // leaning back into the chimney breast
      const mid = hb.quaternion.vmult(new CANNON.Vec3(0, 0.55, 0)); hb.position.set(1.84 + mid.x, mid.y, 0.55 + mid.z);
      world.addBody(hb); hb.decalParent = hs; hb.label = 'Hobby horse';
      S.horse = { g: hh, body: hb, down: false };
      hb.onPea = (p, pt, n, P) => {
        const v = p.body.velocity;
        if (hb.type !== CANNON.Body.DYNAMIC) {   // first hit: off the wall it comes, tipping away from it
          hb.type = CANNON.Body.DYNAMIC; hb.mass = 0.5; hb.updateMassProperties(); hb.aabbNeedsUpdate = true;
          hb.angularVelocity.set(X.rnd(-1, 1), 0, 3.4);
        }
        hb.wakeUp();
        hb.applyImpulse(new CANNON.Vec3(v.x, v.y * 0.5, v.z).scale(P.mass * 2.5), new CANNON.Vec3(pt.x - hb.position.x, pt.y - hb.position.y, pt.z - hb.position.z));
        X.sfx.boing();
        return true;
      };
      updateHorse();
    }

    // ---- doll ledges round the walls (the dolls themselves are in the level file) ----
    ledge(-1.55, -0.85, B.z0, B.z0 + 0.13, 1.55);         // north, over the desk
    ledge(1.45, 2.25, B.z0, B.z0 + 0.13, 1.8);            // north, over the bed
    ledge(B.x0, B.x0 + 0.13, -0.45, 0.85, 2.0);             // west, over the cube shelves
    ledge(B.x1 - 0.13, B.x1, -1.75, -0.65, 1.85);         // east, over the bed
    ledge(1.87, 2.0, 0.55, 1.85, 1.7);                    // on the chimney breast

    buildLamp(X);
  },

  tick(dt) {
    updateLamp(dt);
    updateCurtains(dt);
    updateClappyBox(dt);
    updateDoorShelf(dt);
    settleBins(dt);
    if (!S.tubSet) {   // the slime tub never tips over (a low hit would flip it off the shelf): it only slides, and not far
      S.tubSet = true;
      S.tub = X.items.find(it => it.name === 'Slime tub');
      if (S.tub) { S.tub.body.fixedRotation = true; S.tub.body.linearDamping = 0.5; S.tub.body.updateMassProperties(); }
    }
    {   // knocked off its shelf: it bursts where it lands (the small, floor-only mess)
      const t = S.tub;
      if (t && !t.gone) {
        if (!X.inBox(t.body.position, ...SLIME_SHELF)) t.offShelf = true;
        if (t.offShelf && t.body.velocity.lengthSquared() < 0.02) { t.still = (t.still || 0) + dt; if (t.still > 0.15) slimeBoom(t); } else t.still = 0;
      }
    }
    updateBunting(dt); updatePoster(dt); updateDrawers(dt); updateFly(dt); updateGrow(dt);
    S.supply.cool -= dt;
    S.time = (S.time || 0) + dt;
    updateChairs(dt);
    updateHorse();
    for (const it of X.items) if (it.wob > 0) { it.wob = Math.max(0, it.wob - dt); it.g.scale.set(1 + Math.sin(it.wob * 40) * it.wob * 0.3, 1 - Math.sin(it.wob * 40) * it.wob * 0.3, 1 + Math.sin(it.wob * 40) * it.wob * 0.3); }
    // things that come to rest on the loft bed or the picnic table count as knocked down (the bed is too high
    // and walled in to shoot them off again, and the table is under the guns)
    for (const it of X.items) {
      if (it.knocked || it.gone || it.course || it.body.velocity.lengthSquared() > 0.01) continue;
      const p = it.body.position;
      if (X.inBox(p, 1.36, 2.3, 0.98, 1.6, -2.0, 0.05) || ((it.def.y ?? 0) > 0.6 && X.inBox(p, -0.57, 0.57, 0.42, 0.75, 0.03, 0.67))) X.knock(it);
    }
    // every doll that started on a wall ledge is down → bonus
    if (!S.dollsDone) {
      const dolls = X.items.filter(it => it.name === 'Doll' && (it.def.y ?? 0) > 1.4);
      if (dolls.length && dolls.every(it => it.knocked || it.gone)) { S.dollsDone = true; X.secret('dolls', 1500, '🎀 DOLL PARTY! Every doll is down! +£150'); }
    }
  },
};
