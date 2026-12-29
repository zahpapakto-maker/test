const SAVE_KEY = "ful_shelter_save_v1";
const TOTAL_STAFF = 235;
const CIVILIANS = 85;

const ROOM_DEFS = [
  {
    id: "reactor",
    code: "4A",
    name: "Энергоузел",
    floor: "Ярус -4",
    resource: "power",
    resLabel: "Энергия",
    baseCap: 45,
    baseOutput: 18,
    cycleSec: 9,
    initStaff: 35,
    desc: "Питает все шесть ярусов ГРК-01."
  },
  {
    id: "water",
    code: "5A",
    name: "Скважина и фильтры",
    floor: "Ярус -5",
    resource: "water",
    resLabel: "Вода",
    baseCap: 40,
    baseOutput: 16,
    cycleSec: 10,
    initStaff: 30,
    desc: "Артезианский контур и очистка воздуха."
  },
  {
    id: "hydro",
    code: "3D",
    name: "Гидропоника и столовая",
    floor: "Ярус -3",
    resource: "food",
    resLabel: "Пайки",
    baseCap: 45,
    baseOutput: 16,
    cycleSec: 10,
    initStaff: 35,
    desc: "Свежая зелень и выдача рационов."
  },
  {
    id: "workshop",
    code: "4C",
    name: "Ремонтные цеха",
    floor: "Ярус -4",
    resource: "parts",
    resLabel: "Детали+",
    baseCap: 45,
    baseOutput: 14,
    cycleSec: 12,
    initStaff: 40,
    desc: "Переработка лома для улучшений и ремонта."
  },
  {
    id: "medbay",
    code: "2C",
    name: "Медицинский блок",
    floor: "Ярус -2",
    resource: "meds",
    resLabel: "Препараты",
    baseCap: 35,
    baseOutput: 4,
    cycleSec: 13,
    initStaff: 20,
    desc: "Стимуляторы, Антирадин и поддержка морали."
  },
  {
    id: "security",
    code: "0A",
    name: "Шлюз-01 и Караул",
    floor: "Ярус 0",
    resource: "defense",
    resLabel: "Защита",
    baseCap: 65,
    baseOutput: 1,
    cycleSec: 15,
    initStaff: 50,
    desc: "Охрана периметра, снижение ЧП и вылазки."
  }
];

const INCIDENT_POOL = [
  {
    roomId: "reactor",
    title: "Сбой клапана теплообменника",
    text: "На ярусе -4 падает давление. Техник уверяет, что успел бы перекрыть вентиль за 5 секунд, если бы время остановилось.",
    drain: { power: 2.4 },
    fixCostParts: 6,
    fixCostMeds: 0,
    rewardText: "Клапан затянут на совесть. Подачу энергии выровняли."
  },
  {
    roomId: "water",
    title: "Засор угольной кассеты",
    text: "В магистраль пошла пыль с верхнего забора. Давление воды и чистота воздуха проседают.",
    drain: { water: 2.2, morale: 0.9 },
    fixCostParts: 5,
    fixCostMeds: 0,
    rewardText: "Кассета заменена, контур фильтрации снова в норме."
  },
  {
    roomId: "hydro",
    title: "Пропавший сэндвич в столовой",
    text: "Кто-то утащил бумажный пакет с обедом дежурного. Половина смены ищет «тихого сотрудника» вместо работы.",
    drain: { food: 1.5, morale: 1.8 },
    fixCostParts: 0,
    fixCostMeds: 1,
    rewardText: "Инцидент замяли дополнительным пайком. Все хотят просто жить спокойно."
  },
  {
    roomId: "workshop",
    title: "Радтараканы у вентиляции",
    text: "Из технического колодца выползли крупные радтараканы и грызут изоляцию станков.",
    drain: { power: 1.4, morale: 1.3 },
    fixCostParts: 4,
    fixCostMeds: 1,
    rewardText: "Решётку заварили, вредителей зачистили."
  },
  {
    roomId: "medbay",
    title: "Странный наконечник стрелы",
    text: "В медблок принесли древний металлический наконечник из старого ящика. У двоих санитаров резко поднялась температура.",
    drain: { morale: 1.4 },
    fixCostParts: 0,
    fixCostMeds: 2,
    rewardText: "Пациенты стабилизированы, артефакт убран в свинцовый контейнер."
  },
  {
    roomId: "security",
    title: "Поток бедствий у Шлюза-01",
    text: "Стоило караулу попытаться отследить старый силуэт на камерах периметра, как заклинило замок и сорвало кабель.",
    drain: { power: 1.6, morale: 1.4 },
    fixCostParts: 7,
    fixCostMeds: 0,
    rewardText: "Камеры перевели в пассивный режим — череда нелепых поломок прекратилась."
  }
];

