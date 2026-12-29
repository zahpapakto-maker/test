import {
  STATE_LORE,
  BUNKER_FLOORS,
  CHARTER_CHAPTERS,
  REACTOR_CONFIG,
  DISPATCH_METRICS,
  DISPATCH_CASES,
  NOTEBOOK_ENTRIES,
  RADIO_SIGNALS,
  POPULATION_DATA,
  BUNKER_SYSTEMS,
  MINISTRIES,
  FACTIONS,
  CLASSIFIED_FILES,
  HACK_WORD_POOL,
  SECRET_RADIO_SIGNAL,
  VALENTINE_NOTE,
  OVERLOAD_EFFECTS
} from "./data.js";
import { CrtShaderOverlay } from "./shaders.js";
import { DeskScene3D, BunkerMap3D } from "./scene3d.js";
import { ShelterSimulator } from "./shelter.js";

const ALL_RADIO_SIGNALS = [...RADIO_SIGNALS, SECRET_RADIO_SIGNAL];
const HAZARD_CLASSES = Object.values(OVERLOAD_EFFECTS).map((e) => e.fxClass);

const BASE_THEMES = [
  { id: "green", label: "ЛЮМИНОФОР: ЗЕЛЁНЫЙ" },
  { id: "amber", label: "ЛЮМИНОФОР: ЯНТАРЬ" },
  { id: "white", label: "ЛЮМИНОФОР: АРХИВ" }
];
const VALENTINE_THEME = { id: "valentine", label: "ЛЮМИНОФОР: D4C" };

const state = {
  agentName: "",
  isValentine: false,
  activeView: null,
  activeTab: "lore",
  activeFaction: 0,
  activeFloorFilter: "ALL",
  activeRoomId: BUNKER_FLOORS[1].rooms[0].id,
  activeCharterIndex: 0,
  activeNoteId: NOTEBOOK_ENTRIES[0].id,
  themeIndex: 0,
  soundEnabled: true,
  ambientEnabled: true,
  musicEnabled: false,
  lampOn: true,
  isStamped: false,
  bootedOnce: false,
  exploded: false,
  classifiedUnlocked: sessionStorage.getItem("ful_classified_ok") === "1",
  foundSignals: new Set(JSON.parse(sessionStorage.getItem("ful_signals") || "[]")),
  radioFreq: 95.0,
  radioMod: 50,
  radioAnimId: null,
  radioPhase: 0,
  reactorScenarioIdx: 0,
  reactorValues: {},
  reactorCompleted: new Set(JSON.parse(sessionStorage.getItem("ful_reactor_done") || "[]")),
  dispatchIdx: 0,
  dispatchMetrics: {},
  dispatchLastDelta: null,
  dispatchDecided: null,
  dispatchHistory: [],
  hack: {
    rows: [],
    words: [],
    target: "",
    attempts: 4,
    locked: false,
    usedWords: new Set(),
    usedBrackets: new Set(),
    logs: []
  }
};

const $ = (id) => document.getElementById(id);

function isValentineName(name) {
  return /андрей\s+валентайн|andrey\s+valentine/i.test(name.trim());
}

function getAvailableThemes() {
  return state.isValentine ? [...BASE_THEMES, VALENTINE_THEME] : BASE_THEMES;
}

function getCurrentTheme() {
  const list = getAvailableThemes();
  return list[state.themeIndex % list.length];
}

function resetDispatchState() {
  state.dispatchIdx = 0;
  state.dispatchMetrics = {};
  DISPATCH_METRICS.forEach((m) => { state.dispatchMetrics[m.id] = m.initial; });
  state.dispatchLastDelta = null;
  state.dispatchDecided = null;
  state.dispatchHistory = [];
}

function initReactorValues(scenarioIdx) {
  const scen = REACTOR_CONFIG.scenarios[scenarioIdx];
  state.reactorScenarioIdx = scenarioIdx;
  state.reactorValues = {};
  REACTOR_CONFIG.circuits.forEach((c) => { state.reactorValues[c.id] = c.initial; });
  if (scen.maxPower < 100) {
    state.reactorValues.quarters = Math.max(8, state.reactorValues.quarters - 4);
    state.reactorValues.archive = Math.max(6, state.reactorValues.archive - 4);
  }
}

resetDispatchState();
initReactorValues(0);

class BunkerAudio {
  constructor() {
    this.ctx = null;
    this.ambientNodes = null;
    this.radioStatic = null;
    this.musicTimer = null;
    this.musicStep = 0;
    this.bgmEl = $("custom-bgm");
  }

