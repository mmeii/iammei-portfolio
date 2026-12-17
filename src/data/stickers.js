// Hand-drawn stickers thrown by the footer button. Each is a 48x48 SVG.
// The shapes are drawn twice: first with a thick white stroke for the sticker
// outline, then normally on top. Small details go in the second argument.
const art = (shapes, details = '') =>
  `<svg viewBox="-4 -4 56 56" aria-hidden="true"><g stroke="#fff" stroke-width="7" stroke-linejoin="round">${shapes}</g>${shapes}${details}</svg>`;

const curls = (color, points) => points.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join('');

// The star, heart and flower are in every burst.
export const ALWAYS = [
  art('<path d="M24 4l6 13 14 2-10 10 3 15-13-8-13 8 3-15L4 19l14-2z" fill="#faad15"/>'),
  art('<path d="M24 42C10 33 4 25 4 17a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 8-6 16-20 25z" fill="#ffc9c0"/>'),
  art(
    [0, 72, 144, 216, 288].map((angle) => `<circle cx="24" cy="13" r="9" fill="#c9d8ff" transform="rotate(${angle} 24 24)"/>`).join(''),
    '<circle cx="24" cy="24" r="7" fill="#faad15"/>',
  ),
];

// A different mix of these joins them each time.
export const STICKERS = {
  tiramisu: art(
    '<path d="M5 17L30 8l13 9v22H5z" fill="#f7e2b4"/><path d="M5 17L30 8l13 9z" fill="#6b3f24"/>',
    '<path d="M5 23h38v5H5zM5 33h38v4H5z" fill="#a9693a"/><path d="M5 17h38v3H5z" fill="#4f2d1a"/>',
  ),
  matcha: art(
    '<path d="M10 14h28l-4 30H14z" fill="#9bc267"/><path d="M27 14l6-12 4 2-5 11z" fill="#faad15"/>',
    '<path d="M10 14h28l-1 8c-6-3-10 3-14 1s-8-2-12 0z" fill="#fff6dd"/><path d="M19 30q2 2 4 0M27 30q2 2 4 0M22 35q3 3 6 0" fill="none" stroke="#2f4a1d" stroke-width="2" stroke-linecap="round"/>',
  ),
  doxiepoo: art(
    curls('#8a5230', [[9, 20, 7], [8, 29, 7], [11, 36, 6], [39, 20, 7], [40, 29, 7], [37, 36, 6]]) +
      curls('#b5763f', [[24, 24, 15], [17, 13, 6], [24, 10, 7], [31, 13, 6]]),
    '<ellipse cx="24" cy="32" rx="10" ry="8" fill="#e8c393"/><path d="M22 37h4v4a2 2 0 0 1-4 0z" fill="#ff8f8f"/><circle cx="18" cy="23" r="2.6" fill="#1f1a17"/><circle cx="30" cy="23" r="2.6" fill="#1f1a17"/><ellipse cx="24" cy="29" rx="4" ry="3" fill="#1f1a17"/><path d="M19 35q5 4 10 0" fill="none" stroke="#1f1a17" stroke-width="1.6" stroke-linecap="round"/>',
  ),
  longdog: art(
    '<rect x="9" y="22" width="30" height="14" rx="7" fill="#b5763f"/><path d="M11 32h5v10h-5zM32 32h5v10h-5z" fill="#b5763f"/>' +
      curls('#b5763f', [[36, 17, 9], [8, 22, 4], [6, 17, 3]]),
    curls('#8a5230', [[31, 14, 4], [30, 20, 4.5], [31, 25, 4]]) +
      '<ellipse cx="43" cy="19" rx="4" ry="3.5" fill="#e8c393"/><circle cx="45.5" cy="18" r="2" fill="#1f1a17"/><circle cx="38" cy="15" r="1.8" fill="#1f1a17"/>',
  ),
  cupcake: art(
    '<path d="M11 26h26l-4 17H15z" fill="#c9d8ff"/><path d="M9 27c-2-8 5-9 7-10 0-6 4-9 8-9s8 3 8 9c2 1 9 2 7 10z" fill="#ffb3c4"/><circle cx="24" cy="8" r="4" fill="#e8434f"/>',
    '<path d="M18 29v12M24 29v13M30 29v12" stroke="#8da6e8" stroke-width="2"/>',
  ),
  donut: art(
    '<path d="M24 5a19 19 0 1 0 0 38 19 19 0 0 0 0-38zm0 13a6 6 0 1 1 0 12 6 6 0 0 1 0-12z" fill="#e0a458" fill-rule="evenodd"/>',
    '<path d="M24 8a16 16 0 0 1 16 16c-3 6-6 0-9 5s-6 8-10 5-5 2-9-3-4-6-4-7A16 16 0 0 1 24 8zm0 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fill="#ff9fbd" fill-rule="evenodd"/><path d="M16 15l3 2M31 13l-2 3M35 24h-4M14 26l3-2M25 36l1-3" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  ),
  icecream: art(
    '<path d="M14 24h20L24 46z" fill="#e0a458"/><circle cx="24" cy="24" r="11" fill="#9bc267"/><circle cx="24" cy="12" r="9" fill="#ffc9c0"/>',
    '<path d="M18 30l10 8M30 30l-10 8" stroke="#b97f38" stroke-width="1.6"/>',
  ),
  macaron: art(
    '<path d="M7 22c0-18 34-18 34 0z" fill="#c9a6ee"/><rect x="8" y="21" width="32" height="8" rx="4" fill="#fff1cf"/><path d="M7 28c0 16 34 16 34 0z" fill="#c9a6ee"/>',
  ),
  shortcake: art(
    '<path d="M5 22l26-9 12 9v20H5z" fill="#ffe9b8"/><path d="M5 22l26-9 12 9z" fill="#fff"/><path d="M25 14c-6-8 2-11 5-7 4-4 12 1 3 9z" fill="#e8434f"/>',
    '<path d="M5 29h38v5H5z" fill="#fff"/><path d="M5 31h38v2H5z" fill="#e8434f"/>',
  ),
  boba: art(
    '<path d="M11 14h26l-3 30H14z" fill="#d9a878"/><rect x="9" y="10" width="30" height="5" rx="2" fill="#ffc9c0"/><path d="M25 10l4-10 5 2-4 9z" fill="#c9a6ee"/>',
    curls('#3b2418', [[18, 39, 2.6], [24, 40, 2.6], [30, 39, 2.6], [21, 34, 2.6], [27, 34, 2.6]]),
  ),
};

// Drawings for app tiles. A card picks one with `icon: <name>`.
export const APP_ICONS = {
  bingo: art(
    '<rect x="6" y="6" width="36" height="36" rx="5" fill="#fff"/>',
    '<path d="M18 7v34M30 7v34M7 18h34M7 30h34" stroke="#1f1a17" stroke-width="2"/><rect x="6" y="6" width="36" height="36" rx="5" fill="none" stroke="#1f1a17" stroke-width="2.5"/><circle cx="12" cy="12" r="4" fill="#e8434f"/><circle cx="24" cy="24" r="4" fill="#e8434f"/><circle cx="36" cy="36" r="4" fill="#e8434f"/>',
  ),
  inout: art(
    '<path d="M4 9l27-4 4 25-27 4z" fill="#d8efc4"/><path d="M17 20l27 3-3 25-27-3z" fill="#ffcbd8"/>',
    '<path d="M12 14l2 13M19 26l-2-13 8 11-2-13" fill="none" stroke="#1f1a17" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g fill="none" stroke="#1f1a17" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" transform="rotate(6 28 34)"><ellipse cx="21.5" cy="34" rx="3.2" ry="5"/><path d="M27.5 29v7a3 3 0 0 0 6 0v-7M36 29h6M39 29v10"/></g>',
  ),
  word: art(
    '<rect x="8" y="4" width="32" height="40" rx="5" fill="#fff6dd" transform="rotate(-4 24 24)"/>',
    '<g transform="rotate(-4 24 24)"><rect x="8" y="4" width="32" height="40" rx="5" fill="none" stroke="#1f1a17" stroke-width="2.5"/><path d="M24 11l2.6 5.6 6.1.8-4.5 4.2 1.1 6-5.3-3-5.3 3 1.1-6-4.5-4.2 6.1-.8z" fill="#faad15"/><path d="M15 33h18M18 38h12" stroke="#1f1a17" stroke-width="2.5" stroke-linecap="round"/></g>',
  ),
  coffee: art(
    '<path d="M33 22h4a7 7 0 0 1 0 14h-4v-5h3a2.5 2.5 0 0 0 0-4h-3z" fill="#fff"/><path d="M8 18h28v14a12 12 0 0 1-12 12h-4A12 12 0 0 1 8 32z" fill="#fff"/>',
    '<ellipse cx="22" cy="19" rx="12" ry="3" fill="#6b3f24"/><path d="M17 12q-4-4 0-9M27 12q-4-4 0-9" fill="none" stroke="#6b3f24" stroke-width="2.5" stroke-linecap="round"/><path d="M16 29q2 2 4 0M25 29q2 2 4 0M20 34q2.5 2.5 5 0" fill="none" stroke="#1f1a17" stroke-width="2" stroke-linecap="round"/>',
  ),
};

// The vote button on an idea from the jar.
export const THUMBS_UP = art(
  '<path d="M14 21l8-4 4-12c5-2 9 2 7 8l-1 6h9c5 0 5 7 2 8 3 2 2 7-1 8 2 2 1 7-3 7H22l-8-3z" fill="#ffd9a8"/><rect x="4" y="20" width="11" height="22" rx="3" fill="#c9d8ff"/>',
  '<path d="M41 27h-7M40 35h-7" fill="none" stroke="#8a5230" stroke-width="2" stroke-linecap="round"/><circle cx="9.5" cy="36" r="2" fill="#1f1a17"/>',
);

const INK = '#1f1a17';
const dots = (x1, x2, y) => `<circle cx="${x1}" cy="${y}" r="1.8" fill="${INK}"/><circle cx="${x2}" cy="${y}" r="1.8" fill="${INK}"/>`;
const line = (d, width = 2, color = INK) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

// Stamps for the postcard. It starts with the first; each message sent earns the next.
export const STAMPS = [
  {
    name: 'rubber duck',
    color: '#c6e8f5',
    drawing: art(
      '<path d="M6 30q2 13 18 13t19-12q1-6-3-8-4 4-10 3 4-4 3-10a9.5 9.5 0 0 0-19 1q0 6 4 9-6 2-12 4z" fill="#ffd33d"/><path d="M15 15l-9 2q1 5 10 4z" fill="#ff9d3b"/>',
      `<circle cx="20" cy="13" r="1.8" fill="${INK}"/>` + line('M22 32q6 5 13 0'),
    ),
  },
  {
    name: 'goat',
    color: '#f3d9b8',
    drawing: art(
      '<path d="M13 15Q4 14 5 24q6 2 11-3zM35 15q9-1 8 9-6 2-11-3z" fill="#e8c393"/><path d="M17 13Q12 3 19 3q1 6 5 8zM31 13q5-10-2-10-1 6-5 8z" fill="#b5763f"/><path d="M12 21q0-12 12-12t12 12q0 9-6 15-6 7-12 0-6-6-6-15z" fill="#fff6e6"/>',
      dots(18.5, 29.5, 21) + '<ellipse cx="24" cy="32" rx="7" ry="5" fill="#ffc9c0"/>' + dots(21.5, 26.5, 31) + line('M21 35q3 2 6 0', 1.6) + line('M24 40v5', 3, '#b5763f'),
    ),
  },
  {
    name: 'droopy plant',
    color: '#ffe9b8',
    drawing: art(
      '<path d="M13 29h22l-3 15H16z" fill="#d9825b"/><path d="M24 29q1-14-5-18-9-4-14 6 9 4 13-2 6 4 6 14zM25 24q3-12 12-11 8 2 7 14-8-1-8-9-7-1-11 6z" fill="#9bc267"/>',
      line('M19 36q2-2 3 0M27 36q2-2 3 0M22 41q2-2 5 0'),
    ),
  },
  {
    name: 'grumpy cloud',
    color: '#d9d2ff',
    drawing: art(
      '<path d="M13 33a9 9 0 0 1-1-18 12 12 0 0 1 22-3 10.5 10.5 0 0 1 2 21z" fill="#fff"/>',
      line('M15 19l7 3M33 19l-7 3') + dots(19, 29, 25) + line('M20 31q4-3 8 0') + line('M16 38l-2 5M25 38l-2 5M34 38l-2 5', 3, '#4d7fc4'),
    ),
  },
  {
    name: 'lost sock',
    color: '#ffd3e2',
    drawing: art(
      '<path d="M17 6h16v19q0 5-4 8l-9 8q-6 4-11-1t1-11l7-6z" fill="#cdeccf"/>',
      '<path d="M17 6h16v6H17z" fill="#e8434f"/>' + line('M17 17h16M17 22h16', 3, '#fff') + dots(19, 27, 27) + `<ellipse cx="23" cy="32" rx="2" ry="2.5" fill="${INK}"/>`,
    ),
  },
  {
    name: 'tangled yarn',
    color: '#cdeccf',
    drawing: art(
      '<circle cx="22" cy="22" r="16" fill="#ff9fbd"/>',
      line('M9 15q13 3 25 17M13 9q14 6 24 17M7 24q11 1 19 13M11 33q7-12 26-18M19 37q5-15 18-13', 1.8, '#c4486f') + line('M34 33q10 4 4 9t-10 0q-3-3 2-3', 2.5, '#c4486f'),
    ),
  },
];
