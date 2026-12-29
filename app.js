import {
  STATE_LORE,
  BUNKER_FLOORS,
  CHARTER_CHAPTERS,
  NOTEBOOK_ENTRIES,
  RADIO_SIGNALS,
  POPULATION_DATA,
  BUNKER_SYSTEMS,
  MINISTRIES,
  FACTIONS,
  CLASSIFIED_FILES,
  HACK_WORD_POOL
} from "./data.js";
import { CrtShaderOverlay } from "./shaders.js";
import { DeskScene3D, BunkerMap3D } from "./scene3d.js";

const THEMES = [
  { id: "green", label: "ЛЮМИНОФОР: ЗЕЛЁНЫЙ" },
  { id: "amber", label: "ЛЮМИНОФОР: ЯНТАРЬ" },
  { id: "white", label: "ЛЮМИНОФОР: АРХИВ" }
];

const state = {
  agentName: "",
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
  lampOn: true,
  isStamped: false,
  bootedOnce: false,
  classifiedUnlocked: sessionStorage.getItem("ful_classified_ok") === "1",
  foundSignals: new Set(JSON.parse(sessionStorage.getItem("ful_signals") || "[]")),
  radioFreq: 95.0,
  radioMod: 50,
  radioAnimId: null,
  radioPhase: 0,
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

class BunkerAudio {
  constructor() {
    this.ctx = null;
    this.ambientNodes = null;
    this.radioStatic = null;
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
    humGain.gain.value = 0.028;

    const subOsc = ctx.createOscillator();
    subOsc.type = "triangle";
    subOsc.frequency.value = 108;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.008;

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
    ventGain.gain.value = 0.032;

    humOsc.connect(humGain).connect(ctx.destination);
    subOsc.connect(subGain).connect(ctx.destination);
    ventSrc.connect(ventFilter).connect(ventGain).connect(ctx.destination);

    humOsc.start();
    subOsc.start();
    ventSrc.start();

    this.ambientNodes = { humOsc, subOsc, ventSrc };
  }

  stopAmbient() {
    if (!this.ambientNodes) return;
    try {
      this.ambientNodes.humOsc.stop();
      this.ambientNodes.subOsc.stop();
      this.ambientNodes.ventSrc.stop();
    } catch (_) {}
    this.ambientNodes = null;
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
    toneGain.gain.value = 0.0;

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
    gain.gain.setValueAtTime(0.52, now);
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
    nGain.gain.setValueAtTime(0.36, now);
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

const gateScreen = document.getElementById("gate-screen");
const deskScreen = document.getElementById("desk-screen");
const desk3dMount = document.getElementById("desk-3d-mount");
const paperSheet = document.getElementById("paper-sheet");
const nameInput = document.getElementById("agent-name");
const liveSignature = document.getElementById("live-signature");
const stampDropzone = document.getElementById("stamp-dropzone");
const draggableStamp = document.getElementById("draggable-stamp");
const stampDock = document.getElementById("stamp-dock");
const gateStatus = document.getElementById("gate-status");
const bootOverlay = document.getElementById("boot-overlay");
const bootLog = document.getElementById("boot-log");

const deskUserChip = document.getElementById("desk-user-chip");
const deskClock = document.getElementById("desk-clock");
const deskLampBtn = document.getElementById("desk-lamp-btn");
const deskAmbientBtn = document.getElementById("desk-ambient-btn");
const deskSoundBtn = document.getElementById("desk-sound-btn");
const deskExitBtn = document.getElementById("desk-exit-btn");
const deskHoverPrompt = document.getElementById("desk-hover-prompt");
const deskOmegaStatus = document.getElementById("desk-omega-status");
const deskSignalsStatus = document.getElementById("desk-signals-status");

const terminalView = document.getElementById("terminal-view");
const charterView = document.getElementById("charter-view");
const notebookView = document.getElementById("notebook-view");
const radioView = document.getElementById("radio-view");

const userBadge = document.getElementById("user-badge");
const termClock = document.getElementById("term-clock");
const themeToggle = document.getElementById("theme-toggle");
const soundToggle = document.getElementById("sound-toggle");
const factionNav = document.getElementById("faction-nav");
const dossierContent = document.getElementById("dossier-content");

const mapFloorBtns = document.getElementById("map-floor-btns");
const mapAutoRotateBtn = document.getElementById("map-autorotate-btn");
const mapResetCamBtn = document.getElementById("map-resetcam-btn");
const bunker3dMount = document.getElementById("bunker-3d-mount");
const mapRoomPills = document.getElementById("map-room-pills");
const mapRoomDossier = document.getElementById("map-room-dossier");

const freqSlider = document.getElementById("freq-slider");
const modSlider = document.getElementById("mod-slider");
const radioLockBtn = document.getElementById("radio-lock-btn");
const radioCanvas = document.getElementById("radio-canvas");
const radioFreqReadout = document.getElementById("radio-freq-readout");
const radioModReadout = document.getElementById("radio-mod-readout");
const radioStrengthReadout = document.getElementById("radio-strength-readout");
const radioHint = document.getElementById("radio-hint");
const radioFoundNum = document.getElementById("radio-found-num");
const radioLogList = document.getElementById("radio-log-list");
const nbUserNote = document.getElementById("nb-user-note");
const nbSaveHint = document.getElementById("nb-save-hint");

const crtShader = new CrtShaderOverlay(document.getElementById("crt-glsl-canvas"));
let deskScene = null;
let bunkerMap3D = null;

function syncHudButtons() {
  deskLampBtn.textContent = state.lampOn ? "ЛАМПА: ВКЛ" : "ЛАМПА: ВЫКЛ";
  deskAmbientBtn.textContent = state.ambientEnabled ? "ГУЛ БУНКЕРА: ВКЛ" : "ГУЛ БУНКЕРА: ВЫКЛ";
  deskSoundBtn.textContent = state.soundEnabled ? "ЗВУК: ВКЛ" : "ЗВУК: ВЫКЛ";
  soundToggle.textContent = state.soundEnabled ? "ДИНАМИК: ВКЛ" : "ДИНАМИК: ВЫКЛ";
}

function updateDeskProgress() {
  deskUserChip.textContent = `СОТРУДНИК: ${state.agentName.toUpperCase()}`;
  deskOmegaStatus.textContent = state.classifiedUnlocked ? "ОТКРЫТ" : "ЗАКРЫТ";
  deskSignalsStatus.textContent = `${state.foundSignals.size}/${RADIO_SIGNALS.length}`;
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
  return x >= rect.left - 20 && x <= rect.right + 20 && y >= rect.top - 20 && y <= rect.bottom + 20;
}

function executeStampSequence(agentName) {
  state.isStamped = true;
  nameInput.disabled = true;

  const rect = stampDropzone.getBoundingClientRect();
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

    gateStatus.textContent = "ПЕЧАТЬ ПРИНЯТА. ВХОД В КАБИНЕТ УЧЁТА ГРК-01...";
    gateStatus.className = "gate-status is-ok";
    sessionStorage.setItem("ful_agent_name", agentName);
  }, 85);

  setTimeout(() => returnStampToDock(), 440);
  setTimeout(() => enterDesk(agentName), 860);
}

let dragState = null;

draggableStamp.addEventListener("pointerdown", (event) => {
  if (state.isStamped) return;
  event.preventDefault();
  audio.ensure();
  const rect = draggableStamp.getBoundingClientRect();
  dragState = {
    pointerId: event.pointerId,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top
  };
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
  stampDropzone.classList.toggle(
    "is-over",
    isOverDropzone(x + draggableStamp.offsetWidth / 2, y + draggableStamp.offsetHeight * 0.72)
  );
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

draggableStamp.addEventListener("pointerup", finishDrag);
draggableStamp.addEventListener("pointercancel", finishDrag);
draggableStamp.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    const cleanName = nameInput.value.trim();
    if (!cleanName) {
      gateStatus.textContent = "ОТКАЗ: сначала впишите ФИО в бланк.";
      gateStatus.className = "gate-status is-error";
      nameInput.focus();
      return;
    }
    const rect = draggableStamp.getBoundingClientRect();
    document.body.appendChild(draggableStamp);
    draggableStamp.style.position = "fixed";
    draggableStamp.style.left = `${rect.left}px`;
    draggableStamp.style.top = `${rect.top}px`;
    executeStampSequence(cleanName);
  }
});