  ensure() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  }

  startAmbient() {
    if (!state.soundEnabled || !state.ambientEnabled || this.ambientNodes) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const humOsc = ctx.createOscillator();
    humOsc.type = "sine";
    humOsc.frequency.value = 54;
    const humGain = ctx.createGain();
    humGain.gain.value = 0.022;

    const bufSize = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) ch[i] = Math.random() * 2 - 1;

    const ventSrc = ctx.createBufferSource();
    ventSrc.buffer = noiseBuf;
    ventSrc.loop = true;

    const ventFilter = ctx.createBiquadFilter();
    ventFilter.type = "lowpass";
    ventFilter.frequency.value = 210;

    const ventGain = ctx.createGain();
    ventGain.gain.value = 0.026;

    humOsc.connect(humGain).connect(ctx.destination);
    ventSrc.connect(ventFilter).connect(ventGain).connect(ctx.destination);
    humOsc.start();
    ventSrc.start();
    this.ambientNodes = { humOsc, ventSrc };
  }

  stopAmbient() {
    if (!this.ambientNodes) return;
    try {
      this.ambientNodes.humOsc.stop();
      this.ambientNodes.ventSrc.stop();
    } catch (_) {}
    this.ambientNodes = null;
  }

  async startMusic() {
    if (!state.soundEnabled || !state.musicEnabled) return;
    if (this.bgmEl) {
      try {
        this.bgmEl.volume = 0.35;
        await this.bgmEl.play();
        return;
      } catch (_) {}
    }
    this._startSynthMusic();
  }

  _startSynthMusic() {
    if (this.musicTimer) return;
    const chords = [
      [146.83, 220.0, 261.63, 329.63],
      [116.54, 174.61, 220.0, 293.66],
      [130.81, 196.0, 233.08, 293.66],
      [110.0, 164.81, 220.0, 277.18]
    ];

    const playChord = () => {
      if (!state.soundEnabled || !state.musicEnabled) return;
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = chords[this.musicStep % chords.length];
      this.musicStep += 1;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 480;
      filter.connect(ctx.destination);

      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(i === 0 ? 0.032 : 0.016, now + 0.8);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);
        osc.connect(gain).connect(filter);
        osc.start(now);
        osc.stop(now + 3.5);
      });
    };

    playChord();
    this.musicTimer = setInterval(playChord, 3300);
  }

  stopMusic() {
    if (this.bgmEl) {
      try {
        this.bgmEl.pause();
      } catch (_) {}
    }
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  startRadioNoise() {
    if (!state.soundEnabled || this.radioStatic) return;
    const ctx = this.ensure();
    if (!ctx) return;

    const bufSize = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) d[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1200;
    filter.Q.value = 0.8;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.04;

    const tone = ctx.createOscillator();
    tone.type = "sine";
    tone.frequency.value = 620;
    const toneGain = ctx.createGain();
    toneGain.gain.value = 0;

    src.connect(filter).connect(noiseGain).connect(ctx.destination);
    tone.connect(toneGain).connect(ctx.destination);
    src.start();
    tone.start();
    this.radioStatic = { src, tone, noiseGain, toneGain };
  }

  updateRadioClarity(strengthPct) {
    if (!this.radioStatic || !this.ctx) return;
    const c = strengthPct / 100;
    const now = this.ctx.currentTime;
    this.radioStatic.noiseGain.gain.setTargetAtTime(0.048 * (1 - c * 0.84), now, 0.06);
    this.radioStatic.toneGain.gain.setTargetAtTime(c > 0.35 ? (c - 0.35) * 0.032 : 0, now, 0.06);
  }

  stopRadioNoise() {
    if (!this.radioStatic) return;
    try {
      this.radioStatic.src.stop();
      this.radioStatic.tone.stop();
    } catch (_) {}
    this.radioStatic = null;
  }

  playExplosion() {
    if (!state.soundEnabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sawtooth";
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(18, now + 1.45);
    subGain.gain.setValueAtTime(0.55, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);
    sub.connect(subGain).connect(ctx.destination);
    sub.start(now);
    sub.stop(now + 1.55);

    const size = Math.floor(ctx.sampleRate * 1.6);
    const buf = ctx.createBuffer(1, size, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < size; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (size * 0.38));

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(900, now);
    lp.frequency.exponentialRampToValueAtTime(140, now + 1.4);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.55, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.55);
    noise.connect(lp).connect(nGain).connect(ctx.destination);
    noise.start(now);

    for (let k = 0; k < 14; k++) {
      const t = now + 0.5 + Math.random() * 1.4;
      const gOsc = ctx.createOscillator();
      const gGain = ctx.createGain();
      gOsc.type = "square";
      gOsc.frequency.value = 1800 + Math.random() * 900;
      gGain.gain.setValueAtTime(0.04, t);
      gGain.gain.exponentialRampToValueAtTime(0.001, t + 0.012);
      gOsc.connect(gGain).connect(ctx.destination);
      gOsc.start(t);
      gOsc.stop(t + 0.015);
    }
  }

  playAlarm() {
    if (!state.soundEnabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.setValueAtTime(320, now + 0.14);
    gain.gain.setValueAtTime(0.07, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  playStamp() {
    if (!state.soundEnabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(32, now + 0.14);
    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);

    const size = Math.floor(ctx.sampleRate * 0.085);
    const buf = ctx.createBuffer(1, size, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < size; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (size * 0.28));
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 540;
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.35, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
    noise.connect(filter).connect(nGain).connect(ctx.destination);
    noise.start(now);
  }

  playPaper() {
    if (!state.soundEnabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const size = Math.floor(ctx.sampleRate * 0.07);
    const buf = ctx.createBuffer(1, size, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < size; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / size) * 0.5;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    src.connect(filter).connect(gain).connect(ctx.destination);
    src.start(now);
  }

  playSwitch() {
    this.playBlip(360, 0.025, 0.07);
  }

  playBlip(freq = 720, dur = 0.028, vol = 0.036) {
    if (!state.soundEnabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.005);
  }
}

const audio = new BunkerAudio();

const gateScreen = $("gate-screen");
const deskScreen = $("desk-screen");
const desk3dMount = $("desk-3d-mount");
const paperSheet = $("paper-sheet");
const nameInput = $("agent-name");
const liveSignature = $("live-signature");
const stampDropzone = $("stamp-dropzone");
const stampImprint = $("stamp-imprint");
const draggableStamp = $("draggable-stamp");
const stampDock = $("stamp-dock");
const gateStatus = $("gate-status");
const bootOverlay = $("boot-overlay");
const bootLog = $("boot-log");
const valentineToast = $("valentine-toast");

const deskUserChip = $("desk-user-chip");
const deskClock = $("desk-clock");
const deskMusicBtn = $("desk-music-btn");
const deskLampBtn = $("desk-lamp-btn");
const deskAmbientBtn = $("desk-ambient-btn");
const deskSoundBtn = $("desk-sound-btn");
const deskExitBtn = $("desk-exit-btn");
const deskHoverPrompt = $("desk-hover-prompt");
const deskOmegaStatus = $("desk-omega-status");
const deskSignalsStatus = $("desk-signals-status");
const deskReactorStatus = $("desk-reactor-status");
const deskDispatchStatus = $("desk-dispatch-status");
const deskShelterStatus = $("desk-shelter-status");

const terminalView = $("terminal-view");
const shelterView = $("shelter-view");
const reactorView = $("reactor-view");
const dispatchesView = $("dispatches-view");
const charterView = $("charter-view");
const notebookView = $("notebook-view");
const radioView = $("radio-view");
const ALL_VIEWS = [terminalView, shelterView, reactorView, dispatchesView, charterView, notebookView, radioView];

const userBadge = $("user-badge");
const termClock = $("term-clock");
const themeToggle = $("theme-toggle");
const soundToggle = $("sound-toggle");
const factionNav = $("faction-nav");
const dossierContent = $("dossier-content");

const mapFloorBtns = $("map-floor-btns");
const mapInspectBtn = $("map-inspect-btn");
const mapLabelsBtn = $("map-labels-btn");
const mapAutoRotateBtn = $("map-autorotate-btn");
const mapResetCamBtn = $("map-resetcam-btn");
const bunker3dMount = $("bunker-3d-mount");
const mapRoomPills = $("map-room-pills");
const mapRoomDossier = $("map-room-dossier");

const freqSlider = $("freq-slider");
const modSlider = $("mod-slider");
const radioLockBtn = $("radio-lock-btn");
const radioCanvas = $("radio-canvas");
const radioFreqReadout = $("radio-freq-readout");
const radioModReadout = $("radio-mod-readout");
const radioStrengthReadout = $("radio-strength-readout");
const radioHint = $("radio-hint");
const radioFoundNum = $("radio-found-num");
const radioLogList = $("radio-log-list");
const nbUserNote = $("nb-user-note");
const nbSaveHint = $("nb-save-hint");

const explosionOverlay = $("explosion-overlay");
const explosionFlash = $("explosion-flash");
const explosionCard = $("explosion-card");
const explosionReason = $("explosion-reason");

const crtShader = new CrtShaderOverlay($("crt-glsl-canvas"));
let deskScene = null;
let bunkerMap3D = null;
let shelterSim = null;

function applyCurrentTheme() {
  const cur = getCurrentTheme();
  if (cur.id === "green") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", cur.id);
  themeToggle.textContent = cur.label;
  crtShader.setTheme(cur.id);
  if (deskScene) deskScene.setPhosphorTheme(cur.id);
  if (bunkerMap3D) bunkerMap3D.setTheme(cur.id);
}

function updateStampVisualForName(rawName) {
  const isVal = isValentineName(rawName);
  stampImprint.classList.toggle("is-valentine", isVal);
  $("gate-clearance-label").textContent = isVal
    ? "ПРОТОКОЛ: ПРЕДСЕДАТЕЛЬ // D4C"
    : "ДОПУСК «А» / ПРЕЕМСТВЕННОСТЬ";
  $("stamp-svg-top").textContent = isVal ? "ПРОТОКОЛ ПЕРВОЙ САЛФЕТКИ" : "ФЕДЕРАЛЬНОЕ УПРАВЛЕНИЕ";
  $("stamp-svg-bot").textContent = isVal ? "★ ПРЕДСЕДАТЕЛЬ ★" : "★ ЛАРВИНИЯ ★";
  $("stamp-svg-mid1").textContent = isVal ? "D4C" : "ДОПУСК";
  $("stamp-svg-mid2").textContent = isVal ? "ПОЛНОМОЧИЯ" : "ГРК-01";
}

function syncHudButtons() {
  deskMusicBtn.textContent = state.musicEnabled ? "МУЗЫКА: ВКЛ" : "МУЗЫКА: ВЫКЛ";
  deskLampBtn.textContent = state.lampOn ? "ЛАМПА: ВКЛ" : "ЛАМПА: ВЫКЛ";
  deskAmbientBtn.textContent = state.ambientEnabled ? "ГУЛ: ВКЛ" : "ГУЛ: ВЫКЛ";
  deskSoundBtn.textContent = state.soundEnabled ? "ЗВУК: ВКЛ" : "ЗВУК: ВЫКЛ";
  soundToggle.textContent = state.soundEnabled ? "ДИНАМИК: ВКЛ" : "ДИНАМИК: ВЫКЛ";
}

function updateDeskProgress() {
  deskUserChip.textContent = state.isValentine
    ? `ПРЕДСЕДАТЕЛЬ: ${state.agentName.toUpperCase()} [D4C]`
    : `СОТРУДНИК: ${state.agentName.toUpperCase()}`;
  deskOmegaStatus.textContent = state.classifiedUnlocked ? "ОТКРЫТ" : "ЗАКРЫТ";
  deskSignalsStatus.textContent = `${state.foundSignals.size}/${ALL_RADIO_SIGNALS.length}`;
  deskReactorStatus.textContent = `${state.reactorCompleted.size}/${REACTOR_CONFIG.scenarios.length}`;
  deskDispatchStatus.textContent = `${state.dispatchHistory.length}/${DISPATCH_CASES.length}`;
  if (shelterSim) {
    const sum = shelterSim.getSummary();
    deskShelterStatus.textContent = `Ц.${sum.cycle} (${sum.avg}%)`;
  }
}

function returnStampToDock() {
  draggableStamp.classList.remove("is-dragging", "is-slamming");
  draggableStamp.style.position = "";
  draggableStamp.style.left = "";
  draggableStamp.style.top = "";
  stampDock.prepend(draggableStamp);
}

function isOverDropzone(x, y) {
  const rect = stampDropzone.getBoundingClientRect();
  return x >= rect.left - 22 && x <= rect.right + 22 && y >= rect.top - 22 && y <= rect.bottom + 22;
}

function executeStampSequence(agentName) {
  if (state.isStamped) return;
  state.isStamped = true;
  nameInput.disabled = true;
  updateStampVisualForName(agentName);

  const rect = stampDropzone.getBoundingClientRect();
  if (draggableStamp.parentElement !== document.body) {
    document.body.appendChild(draggableStamp);
    draggableStamp.style.position = "fixed";
  }
  draggableStamp.classList.remove("is-dragging");
  draggableStamp.classList.add("is-slamming");
  draggableStamp.style.left = `${rect.left + rect.width / 2 - draggableStamp.offsetWidth / 2}px`;
  draggableStamp.style.top = `${rect.top + rect.height / 2 - draggableStamp.offsetHeight / 2 - 10}px`;

  setTimeout(() => {
    audio.playStamp();
    stampDropzone.classList.remove("is-over");
    stampDropzone.classList.add("is-stamped");
    paperSheet.classList.remove("sheet-shake");
    void paperSheet.offsetWidth;
    paperSheet.classList.add("sheet-shake");
    gateStatus.textContent = isValentineName(agentName)
      ? "ОСОБАЯ ПЕЧАТЬ ПРИНЯТА. ОТКРЫТ ДОСТУП ПРЕДСЕДАТЕЛЯ..."
      : "ПЕЧАТЬ ПРИНЯТА. ВХОД В КАБИНЕТ УЧЁТА ГРК-01...";
    gateStatus.className = "gate-status is-ok";
    sessionStorage.setItem("ful_agent_name", agentName);
  }, 85);

  setTimeout(returnStampToDock, 440);
  setTimeout(() => enterDesk(agentName), 860);
}

function validateAndStamp() {
  const cleanName = nameInput.value.trim();
  if (!cleanName) {
    audio.playBlip(190, 0.05, 0.08);
    returnStampToDock();
    nameInput.classList.remove("input-error");
    void nameInput.offsetWidth;
    nameInput.classList.add("input-error");
    gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в бланк, затем ставьте печать.";
    gateStatus.className = "gate-status is-error";
    nameInput.focus();
    return;
  }
  executeStampSequence(cleanName);
}

let dragState = null;

draggableStamp.addEventListener("pointerdown", (event) => {
  if (state.isStamped) return;
  event.preventDefault();
  audio.ensure();
  const rect = draggableStamp.getBoundingClientRect();
  dragState = { pointerId: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
  document.body.appendChild(draggableStamp);
  draggableStamp.style.position = "fixed";
  draggableStamp.style.left = `${rect.left}px`;
  draggableStamp.style.top = `${rect.top}px`;
  draggableStamp.classList.add("is-dragging");
  draggableStamp.setPointerCapture(event.pointerId);
});

draggableStamp.addEventListener("pointermove", (event) => {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const x = event.clientX - dragState.offsetX;
  const y = event.clientY - dragState.offsetY;
  draggableStamp.style.left = `${x}px`;
  draggableStamp.style.top = `${y}px`;
  stampDropzone.classList.toggle("is-over", isOverDropzone(x + draggableStamp.offsetWidth / 2, y + draggableStamp.offsetHeight * 0.72));
});

function finishDrag(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return;
  const rect = draggableStamp.getBoundingClientRect();
  const dropped = isOverDropzone(rect.left + rect.width / 2, rect.top + rect.height * 0.72);
  stampDropzone.classList.remove("is-over");
  dragState = null;
  if (!dropped) {
    audio.playBlip(190, 0.05, 0.08);
    returnStampToDock();
    return;
  }
  validateAndStamp();
}

draggableStamp.addEventListener("pointerup", finishDrag);
draggableStamp.addEventListener("pointercancel", finishDrag);
stampDropzone.addEventListener("click", () => { if (!state.isStamped) validateAndStamp(); });
draggableStamp.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    validateAndStamp();
  }
});

nameInput.addEventListener("input", () => {
  const val = nameInput.value.trim();
  liveSignature.textContent = val || "\u00A0";
  updateStampVisualForName(val);
  if (val) {
    nameInput.classList.remove("input-error");
    gateStatus.textContent = isValentineName(val)
      ? "Обнаружен Председатель Госсовета. Ставьте печать для активации D4C."
      : "Бланк заполнен. Перетащите печать на «М. П.» или нажмите на поле.";
    gateStatus.className = "gate-status";
  }
});

function toggleLamp() {
  state.lampOn = !state.lampOn;
  audio.playSwitch();
  if (deskScene) deskScene.setLamp(state.lampOn);
  syncHudButtons();
}

function showValentineBanner() {
  valentineToast.classList.remove("hidden");
  setTimeout(() => valentineToast.classList.add("hidden"), 5200);
}

function enterDesk(agentName) {
  state.agentName = agentName;
  state.isValentine = isValentineName(agentName);

  if (state.isValentine) {
    state.classifiedUnlocked = true;
    sessionStorage.setItem("ful_classified_ok", "1");
    state.themeIndex = 3;
    showValentineBanner();
  } else if (state.themeIndex >= BASE_THEMES.length) {
    state.themeIndex = 0;
  }

  userBadge.textContent = state.isValentine
    ? `ПРЕДСЕДАТЕЛЬ: ${agentName.toUpperCase()} [D4C]`
    : `СЕССИЯ: ${agentName.toUpperCase()}`;

  gateScreen.classList.add("hidden");
  deskScreen.classList.remove("hidden");

  if (!shelterSim) {
    shelterSim = new ShelterSimulator($("shelter-mount"), {
      isValentineMode: state.isValentine,
      onSound(kind) {
        if (kind === "collect") audio.playBlip(880, 0.05, 0.045);
        else if (kind === "upgrade") audio.playBlip(1020, 0.08, 0.055);
        else if (kind === "alarm") audio.playAlarm();
        else if (kind === "error") audio.playBlip(220, 0.07, 0.05);
        else audio.playSwitch();
      },
      onUpdateProgress(sum) {
        deskShelterStatus.textContent = `Ц.${sum.cycle} (${sum.avg}%)`;
      }
    });
  } else {
    shelterSim.setValentineMode(state.isValentine);
  }

  if (!deskScene) {
    deskScene = new DeskScene3D(desk3dMount, {
      onHover(text, isTarget) {
        deskHoverPrompt.textContent = text;
        deskHoverPrompt.classList.toggle("is-target", isTarget);
      },
      onToggleLamp: toggleLamp,
      onSelect(action) {
        if (action === "terminal") openTerminalWithBoot();
        else openView(action);
      }
    });
  }

  deskScene.setValentineMode(state.isValentine);
  deskScene.setLamp(state.lampOn);
  applyCurrentTheme();
  updateDeskProgress();
  syncHudButtons();
  deskScene.resetCamera();
  deskScene.start();
  audio.startAmbient();
}

function stopViewBackgroundTasks() {
  if (state.radioAnimId) {
    cancelAnimationFrame(state.radioAnimId);
    state.radioAnimId = null;
  }
  audio.stopRadioNoise();
  crtShader.stop();
  if (bunkerMap3D) bunkerMap3D.stop();
  if (shelterSim) shelterSim.stop();
}

function closeAllViews() {
  stopViewBackgroundTasks();
  ALL_VIEWS.forEach((v) => v.classList.add("hidden"));
  state.activeView = null;
  updateDeskProgress();
  if (deskScene) {
    deskScene.resetCamera();
    deskScene.start();
  }
}

function openTerminalWithBoot() {
  if (state.bootedOnce) {
    openView("terminal");
    return;
  }
  state.bootedOnce = true;
  bootOverlay.classList.remove("hidden");
  bootLog.textContent = "";

  const lines = [
    "LARVINIA-OS v4.5 // ЗАПУСК ТЕРМИНАЛА ЛРВ-57",
    "ИНИЦИАЛИЗАЦИЯ GLSL КИНЕСКОПА .................. [OK]",
    state.isValentine
      ? `ОСОБЫЙ ДОПУСК: ${state.agentName.toUpperCase()} // ПРОТОКОЛ D4C`
      : `ПОЛЬЗОВАТЕЛЬ: ${state.agentName.toUpperCase()}`,
    "ЗАГРУЗКА 3D-МОДЕЛИ ГРК-01 (6 ЯРУСОВ / ИНТЕРЬЕР) [OK]",
    "ПЕРЕХОД В РАБОЧИЙ РЕЖИМ..."
  ];

  let idx = 0;
  const timer = setInterval(() => {
    bootLog.textContent += (idx > 0 ? "\n" : "") + lines[idx];
    audio.playBlip(520 + idx * 44);
    idx += 1;
    if (idx >= lines.length) {
      clearInterval(timer);
      setTimeout(() => {
        bootOverlay.classList.add("hidden");
        openView("terminal");
      }, 280);
    }
  }, 150);
}

function openView(name) {
  stopViewBackgroundTasks();
  if (deskScene) deskScene.stop();
  ALL_VIEWS.forEach((v) => v.classList.add("hidden"));
  state.activeView = name;

  if (name === "terminal") {
    audio.playBlip(680);
    renderLoreTab();
    renderFactionNav();
    renderFactionDossier(state.activeFaction);
    renderPopulationTab();
    renderMinistriesTab();
    renderClassifiedTab();
    terminalView.classList.remove("hidden");
    crtShader.setTheme(getCurrentTheme().id);
    crtShader.start();
    if (state.activeTab === "map") activateBunkerMap3D();
  } else if (name === "shelter") {
    audio.playSwitch();
    shelterView.classList.remove("hidden");
    if (shelterSim) {
      shelterSim.setValentineMode(state.isValentine);
      shelterSim.start();
    }
  } else if (name === "reactor") {
    audio.playSwitch();
    renderReactorView();
    reactorView.classList.remove("hidden");
  } else if (name === "dispatches") {
    audio.playPaper();
    renderDispatchesView();
    dispatchesView.classList.remove("hidden");
  } else if (name === "charter") {
    audio.playPaper();
    renderCharter();
    charterView.classList.remove("hidden");
  } else if (name === "notebook") {
    audio.playPaper();
    renderNotebook();
    notebookView.classList.remove("hidden");
  } else if (name === "radio") {
    audio.playBlip(540);
    renderRadioLog();
    updateRadioReadout();
    radioView.classList.remove("hidden");
    audio.startRadioNoise();
    audio.updateRadioClarity(getClosestSignal(state.radioFreq, state.radioMod).strength);
    startRadioScope();
  }
}

document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.open;
    if (deskScene) deskScene.focusAndOpen(target);
    else if (target === "terminal") openTerminalWithBoot();
    else openView(target);
  });
});

