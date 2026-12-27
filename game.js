/* ============================================================
   ÚLTIMA CONEXÃO v2.0 — motor do jogo
   ============================================================ */
(function () {
'use strict';

const CORE = window.GAME_CORE;
const WORLD = window.GAME_WORLD;
const SAVE_KEY = 'ultima-conexao-save-v2';
const META_KEY = 'ultima-conexao-meta-v2';
const APPS = CORE.apps;
const EVIDENCE = WORLD.evidence;
const ENDINGS = WORLD.endings;

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const screenRoot = document.getElementById('screenRoot');
const modalRoot = document.getElementById('modalRoot');
const callRoot = document.getElementById('callRoot');
const endingRoot = document.getElementById('endingRoot');
const toastRoot = document.getElementById('toastRoot');

/* ---------- ícones ---------- */
const ICONS = {
  chat: '<path d="M20 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.4-.7L4 20l1.2-3.7A8 8 0 1 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
  photo: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9.5" r="1.6"/><path d="m4 17 5-4.5 4 3.5 3-2.5 4 3.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>',
  folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 5-5 2.2 2.2-5Z"/>',
  pin: '<path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',
  book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5Z"/><path d="M8 7.5h7M8 11h5"/>',
  phone: '<path d="M5 4h3l2 5-2.2 1.4a13 13 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/>',
  cam: '<path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
  note: '<path d="M6 3h9l4 4v14H6Z"/><path d="M15 3v4h4M9 11h6M9 15h6M9 19h4"/>',
  music: '<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 18.5h4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
  weather: '<path d="M7 18a4 4 0 0 1-.5-8 5.5 5.5 0 0 1 10.7 1.2A3.4 3.4 0 0 1 17 18Z"/><path d="M8 21h.01M12 21h.01M16 21h.01"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 7.5-2M12 14v3"/>',
  play: '<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="currentColor" stroke="none"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13M10 11v5M14 11v5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-8.5L2 8.5Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
  phoneOff: '<path d="M5 4h3l2 5-2.2 1.4a13 13 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/><path d="M2 2l20 20"/>',
  phoneIn: '<path d="M5 4h3l2 5-2.2 1.4a13 13 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/><path d="M15 4h6v6M21 4l-7 7"/>',
  phoneOut: '<path d="M5 4h3l2 5-2.2 1.4a13 13 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/><path d="M15 9h6V3M14 10l7-7"/>',
  phoneMissed: '<path d="M5 4h3l2 5-2.2 1.4a13 13 0 0 0 5.8 5.8L15 14l5 2v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z"/><path d="m15 4 6 6M21 4l-6 6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5a3.5 3.5 0 0 1 0 6.8M18 14.6a6 6 0 0 1 3.5 5.4"/>',
  eye: '<path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  file: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',
  pdf: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M8.5 16.5c2-1 4-4 4.5-5.5.5-1.5-.5-2-1.5-.5s-1 4 0 5 2.5.5 3.5 0"/>',
  csv: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/>',
  txt: '<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4M8.5 11h7M8.5 14.5h7M8.5 18h4"/>',
  warn: '<path d="M12 3 2.5 20h19Z"/><path d="M12 9v5M12 17h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="m11.5 11.5 8-8M16 7l2.5 2.5M19 4l2 2"/>',
  pen: '<path d="M4 20h4L20 8l-4-4L4 16Z"/><path d="m14 6 4 4"/>',
  spark: '<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2Z"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4.5" height="7" rx="2"/><rect x="16.5" y="13" width="4.5" height="7" rx="2"/>',
  vault: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1.5M12 14.5V16M8 12h1.5M14.5 12H16M14 14l1 1"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 7.9 7.5 9.5 4.4-1.6 7.5-4.9 7.5-9.5V6Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-1 .8-1.7 1.4-1.7 2.7M12 17.5h.01"/>',
  snow: '<path d="M12 2v20M4 7l16 10M20 7 4 17M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  bolt: '<path d="M13 2 4 14h8l-1 8 9-12h-8Z"/>',
  refresh: '<path d="M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4"/>',
  logout: '<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
  grid: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
  backspace: '<path d="M21 6H9l-6 6 6 6h12a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1ZM12 9.5l5 5M17 9.5l-5 5"/>'
};
function icon(name, extra = '') {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${ICONS[name] || ''}</svg>`;
}
function appById(id) { return APPS.find(a => a.id === id) || { id, name: id, icon: 'file' }; }
function evidenceById(id) { return EVIDENCE.find(e => e.id === id); }
function endingById(id) { return ENDINGS.find(e => e.id === id); }
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function fmtTime(mins) {
  const m = ((Math.round(mins) % 1440) + 1440) % 1440;
  return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
}
function fmtSecs(sec) { return Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0'); }
function normalize(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, ' ').replace(/\s+/g, ' ').trim(); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

/* ---------- estado ---------- */
function defaultState() {
  return {
    v: 2,
    pinUnlocked: false,
    currentApp: null,
    time: 23 * 60 + 47,
    battery: 17,
    theme: 'natal',
    sound: true,
    themeJustChanged: false,
    viewed: { photos: [], regularPhotos: [], recordings: [], emails: [], files: [], notes: [], searches: [], pois: [], tracks: [] },
    flags: {
      albumUnlocked: false, filesUnlocked: false, cameraUnlocked: false, vaultUnlocked: false,
      rec3Unlocked: false, rec4Unlocked: false,
      knowsM: false, knowsVault: false, knowsAddress: false, knowsNogueira: false,
      cameraWitness: false, routeGalpao: false,
      mChatStarted: false, mAuto: {}, mReplies: {},
      orderEmailAdded: false, cesarAdded: false,
      albumToast: false, finalSeen: false, endingDismissed: false, introSeen: false
    },
    evidence: [],
    mNew: [],
    mHistory: null,
    cesarNew: [],
    unread: { m: 1, cesar: 0, email: 0 },
    msgContact: null,
    mailOpen: null,
    mailFilter: 'all',
    searchQuery: '',
    searchDraft: '',
    mapSelected: null,
    calendarDay: 24,
    recSelected: null,
    recPlaying: false,
    filesPath: ['home'],
    galleryOpen: null,
    notesView: null,
    notesExtra: [],
    calcVault: false,
    calcCurrent: '0',
    calcPrev: null,
    calcOp: null,
    calcExpr: '',
    calcReset: false,
    phoneView: 'recents',
    dialed: '',
    currentTrackId: 'tr_cais',
    musicPlaying: false,
    camTime: 23 * 60 + 58,
    alarmsOn: { troca: true, meia: true },
    ending: null,
    endingFromDecision: false,
    diary: { text: '' },
    lastSeenTime: null,
    stats: { openedApps: [], startedAt: Date.now(), wrongPins: 0, searches: 0, speechPlayed: 0, tracksPlayed: 0 }
  };
}
function mergeDeep(base, extra) {
  if (!extra || typeof extra !== 'object') return base;
  const out = Array.isArray(base) ? base.slice() : Object.assign({}, base);
  for (const k of Object.keys(extra)) {
    const bv = base ? base[k] : undefined;
    const ev = extra[k];
    if (ev && typeof ev === 'object' && !Array.isArray(ev) && bv && typeof bv === 'object' && !Array.isArray(bv)) out[k] = mergeDeep(bv, ev);
    else if (ev !== undefined) out[k] = ev;
  }
  return out;
}
function loadJSON(key, fallback) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
}
function loadState() {
  const saved = loadJSON(SAVE_KEY, null);
  const base = defaultState();
  if (!saved || saved.v !== 2) return base;
  const st = mergeDeep(base, saved);
  // normaliza listas
  st.evidence = Array.isArray(st.evidence) ? st.evidence.filter(id => evidenceById(id)) : [];
  st.stats.openedApps = Array.isArray(st.stats.openedApps) ? st.stats.openedApps : [];
  return st;
}
function loadMeta() {
  const m = loadJSON(META_KEY, { endings: [] });
  if (!m || !Array.isArray(m.endings)) return { endings: [] };
  m.endings = m.endings.filter(id => endingById(id));
  return m;
}
let state = loadState();
let meta = loadMeta();
let saveTimer = null;
function save(immediate = true) {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  const write = () => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
    saveTimer = null;
  };
  if (immediate) write(); else saveTimer = setTimeout(write, 220);
}
function saveMeta() { try { localStorage.setItem(META_KEY, JSON.stringify(meta)); } catch (e) {} updateDesktopMeta(); }
function newGame() {
  state = defaultState();
  state.time = 23 * 60 + 47;
  save(); updateDesktopMeta();
}

/* ---------- progressão ---------- */
const TIME = { start: 23 * 60 + 47, album: 23 * 60 + 50, files: 23 * 60 + 51, audio: 23 * 60 + 53, camera: 23 * 60 + 55, vault: 23 * 60 + 57, order: 23 * 60 + 58, final: 23 * 60 + 59 };
function advanceTime(to) { if (to > state.time) state.time = to; }
function recomputeBattery() {
  let drain = 0;
  if (state.flags.albumUnlocked) drain += 1;
  if (state.flags.filesUnlocked) drain += 1;
  if (state.flags.rec3Unlocked) drain += 1;
  if (state.flags.cameraWitness) drain += 2;
  if (state.flags.vaultUnlocked) drain += 2;
  if (state.evidence.includes('order')) drain += 2;
  state.battery = Math.max(4, 17 - drain);
}
function markOpened(id) { if (!state.stats.openedApps.includes(id)) state.stats.openedApps.push(id); }
function canFinal() { return state.evidence.length >= 2; }
function hasAllCoreForBest() { return state.evidence.length === EVIDENCE.length && state.flags.knowsM; }

function pushM(text, time, opts = {}) {
  const msg = { from: 'm', text, time: time || fmtTime(state.time), day: 'hoje' };
  state.mNew.push(msg);
  if (!opts.silent && !(state.currentApp === 'messages' && state.msgContact === 'm')) state.unread.m = (state.unread.m || 0) + 1;
}
function ensureCesarNew() {
  if (state.flags.cesarAdded) return;
  state.flags.cesarAdded = true;
  state.cesarNew.push(Object.assign({}, CORE.cesarNew));
  if (!(state.currentApp === 'messages' && state.msgContact === 'cesar')) state.unread.cesar = Math.max(state.unread.cesar || 0, 1);
  state.unread.email = Math.max(state.unread.email || 0, 1);
}
function syncM(opts = {}) {
  if (!state.flags.mChatStarted) return;
  const auto = state.flags.mAuto;
  const add = (key, text, time) => {
    if (auto[key]) return;
    auto[key] = true;
    pushM(text, time, opts);
  };
  add('intro', 'Se você está lendo isto, o celular da Lia chegou às suas mãos. Eu sou o M. Não confie na polícia. Onde está a Lia?', '23:47');
  if (state.flags.albumUnlocked) add('album', 'Você abriu o álbum. Então já sabe o que aconteceu em 08/12. A câmera 07 do Galpão 7 ainda está no sistema antigo. O código é o número do imóvel. Procure o endereço.', '23:50');
  if (state.flags.filesUnlocked) add('files', 'A Pasta 07 estava onde eu deixei. Baixe a última chamada e ouça no Gravador. Ela explica o resto.', '23:51');
  if (state.evidence.includes('payroll')) add('payroll', 'Nogueira está na folha. Entregar o celular à polícia é entregar ao Marcelo. Se for publicar, publique tudo.', '23:52');
  if (state.evidence.includes('audio')) add('audio', 'Agora você sabe quem eu sou. Não me chame de Marta. O que importa é que a Lia está viva.', '23:53');
  if (state.evidence.includes('camera')) add('camera', 'Você viu a Lia na sala 3. A guarda muda às 23h40 e eu consigo entrar pelo portão leste. Não dá mais para esperar. Vou ligar. Atenda.', '23:55');
  if (state.evidence.includes('letter')) add('letter', 'Uma carta de Otávio? Então você achou o cofre. Isso muda tudo. Se publicar, publique com ela.', '23:57');
  if (state.evidence.includes('order')) add('order', 'Marcelo mandou “resolver” a Lia até a meia-noite. Não temos mais tempo. Quando eu ligar, atenda.', '23:58');
}
function syncMails() {
  if (!state.flags.orderEmailAdded) return;
  if (!state.emailsExtra) state.emailsExtra = [];
  if (!state.emailsExtra.some(e => e.id === 'mail_order')) state.emailsExtra.unshift(Object.assign({}, WORLD.newOrderEmail));
}
function addEvidence(id, opts = {}) {
  if (!evidenceById(id) || state.evidence.includes(id)) return false;
  state.evidence.push(id);
  state.flags.lastEvidenceAt = Date.now();
  recomputeBattery();
  if (id === 'album') { state.flags.albumUnlocked = true; advanceTime(TIME.album); }
  if (id === 'camera') {
    state.flags.cameraWitness = true; advanceTime(TIME.camera);
    if (!state.flags.orderEmailAdded) {
      state.flags.orderEmailAdded = true;
      state.emailsExtra = [Object.assign({}, WORLD.newOrderEmail)];
      state.unread.email = (state.unread.email || 0) + 1;
    }
  }
  if (id === 'audio') { state.flags.knowsM = true; state.flags.knowsVault = true; advanceTime(TIME.audio); }
  if (id === 'letter') { state.flags.vaultUnlocked = true; state.flags.rec4Unlocked = true; advanceTime(TIME.vault); }
  if (id === 'payroll') advanceTime(TIME.files);
  if (id === 'order') advanceTime(TIME.order);
  syncM();
  if (!opts.silent) {
    const ev = evidenceById(id);
    sfx('evidence');
    toast('Prova registrada no dossiê', `${ev.name} · ${state.evidence.length} de ${EVIDENCE.length}`, 'evidence');
  }
  return true;
}

/* ---------- áudio: efeitos, voz e música ---------- */
let audioCtx = null;
function getAudio() {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  } catch (e) { return null; }
}
function tone(freq, start, dur, type = 'sine', vol = 0.06, endFreq = null) {
  const ctx = getAudio(); if (!ctx) return;
  try {
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, ctx.currentTime + start);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + start + dur);
    g.gain.setValueAtTime(0.0001, ctx.currentTime + start);
    g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + start + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + start + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(ctx.currentTime + start); o.stop(ctx.currentTime + start + dur + 0.03);
  } catch (e) {}
}
function sfx(kind) {
  if (!state || !state.sound) return;
  if (kind === 'tap') tone(520, 0, 0.07, 'triangle', 0.025);
  else if (kind === 'key') tone(660, 0, 0.05, 'sine', 0.03);
  else if (kind === 'error') { tone(180, 0, 0.16, 'sawtooth', 0.04, 120); tone(150, 0.14, 0.18, 'sawtooth', 0.035, 100); }
  else if (kind === 'unlock') { tone(523, 0, 0.14, 'sine', 0.05); tone(659, 0.09, 0.16, 'sine', 0.045); tone(880, 0.18, 0.28, 'sine', 0.04); }
  else if (kind === 'success') { tone(587, 0, 0.12, 'sine', 0.045); tone(880, 0.1, 0.25, 'sine', 0.04); }
  else if (kind === 'evidence') { tone(523, 0, 0.12, 'triangle', 0.045); tone(784, 0.1, 0.16, 'triangle', 0.04); tone(1046, 0.2, 0.3, 'sine', 0.035); }
  else if (kind === 'ring') { tone(440, 0, 0.35, 'sine', 0.05); tone(480, 0.42, 0.35, 'sine', 0.012); }
  else if (kind === 'end') { tone(392, 0, 0.4, 'sine', 0.045); tone(523, 0.22, 0.6, 'sine', 0.04); tone(659, 0.5, 0.9, 'sine', 0.035); }
}

/* fala sintetizada (Gravador) */
let speech = { timers: [], interval: null };
function stopSpeech() {
  speech.timers.forEach(clearTimeout); speech.timers = [];
  if (speech.interval) { clearInterval(speech.interval); speech.interval = null; }
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
}
function pickVoice() {
  try {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    return voices.find(v => /pt[-_]BR/i.test(v.lang)) || voices.find(v => /^pt/i.test(v.lang)) || null;
  } catch (e) { return null; }
}

/* música ambiente (WebAudio) */
let music = { timer: null, nodes: null, step: 0, trackId: null, startedAt: 0, elapsed: 0, playing: false, interval: null };
function stopMusic() {
  if (music.timer) { clearInterval(music.timer); music.timer = null; }
  if (music.interval) { clearInterval(music.interval); music.interval = null; }
  if (music.nodes) {
    try { music.nodes.gain.gain.exponentialRampToValueAtTime(0.0001, (audioCtx ? audioCtx.currentTime : 0) + 0.15); } catch (e) {}
    const nodes = music.nodes;
    setTimeout(() => { try { nodes.oscs.forEach(o => o.stop()); } catch (e) {} }, 220);
    music.nodes = null;
  }
  music.playing = false; music.trackId = null; music.elapsed = 0;
}
function startMusic(track) {
  stopMusic();
  const ctx = getAudio(); if (!ctx) return;
  try {
    const gain = ctx.createGain(); gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(state.sound ? 0.035 : 0.0, ctx.currentTime + 0.3);
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 900;
    gain.connect(filter); filter.connect(ctx.destination);
    const oscs = [];
    [1, 1.5, 0.5].forEach((mult, i) => {
      const o = ctx.createOscillator(); o.type = i === 0 ? 'triangle' : 'sine';
      o.frequency.value = track.freq * mult;
      const g2 = ctx.createGain(); g2.gain.value = i === 0 ? 0.35 : 0.16;
      o.connect(g2); g2.connect(gain); o.start(); oscs.push(o);
    });
    music.nodes = { gain, oscs };
    music.trackId = track.id; music.step = 0; music.startedAt = performance.now() - music.elapsed * 1000; music.playing = true;
    const stepMs = Math.round(60000 / track.bpm / 2);
    const arp = () => {
      if (!music.nodes || !audioCtx) return;
      const semis = track.pattern[music.step % track.pattern.length];
      const f = track.freq * 2 * Math.pow(2, semis / 12);
      try {
        music.nodes.oscs[0].frequency.setTargetAtTime(f, audioCtx.currentTime, 0.08);
        music.nodes.oscs[1].frequency.setTargetAtTime(f * 1.5, audioCtx.currentTime, 0.12);
      } catch (e) {}
      music.step++;
    };
    arp();
    music.timer = setInterval(arp, stepMs);
  } catch (e) { music.playing = false; }
}

/* ---------- toasts ---------- */
function toast(title, sub = '', type = 'info') {
  if (!toastRoot) return;
  Array.from(toastRoot.children).forEach(c => {
    const b = parseInt(c.dataset.bottom || '36', 10);
    c.dataset.bottom = String(b + 62); c.style.bottom = (b + 62) + 'px';
  });
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.dataset.bottom = '36'; el.style.bottom = '36px';
  const ic = type === 'evidence' ? 'spark' : type === 'warn' ? 'warn' : 'info';
  el.innerHTML = `<span class="toast-ico">${icon(ic)}</span><div><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
  toastRoot.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 280); }, 4000);
}