nameInput.addEventListener("input", () => {
  const val = nameInput.value.trim();
  liveSignature.textContent = val || "\u00A0";
  if (val) {
    nameInput.classList.remove("input-error");
    gateStatus.textContent = "Бланк заполнен. Перетащите штемпель на поле «М. П.».";
    gateStatus.className = "gate-status";
  }
});

function toggleLamp() {
  state.lampOn = !state.lampOn;
  audio.playSwitch();
  if (deskScene) deskScene.setLamp(state.lampOn);
  syncHudButtons();
}

function enterDesk(agentName) {
  state.agentName = agentName;
  userBadge.textContent = `СЕССИЯ: ${agentName.toUpperCase()}`;
  gateScreen.classList.add("hidden");
  deskScreen.classList.remove("hidden");
  updateDeskProgress();
  syncHudButtons();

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
  deskScene.setLamp(state.lampOn);
  deskScene.resetCamera();
  deskScene.start();
  audio.startAmbient();
}

function closeAllViews() {
  if (state.radioAnimId) {
    cancelAnimationFrame(state.radioAnimId);
    state.radioAnimId = null;
  }
  audio.stopRadioNoise();
  crtShader.stop();
  if (bunkerMap3D) bunkerMap3D.stop();

  terminalView.classList.add("hidden");
  charterView.classList.add("hidden");
  notebookView.classList.add("hidden");
  radioView.classList.add("hidden");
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
    "LARVINIA-OS v4.2 // ЗАПУСК ТЕРМИНАЛА ЛРВ-57",
    "ИНИЦИАЛИЗАЦИЯ GLSL КИНЕСКОПА .................. [OK]",
    `ПОЛЬЗОВАТЕЛЬ: ${state.agentName.toUpperCase()}`,
    "ЗАГРУЗКА 3D-МОДЕЛИ ГРК-01 (5 ЯРУСОВ / 20 СЕКТ.) [OK]",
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
  if (state.radioAnimId) {
    cancelAnimationFrame(state.radioAnimId);
    state.radioAnimId = null;
  }
  audio.stopRadioNoise();
  crtShader.stop();
  if (bunkerMap3D) bunkerMap3D.stop();
  if (deskScene) deskScene.stop();

  terminalView.classList.add("hidden");
  charterView.classList.add("hidden");
  notebookView.classList.add("hidden");
  radioView.classList.add("hidden");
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
    crtShader.setTheme(THEMES[state.themeIndex].id);
    crtShader.start();
    if (state.activeTab === "map") activateBunkerMap3D();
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

function findRoomById(roomId) {
  for (const floor of BUNKER_FLOORS) {
    const room = floor.rooms.find((r) => r.id === roomId);
    if (room) return { floor, room };
  }
  return { floor: BUNKER_FLOORS[0], room: BUNKER_FLOORS[0].rooms[0] };
}

function renderMapControls() {
  const buttons = [
    `<button type="button" class="floor-btn ${state.activeFloorFilter === "ALL" ? "active" : ""}" data-fl="ALL">ВСЕ 5 ЯРУСОВ</button>`,
    ...BUNKER_FLOORS.map(
      (fl) =>
        `<button type="button" class="floor-btn ${state.activeFloorFilter === fl.id ? "active" : ""}" data-fl="${fl.id}">${fl.shortLabel}</button>`
    )
  ];
  mapFloorBtns.innerHTML = buttons.join("");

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
      renderMapControls();
      renderMapDossier();
    });
  });

  const visibleFloors =
    state.activeFloorFilter === "ALL"
      ? BUNKER_FLOORS
      : BUNKER_FLOORS.filter((f) => f.id === state.activeFloorFilter);

  mapRoomPills.innerHTML = visibleFloors
    .flatMap((fl) =>
      fl.rooms.map(
        (r) =>
          `<button type="button" class="room-pill ${r.id === state.activeRoomId ? "active" : ""}" data-rm="${r.id}" data-rfl="${fl.id}">[${r.code}] ${r.short}</button>`
      )
    )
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

    <div>
      <div class="term-block-title">НАЗНАЧЕНИЕ СЕКТОРА</div>
      <p class="room-note">${room.desc}</p>
    </div>

    <div>
      <div class="term-block-title">СВОДКА ДЕЖУРНОГО</div>
      <div class="room-log">${room.log}</div>
    </div>
  `;
}

function activateBunkerMap3D() {
  if (!bunkerMap3D) {
    bunkerMap3D = new BunkerMap3D(bunker3dMount, BUNKER_FLOORS, (roomId) => {
      audio.playBlip(790);
      state.activeRoomId = roomId;
      renderMapControls();
      renderMapDossier();
    });
  }
  bunkerMap3D.setTheme(THEMES[state.themeIndex].id);
  bunkerMap3D.setFloorFilter(state.activeFloorFilter);
  const { floor, room } = findRoomById(state.activeRoomId);
  bunkerMap3D.selectRoom(room.id, floor.id);
  renderMapControls();
  renderMapDossier();
  bunkerMap3D.start();
}

mapAutoRotateBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(600);
  const next = !bunkerMap3D.autoRotate;
  bunkerMap3D.setAutoRotate(next);
  mapAutoRotateBtn.classList.toggle("active", next);
  mapAutoRotateBtn.textContent = next ? "АВТОВРАЩЕНИЕ: ВКЛ" : "АВТОВРАЩЕНИЕ: ВЫКЛ";
});

mapResetCamBtn.addEventListener("click", () => {
  if (!bunkerMap3D) return;
  audio.playBlip(600);
  bunkerMap3D.resetCamera();
});

function renderCharter() {
  const nav = document.getElementById("charter-nav");
  const page = document.getElementById("charter-page");

  nav.innerHTML = CHARTER_CHAPTERS.map(
    (ch, idx) =>
      `<button type="button" class="charter-chap-btn ${idx === state.activeCharterIndex ? "active" : ""}" data-chap="${idx}">${ch.num}. ${ch.title}</button>`
  ).join("");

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
      <div class="charter-page-num">${cur.num} ИЗ VI // ВРЕМЕННЫЙ УСТАВ ФУЛ</div>
      <h2>${cur.title}</h2>
    </div>
    ${cur.articles
      .map(
        (a) => `
      <section class="charter-article">
        <h3>${a.head}</h3>
        <p>${a.text}</p>
      </section>`
      )
      .join("")}
    <div class="charter-seal-foot">
      <span>УТВЕРЖДЕНО ГОСУДАРСТВЕННЫМ СОВЕТОМ ГРК-01</span>
      <span>СТР. ${state.activeCharterIndex + 1} / ${CHARTER_CHAPTERS.length}</span>
    </div>
  `;
}