document.querySelectorAll("[data-close-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    audio.playBlip(460);
    closeAllViews();
  });
});

/* ---------------- РЕАКТОР: ПЕРЕГРУЗ СИСТЕМ И ВЗРЫВ ЯДРА ---------------- */

function getActiveCircuits() {
  const scen = REACTOR_CONFIG.scenarios[state.reactorScenarioIdx];
  return REACTOR_CONFIG.circuits.map((c) => {
    const ov = scen.overrides[c.id] || {};
    return { ...c, minSafe: ov.minSafe ?? c.minSafe, optimal: ov.optimal ?? c.optimal };
  });
}

function clearOverloadBodyFx() {
  document.body.classList.remove(...HAZARD_CLASSES);
  if (deskScene) deskScene.setEmergencyMode(false);
  if (bunkerMap3D) bunkerMap3D.setOverloadAlert(false);
}

function triggerReactorExplosion(reasonText) {
  if (state.exploded) return;
  state.exploded = true;
  audio.stopMusic();
  audio.playExplosion();

  explosionReason.textContent = reasonText;
  explosionCard.classList.add("hidden");
  explosionFlash.classList.remove("boom");
  explosionOverlay.classList.remove("hidden", "is-shaking");
  void explosionOverlay.offsetWidth;
  explosionOverlay.classList.add("is-shaking");
  explosionFlash.classList.add("boom");

  setTimeout(() => {
    explosionCard.classList.remove("hidden");
  }, 1250);
}