/* ---------- modais ---------- */
function closeModal() { if (modalRoot) modalRoot.innerHTML = ''; }
function overlayClickClose(e) {
  if (e.target.closest('[data-close-modal]')) { e.preventDefault(); closeModal(); }
}
function openSheet(opts) {
  const { title = '', subtitle = '', body = '', center = false, className = '', foot = '', onMount = null, headRight = '' } = opts;
  modalRoot.innerHTML = `
    <div class="modal-layer ${center ? 'center' : ''}" data-close-modal>
      <div class="modal-sheet ${className}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
        ${center ? '' : '<div class="sheet-grab"></div>'}
        <div class="sheet-head">
          <div><h3>${title}</h3>${subtitle ? `<p>${subtitle}</p>` : ''}</div>
          ${headRight}
          <button class="icon-btn" data-close-modal aria-label="Fechar">${icon('x')}</button>
        </div>
        <div class="sheet-body">${body}</div>
        ${foot ? `<div class="sheet-foot">${foot}</div>` : ''}
      </div>
    </div>`;
  modalRoot.firstElementChild.addEventListener('click', overlayClickClose);
  if (onMount) onMount(modalRoot);
}

/* ============================================================
   TELAS: bloqueio, início, navegação
   ============================================================ */
let lockPin = ''; let lockBusy = false;
let pinEntry = null;
let camPin = ''; let camLocked = false;
let vaultPin = ''; let vaultLocked = false; let vaultMsgText = 'Digite o código de 4 dígitos.';
let ringNotified = false;