const EXPEDITION_LOGS = [
  {
    place: "Окрестности посольства в Сциуле",
    parts: [14, 24],
    meds: [2, 5],
    note: "Отряд вынес ящик довоенных реле и пару нетронутых Стимуляторов. Радскорпионов обошли по руинам метро."
  },
  {
    place: "Руины автостроительного завода",
    parts: [18, 30],
    meds: [1, 3],
    note: "Сняли исправные подшипники и сервоприводы с разбитого Протектрона."
  },
  {
    place: "Заброшенный логистический хаб",
    parts: [12, 20],
    meds: [3, 6],
    note: "В уцелевшем медконтейнере нашлись Антирадин и консервы. Рейдеры прошли в двух кварталах южнее."
  },
  {
    place: "Старая телебашня и пригород",
    parts: [16, 26],
    meds: [2, 4],
    note: "Нашли катушки связи и странную старую кассету с подписью «Морио-99.9» — отдали в архив."
  }
];

function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

export class ShelterSimulator {
  constructor(mount, options = {}) {
    this.mount = mount;
    this.onSound = options.onSound || (() => {});
    this.onUpdateProgress = options.onUpdateProgress || (() => {});
    this.isValentineMode = Boolean(options.isValentineMode);
    this.timerId = null;
    this.speed = 1;
    this.state = this._loadState();

    this._handleClick = this._handleClick.bind(this);
    this.mount.addEventListener("click", this._handleClick);
  }

  _defaultState() {
    const rooms = {};
    ROOM_DEFS.forEach((def) => {
      rooms[def.id] = {
        level: 1,
        staff: def.initStaff,
        progress: 25,
        ready: false,
        incident: null,
        rushHeat: 0
      };
    });

    return {
      cycle: 1,
      cycleClock: 0,
      power: 78,
      water: 76,
      food: 74,
      morale: 75,
      parts: 42,
      meds: 8,
      expedition: null,
      d4cCooldown: 0,
      incidentTimer: 26,
      logs: [
        "СИСТЕМА УПРАВЛЕНИЯ ГРК-01 ЗАПУЩЕНА. Штат: 235 сотрудников + 85 гражданских.",
        "Назначайте смены, собирайте выработку и следите за ЧП на шести ярусах."
      ],
      rooms
    };
  }