$("explosion-reboot-btn").addEventListener("click", () => {
  state.exploded = false;
  audio.playBlip(840, 0.08, 0.06);
  clearOverloadBodyFx();
  initReactorValues(state.reactorScenarioIdx);
  explosionOverlay.classList.add("hidden");
  explosionOverlay.classList.remove("is-shaking");
  explosionFlash.classList.remove("boom");
  if (state.musicEnabled && state.soundEnabled) audio.startMusic();
  renderReactorView();
});

function renderReactorView() {
  const scenTabs = $("reactor-scenario-tabs");
  const briefEl = $("reactor-brief");
  const gridEl = $("reactor-circuits-grid");
  const scen = REACTOR_CONFIG.scenarios[state.reactorScenarioIdx];

  scenTabs.innerHTML = REACTOR_CONFIG.scenarios
    .map((s, i) => `<button type="button" class="reactor-scen-btn ${i === state.reactorScenarioIdx ? "active" : ""} ${state.reactorCompleted.has(s.id) ? "is-done" : ""}" data-rscen="${i}">${s.title}</button>`)
    .join("");

  scenTabs.querySelectorAll("[data-rscen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playSwitch();
      initReactorValues(Number(btn.dataset.rscen));
      renderReactorView();
    });
  });

  briefEl.innerHTML = `<strong>${scen.title}</strong>${scen.desc}`;
  const circuits = getActiveCircuits();

  gridEl.innerHTML = circuits
    .map((c) => {
      const val = state.reactorValues[c.id];
      const ov = OVERLOAD_EFFECTS[c.id];
      const markPct = Math.round((c.minSafe / c.max) * 100);
      const valPct = Math.round((val / c.max) * 100);
      const isOver = ov && val >= ov.threshold;
      const cls = isOver ? "is-over" : val < c.minSafe ? "is-low" : val >= c.optimal ? "is-optimal" : "";
      const tag = isOver ? "ПЕРЕГРУЗ!" : val < c.minSafe ? "НИЖЕ НОРМЫ" : val >= c.optimal ? "ОПТИМУМ" : "ДОПУСТИМО";
      return `
        <div class="circuit-card ${cls}" data-cid="${c.id}">
          <div class="circuit-top">
            <span class="circuit-name">${c.name}</span>
            <span class="circuit-sector">${c.sector}</span>
          </div>
          <div class="circuit-desc">${c.desc}</div>
          <div class="circuit-controls">
            <button type="button" class="circuit-step-btn" data-step="-1" data-target="${c.id}">−</button>
            <input type="range" min="0" max="${c.max}" step="1" value="${val}" data-slider="${c.id}">
            <button type="button" class="circuit-step-btn" data-step="1" data-target="${c.id}">+</button>
            <span class="circuit-val" data-val="${c.id}">${val} ед.</span>
          </div>
          <div class="circuit-bar-track">
            <div class="circuit-bar-fill" data-fill="${c.id}" style="width:${valPct}%"></div>
            <div class="circuit-min-mark" style="left:${markPct}%"></div>
          </div>
          <div class="circuit-meta">
            <span>МИН: ${c.minSafe} • ПЕРЕГРУЗ: ${ov ? ov.threshold : c.max}</span>
            <span class="circuit-state-tag" data-tag="${c.id}">${tag}</span>
          </div>
        </div>`;
    })
    .join("");

  gridEl.querySelectorAll("[data-slider]").forEach((slider) => {
    slider.addEventListener("input", () => {
      state.reactorValues[slider.dataset.slider] = Number(slider.value);
      updateReactorLiveState();
    });
  });

  gridEl.querySelectorAll("[data-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBlip(620, 0.02, 0.025);
      const id = btn.dataset.target;
      const c = circuits.find((item) => item.id === id);
      const next = Math.max(0, Math.min(c.max, state.reactorValues[id] + Number(btn.dataset.step)));
      state.reactorValues[id] = next;
      const slider = gridEl.querySelector(`[data-slider="${id}"]`);
      if (slider) slider.value = String(next);
      updateReactorLiveState();
    });
  });

  updateReactorLiveState();
}

function updateReactorLiveState() {
  const scen = REACTOR_CONFIG.scenarios[state.reactorScenarioIdx];
  const critLimit = scen.maxPower + 28;
  const circuits = getActiveCircuits();
  let used = 0;
  let lowCount = 0;
  const activeHazards = [];

  document.body.classList.remove(...HAZARD_CLASSES);

  circuits.forEach((c) => {
    const val = state.reactorValues[c.id];
    used += val;
    const ov = OVERLOAD_EFFECTS[c.id];
    const isOver = Boolean(ov && val >= ov.threshold);
    const isLow = val < c.minSafe;
    const isOpt = val >= c.optimal && !isOver;
    if (isLow) lowCount += 1;
    if (isOver) {
      activeHazards.push(ov);
      document.body.classList.add(ov.fxClass);
    }

    const card = document.querySelector(`.circuit-card[data-cid="${c.id}"]`);
    const valEl = document.querySelector(`[data-val="${c.id}"]`);
    const fillEl = document.querySelector(`[data-fill="${c.id}"]`);
    const tagEl = document.querySelector(`[data-tag="${c.id}"]`);
    if (card) {
      card.classList.toggle("is-over", isOver);
      card.classList.toggle("is-low", !isOver && isLow);
      card.classList.toggle("is-optimal", !isOver && !isLow && isOpt);
    }
    if (valEl) valEl.textContent = `${val} ед.`;
    if (fillEl) fillEl.style.width = `${Math.round((val / c.max) * 100)}%`;
    if (tagEl) tagEl.textContent = isOver ? "ПЕРЕГРУЗ!" : isLow ? "НИЖЕ НОРМЫ" : isOpt ? "ОПТИМУМ" : "ДОПУСТИМО";
  });

  $("reactor-used-val").textContent = String(used);
  $("reactor-max-val").textContent = String(scen.maxPower);
  $("reactor-crit-val").textContent = String(critLimit);

  const badge = $("reactor-status-badge");
  const bar = $("reactor-bar-fill");
  const hazardsBox = $("reactor-hazards-box");

  bar.style.width = `${Math.min(100, Math.round((used / critLimit) * 100))}%`;
  const overload = used > scen.maxPower || activeHazards.length > 0;
  const nearBoom = used >= critLimit - 8;

  badge.classList.toggle("is-danger", nearBoom || used > scen.maxPower);
  badge.classList.toggle("is-warn", !nearBoom && used <= scen.maxPower && (lowCount > 0 || activeHazards.length > 0));
  bar.classList.toggle("is-danger", nearBoom || used > scen.maxPower);
  bar.classList.toggle("is-warn", !nearBoom && used <= scen.maxPower && (lowCount > 0 || activeHazards.length > 0));

  if (used >= critLimit) badge.textContent = "КРИТ. РАЗГОН!";
  else if (used > scen.maxPower) badge.textContent = `ПЕРЕГРУЗ +${used - scen.maxPower}`;
  else if (activeHazards.length > 0) badge.textContent = `АВАРИЙ: ${activeHazards.length}`;
  else if (lowCount > 0) badge.textContent = `ДЕФИЦИТ (${lowCount})`;
  else badge.textContent = "БАЛАНС";

  if (deskScene) deskScene.setEmergencyMode(overload);
  if (bunkerMap3D) bunkerMap3D.setOverloadAlert(overload);

  if (activeHazards.length > 0) {
    hazardsBox.classList.remove("hidden");
    hazardsBox.innerHTML = activeHazards
      .map((h) => `<div><strong>[АВАРИЯ] ${h.title}:</strong> ${h.text}</div>`)
      .join("");
  } else {
    hazardsBox.classList.add("hidden");
  }

  if (used >= critLimit && state.activeView === "reactor") {
    triggerReactorExplosion(
      `Суммарная нагрузка достигла ${used} ед. (при критическом пределе ${critLimit} ед.). Теплообменник яруса -4 не выдержал давления, произошёл тепловой взрыв энергоузла.`
    );
  }
}

$("reactor-reset-btn").addEventListener("click", () => {
  audio.playSwitch();
  clearOverloadBodyFx();
  initReactorValues(state.reactorScenarioIdx);
  renderReactorView();
  const fb = $("reactor-feedback");
  fb.textContent = "Аварийные контуры сброшены. Энергоузел вернулся к базовым параметрам.";
  fb.className = "reactor-feedback";
});

$("reactor-overload-btn").addEventListener("click", () => {
  audio.playAlarm();
  REACTOR_CONFIG.circuits.forEach((c) => { state.reactorValues[c.id] = c.max; });
  updateReactorLiveState();
});

