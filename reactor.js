import * as DATA from "./data.js";

const FALLBACK_CIRCUITS = [
  { id: "filtration", name: "Фильтрация", sector: "Ярус -4", initial: 20, minSafe: 18, optimal: 22, max: 38 },
  { id: "water", name: "Скважина -5", sector: "Ярус -5", initial: 18, minSafe: 16, optimal: 20, max: 36 },
  { id: "security", name: "Шлюз-01", sector: "Ярус 0", initial: 16, minSafe: 14, optimal: 18, max: 34 },
  { id: "hydroponics", name: "Гидропоника", sector: "Ярус -3", initial: 16, minSafe: 14, optimal: 18, max: 34 },
  { id: "quarters", name: "Жилой сектор", sector: "Ярус -3", initial: 16, minSafe: 12, optimal: 16, max: 34 },
  { id: "archive", name: "Архив / Омега", sector: "Ярус -5", initial: 12, minSafe: 8, optimal: 12, max: 32 }
];

const FALLBACK_OVERLOAD = {
  filtration: { threshold: 34, fxClass: "fx-dust" },
  water: { threshold: 32, fxClass: "fx-water" },
  security: { threshold: 30, fxClass: "fx-alarm" },
  hydroponics: { threshold: 30, fxClass: "fx-bio" },
  quarters: { threshold: 30, fxClass: "fx-flicker" },
  archive: { threshold: 28, fxClass: "fx-glitch" }
};

const REACTOR_CIRCUITS = DATA.REACTOR_CONFIG?.circuits?.length ? DATA.REACTOR_CONFIG.circuits : FALLBACK_CIRCUITS;
const OVERLOAD_EFFECTS = DATA.OVERLOAD_EFFECTS || FALLBACK_OVERLOAD;

export const REACTOR_ENDINGS = {
  core: {
    tag: "АВАРИЯ // КОД: ЧЕРНОБЫЛЬ-4",
    title: "РАСПЛАВ АКТИВНОЙ ЗОНЫ",
    reason: "Температура в активной зоне вышла за критический предел. Топливные сборки расплавились и прожгли нижнюю плиту яруса -4.",
    stat1: "АКТИВНАЯ ЗОНА: РАСПЛАВЛЕНА",
    stat2: "СТАТУС ГРК-01: ПОТЕРЯН"
  },
  pressure: {
    tag: "АВАРИЯ // КОД: ГИДРОРАЗРЫВ-1К",
    title: "РАЗРЫВ КОРПУСА 1-ГО КОНТУРА",
    reason: "Избыточное давление сорвало фланцы компенсатора и разорвало корпус реактора. Парогазовая волна уничтожила машинный зал.",
    stat1: "ДАВЛЕНИЕ: > 245 АТМ",
    stat2: "ГЕРМЕТИЧНОСТЬ: ПРОБИТА"
  },
  turbine: {
    tag: "АВАРИЯ // КОД: РАЗНОС-ТГ",
    title: "ВЗРЫВ ТУРБОГЕНЕРАТОРОВ ТГ-1 / ТГ-2",
    reason: "Ротор турбины разогнался выше 3650 об/мин. Оторвавшиеся лопатки пробили кожух, перерубили главные шины и обесточили комплекс.",
    stat1: "ОБОРОТЫ: КРИТИЧЕСКИЙ РАЗНОС",
    stat2: "ЭНЕРГОСЕТЬ: УНИЧТОЖЕНА"
  },
  dryout: {
    tag: "АВАРИЯ // КОД: СУХОЙ-ПГ",
    title: "ВЫКИПАНИЕ ПАРОГЕНЕРАТОРА",
    reason: "Второй контур остался без воды при раскалённом ядре. Трубки теплообменника лопнули, вызвав тепловой удар по нижним ярусам.",
    stat1: "УРОВЕНЬ ПГ: 0% (ОСУШЕНИЕ)",
    stat2: "ТЕПЛООБМЕННИК: РАЗРУШЕН"
  },
  radiation: {
    tag: "АВАРИЯ // КОД: ГАММА-СБРОС",
    title: "РАДИАЦИОННЫЙ ВЫБРОС ЯРУСА -4",
    reason: "Неконтролируемая течь теплоносителя и отказ защиты подняли фон в вентиляционных шахтах до смертельных значений.",
    stat1: "ФОН ЯРУСА -4: > 14 МЗВ/Ч",
    stat2: "ЭВАКУАЦИЯ: НЕВОЗМОЖНА"
  },
  filtration: {
    tag: "КОНЦОВКА // ПЕРЕГРУЗ ФИЛЬТРОВ",
    title: "ПЫЛЕВОЙ ПРОРЫВ ЯРУСА -4",
    reason: "Разгон вытяжных турбин и реверс сорвали угольные кассеты. Радиоактивная пыль с поверхности заполнила все жилые ярусы.",
    stat1: "ВОЗДУХ: НЕПРИГОДЕН",
    stat2: "ФИЛЬТРАЦИЯ: СОРВАНА"
  },
  water: {
    tag: "КОНЦОВКА // ГИДРОУДАР -5",
    title: "ЗАТОПЛЕНИЕ НИЖНИХ ЯРУСОВ",
    reason: "Сверхдавление в артезианской магистрали разорвало задвижки яруса -5. Скважина затопила архив и подступила к шинам реактора.",
    stat1: "ЯРУС -5: ЗАТОПЛЕН",
    stat2: "СКВАЖИНА: НЕУПРАВЛЯЕМА"
  },
  security: {
    tag: "КОНЦОВКА // ОТКАЗ ШЛЮЗА-01",
    title: "РАЗГЕРМЕТИЗАЦИЯ ПЕРИМЕТРА",
    reason: "Перегрузка силовых замков выжгла гидравлику главных гермоворот. Шлюз-01 заклинило в открытом положении перед внешним фоном.",
    stat1: "ШЛЮЗ-01: РАЗГЕРМЕТИЗИРОВАН",
    stat2: "ПЕРИМЕТР: ОТКРЫТ"
  },
  hydroponics: {
    tag: "КОНЦОВКА // ВЫГОРАНИЕ ОРАНЖЕРЕИ",
    title: "ПОЖАР ГИДРОПОНИКИ И МЕДБЛОКА",
    reason: "Скачок мощности на фитолампах воспламенил оранжерею яруса -3. Комплекс остался без запасов пищи и медикаментов.",
    stat1: "УРОЖАЙ: УНИЧТОЖЕН",
    stat2: "МЕДБЛОК: ОБЕСТОЧЕН"
  },
  quarters: {
    tag: "КОНЦОВКА // КОРОТКОЕ ЗАМЫКАНИЕ",
    title: "БЛЭКАУТ ЖИЛОГО СЕКТОРА",
    reason: "Перегрузка магистрали жилого яруса расплавила кабель-каналы. 320 обитателей оказались в темноте и без отопления.",
    stat1: "ЖИЛОЙ ЯРУС: ПОЖАР ШИН",
    stat2: "МОРАЛЬ: КОЛЛАПС"
  },
  archive: {
    tag: "КОНЦОВКА // ПОТЕРЯ «ЛЕТОПИСИ»",
    title: "ВЫГОРАНИЕ АРХИВА И ОМЕГИ",
    reason: "Критический скачок напряжения на серверах яруса -5 размагнитил все ленты «Летописи» и уничтожил протоколы преемственности.",
    stat1: "АРХИВ ФУЛ: СТЁРТ",
    stat2: "СЕКТОР ОМЕГА: ПОТЕРЯН"
  }
};