function hexA(hex, a) {
  const h = String(hex || '#4be3d0').replace('#', '');
  const f = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(f, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function statusbarHTML() {
  const low = state.battery <= 10;
  return `<div class="statusbar" aria-hidden="true">
    <span class="sb-time">${fmtTime(state.time)}</span>
    <span class="sb-icons">
      <svg viewBox="0 0 18 12" width="15" height="11"><rect x="0" y="8" width="3" height="4" rx=".8"/><rect x="4.5" y="6" width="3" height="6" rx=".8"/><rect x="9" y="3.5" width="3" height="8.5" rx=".8"/><rect x="13.5" y="1" width="3" height="11" rx=".8" opacity=".4"/></svg>
      <svg viewBox="0 0 16 12" width="14" height="11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M1.5 4.5a9.2 9.2 0 0 1 13 0M4 7.2a5.6 5.6 0 0 1 8 0M6.5 9.7a2.2 2.2 0 0 1 3 0"/><circle cx="8" cy="11" r=".8" fill="currentColor" stroke="none"/></svg>
      <span class="sb-batt"><span class="batt-shell"><i class="batt-fill ${low ? 'low' : ''}" style="width:${Math.max(5, state.battery)}%"></i></span>${state.battery}%</span>
    </span>
  </div>`;
}
const GESTURE = '<button class="gesture-home" data-act="home" aria-label="Voltar ao início"></button>';

function lightsHTML() {
  const bulbs = [
    [16, '#ffcf7a'], [54, '#ff6b7a'], [94, '#55e6d3'], [136, '#ffcf7a'], [178, '#ff6b7a'], [220, '#ffcf7a'], [262, '#55e6d3'], [304, '#ff6b7a'], [344, '#ffcf7a'], [376, '#55e6d3']
  ];
  return `<svg viewBox="0 0 390 34" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 4 Q98 30 195 16 T390 6" fill="none" stroke="rgba(10,30,34,.85)" stroke-width="1.6"/>
    ${bulbs.map(([x, c], i) => {
      const y = 4 + Math.sin((x / 390) * Math.PI * 2 + 0.4) * 8 + 10;
      return `<line x1="${x}" y1="${y - 8}" x2="${x}" y2="${y - 1}" stroke="rgba(10,30,34,.85)" stroke-width="1"/><circle cx="${x}" cy="${y + 2}" r="6" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y + 2}" r="3" fill="${c}" style="animation:blink ${1.6 + (i % 4) * 0.45}s ease-in-out ${i * 0.17}s infinite"/>`;
    }).join('')}
  </svg>`;
}

function dossierWidgetHTML() {
  const n = state.evidence.length; const pct = Math.round(n / EVIDENCE.length * 100);
  let hint = n === 0 ? 'Abra as mensagens de M' : canFinal() ? 'Dossiê pronto para a ligação' : `Faltam ${Math.max(0, 2 - n)} prova(s) para M ligar`;
  if (state.ending) hint = 'Final alcançado · rever no diário';
  return `<button class="dossier-widget" data-act="open-app" data-app="diary" aria-label="Abrir diário e dossiê">
    <div class="dw-top"><small>DOSSIÊ</small><b>${n}/${EVIDENCE.length} provas</b></div>
    <div class="dw-bar"><i style="width:${pct}%"></i></div>
    <div class="dw-hint"><span>${hint}</span><b>${icon('pen', 'width="10" height="10"')} abrir</b></div>
  </button>`;
}

function appBadge(id) {
  if (id === 'messages') return (state.unread.m || 0) + (state.unread.cesar || 0);
  if (id === 'email') return unreadEmailsCount();
  return 0;
}

function renderLock() {
  const lock = $('.lock-screen');
  if (lock) lock.remove();
  lockPin = ''; lockBusy = false;
  const screen = document.createElement('section');
  screen.className = 'screen lock-screen enter';
  screen.innerHTML = `
    <div class="lock-bg"></div><div class="lock-shade"></div><div class="lock-rain"></div><div class="lock-glow"></div>
    <div class="lock-main">
      <div class="lock-date">Quinta-feira, 24 de dezembro</div>
      <div class="lock-clock">23:47</div>
      <div class="lock-weather">${icon('snow', 'width="16" height="16"')} 17° <span>· Chuva forte</span></div>
      <div class="lock-notifs">
        <div class="lock-notif">
          <img src="assets/art/avatar-m.svg" alt="">
          <div><b>Mensagens · M</b><small>“Você tem quarenta minutos.”</small></div><time>23:47</time>
        </div>
        <div class="lock-notif">
          <span class="notif-ico cal">${icon('calendar', 'width="17" height="17"')}</span>
          <div><b>Calendário · Hoje</b><small>23h55 — Última conexão</small></div><time>23:40</time>
        </div>
        <div class="lock-notif">
          <span class="notif-ico rec">${icon('mic', 'width="17" height="17"')}</span>
          <div><b>Gravador · 1 áudio novo</b><small>Backup protegido na Pasta 07</small></div><time>23:07</time>
        </div>
      </div>
    </div>
    <div class="lock-bottom">
      <div class="lock-note">
        ${icon('note', 'width="18" height="18"')}
        <div><b>Bilhete preso à capa</b><p>Se este celular chegou às suas mãos, <strong>1812</strong> abre. Não confie na polícia. — L.</p></div>
      </div>
      <div class="pin-dots" id="lockDots"><i></i><i></i><i></i><i></i></div>
      <div class="pin-msg" id="lockMsg" role="status"></div>
      <div class="keypad" id="lockKeypad">
        <button class="key ghost" tabindex="-1" aria-hidden="true"></button>
        <button class="key" data-lockkey="1" aria-label="1">1</button>
        <button class="key" data-lockkey="2" aria-label="2">2<small>ABC</small></button>
        <button class="key" data-lockkey="3" aria-label="3">3<small>DEF</small></button>
        <button class="key" data-lockkey="4" aria-label="4">4<small>GHI</small></button>
        <button class="key" data-lockkey="5" aria-label="5">5<small>JKL</small></button>
        <button class="key" data-lockkey="6" aria-label="6">6<small>MNO</small></button>
        <button class="key" data-lockkey="7" aria-label="7">7<small>PQRS</small></button>
        <button class="key" data-lockkey="8" aria-label="8">8<small>TUV</small></button>
        <button class="key" data-lockkey="9" aria-label="9">9<small>WXYZ</small></button>
        <button class="key ghost" tabindex="-1" aria-hidden="true"></button>
        <button class="key" data-lockkey="0" aria-label="0">0<small>+</small></button>
        <button class="key" data-lockkey="del" aria-label="Apagar">${icon('backspace')}</button>
      </div>
      <div class="lock-footer">Toque no bilhete. O PIN tem 4 dígitos.</div>
    </div>`;
  screenRoot.appendChild(screen);
  screen.querySelector('#lockKeypad').addEventListener('click', e => {
    const b = e.target.closest('[data-lockkey]'); if (!b) return; lockKey(b.dataset.lockkey);
  });
}

function updateLockDots(err) {
  const dots = $$('#lockDots i'); if (!dots.length) return;
  dots.forEach((d, i) => d.classList.toggle('on', i < lockPin.length));
  const box = $('#lockDots');
  if (err) { box.classList.add('error'); } else box.classList.remove('error');
}
function lockKey(k) {
  if (lockBusy) return;
  const msg = $('#lockMsg'); const box = $('#lockDots');
  if (k === 'del') { lockPin = lockPin.slice(0, -1); sfx('tap'); updateLockDots(false); if (msg) msg.textContent = ''; return; }
  if (lockPin.length >= 4) return;
  lockPin += k; sfx('key'); updateLockDots(false); if (msg) msg.textContent = '';
  if (lockPin.length === 4) {
    if (lockPin === '1812') {
      lockBusy = true; sfx('unlock');
      box.classList.remove('error');
      const scr = $('.lock-screen'); if (scr) scr.classList.add('unlocking');
      setTimeout(() => {
        state.pinUnlocked = true; state.currentApp = null; advanceTime(TIME.start);
        ensureCesarNew(); save();
        render();
        if (!state.flags.introSeen) openIntroModal();
        else toast('Celular desbloqueado', 'Bem-vindo de volta à investigação.');
      }, 430);
    } else {
      lockBusy = true; state.stats.wrongPins = (state.stats.wrongPins || 0) + 1; sfx('error');
      updateLockDots(true);
      if (msg) msg.textContent = 'PIN incorreto. Confira o bilhete preso à capa.';
      const dots = box; dots.classList.add('error');
      setTimeout(() => {
        lockPin = ''; lockBusy = false; updateLockDots(false);
      }, 620);
    }
  }
}

function openIntroModal() {
  openSheet({
    title: 'Você encontrou o celular de Lia',
    subtitle: '23h47 · bateria em 17% · a meia-noite está chegando',
    center: true, className: 'intro-modal',
    body: `<div class="help-body">
      <p><b>Lia Monteiro</b>, repórter do <b>O Farol</b>, desapareceu há seis dias. Às 23h07 ela ligou para uma fonte conhecida apenas como <b>M</b>. O celular dela chegou às suas mãos.</p>
      <h4>${icon('chat')} Primeiro passo</h4>
      <p>Abra <b>Mensagens</b> e leia o que M tem a dizer. Depois siga as pistas entre o calendário, a galeria, os arquivos, a câmera e o gravador.</p>
      <h4>${icon('spark')} Seu objetivo</h4>
      <p>Registre provas no <b>Diário</b>. Quando houver pelo menos duas, M vai ligar. A decisão que você tomar na chamada define um dos <b>7 finais</b>.</p>
      <p class="help-tip">Tudo fica salvo automaticamente neste aparelho. O primeiro PIN, <b>1812</b>, está no bilhete da tela de bloqueio.</p>
    </div>`,
    foot: `<button class="btn btn-primary btn-block" data-act="intro-messages">${icon('chat')} Abrir Mensagens</button>
           <button class="btn btn-ghost btn-block" data-act="intro-close" style="margin-top:7px">Explorar o celular</button>`
  });
}
function closeIntro() {
  state.flags.introSeen = true; save(); closeModal();
}

function renderHome() {
  screenRoot.innerHTML = '';
  const isAurora = state.theme === 'aurora';
  const scr = document.createElement('section');
  scr.className = `screen home-screen enter ${isAurora ? 'theme-aurora' : 'theme-natal'}`;
  const apps = APPS;
  const first16 = apps.slice(0, 16);
  const last = apps[16];
  const showCall = canFinal() && !state.ending && !state.flags.finalSeen;
  const n = state.evidence.length;
  scr.innerHTML = `
    <div class="home-wall"></div><div class="home-vignette"></div>
    <div class="home-lights">${lightsHTML()}</div>
    <div class="home-snow" id="homeSnow" aria-hidden="true"></div>
    ${statusbarHTML()}
    <div class="home-scroll" id="homeScroll">
      <div class="home-head">
        <div>
          <div class="home-date">Quinta-feira · 24 de dezembro</div>
          <div class="home-greeting">Boa noite.</div>
          <div class="home-sub">Celular de Lia Monteiro · Porto Claro</div>
        </div>
        <button class="home-weather" data-act="open-app" data-app="weather" aria-label="Abrir Clima">
          ${weatherCloudSVG()}
          <span><b>17°</b><small>Chuva forte<br>Porto Claro</small></span>
        </button>
      </div>
      ${showCall ? `<div class="call-banner">
        <span class="cb-dot"></span>
        <div><b>M está ligando…</b><small>${n >= 5 ? 'Dossiê consistente. Ele não vai esperar.' : `Você já reuniu ${n} prova${n === 1 ? '' : 's'}. Ele não vai esperar.`}</small></div>
        <button data-act="open-final">Atender</button>
      </div>` : ''}
      <div class="app-grid">
        ${first16.map(a => appTileHTML(a)).join('')}
      </div>
      <div class="home-row5">
        ${appTileHTML(last)}
        ${dossierWidgetHTML()}
      </div>
      <div class="home-foot">${isAurora ? 'Tema aurora · Porto Claro à noite' : 'Tema natalino · Porto Claro sob chuva'} · v2.0</div>
    </div>
    ${GESTURE}`;
  screenRoot.appendChild(scr);
  // flocos
  const snow = scr.querySelector('#homeSnow');
  const count = isAurora ? 12 : 22;
  let flakes = '';
  for (let i = 0; i < count; i++) {
    const left = (Math.random() * 100).toFixed(1);
    const size = (isAurora ? 2 : 2.2) + Math.random() * 3.2;
    const dur = 5.5 + Math.random() * 6.5;
    const delay = -(Math.random() * 12).toFixed(1);
    const drift = (Math.random() * 70 - 35).toFixed(0);
    const op = (0.3 + Math.random() * 0.5).toFixed(2);
    flakes += `<i class="snowflake" style="left:${left}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;opacity:${op};--drift:${drift}px;animation-duration:${dur.toFixed(1)}s;animation-delay:${delay}s"></i>`;
  }
  snow.innerHTML = flakes;
  if (showCall && !ringNotified) {
    ringNotified = true;
    setTimeout(() => { if (state.currentApp === null && !state.flags.finalSeen && !state.ending) sfx('ring'); }, 260);
  }
}
function appTileHTML(a) {
  const badge = appBadge(a.id);
  const isCal = a.id === 'calendar';
  return `<button class="app-tile" data-act="open-app" data-app="${a.id}" aria-label="${esc(a.name)}${badge ? `, ${badge} notificação${badge > 1 ? 'ões' : ''}` : ''}">
    <span class="app-icon ${isCal ? 'calendar-icon' : ''}" style="--c1:${a.c1};--c2:${a.c2}">
      ${isCal ? `<span class="cal-icon"><b>DEZ</b><em>24</em></span>` : icon(a.icon)}
    </span>
    ${badge ? `<span class="app-badge">${badge > 9 ? '9+' : badge}</span>` : ''}
    <span class="app-name">${esc(a.short || a.name)}</span>
  </button>`;
}
function weatherCloudSVG() {
  return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="wc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8eefc"/><stop offset="1" stop-color="#7ea8c4"/></linearGradient></defs><path d="M18 42a10 10 0 0 1-1.5-19.9 14 14 0 0 1 27-3.2A11 11 0 0 1 45 42Z" fill="url(#wc)"/><path d="m23 46-3 8M34 46l-3 8M45 46l-3 8" stroke="#8bdcf4" stroke-width="3.2" stroke-linecap="round"/></svg>`;
}

/* ============================================================
   ESTRUTURA DOS APLICATIVOS
   ============================================================ */
const APP_META = {
  messages: ['Mensagens', 'Conversas do aparelho'],
  gallery: ['Galeria', 'Fotos de Lia · álbum da Ala Sul'],
  recorder: ['Gravador', 'Notas de voz · voz sintetizada'],
  files: ['Arquivos', 'Documentos do celular · Pasta 07'],
  email: ['E-mail', 'Caixa de entrada · O Farol'],
  search: ['Bússola', 'Pesquisa privada · rede simulada'],
  maps: ['Mapas', 'Porto Claro · mapa offline'],
  calendar: ['Calendário', 'Dezembro de 2026 · pistas marcadas'],
  diary: ['Diário', 'Dossiê e anotações da investigação'],
  phone: ['Telefone', 'Sinal instável · 1 barra'],
  camera: ['Câmera 07', 'Sistema legado · Galpão 7'],
  notes: ['Notas', 'Anotações de Lia Monteiro'],
  music: ['Música', 'Porto Claro à Noite · álbum local'],
  calculator: ['Calculadora', 'Cofre oculto · pressione ='],
  clock: ['Relógio', 'Porto Claro · 24 de dezembro'],
  weather: ['Clima', 'Porto Claro · atualizado 23h40'],
  settings: ['Configurações', 'Aparelho de Lia Monteiro']
};
function appScreen(appId, inner, opts = {}) {
  const a = appById(appId);
  const meta = APP_META[appId] || [a.name, ''];
  const backAct = opts.backAct || 'home';
  const backLabel = opts.backLabel || 'Início';
  return `<section class="screen app-screen enter" data-app="${appId}">
    <div class="app-glow" style="--glow:${hexA(a.c1, 0.15)}"></div>
    <div class="app-glow two" style="--glow2:${hexA(a.c2, 0.13)}"></div>
    ${statusbarHTML()}
    <header class="app-header">
      <button class="icon-btn round" data-act="${backAct}" aria-label="${esc(backLabel)}">${icon('left')}</button>
      <div class="app-title-wrap"><h1>${esc(opts.title || meta[0])}</h1><p>${esc(opts.sub || meta[1])}</p></div>
      <div class="app-header-right">${opts.right || ''}</div>
    </header>
    <main class="app-content" id="appContent">${inner}</main>
    ${opts.extra || ''}
    ${GESTURE}
  </section>`;
}

/* ============================================================
   MENSAGENS
   ============================================================ */