$("reactor-commit-btn").addEventListener("click", () => {
  const scen = REACTOR_CONFIG.scenarios[state.reactorScenarioIdx];
  const critLimit = scen.maxPower + 28;
  const circuits = getActiveCircuits();
  const used = circuits.reduce((sum, c) => sum + state.reactorValues[c.id], 0);
  const low = circuits.filter((c) => state.reactorValues[c.id] < c.minSafe);
  const fb = $("reactor-feedback");

  if (used >= critLimit) {
    triggerReactorExplosion(`Попытка зафиксировать режим при нагрузке ${used} ед. мгновенно разрушила активную зону яруса -4.`);
    return;
  }
  if (low.length > 0) {
    audio.playBlip(260, 0.09, 0.05);
    fb.textContent = `ОТКАЗ: контуры ниже безопасного минимума — ${low.map((c) => c.name).join(", ")}.`;
    fb.className = "reactor-feedback is-err";
    return;
  }

  audio.playBlip(940, 0.09, 0.06);
  state.reactorCompleted.add(scen.id);
  sessionStorage.setItem("ful_reactor_done", JSON.stringify(Array.from(state.reactorCompleted)));
  fb.textContent = used > scen.maxPower
    ? `СМЕНА «${scen.title}» УТВЕРЖДЕНА В РЕЖИМЕ ПЕРЕГРУЗА (${used}/${scen.maxPower} ед.)! Работает с авариями контуров.`
    : `СМЕНА «${scen.title}» УТВЕРЖДЕНА. Энергоузел яруса -4 работает устойчиво (${used}/${scen.maxPower} ед.).`;
  fb.className = used > scen.maxPower ? "reactor-feedback is-err" : "reactor-feedback is-ok";
  updateDeskProgress();
  renderReactorView();
});

/* ---------------- ДОНЕСЕНИЯ, 3D-КАРТА, УСТАВ, БЛОКНОТ, РАДИО ---------------- */

function renderDispatchesView() {
  const metricsBar = $("dispatch-metrics-bar");
  const cardArea = $("dispatch-card-area");
  const approveBtn = $("dispatch-approve-btn");
  const rejectBtn = $("dispatch-reject-btn");
  const nextBtn = $("dispatch-next-btn");
  const histEl = $("dispatch-history-list");

  $("dispatch-counter").textContent = `${Math.min(state.dispatchHistory.length, DISPATCH_CASES.length)}/${DISPATCH_CASES.length}`;

  metricsBar.innerHTML = DISPATCH_METRICS.map((m) => {
    const val = state.dispatchMetrics[m.id];
    const delta = state.dispatchLastDelta ? state.dispatchLastDelta[m.id] || 0 : 0;
    const deltaHtml = delta !== 0 ? `<span class="metric-delta ${delta > 0 ? "pos" : "neg"}">${delta > 0 ? "+" : ""}${delta}</span>` : "";
    const fillCls = val <= 25 ? "is-low" : val >= 75 ? "is-high" : "";
    return `
      <div class="metric-pill">
        <div class="metric-pill-head"><span>${m.label}</span><strong>${val}${deltaHtml}</strong></div>
        <div class="metric-bar"><div class="metric-fill ${fillCls}" style="width:${val}%"></div></div>
      </div>`;
  }).join("");

  const collapsed = Object.entries(state.dispatchMetrics).find(([, v]) => v <= 0);
  if (collapsed || state.dispatchIdx >= DISPATCH_CASES.length) {
    approveBtn.disabled = true;
    rejectBtn.disabled = true;
    nextBtn.classList.add("hidden");
    const avg = Math.round(Object.values(state.dispatchMetrics).reduce((a, b) => a + b, 0) / DISPATCH_METRICS.length);
    cardArea.innerHTML = `
      <div class="dispatch-sheet">
        <div class="dispatch-sheet-meta">
          <span>СВОДКА КАНЦЕЛЯРИИ</span>
          <span class="dispatch-urgency ${collapsed ? "is-urgent" : ""}">${collapsed ? "КРИЗИС" : "СМЕНА ЗАВЕРШЕНА"}</span>
        </div>
        <div class="dispatch-title">${collapsed ? "Критический сбой управления комплексом" : "Все входящие донесения рассмотрены"}</div>
        <div class="dispatch-body">${
          collapsed
            ? "Один из ключевых показателей ГРК-01 упал до нуля. Государственный совет требует экстренного пересмотра решений."
            : `Средний индекс устойчивости ГРК-01 по итогам смены: ${avg}/100. Протокол передан Председателю Андрею Валентайну.`
        }</div>
        <div class="dispatch-foot"><span>РЕШЕНИЙ: ${state.dispatchHistory.length}</span><span>ГРК-01</span></div>
      </div>`;
  } else {
    const item = DISPATCH_CASES[state.dispatchIdx];
    const stampHtml = state.dispatchDecided
      ? `<div class="dispatch-stamp-mark ${state.dispatchDecided === "approve" ? "is-approve" : "is-reject"}">${state.dispatchDecided === "approve" ? "ОДОБРЕНО" : "ОТКЛОНЕНО"}</div>`
      : "";
    cardArea.innerHTML = `
      <div class="dispatch-sheet">
        <div class="dispatch-sheet-meta">
          <span>${item.code} // № ${state.dispatchIdx + 1} ИЗ ${DISPATCH_CASES.length}</span>
          <span class="dispatch-urgency ${item.urgency === "СРОЧНО" ? "is-urgent" : ""}">${item.urgency}</span>
        </div>
        <div class="dispatch-from">ОТ: ${item.from}</div>
        <div class="dispatch-title">${item.title}</div>
        <div class="dispatch-body">${item.body}</div>
        <div class="dispatch-foot"><span>АДРЕСАТ: ГОССОВЕТ / А. ВАЛЕНТАЙН</span><span>ТРЕБУЕТСЯ ВИЗА</span></div>
        ${stampHtml}
      </div>`;
    approveBtn.disabled = Boolean(state.dispatchDecided);
    rejectBtn.disabled = Boolean(state.dispatchDecided);
    nextBtn.classList.toggle("hidden", !state.dispatchDecided);
  }

  histEl.innerHTML = state.dispatchHistory.length === 0
    ? `<div style="color:#8f826a;">Пока нет принятых решений.</div>`
    : state.dispatchHistory
        .map((h) => `<div class="dispatch-hist-item ${h.type === "approve" ? "is-approve" : "is-reject"}"><strong>${h.code}</strong> — ${h.type === "approve" ? "ОДОБРЕНО" : "ОТКЛОНЕНО"}<br>${h.title}</div>`)
        .join("");
}

function decideDispatch(type) {
  if (state.dispatchDecided || state.dispatchIdx >= DISPATCH_CASES.length) return;
  const item = DISPATCH_CASES[state.dispatchIdx];
  const choice = type === "approve" ? item.approve : item.reject;
  audio.playStamp();
  state.dispatchDecided = type;
  state.dispatchLastDelta = choice.delta;
  Object.entries(choice.delta).forEach(([k, d]) => {
    state.dispatchMetrics[k] = Math.max(0, Math.min(100, state.dispatchMetrics[k] + d));
  });
  state.dispatchHistory.unshift({ code: item.code, title: item.title, type });
  $("dispatch-outcome-box").textContent = choice.text;
  updateDeskProgress();
  renderDispatchesView();
}

$("dispatch-approve-btn").addEventListener("click", () => decideDispatch("approve"));
$("dispatch-reject-btn").addEventListener("click", () => decideDispatch("reject"));
$("dispatch-next-btn").addEventListener("click", () => {
  audio.playPaper();
  state.dispatchIdx += 1;
  state.dispatchDecided = null;
  state.dispatchLastDelta = null;
  $("dispatch-outcome-box").textContent = "Изучите запрос ведомства и поставьте визу. Каждое решение меняет баланс комплекса.";
  renderDispatchesView();
});
$("dispatch-reset-btn").addEventListener("click", () => {
  audio.playPaper();
  resetDispatchState();
  $("dispatch-outcome-box").textContent = "Изучите запрос ведомства и поставьте визу. Каждое решение меняет баланс комплекса.";
  updateDeskProgress();
  renderDispatchesView();
});

function findRoomById(roomId) {
  for (const floor of BUNKER_FLOORS) {
    const room = floor.rooms.find((r) => r.id === roomId);
    if (room) return { floor, room };
  }
  return { floor: BUNKER_FLOORS[0], room: BUNKER_FLOORS[0].rooms[0] };
}

function syncInspectButton() {
  const on = Boolean(bunkerMap3D && bunkerMap3D.inspectMode);
  mapInspectBtn.classList.toggle("active", on);
  mapInspectBtn.textContent = on ? "ОСМОТР ВНУТРИ: ВКЛ" : "ОСМОТР ВНУТРИ: ВЫКЛ";
}

function renderMapControls() {
  mapFloorBtns.innerHTML = [
    `<button type="button" class="floor-btn ${state.activeFloorFilter === "ALL" ? "active" : ""}" data-fl="ALL">ВСЕ 6 ЯРУСОВ</button>`,
    ...BUNKER_FLOORS.map((fl) => `<button type="button" class="floor-btn ${state.activeFloorFilter === fl.id ? "active" : ""}" data-fl="${fl.id}">${fl.shortLabel}</button>`)
  ].join("");

  mapFloorBtns.querySelectorAll("[data-fl]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBlip(640);
      state.activeFloorFilter = btn.dataset.fl;
      if (state.activeFloorFilter !== "ALL") {
        const fl = BUNKER_FLOORS.find((f) => f.id === state.activeFloorFilter);
        if (fl) state.activeRoomId = fl.rooms[0].id;
      }
      if (bunkerMap3D) {
        bunkerMap3D.setFloorFilter(state.activeFloorFilter);
        const found = findRoomById(state.activeRoomId);
        bunkerMap3D.selectRoom(found.room.id, found.floor.id);
      }
      syncInspectButton();
      renderMapControls();
      renderMapDossier();
    });
  });

  const visibleFloors = state.activeFloorFilter === "ALL" ? BUNKER_FLOORS : BUNKER_FLOORS.filter((f) => f.id === state.activeFloorFilter);
  mapRoomPills.innerHTML = visibleFloors
    .flatMap((fl) => fl.rooms.map((r) => `<button type="button" class="room-pill ${r.id === state.activeRoomId ? "active" : ""}" data-rm="${r.id}" data-rfl="${fl.id}">[${r.code}] ${r.short}</button>`))
    .join("");

  mapRoomPills.querySelectorAll("[data-rm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playBlip(780);
      state.activeRoomId = btn.dataset.rm;
      if (bunkerMap3D) bunkerMap3D.selectRoom(btn.dataset.rm, btn.dataset.rfl);
      renderMapControls();
      renderMapDossier();
    });
  });
}