export const NODE_TO_MAP_TARGET = {
  core: { floorId: "L4", roomId: "reactor_core" },
  pzr: { floorId: "L4", roomId: "reactor_core" },
  pumps: { floorId: "L4", roomId: "reactor_core" },
  hx: { floorId: "L4", roomId: "reactor_core" },
  turbine: { floorId: "L4", roomId: "robot_bay" },
  well: { floorId: "L5", roomId: "deep_well" },
  air: { floorId: "L3", roomId: "hydroponics" },
  airlock: { floorId: "L0", roomId: "airlock_main" },
  quarters: { floorId: "L3", roomId: "quarters_north" },
  archive: { floorId: "L5", roomId: "national_archive" }
};

const DEFAULT_SWITCHES = {
  gcn1a: true, gcn1b: true, gcnRes: false, eccs: false, boron: false, loopIsolate: false,
  pzrHeat: false, pzrSpray: false, np2a: true, np2b: false, wellPump: true, drainL5: false,
  valveIn: true, valveOut: true, bypass: false, purgeValve: false, condenser: true, airReverse: false,
  tg1: true, tg2: true, exciter: true, gridSync: true, busTie: false, dieselAux: false
};

const SWITCH_GROUPS = [
  {
    title: "1-Й КОНТУР И АКТИВНАЯ ЗОНА (6)",
    items: [
      { id: "gcn1a", label: "ГЦН-1А", hint: "Основной циркуляционный насос А" },
      { id: "gcn1b", label: "ГЦН-1Б", hint: "Основной циркуляционный насос Б" },
      { id: "gcnRes", label: "ГЦН-РЕЗ", hint: "Резервный насос 1-го контура" },
      { id: "eccs", label: "САОЗ", hint: "Система аварийного охлаждения зоны" },
      { id: "boron", label: "ВПРЫСК БОРА", hint: "Поглощение нейтронов, гасит поток" },
      { id: "loopIsolate", label: "ИЗОЛ. ПЕТЛИ", hint: "Отсечь повреждённую петлю 1-го контура" }
    ]
  },
  {
    title: "КОМПЕНСАТОР ДАВЛЕНИЯ И СКВАЖИНА -5 (6)",
    items: [
      { id: "pzrHeat", label: "НАГРЕВ КД", hint: "Поднять давление 1-го контура" },
      { id: "pzrSpray", label: "СПРЫСК КД", hint: "Сбросить давление 1-го контура" },
      { id: "np2a", label: "НП-2А", hint: "Питательный насос парогенератора А" },
      { id: "np2b", label: "НП-2Б", hint: "Питательный насос парогенератора Б" },
      { id: "wellPump", label: "СКВАЖИНА -5", hint: "Подача артезианской воды во 2-й контур" },
      { id: "drainL5", label: "ДРЕНАЖ -5", hint: "Сброс перелива и откачка воды яруса -5" }
    ]
  },
  {
    title: "ПАРОПРОВОД, СБРОСЫ И ВОЗДУХ -4 (6)",
    items: [
      { id: "valveIn", label: "ЗАДВ. ВХОД", hint: "Подача теплоносителя в теплообменник" },
      { id: "valveOut", label: "ГПЗ (ПАР)", hint: "Главная паровая задвижка на турбины" },
      { id: "bypass", label: "БРУ-К", hint: "Сброс пара в конденсатор мимо турбин" },
      { id: "purgeValve", label: "БРУ-А", hint: "Аварийный сброс избыточного давления" },
      { id: "condenser", label: "КОНДЕНСАТОР", hint: "Возврат конденсата в парогенератор" },
      { id: "airReverse", label: "РЕВЕРС -4", hint: "Реверс турбин фильтрации (только с ключом)" }
    ]
  },
  {
    title: "ТУРБОГЕНЕРАТОРЫ И СЕТЬ ГРК-01 (6)",
    items: [
      { id: "tg1", label: "ТУРБИНА ТГ-1", hint: "Основной генератор (+70 ед.)" },
      { id: "tg2", label: "ТУРБИНА ТГ-2", hint: "Второй генератор (+60 ед.)" },
      { id: "exciter", label: "ВОЗБУДИТЕЛЬ", hint: "Питание обмоток генераторов" },
      { id: "gridSync", label: "СИНХР. 50 Гц", hint: "Включать при 2700–3300 об/мин" },
      { id: "busTie", label: "ШИННЫЙ МОСТ", hint: "Резервная перемычка (+15 ед.)" },
      { id: "dieselAux", label: "АВР-ДИЗЕЛЬ", hint: "Аварийный дизель-генератор (+25 ед.)" }
    ]
  }
];