  _loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return this._defaultState();
      const parsed = JSON.parse(raw);
      const base = this._defaultState();
      return {
        ...base,
        ...parsed,
        rooms: { ...base.rooms, ...(parsed.rooms || {}) }
      };
    } catch (_) {
      return this._defaultState();
    }
  }

  _saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    } catch (_) {}
  }

  setValentineMode(flag) {
    this.isValentineMode = Boolean(flag);
    if (this.timerId) this.render();
  }

  getSummary() {
    const avg = Math.round(
      (this.state.power + this.state.water + this.state.food + this.state.morale) / 4
    );
    return { cycle: this.state.cycle, avg };
  }

  _assignedStaffTotal() {
    const inRooms = Object.values(this.state.rooms).reduce((s, r) => s + r.staff, 0);
    const onRaid = this.state.expedition ? this.state.expedition.squad : 0;
    return inRooms + onRaid;
  }

  _freeStaff() {
    return Math.max(0, TOTAL_STAFF - this._assignedStaffTotal());
  }

  _roomCapacity(def, room) {
    return def.baseCap + (room.level - 1) * 15;
  }

  _upgradeCost(room) {
    return room.level === 1 ? 30 : room.level === 2 ? 65 : null;
  }

  _rushRisk(room) {
    const secStaff = this.state.rooms.security.staff;
    const secBonus = Math.floor(secStaff / 10) * 2;
    return clamp(18 + room.rushHeat * 14 - secBonus, 10, 78);
  }

  _pushLog(text) {
    this.state.logs.unshift(`[ЦИКЛ ${this.state.cycle}] ${text}`);
    if (this.state.logs.length > 18) this.state.logs.length = 18;
  }

  _collectRoom(roomId, silent = false) {
    const def = ROOM_DEFS.find((d) => d.id === roomId);
    const room = this.state.rooms[roomId];
    if (!def || !room || !room.ready) return false;

    const eff = 0.65 + (room.staff / this._roomCapacity(def, room)) * 0.75;
    const lvlMult = 1 + (room.level - 1) * 0.42;
    const amount = Math.max(1, Math.round(def.baseOutput * eff * lvlMult));

    if (def.resource === "power") this.state.power = clamp(this.state.power + amount, 0, 100);
    else if (def.resource === "water") this.state.water = clamp(this.state.water + amount, 0, 100);
    else if (def.resource === "food") this.state.food = clamp(this.state.food + amount, 0, 100);
    else if (def.resource === "parts") this.state.parts += amount;
    else if (def.resource === "meds") {
      this.state.meds += amount;
      this.state.morale = clamp(this.state.morale + 5, 0, 100);
    } else if (def.resource === "defense") {
      this.state.morale = clamp(this.state.morale + 4, 0, 100);
      this.state.parts += 4;
    }

    room.ready = false;
    room.progress = 0;
    room.rushHeat = Math.max(0, room.rushHeat - 1);

    if (!silent) {
      this.onSound("collect");
      this._pushLog(`${def.name}: получено +${amount} (${def.resLabel}).`);
      this._saveState();
      this.render();
    }
    return true;
  }

  _collectAll() {
    let count = 0;
    ROOM_DEFS.forEach((def) => {
      if (this._collectRoom(def.id, true)) count += 1;
    });
    if (count > 0) {
      this.onSound("collect");
      this._pushLog(`Собрана выработка с отсеков: ${count}.`);
      this._saveState();
      this.render();
    }
  }

  _adjustStaff(roomId, delta) {
    const def = ROOM_DEFS.find((d) => d.id === roomId);
    const room = this.state.rooms[roomId];
    if (!def || !room) return;

    const cap = this._roomCapacity(def, room);
    if (delta > 0) {
      const add = Math.min(delta, this._freeStaff(), cap - room.staff);
      if (add <= 0) return;
      room.staff += add;
    } else {
      const sub = Math.min(-delta, room.staff);
      if (sub <= 0) return;
      room.staff -= sub;
    }

    this.onSound("click");
    this._saveState();
    this.render();
  }

  _upgradeRoom(roomId) {
    const def = ROOM_DEFS.find((d) => d.id === roomId);
    const room = this.state.rooms[roomId];
    if (!def || !room) return;
    const cost = this._upgradeCost(room);
    if (!cost || this.state.parts < cost) {
      this.onSound("error");
      return;
    }

    this.state.parts -= cost;
    room.level += 1;
    this.onSound("upgrade");
    this._pushLog(`${def.name} модернизирован до УР. ${room.level} (потрачено ${cost} дет.).`);
    this._saveState();
    this.render();
  }

  _rushRoom(roomId) {
    const def = ROOM_DEFS.find((d) => d.id === roomId);
    const room = this.state.rooms[roomId];
    if (!def || !room || room.incident || room.staff <= 0) return;

    const risk = this._rushRisk(room);
    room.rushHeat += 1;

    if (Math.random() * 100 < risk) {
      this._triggerIncident(roomId);
      this.onSound("alarm");
    } else {
      room.progress = 100;
      room.ready = true;
      this._collectRoom(roomId, true);
      this.state.parts += 3;
      this.onSound("collect");
      if (roomId === "reactor" && Math.random() < 0.35) {
        this._pushLog("УСКОРЕНИЕ УДАЧНО: инженер настроил турбины по «золотому вращению» (+3 дет.).");
      } else {
        this._pushLog(`УСКОРЕНИЕ УДАЧНО (${def.name}): мгновенный выпуск и бонус +3 дет.`);
      }
    }

    this._saveState();
    this.render();
  }

  _triggerIncident(forcedRoomId = null) {
    const candidates = INCIDENT_POOL.filter((inc) => {
      const r = this.state.rooms[inc.roomId];
      if (!r || r.incident) return false;
      return forcedRoomId ? inc.roomId === forcedRoomId : true;
    });
    if (!candidates.length) return;

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    this.state.rooms[chosen.roomId].incident = { ...chosen };
    this._pushLog(`ТРЕВОГА [${chosen.title.toUpperCase()}]: ${chosen.text}`);
  }

  _resolveIncident(roomId) {
    const room = this.state.rooms[roomId];
    if (!room || !room.incident) return;
    const inc = room.incident;

    if (this.state.parts < inc.fixCostParts || this.state.meds < inc.fixCostMeds) {
      this.onSound("error");
      this._pushLog(`Не хватает ресурсов для устранения ЧП (${inc.fixCostParts} дет., ${inc.fixCostMeds} преп.).`);
      this.render();
      return;
    }

    this.state.parts -= inc.fixCostParts;
    this.state.meds -= inc.fixCostMeds;
    this.state.morale = clamp(this.state.morale + 4, 0, 100);
    this._pushLog(`УСТРАНЕНО: ${inc.rewardText}`);
    room.incident = null;

    this.onSound("collect");
    this._saveState();
    this.render();
  }

  _startExpedition() {
    if (this.state.expedition) return;
    const secRoom = this.state.rooms.security;
    const squad = 10;
    if (secRoom.staff < squad + 10) {
      this.onSound("error");
      this._pushLog("Для вылазки нужно минимум 20 бойцов в Шлюзе-01 (10 уйдут в рейд, 10 останутся на КПП).");
      this.render();
      return;
    }

    secRoom.staff -= squad;
    const route = EXPEDITION_LOGS[Math.floor(Math.random() * EXPEDITION_LOGS.length)];
    this.state.expedition = {
      squad,
      place: route.place,
      partsRange: route.parts,
      medsRange: route.meds,
      note: route.note,
      remaining: 24,
      total: 24
    };

    this.onSound("switch");
    this._pushLog(`ШЛЮЗ-01 ОТКРЫТ: отряд (${squad} чел.) ушёл в сектор «${route.place}».`);
    this._saveState();
    this.render();
  }

  _triggerValentineProtocol() {
    if (!this.isValentineMode || this.state.d4cCooldown > 0) return;
    this.state.power = clamp(this.state.power + 18, 0, 100);
    this.state.water = clamp(this.state.water + 18, 0, 100);
    this.state.food = clamp(this.state.food + 18, 0, 100);
    this.state.morale = clamp(this.state.morale + 20, 0, 100);
    this.state.parts += 20;
    this.state.d4cCooldown = 45;
    Object.values(this.state.rooms).forEach((r) => { r.incident = null; });
    this.onSound("upgrade");
    this._pushLog("ПРОТОКОЛ D4C: подтянуты чистые резервы из соседнего контура (+18% ресурсам, +20 дет., все ЧП сняты).");
    this._saveState();
    this.render();
  }

  _tick(dtSec) {
    if (this.speed === 0) return;
    const step = dtSec * this.speed;
    let needsFullRender = false;

    this.state.cycleClock += step;
    if (this.state.cycleClock >= 15) {
      this.state.cycleClock -= 15;
      this.state.cycle += 1;
      needsFullRender = true;
    }

    if (this.state.d4cCooldown > 0) {
      this.state.d4cCooldown = Math.max(0, this.state.d4cCooldown - step);
    }

    const totalLevels = Object.values(this.state.rooms).reduce((s, r) => s + r.level, 0);
    this.state.power = clamp(this.state.power - (0.34 + totalLevels * 0.04) * step, 0, 100);
    this.state.water = clamp(this.state.water - 0.38 * step, 0, 100);
    this.state.food = clamp(this.state.food - 0.36 * step, 0, 100);

    const lowCount = [this.state.power, this.state.water, this.state.food].filter((v) => v < 25).length;
    if (lowCount > 0) {
      this.state.morale = clamp(this.state.morale - lowCount * 0.45 * step, 0, 100);
    } else if (this.state.power > 65 && this.state.water > 65 && this.state.food > 65) {
      this.state.morale = clamp(this.state.morale + 0.14 * step, 0, 100);
    }

    ROOM_DEFS.forEach((def) => {
      const room = this.state.rooms[def.id];
      if (room.incident) {
        const d = room.incident.drain;
        if (d.power) this.state.power = clamp(this.state.power - d.power * step, 0, 100);
        if (d.water) this.state.water = clamp(this.state.water - d.water * step, 0, 100);
        if (d.food) this.state.food = clamp(this.state.food - d.food * step, 0, 100);
        if (d.morale) this.state.morale = clamp(this.state.morale - d.morale * step, 0, 100);
        return;
      }

      if (room.ready || room.staff <= 0) return;
      const cap = this._roomCapacity(def, room);
      const speedFactor = (0.35 + (room.staff / cap) * 0.95) * (0.7 + (this.state.morale / 100) * 0.45);
      const powerPenalty = def.id !== "reactor" && this.state.power < 15 ? 0.35 : 1;
      room.progress = Math.min(100, room.progress + (100 / def.cycleSec) * speedFactor * powerPenalty * step);

      if (room.progress >= 100) {
        room.ready = true;
        needsFullRender = true;
      }
    });

    if (this.state.expedition) {
      this.state.expedition.remaining -= step;
      if (this.state.expedition.remaining <= 0) {
        const exp = this.state.expedition;
        const foundParts = randInt(exp.partsRange[0], exp.partsRange[1]);
        const foundMeds = randInt(exp.medsRange[0], exp.medsRange[1]);
        this.state.parts += foundParts;
        this.state.meds += foundMeds;
        this.state.rooms.security.staff += exp.squad;
        this._pushLog(`ВЫЛАЗКА ЗАВЕРШЕНА (${exp.place}): +${foundParts} дет., +${foundMeds} преп. ${exp.note}`);
        this.state.expedition = null;
        this.onSound("collect");
        needsFullRender = true;
      }
    }

    this.state.incidentTimer -= step;
    if (this.state.incidentTimer <= 0) {
      const secStaff = this.state.rooms.security.staff;
      this.state.incidentTimer = randInt(24, 38) + Math.floor(secStaff / 15) * 3;
      const activeIncidents = Object.values(this.state.rooms).filter((r) => r.incident).length;
      if (activeIncidents < 2) {
        this._triggerIncident();
        this.onSound("alarm");
        needsFullRender = true;
      }
    }

    this._saveState();
    this.onUpdateProgress(this.getSummary());

    if (needsFullRender) this.render();
    else this._updateLiveBars();
  }

  _updateLiveBars() {
    const meters = [
      ["power", this.state.power],
      ["water", this.state.water],
      ["food", this.state.food],
      ["morale", this.state.morale]
    ];
    meters.forEach(([key, val]) => {
      const rounded = Math.round(val);
      const valEl = this.mount.querySelector(`[data-sh-val="${key}"]`);
      const barEl = this.mount.querySelector(`[data-sh-bar="${key}"]`);
      if (valEl) valEl.textContent = `${rounded}%`;
      if (barEl) {
        barEl.style.width = `${rounded}%`;
        barEl.classList.toggle("is-low", rounded < 30);
      }
    });

    ROOM_DEFS.forEach((def) => {
      const room = this.state.rooms[def.id];
      const pEl = this.mount.querySelector(`[data-sh-prog="${def.id}"]`);
      if (pEl) pEl.style.width = `${Math.round(room.progress)}%`;
    });

    const expEl = this.mount.querySelector("[data-sh-exp]");
    if (expEl && this.state.expedition) {
      expEl.textContent = `В ПУТИ: ${Math.ceil(this.state.expedition.remaining)} СЕК.`;
    }
  }

  _handleClick(event) {
    const btn = event.target.closest("[data-sh-act]");
    if (!btn) return;
    const act = btn.dataset.shAct;
    const roomId = btn.dataset.shRoom;

    if (act === "speed") {
      this.speed = Number(btn.dataset.shSpeed);
      this.onSound("switch");
      this.render();
    } else if (act === "collect") {
      this._collectRoom(roomId);
    } else if (act === "collect-all") {
      this._collectAll();
    } else if (act === "staff") {
      this._adjustStaff(roomId, Number(btn.dataset.shDelta));
    } else if (act === "upgrade") {
      this._upgradeRoom(roomId);
    } else if (act === "rush") {
      this._rushRoom(roomId);
    } else if (act === "fix") {
      this._resolveIncident(roomId);
    } else if (act === "expedition") {
      this._startExpedition();
    } else if (act === "d4c") {
      this._triggerValentineProtocol();
    } else if (act === "reset") {
      this.state = this._defaultState();
      this._saveState();
      this.onSound("switch");
      this.render();
    }
  }

  render() {
    const s = this.state;
    const free = this._freeStaff();
    const readyCount = Object.values(s.rooms).filter((r) => r.ready).length;

    const topMeters = [
      { id: "power", label: "ЭНЕРГИЯ", val: Math.round(s.power) },
      { id: "water", label: "ВОДА", val: Math.round(s.water) },
      { id: "food", label: "ПАЙКИ", val: Math.round(s.food) },
      { id: "morale", label: "МОРАЛЬ", val: Math.round(s.morale) }
    ];

    const roomsHtml = ROOM_DEFS.map((def) => {
      const r = s.rooms[def.id];
      const cap = this._roomCapacity(def, r);
      const upgCost = this._upgradeCost(r);
      const risk = this._rushRisk(r);

      const incidentHtml = r.incident
        ? `
          <div class="sh-incident-box">
            <strong>ЧП: ${r.incident.title}</strong>
            <p>${r.incident.text}</p>
            <button type="button" class="sh-btn sh-btn-danger" data-sh-act="fix" data-sh-room="${def.id}">
              УСТРАНИТЬ (${r.incident.fixCostParts} дет. / ${r.incident.fixCostMeds} преп.)
            </button>
          </div>`
        : "";

      return `
        <article class="sh-room ${r.incident ? "is-alert" : ""} ${r.ready ? "is-ready" : ""}">
          <div class="sh-room-head">
            <div>
              <span class="sh-room-code">[${def.code}] ${def.floor} • УР.${r.level}</span>
              <h3>${def.name}</h3>
            </div>
            <span class="sh-room-res">${def.resLabel}</span>
          </div>

          <div class="sh-room-desc">${def.desc}</div>

          <div class="sh-staff-row">
            <span>СМЕНА: <strong>${r.staff} / ${cap}</strong></span>
            <div class="sh-staff-btns">
              <button type="button" class="sh-mini" data-sh-act="staff" data-sh-room="${def.id}" data-sh-delta="-5">-5</button>
              <button type="button" class="sh-mini" data-sh-act="staff" data-sh-room="${def.id}" data-sh-delta="5">+5</button>
            </div>
          </div>

          <div class="sh-prog-track">
            <div class="sh-prog-fill" data-sh-prog="${def.id}" style="width:${Math.round(r.progress)}%"></div>
          </div>

          ${incidentHtml}

          <div class="sh-room-actions">
            ${
              r.ready
                ? `<button type="button" class="sh-btn sh-btn-collect" data-sh-act="collect" data-sh-room="${def.id}">СОБРАТЬ</button>`
                : `<button type="button" class="sh-btn" data-sh-act="rush" data-sh-room="${def.id}" ${r.incident || r.staff === 0 ? "disabled" : ""}>УСКОРИТЬ (${risk}%)</button>`
            }
            ${
              upgCost
                ? `<button type="button" class="sh-btn" data-sh-act="upgrade" data-sh-room="${def.id}" ${s.parts < upgCost ? "disabled" : ""}>УР.${r.level + 1} (${upgCost} дет.)</button>`
                : `<span class="sh-max-tag">МАКС. УР.</span>`
            }
          </div>
        </article>`;
    }).join("");

    const expHtml = s.expedition
      ? `<span class="sh-exp-status" data-sh-exp>В ПУТИ (${s.expedition.place}): ${Math.ceil(s.expedition.remaining)} СЕК.</span>`
      : `<button type="button" class="sh-btn sh-btn-collect" data-sh-act="expedition">ВЫЛАЗКА НА ПОВЕРХНОСТЬ (10 БОЙЦОВ)</button>`;

    const d4cBtn = this.isValentineMode
      ? `<button type="button" class="sh-btn sh-btn-gold" data-sh-act="d4c" ${s.d4cCooldown > 0 ? "disabled" : ""}>${
          s.d4cCooldown > 0 ? `D4C (${Math.ceil(s.d4cCooldown)}с)` : "ПРОТОКОЛ D4C"
        }</button>`
      : "";

    this.mount.innerHTML = `
      <div class="sh-top-bar">
        <div class="sh-meters">
          ${topMeters
            .map(
              (m) => `
            <div class="sh-meter">
              <div class="sh-meter-head"><span>${m.label}</span><strong data-sh-val="${m.id}">${m.val}%</strong></div>
              <div class="sh-meter-track"><div class="sh-meter-fill ${m.val < 30 ? "is-low" : ""}" data-sh-bar="${m.id}" style="width:${m.val}%"></div></div>
            </div>`
            )
            .join("")}
        </div>

        <div class="sh-stock-row">
          <span>ЦИКЛ: <strong>${s.cycle}</strong></span>
          <span>ДЕТАЛИ+: <strong>${s.parts}</strong></span>
          <span>ПРЕПАРАТЫ: <strong>${s.meds}</strong></span>
          <span>РЕЗЕРВ СМЕН: <strong>${free}</strong> (ГРАЖД.: ${CIVILIANS})</span>
        </div>

        <div class="sh-toolbar">
          <div class="sh-speed-group">
            <button type="button" class="sh-btn ${this.speed === 0 ? "is-active" : ""}" data-sh-act="speed" data-sh-speed="0">ПАУЗА</button>
            <button type="button" class="sh-btn ${this.speed === 1 ? "is-active" : ""}" data-sh-act="speed" data-sh-speed="1">1×</button>
            <button type="button" class="sh-btn ${this.speed === 2 ? "is-active" : ""}" data-sh-act="speed" data-sh-speed="2">2×</button>
          </div>
          <div class="sh-action-group">
            <button type="button" class="sh-btn ${readyCount > 0 ? "sh-btn-collect" : ""}" data-sh-act="collect-all" ${readyCount === 0 ? "disabled" : ""}>СОБРАТЬ ВСЁ (${readyCount})</button>
            ${expHtml}
            ${d4cBtn}
            <button type="button" class="sh-btn" data-sh-act="reset">СБРОС</button>
          </div>
        </div>
      </div>

      <div class="sh-main-grid">
        <div class="sh-rooms-grid">${roomsHtml}</div>
        <aside class="sh-log-pane">
          <div class="sh-log-title">ЖУРНАЛ ОПЕРАТИВНОЙ СМЕНЫ ГРК-01</div>
          <div class="sh-log-list">
            ${s.logs.map((line) => `<div class="sh-log-item">${line}</div>`).join("")}
          </div>
        </aside>
      </div>
    `;
  }

  start() {
    this.render();
    if (this.timerId) return;
    this.timerId = setInterval(() => this._tick(0.25), 250);
  }

  stop() {
    if (this.timerId) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }
}