function renderMapDossier() {
  const { floor, room } = findRoomById(state.activeRoomId);
  mapRoomDossier.innerHTML = `
    <div>
      <div class="sec-code" style="margin-bottom:4px;">СЕКТОР ${room.code} // ${floor.label}</div>
      <h3 style="font-size:18px;">${room.name}</h3>
    </div>
    <table class="room-specs">
      <tbody>
        <tr><td>ГЛУБИНА</td><td>${floor.depth.split(" • ")[0]}</td></tr>
        <tr><td>СТАТУС</td><td>${room.status}</td></tr>
        <tr><td>ВЕДОМСТВО</td><td>${room.owner}</td></tr>
        <tr><td>ДОПУСК</td><td>${room.clearance}</td></tr>
        <tr><td>ПЕРСОНАЛ</td><td>${room.staff}</td></tr>
        <tr><td>РАДИАЦИЯ</td><td>${room.rad}</td></tr>
      </tbody>
    </table>
    <div><div class="term-block-title">НАЗНАЧЕНИЕ СЕКТОРА</div><p class="room-note">${room.desc}</p></div>
    <div><div class="term-block-title">СВОДКА ДЕЖУРНОГО</div><div class="room-log">${room.log}</div></div>`;
}

function activateBunkerMap3D() {
  if (!bunkerMap3D) {
    bunkerMap3D = new BunkerMap3D(bunker3dMount, BUNKER_FLOORS, (roomId) => {
      audio.playBlip(790);
      state.activeRoomId = roomId;
      syncInspectButton();
      renderMapControls();
      renderMapDossier();
    });
  }
  bunkerMap3D.setTheme(getCurrentTheme().id);
  bunkerMap3D.setFloorFilter(state.activeFloorFilter);
  const { floor, room } = findRoomById(state.activeRoomId);
  bunkerMap3D.selectRoom(room.id, floor.id);
  syncInspectButton();
  renderMapControls();
  renderMapDossier();
  bunkerMap3D.start();
}

mapInspectBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(720);
  bunkerMap3D.setInspectMode(!bunkerMap3D.inspectMode);
  syncInspectButton();
});

mapLabelsBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(600);
  const next = !bunkerMap3D.labelsVisible;
  bunkerMap3D.setLabelsVisible(next);
  mapLabelsBtn.classList.toggle("active", next);
  mapLabelsBtn.textContent = next ? "ПОДПИСИ: ВКЛ" : "ПОДПИСИ: ВЫКЛ";
});

mapAutoRotateBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(600);
  const next = !bunkerMap3D.autoRotate;
  bunkerMap3D.setAutoRotate(next);
  mapAutoRotateBtn.classList.toggle("active", next);
  mapAutoRotateBtn.textContent = next ? "ВРАЩЕНИЕ: ВКЛ" : "ВРАЩЕНИЕ: ВЫКЛ";
});

mapResetCamBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(600);
  bunkerMap3D.resetCamera();
});

function renderCharter() {
  const nav = $("charter-nav");
  const page = $("charter-page");
  nav.innerHTML = CHARTER_CHAPTERS
    .map((ch, idx) => `<button type="button" class="charter-chap-btn ${idx === state.activeCharterIndex ? "active" : ""}" data-chap="${idx}">${ch.num}. ${ch.title}</button>`)
    .join("");
  nav.querySelectorAll("[data-chap]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playPaper();
      state.activeCharterIndex = Number(btn.dataset.chap);
      renderCharter();
    });
  });
  const cur = CHARTER_CHAPTERS[state.activeCharterIndex];
  page.innerHTML = `
    <div class="charter-page-head">
      <div class="charter-page-num">${cur.num} ИЗ IX // ВРЕМЕННЫЙ УСТАВ ФУЛ</div>
      <h2>${cur.title}</h2>
    </div>
    ${cur.articles.map((a) => `<section class="charter-article"><h3>${a.head}</h3><p>${a.text}</p></section>`).join("")}
    <div class="charter-seal-foot">
      <span>УТВЕРЖДЕНО ГОСУДАРСТВЕННЫМ СОВЕТОМ ГРК-01</span>
      <span>СТР. ${state.activeCharterIndex + 1} / ${CHARTER_CHAPTERS.length}</span>
    </div>`;
}

function renderNotebook() {
  const listEl = $("nb-entries-list");
  const rightEl = $("nb-page-right");
  const entries = state.isValentine ? [VALENTINE_NOTE, ...NOTEBOOK_ENTRIES] : NOTEBOOK_ENTRIES;
  if (!entries.some((e) => e.id === state.activeNoteId)) state.activeNoteId = entries[0].id;

  listEl.innerHTML = entries
    .map((e) => `<button type="button" class="nb-entry-btn ${e.id === state.activeNoteId ? "active" : ""}" data-note="${e.id}"><small>${e.date}</small><strong>${e.title}</strong></button>`)
    .join("");
  listEl.querySelectorAll("[data-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playPaper();
      state.activeNoteId = btn.dataset.note;
      renderNotebook();
    });
  });
  const active = entries.find((n) => n.id === state.activeNoteId) || entries[0];
  rightEl.innerHTML = `
    <div class="nb-note-date">${active.date}</div>
    <h3 class="nb-note-title">${active.title}</h3>
    <div class="nb-handwriting">${active.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>
    <div class="nb-margin-stamp">${active.stamp}</div>`;
  nbUserNote.value = localStorage.getItem("ful_user_note") || "";
}

nbUserNote.addEventListener("input", () => {
  localStorage.setItem("ful_user_note", nbUserNote.value);
  nbSaveHint.textContent = "Заметка сохранена.";
});

function getClosestSignal(freq, mod) {
  let bestSignal = null;
  let bestStrength = 0;
  ALL_RADIO_SIGNALS.forEach((sig) => {
    const cf = Math.max(0, 1 - Math.abs(freq - sig.freq) / 1.7);
    const cm = Math.max(0, 1 - Math.abs(mod - sig.mod) / 28);
    const strength = Math.round(cf * (0.34 + 0.66 * cm) * 100);
    if (strength > bestStrength) {
      bestStrength = strength;
      bestSignal = sig;
    }
  });
  return { signal: bestSignal, strength: bestStrength };
}

function updateRadioReadout() {
  const { signal, strength } = getClosestSignal(state.radioFreq, state.radioMod);
  radioFreqReadout.textContent = `${state.radioFreq.toFixed(1)} МГц`;
  radioModReadout.textContent = `ФИЛЬТР: ${state.radioMod}`;
  radioStrengthReadout.textContent = `СИГНАЛ: ${strength}%`;
  audio.updateRadioClarity(strength);
  if (deskScene) deskScene.setRadioDial(state.radioFreq);

  const canLock = Boolean(signal && strength >= 85);
  radioLockBtn.disabled = !canLock;
  if (canLock) {
    radioHint.textContent = state.foundSignals.has(signal.id)
      ? `Несущая ${signal.freq.toFixed(1)} МГц уже записана в журнал.`
      : "Чёткий приём! Нажмите «ЗАФИКСИРОВАТЬ СИГНАЛ» для расшифровки.";
  } else if (strength >= 28) {
    radioHint.textContent = "Поймана слабая несущая. Подведите частоту и фильтр модуляции.";
  } else {
    radioHint.textContent = "В эфире шум. Ищите несущую в диапазоне 88.0 — 108.0 МГц.";
  }
}

function renderRadioLog() {
  radioFoundNum.textContent = String(state.foundSignals.size);
  radioLogList.innerHTML = ALL_RADIO_SIGNALS.map((sig, idx) => {
    if (!state.foundSignals.has(sig.id)) {
      return `<div class="radio-card is-locked"><div class="radio-card-head">КАНАЛ #0${idx + 1} // НЕ ПЕРЕХВАЧЕН</div><div>Частота не определена. Ищите несущую в диапазоне 88.0–108.0 МГц.</div></div>`;
    }
    return `<div class="radio-card"><div class="radio-card-head">${sig.title}</div><div style="font-size:10.5px; opacity:0.78; margin-bottom:5px;">${sig.meta}</div><div>${sig.text}</div></div>`;
  }).join("");
}