function threadBase(contact) {
  return contact === 'm'
    ? { img: 'assets/art/avatar-m.svg', name: 'M', role: 'fonte anônima · online', history: CORE.mHistory, fresh: state.mNew }
    : { img: 'assets/art/avatar-cesar.svg', name: 'César Bittencourt', role: 'editor do O Farol · online', history: CORE.cesarHistory, fresh: state.cesarNew };
}
function renderMessagesApp() {
  if (!state.msgContact) {
    if (!state.flags.cesarAdded) { ensureCesarNew(); save(); }
    const rows = ['m', 'cesar'].map(id => {
      const t = threadBase(id); const all = t.history.concat(t.fresh); const last = all[all.length - 1];
      const unread = state.unread[id] || 0;
      return `<button class="convo-item ${unread ? 'unread' : ''}" data-act="open-thread" data-contact="${id}">
        <img class="avatar" src="${t.img}" alt="">
        <div class="convo-main">
          <div class="convo-top"><b>${esc(id === 'm' ? 'M' : t.name)}</b><time>${esc(last ? last.time : '')}</time></div>
          <p>${esc(last ? last.text : '')}</p>
        </div>
        ${unread ? `<span class="convo-dot" aria-label="${unread} não lida${unread > 1 ? 's' : ''}"></span>` : ''}
      </button>`;
    }).join('');
    const inner = `
      <div class="section-label">CONVERSAS <span>2 contatos</span></div>
      <div class="msg-list">${rows}</div>
      <div class="info-strip">${icon('shield')}<span>As mensagens de <b>M</b> chegam por uma linha criptografada. Ele não atende chamadas comuns — disse que só liga quando for a hora.</span></div>
      <div class="section-label" style="margin-top:16px">SOBRE A LINHA <span>criptografia ativa</span></div>
      <div class="glass-card" style="padding:12px 13px;display:flex;gap:10px;align-items:flex-start">
        <span class="notif-ico" style="background:rgba(75,227,208,.12);color:var(--teal);flex:0 0 34px;width:34px;height:34px;border-radius:11px">${icon('lock')}</span>
        <p class="small">O aparelho é de <b style="color:#fff">Lia Monteiro</b>. As conversas foram restauradas às 23h47. Algumas mensagens só fazem sentido depois que você abrir os outros apps.</p>
      </div>`;
    return appScreen('messages', inner);
  }
  const contact = state.msgContact;
  const t = threadBase(contact);
  const all = t.history.concat(t.fresh);
  let lastDay = ''; let bubbles = '';
  all.forEach(m => {
    if (m.day && m.day !== lastDay) { bubbles += `<div class="day-sep">${esc(m.day)}</div>`; lastDay = m.day; }
    const mine = m.from === 'me';
    bubbles += `<div class="bubble-row ${mine ? 'right' : 'left'}"><div class="bubble">${esc(m.text)}<time>${esc(m.time || '')}</time></div></div>`;
  });
  let quick = '';
  if (contact === 'm') {
    const starters = CORE.mStarters.filter(s => !state.flags.mReplies[s.id]);
    if (starters.length) {
      quick = `<div class="quick-wrap"><div class="quick-label">Pergunte a M</div>${starters.map(s =>
        `<button class="quick-chip" data-act="m-ask" data-id="${s.id}"><span>${esc(s.q)}</span>${icon('right')}</button>`).join('')}</div>`;
    }
  }
  const inner = `
    <div class="chat-top">
      <img class="avatar sm" src="${t.img}" alt="">
      <div style="flex:1;min-width:0"><b>${esc(t.name)}</b><small><span class="online">online</span> · ${esc(t.role)}</small></div>
      <span class="pill teal">${icon('lock')} seguro</span>
    </div>
    <div class="chat" id="chatThread">${bubbles}</div>
    ${quick}
    <div class="composer">
      <input id="msgInput" type="text" maxlength="170" placeholder="${contact === 'm' ? 'Escreva para M…' : 'Escreva para César…'}" autocomplete="off" aria-label="Mensagem">
      <button data-act="msg-send" aria-label="Enviar mensagem">${icon('send')}</button>
    </div>`;
  return appScreen('messages', inner, {
    title: contact === 'm' ? 'M' : 'César Bittencourt',
    sub: contact === 'm' ? 'fonte anônima · mensagens criptografadas' : 'editor do O Farol · mensagens',
    backAct: 'msg-list', backLabel: 'Voltar às conversas'
  });
}
function openThread(contact) {
  state.msgContact = contact; state.unread[contact] = 0;
  if (contact === 'm') {
    state.flags.mChatStarted = true;
    if (!state.flags.mAuto) state.flags.mAuto = {};
    syncM({ silent: true });
  } else ensureCesarNew();
  sfx('tap'); save(); renderApp(); scrollChatBottom();
}
function scrollChatBottom() {
  setTimeout(() => { const c = $('#appContent'); if (c && state.currentApp === 'messages') c.scrollTop = c.scrollHeight; }, 30);
}
function askM(id) {
  const s = CORE.mStarters.find(x => x.id === id); if (!s || state.flags.mReplies[id]) return;
  state.flags.mReplies[id] = true;
  state.mNew.push({ from: 'me', text: s.q, time: fmtTime(state.time), day: 'hoje' });
  state.mNew.push({ from: 'm', text: s.a, time: fmtTime(Math.min(1439, state.time + 1)), day: 'hoje' });
  sfx('tap'); save(); renderApp(); scrollChatBottom();
}
function sendMsg() {
  const input = $('#msgInput'); if (!input) return;
  const text = input.value.trim(); if (!text) return;
  const contact = state.msgContact; const list = contact === 'm' ? state.mNew : state.cesarNew;
  list.push({ from: 'me', text, time: fmtTime(state.time), day: 'hoje' });
  let reply;
  if (contact === 'm') {
    if (state.evidence.includes('camera')) reply = 'Não dá mais para escrever. A guarda muda e eu preciso entrar. Fique perto do celular: eu vou ligar. Atenda.';
    else if (state.evidence.includes('audio')) reply = 'Agora você já sabe quem eu sou. O que importa é a Lia: ela está na sala 3, no Galpão 7. Use o mapa e a câmera 07.';
    else if (state.evidence.includes('album')) reply = 'O álbum confirma o que aconteceu em 08/12. Falta achar a última chamada: a Pasta 07 está nos Arquivos, e a senha é a hora daquela ligação.';
    else if (state.flags.filesUnlocked) reply = 'A Pasta 07 está aberta. Baixe o backup da última chamada e ouça no Gravador. A resposta está na voz.';
    else reply = 'Sem tempo para conversa. Abra o Álbum na Galeria: a senha é o dia em que a Ala Sul virou cinza. O calendário vai lembrar.';
  } else {
    if (canFinal()) reply = 'Se você tem prova de verdade, anexe ao dossiê e escolha o que fazer quando M ligar. Sem isso, não publico.';
    else reply = 'Lia, é você? Se for, me mande prova. Sem laudo ou documento, não consigo publicar nada.';
  }
  list.push({ from: contact === 'm' ? 'm' : 'them', text: reply, time: fmtTime(state.time), day: 'hoje' });
  sfx('tap'); save(); renderApp(); scrollChatBottom();
}

/* ============================================================
   GALERIA
   ============================================================ */
function protectedPhotos() { return CORE.photos.filter(p => p.protected); }
function regularPhotos() { return CORE.photos.filter(p => !p.protected); }
function galleryVisibleList() { return state.flags.albumUnlocked ? protectedPhotos().concat(regularPhotos()) : regularPhotos(); }
function photoGridHTML(list) {
  return `<div class="photo-grid">${list.map(p =>
    `<button class="photo-tile ${p.protected ? 'protected' : ''}" data-act="open-photo" data-id="${p.id}" aria-label="${esc(p.title)}">
      <img src="${p.src}" alt="${esc(p.title)}" loading="lazy">
      ${p.protected ? '<span class="pt-dot"></span>' : ''}
      <span class="pt-label">${esc(p.title)}</span>
    </button>`).join('')}</div>`;
}
function openAlbumPin() {
  openPinModal({
    title: 'Álbum protegido', subtitle: 'Ala Sul · 6 fotos restauradas',
    hint: '<b>Dica:</b> a senha é o <b>dia e o mês</b> do incêndio, em 4 dígitos (DDMM). O calendário de dezembro tem a data marcada.',
    errorMsg: 'Data incorreta. O calendário mostra o dia do incêndio.',
    onSubmit(code) {
      if (code !== '0812') return false;
      closeModal(); state.flags.albumUnlocked = true;
      addEvidence('album'); sfx('unlock'); save(); renderApp();
      return true;
    }
  });
}
function renderGalleryApp() {
  const prot = protectedPhotos(), reg = regularPhotos(), unlocked = state.flags.albumUnlocked;
  const album = `<div class="album-hero ${unlocked ? 'unlocked' : 'locked'}">
    <div class="album-cover">${prot.map(p => `<img src="${p.src}" alt="">`).join('')}</div>
    <div class="album-shade"></div>
    <div class="album-content">
      <span class="album-lock">${icon(unlocked ? 'unlock' : 'lock')}</span>
      <div class="album-info">
        <small>${unlocked ? 'Álbum desbloqueado' : 'Álbum protegido'}</small>
        <b>Ala Sul · 08/12/2018</b>
        <p>${unlocked ? '6 fotos restauradas. Toque para ampliar e ler as legendas.' : '6 fotos trancadas. Laudo, ensaio Orval e o recado deixado no álbum.'}</p>
      </div>
      ${unlocked ? '<span class="pill teal">Aberto</span>' : '<button class="album-action" data-act="album-pin">Desbloquear</button>'}
    </div>
  </div>`;
  const inner = `
    ${album}
    ${unlocked ? `<div class="section-label">ÁLBUM DA ALA SUL <span>${prot.length} fotos</span></div>${photoGridHTML(prot)}` : ''}
    <div class="section-label" style="margin-top:${unlocked ? '15px' : '4px'}">FOTOS RECENTES <span>${reg.length} fotos</span></div>
    ${photoGridHTML(reg)}
    <p class="small" style="margin-top:12px;padding:0 3px">${unlocked ? 'As seis fotos do álbum estão registradas como prova no dossiê.' : 'O álbum guarda as fotos que não podiam ficar no celular de trabalho. A senha está ligada à data do incêndio.'}</p>`;
  let extra = '';
  if (state.galleryOpen) {
    const list = galleryVisibleList(); const idx = list.findIndex(p => p.id === state.galleryOpen);
    if (idx >= 0) {
      const p = list[idx];
      extra = `<div class="photo-lightbox" role="dialog" aria-label="${esc(p.title)}">
        <div class="pl-top"><span>Galeria · ${idx + 1} / ${list.length}</span><button class="icon-btn round" data-act="close-photo" aria-label="Fechar foto">${icon('x')}</button></div>
        <div class="pl-img-wrap">
          ${list.length > 1 ? `<button class="pl-nav prev" data-act="photo-step" data-dir="-1" aria-label="Foto anterior">${icon('left')}</button>` : ''}
          <img src="${p.src}" alt="${esc(p.title)}">
          ${list.length > 1 ? `<button class="pl-nav next" data-act="photo-step" data-dir="1" aria-label="Próxima foto">${icon('right')}</button>` : ''}
        </div>
        <div class="pl-caption">
          <small>${esc(p.date)} · ${p.protected ? 'Álbum da Ala Sul' : 'Arquivo pessoal'}</small>
          <h3>${esc(p.title)}</h3><p>${esc(p.caption)}</p>
        </div>
      </div>`;
    }
  }
  return appScreen('gallery', inner, { extra });
}

/* ============================================================
   MODAL DE SENHA (reutilizável)
   ============================================================ */