function renderNotebook() {
  const listEl = document.getElementById("nb-entries-list");
  const rightEl = document.getElementById("nb-page-right");

  listEl.innerHTML = NOTEBOOK_ENTRIES.map(
    (e) => `
      <button type="button" class="nb-entry-btn ${e.id === state.activeNoteId ? "active" : ""}" data-note="${e.id}">
        <small>${e.date}</small>
        <strong>${e.title}</strong>
      </button>`
  ).join("");

  listEl.querySelectorAll("[data-note]").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playPaper();
      state.activeNoteId = btn.dataset.note;
      renderNotebook();
    });
  });

  const active = NOTEBOOK_ENTRIES.find((n) => n.id === state.activeNoteId) || NOTEBOOK_ENTRIES[0];
  rightEl.innerHTML = `
    <div class="nb-note-date">${active.date}</div>
    <h3 class="nb-note-title">${active.title}</h3>
    <div class="nb-handwriting">${active.paragraphs.map((p) => `<p>${p}</p>`).join("")}</div>
    <div class="nb-margin-stamp">${active.stamp}</div>
  `;
  nbUserNote.value = localStorage.getItem("ful_user_note") || "";
}

nbUserNote.addEventListener("input", () => {
  localStorage.setItem("ful_user_note", nbUserNote.value);
  nbSaveHint.textContent = "Заметка сохранена.";
});