function startRadioScope() {
  if (state.radioAnimId) cancelAnimationFrame(state.radioAnimId);
  const ctx = radioCanvas.getContext("2d");
  const draw = () => {
    const w = radioCanvas.width;
    const h = radioCanvas.height;
    const clarity = getClosestSignal(state.radioFreq, state.radioMod).strength / 100;
    ctx.fillStyle = "#060e07";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(61, 255, 114, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 35) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = "#3dff72";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const mid = h / 2;
    const noiseAmp = (1 - clarity) * 44 + 3;
    const waveAmp = 10 + clarity * 46;
    for (let x = 0; x <= w; x += 4) {
      const wave = Math.sin(x * 0.045 + state.radioPhase) * waveAmp + Math.sin(x * 0.11 - state.radioPhase * 1.4) * (waveAmp * 0.25);
      const y = mid + wave + (Math.random() * 2 - 1) * noiseAmp;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    state.radioPhase += 0.12 + clarity * 0.08;
    state.radioAnimId = requestAnimationFrame(draw);
  };
  draw();
}

freqSlider.addEventListener("input", () => { state.radioFreq = Number(freqSlider.value); updateRadioReadout(); });
modSlider.addEventListener("input", () => { state.radioMod = Number(modSlider.value); updateRadioReadout(); });
document.querySelectorAll("[data-step-freq]").forEach((btn) => {
  btn.addEventListener("click", () => {
    audio.playBlip(620, 0.02, 0.025);
    state.radioFreq = Math.min(108, Math.max(88, Number((state.radioFreq + Number(btn.dataset.stepFreq)).toFixed(1))));
    freqSlider.value = String(state.radioFreq);
    updateRadioReadout();
  });
});
document.querySelectorAll("[data-step-mod]").forEach((btn) => {
  btn.addEventListener("click", () => {
    audio.playBlip(620, 0.02, 0.025);
    state.radioMod = Math.min(100, Math.max(0, state.radioMod + Number(btn.dataset.stepMod)));
    modSlider.value = String(state.radioMod);
    updateRadioReadout();
  });
});
radioLockBtn.addEventListener("click", () => {
  const { signal, strength } = getClosestSignal(state.radioFreq, state.radioMod);
  if (!signal || strength < 85) return;
  audio.playBlip(960, 0.07, 0.05);
  state.foundSignals.add(signal.id);
  sessionStorage.setItem("ful_signals", JSON.stringify(Array.from(state.foundSignals)));
  renderRadioLog();
  updateRadioReadout();
  updateDeskProgress();
});

function renderLoreTab() {
  $("tab-lore").innerHTML = `
    <div class="sec-bar">
      <h2>${STATE_LORE.title}</h2>
      <span class="sec-code">ОБЪЕКТ: ГРК-01 // ГОСУДАРСТВЕННЫЙ РЕЕСТР</span>
    </div>
    <div class="lore-columns">
      <div>
        <div class="term-block-title">ПОЛИТИЧЕСКИЙ КУРС</div>
        <div class="prose-col" style="margin-bottom:18px;"><p>${STATE_LORE.policy}</p></div>
        <div class="term-block-title">ПРЕДЫСТОРИЯ КОМПЛЕКСА</div>
        <div class="prose-col">${STATE_LORE.history.map((p) => `<p>${p}</p>`).join("")}</div>
      </div>
      <aside class="leader-dossier">
        <div class="term-block-title">ГЛАВА ГОСАППАРАТА</div>
        <div class="leader-head">
          <img src="assets/emblem.png" alt="Герб ФУЛ" onerror="this.style.display='none'">
          <div>
            <div class="leader-name">${STATE_LORE.leader.name}</div>
            <div class="leader-sub">${STATE_LORE.leader.rank}</div>
          </div>
        </div>
        <p>${STATE_LORE.leader.note}</p>
      </aside>
    </div>
    <div class="term-block-title">ЧЕТЫРЕ НАПРАВЛЕНИЯ В КУЛУАРАХ ВЕДОМСТВ</div>
    <table class="vectors-table">
      <tbody>${STATE_LORE.vectors.map((v) => `<tr><td>&gt; ${v.title}</td><td>${v.desc}</td></tr>`).join("")}</tbody>
    </table>`;
}

function renderFactionNav() {
  factionNav.innerHTML = "";
  FACTIONS.forEach((faction, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item" + (index === state.activeFaction ? " active" : "");
    btn.innerHTML = `<span class="nav-item-top"><span>${faction.numeral}.</span><span>${faction.name}</span></span><span class="nav-item-sub">${faction.subtitle}</span>`;
    btn.addEventListener("click", () => selectFaction(index));
    factionNav.appendChild(btn);
  });
}

function renderFactionDossier(index) {
  const f = FACTIONS[index];
  dossierContent.innerHTML = `
    <div class="sec-bar">
      <h2>${f.numeral}. ${f.name}</h2>
      <span class="sec-code">${f.code} // ${f.subtitle.toUpperCase()}</span>
    </div>
    <table class="meta-table">
      <tbody>
        <tr><th>ИДЕОЛОГИЯ</th><td>${f.ideology}</td></tr>
        <tr><th>СТОРОННИКИ</th><td>${f.supporters}</td></tr>
      </tbody>
    </table>
    <div class="term-block-title">ИСТОРИЯ ОБЪЕДИНЕНИЯ</div>
    <div class="prose-col" style="margin-bottom:20px;">${f.history.map((p) => `<p>${p}</p>`).join("")}</div>
    <div class="term-block-title">ПРОГРАММНЫЕ ЦЕЛИ</div>
    <ul class="goals-list">${f.goals.map((g) => `<li>${g}</li>`).join("")}</ul>
    <div class="slogan-strip"><span>ОФИЦИАЛЬНЫЙ ЛОЗУНГ</span><strong>${f.slogan}</strong></div>`;
}

function selectFaction(index) {
  state.activeFaction = index;
  audio.playBlip();
  renderFactionNav();
  renderFactionDossier(index);
}

function renderPopulationTab() {
  const total = POPULATION_DATA.reduce((s, i) => s + i.count, 0);
  $("tab-population").innerHTML = `
    <div class="sec-bar">
      <h2>Численность комплекса: ${total} человек</h2>
      <span class="sec-code">УЧЁТ МВД И МИНЭКОНОМИКИ</span>
    </div>
    <div class="pop-split">
      <div>
        <div class="term-block-title">РАСПРЕДЕЛЕНИЕ ПО КАТЕГОРИЯМ</div>
        ${POPULATION_DATA.map((item) => {
          const pct = Math.round((item.count / total) * 100);
          return `<div class="pop-row"><div class="pop-row-head"><span>${item.label}</span><strong>${item.count} чел. (${pct}%)</strong></div><div class="pop-bar"><div class="pop-bar-fill" style="width:${Math.max(pct * 3.1, 8)}%"></div></div></div>`;
        }).join("")}
      </div>
      <div>
        <div class="term-block-title">ПОДСИСТЕМЫ ГРК-01</div>
        <table class="sys-table"><tbody>
          ${BUNKER_SYSTEMS.map((s) => `<tr><td><strong>${s.name}</strong><span class="sys-note">${s.note}</span></td><td class="sys-state">[${s.state}]</td></tr>`).join("")}
        </tbody></table>
      </div>
    </div>`;
}

function renderMinistriesTab() {
  $("tab-ministries").innerHTML = `
    <div class="sec-bar">
      <h2>Сохранившиеся ведомства Ларвинии</h2>
      <span class="sec-code">СТРУКТУРА ГОСУДАРСТВЕННОГО АППАРАТА</span>
    </div>
    <table class="ministries-table">
      <thead><tr><th>№</th><th>ВЕДОМСТВО</th><th>ЗОНА ОТВЕТСТВЕННОСТИ</th><th>СОСТАВ / БАЗА</th></tr></thead>
      <tbody>${MINISTRIES.map((m) => `<tr><td><strong>${m.code}</strong></td><td><strong>${m.name}</strong></td><td>${m.role}</td><td>${m.staff}</td></tr>`).join("")}</tbody>
    </table>`;
}

function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function randomNoise(len) {
  const chars = "!@#$%^&*_+-=;:'\",./?|\\";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initRobcoHack() {
  const chosenWords = shuffle(HACK_WORD_POOL).slice(0, 10);
  const target = chosenWords[Math.floor(Math.random() * chosenWords.length)];
  const totalLines = 28;
  const lineWidth = 12;
  const idxPool = shuffle(Array.from({ length: totalLines }, (_, i) => i));
  const wordLines = new Map();
  chosenWords.forEach((w, i) => wordLines.set(idxPool[i], w));

  const pairs = [["(", ")"], ["[", "]"], ["{", "}"], ["<", ">"]];
  const bracketLines = new Map();
  for (let i = 10; i < 16; i++) {
    const pair = pairs[i % pairs.length];
    bracketLines.set(idxPool[i], { id: `br-${i}`, text: pair[0] + randomNoise(1 + Math.floor(Math.random() * 3)) + pair[1] });
  }

  const rows = [];
  for (let i = 0; i < totalLines; i++) {
    const addr = "0x" + (0xf840 + i * 12).toString(16).toUpperCase();
    const tokens = [];
    if (wordLines.has(i)) {
      const w = wordLines.get(i);
      const off = Math.floor(Math.random() * (lineWidth - w.length + 1));
      if (off > 0) tokens.push({ type: "noise", text: randomNoise(off) });
      tokens.push({ type: "word", text: w, id: w });
      if (lineWidth - off - w.length > 0) tokens.push({ type: "noise", text: randomNoise(lineWidth - off - w.length) });
    } else if (bracketLines.has(i)) {
      const br = bracketLines.get(i);
      const off = Math.floor(Math.random() * (lineWidth - br.text.length + 1));
      if (off > 0) tokens.push({ type: "noise", text: randomNoise(off) });
      tokens.push({ type: "bracket", text: br.text, id: br.id });
      if (lineWidth - off - br.text.length > 0) tokens.push({ type: "noise", text: randomNoise(lineWidth - off - br.text.length) });
    } else {
      tokens.push({ type: "noise", text: randomNoise(lineWidth) });
    }
    rows.push({ addr, tokens });
  }

  state.hack = {
    rows,
    words: chosenWords,
    target,
    attempts: 4,
    locked: false,
    usedWords: new Set(),
    usedBrackets: new Set(),
    logs: ["> ТРЕБУЕТСЯ ПАРОЛЬ СЕКТОРА ОМЕГА.", "> ДЛИНА КЛЮЧА: 7 СИМВОЛОВ.", "> ИЩИТЕ ПАРНЫЕ СКОБКИ В ДАМПЕ."]
  };
}

function countLikeness(a, b) {
  let n = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] === b[i]) n += 1;
  return n;
}

