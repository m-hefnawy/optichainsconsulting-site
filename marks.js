/* OptiChains logo marks, drawn in a 40x40 box, in the same family as the Stockastix "Forecast wave" mark */
window.OC = (() => {
  const N = '#0b2545', N2 = '#1d4e7e', T = '#0f766e', T2 = '#14a38f', L = '#bff0e6', LT = '#6fdcc8', SL = '#8fb0cf';
  let n = 0;
  const gN = id => `<linearGradient id="${id}n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${N}"/><stop offset="1" stop-color="${N2}"/></linearGradient>`;
  const gT = id => `<linearGradient id="${id}t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T}"/><stop offset="1" stop-color="${T2}"/></linearGradient>`;
  const defs = id => `<defs>${gN(id)}${gT(id)}</defs>`;
  const edge = d => d ? ' stroke="rgba(255,255,255,.28)" stroke-width="1.2"' : '';
  const links = (a, b) => `<rect x="6.5" y="13" width="15.5" height="11" rx="5.5" fill="none" stroke="${a}" stroke-width="3"/><rect x="18" y="13" width="15.5" height="11" rx="5.5" fill="none" stroke="${b}" stroke-width="3"/>`;
  const marks = {
    O: () => `<image href="images/optichains-mark.png" x="0" y="0" width="40" height="40"/>`,
    A: (d, id) => `${defs(id)}<rect x=".6" y=".6" width="38.8" height="38.8" rx="11" fill="url(#${id}n)"${edge(d)}/>${links('#fff', LT)}<path d="M8 31.5h24" stroke="${SL}" stroke-width="2.2" stroke-linecap="round"/>`,
    B: (d, id) => `${defs(id)}<rect width="40" height="40" rx="11" fill="url(#${id}t)"/>${links('#fff', L)}<path d="M8 31.5h24" stroke="${L}" stroke-width="2.2" stroke-linecap="round"/>`,
    C: (d, id) => `${defs(id)}<rect x=".6" y=".6" width="38.8" height="38.8" rx="11" fill="url(#${id}n)"${edge(d)}/><path d="M9.5 27 L19.5 14.5 L30 21.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="27" r="3" fill="#fff"/><circle cx="19.5" cy="14.5" r="3" fill="#fff"/><circle cx="30" cy="21.5" r="3.8" fill="${T2}" stroke="#fff" stroke-width="2"/><path d="M8 33h24" stroke="${SL}" stroke-width="2" stroke-linecap="round"/>`,
    D: (d, id) => `${defs(id)}<circle cx="20" cy="20" r="19.4" fill="url(#${id}n)"${edge(d)}/><circle cx="16" cy="20" r="7.6" fill="none" stroke="#fff" stroke-width="3.2"/><rect x="19.5" y="15" width="13" height="10" rx="5" fill="none" stroke="${LT}" stroke-width="3"/>`,
    E: (d, id) => `${defs(id)}<rect x="1" y="1" width="25" height="25" rx="7.5" fill="url(#${id}n)"${edge(d)}/><rect x="13" y="13" width="26" height="26" rx="8" fill="url(#${id}t)" stroke="${d ? N : '#fff'}" stroke-width="2"/><path d="M17.5 32 C20.5 32 21.5 22 26 22 S31.5 30 35 30" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
    F: (d, id) => `${defs(id)}<rect x=".6" y=".6" width="38.8" height="38.8" rx="11" fill="url(#${id}n)"${edge(d)}/><path d="M27.5 12.5 A9.5 9.5 0 1 0 29.6 21.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22.5 11.2 L27.8 12.4 L26.9 7.2" stroke="${LT}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="3" fill="${LT}"/>`
  };
  const info = {
    A: ['Linked shelf', 'Two chain links over the same shelf line as Stockastix, on navy. Clearly the parent of the teal product mark.'],
    B: ['Teal twin', 'The same links on the Stockastix teal. The closest match: the two brands read as one company.'],
    C: ['Supply route', 'Three points joined by a route, ending in a teal stop. Says supply chain without using a chain.'],
    D: ['Linked O', 'An O for OptiChains held by a teal link. Round, so it stands apart from the square product mark.'],
    E: ['Parent and product', 'A navy square holding the teal Stockastix wave. Tells the story that OptiChains builds Stockastix.'],
    F: ['Improvement loop', 'A circular arrow for diagnose, fix and keep it working: how the consulting works.']
  };
  const word = (k, d) => {
    const ink = d ? '#fff' : N, sub = d ? '#a9bdd2' : '#5a6b80';
    const name = k === 'B' ? `<tspan>Opti</tspan><tspan fill="${d ? LT : T}">Chains</tspan>` : 'OptiChains';
    return `<text x="52" y="27" font-family="Plus Jakarta Sans, sans-serif" font-size="25" font-weight="800" letter-spacing="-.02em" fill="${ink}">${name}</text><text x="53" y="45" font-family="Inter, sans-serif" font-size="13" font-weight="500" fill="${sub}">Consulting</text>`;
  };
  const stx = (d) => { const id = 's' + (n++); return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${T}"/><stop offset="1" stop-color="${T2}"/></linearGradient></defs><rect x="7" y="7" width="26" height="26" rx="4" transform="rotate(45 20 20)" fill="url(#${id})"/><path d="M12 23 L17 18 L22 22 L29 14" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  return {
    keys: Object.keys(marks), info,
    mark: (k, size, d = false) => { const id = 'm' + (n++); return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${marks[k](d, id)}</svg>`; },
    lockup: (k, d = false, w = 230) => { const id = 'm' + (n++); return `<svg width="${w}" height="${Math.round(w * 52 / 230)}" viewBox="0 0 230 52" role="img" aria-label="OptiChains Consulting logo"><g transform="translate(0,6)">${marks[k](d, id)}</g>${word(k, d)}</svg>`; },
    stxLockup: (d = false, w = 230) => `<svg width="${w}" height="${Math.round(w * 52 / 230)}" viewBox="0 0 230 52" role="img" aria-label="Stockastix logo"><g transform="translate(0,6)">${stx(d)}</g><text x="52" y="27" font-family="Plus Jakarta Sans, sans-serif" font-size="25" font-weight="800" letter-spacing="-.02em" fill="${d ? '#fff' : N}">Stockastix</text><text x="53" y="45" font-family="Inter, sans-serif" font-size="13" font-weight="500" fill="${d ? '#a9bdd2' : '#5a6b80'}">Forecast. Optimize.</text></svg>`,
    stxMark: size => `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${stx(false)}</svg>`
  };
})();
