// Original illustrations shared by the vocabulary cards.
const winterArt = {
  tree: `<path d="M55 76h10v15H55z" fill="#92674c"/><path d="m60 7 21 29-10-2 22 27-13-3 20 20Q60 91 20 78l20-20-13 3 22-27-10 2z" fill="url(#art-green)"/><path d="m60 4 3 7 8 1-6 5 2 8-7-5-7 5 2-8-6-5 8-1z" fill="#f6c76d"/><g fill="#d85f58"><circle cx="51" cy="38" r="4"/><circle cx="72" cy="48" r="4"/><circle cx="44" cy="65" r="4"/><circle cx="77" cy="70" r="4"/></g><path d="M40 52q20 11 39 0M31 71q27 12 56-1" fill="none" stroke="#f5cb78" stroke-width="3"/>`,
  bauble: `<path d="M60 8v13m-6 0v-5q6-8 12 0v5" fill="none"/><rect x="51" y="21" width="18" height="9" rx="2" fill="#e5b75b"/><circle cx="60" cy="56" r="28" fill="url(#art-red)"/><path d="M34 48q25 14 52 0m-52 14q25 14 52 0" fill="none" stroke="#f6c976" stroke-width="3"/><path d="M43 38q-7 7-7 15" stroke="#ffe6c3" stroke-width="4" fill="none"/>`,
  star: `<path d="m60 10 13 25 28 5-20 20 4 29-25-13-25 13 4-29-20-20 28-5z" fill="url(#art-gold)"/><path d="m60 19 0 47 20 14-20-10-20 10 20-20 29-17-29 11z" fill="#e2a344" stroke="none" opacity=".65"/>`,
  gift: `<rect x="26" y="41" width="68" height="45" rx="4" fill="url(#art-red)"/><rect x="22" y="34" width="76" height="14" rx="4" fill="#cc6257"/><path d="M54 34h12v52H54z" fill="#f4c56f"/><path d="M60 34Q30 31 39 18q9-10 21 16 12-26 21-16 9 13-21 16z" fill="#f4c56f"/>`,
  give: `<g transform="translate(14 -4) scale(.76)"><use href="#art-gift"/></g><path d="M15 73q10-8 20-4l20 8 22-13q8-3 10 3L63 87q-7 5-17 3L20 84z" fill="#edbd9b"/><path d="m8 72 13-5 9 20-13 5z" fill="#5b927d"/>`,
  santa: `<path d="M30 58q-2-28 17-40 19-12 36 5l9 22-17-5z" fill="url(#art-red)"/><path d="M32 40q26-10 48 1l-2 10q-22-8-45 1z" fill="#fff6e7"/><circle cx="92" cy="44" r="7" fill="#fff6e7"/><ellipse cx="57" cy="57" rx="22" ry="18" fill="#edbd9b"/><path d="M35 56q-9 16 4 24 4 13 18 13 14 0 20-13 12-8 1-24-8 14-20 11-15 3-23-11z" fill="#fff6e7"/><circle cx="49" cy="53" r="2"/><circle cx="65" cy="53" r="2"/><ellipse cx="57" cy="61" rx="5" ry="4" fill="#d88672"/>`,
  cookie: `<path d="M79 22q15 8 18 25 5 22-13 36-17 14-39 5-24-7-25-30-2-25 18-36 19-10 41 0z" fill="url(#art-gold)"/><g fill="#85553c" stroke="none"><circle cx="42" cy="36" r="4"/><circle cx="68" cy="32" r="4"/><circle cx="81" cy="49" r="5"/><circle cx="52" cy="55" r="5"/><circle cx="35" cy="65" r="4"/><circle cx="64" cy="76" r="4"/><circle cx="81" cy="67" r="3"/></g>`,
  ginger: `<path d="m60 8 11 23 25 4-18 18 5 26-23-13-23 13 5-26-18-18 25-4z" fill="#b57445"/><path d="m60 15 8 19 21 4-16 14 4 20-17-11-17 11 4-20-16-14 21-4z" fill="none" stroke="#f9e5bd" stroke-width="2.5"/><path d="M51 44q9 9 18 0" fill="none" stroke="#fff2d3" stroke-width="3"/><circle cx="49" cy="38" r="2" fill="#fff2d3"/><circle cx="71" cy="38" r="2" fill="#fff2d3"/>`,
  chocolate: `<g transform="rotate(-12 60 50)"><rect x="35" y="10" width="50" height="78" rx="4" fill="#6e4537"/><g fill="#a76b4d"><path d="M40 15h18v18H40zM62 15h18v18H62zM40 37h18v18H40zM62 37h18v18H62z"/></g><path d="m34 57 15 5 14-6 23 4v29H34z" fill="#b85d54"/><path d="M35 70h50v8H35z" fill="#f2c979"/></g>`,
  dinner: `<ellipse cx="60" cy="58" rx="45" ry="27" fill="#d5e8e0"/><ellipse cx="60" cy="57" rx="36" ry="21" fill="#fff5e1"/><path d="M35 54q4-21 28-21 23 2 25 19-6 17-27 19-21 0-26-17z" fill="#b66c43"/><path d="M46 39q-18-11-20 3l8 7m43-11q16-10 19 2l-9 8" fill="#d58b53"/><g fill="#73a171"><circle cx="36" cy="69" r="4"/><circle cx="84" cy="67" r="4"/></g>`,
  family: `<g fill="#edbd9b"><circle cx="37" cy="32" r="12"/><circle cx="83" cy="32" r="12"/><circle cx="60" cy="49" r="10"/></g><path d="M19 72q0-28 18-28t19 28z" fill="#6c9b88"/><path d="M64 72q0-28 19-28t18 28z" fill="#bd6d5b"/><path d="M43 85q0-26 17-26t17 26z" fill="#d6a45d"/><path d="M25 28q9-19 23-5m23 4q9-19 23-5" fill="none" stroke="#805840" stroke-width="6"/>`,
  candle: `<ellipse cx="60" cy="84" rx="27" ry="6" fill="#b4cfc5"/><rect x="43" y="39" width="34" height="43" rx="5" fill="#f1d7a0"/><path d="M43 43q8 8 14 0 7 9 20 0" fill="none" stroke="#c79b66"/><path d="M60 39v-7"/><path d="M60 7q18 20 3 28-15 5-18-7-2-9 15-21z" fill="#ed9f4c"/><path d="M60 19q8 12 0 15-8-3 0-15z" fill="#ffe29b" stroke="none"/>`,
  snow: `<path d="M15 69q11-12 23-5 10-16 26-7 18-9 37 12-25 20-53 12-22 4-33-12z" fill="#e8f5f1"/><g stroke="#6698a3" stroke-width="3" fill="none"><path d="M60 10v42M39 31h42m-36-15 30 30m0-30L45 46"/><path d="m53 15 7 6 7-6m-7 31-7-6m7 6 7-6M43 24l6 7-6 7m34-14-6 7 6 7"/></g>`,
  winter: `<path d="m10 69 30-42 18 22 18-34 34 54z" fill="#94b8b7"/><path d="m40 27-12 18 12-5 10 5zm36-12L62 41l14-7 12 8z" fill="#f5f6e8"/><path d="M10 70q24-10 43 0t57 0v13H10z" fill="#e5f1e9"/><g stroke="#6f99a4" stroke-width="2"><path d="M23 13v10m-5-5h10m69 6v10m-5-5h10"/></g>`,
  celebrate: `<path d="m25 80 16-49 32 32z" fill="#dfac64"/><path d="m34 57 20 15m-14-29 24 24" stroke="#bd6656" stroke-width="5"/><g fill="none" stroke-width="3"><path d="M57 35q-4-15 6-22m10 33q11-14 22-10M72 24l8-10" stroke="#b75f54"/><path d="M63 40q12-12 22-9M88 52l12 4" stroke="#659783"/></g><g fill="#e9b75d"><circle cx="45" cy="17" r="3"/><circle cx="92" cy="19" r="3"/><circle cx="102" cy="40" r="3"/></g>`,
  decorate: `<g transform="translate(0 5) scale(.78)"><use href="#art-tree"/></g><path d="M83 13v18m-5 0v-5q5-6 10 0v5" fill="none"/><circle cx="83" cy="43" r="13" fill="url(#art-red)"/><path d="M69 72q13-13 28-15l8 10-20 13-15 6z" fill="#edbd9b"/>`
};

function mountWinterArt() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  svg.innerHTML = `<defs>
    <linearGradient id="art-green" x2="1" y2="1"><stop stop-color="#78a783"/><stop offset="1" stop-color="#33745a"/></linearGradient>
    <linearGradient id="art-red" x2="1" y2="1"><stop stop-color="#e89476"/><stop offset="1" stop-color="#b34e4b"/></linearGradient>
    <linearGradient id="art-gold" x2="1" y2="1"><stop stop-color="#ffe2a0"/><stop offset="1" stop-color="#d49b4d"/></linearGradient>
    ${Object.entries(winterArt).map(([id, art]) => `<symbol id="art-${id}" viewBox="0 0 120 100"><g stroke="#365e53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${art}</g></symbol>`).join('')}
  </defs>`;
  document.body.prepend(svg);
}

function artPicture(id) {
  return `<svg class="word-art" viewBox="0 0 120 100" aria-hidden="true"><use href="#art-${id}"/></svg>`;
}