function renderClassifiedTab() {
  const el = $("tab-classified");

  if (state.classifiedUnlocked) {
    el.innerHTML = `
      <div class="sec-bar">
        <h2>Сектор «Омега» — доступ открыт</h2>
        <span class="sec-code">${state.isValentine ? "ДОПУСК ПРЕДСЕДАТЕЛЯ // D4C" : "ГРИФ: ОСОБОЙ ВАЖНОСТИ"}</span>
      </div>
      <div class="secret-list">
        ${CLASSIFIED_FILES.map((f) => `<article class="secret-entry"><div class="secret-meta">${f.tag}</div><h4>${f.title}</h4>${f.paragraphs.map((p) => `<p>${p}</p>`).join("")}</article>`).join("")}
      </div>`;
    return;
  }

  if (!state.hack.rows.length) initRobcoHack();

  const renderCol = (slice) =>
    slice.map((row) => {
      const inner = row.tokens.map((tok) => {
        if (tok.type === "noise") return `<span>${escapeHtml(tok.text)}</span>`;
        if (tok.type === "word") {
          const used = state.hack.usedWords.has(tok.id);
          return `<span class="${used ? "mem-tok is-used" : "mem-tok"}" data-word="${tok.id}">${escapeHtml(used ? "......." : tok.text)}</span>`;
        }
        const used = state.hack.usedBrackets.has(tok.id);
        return `<span class="${used ? "mem-tok is-used" : "mem-tok"}" data-bracket="${tok.id}" data-btext="${escapeHtml(tok.text)}">${escapeHtml(tok.text)}</span>`;
      }).join("");
      return `<div class="mem-line"><span class="mem-addr">${row.addr}</span>${inner}</div>`;
    }).join("");

  const blocks = "■ ".repeat(state.hack.attempts).trim() || "ЗАБЛОКИРОВАНО";
  el.innerHTML = `
    <div class="sec-bar">
      <h2>Терминал спецдоступа «Омега»</h2>
      <span class="sec-code">ПРОТОКОЛ ЗАЩИТЫ LARVINIA-OS</span>
    </div>
    <div class="robco-header">
      <span>ВВЕДИТЕ ПАРОЛЬ:</span>
      <strong>ПОПЫТОК ОСТАЛОСЬ (${state.hack.attempts}): ${blocks}</strong>
    </div>
    <div class="robco-layout">
      <div class="mem-dump-wrap">
        <div>${renderCol(state.hack.rows.slice(0, 14))}</div>
        <div>${renderCol(state.hack.rows.slice(14, 28))}</div>
      </div>
      <div class="robco-side">
        <div class="robco-log">${state.hack.logs.map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div>
        ${state.hack.locked ? `<button id="hack-reset-btn" type="button" class="floor-btn">[ПЕРЕЗАГРУЗИТЬ ЗАЩИТУ]</button>` : ""}
        <div id="robco-prompt" class="robco-prompt">&gt; _</div>
      </div>
    </div>`;

  const promptEl = $("robco-prompt");

  el.querySelectorAll("[data-word]").forEach((node) => {
    const word = node.dataset.word;
    if (state.hack.usedWords.has(word) || state.hack.locked) return;
    node.addEventListener("mouseenter", () => { audio.playBlip(920, 0.014, 0.015); promptEl.textContent = `> ${word}`; });
    node.addEventListener("mouseleave", () => { promptEl.textContent = "> _"; });
    node.addEventListener("click", () => handleWordAttempt(word));
  });

  el.querySelectorAll("[data-bracket]").forEach((node) => {
    const { bracket, btext } = node.dataset;
    if (state.hack.usedBrackets.has(bracket) || state.hack.locked) return;
    node.addEventListener("mouseenter", () => { audio.playBlip(1050, 0.014, 0.015); promptEl.textContent = `> ${btext}`; });
    node.addEventListener("mouseleave", () => { promptEl.textContent = "> _"; });
    node.addEventListener("click", () => handleBracketBonus(bracket, btext));
  });

  const resetBtn = $("hack-reset-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      audio.playBlip(500);
      initRobcoHack();
      renderClassifiedTab();
    });
  }
}

function handleWordAttempt(word) {
  if (state.hack.locked || state.hack.usedWords.has(word)) return;
  state.hack.usedWords.add(word);
  if (word === state.hack.target) {
    audio.playBlip(980, 0.09, 0.06);
    state.classifiedUnlocked = true;
    sessionStorage.setItem("ful_classified_ok", "1");
    updateDeskProgress();
    renderClassifiedTab();
    return;
  }
  audio.playBlip(240, 0.08, 0.05);
  state.hack.attempts -= 1;
  state.hack.logs.unshift(`> СОВПАДЕНИЙ: ${countLikeness(word, state.hack.target)}/7`);
  state.hack.logs.unshift(`> ${word} — ОТКАЗ.`);
  if (state.hack.attempts <= 0) {
    state.hack.locked = true;
    state.hack.logs.unshift("> ДОСТУП ЗАБЛОКИРОВАН.");
  }
  renderClassifiedTab();
}

function handleBracketBonus(id, label) {
  if (state.hack.locked || state.hack.usedBrackets.has(id)) return;
  state.hack.usedBrackets.add(id);
  audio.playBlip(860, 0.05, 0.045);
  if (state.hack.attempts < 4 && Math.random() < 0.35) {
    state.hack.attempts = 4;
    state.hack.logs.unshift(`> ${label} ПОПЫТКИ ВОССТАНОВЛЕНЫ.`);
  } else {
    const duds = state.hack.words.filter((w) => w !== state.hack.target && !state.hack.usedWords.has(w));
    if (duds.length > 0) {
      state.hack.usedWords.add(duds[Math.floor(Math.random() * duds.length)]);
      state.hack.logs.unshift(`> ${label} ЛОЖНЫЙ ПАРОЛЬ УДАЛЁН.`);
    } else {
      state.hack.logs.unshift(`> ${label} БЕЗ ЭФФЕКТА.`);
    }
  }
  renderClassifiedTab();
}

function switchTab(tabId) {
  state.activeTab = tabId;
  audio.playBlip();
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.toggle("active", panel.id === `tab-${tabId}`));
  if (tabId === "map") activateBunkerMap3D();
  else if (bunkerMap3D) bunkerMap3D.stop();
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

themeToggle.addEventListener("click", () => {
  audio.playBlip();
  const list = getAvailableThemes();
  state.themeIndex = (state.themeIndex + 1) % list.length;
  applyCurrentTheme();
});

deskMusicBtn.addEventListener("click", () => {
  state.musicEnabled = !state.musicEnabled;
  audio.playSwitch();
  if (state.musicEnabled && state.soundEnabled) audio.startMusic();
  else audio.stopMusic();
  syncHudButtons();
});

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  if (!state.soundEnabled) {
    audio.stopAmbient();
    audio.stopRadioNoise();
    audio.stopMusic();
  } else {
    audio.playBlip();
    if (!deskScreen.classList.contains("hidden")) audio.startAmbient();
    if (state.musicEnabled) audio.startMusic();
    if (state.activeView === "radio") {
      audio.startRadioNoise();
      audio.updateRadioClarity(getClosestSignal(state.radioFreq, state.radioMod).strength);
    }
  }
  syncHudButtons();
}

soundToggle.addEventListener("click", toggleSound);
deskSoundBtn.addEventListener("click", toggleSound);
deskLampBtn.addEventListener("click", toggleLamp);

deskAmbientBtn.addEventListener("click", () => {
  state.ambientEnabled = !state.ambientEnabled;
  audio.playSwitch();
  if (state.ambientEnabled && state.soundEnabled) audio.startAmbient();
  else audio.stopAmbient();
  syncHudButtons();
});

deskExitBtn.addEventListener("click", () => {
  audio.playBlip(420);
  closeAllViews();
  clearOverloadBodyFx();
  audio.stopAmbient();
  audio.stopMusic();
  if (deskScene) deskScene.stop();
  sessionStorage.removeItem("ful_agent_name");
  state.isStamped = false;
  state.isValentine = false;
  state.musicEnabled = false;
  deskScreen.classList.add("hidden");
  gateScreen.classList.remove("hidden");
  nameInput.disabled = false;
  nameInput.value = "";
  liveSignature.textContent = "\u00A0";
  updateStampVisualForName("");
  stampDropzone.classList.remove("is-stamped", "is-over");
  returnStampToDock();
  gateStatus.textContent = "Впишите имя и перетащите печать на поле «М. П.» (или нажмите на него на телефоне).";
  gateStatus.className = "gate-status";
  syncHudButtons();
  nameInput.focus();
});

const SHORTCUTS = {
  "1": "terminal",
  "2": "shelter",
  "3": "reactor",
  "4": "dispatches",
  "5": "charter",
  "6": "notebook",
  "7": "radio"
};

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.activeView && !state.exploded) {
    audio.playBlip(460);
    closeAllViews();
    return;
  }
  if (!state.activeView && !deskScreen.classList.contains("hidden") && SHORTCUTS[event.key]) {
    deskScene?.focusAndOpen(SHORTCUTS[event.key]);
    return;
  }
  if (state.activeView === "terminal" && state.activeTab === "factions") {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectFaction((state.activeFaction + 1) % FACTIONS.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectFaction((state.activeFaction - 1 + FACTIONS.length) % FACTIONS.length);
    }
  }
});

function updateClocks() {
  const s = new Date().toTimeString().slice(0, 8);
  deskClock.textContent = s;
  termClock.textContent = s;
}
updateClocks();
setInterval(updateClocks, 1000);
syncHudButtons();

const savedName = sessionStorage.getItem("ful_agent_name");
if (savedName) enterDesk(savedName);