export const REALISTIC_SCENARIOS = [
  {
    id: "cold_start",
    title: "1. Холодный пуск",
    desc: "Ядро заглушено. Поднимите стержни СУЗ, откройте ГПЗ, прогрейте ядро выше 260°C, выведите турбины на ~3000 об/мин и включите синхронизацию 50 Гц.",
    maxPower: 100,
    overrides: {},
    init: {
      rods: [0, 0, 0, 0], flux: 0, coreTemp: 92, pressure: 48, sgLevel: 66, xenon: 0, boronConc: 16, rpm: 0,
      switches: { tg1: false, tg2: false, gridSync: false, dieselAux: true, valveOut: false }
    }
  },
  {
    id: "normal",
    title: "2. Штатная смена",
    desc: "Суточное дежурство ГРК-01. Удерживайте 260–420°C, давление 110–185 атм, синхронизацию 50 Гц и безопасное питание всех 6 контуров.",
    maxPower: 100,
    overrides: {},
    init: { rods: [48, 48, 48, 48], flux: 62, coreTemp: 312, pressure: 148, sgLevel: 72, xenon: 10, boronConc: 0, rpm: 3000 }
  },
  {
    id: "dust_storm",
    title: "3. Пылевая буря",
    desc: "Буря на поверхности: фильтрации -4 нужно минимум 26 ед., лимит энергосети урезан до 94 ед. Утверждённый профиль сохраняется при переключении вкладок.",
    maxPower: 94,
    overrides: { filtration: { minSafe: 26, optimal: 28 }, quarters: { minSafe: 10, optimal: 14 }, archive: { minSafe: 6, optimal: 10 } },
    init: { rods: [46, 46, 46, 46], flux: 59, coreTemp: 318, pressure: 150, sgLevel: 70, xenon: 12, boronConc: 0, rpm: 3000 }
  },
  {
    id: "xenon_pit",
    title: "4. Йодная яма (Xe-135)",
    desc: "Ядро отравлено ксеноном-135 (72%). Выведите нейтронный поток выше 52%, чтобы выжечь Xe-135, и не допустите теплового скачка.",
    maxPower: 100,
    overrides: {},
    init: { rods: [42, 42, 42, 42], flux: 18, coreTemp: 224, pressure: 114, sgLevel: 74, xenon: 72, boronConc: 0, rpm: 2450, switches: { dieselAux: true } }
  },
  {
    id: "well_surge",
    title: "5. Гидроудар -5",
    desc: "Прорыв на артезианской скважине: давление критическое, парогенератор переливается, узел -5 повреждён (видно на 3D-карте). Откройте БРУ-А и Дренаж -5, затем почините скважину.",
    maxPower: 96,
    overrides: { water: { minSafe: 20, optimal: 24 } },
    init: {
      rods: [48, 48, 48, 48], flux: 62, coreTemp: 335, pressure: 202, sgLevel: 94, xenon: 8, boronConc: 0, rpm: 3060,
      wellSurgeActive: true, health: { well: 54, hx: 76 }
    }
  },
  {
    id: "turbine_trip",
    title: "6. Сброс ТГ-1",
    desc: "Главная турбина ТГ-1 выбита и повреждена. Удержите сеть на АВР-дизеле и шинном мосте, почините узел турбин, наберите ~3000 об/мин и синхронизируйтесь.",
    maxPower: 98,
    overrides: { security: { minSafe: 16, optimal: 18 } },
    init: {
      rods: [44, 44, 44, 44], flux: 56, coreTemp: 310, pressure: 164, sgLevel: 68, xenon: 10, boronConc: 0, rpm: 1850,
      switches: { tg1: false, tg2: true, gridSync: false, dieselAux: false }, health: { turbine: 48 }
    }
  },
  {
    id: "rad_leak",
    title: "7. Течь 1-го контура",
    desc: "Разгерметизация петли теплообменника: падает давление, растёт температура и фон. Включите САОЗ, изолируйте петлю и почините теплообменник.",
    maxPower: 92,
    overrides: { hydroponics: { minSafe: 18, optimal: 22 } },
    init: {
      rods: [52, 52, 52, 52], flux: 66, coreTemp: 422, pressure: 90, sgLevel: 58, xenon: 8, boronConc: 0, rpm: 2920,
      primaryLeakActive: true, health: { hx: 48, core: 78 }
    }
  },
  {
    id: "blackout_drill",
    title: "8. Пиковый выбег",
    desc: "Экстремальная нагрузка всех 6 ярусов (лимит 126 ед.) при отключённой части насосов. Запустите резервное охлаждение и обе турбины.",
    maxPower: 126,
    overrides: {
      filtration: { minSafe: 24, optimal: 26 }, water: { minSafe: 20, optimal: 22 },
      security: { minSafe: 18, optimal: 20 }, hydroponics: { minSafe: 22, optimal: 24 },
      quarters: { minSafe: 18, optimal: 20 }, archive: { minSafe: 14, optimal: 16 }
    },
    init: {
      rods: [54, 54, 54, 54], flux: 68, coreTemp: 378, pressure: 168, sgLevel: 54, xenon: 6, boronConc: 0, rpm: 2980,
      switches: { gcn1b: false, tg2: false, np2b: false }
    }
  }
];

const NODE_META = {
  core: { name: "Активная зона (Ярус -4)", desc: "Топливные сборки, 4 банка СУЗ. Перегрев выше 540°C разрушает каналы." },
  pzr: { name: "Компенсатор давления (КД)", desc: "Удерживает 1-й контур в коридоре 110–185 атм против кипения и разрыва." },
  hx: { name: "Парогенератор / Теплообменник", desc: "Связывает 1-й и 2-й контур. Требует уровень воды 30–88%." },
  pumps: { name: "Группа насосов ГЦН", desc: "Прокачивают теплоноситель через ядро. Давление ниже 85 атм вызывает кавитацию." },
  well: { name: "Скважина и фильтры (Ярус -5)", desc: "Артезианская подпитка 2-го контура и водоснабжение комплекса." },
  turbine: { name: "Турбогенераторы ТГ-1 / ТГ-2", desc: "Выработка питания ГРК-01. Синхронизация безопасна при 2700–3300 об/мин." },
  air: { name: "Фильтрация воздуха (Ярус -4)", desc: "Угольные кассеты и турбины вытяжки. Реверс или перегруз забивают шахты пылью." },
  airlock: { name: "Шлюз-01 и периметр (Ярус 0)", desc: "Гидравлика гермоворот и силовые замки КПП." },
  quarters: { name: "Жилой сектор и Медблок", desc: "Свет, отопление и жизнеобеспечение 320 обитателей." },
  archive: { name: "Архив «Летопись» / Омега", desc: "Серверные стойки, реестры и резервные ленты." }
};