function getClosestSignal(freq, mod) {
  let bestSignal = null;
  let bestStrength = 0;
  RADIO_SIGNALS.forEach((sig) => {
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

  const canLock = Boolean(signal && strength >= 85);
  radioLockBtn.disabled = !canLock;

  if (canLock) {
    radioHint.textContent = state.foundSignals.has(signal.id)
      ? `Несущая ${signal.freq.toFixed(1)} МГц уже записана в журнал.`
      : "Чёткий приём! Нажмите «ЗАФИКСИРОВАТЬ СИГНАЛ» для расшифровки.";
  } else if (strength >= 28) {
    radioHint.textContent = "Поймана слабая несущая. Подведите частоту и фильтр модуляции.";
  } else {
    radioHint.textContent = "В эфире шум. Медленно ведите ползунок частоты (88.0 — 108.0 МГц).";
  }
}

function renderRadioLog() {
  radioFoundNum.textContent = String(state.foundSignals.size);
  radioLogList.innerHTML = RADIO_SIGNALS.map((sig, idx) => {
    if (!state.foundSignals.has(sig.id)) {
      return `
        <div class="radio-card is-locked">
          <div class="radio-card-head">КАНАЛ #0${idx + 1} // НЕ ПЕРЕХВАЧЕН</div>
          <div>Частота не определена. Ищите несущую в диапазоне 88.0–108.0 МГц.</div>
        </div>`;
    }
    return `
      <div class="radio-card">
        <div class="radio-card-head">${sig.title}</div>
        <div style="font-size:10.5px; opacity:0.78; margin-bottom:5px;">${sig.meta}</div>
        <div>${sig.text}</div>
      </div>`;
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
    for (let x = 0; x < w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += 35) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "#3dff72";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const mid = h / 2;
    const noiseAmp = (1 - clarity) * 44 + 3;
    const waveAmp = 10 + clarity * 46;

    for (let x = 0; x <= w; x += 4) {
      const wave =
        Math.sin(x * 0.045 + state.radioPhase) * waveAmp +
        Math.sin(x * 0.11 - state.radioPhase * 1.4) * (waveAmp * 0.25);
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

freqSlider.addEventListener("input", () => {
  state.radioFreq = Number(freqSlider.value);
  updateRadioReadout();
});
modSlider.addEventListener("input", () => {
  state.radioMod = Number(modSlider.value);
  updateRadioReadout();
});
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
  const el = document.getElementById("tab-lore");
  el.innerHTML = `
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
    </table>
  `;
}

function renderFactionNav() {
  factionNav.innerHTML = "";
  FACTIONS.forEach((faction, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item" + (index === state.activeFaction ? " active" : "");
    btn.innerHTML = `
      <span class="nav-item-top"><span>${faction.numeral}.</span><span>${faction.name}</span></span>
      <span class="nav-item-sub">${faction.subtitle}</span>
    `;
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
    <div class="slogan-strip">
      <span>ОФИЦИАЛЬНЫЙ ЛОЗУНГ</span>
      <strong>${f.slogan}</strong>
    </div>
  `;
}

function selectFaction(index) {
  state.activeFaction = index;
  audio.playBlip();
  renderFactionNav();
  renderFactionDossier(index);
}

function renderPopulationTab() {
  const el = document.getElementById("tab-population");
  const total = POPULATION_DATA.reduce((s, i) => s + i.count, 0);
  el.innerHTML = `
    <div class="sec-bar">
      <h2>Численность комплекса: ${total} человек</h2>
      <span class="sec-code">УЧЁТ МВД И МИНЭКОНОМИКИ</span>
    </div>
    <div class="pop-split">
      <div>
        <div class="term-block-title">РАСПРЕДЕЛЕНИЕ ПО КАТЕГОРИЯМ</div>
        ${POPULATION_DATA.map((item) => {
          const pct = Math.round((item.count / total) * 100);
          return `
            <div class="pop-row">
              <div class="pop-row-head"><span>${item.label}</span><strong>${item.count} чел. (${pct}%)</strong></div>
              <div class="pop-bar"><div class="pop-bar-fill" style="width:${Math.max(pct * 3.1, 8)}%"></div></div>
            </div>`;
        }).join("")}
      </div>
      <div>
        <div class="term-block-title">ПОДСИСТЕМЫ ГРК-01</div>
        <table class="sys-table"><tbody>
          ${BUNKER_SYSTEMS.map(
            (s) => `<tr><td><strong>${s.name}</strong><span class="sys-note">${s.note}</span></td><td class="sys-state">[${s.state}]</td></tr>`
          ).join("")}
        </tbody></table>
      </div>
    </div>
  `;
}

function renderMinistriesTab() {
  const el = document.getElementById("tab-ministries");
  el.innerHTML = `
    <div class="sec-bar">
      <h2>Сохранившиеся ведомства Ларвинии</h2>
      <span class="sec-code">СТРУКТУРА ГОСУДАРСТВЕННОГО АППАРАТА</span>
    </div>
    <table class="ministries-table">
      <thead><tr><th>№</th><th>ВЕДОМСТВО</th><th>ЗОНА ОТВЕТСТВЕННОСТИ</th><th>СОСТАВ / БАЗА</th></tr></thead>
      <tbody>${MINISTRIES.map(
        (m) => `<tr><td><strong>${m.code}</strong></td><td><strong>${m.name}</strong></td><td>${m.role}</td><td>${m.staff}</td></tr>`
      ).join("")}</tbody>
    </table>
  `;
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
  const el = document.getElementById("tab-classified");

  if (state.classifiedUnlocked) {
    el.innerHTML = `
      <div class="sec-bar">
        <h2>Сектор «Омега» — доступ открыт</h2>
        <span class="sec-code">ГРИФ: ОСОБОЙ ВАЖНОСТИ</span>
      </div>
      <div class="secret-list">
        ${CLASSIFIED_FILES.map(
          (f) => `
          <article class="secret-entry">
            <div class="secret-meta">${f.tag}</div>
            <h4>${f.title}</h4>
            ${f.paragraphs.map((p) => `<p>${p}</p>`).join("")}
          </article>`
        ).join("")}
      </div>
    `;
    return;
  }

  if (!state.hack.rows.length) initRobcoHack();

  const renderCol = (slice) =>
    slice
      .map((row) => {
        const inner = row.tokens
          .map((tok) => {
            if (tok.type === "noise") return `<span>${escapeHtml(tok.text)}</span>`;
            if (tok.type === "word") {
              const used = state.hack.usedWords.has(tok.id);
              return `<span class="${used ? "mem-tok is-used" : "mem-tok"}" data-word="${tok.id}">${escapeHtml(used ? "......." : tok.text)}</span>`;
            }
            const used = state.hack.usedBrackets.has(tok.id);
            return `<span class="${used ? "mem-tok is-used" : "mem-tok"}" data-bracket="${tok.id}" data-btext="${escapeHtml(tok.text)}">${escapeHtml(tok.text)}</span>`;
          })
          .join("");
        return `<div class="mem-line"><span class="mem-addr">${row.addr}</span>${inner}</div>`;
      })
      .join("");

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
    </div>
  `;

  const promptEl = document.getElementById("robco-prompt");

  el.querySelectorAll("[data-word]").forEach((node) => {
    const word = node.dataset.word;
    if (state.hack.usedWords.has(word) || state.hack.locked) return;
    node.addEventListener("mouseenter", () => {
      audio.playBlip(920, 0.014, 0.015);
      promptEl.textContent = `> ${word}`;
    });
    node.addEventListener("mouseleave", () => (promptEl.textContent = "> _"));
    node.addEventListener("click", () => handleWordAttempt(word));
  });

  el.querySelectorAll("[data-bracket]").forEach((node) => {
    const { bracket, btext } = node.dataset;
    if (state.hack.usedBrackets.has(bracket) || state.hack.locked) return;
    node.addEventListener("mouseenter", () => {
      audio.playBlip(1050, 0.014, 0.015);
      promptEl.textContent = `> ${btext}`;
    });
    node.addEventListener("mouseleave", () => (promptEl.textContent = "> _"));
    node.addEventListener("click", () => handleBracketBonus(bracket, btext));
  });

  const resetBtn = document.getElementById("hack-reset-btn");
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

  if (tabId === "map") {
    activateBunkerMap3D();
  } else if (bunkerMap3D) {
    bunkerMap3D.stop();
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.tab));
});

themeToggle.addEventListener("click", () => {
  audio.playBlip();
  state.themeIndex = (state.themeIndex + 1) % THEMES.length;
  const cur = THEMES[state.themeIndex];
  if (cur.id === "green") document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", cur.id);

  themeToggle.textContent = cur.label;
  crtShader.setTheme(cur.id);
  if (deskScene) deskScene.setPhosphorTheme(cur.id);
  if (bunkerMap3D) bunkerMap3D.setTheme(cur.id);
});

function toggleSound() {
  state.soundEnabled = !state.soundEnabled;
  if (!state.soundEnabled) {
    audio.stopAmbient();
    audio.stopRadioNoise();
  } else {
    audio.playBlip();
    if (!deskScreen.classList.contains("hidden")) audio.startAmbient();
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
  audio.stopAmbient();
  if (deskScene) deskScene.stop();
  sessionStorage.removeItem("ful_agent_name");
  state.isStamped = false;
  deskScreen.classList.add("hidden");
  gateScreen.classList.remove("hidden");
  nameInput.disabled = false;
  nameInput.value = "";
  liveSignature.textContent = "\u00A0";
  stampDropzone.classList.remove("is-stamped", "is-over");
  returnStampToDock();
  gateStatus.textContent = "Впишите имя в бланк и перетащите печать на поле «М. П.».";
  gateStatus.className = "gate-status";
  nameInput.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.activeView) {
    audio.playBlip(460);
    closeAllViews();
    return;
  }

  if (!state.activeView && !deskScreen.classList.contains("hidden")) {
    if (event.key === "1") deskScene?.focusAndOpen("terminal");
    else if (event.key === "2") deskScene?.focusAndOpen("charter");
    else if (event.key === "3") deskScene?.focusAndOpen("notebook");
    else if (event.key === "4") deskScene?.focusAndOpen("radio");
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
if (savedName) {
  enterDesk(savedName);
}