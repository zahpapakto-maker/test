let svgUid = 0;

export const RESIDENTS = [
  {
    id: "npc_kovalev",
    name: "Виктор Ковалёв",
    age: 52,
    role: "Старший инженер энергоузла",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "НА СМЕНЕ",
    stats: { tech: 94, end: 74, loy: 88 },
    quote: "«Если стрелка давления не дрожит — значит, датчик сдох, а не смена спокойная.»",
    lore: "Пережил первый пуск ГРК-01 ещё до закрытия Шлюза-01. Знает звук каждого подшипника ГЦН на слух, но упорно отказывается передавать ключи блокировки молодым стажёрам.",
    face: {
      bg: "reactor", skin: "#bf9370", shade: "#6b472e", deep: "#3b2314", shape: "square",
      hair: "receding", hairColor: "#75726b", eyes: "narrow", brow: "heavy",
      nose: "broad", mouth: "grim", beard: "stubble", gear: "goggles_up",
      outfit: "engineer", scar: "cheek", ageLines: true
    }
  },
  {
    id: "npc_savelieva",
    name: "Ирина Савельева",
    age: 34,
    role: "Оператор стержней СУЗ",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "НА СМЕНЕ",
    stats: { tech: 91, end: 68, loy: 76 },
    quote: "«Ксеноновая яма прощает ошибки только тем, кто умеет ждать.»",
    lore: "Бывшая физик-ядерщик из научного городка под Сциулом. Ведёт тайный тетрадный журнал всех аномальных скачков потока — считает, что теплообменник яруса -4 скрывает заводской брак.",
    face: {
      bg: "reactor", skin: "#d6ad8e", shade: "#825a41", deep: "#472c1c", shape: "oval",
      hair: "bun", hairColor: "#2c221c", eyes: "sharp", brow: "arched",
      nose: "thin", mouth: "neutral", beard: "none", gear: "glasses",
      outfit: "engineer", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_gromov",
    name: "Артём Громов",
    age: 41,
    role: "Дежурный турбинист ТГ-1",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "ОТДЫХ",
    stats: { tech: 82, end: 86, loy: 64 },
    quote: "«Три тысячи оборотов — и я слышу песню. Две восемьсот — пора бежать к дизелю.»",
    lore: "Потерял часть слуха при первом гидроударе, но остался на ярусе -4. Часто спорит с Госсоветом из-за урезанных лимитов мощности во время пылевых бурь.",
    face: {
      bg: "reactor", skin: "#b08262", shade: "#634029", deep: "#361f12", shape: "heavy",
      hair: "buzz", hairColor: "#382c23", eyes: "tired", brow: "heavy",
      nose: "crooked", mouth: "smirk", beard: "goatee", gear: "headset",
      outfit: "engineer", scar: "brow", ageLines: true
    }
  },
  {
    id: "npc_zhdanov",
    name: "Олег Жданов",
    age: 59,
    role: "Начальник артезианской скважины",
    dept: "Скважина и фильтры (Ярус -5)",
    shelterRoom: "water",
    mapRooms: ["deep_well"],
    mapTarget: { floorId: "L5", roomId: "deep_well" },
    status: "НА СМЕНЕ",
    stats: { tech: 85, end: 79, loy: 91 },
    quote: "«Без электричества протянете сутки. Без моих фильтров — три часа.»",
    lore: "Тридцать лет бурил шахты до войны. Спит прямо в дежурке у нижних клапанов яруса -5, потому что не доверяет автоматическим датчикам уровня воды.",
    face: {
      bg: "water", skin: "#ad8468", shade: "#5e3e2c", deep: "#301d13", shape: "gaunt",
      hair: "bald", hairColor: "#8f8b82", eyes: "tired", brow: "heavy",
      nose: "broad", mouth: "grim", beard: "full", gear: "respirator_neck",
      outfit: "vault", scar: "cheek", ageLines: true
    }
  },
  {
    id: "npc_malinina",
    name: "Татьяна Малинина",
    age: 29,
    role: "Техник угольных кассет",
    dept: "Скважина и фильтры (Ярус -5)",
    shelterRoom: "water",
    mapRooms: ["deep_well"],
    mapTarget: { floorId: "L5", roomId: "deep_well" },
    status: "НА СМЕНЕ",
    stats: { tech: 78, end: 75, loy: 82 },
    quote: "«Когда на поверхности буря, я по цвету пыли в решётках угадываю направление ветра.»",
    lore: "Выросла уже внутри ГРК-01 и ни разу не видела неба вживую. Коллекционирует мелкие обломки, которые затягивает в верхние воздухозаборники.",
    face: {
      bg: "water", skin: "#d9b396", shade: "#8a6249", deep: "#4a3020", shape: "oval",
      hair: "short", hairColor: "#5e3b26", eyes: "wide", brow: "soft",
      nose: "small", mouth: "neutral", beard: "none", gear: "goggles_on",
      outfit: "vault", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_belyaev",
    name: "Фёдор Беляев",
    age: 47,
    role: "Агроном гидропоники",
    dept: "Гидропоника и столовая (Ярус -3)",
    shelterRoom: "hydro",
    mapRooms: ["hydroponics", "mess_hall"],
    mapTarget: { floorId: "L3", roomId: "hydroponics" },
    status: "НА СМЕНЕ",
    stats: { tech: 74, end: 70, loy: 85 },
    quote: "«Фитолампа моргнула — тридцать человек останутся без зелени до конца месяца.»",
    lore: "Единственный, кому удалось спасти довоенные семена томатов и шалфея. Тайно выращивает в дальнем лотке немного горького табака на обмен с техниками.",
    face: {
      bg: "hydro", skin: "#c09472", shade: "#704b32", deep: "#3d2616", shape: "oval",
      hair: "messy", hairColor: "#52463a", eyes: "calm", brow: "soft",
      nose: "broad", mouth: "smirk", beard: "mustache", gear: "none",
      outfit: "civ", scar: "none", ageLines: true
    }
  },
  {
    id: "npc_voronova",
    name: "Нина Воронова",
    age: 38,
    role: "Заведующая рационом столовой",
    dept: "Гидропоника и столовая (Ярус -3)",
    shelterRoom: "hydro",
    mapRooms: ["mess_hall", "quarters_north"],
    mapTarget: { floorId: "L3", roomId: "mess_hall" },
    status: "НА СМЕНЕ",
    stats: { tech: 56, end: 81, loy: 79 },
    quote: "«Пайки урезают наверху, а в глаза голодной смене смотрю я.»",
    lore: "Держит столовую в железной дисциплине. Знает все сплетни жилого яруса раньше службы безопасности, потому что люди развязывают языки за горячим супом.",
    face: {
      bg: "hydro", skin: "#cc9f7e", shade: "#7c543b", deep: "#452a1b", shape: "heavy",
      hair: "bun", hairColor: "#463125", eyes: "sharp", brow: "heavy",
      nose: "small", mouth: "grim", beard: "none", gear: "none",
      outfit: "civ", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_karpov",
    name: "Степан Карпов",
    age: 45,
    role: "Мастер-робототехник",
    dept: "Ремонтные цеха (Ярус -4)",
    shelterRoom: "workshop",
    mapRooms: ["robot_bay"],
    mapTarget: { floorId: "L4", roomId: "robot_bay" },
    status: "НА СМЕНЕ",
    stats: { tech: 96, end: 76, loy: 71 },
    quote: "«Протектрон не ноет, не просит паёк и не голосует в Госсовете. Идеальный коллега.»",
    lore: "Собирает запчасти из списанных узлов и перепрошивает Мистеров Помощников. Подозревают, что именно он смастерил скрытый обход для радиопоста на верхнем уровне.",
    face: {
      bg: "workshop", skin: "#a87e60", shade: "#5c3b26", deep: "#301c10", shape: "gaunt",
      hair: "messy", hairColor: "#282522", eyes: "narrow", brow: "arched",
      nose: "thin", mouth: "smirk", beard: "stubble", gear: "eyepiece",
      outfit: "engineer", scar: "brow", ageLines: true
    }
  },
  {
    id: "npc_dyakov",
    name: "Павел Дьяков",
    age: 26,
    role: "Сварщик-расчистчик завалов",
    dept: "Ремонтные цеха (Ярус -4)",
    shelterRoom: "workshop",
    mapRooms: ["robot_bay", "escape_tunnel"],
    mapTarget: { floorId: "L4", roomId: "robot_bay" },
    status: "НА СМЕНЕ",
    stats: { tech: 69, end: 93, loy: 74 },
    quote: "«За третьим завалом бетон теплее, чем должен быть. Либо трубы, либо старая ветка.»",
    lore: "Возглавляет бригады расчистки заваленных отсеков под новое строительство. Мечтает пробиться через «Тоннель-Б» и увидеть, что осталось от старого завода.",
    face: {
      bg: "workshop", skin: "#cc9d7c", shade: "#7a5339", deep: "#422919", shape: "square",
      hair: "buzz", hairColor: "#6b4b2e", eyes: "wide", brow: "heavy",
      nose: "broad", mouth: "neutral", beard: "none", gear: "goggles_up",
      outfit: "vault", scar: "chin", ageLines: false
    }
  },
  {
    id: "npc_orlova",
    name: "Елена Орлова",
    age: 43,
    role: "Главный врач медблока",
    dept: "Медицинский блок (Ярус -2)",
    shelterRoom: "medbay",
    mapRooms: ["medbay"],
    mapTarget: { floorId: "L2", roomId: "medbay" },
    status: "НА СМЕНЕ",
    stats: { tech: 89, end: 66, loy: 86 },
    quote: "«Антирадин — не леденец. Несите его мне по рецепту, а не по дружбе.»",
    lore: "Провела десятки полевых операций в первые месяцы изоляции. Хранит строгий учёт стимуляторов и категорически против их раздачи фракциям без медицинских показаний.",
    face: {
      bg: "medbay", skin: "#d7b59e", shade: "#876552", deep: "#4a3327", shape: "oval",
      hair: "short", hairColor: "#7e7871", eyes: "calm", brow: "soft",
      nose: "thin", mouth: "neutral", beard: "none", gear: "glasses",
      outfit: "med", scar: "none", ageLines: true
    }
  },
  {
    id: "npc_ryabov",
    name: "Дмитрий Рябов",
    age: 31,
    role: "Фармаколог-радиобиолог",
    dept: "Медицинский блок (Ярус -2)",
    shelterRoom: "medbay",
    mapRooms: ["medbay"],
    mapTarget: { floorId: "L2", roomId: "medbay" },
    status: "НА СМЕНЕ",
    stats: { tech: 86, end: 61, loy: 69 },
    quote: "«Психологическая усталость от стен без окон бьёт по сменам сильнее радиации.»",
    lore: "Изучает влияние замкнутого цикла и люминофорного света на нервную систему персонала. Считает, что кофейные перерывы на посту реально снижают число ошибок операторов.",
    face: {
      bg: "medbay", skin: "#d2ab90", shade: "#805e49", deep: "#452e20", shape: "gaunt",
      hair: "receding", hairColor: "#382c24", eyes: "tired", brow: "arched",
      nose: "thin", mouth: "grim", beard: "goatee", gear: "none",
      outfit: "med", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_volkov",
    name: "Майор Илья Волков",
    age: 49,
    role: "Комендант Шлюза-01",
    dept: "Шлюз-01 и Караул (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main", "escape_tunnel"],
    mapTarget: { floorId: "L0", roomId: "airlock_main" },
    status: "НА ПОСТУ",
    stats: { tech: 63, end: 95, loy: 93 },
    quote: "«Гермоворота открываются только по двум подписям. Третьей попытки не бывает.»",
    lore: "Бывший офицер внутренней охраны. Лично отбирает бойцов в разведвылазки на поверхность и спит с ключами от оружейной на цепочке.",
    face: {
      bg: "security", skin: "#b38668", shade: "#64422c", deep: "#331e12", shape: "square",
      hair: "buzz", hairColor: "#585652", eyes: "narrow", brow: "heavy",
      nose: "crooked", mouth: "grim", beard: "stubble", gear: "helmet",
      outfit: "security", scar: "cheek", ageLines: true
    }
  },
  {
    id: "npc_taranova",
    name: "Кира Таранова",
    age: 28,
    role: "Командир разведотряда",
    dept: "Шлюз-01 и Караул (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main"],
    mapTarget: { floorId: "L0", roomId: "airlock_main" },
    status: "ГОТОВА К ВЫЛАЗКЕ",
    stats: { tech: 72, end: 92, loy: 78 },
    quote: "«Лес вокруг вышки тихий, но следы на грунтовой дороге появляются каждую неделю.»",
    lore: "Провела двенадцать успешных вылазок к посольству в Сциуле и старой телебашне. Рисует на полях карт собственные тропы обхода радиационных карманов.",
    face: {
      bg: "security", skin: "#c99b7a", shade: "#754f36", deep: "#3e2618", shape: "oval",
      hair: "short", hairColor: "#241d19", eyes: "sharp", brow: "arched",
      nose: "small", mouth: "smirk", beard: "none", gear: "respirator_neck",
      outfit: "security", scar: "brow", ageLines: false
    }
  },
  {
    id: "npc_sokolov",
    name: "Сергей Соколов",
    age: 36,
    role: "Радист перехвата «Волна-7»",
    dept: "Шлюз-01 и Связь (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main", "radar_shaft"],
    mapTarget: { floorId: "L0", roomId: "radar_shaft" },
    status: "НА ПОСТУ",
    stats: { tech: 88, end: 69, loy: 80 },
    quote: "«В эфире между 92 и 105 мегагерц кто-то всё ещё крутит довоенные позывные.»",
    lore: "Отвечает за антенну на поверхностной вышке. Уверен, что сигнал на одной из частот идёт не от автоматического маяка, а от другого уцелевшего комплекса.",
    face: {
      bg: "security", skin: "#cca68c", shade: "#7b5b46", deep: "#422e20", shape: "gaunt",
      hair: "messy", hairColor: "#4a382b", eyes: "wide", brow: "soft",
      nose: "thin", mouth: "neutral", beard: "stubble", gear: "headset",
      outfit: "vault", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_morozov",
    name: "Аркадий Морозов",
    age: 61,
    role: "Главный архивариус «Летописи»",
    dept: "Архив и Омега (Ярус -5)",
    shelterRoom: "workshop",
    mapRooms: ["national_archive", "cryo_server"],
    mapTarget: { floorId: "L5", roomId: "national_archive" },
    status: "В АРХИВЕ",
    stats: { tech: 83, end: 52, loy: 90 },
    quote: "«Сотрите магнитные ленты — и через поколение мы забудем, зачем строили этот бункер.»",
    lore: "Хранитель довоенных реестров Ларвинии и автор заметок в служебном блокноте. Ненавидит перепады напряжения на шине архива и лично переписывает ветхие описи.",
    face: {
      bg: "archive", skin: "#cfb39e", shade: "#7c6251", deep: "#423226", shape: "gaunt",
      hair: "bald", hairColor: "#9e9a92", eyes: "narrow", brow: "soft",
      nose: "thin", mouth: "neutral", beard: "mustache", gear: "glasses",
      outfit: "council", scar: "none", ageLines: true
    }
  },
  {
    id: "npc_krylova",
    name: "Вера Крылова",
    age: 44,
    role: "Секретарь Государственного совета",
    dept: "Аппарат управления (Ярус -1)",
    shelterRoom: "hydro",
    mapRooms: ["council_hall", "pres_office"],
    mapTarget: { floorId: "L1", roomId: "council_hall" },
    status: "НА ЗАСЕДАНИИ",
    stats: { tech: 67, end: 64, loy: 84 },
    quote: "«Компромисс — это когда недовольны все шесть фракций, но никто не стреляет.»",
    lore: "Готовит входящие донесения на стол визирующего. Умеет сгладить любой конфликт между ведомствами, но тщательно запоминает, кто и когда нарушил устав.",
    face: {
      bg: "council", skin: "#d4ae93", shade: "#825f49", deep: "#473021", shape: "oval",
      hair: "bun", hairColor: "#574336", eyes: "sharp", brow: "arched",
      nose: "thin", mouth: "grim", beard: "none", gear: "none",
      outfit: "council", scar: "none", ageLines: true
    }
  },
  {
    id: "npc_lebedev",
    name: "Николай Лебедев",
    age: 55,
    role: "Староста жилого блока «Север»",
    dept: "Жилой сектор (Ярус -3)",
    shelterRoom: "water",
    mapRooms: ["quarters_north"],
    mapTarget: { floorId: "L3", roomId: "quarters_north" },
    status: "В СЕКТОРЕ",
    stats: { tech: 59, end: 73, loy: 67 },
    quote: "«Людям не нужны громкие речи. Дайте им тёплую воду и свет без мигания.»",
    lore: "Представляет интересы 85 гражданских обитателей ГРК-01. Первый поднимает шум при блэкауте, но сам же организует добровольцев на расчистку фильтров.",
    face: {
      bg: "council", skin: "#ba9074", shade: "#6b4933", deep: "#382215", shape: "heavy",
      hair: "receding", hairColor: "#75726b", eyes: "tired", brow: "heavy",
      nose: "broad", mouth: "neutral", beard: "full", gear: "none",
      outfit: "civ", scar: "chin", ageLines: true
    }
  },
  {
    id: "npc_valentine",
    name: "Андрей Валентайн",
    age: 46,
    role: "Председатель Госсовета ФУЛ",
    dept: "Кабинет Председателя (Ярус -1)",
    shelterRoom: "security",
    mapRooms: ["pres_office", "council_hall"],
    mapTarget: { floorId: "L1", roomId: "pres_office" },
    status: "В КАБИНЕТЕ",
    stats: { tech: 80, end: 88, loy: 99 },
    quote: "«Государство держится на том, кто готов взять ответственность первым.»",
    lore: "Глава уцелевшего аппарата Ларвинии. Именно он настоял на жёсткой изоляции ГРК-01 и сохранении единого Временного устава до стабилизации обстановки на поверхности.",
    face: {
      bg: "council", skin: "#dab89d", shade: "#856149", deep: "#472e1e", shape: "square",
      hair: "wavy", hairColor: "#c8b176", eyes: "sharp", brow: "heavy",
      nose: "thin", mouth: "neutral", beard: "none", gear: "none",
      outfit: "chairman", scar: "none", ageLines: false
    }
  }
];

const BG_THEMES = {
  reactor: ["#36210c", "#0c0805", "#ffb62e"],
  water: ["#102930", "#050d10", "#4cc3d9"],
  hydro: ["#142e17", "#060e07", "#5ad970"],
  workshop: ["#2d2418", "#0c0a07", "#d49a4c"],
  medbay: ["#1a2d2b", "#070e0d", "#87d6c5"],
  security: ["#2e1a18", "#0b0707", "#d15444"],
  archive: ["#152419", "#060b07", "#3dff72"],
  council: ["#2c1d15", "#0c0806", "#d4aa59"]
};

const OUTFIT_COLORS = {
  vault: { main: "#28394c", trim: "#cfa742", shade: "#16202b" },
  engineer: { main: "#4c3e2b", trim: "#c27829", shade: "#2b2216" },
  med: { main: "#aeb9b4", trim: "#a32d2d", shade: "#6d7873" },
  security: { main: "#292f29", trim: "#6e7a6a", shade: "#161a16" },
  council: { main: "#2d2a30", trim: "#967d4c", shade: "#18161a" },
  chairman: { main: "#422232", trim: "#deb854", shade: "#24111b" },
  civ: { main: "#52483b", trim: "#85745b", shade: "#2e2820" }
};

export function renderPortraitSVG(npc, size = 112) {
  const uid = `f1_${++svgUid}`;
  const f = npc.face;
  const [bgA, bgB, bgAccent] = BG_THEMES[f.bg] || BG_THEMES.archive;
  const cloth = OUTFIT_COLORS[f.outfit] || OUTFIT_COLORS.vault;
  const detailed = size >= 64;

  const headPath =
    f.shape === "square"
      ? "M37,44 C37,23 83,23 83,44 L82,76 C81,89 72,96 60,97 C48,96 39,89 38,76 Z"
      : f.shape === "gaunt"
        ? "M40,42 C40,22 80,22 80,42 L77,73 C75,88 67,97 60,98 C53,97 45,88 43,73 Z"
        : f.shape === "heavy"
          ? "M34,45 C34,22 86,22 86,45 L85,77 C84,92 73,98 60,99 C47,98 36,92 35,77 Z"
          : "M38,43 C38,22 82,22 82,43 L80,74 C79,89 70,97 60,97 C50,97 41,89 40,74 Z";

  let hairSvg = "";
  if (f.hair === "buzz") {
    hairSvg = `<path d="M37,44 C38,21 82,21 83,44 C76,33 44,33 37,44 Z" fill="${f.hairColor}" opacity="0.9"/>`;
  } else if (f.hair === "receding") {
    hairSvg = `<path d="M37,47 C37,30 45,24 52,27 C46,33 43,39 41,49 Z M83,47 C83,30 75,24 68,27 C74,33 77,39 79,49 Z" fill="${f.hairColor}"/>`;
  } else if (f.hair === "short") {
    hairSvg = `<path d="M35,50 C34,21 86,21 85,50 C80,35 72,32 60,32 C48,32 40,35 35,50 Z" fill="${f.hairColor}"/>`;
  } else if (f.hair === "messy") {
    hairSvg = `<path d="M33,51 C32,19 88,19 87,51 L82,39 L74,33 L67,39 L58,30 L49,38 L41,33 Z" fill="${f.hairColor}"/>`;
  } else if (f.hair === "bun") {
    hairSvg = `<circle cx="60" cy="20" r="11" fill="${f.hairColor}" stroke="#1a120d" stroke-width="1"/><path d="M35,53 C35,21 85,21 85,53 C78,36 42,36 35,53 Z" fill="${f.hairColor}"/>`;
  } else if (f.hair === "wavy") {
    hairSvg = `<path d="M32,54 C30,17 90,17 88,54 L84,72 C79,57 79,37 60,34 C41,37 41,57 36,72 Z" fill="${f.hairColor}"/>`;
  }

  let beardSvg = "";
  if (f.beard === "stubble") {
    beardSvg = `<path d="M39,71 C41,89 50,96 60,97 C70,96 79,89 81,71 C75,79 45,79 39,71 Z" fill="#17110d" opacity="0.3"/>`;
  } else if (f.beard === "goatee") {
    beardSvg = `<path d="M50,79 Q60,76 70,79 L68,95 Q60,99 52,95 Z" fill="${f.hairColor}" opacity="0.9"/>`;
  } else if (f.beard === "mustache") {
    beardSvg = `<path d="M46,76 Q60,70 74,76 Q60,81 46,76 Z" fill="${f.hairColor}"/>`;
  } else if (f.beard === "full") {
    beardSvg = `<path d="M38,68 C38,89 49,100 60,101 C71,100 82,89 82,68 C75,78 68,77 60,77 C52,77 45,78 38,68 Z" fill="${f.hairColor}"/>`;
  }

  const eyeY = 55;
  const eyeH = f.eyes === "narrow" ? 2.3 : f.eyes === "wide" ? 4.3 : 3.3;
  const browY = f.brow === "heavy" ? 48 : 46;
  const browW = f.brow === "heavy" ? 3.3 : 1.9;

  const mouthSvg =
    f.mouth === "smirk"
      ? `<path d="M50,81 Q61,84 71,78" fill="none" stroke="${f.deep}" stroke-width="2.2" stroke-linecap="round"/><path d="M53,84 Q60,86 67,83" fill="none" stroke="${f.shade}" stroke-width="1.2"/>`
      : f.mouth === "grim"
        ? `<path d="M48,82 Q60,78 72,82" fill="none" stroke="${f.deep}" stroke-width="2.3" stroke-linecap="round"/><path d="M53,85 Q60,84 67,85" fill="none" stroke="${f.shade}" stroke-width="1.1"/>`
        : `<line x1="50" y1="81" x2="70" y2="81" stroke="${f.deep}" stroke-width="2.1" stroke-linecap="round"/><line x1="54" y1="84" x2="66" y2="84" stroke="${f.shade}" stroke-width="1.1"/>`;

  const ageLinesSvg = f.ageLines
    ? `<path d="M47,41 Q60,39 73,41 M49,44 Q60,42.5 71,44" fill="none" stroke="${f.deep}" stroke-width="1" opacity="0.45"/>
       <path d="M44,68 Q47,75 50,79 M76,68 Q73,75 70,79" fill="none" stroke="${f.deep}" stroke-width="1.1" opacity="0.4"/>`
    : "";

  let scarSvg = "";
  if (f.scar === "cheek") scarSvg = `<path d="M68,61 L76,76" stroke="#591e1a" stroke-width="1.9" stroke-linecap="round"/><path d="M69,62 L77,77" stroke="#dfbaa0" stroke-width="0.7" opacity="0.45"/>`;
  else if (f.scar === "brow") scarSvg = `<path d="M43,43 L49,54" stroke="#591e1a" stroke-width="1.9" stroke-linecap="round"/>`;
  else if (f.scar === "chin") scarSvg = `<path d="M56,87 L61,95" stroke="#591e1a" stroke-width="1.7" stroke-linecap="round"/>`;

  let gearSvg = "";
  if (f.gear === "glasses") {
    gearSvg = `
      <rect x="41" y="50" width="15" height="10" rx="2" fill="rgba(180,235,220,0.18)" stroke="#1f1e1c" stroke-width="1.7"/>
      <rect x="64" y="50" width="15" height="10" rx="2" fill="rgba(180,235,220,0.18)" stroke="#1f1e1c" stroke-width="1.7"/>
      <line x1="56" y1="54" x2="64" y2="54" stroke="#1f1e1c" stroke-width="1.7"/>`;
  } else if (f.gear === "goggles_up") {
    gearSvg = `
      <rect x="37" y="33" width="46" height="6" fill="#26201a"/>
      <circle cx="49" cy="36" r="7.5" fill="#324238" stroke="#968158" stroke-width="2.2"/>
      <circle cx="71" cy="36" r="7.5" fill="#324238" stroke="#968158" stroke-width="2.2"/>
      <circle cx="47" cy="34" r="1.8" fill="#a8e8bc" opacity="0.5"/>
      <circle cx="69" cy="34" r="1.8" fill="#a8e8bc" opacity="0.5"/>`;
  } else if (f.gear === "goggles_on") {
    gearSvg = `
      <rect x="36" y="52" width="48" height="5" fill="#211d19"/>
      <circle cx="49" cy="55" r="7.8" fill="#1e4734" stroke="#a68d58" stroke-width="2.2"/>
      <circle cx="71" cy="55" r="7.8" fill="#1e4734" stroke="#a68d58" stroke-width="2.2"/>
      <circle cx="46.5" cy="52.5" r="2.1" fill="#8dffb0" opacity="0.72"/>
      <circle cx="68.5" cy="52.5" r="2.1" fill="#8dffb0" opacity="0.72"/>`;
  } else if (f.gear === "eyepiece") {
    gearSvg = `
      <line x1="38" y1="54" x2="78" y2="54" stroke="#242424" stroke-width="2.2"/>
      <circle cx="71" cy="55" r="6.8" fill="#152b1d" stroke="#c2984c" stroke-width="2.2"/>
      <circle cx="71" cy="55" r="2.4" fill="#3dff72"/>`;
  } else if (f.gear === "headset") {
    gearSvg = `
      <path d="M35,54 C35,19 85,19 85,54" fill="none" stroke="#262927" stroke-width="3.2"/>
      <rect x="32" y="49" width="6.5" height="15" rx="2" fill="#3d443f" stroke="#181a18" stroke-width="1"/>
      <rect x="81.5" y="49" width="6.5" height="15" rx="2" fill="#3d443f" stroke="#181a18" stroke-width="1"/>
      <path d="M83,63 Q78,80 65,81" fill="none" stroke="#1d1f1e" stroke-width="2"/>`;
  } else if (f.gear === "helmet") {
    gearSvg = `
      <path d="M33,46 C32,16 88,16 87,46 Z" fill="#2c342b" stroke="#141814" stroke-width="2.2"/>
      <path d="M34,43 Q60,37 86,43" fill="none" stroke="#657061" stroke-width="2.2"/>`;
  } else if (f.gear === "respirator_neck") {
    gearSvg = `
      <rect x="45" y="96" width="30" height="13" rx="4" fill="#2a302b" stroke="#606c62" stroke-width="1.6"/>
      <circle cx="52" cy="102.5" r="3.2" fill="#141715"/><circle cx="68" cy="102.5" r="3.2" fill="#141715"/>`;
  }

  return `
    <svg class="f1-portrait" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="${npc.name}">
      <defs>
        <radialGradient id="${uid}_bg" cx="46%" cy="36%" r="70%">
          <stop offset="0%" stop-color="${bgA}"/>
          <stop offset="100%" stop-color="${bgB}"/>
        </radialGradient>
        <radialGradient id="${uid}_skin" cx="35%" cy="32%" r="74%">
          <stop offset="0%" stop-color="${f.skin}"/>
          <stop offset="68%" stop-color="${f.shade}"/>
          <stop offset="100%" stop-color="${f.deep}"/>
        </radialGradient>
        <linearGradient id="${uid}_cloth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${cloth.main}"/>
          <stop offset="100%" stop-color="${cloth.shade}"/>
        </linearGradient>
        <pattern id="${uid}_scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="rgba(0,0,0,0.2)"/>
        </pattern>
      </defs>

      <rect width="120" height="120" fill="url(#${uid}_bg)"/>
      <line x1="0" y1="24" x2="120" y2="24" stroke="${bgAccent}" stroke-opacity="0.16" stroke-width="2.5"/>
      <line x1="16" y1="0" x2="16" y2="120" stroke="${bgAccent}" stroke-opacity="0.12" stroke-width="4"/>
      <line x1="104" y1="0" x2="104" y2="120" stroke="${bgAccent}" stroke-opacity="0.12" stroke-width="4"/>
      ${detailed ? `<circle cx="16" cy="24" r="3.5" fill="${bgAccent}" opacity="0.28"/><circle cx="104" cy="24" r="3.5" fill="${bgAccent}" opacity="0.28"/>` : ""}

      <path d="M10,120 C14,95 35,91 60,91 C85,91 106,95 110,120 Z" fill="url(#${uid}_cloth)" stroke="#100e0c" stroke-width="2"/>
      <path d="M43,93 L60,114 L77,93" fill="none" stroke="${cloth.trim}" stroke-width="3.4"/>
      <rect x="49" y="83" width="22" height="19" rx="6" fill="${f.shade}"/>
      <path d="M49,89 Q60,98 71,89 L71,100 L49,100 Z" fill="${f.deep}" opacity="0.45"/>

      <ellipse cx="37.5" cy="61" rx="4.2" ry="7.2" fill="${f.shade}" stroke="${f.deep}" stroke-width="1"/>
      <ellipse cx="82.5" cy="61" rx="4.2" ry="7.2" fill="${f.shade}" stroke="${f.deep}" stroke-width="1"/>
      <path d="${headPath}" fill="url(#${uid}_skin)" stroke="${f.deep}" stroke-width="1.6"/>
      <path d="${headPath}" fill="none" stroke="${bgAccent}" stroke-opacity="0.22" stroke-width="1.2"/>

      <ellipse cx="49" cy="56" rx="8" ry="5.5" fill="${f.deep}" opacity="0.24"/>
      <ellipse cx="71" cy="56" rx="8" ry="5.5" fill="${f.deep}" opacity="0.24"/>
      <path d="M42,67 Q47,73 53,70" fill="none" stroke="${f.deep}" stroke-width="1.7" opacity="0.48"/>
      <path d="M78,67 Q73,73 67,70" fill="none" stroke="${f.deep}" stroke-width="1.7" opacity="0.48"/>
      <path d="M60,53 L57,68 Q60,72 64,68" fill="none" stroke="${f.deep}" stroke-width="1.7" stroke-linecap="round"/>

      <ellipse cx="49" cy="${eyeY}" rx="5" ry="${eyeH}" fill="#e2dcd0"/>
      <ellipse cx="71" cy="${eyeY}" rx="5" ry="${eyeH}" fill="#e2dcd0"/>
      <circle cx="49.5" cy="${eyeY}" r="2.2" fill="#181512"/>
      <circle cx="71.5" cy="${eyeY}" r="2.2" fill="#181512"/>
      ${detailed ? `<circle cx="48.5" cy="${eyeY - 0.8}" r="0.8" fill="#ffffff" opacity="0.75"/><circle cx="70.5" cy="${eyeY - 0.8}" r="0.8" fill="#ffffff" opacity="0.75"/>` : ""}
      <path d="M41,${browY + 1} Q49,${browY - 2.2} 56,${browY + 1}" fill="none" stroke="${f.hairColor}" stroke-width="${browW}" stroke-linecap="round"/>
      <path d="M64,${browY + 1} Q71,${browY - 2.2} 79,${browY + 1}" fill="none" stroke="${f.hairColor}" stroke-width="${browW}" stroke-linecap="round"/>

      ${ageLinesSvg}
      ${mouthSvg}
      ${beardSvg}
      ${scarSvg}
      ${hairSvg}
      ${gearSvg}

      <rect width="120" height="120" fill="url(#${uid}_scan)" pointer-events="none"/>
      <rect x="2" y="2" width="116" height="116" fill="none" stroke="#3f4d3d" stroke-width="3"/>
    </svg>`;
}

export function getResidentById(id) {
  return RESIDENTS.find((r) => r.id === id) || null;
}

export function getResidentsByShelterRoom(roomId) {
  return RESIDENTS.filter((r) => r.shelterRoom === roomId);
}

export function getResidentsByMapRoom(mapRoomId) {
  return RESIDENTS.filter((r) => r.mapRooms.includes(mapRoomId));
}

const DEPT_FILTERS = [
  { id: "ALL", label: "ВСЕ (18)" },
  { id: "reactor", label: "ЭНЕРГОУЗЕЛ" },
  { id: "water", label: "СКВАЖИНА -5" },
  { id: "hydro", label: "ГИДРОПОНИКА" },
  { id: "workshop", label: "ЦЕХА / АРХИВ" },
  { id: "medbay", label: "МЕДБЛОК" },
  { id: "security", label: "ШЛЮЗ-01" }
];

export class ResidentRoster {
  constructor(mount, options = {}) {
    this.mount = mount;
    this.onSound = options.onSound || (() => {});
    this.onOpenMapRoom = options.onOpenMapRoom || null;
    this.filter = "ALL";
    this.selectedId = RESIDENTS[0].id;

    this.mount.addEventListener("click", (e) => {
      const fBtn = e.target.closest("[data-res-filter]");
      if (fBtn) {
        this.filter = fBtn.dataset.resFilter;
        const list = this._filtered();
        if (list.length && !list.some((r) => r.id === this.selectedId)) {
          this.selectedId = list[0].id;
        }
        this.onSound("switch");
        this.render();
        return;
      }

      const mapBtn = e.target.closest("[data-res-map]");
      if (mapBtn && this.onOpenMapRoom) {
        const npc = getResidentById(mapBtn.dataset.resMap);
        if (npc?.mapTarget) {
          this.onSound("switch");
          this.onOpenMapRoom(npc.mapTarget.roomId, npc.mapTarget.floorId);
        }
        return;
      }

      const card = e.target.closest("[data-res-id]");
      if (card) {
        this.selectedId = card.dataset.resId;
        this.onSound("click");
        this.render();
      }
    });
  }

  _filtered() {
    if (this.filter === "ALL") return RESIDENTS;
    return RESIDENTS.filter((r) => r.shelterRoom === this.filter);
  }

  focusResident(id, filter = "ALL") {
    this.filter = filter;
    if (id && getResidentById(id)) {
      this.selectedId = id;
    } else {
      const list = this._filtered();
      if (list.length) this.selectedId = list[0].id;
    }
    this.render();
  }

  render() {
    const list = this._filtered();
    const active = getResidentById(this.selectedId) || list[0] || RESIDENTS[0];

    this.mount.innerHTML = `
      <div class="res-filter-bar">
        ${DEPT_FILTERS.map(
          (f) => `<button type="button" class="floor-btn ${this.filter === f.id ? "active" : ""}" data-res-filter="${f.id}">${f.label}</button>`
        ).join("")}
      </div>

      <div class="res-layout">
        <div class="res-grid">
          ${list
            .map(
              (npc) => `
            <button type="button" class="res-card ${npc.id === active.id ? "is-active" : ""}" data-res-id="${npc.id}">
              ${renderPortraitSVG(npc, 72)}
              <div class="res-card-info">
                <strong>${npc.name}</strong>
                <span>${npc.role}</span>
                <small>${npc.status}</small>
              </div>
            </button>`
            )
            .join("")}
        </div>

        <aside class="res-dossier">
          <div class="res-dossier-head">
            <div class="res-big-frame">${renderPortraitSVG(active, 152)}</div>
            <div class="res-head-meta">
              <div class="sec-code">ЛИЧНОЕ ДЕЛО // ${active.dept.toUpperCase()}</div>
              <h3>${active.name}</h3>
              <div class="res-role">${active.role} • ${active.age} лет</div>
              <div class="res-pill-row">
                <span class="res-status-pill">${active.status}</span>
                ${this.onOpenMapRoom ? `<button type="button" class="floor-btn" data-res-map="${active.id}">НА 3D-КАРТЕ</button>` : ""}
              </div>
            </div>
          </div>

          <blockquote class="res-quote">${active.quote}</blockquote>

          <div class="res-stats">
            <div class="res-stat-row"><span>ТЕХНИКА</span><div class="res-bar"><div style="width:${active.stats.tech}%"></div></div><strong>${active.stats.tech}</strong></div>
            <div class="res-stat-row"><span>ВЫНОСЛ.</span><div class="res-bar"><div style="width:${active.stats.end}%"></div></div><strong>${active.stats.end}</strong></div>
            <div class="res-stat-row"><span>ЛОЯЛЬН.</span><div class="res-bar"><div style="width:${active.stats.loy}%"></div></div><strong>${active.stats.loy}</strong></div>
          </div>

          <div class="term-block-title">БИОГРАФИЯ И ЗАМЕТКИ КАДРОВ</div>
          <p class="res-lore">${active.lore}</p>
        </aside>
      </div>
    `;
  }
}