const DANGEROUS_TOGGLES = new Set(["gcn1a", "valveIn", "condenser", "airReverse"]);

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export class ReactorConsole {
  constructor(mount, options = {}) {
    this.mount = mount;
    this.onSound = options.onSound || (() => {});
    this.onHazardsChange = options.onHazardsChange || (() => {});
    this.onDamageChange = options.onDamageChange || (() => {});
    this.onOpenMapNode = options.onOpenMapNode || null;
    this.onEnding = options.onEnding || (() => {});
    this.onCommit = options.onCommit || (() => {});

    this.scenarioIdx = 1;
    this.savedProfiles = JSON.parse(sessionStorage.getItem("ful_reactor_profiles_v2") || "{}");
    this.completed = new Set(JSON.parse(sessionStorage.getItem("ful_reactor_done_v2") || "[]"));

    this.keyUnlocked = false;
    this.selectedNode = "core";
    this.repairCooldown = 0;
    this.logs = [];
    this.tickTimer = null;
    this.scopeRaf = null;
    this.scopePhase = 0;

    this._loadScenario(1);
    this._bindEvents();
  }

  getHealthSnapshot() {
    return { ...this.health };
  }

  _pushLog(text, level = "info") {
    const time = new Date().toTimeString().slice(0, 8);
    this.logs.unshift({ time, text, level });
    if (this.logs.length > 14) this.logs.length = 14;
    const box = this.mount.querySelector("#rc-log-list");
    if (box) {
      box.innerHTML = this.logs
        .map((l) => `<div class="rc-log-item is-${l.level}"><span>[${l.time}]</span> ${l.text}</div>`)
        .join("");
    }
  }

  _loadScenario(idx) {
    this.scenarioIdx = idx;
    const scen = REALISTIC_SCENARIOS[idx];
    const saved = this.savedProfiles[scen.id];
    const ini = scen.init || {};

    this.health = {
      core: 100, pzr: 100, hx: 100, pumps: 100, well: 100,
      turbine: 100, air: 100, airlock: 100, quarters: 100, archive: 100,
      ...(ini.health || {})
    };

    if (saved && saved.circuits) {
      this.circuits = { ...saved.circuits };
      this.switches = { ...DEFAULT_SWITCHES, ...(saved.switches || {}) };
      this.rods = Array.isArray(saved.rods) ? [...saved.rods] : [...(ini.rods || [48, 48, 48, 48])];
    } else {
      this.circuits = {};
      REACTOR_CIRCUITS.forEach((c) => {
        const ov = scen.overrides[c.id] || {};
        this.circuits[c.id] = ov.minSafe ? Math.max(c.initial, ov.minSafe) : c.initial;
      });
      if (scen.maxPower < 100) {
        if (this.circuits.quarters !== undefined) this.circuits.quarters = Math.max(10, this.circuits.quarters - 4);
        if (this.circuits.archive !== undefined) this.circuits.archive = Math.max(6, this.circuits.archive - 4);
      }
      this.switches = { ...DEFAULT_SWITCHES, ...(ini.switches || {}) };
      this.rods = [...(ini.rods || [48, 48, 48, 48])];
    }

    this.flux = ini.flux ?? 60;
    this.coreTemp = ini.coreTemp ?? 312;
    this.pressure = ini.pressure ?? 148;
    this.sgLevel = ini.sgLevel ?? 72;
    this.xenon = ini.xenon ?? 10;
    this.boronConc = ini.boronConc ?? 0;
    this.rpm = ini.rpm ?? 3000;
    this.freqHz = this.rpm / 60;
    this.radiation = 0.22;
    this.primaryLeak = Boolean(ini.primaryLeakActive);
    this.wellSurge = Boolean(ini.wellSurgeActive);
    this.meltdownTimer = null;
    this.meltdownReason = "core";
    this.repairCooldown = 0;

    this.logs = [];
    this._pushLog(`Загружен режим: ${scen.title}.`, "info");
    this.onDamageChange({ ...this.health });
  }

  getActiveCircuits() {
    const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
    return REACTOR_CIRCUITS.map((c) => {
      const ov = scen.overrides[c.id] || {};
      return { ...c, minSafe: ov.minSafe ?? c.minSafe, optimal: ov.optimal ?? c.optimal };
    });
  }

  getCapacity() {
    const s = this.switches;
    const tFactor = this.health.turbine > 25 ? this.health.turbine / 100 : 0.15;
    const rpmOk = this.rpm >= 2200 ? clamp(this.rpm / 3000, 0.5, 1.15) : 0;
    let cap = 0;
    if (s.tg1 && s.exciter && s.gridSync) cap += Math.round(70 * tFactor * rpmOk);
    if (s.tg2 && s.exciter && s.gridSync) cap += Math.round(60 * tFactor * rpmOk);
    if (s.busTie) cap += 15;
    if (s.dieselAux) cap += 25;
    return cap;
  }

  getUsedPower() {
    return Object.values(this.circuits).reduce((sum, v) => sum + v, 0);
  }

  getAvgRod() {
    return Math.round(this.rods.reduce((a, b) => a + b, 0) / this.rods.length);
  }

  getActiveHazardIds() {
    const ids = [];
    this.getActiveCircuits().forEach((c) => {
      const ov = OVERLOAD_EFFECTS[c.id];
      if (ov && this.circuits[c.id] >= ov.threshold) ids.push(c.id);
    });
    if ((this.switches.airReverse || this.health.air < 55) && !ids.includes("filtration")) ids.push("filtration");
    if ((this.pressure > 198 || this.sgLevel > 92 || this.health.well < 55) && !ids.includes("water")) ids.push("water");
    return ids;
  }

  _detectCriticalFailure() {
    if (this.coreTemp >= 675 || this.health.core <= 6) return "core";
    if (this.pressure >= 245 || this.health.pzr <= 6) return "pressure";
    if (this.rpm >= 3680 || this.health.turbine <= 6) return "turbine";
    if ((this.sgLevel <= 4 && this.coreTemp >= 460) || this.health.hx <= 6) return "dryout";
    if (this.radiation >= 14.0) return "radiation";
    return null;
  }

  _physicsStep() {
    const dt = 0.35;
    const s = this.switches;
    const avgRod = this.getAvgRod();
    const used = this.getUsedPower();

    if (this.repairCooldown > 0) this.repairCooldown = Math.max(0, this.repairCooldown - dt);

    if (s.boron) this.boronConc = clamp(this.boronConc + 7.5 * dt, 0, 100);
    else this.boronConc = clamp(this.boronConc - 2.6 * dt, 0, 100);

    const xeProd = this.flux > 12 && this.flux < 45 ? 1.8 : 0.45;
    const xeBurn = (this.flux / 100) * 3.4;
    this.xenon = clamp(this.xenon + (xeProd - xeBurn) * dt, 0, 95);

    const targetFlux = clamp(avgRod * 1.48 - this.xenon * 0.58 - this.boronConc * 0.92, 0, 145);
    this.flux += (targetFlux - this.flux) * 0.22;

    let sgIn = 0;
    if (s.np2a && s.wellPump) sgIn += 6.2;
    if (s.np2b && s.wellPump) sgIn += 5.4;
    if (s.condenser) sgIn += 3.2;
    if (this.wellSurge && this.health.well < 85) sgIn += 7.5;

    let sgOut = 4.2 + (this.coreTemp > 220 ? (this.coreTemp - 200) * 0.022 : 0);
    if (s.valveOut && (s.tg1 || s.tg2)) sgOut += 3.6;
    if (s.drainL5) sgOut += 9.5;
    if (s.bypass) sgOut += 2.2;
    this.sgLevel = clamp(this.sgLevel + (sgIn - sgOut) * dt, 0, 100);

    const pumpEff = this.health.pumps / 100;
    const hxEff = (this.health.hx / 100) * (this.sgLevel < 24 ? 0.35 : 1);
    let cool = 0;
    if (s.gcn1a && s.valveIn) cool += 84 * pumpEff;
    if (s.gcn1b && s.valveIn) cool += 84 * pumpEff;
    if (s.gcnRes && s.valveIn) cool += 70 * pumpEff;
    if (s.eccs) cool += 145;
    if (s.loopIsolate) cool *= 0.84;
    cool *= 0.45 + 0.55 * hxEff;

    const targetTemp = clamp(78 + this.flux * 4.9 + used * 0.85 - cool * 0.82, 65, 980);
    this.coreTemp += (targetTemp - this.coreTemp) * 0.14;

    let targetPress = 52 + (this.coreTemp - 75) * 0.4;
    if (s.pzrHeat) targetPress += 36;
    if (s.pzrSpray) targetPress -= 38;
    if (!s.valveOut) targetPress += 34;
    if (s.purgeValve) targetPress -= 52;
    if (s.bypass) targetPress -= 16;
    if (this.primaryLeak && !s.loopIsolate && this.health.hx < 85) targetPress -= 58;
    if (this.wellSurge && this.health.well < 85 && !s.drainL5) targetPress += 34;
    this.pressure += (clamp(targetPress, 15, 290) - this.pressure) * 0.16;

    const steamAvail = s.valveOut && this.coreTemp > 210 ? clamp((this.coreTemp - 180) / 145, 0, 1.4) : 0;
    const activeTgs = (s.tg1 ? 1 : 0) + (s.tg2 ? 1 : 0);
    let targetRpm = 0;
    if (activeTgs > 0 && steamAvail > 0) {
      targetRpm = 2960 * steamAvail * (s.bypass ? 0.82 : 1.04) - Math.max(0, used - 105) * 8;
    }
    this.rpm += (clamp(targetRpm, 0, 3950) - this.rpm) * 0.15;
    const cap = this.getCapacity();
    this.freqHz = s.gridSync && cap > 0 ? clamp(this.rpm / 60 - Math.max(0, used - cap) * 0.08, 0, 65) : this.rpm / 60;

    const leakRad = this.primaryLeak && !s.loopIsolate && this.health.hx < 85 ? 2.8 : 0;
    const tempRad = this.coreTemp > 460 ? (this.coreTemp - 460) * 0.085 : 0;
    this.radiation = Math.max(0.12, 0.18 + leakRad + tempRad + (s.airReverse ? 2.2 : 0));

    if (this.coreTemp > 520) this.health.core = clamp(this.health.core - 3.6 * dt, 0, 100);
    if (this.pressure > 200) {
      this.health.pzr = clamp(this.health.pzr - 3.2 * dt, 0, 100);
      this.health.hx = clamp(this.health.hx - 2.4 * dt, 0, 100);
    }
    if (this.pressure < 82 && (s.gcn1a || s.gcn1b || s.gcnRes)) {
      this.health.pumps = clamp(this.health.pumps - 3.4 * dt, 0, 100);
    }
    if (this.sgLevel < 20) this.health.hx = clamp(this.health.hx - 3.2 * dt, 0, 100);
    if (this.sgLevel > 91) {
      this.health.well = clamp(this.health.well - 3.0 * dt, 0, 100);
      this.health.turbine = clamp(this.health.turbine - 2.2 * dt, 0, 100);
    }
    if (this.rpm > 3480) this.health.turbine = clamp(this.health.turbine - 4.2 * dt, 0, 100);

    [["filtration", "air"], ["water", "well"], ["security", "airlock"], ["quarters", "quarters"], ["archive", "archive"]].forEach(([cid, nid]) => {
      const ov = OVERLOAD_EFFECTS[cid];
      if (ov && this.circuits[cid] >= ov.threshold) this.health[nid] = clamp(this.health[nid] - 2.6 * dt, 0, 100);
    });
    if (s.airReverse) this.health.air = clamp(this.health.air - 3.5 * dt, 0, 100);

    const critKey = this._detectCriticalFailure();
    if (critKey) {
      this.meltdownReason = critKey;
      if (this.meltdownTimer === null) {
        this.meltdownTimer = 15.0;
        this.onSound("alarm");
        this._pushLog(`КРИТИЧЕСКАЯ ТРЕВОГА (${REACTOR_ENDINGS[critKey]?.title})! Жмите АЗ-5 / САОЗ / БОР!`, "crit");
      } else {
        this.meltdownTimer = Math.max(0, this.meltdownTimer - dt);
        if (this.meltdownTimer <= 0) {
          this.stop();
          this.onEnding(
            critKey,
            `${REACTOR_ENDINGS[critKey]?.reason || ""} (Ядро: ${Math.round(this.coreTemp)}°C, Давление: ${Math.round(this.pressure)} атм, Турбины: ${Math.round(this.rpm)} об/мин.)`
          );
          return;
        }
      }
    } else if (this.meltdownTimer !== null) {
      this.meltdownTimer = null;
      this._pushLog("Параметры выведены из критической зоны. Таймер аварии снят.", "ok");
    }

    const hazards = this.getActiveHazardIds();
    this.onHazardsChange(hazards, Boolean(critKey) || this.coreTemp > 470 || hazards.length > 0);
    this.onDamageChange({ ...this.health });
    this._updateLiveDOM(hazards);
  }

  _updateLiveDOM(hazards) {
    const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
    const used = this.getUsedPower();
    const cap = this.getCapacity();

    const setT = (sel, txt, cls = null) => {
      const el = this.mount.querySelector(sel);
      if (!el) return;
      el.textContent = txt;
      if (cls !== null) el.className = cls;
    };

    setT("[data-rc-temp]", `${Math.round(this.coreTemp)} °C`, this.coreTemp > 500 ? "rc-bad" : this.coreTemp > 410 ? "rc-warn" : "rc-ok");
    setT("[data-rc-press]", `${Math.round(this.pressure)} атм`, this.pressure > 195 || this.pressure < 90 ? "rc-bad" : this.pressure > 178 ? "rc-warn" : "rc-ok");
    setT("[data-rc-flux]", `${Math.round(this.flux)}%`, this.flux > 110 ? "rc-bad" : this.flux < 25 ? "rc-warn" : "rc-ok");
    setT("[data-rc-sg]", `${Math.round(this.sgLevel)}%`, this.sgLevel < 25 || this.sgLevel > 90 ? "rc-bad" : "rc-ok");
    setT("[data-rc-xe]", `${Math.round(this.xenon)}%`, this.xenon > 45 ? "rc-warn" : "rc-ok");
    setT("[data-rc-rpm]", `${Math.round(this.rpm)} об/м`, this.rpm > 3400 || (this.rpm > 0 && this.rpm < 2600) ? "rc-warn" : "rc-ok");
    setT("[data-rc-hz]", `${this.freqHz.toFixed(1)} Гц`, Math.abs(this.freqHz - 50) > 2.5 ? "rc-bad" : "rc-ok");
    setT("[data-rc-pow]", `${used} / ${cap} ед.`, used > cap || used > scen.maxPower ? "rc-bad" : "rc-ok");
    setT("[data-rc-rad]", `${this.radiation.toFixed(2)} мЗв`, this.radiation > 1.2 ? "rc-bad" : "rc-ok");
    setT("[data-rc-rodavg]", `${this.getAvgRod()}%`);

    const banner = this.mount.querySelector("#rc-meltdown-banner");
    if (banner) {
      if (this.meltdownTimer !== null) {
        banner.classList.remove("hidden");
        const title = REACTOR_ENDINGS[this.meltdownReason]?.title || "КРИТИЧЕСКАЯ АВАРИЯ";
        banner.textContent = `${title}: ${this.meltdownTimer.toFixed(1)} СЕК — ЖМИТЕ АЗ-5 / САОЗ / БОР!`;
      } else {
        banner.classList.add("hidden");
      }
    }

    Object.keys(NODE_META).forEach((nid) => {
      const hp = Math.round(this.health[nid]);
      const g = this.mount.querySelector(`[data-dmg="${nid}"]`);
      if (g) {
        const st = hp < 55 || (nid === "air" && hazards.includes("filtration")) || (nid === "well" && hazards.includes("water"))
          ? "crit"
          : hp < 85 ? "warn" : "ok";
        g.setAttribute("class", `dmg-node is-${st} ${this.selectedNode === nid ? "is-selected" : ""}`);
      }
      const hpTxt = this.mount.querySelector(`[data-dmg-hp="${nid}"]`);
      if (hpTxt) hpTxt.textContent = `${hp}%`;
    });

    const nodeHp = Math.round(this.health[this.selectedNode]);
    setT("#rc-node-hp", `${nodeHp}%`, nodeHp < 55 ? "rc-bad" : nodeHp < 85 ? "rc-warn" : "rc-ok");
    const repBtn = this.mount.querySelector("[data-rc-act='repair']");
    if (repBtn) {
      repBtn.disabled = nodeHp >= 100 || this.repairCooldown > 0;
      repBtn.textContent = this.repairCooldown > 0
        ? `РЕМОНТ (${Math.ceil(this.repairCooldown)}с)`
        : nodeHp >= 100 ? "УЗЕЛ ИСПРАВЕН" : "РЕМОНТ (+35%)";
    }
  }

  _startScope() {
    if (this.scopeRaf) cancelAnimationFrame(this.scopeRaf);
    const draw = () => {
      const canvas = this.mount.querySelector("#rc-scope-canvas");
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const stress = clamp((this.coreTemp - 200) / 480, 0.05, 1.0);

      ctx.fillStyle = "#040905";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(61,255,114,0.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 38) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();

      ctx.strokeStyle = this.meltdownTimer !== null || stress > 0.72 ? "#ff4c3b" : stress > 0.45 ? "#ffb62e" : "#3dff72";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const y = h / 2 + Math.sin(x * 0.055 + this.scopePhase) * (5 + stress * 18) + (Math.random() * 2 - 1) * (stress * 5);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      this.scopePhase += 0.1 + stress * 0.24;
      this.scopeRaf = requestAnimationFrame(draw);
    };
    draw();
  }

  _setFeedback(msg, type = "") {
    const el = this.mount.querySelector("#rc-feedback");
    if (!el) return;
    el.textContent = msg;
    el.className = `rc-feedback ${type}`;
  }

  _bindEvents() {
    this.mount.addEventListener("click", (e) => {
      const nodeEl = e.target.closest("[data-dmg]");
      if (nodeEl) {
        this.selectedNode = nodeEl.getAttribute("data-dmg");
        this.onSound("switch");
        this.render();
        return;
      }

      const btn = e.target.closest("[data-rc-act]");
      if (!btn) return;
      const act = btn.dataset.rcAct;

      if (act === "scen") {
        this.onSound("switch");
        this._loadScenario(Number(btn.dataset.idx));
        this.render();
      } else if (act === "key") {
        this.keyUnlocked = !this.keyUnlocked;
        this.onSound("switch");
        this._pushLog(
          this.keyUnlocked ? "КЛЮЧ ПОВЁРНУТ: аппаратные ограничители сняты." : "КЛЮЧ ЗАКРЫТ: защита восстановлена.",
          this.keyUnlocked ? "warn" : "ok"
        );
        this.render();
      } else if (act === "toggle") {
        const id = btn.dataset.id;
        const nextVal = !this.switches[id];
        if (!this.keyUnlocked && DANGEROUS_TOGGLES.has(id)) {
          const blocked = (id === "airReverse" && nextVal) || (id !== "airReverse" && !nextVal);
          if (blocked) {
            this.onSound("error");
            this._setFeedback("БЛОКИРОВКА КЛЮЧА: поверните ключ-ограничитель, чтобы снять защиту или включить реверс.", "is-err");
            return;
          }
        }
        if (id === "gridSync" && nextVal && (this.rpm < 2650 || this.rpm > 3350)) {
          this.onSound("alarm");
          this.health.turbine = clamp(this.health.turbine - 14, 0, 100);
          this.onDamageChange({ ...this.health });
          this._pushLog(`Синхронизация сорвана (${Math.round(this.rpm)} об/мин)! Удар по турбине (-14%).`, "crit");
          this._setFeedback("СБОЙ СИНХРОНИЗАЦИИ: выведите турбины в коридор 2700–3300 об/мин!", "is-err");
          return;
        }
        this.switches[id] = nextVal;
        this.onSound("switch");
        this.render();
      } else if (act === "rod-step") {
        const delta = Number(btn.dataset.delta);
        const cap = this.keyUnlocked ? 100 : 72;
        this.rods = this.rods.map((v) => clamp(v + delta, 0, cap));
        this.onSound("switch");
        this.render();
      } else if (act === "open-map-node") {
        if (this.onOpenMapNode) {
          this.onSound("switch");
          this.onOpenMapNode(this.selectedNode);
        }
      } else if (act === "repair") {
        if (this.repairCooldown > 0 || this.health[this.selectedNode] >= 100) return;
        this.health[this.selectedNode] = clamp(this.health[this.selectedNode] + 35, 0, 100);
        this.repairCooldown = 4.0;
        if (this.selectedNode === "hx" && this.health.hx >= 85) this.primaryLeak = false;
        if (this.selectedNode === "well" && this.health.well >= 85) this.wellSurge = false;
        this.onDamageChange({ ...this.health });
        this.onSound("confirm");
        this._pushLog(`Восстановлен узел «${NODE_META[this.selectedNode].name}» (+35%).`, "ok");
        this.render();
      } else if (act === "scram") {
        this.rods = [0, 0, 0, 0];
        this.switches.eccs = true;
        this.switches.boron = true;
        this.switches.gcn1a = true;
        this.switches.gcn1b = true;
        this.switches.gcnRes = true;
        this.switches.purgeValve = true;
        this.switches.gridSync = false;
        this.onSound("alarm");
        this._pushLog("АЗ-5 (SCRAM): стержни сброшены, САОЗ и впрыск бора активны.", "warn");
        this._setFeedback("АЗ-5 АКТИВИРОВАНА: реактор экстренно глушится.", "is-warn");
        this.render();
      } else if (act === "autobalance") {
        const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
        this.switches = { ...DEFAULT_SWITCHES };
        this.rods = [48, 48, 48, 48];
        this.getActiveCircuits().forEach((c) => {
          this.circuits[c.id] = Math.min(c.optimal, Math.max(c.minSafe, c.initial));
        });
        if (this.getUsedPower() > scen.maxPower) {
          if (this.circuits.quarters !== undefined) this.circuits.quarters = Math.max(10, this.circuits.quarters - 4);
          if (this.circuits.archive !== undefined) this.circuits.archive = Math.max(6, this.circuits.archive - 4);
        }
        this.onSound("confirm");
        this._pushLog("Автоматика выровняла стержни и контуры смены.", "ok");
        this.render();
      } else if (act === "reset") {
        const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
        delete this.savedProfiles[scen.id];
        sessionStorage.setItem("ful_reactor_profiles_v2", JSON.stringify(this.savedProfiles));
        this._loadScenario(this.scenarioIdx);
        this.onSound("switch");
        this.render();
      } else if (act === "commit") {
        const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
        const circuits = this.getActiveCircuits();
        const low = circuits.filter((c) => this.circuits[c.id] < c.minSafe);
        const maxed = circuits.find((c) => this.circuits[c.id] >= c.max);

        if (maxed && this.keyUnlocked) {
          this.stop();
          this.onEnding(maxed.id);
          return;
        }
        if (low.length > 0) {
          this.onSound("error");
          this._setFeedback(`ОТКАЗ: дефицит питания в контурах — ${low.map((c) => c.name).join(", ")}.`, "is-err");
          return;
        }
        if (!this.switches.gridSync || Math.abs(this.freqHz - 50) > 3.5) {
          this.onSound("error");
          this._setFeedback("ОТКАЗ: сеть не синхронизирована на 50 Гц.", "is-err");
          return;
        }
        if (this.coreTemp < 240 || this.coreTemp > 460) {
          this.onSound("error");
          this._setFeedback("ОТКАЗ: удержите температуру ядра в коридоре 240–460°C.", "is-err");
          return;
        }
        if (this.getUsedPower() > this.getCapacity()) {
          this.onSound("error");
          this._setFeedback("ОТКАЗ: нагрузка бункера превышает выработку турбин/генераторов.", "is-err");
          return;
        }

        this.savedProfiles[scen.id] = {
          circuits: { ...this.circuits },
          switches: { ...this.switches },
          rods: [...this.rods]
        };
        sessionStorage.setItem("ful_reactor_profiles_v2", JSON.stringify(this.savedProfiles));
        this.completed.add(scen.id);
        sessionStorage.setItem("ful_reactor_done_v2", JSON.stringify(Array.from(this.completed)));
        this.onSound("confirm");
        this.onCommit(this.completed.size, REALISTIC_SCENARIOS.length);
        this._pushLog(`Смена «${scen.title}» принята и сохранена.`, "ok");
        this._setFeedback(`РЕЖИМ «${scen.title}» УТВЕРЖДЁН И СОХРАНЁН.`, "is-ok");
        this.render();
      }
    });

    this.mount.addEventListener("input", (e) => {
      const t = e.target;
      if (t.dataset.rcRod !== undefined) {
        const idx = Number(t.dataset.rcRod);
        let val = Number(t.value);
        if (!this.keyUnlocked && val > 72) {
          val = 72;
          t.value = "72";
          this._setFeedback("ОГРАНИЧИТЕЛЬ: без ключа стержни ограничены 72%.", "is-warn");
        }
        this.rods[idx] = val;
        const lbl = this.mount.querySelector(`[data-rc-rodval="${idx}"]`);
        if (lbl) lbl.textContent = `${val}%`;
      } else if (t.dataset.rcCirc) {
        const id = t.dataset.rcCirc;
        const c = this.getActiveCircuits().find((item) => item.id === id);
        let val = Number(t.value);
        const cap = OVERLOAD_EFFECTS[id] ? OVERLOAD_EFFECTS[id].threshold - 1 : c.max;
        if (!this.keyUnlocked && val > cap) {
          val = cap;
          t.value = String(cap);
          this._setFeedback("ОГРАНИЧИТЕЛЬ: поверните ключ, чтобы войти в зону перегруза.", "is-warn");
        }
        this.circuits[id] = val;
        const lbl = this.mount.querySelector(`[data-rc-cval="${id}"]`);
        if (lbl) lbl.textContent = `${val} ед.`;
      }
    });
  }

  render() {
    const scen = REALISTIC_SCENARIOS[this.scenarioIdx];
    const circuits = this.getActiveCircuits();
    const selMeta = NODE_META[this.selectedNode];

    const scenTabs = REALISTIC_SCENARIOS.map(
      (s, i) => `<button type="button" class="reactor-scen-btn ${i === this.scenarioIdx ? "active" : ""} ${this.completed.has(s.id) ? "is-done" : ""}" data-rc-act="scen" data-idx="${i}">${s.title}</button>`
    ).join("");

    const switchGroupsHtml = SWITCH_GROUPS.map(
      (grp) => `
      <div class="rc-group">
        <div class="rc-group-title">${grp.title}</div>
        <div class="rc-switch-grid">
          ${grp.items
            .map((it) => {
              const on = this.switches[it.id];
              const isDanger = DANGEROUS_TOGGLES.has(it.id);
              return `<button type="button" class="rc-sw ${on ? "is-on" : ""} ${isDanger && !this.keyUnlocked ? "is-guarded" : ""}" title="${it.hint}" data-rc-act="toggle" data-id="${it.id}">
                <span class="rc-sw-led"></span>
                <span class="rc-sw-lbl">${it.label}</span>
                <strong class="rc-sw-state">${on ? "ВКЛ" : "ВЫКЛ"}</strong>
              </button>`;
            })
            .join("")}
        </div>
      </div>`
    ).join("");

    const rodsHtml = this.rods
      .map(
        (val, i) => `
      <div class="rc-rod-row">
        <span>СУЗ-КАНАЛ ${i + 1}</span>
        <input type="range" min="0" max="100" step="1" value="${val}" data-rc-rod="${i}">
        <strong data-rc-rodval="${i}">${val}%</strong>
      </div>`
      )
      .join("");

    const circuitsHtml = circuits
      .map(
        (c) => `
      <div class="rc-circ-row">
        <div class="rc-circ-head">
          <span>${c.name} <small>(${c.sector})</small></span>
          <strong data-rc-cval="${c.id}">${this.circuits[c.id]} ед.</strong>
        </div>
        <input type="range" min="0" max="${c.max}" step="1" value="${this.circuits[c.id]}" data-rc-circ="${c.id}">
        <div class="rc-circ-meta">МИН: ${c.minSafe} • ОПТ: ${c.optimal} • МАКС: ${c.max}</div>
      </div>`
      )
      .join("");

    this.mount.innerHTML = `
      <div class="rc-scen-bar">${scenTabs}</div>
      <div class="rc-brief"><strong>${scen.title}:</strong> ${scen.desc}</div>
      <div id="rc-meltdown-banner" class="rc-meltdown-banner hidden"></div>

      <div class="rc-top-grid">
        <div class="rc-telemetry">
          <div class="rc-metric"><span>ТЕМП. ЯДРА</span><strong data-rc-temp>--</strong></div>
          <div class="rc-metric"><span>ДАВЛЕНИЕ 1К</span><strong data-rc-press>--</strong></div>
          <div class="rc-metric"><span>ПОТОК / Xe</span><strong><span data-rc-flux>--</span> / <span data-rc-xe>--</span></strong></div>
          <div class="rc-metric"><span>УРОВЕНЬ ПГ</span><strong data-rc-sg>--</strong></div>
          <div class="rc-metric"><span>ТУРБИНЫ</span><strong data-rc-rpm>--</strong></div>
          <div class="rc-metric"><span>СЕТЬ ГРК-01</span><strong><span data-rc-hz>--</span> • <span data-rc-pow>--</span></strong></div>
          <div class="rc-metric"><span>РАДИАЦИЯ</span><strong data-rc-rad>--</strong></div>
          <div class="rc-metric"><span>ЛИМИТ СМЕНЫ</span><strong>${scen.maxPower} ед.</strong></div>
          <div class="rc-metric"><span>КЛЮЧ ЗАЩИТЫ</span><strong class="${this.keyUnlocked ? "rc-bad" : "rc-ok"}">${this.keyUnlocked ? "СНЯТ" : "ЗАКРЫТ"}</strong></div>
        </div>
        <canvas id="rc-scope-canvas" class="rc-scope-canvas" width="380" height="106"></canvas>
      </div>

      <div class="rc-main-grid">
        <div class="rc-col-left">
          ${switchGroupsHtml}
          <div class="rc-group">
            <div class="rc-group-title">ЖУРНАЛ ОПЕРАТОРА ЯРУСА -4</div>
            <div id="rc-log-list" class="rc-log-list">
              ${this.logs.map((l) => `<div class="rc-log-item is-${l.level}"><span>[${l.time}]</span> ${l.text}</div>`).join("")}
            </div>
          </div>
        </div>

        <div class="rc-col-right">
          <div class="rc-group">
            <div class="rc-group-title">КАРТА ПОВРЕЖДЕНИЙ (СИНХРОНИЗИРОВАНА С 3D-КАРТОЙ БУНКЕРА)</div>
            <svg viewBox="0 0 420 215" class="rc-dmg-svg">
              <line x1="210" y1="28" x2="210" y2="185" stroke="#2d4432" stroke-width="3"/>
              <line x1="65" y1="106" x2="355" y2="106" stroke="#2d4432" stroke-width="3"/>
              <line x1="125" y1="106" x2="65" y2="182" stroke="#2d4432" stroke-width="2"/>
              <line x1="295" y1="106" x2="355" y2="182" stroke="#2d4432" stroke-width="2"/>
              <line x1="65" y1="28" x2="355" y2="28" stroke="#25392a" stroke-width="2"/>

              <g data-dmg="quarters" class="dmg-node is-ok"><rect x="14" y="10" width="96" height="34" rx="3"/><text x="62" y="25" text-anchor="middle">ЖИЛ. ЯРУС</text><text data-dmg-hp="quarters" x="62" y="39" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="airlock" class="dmg-node is-ok"><rect x="162" y="10" width="96" height="34" rx="3"/><text x="210" y="25" text-anchor="middle">ШЛЮЗ-01</text><text data-dmg-hp="airlock" x="210" y="39" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="archive" class="dmg-node is-ok"><rect x="310" y="10" width="96" height="34" rx="3"/><text x="358" y="25" text-anchor="middle">АРХИВ/ОМЕГА</text><text data-dmg-hp="archive" x="358" y="39" text-anchor="middle" class="dmg-hp">100%</text></g>

              <g data-dmg="air" class="dmg-node is-ok"><rect x="14" y="88" width="84" height="36" rx="3"/><text x="56" y="104" text-anchor="middle">ФИЛЬТРЫ</text><text data-dmg-hp="air" x="56" y="118" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="pumps" class="dmg-node is-ok"><rect x="108" y="88" width="66" height="36" rx="3"/><text x="141" y="104" text-anchor="middle">ГЦН 1К</text><text data-dmg-hp="pumps" x="141" y="118" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="core" class="dmg-node is-ok"><circle cx="210" cy="106" r="28"/><text x="210" y="103" text-anchor="middle">ЯДРО</text><text data-dmg-hp="core" x="210" y="117" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="pzr" class="dmg-node is-ok"><rect x="246" y="88" width="66" height="36" rx="3"/><text x="279" y="104" text-anchor="middle">КД (ДАВЛ)</text><text data-dmg-hp="pzr" x="279" y="118" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="turbine" class="dmg-node is-ok"><rect x="322" y="88" width="84" height="36" rx="3"/><text x="364" y="104" text-anchor="middle">ТУРБИНЫ</text><text data-dmg-hp="turbine" x="364" y="118" text-anchor="middle" class="dmg-hp">100%</text></g>

              <g data-dmg="well" class="dmg-node is-ok"><rect x="14" y="166" width="110" height="36" rx="3"/><text x="69" y="182" text-anchor="middle">СКВАЖИНА -5</text><text data-dmg-hp="well" x="69" y="196" text-anchor="middle" class="dmg-hp">100%</text></g>
              <g data-dmg="hx" class="dmg-node is-ok"><rect x="150" y="166" width="120" height="36" rx="3"/><text x="210" y="182" text-anchor="middle">ТЕПЛООБМЕННИК</text><text data-dmg-hp="hx" x="210" y="196" text-anchor="middle" class="dmg-hp">100%</text></g>
            </svg>
            <div class="rc-node-panel">
              <div>
                <strong>${selMeta.name} — <span id="rc-node-hp">${Math.round(this.health[this.selectedNode])}%</span></strong>
                <p>${selMeta.desc}</p>
              </div>
              <div class="rc-node-btns">
                ${this.onOpenMapNode ? `<button type="button" class="hw-btn" data-rc-act="open-map-node">НА 3D-КАРТЕ</button>` : ""}
                <button type="button" class="hw-btn" data-rc-act="repair">РЕМОНТ (+35%)</button>
              </div>
            </div>
          </div>

          <div class="rc-group">
            <div class="rc-group-title rc-title-row">
              <span>СТЕРЖНИ СУЗ (4 КАНАЛА) • СРЕД.: <span data-rc-rodavg>${this.getAvgRod()}%</span></span>
              <span class="rc-rod-btns">
                <button type="button" class="sh-mini" data-rc-act="rod-step" data-delta="-10">−10% ВСЕ</button>
                <button type="button" class="sh-mini" data-rc-act="rod-step" data-delta="10">+10% ВСЕ</button>
              </span>
            </div>
            ${rodsHtml}
          </div>

          <div class="rc-group">
            <div class="rc-group-title">РАСПРЕДЕЛЕНИЕ НАГРУЗКИ ПО ЯРУСАМ (6)</div>
            <div class="rc-circ-grid">${circuitsHtml}</div>
          </div>
        </div>
      </div>

      <div class="rc-footer">
        <div id="rc-feedback" class="rc-feedback">Защита включена по умолчанию. Поверните ключ-ограничитель, чтобы снять блокировки и открыть опасные режимы.</div>
        <div class="rc-actions">
          <button type="button" class="hw-btn ${this.keyUnlocked ? "rc-key-open" : ""}" data-rc-act="key">
            ${this.keyUnlocked ? "КЛЮЧ: ОГРАНИЧЕНИЕ СНЯТО" : "КЛЮЧ: ЗАЩИТА ВКЛ"}
          </button>
          <button type="button" class="hw-btn" data-rc-act="autobalance">АВТО-БАЛАНС</button>
          <button type="button" class="hw-btn" data-rc-act="reset">СБРОС СМЕНЫ</button>
          <button type="button" class="hw-btn hw-btn-danger" data-rc-act="scram">АЗ-5 (SCRAM)</button>
          <button type="button" class="radio-lock-btn" data-rc-act="commit">УТВЕРДИТЬ РЕЖИМ</button>
        </div>
      </div>
    `;

    this._updateLiveDOM(this.getActiveHazardIds());
  }

  start() {
    this.render();
    this._startScope();
    this.onDamageChange({ ...this.health });
    if (this.tickTimer) return;
    this.tickTimer = setInterval(() => this._physicsStep(), 350);
  }

  stop() {
    if (this.tickTimer) {
      clearInterval(this.tickTimer);
      this.tickTimer = null;
    }
    if (this.scopeRaf) {
      cancelAnimationFrame(this.scopeRaf);
      this.scopeRaf = null;
    }
  }
}