function pinModalBody(opts) {
  return `<div class="pin-boxes" id="pinBoxes"><i></i><i></i><i></i><i></i></div>
    <div class="pin-error" id="pinError" role="alert"></div>
    <div class="cam-keypad">
      ${[1,2,3,4,5,6,7,8,9].map(n => `<button class="key" data-act="pin-key" data-key="${n}" aria-label="${n}">${n}</button>`).join('')}
      <button class="key wide" data-act="pin-key" data-key="clear">limpar</button>
      <button class="key" data-act="pin-key" data-key="0" aria-label="0">0</button>
      <button class="key" data-act="pin-key" data-key="del" aria-label="Apagar">${icon('backspace')}</button>
    </div>
    <div class="pin-hint">${opts.hint || ''}</div>`;
}
function openPinModal(opts) {
  pinEntry = { code: '', locked: false, onSubmit: opts.onSubmit, errorMsg: opts.errorMsg || 'Código incorreto. Tente novamente.' };
  openSheet({
    title: opts.title, subtitle: opts.subtitle, center: true, className: 'pin-modal',
    body: pinModalBody(opts)
  });
}
function updatePinBoxes(selector, code, error) {
  const boxes = $(selector); if (!boxes) return;
  $$('i', boxes).forEach((b, i) => { b.textContent = code[i] || ''; b.classList.toggle('on', i < code.length); });
  boxes.classList.toggle('error', !!error);
}
function pinModalKey(k) {
  if (!pinEntry || pinEntry.locked) return;
  const err = $('#pinError'); const boxes = $('#pinBoxes'); if (!boxes) return;
  if (k === 'clear') { pinEntry.code = ''; if (err) err.textContent = ''; updatePinBoxes('#pinBoxes', '', false); return; }
  if (k === 'del') { pinEntry.code = pinEntry.code.slice(0, -1); if (err) err.textContent = ''; updatePinBoxes('#pinBoxes', pinEntry.code, false); sfx('tap'); return; }
  if (pinEntry.code.length >= 4) return;
  pinEntry.code += k; sfx('key'); updatePinBoxes('#pinBoxes', pinEntry.code, false); if (err) err.textContent = '';
  if (pinEntry.code.length === 4) {
    const code = pinEntry.code;
    const ok = pinEntry.onSubmit(code);
    if (ok) { pinEntry = null; return; }
    pinEntry.locked = true; sfx('error');
    if (err) err.textContent = pinEntry.errorMsg;
    updatePinBoxes('#pinBoxes', code, true);
    setTimeout(() => {
      if (!pinEntry) return;
      pinEntry.code = ''; pinEntry.locked = false;
      updatePinBoxes('#pinBoxes', '', false);
    }, 520);
  }
}

/* ============================================================
   GRAVADOR
   ============================================================ */
let recPlay = { timers: [], interval: null, finish: null, startedAt: 0, total: 0, cumulative: [], recId: null };
function recById(id) { return CORE.recordings.find(r => r.id === id); }
function recIsUnlocked(rec) {
  if (!rec) return false;
  if (rec.id === 'rec1') return true;
  if (rec.id === 'rec2') return !!state.flags.filesUnlocked;
  if (rec.id === 'rec3') return !!state.flags.rec3Unlocked;
  if (rec.id === 'rec4') return !!state.flags.rec4Unlocked;
  return false;
}
function recLockReason(id) {
  if (id === 'rec2') return 'Disponível depois de desbloquear a Pasta 07 nos Arquivos.';
  if (id === 'rec3') return 'Baixe o anexo da Pasta 07 em Arquivos e abra no Gravador.';
  if (id === 'rec4') return 'Abra o cofre oculto da Calculadora com o código de 4 dígitos.';
  return 'Gravação bloqueada.';
}
function stopRecPlayback() {
  recPlay.timers.forEach(clearTimeout); recPlay.timers = [];
  if (recPlay.interval) { clearInterval(recPlay.interval); recPlay.interval = null; }
  if (recPlay.finish) { clearTimeout(recPlay.finish); recPlay.finish = null; }
  recPlay.recId = null; recPlay.cumulative = [];
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
}
function speakSegment(seg) {
  if (!state.sound || !('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) return;
  try {
    const u = new SpeechSynthesisUtterance(seg.text);
    u.lang = 'pt-BR'; const v = pickVoice(); if (v) u.voice = v;
    const low = ['Voz', 'Otávio'].includes(seg.speaker);
    u.pitch = low ? 0.62 : seg.speaker === 'Lia' ? 1.04 : 0.86;
    u.rate = low ? 1.02 : 1.13; u.volume = 0.95;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}
function startRecPlayback(rec) {
  stopRecPlayback();
  const total = rec.approx || 30;
  const words = rec.segments.map(s => Math.max(3, s.text.split(/\s+/).length));
  const sum = words.reduce((a, b) => a + b, 0);
  let acc = 0; const cumulative = words.map(w => (acc += total * w / sum));
  recPlay.recId = rec.id; recPlay.total = total; recPlay.cumulative = cumulative;
  recPlay.startedAt = performance.now();
  let from = 0;
  rec.segments.forEach((seg, i) => {
    const at = from * 1000;
    recPlay.timers.push(setTimeout(() => { if (recPlay.recId === rec.id) speakSegment(seg); }, at));
    from = cumulative[i];
  });
  recPlay.interval = setInterval(() => {
    if (recPlay.recId !== rec.id) return;
    updateRecorderUI((performance.now() - recPlay.startedAt) / 1000);
  }, 100);
  recPlay.finish = setTimeout(() => {
    if (recPlay.recId !== rec.id) return;
    stopRecPlayback(); state.recPlaying = false; save();
    if (state.currentApp === 'recorder' && state.recSelected === rec.id) { renderApp(); }
  }, total * 1000 + 120);
  updateRecorderUI(0);
}
function updateRecorderUI(elapsed) {
  if (!recPlay.recId) return;
  const total = recPlay.total; const t = Math.max(0, Math.min(total, elapsed));
  const bars = $$('#recWave i');
  const on = Math.floor((t / total) * bars.length);
  bars.forEach((b, i) => b.classList.toggle('on', i < on));
  const timeEl = $('#recTime'); if (timeEl) timeEl.textContent = `${fmtSecs(t)} / ${fmtSecs(total)}`;
  const segs = $$('.tr-seg'); let active = segs.length - 1;
  for (let i = 0; i < recPlay.cumulative.length; i++) { if (t <= recPlay.cumulative[i]) { active = i; break; } }
  segs.forEach((s, i) => { s.classList.toggle('active', i === active); s.classList.toggle('past', i < active); });
}
function openRec(id) {
  const rec = recById(id); if (!rec) return;
  if (!recIsUnlocked(rec)) {
    sfx('error');
    toast('Gravação bloqueada', recLockReason(id), 'warn');
    return;
  }
  stopRecPlayback(); state.recSelected = id; state.recPlaying = false;
  if (!state.viewed.recordings.includes(id)) state.viewed.recordings.push(id);
  sfx('tap'); save(); renderApp();
}
function toggleRecPlayback() {
  const rec = recById(state.recSelected); if (!rec) return;
  if (state.recPlaying) {
    stopRecPlayback(); state.recPlaying = false; sfx('tap'); save(); renderApp(); return;
  }
  state.recPlaying = true;
  if (rec.id === 'rec3' && !state.evidence.includes('audio')) addEvidence('audio');
  if (rec.id === 'rec4' && !state.evidence.includes('letter')) addEvidence('letter');
  state.stats.speechPlayed = (state.stats.speechPlayed || 0) + 1;
  save(); renderApp();
  startRecPlayback(rec);
}
function recorderWaveHTML() {
  let out = '';
  for (let i = 0; i < 46; i++) {
    const h = 22 + Math.abs(Math.sin(i * 0.72 + 0.8) * 44) + Math.abs(Math.cos(i * 0.31) * 22);
    out += `<i style="height:${Math.min(100, Math.round(h))}%"></i>`;
  }
  return out;
}
function recBadgeText(rec, unlocked) {
  if (!unlocked) return recLockReason(rec.id);
  if (rec.id === 'rec1') return 'Sua voz · nota antes da entrega';
  if (rec.id === 'rec2') return 'Sua voz · a ligação das 22h51';
  if (rec.id === 'rec3') return 'Lia + voz não identificada · prova';
  if (rec.id === 'rec4') return 'Otávio Salles · áudio do cofre';
  return rec.voice;
}
function renderRecorderApp() {
  const rec = state.recSelected ? recById(state.recSelected) : null;
  if (rec) {
    const unlocked = recIsUnlocked(rec);
    if (!unlocked) { state.recSelected = null; return renderRecorderApp(); }
    const playing = state.recPlaying;
    const inner = `
      <button class="msg-crumb" data-act="rec-list">${icon('left')} Todas as gravações</button>
      <div class="rec-detail-top">
        <div style="flex:1;min-width:0"><h2>${esc(rec.title)}</h2><p>${esc(rec.date)} · ${esc(rec.duration)} · ${esc(rec.voice)}</p></div>
      </div>
      <div class="wave-card">
        <div class="waveform ${playing ? 'playing' : ''}" id="recWave" aria-hidden="true">${recorderWaveHTML()}</div>
        <div class="wave-meta"><span id="recTime">0:00 / ${esc(rec.duration)}</span><span>${playing ? 'reproduzindo…' : 'pronto'}</span></div>
        <div class="wave-actions">
          <button class="btn ${playing ? 'btn-amber' : 'btn-primary'}" data-act="rec-toggle" id="recToggle">${icon(playing ? 'pause' : 'play')} ${playing ? 'Pausar' : 'Ouvir gravação'}</button>
        </div>
        <div class="voice-tag">${icon('info')} Voz sintetizada pela voz pt-BR do aparelho · não é gravação original de atores</div>
      </div>
      <div class="transcript">
        <div class="tr-head"><b style="font-size:10px;letter-spacing:.14em;color:var(--amber)">TRANSCRIÇÃO</b><span class="tr-synth">${icon('info')} o destaque acompanha o áudio</span></div>
        ${rec.segments.map(s => `<div class="tr-seg" data-sp="${esc(s.speaker)}"><span class="tr-who">${esc(s.speaker)}</span><p class="tr-text">${esc(s.text)}</p></div>`).join('')}
      </div>
      ${rec.id === 'rec3' ? `<div class="info-strip" style="margin-top:12px">${icon('shield')}<span><b>Prova:</b> a última chamada revela quem é M e onde Lia está. O cofre da calculadora guarda o áudio de Otávio Salles.</span></div>` : ''}
      ${rec.id === 'rec4' ? `<button class="btn btn-ghost btn-block" data-act="vault-open-calc" style="margin-top:12px">${icon('calc')} Voltar à calculadora</button>` : ''}`;
    return appScreen('recorder', inner, { title: rec.short, sub: `${rec.date} · ${rec.duration}`, backAct: 'home', backLabel: 'Início' });
  }
  const list = CORE.recordings.map(r => {
    const unlocked = recIsUnlocked(r);
    return `<button class="rec-item ${unlocked ? 'unlocked' : 'locked'}" data-act="open-rec" data-id="${r.id}">
      <span class="rec-play">${icon(unlocked ? 'play' : 'lock')}</span>
      <span class="rec-main"><b>${esc(r.title)}</b><small>${esc(r.date)} · ${esc(unlocked ? r.voice : 'bloqueada')}</small><span class="rec-badge">${esc(recBadgeText(r, unlocked))}</span></span>
      <span class="rec-dur">${esc(r.duration)}</span>
    </button>`;
  }).join('');
  const inner = `
    <div class="rec-hero">
      <span class="rh-ico">${icon('mic')}</span>
      <div><b>4 gravações no aparelho</b><p>As falas são reproduzidas por voz sintetizada. Toque em uma gravação para ouvir e ler a transcrição.</p></div>
    </div>
    <div class="section-label">GRAVAÇÕES <span>${CORE.recordings.filter(recIsUnlocked).length} de ${CORE.recordings.length} acessíveis</span></div>
    <div class="rec-list">${list}</div>
    <div class="info-strip">${icon('info')}<span>Gravações bloqueadas pedem pistas de outros apps. A <b>Pasta 07</b> (Arquivos) e a <b>Calculadora</b> são o caminho.</span></div>`;
  return appScreen('recorder', inner);
}

/* ============================================================
   ARQUIVOS
   ============================================================ */
function openFilesPin() {
  openPinModal({
    title: 'Pasta 07', subtitle: '4 arquivos · protegida por senha',
    hint: '<b>Dica:</b> a senha é a <b>hora da última chamada</b>, em 4 dígitos (HHMM). As mensagens de M e as gravações citam o horário.',
    errorMsg: 'Senha incorreta. A hora está na última chamada.',
    onSubmit(code) {
      if (code !== '2307') return false;
      closeModal(); state.flags.filesUnlocked = true; state.filesPath = ['home', 'pasta07'];
      advanceTime(TIME.files); syncM(); sfx('unlock'); save();
      toast('Pasta 07 desbloqueada', 'O backup da última chamada está aqui.');
      renderApp();
      return true;
    }
  });
}
function fileKindClass(file) {
  if (file.attachment) return 'audio';
  const k = (file.kind || '').toLowerCase();
  return k === 'pdf' ? 'pdf' : k === 'csv' ? 'csv' : 'txt';
}
function fileKindIcon(file) {
  const c = fileKindClass(file);
  return icon(c === 'pdf' ? 'pdf' : c === 'csv' ? 'csv' : c === 'audio' ? 'headphones' : 'txt');
}
function attachmentHTML(file) {
  if (!file.attachment) return '';
  const r = recById(file.attachment);
  return `<div class="attach-box">
    <span class="file-ico audio">${icon('mic')}</span>
    <span style="flex:1;min-width:0"><b>backup_ultima_chamada.ogg</b><small>${r ? `${r.duration} · áudio recuperado` : 'áudio'}</small></span>
    <button class="btn btn-amber" data-act="open-attachment" data-rec="${file.attachment}">Abrir no Gravador</button>
  </div>`;
}
function paperHTML(file) {
  return `<div class="paper-wrap"><h4>${file.title}</h4>${file.body}${attachmentHTML(file)}</div>`;
}
function openFile(file) {
  if (!file) return;
  if (!state.viewed.files.includes(file.id)) state.viewed.files.push(file.id);
  if (file.id === 'f_folha') addEvidence('payroll');
  sfx('tap'); save();
  openSheet({
    title: 'Documento', subtitle: `${file.name} · ${file.kind} · ${file.size}`, center: true, className: 'paper-modal',
    body: paperHTML(file)
  });
}
function openAttachment(recId) {
  closeModal();
  state.flags.rec3Unlocked = true; state.filesPath = ['home', 'pasta07'];
  state.recSelected = recId; state.recPlaying = false; state.unread.m = state.unread.m || 0;
  save(); navigate('recorder');
  toast('Backup aberto no Gravador', 'Toque em “Ouvir gravação”. A voz é sintetizada.');
}
function fileRowHTML(file) {
  return `<button class="file-row" data-act="open-file" data-id="${file.id}">
    <span class="file-ico ${fileKindClass(file)}">${fileKindIcon(file)}</span>
    <span class="file-main"><b>${esc(file.name)}</b><small>${esc(file.kind)} · ${esc(file.size)}${file.attachment ? ' · áudio anexado' : ''}</small></span>
    <span class="row-chev">${icon('right')}</span>
  </button>`;
}
function renderFilesApp() {
  const path = state.filesPath && state.filesPath.length ? state.filesPath : ['home'];
  const cur = path[path.length - 1];
  let inner = '';
  if (cur === 'home') {
    const folders = [
      { id: 'docs', name: WORLD.files.docs.name, desc: '3 arquivos · pauta, contatos e rascunho', icon: 'txt', locked: false },
      { id: 'downloads', name: WORLD.files.downloads.name, desc: '2 arquivos · laudo e manual da câmera', icon: 'down', locked: false },
      { id: 'pasta07', name: WORLD.files.pasta07.name, desc: state.flags.filesUnlocked ? '4 arquivos · backup e folha de pagamento' : '4 arquivos · protegida por senha', icon: state.flags.filesUnlocked ? 'folder' : 'lock', locked: !state.flags.filesUnlocked }
    ];
    inner = `<div class="storage-card">${icon('folder')}<div class="storage-main"><b>Armazenamento do aparelho</b><div class="storage-bar"><i></i></div></div><small>38,4 GB livres</small></div>
      <div class="section-label">PASTAS <span>3 pastas</span></div>
      <div class="file-list">${folders.map(f => `<button class="folder-row ${f.locked ? 'locked' : ''}" data-act="open-folder" data-id="${f.id}">
        <span class="folder-ico">${icon(f.icon)}</span>
        <span class="folder-main"><b>${esc(f.name)}</b><small>${esc(f.desc)}</small></span>
        <span class="row-chev">${f.locked ? `<span class="pill amber">${icon('lock')} bloqueada</span>` : icon('right')}</span>
      </button>`).join('')}</div>
      <div class="info-strip">${icon('info')}<span>A <b>Pasta 07</b> foi criada às pressas por Lia. O nome aparece nas mensagens de M.</span></div>`;
  } else {
    const folder = WORLD.files[cur];
    if (!folder || (folder.locked && !(cur === 'pasta07' && state.flags.filesUnlocked))) {
      state.filesPath = ['home']; return renderFilesApp();
    }
    inner = `<button class="files-crumb" data-act="files-root">${icon('left')} Arquivos / ${esc(folder.name)}</button>
      <div class="files-path">${folder.files.length} arquivos · toque para abrir</div>
      <div class="file-list">${folder.files.map(fileRowHTML).join('')}</div>
      ${cur === 'pasta07' ? `<div class="info-strip">${icon('shield')}<span><b>Pasta 07:</b> cada arquivo aqui vale como prova ou abre uma nova pista. Leia a folha de pagamento e abra o backup no Gravador.</span></div>` : ''}`;
  }
  return appScreen('files', inner);
}

/* ============================================================
   E-MAIL
   ============================================================ */
function allEmails() { return (state.emailsExtra || []).concat(WORLD.emails); }
function isMailUnread(m) { return !!m.initialUnread && !state.viewed.emails.includes(m.id); }
function unreadEmailsCount() { return allEmails().filter(isMailUnread).length; }
function mailAvaHTML(m) {
  if (m.avatar === 'm') return '<span class="mail-ava m">M</span>';
  if (m.avatar === 'cesar') return '<span class="mail-ava"><img src="assets/art/avatar-cesar.svg" alt=""></span>';
  if (m.avatar === 'aurora') return '<span class="mail-ava aurora"><img src="assets/art/icon-aurora.svg" alt=""></span>';
  if (m.avatar === 'farol') return '<span class="mail-ava farol">F</span>';
  return '<span class="mail-ava">@</span>';
}
function openMail(id) {
  const mail = allEmails().find(m => m.id === id); if (!mail) return;
  state.mailOpen = id;
  if (!state.viewed.emails.includes(id)) state.viewed.emails.push(id);
  if (id === 'mail_order') addEvidence('order');
  sfx('tap'); save(); renderApp();
}
function renderEmailApp() {
  const mails = allEmails();
  if (state.mailOpen) {
    const m = mails.find(x => x.id === state.mailOpen);
    if (m) {
      const inner = `
        <button class="mail-back" data-act="mail-list">${icon('left')} Caixa de entrada</button>
        <div class="mail-read-head">
          <h2>${esc(m.subject)}</h2>
          <div class="mail-read-meta">
            ${mailAvaHTML(m)}
            <div style="flex:1;min-width:0"><b>${esc(m.from)}</b><small>para Lia Monteiro · ${esc(m.addr)}</small></div>
            <time>${esc(m.time)}</time>
          </div>
        </div>
        <div class="mail-body">${m.body}</div>
        ${m.id === 'mail_order' ? `<div class="info-strip" style="margin-top:14px">${icon('shield')}<span><b>Prova registrada:</b> o e-mail de Marcelo Salles liga a ordem direta a Rui Nogueira e à meia-noite.</span></div><button class="btn btn-primary btn-block" data-act="mail-to-diary" style="margin-top:10px">${icon('book')} Ver no dossiê</button>` : ''}
        ${m.id === 'mail_m' ? `<div class="attachment"><span class="file-ico audio">${icon('headphones')}</span><div style="flex:1;min-width:0"><b>backup_ultima_chamada.ogg</b><small>Pasta 07 · protegido por senha</small></div></div><button class="btn btn-ghost btn-block" data-act="open-app" data-app="files" style="margin-top:9px">${icon('folder')} Abrir Arquivos</button>` : ''}`;
      return appScreen('email', inner, { title: 'E-mail', sub: 'Mensagem aberta', backAct: 'home' });
    }
    state.mailOpen = null;
  }
  const filter = state.mailFilter || 'all';
  const list = mails.filter(m => filter === 'all' || isMailUnread(m));
  const rows = list.map(m => `<button class="mail-row ${isMailUnread(m) ? 'unread' : ''}" data-act="open-mail" data-id="${m.id}">
      ${mailAvaHTML(m)}
      <span class="mail-main">
        <span class="mail-from"><b>${esc(m.from)}</b><time>${esc(m.time)}</time></span>
        <span class="mail-subject" style="display:block">${esc(m.subject)}</span>
        <span class="mail-preview">${esc(m.preview)}</span>
      </span>
    </button>`).join('');
  const inner = `
    <div class="mail-top"><span><b style="color:#fff">${unreadEmailsCount()}</b> não lidos · ${mails.length} mensagens</span><span>Lia Monteiro</span></div>
    <div class="mail-filters">
      <button class="${filter === 'all' ? 'on' : ''}" data-act="mail-filter" data-filter="all">Todos</button>
      <button class="${filter === 'unread' ? 'on' : ''}" data-act="mail-filter" data-filter="unread">Não lidos</button>
    </div>
    <div class="mail-list">${rows || `<div class="empty">${icon('mail')}Nenhuma mensagem não lida.</div>`}</div>
    <div class="info-strip">${icon('info')}<span>Algumas mensagens chegavam em tempo real. <b>Novos e-mails</b> podem surgir conforme você encontra provas.</span></div>`;
  return appScreen('email', inner);
}

/* ============================================================
   BÚSSOLA / PESQUISA
   ============================================================ */
const SEARCH_CHIPS = ['Instituto Aurora', 'Incêndio na Ala Sul', 'Projeto Orval', 'Galpão 7', 'Marta Vilela', 'Miguel Vilela', 'Otávio Salles', 'Rui Nogueira'];
function searchMatches(q) {
  const nq = normalize(q); if (!nq) return [];
  return WORLD.searchIndex.filter(item => {
    const inKeys = item.keys.some(k => { const nk = normalize(k); return nk === nq || nk.includes(nq) || nq.includes(nk); });
    return inKeys || normalize(item.title).includes(nq) || normalize(item.snippet).includes(nq) || normalize(item.tag).includes(nq);
  });
}
function markSearchOpen(url) {
  if (!url) return;
  if (url.includes('diariodocais') || url.includes('galpao-7')) state.flags.knowsAddress = true;
  if (url.includes('chefia') || url.includes('pc.portoclaro')) state.flags.knowsNogueira = true;
}
function runSearch(q, openFirst = true) {
  const query = String(q || '').trim();
  if (!query) { toast('Digite um termo para buscar', 'Ou toque em uma das sugestões.', 'info'); return; }
  state.searchQuery = query; state.searchDraft = query;
  const matches = searchMatches(query);
  state.searchOpen = openFirst && matches.length ? matches[0].url : null;
  if (state.searchOpen) markSearchOpen(state.searchOpen);
  state.stats.searches = (state.stats.searches || 0) + 1;
  if (!state.viewed.searches.includes(query)) state.viewed.searches.push(query);
  sfx('tap'); save(); renderApp();
}
function renderSearchApp() {
  const q = state.searchQuery || '';
  const draft = state.searchDraft != null ? state.searchDraft : q;
  const matches = q ? searchMatches(q) : [];
  let content = '';
  if (!q) {
    content = `<div class="search-empty">${icon('compass')}<b style="display:block;color:#dbe9e9;font-size:13px;margin-bottom:3px">O que você quer descobrir?</b>Pesquise nomes, lugares e o caso da Ala Sul. Os resultados vêm de um arquivo público fictício de Porto Claro.</div>`;
  } else if (!matches.length) {
    content = `<div class="search-empty">${icon('search')}<b style="display:block;color:#dbe9e9;font-size:13px;margin-bottom:3px">Nenhum resultado para “${esc(q)}”</b>Tente um nome próprio, “Galpão 7” ou “Projeto Orval”. Toque em uma sugestão acima.</div>`;
  } else {
    content = `<div class="search-status">${matches.length} resultado${matches.length > 1 ? 's' : ''} para “${esc(q)}” · arquivo fictício</div>` +
      matches.map(item => {
        const open = state.searchOpen === item.url;
        return `<button class="result-card" data-act="search-open" data-url="${esc(item.url)}" aria-expanded="${open}" style="display:block;width:100%;text-align:left;color:inherit">
          <div class="result-url"><i>${item.tag.split(' ')[0].slice(0, 1)}</i>${esc(item.url)} · ${esc(item.tag)}</div>
          <h3>${esc(item.title)}</h3>
          <div class="snippet">${esc(item.snippet)}</div>
          ${open ? `<div class="result-body">${item.body}</div>` : `<span class="pill teal" style="margin-top:2px">${icon('down')} toque para ler</span>`}
        </button>`;
      }).join('');
  }
  const inner = `
    <div class="search-hero">
      ${icon('search')}
      <input id="searchInput" type="search" value="${esc(draft)}" placeholder="Pesquise em Porto Claro…" autocomplete="off" enterkeyhint="search" aria-label="Termo de pesquisa">
      <button data-act="do-search">Buscar</button>
    </div>
    <div class="search-chips">${SEARCH_CHIPS.map(c => `<button data-act="search-chip" data-q="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    ${content}
    <p class="small" style="text-align:center;margin-top:8px;padding:0 8px">Bússola · pesquisa privada. Nenhum dado sai deste aparelho.</p>`;
  return appScreen('search', inner, { title: 'Bússola', sub: q ? `Pesquisa: “${q}”` : 'Pesquisa privada · rede simulada' });
}

/* ============================================================
   MAPAS
   ============================================================ */
const POI_ICONS = { farol: 'compass', hotel: 'spark', delegacia: 'shield', hospital: 'plus', galpao: 'lock' };
const POI_ACTIONS = {
  farol: { label: 'Abrir Mensagens', type: 'app', app: 'messages' },
  mirante: { label: 'Ver convite no e-mail', type: 'email', mail: 'mail_aurora' },
  delegacia: { label: 'Abrir Telefone', type: 'app', app: 'phone' },
  hospital: { label: 'Pesquisar o incêndio', type: 'search', q: 'Incêndio na Ala Sul' },
  galpao: { label: 'Abrir Câmera 07', type: 'app', app: 'camera' }
};
function poiGo(id) {
  const a = POI_ACTIONS[id]; if (!a) return;
  if (a.type === 'app') launchApp(a.app);
  else if (a.type === 'email') { state.mailOpen = a.mail; navigate('email'); }
  else if (a.type === 'search') { runSearch(a.q, true); }
}
function renderMapsApp() {
  const sel = WORLD.pois.find(p => p.id === state.mapSelected) || null;
  const routeOn = sel && sel.id === 'galpao';
  const markers = WORLD.pois.map(p => `<button class="map-marker ${p.kind} ${sel && sel.id === p.id ? 'selected' : ''}" style="left:${p.x}%;top:${p.y}%" data-act="select-poi" data-id="${p.id}" aria-label="${esc(p.name)}">
      <span class="mm-pin">${icon(POI_ICONS[p.kind] || 'pin')}</span><span>${esc(p.name)}</span>
    </button>`).join('');
  const viewport = `<div class="map-viewport ${routeOn ? 'route-on' : ''}">
      <img src="assets/art/map.svg" alt="Mapa fictício de Porto Claro">
      <svg class="map-route" viewBox="0 0 780 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="mapRouteGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#50e8d5"/><stop offset="1" stop-color="#ffd27a"/></linearGradient>
          <filter id="mapRouteGlow"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <path d="M480 688 Q528 676 574 688 Q610 694 632 708 L660 712" fill="none" stroke="url(#mapRouteGrad)" stroke-width="8" stroke-linecap="round" stroke-dasharray="16 12" filter="url(#mapRouteGlow)"/>
      </svg>
      ${markers}
      <div class="map-marker origin" style="left:62%;top:76%" aria-hidden="true"><span class="mm-pin"></span><span>Você</span></div>
    </div>`;
  const list = WORLD.pois.map(p => `<button class="poi-row" data-act="select-poi" data-id="${p.id}">
      <span class="poi-ico">${icon(POI_ICONS[p.kind] || 'pin')}</span>
      <span style="flex:1;min-width:0"><b>${esc(p.name)}</b><small>${esc(p.address)}</small></span>
      <span class="pill ${p.id === 'galpao' ? 'amber' : 'teal'}">${esc(p.tag)}</span>
    </button>`).join('');
  let card = '';
  if (sel) {
    const act = POI_ACTIONS[sel.id];
    card = `<div class="poi-card">
      <div class="pc-top"><div><h3>${esc(sel.name)}</h3><div class="pc-addr">${esc(sel.address)}</div></div><span class="pill teal">${esc(sel.tag)}</span></div>
      <p>${esc(sel.desc)}</p>
      <div class="pc-actions">${act ? `<button class="btn btn-primary" data-act="poi-go" data-id="${sel.id}">${icon(sel.id === 'galpao' ? 'cam' : sel.id === 'hospital' ? 'search' : sel.id === 'mirante' ? 'mail' : sel.id === 'delegacia' ? 'phone' : 'chat')} ${esc(act.label)}</button>` : ''}</div>
    </div>`;
  }
  const inner = `
    ${viewport}
    ${card || `<div class="info-strip" style="margin-top:0;margin-bottom:10px">${icon('pin')}<span>Toque em um marcador ou em um ponto de interesse para ver detalhes. O <b>Galpão 7</b> fica no Cais, nº 718.</span></div>`}
    <div class="section-label">PONTOS DE INTERESSE <span>${WORLD.pois.length} locais</span></div>
    <div class="poi-list">${list}</div>
    <p class="small" style="margin-top:10px;padding:0 3px">Mapa offline fictício · Porto Claro. A rota até o Galpão 7 aparece quando o local é selecionado.</p>`;
  return appScreen('maps', inner);
}

/* ============================================================
   CALENDÁRIO
   ============================================================ */
const CAL_HINTS = {
  8: 'Pista de Lia: “Oito de dezembro. O dia em que tudo virou cinza. A senha do álbum é essa data: dia e mês.”',
  18: 'Pista de Lia: “Ligar para M às 23h07. A Pasta 07 guarda o backup; a senha é a hora da última chamada.”',
  24: 'Pista de Lia: “Se M ligar, atenda. O dossiê decide o que acontece antes da meia-noite.”'
};
const CAL_KIND = { memorial: 'Memorial', natal: 'Natal', task: 'Compromisso', critical: 'Crítico' };
function selectCalendarDay(d) {
  state.calendarDay = d; sfx('tap'); save(); renderApp();
}
function renderCalendarApp() {
  const cal = CORE.calendar; const sel = state.calendarDay || 24;
  const firstDow = new Date(cal.year, cal.month, 1).getDay(); // 0 = domingo
  let cells = '';
  for (let i = 0; i < firstDow; i++) cells += '<div class="cal-day empty" aria-hidden="true"></div>';
  for (let d = 1; d <= 31; d++) {
    const ev = cal.events[d];
    const cls = ['cal-day']; if (ev) cls.push('has-event', ev.kind); if (d === cal.today) cls.push('today'); if (d === sel) cls.push('selected');
    cells += `<button class="${cls.join(' ')}" data-act="select-day" data-day="${d}" aria-label="${d} de dezembro${ev ? ' — ' + esc(ev.title) : ''}" aria-pressed="${d === sel}"><span>${d}</span>${ev ? '<i class="dot"></i>' : ''}</button>`;
  }
  while ((firstDow + 31 + 0) % 7 !== 0 && (firstDow + 31 + 0) < 35) { cells += '<div class="cal-day empty" aria-hidden="true"></div>'; break; }
  // completa a última linha até 7 colunas
  const used = firstDow + 31; const rest = (7 - (used % 7)) % 7;
  for (let i = 0; i < rest; i++) cells += '<div class="cal-day empty" aria-hidden="true"></div>';
  const ev = cal.events[sel]; const hint = CAL_HINTS[sel];
  let evCard = '';
  if (ev) {
    const dateLabel = `${sel} de dezembro de ${cal.year}`;
    evCard = `<div class="cal-event ${ev.kind}">
      <div class="ce-date">${ev.kind === 'memorial' ? 'Memorial' : ev.kind === 'natal' ? 'Natal' : ev.kind === 'critical' ? 'Prazo crítico' : 'Compromisso'} · ${dateLabel}</div>
      <h3>${esc(ev.title)}</h3>
      <p>${esc(ev.text)}</p>
      ${hint ? `<div class="info-strip" style="margin-top:10px">${icon('key')}<span>${esc(hint)}</span></div>` : ''}
    </div>`;
  } else {
    evCard = `<div class="glass-card" style="padding:14px;text-align:center"><p class="small" style="margin-bottom:3px"><b style="color:#fff">${sel} de dezembro</b></p><p class="small">Nenhum compromisso anotado. Os dias com ponto colorido guardam pistas de Lia.</p></div>`;
  }
  const inner = `
    <div class="cal-head"><h2>${cal.monthName} <span>${cal.year}</span></h2><span class="cal-today">Hoje · 24</span></div>
    <div class="cal-card">
      <div class="cal-week"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div>
      <div class="cal-grid">${cells}</div>
    </div>
    <div class="section-label">DIA SELECIONADO <span>${sel} de dezembro</span></div>
    ${evCard}
    <div class="cal-legend">
      <span><i></i> Prazo / tarefa</span><span><i></i> Crítico / memorial</span><span><i></i> Natal</span>
    </div>
    <div class="info-strip">${icon('info')}<span>Pistas importantes estão em <b>8</b>, <b>18</b> e <b>24</b> de dezembro. Toque nos dias para ler as anotações.</span></div>`;
  return appScreen('calendar', inner);
}

/* ============================================================
   DIÁRIO / DOSSIÊ
   ============================================================ */
function hintList() {
  return [
    { done: state.flags.albumUnlocked, target: 'album', text: 'Abra o Álbum protegido na Galeria. A pista está no dia 8 do calendário.' },
    { done: state.flags.filesUnlocked, target: 'files', text: 'Desbloqueie a Pasta 07 nos Arquivos. A pista está nas gravações e no calendário.' },
    { done: state.evidence.includes('payroll'), target: 'payroll', text: 'Leia a folha de pagamento dentro da Pasta 07.' },
    { done: state.evidence.includes('audio'), target: 'audio', text: 'Baixe o backup da Pasta 07 e ouça a última chamada no Gravador.' },
    { done: state.evidence.includes('camera'), target: 'camera', text: 'Acesse a Câmera 07. O código é o número do imóvel do Galpão 7, no mapa.' },
    { done: state.evidence.includes('letter'), target: 'vault', text: 'Abra o cofre oculto da Calculadora com o código de 4 dígitos.' },
    { done: state.evidence.includes('order'), target: 'order', text: 'Depois da Câmera 07, leia o novo e-mail de Marcelo Salles.' },
    { done: state.flags.finalSeen, target: 'final', text: 'Com pelo menos 2 provas, atenda a ligação de M e decida o destino do dossiê.' }
  ];
}
function hintGo(target) {
  if (target === 'album') launchApp('gallery');
  else if (target === 'files') launchApp('files');
  else if (target === 'payroll') { state.filesPath = ['home', 'pasta07']; navigate('files'); }
  else if (target === 'audio') { state.recSelected = 'rec3'; state.recPlaying = false; navigate('recorder'); }
  else if (target === 'camera') launchApp('camera');
  else if (target === 'vault') { state.calcVault = false; navigate('calculator'); }
  else if (target === 'order') { state.mailOpen = 'mail_order'; navigate('email'); }
  else if (target === 'final') { if (state.ending) { showEnding(state.ending); } else if (canFinal()) startFinalCall(); else openHintToast(); }
}
function openHintToast() {
  toast('M ainda não vai ligar', 'Reúna pelo menos 2 provas no dossiê para M fazer a chamada.', 'info');
}
function openEvidenceSource(id) {
  if (id === 'album') launchApp('gallery');
  else if (id === 'audio') { state.recSelected = 'rec3'; state.recPlaying = false; state.flags.rec3Unlocked = true; navigate('recorder'); }
  else if (id === 'payroll') { state.filesPath = ['home', 'pasta07']; navigate('files'); }
  else if (id === 'camera') launchApp('camera');
  else if (id === 'letter') { state.calcVault = true; vaultMsgText = 'Digite o código de 4 dígitos.'; navigate('calculator'); }
  else if (id === 'order') { state.mailOpen = 'mail_order'; navigate('email'); }
}
function renderDiaryApp() {
  const n = state.evidence.length;
  const evRows = EVIDENCE.map(ev => {
    const got = state.evidence.includes(ev.id);
    if (got) {
      return `<button class="ev-row" data-act="ev-open" data-id="${ev.id}">
        <span class="ev-ico">${icon(ev.icon)}</span>
        <span class="ev-main"><b>${esc(ev.name)}</b><small>${esc(ev.short)}</small></span>
        <span class="ev-tag">prova</span>
      </button>`;
    }
    return `<div class="ev-row missing">
      <span class="ev-ico">${icon('lock')}</span>
      <span class="ev-main"><b>${esc(ev.name)}</b><small>Ainda não localizada — siga as pistas abaixo.</small></span>
    </div>`;
  }).join('');
  const hints = hintList();
  const hintsLeft = hints.filter(h => !h.done).length;
  const hintsHTML = hints.map(h => `<button class="hint-row ${h.done ? 'done' : ''}" data-act="hint-go" data-target="${h.target}">
      <span class="hint-check">${icon(h.done ? 'check' : 'key')}</span>
      <p>${esc(h.text)}</p>
      <span class="row-chev">${icon('right')}</span>
    </button>`).join('');
  let finalCard = '';
  if (state.ending) {
    const e = endingById(state.ending);
    finalCard = `<div class="final-card ready">
      <small>Final alcançado · ${e.number} de 7</small>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.kicker)} Você pode rever o desfecho ou recomeçar a investigação com o botão abaixo.</p>
      <button class="btn btn-amber btn-block" data-act="show-ending">${icon('book')} Rever desfecho</button>
      <button class="btn btn-ghost btn-block" data-act="ask-reset" style="margin-top:7px">${icon('refresh')} Recomeçar investigação</button>
    </div>`;
  } else if (canFinal()) {
    finalCard = `<div class="final-card ready">
      <small>M está ligando</small>
      <h3>Atenda antes da meia-noite.</h3>
      <p>Você reuniu <b>${n} de ${EVIDENCE.length}</b> provas. O que você fizer na chamada define o desfecho — e cada escolha é definitiva.</p>
      <button class="btn btn-danger btn-block" data-act="open-final">${icon('phoneIn')} Atender ligação de M</button>
    </div>`;
  } else {
    finalCard = `<div class="final-card locked">
      <small>Conexão bloqueada</small>
      <h3>Faltam ${Math.max(0, 2 - n)} prova${2 - n === 1 ? '' : 's'} para M ligar.</h3>
      <p>M só faz a chamada quando você tiver pelo menos <b>2 provas</b> registradas. Use as pistas pendentes para avançar.</p>
      <button class="btn btn-ghost btn-block" data-act="open-final" disabled>${icon('phoneOff')} Aguardando sinal…</button>
    </div>`;
  }
  const inner = `
    <div class="diary-hero">
      <div class="dh-top">
        <div><small>Dossiê da Ala Sul</small><h2>O caso Lia Monteiro</h2><p>Provas, pistas e anotações para a última conexão.</p></div>
        <div class="dh-count"><b>${n}<span>/${EVIDENCE.length}</span></b><small>provas</small></div>
      </div>
      <div class="dh-progress">${EVIDENCE.map((_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</div>
      <div class="dh-ident"><img src="assets/art/avatar-lia.svg" alt=""><span>Investigação de <b>Lia Monteiro</b> · aparelho conectado às 23h47</span></div>
    </div>
    <div class="section-label">PROVAS <span>${n} de ${EVIDENCE.length} registradas</span></div>
    <div class="ev-list">${evRows}</div>
    <div class="section-label" style="margin-top:16px">PISTAS PENDENTES <span>${hintsLeft} restante${hintsLeft === 1 ? '' : 's'}</span></div>
    <div class="hint-list">${hintsHTML}</div>
    <div class="section-label" style="margin-top:16px">ANOTAÇÕES <span>salvamento automático</span></div>
    <div class="diary-note">
      <textarea id="diaryText" maxlength="1800" placeholder="Escreva o que descobriu, suspeitas, códigos…" aria-label="Anotações da investigação">${esc(state.diary.text || '')}</textarea>
      <div class="save-hint"><i></i> Suas anotações são salvas automaticamente neste aparelho.</div>
    </div>
    ${finalCard}`;
  return appScreen('diary', inner);
}

/* ============================================================
   TELEFONE
   ============================================================ */
const PHONE_RECENTS = [
  { kind: 'm', name: 'M', sub: 'Chamada recebida · 0:04', time: '18 dez\n22:51', cls: '', icon: 'phoneIn' },
  { kind: 'oculto', name: 'Número oculto', sub: 'Chamada recebida · 1:18 · gravada', time: '18 dez\n23:07', cls: 'highlight', icon: 'phoneIn' },
  { kind: 'nogueira', name: 'Delegacia · Rui Nogueira', sub: 'Chamada perdida · 2 chamadas', time: '18 dez\n22:32', cls: '', icon: 'phoneMissed' },
  { kind: 'cesar', name: 'César Bittencourt', sub: 'Chamada efetuada · 0:03', time: '18 dez\n19:14', cls: '', icon: 'phoneOut' }
];
const PHONE_CONTACTS = [
  { kind: 'm', name: 'M', sub: 'Fonte anônima · só mensagens', ava: 'M', cls: '' },
  { kind: 'cesar', name: 'César Bittencourt', sub: 'Editor · O Farol', ava: 'CB', cls: 'cesar' },
  { kind: 'nogueira', name: 'Delegacia · Rui Nogueira', sub: 'Chefe da Polícia Civil', ava: 'RN', cls: 'pol' },
  { kind: 'aurora', name: 'Instituto Aurora', sub: 'Recepção · sede administrativa', ava: 'IA', cls: '' }
];
const DIAL_KEYS = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];

function callContact(kind) {
  sfx('tap');
  if (kind === 'm') {
    openSheet({
      title: 'Chamando M', subtitle: 'Número oculto · criptografia ativa', center: true,
      body: `<div class="voicemail-box">
        <img class="vm-ava" src="assets/art/avatar-m.svg" alt="">
        <h3>M</h3><small>chamada não completada · caixa de voz</small>
        <p class="quote">“Não posso atender agora. Se algo der errado, a Pasta 07 está nos Arquivos. Quando for a hora, <b>eu ligo</b>. — M”</p>
        <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
      </div>`
    });
  } else if (kind === 'cesar') {
    openSheet({
      title: 'Chamando César', subtitle: 'Editor do O Farol', center: true,
      body: `<div class="voicemail-box">
        <img class="vm-ava" src="assets/art/avatar-cesar.svg" alt="">
        <h3>César Bittencourt</h3><small>atendeu depois de dois toques</small>
        <p class="quote">“Lia? Se for você, me mande prova. Sem laudo ou documento, não publico. E não ligue para a polícia — o Nogueira vive perguntando por você.”</p>
        <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
      </div>`
    });
  } else if (kind === 'nogueira') {
    openSheet({
      title: 'Ligando para a delegacia', subtitle: 'Rui Nogueira · Chefia da Polícia Civil', center: true,
      body: `<div class="voicemail-box">
        <img class="vm-ava" src="assets/art/avatar-miguel.svg" alt="" style="display:none">
        <span class="contact-ava pol" style="width:64px;height:64px;border-radius:50%;margin:0 auto 9px;font-size:20px;display:grid">RN</span>
        <h3>Rui Nogueira</h3><small>“Delegacia de Porto Claro, boa noite.”</small>
        <p class="quote">“Se você tem o celular da jornalista, fique onde está. Nós vamos buscar.”</p>
        <div class="info-strip" style="text-align:left;margin-bottom:12px">${icon('warn')}<span><b>Cuidado.</b> Entregar o celular à polícia é entregar ao Marcelo. — M</span></div>
        <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
      </div>`
    });
  } else {
    openSheet({
      title: 'Chamando o Instituto Aurora', subtitle: 'Recepção · sede administrativa', center: true,
      body: `<div class="voicemail-box">
        <span class="contact-ava" style="width:64px;height:64px;border-radius:50%;margin:0 auto 9px;font-size:20px;display:grid">IA</span>
        <h3>Instituto Aurora</h3><small>secretária eletrônica</small>
        <p class="quote">“Nosso expediente reinicia depois do Natal. Para doações, procure a árvore no saguão do Hotel Mirante.”</p>
        <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
      </div>`
    });
  }
}
function phoneRecent(kind) {
  if (kind === 'm') {
    state.msgContact = 'm'; state.unread.m = 0; state.flags.mChatStarted = true;
    if (!state.flags.mAuto) state.flags.mAuto = {};
    syncM({ silent: true }); save(); navigate('messages'); scrollChatBottom();
  } else if (kind === 'oculto') {
    sfx('error');
    toast('A chamada das 23h07 foi gravada', 'O áudio está protegido na Pasta 07. Baixe o backup nos Arquivos.', 'info');
  } else if (kind === 'nogueira') callContact('nogueira');
  else if (kind === 'cesar') {
    state.msgContact = 'cesar'; state.unread.cesar = 0; ensureCesarNew(); save(); navigate('messages'); scrollChatBottom();
  }
}
function phoneDialKey(k) {
  if (!state.dialed) state.dialed = '';
  if (state.dialed.length >= 14) return;
  state.dialed += k; sfx('key'); save(false); renderApp();
}
function phoneDialDel() {
  state.dialed = (state.dialed || '').slice(0, -1); sfx('tap'); save(false); renderApp();
}
function phoneCall() {
  const num = (state.dialed || '').trim();
  if (!num) { sfx('error'); toast('Digite um número', 'O teclado disca apenas números fictícios.', 'warn'); return; }
  sfx('tap');
  const digits = num.replace(/\D/g, '');
  if (digits === '190' || digits === '197' || digits === '181') {
    openSheet({
      title: 'Ligação para a polícia', subtitle: '190 · Central de emergência', center: true,
      body: `<div class="voicemail-box">
        <span class="contact-ava pol" style="width:64px;height:64px;border-radius:50%;margin:0 auto 9px;font-size:20px;display:grid">190</span>
        <h3>Central de Porto Claro</h3><small>transferindo para a Chefia…</small>
        <p class="quote">“Delegacia de Porto Claro. O delegado Rui Nogueira atende pessoalmente casos de pessoas desaparecidas.”</p>
        <div class="info-strip" style="text-align:left;margin-bottom:12px">${icon('warn')}<span><b>Não entregue o celular.</b> Sem prova publicada, a polícia devolve o aparelho ao Instituto. — M</span></div>
        <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
      </div>`
    });
    return;
  }
  openSheet({
    title: 'Chamada não completada', subtitle: num, center: true,
    body: `<div class="voicemail-box">
      <span class="contact-ava" style="width:64px;height:64px;border-radius:50%;margin:0 auto 9px;font-size:20px;display:grid">${icon('phoneOff')}</span>
      <h3>Sem sinal</h3><small>número inexistente ou monitorado</small>
      <p class="quote">A linha de Lia está sendo monitorada. M disse que só liga quando for a hora. Use o telefone apenas para consultar contatos e chamadas recentes.</p>
      <button class="btn btn-primary btn-block" data-close-modal>Desligar</button>
    </div>`
  });
}
function renderPhoneApp() {
  const view = state.phoneView || 'recents';
  const tabs = `<div class="seg-tabs">
    <button class="${view === 'recents' ? 'on' : ''}" data-act="phone-tab" data-tab="recents">Recentes</button>
    <button class="${view === 'contacts' ? 'on' : ''}" data-act="phone-tab" data-tab="contacts">Contatos</button>
    <button class="${view === 'dial' ? 'on' : ''}" data-act="phone-tab" data-tab="dial">Teclado</button>
  </div>`;
  let body = '';
  if (view === 'contacts') {
    body = `<div class="contact-list">${PHONE_CONTACTS.map(c => `<div class="contact-row">
        <span class="contact-ava ${c.cls}">${esc(c.ava)}</span>
        <span class="contact-main"><b>${esc(c.name)}</b><small>${esc(c.sub)}</small></span>
        <button class="call-btn" data-act="call-contact" data-kind="${c.kind}" aria-label="Ligar para ${esc(c.name)}">${icon('phone')}</button>
      </div>`).join('')}</div>
      <div class="info-strip">${icon('warn')}<span><b>Não ligue para a delegacia.</b> Rui Nogueira está na folha do Instituto. Qualquer chamada pode ser rastreada.</span></div>`;
  } else if (view === 'dial') {
    const disp = state.dialed || '';
    body = `<div class="dial-display" id="dialDisplay">${disp ? esc(disp) : '<small>Digite um número</small>'}</div>
      <div class="dialpad">${DIAL_KEYS.map(([d, s]) => `<button class="dialkey" data-act="dial-key" data-key="${d}" aria-label="${d}"><span>${d}</span><small>${s}</small></button>`).join('')}</div>
      <div class="dial-actions">
        <button class="del-key" data-act="dial-del" aria-label="Apagar dígito">${icon('backspace')}</button>
        <button class="call-go" data-act="dial-call" aria-label="Ligar">${icon('phone')}</button>
        <span></span>
      </div>
      <div class="info-strip">${icon('info')}<span>O teclado faz chamadas de teste para números fictícios. A única chamada que importa é a de <b>M</b>.</span></div>`;
  } else {
    const rows = PHONE_RECENTS.map(c => `<button class="call-row ${c.cls}" data-act="phone-recent" data-kind="${c.kind}">
        <span class="call-ico ${c.kind === 'nogueira' ? 'missed' : c.kind === 'cesar' ? 'out' : ''}">${icon(c.icon)}</span>
        <span class="call-main"><b>${esc(c.name)}</b><small>${esc(c.sub)}</small></span>
        <time>${esc(c.time).replace('\n', '<br>')}</time>
      </button>`).join('');
    body = `<div class="contact-list">${rows}</div>
      <div class="info-strip">${icon('shield')}<span>A linha de Lia está monitorada. M disse que só liga quando for a hora. <b>Atenda</b> quando ele chamar.</span></div>`;
  }
  const inner = `${tabs}${body}`;
  return appScreen('phone', inner);
}

/* == APPEND == */
})();
