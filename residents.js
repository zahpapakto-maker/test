let svgUid = 0;

export const RESIDENTS = [
  {
    id: "npc_jotaro",
    name: "Джотаро Куджов",
    age: 38,
    role: "Старший инженер энергоузла",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "НА СМЕНЕ",
    stats: { tech: 95, end: 94, loy: 86 },
    quote: "«Ярэ-ярэ... Если давление снова поползёт вверх, я остановлю этот реактор вручную.»",
    dialog: {
      about: "«Я морской биолог по образованию, но здесь вместо океана — сто метров бетона и кипящий теплоноситель. Кто-то же должен держать стержни в узде.»",
      sector: "«На ярусе -4 тихо только тогда, когда все насосы ГЦН крутятся ровно. Полезешь к ключу-ограничителю без дела — получишь смену на дренаже.»",
      rumor: "«В карауле Шлюза-01 служит один блондин с манией величия. Если он сунется в энергоузел — позовёшь меня.»"
    },
    lore: "Пережил первый пуск ГРК-01 ещё до герметизации Шлюза-01. Носит потёртую форменную кепку с латунной эмблемой, которую не снимает даже в душевой, и реагирует на аварийные сирены быстрее автоматики АЗ-5.",
    face: {
      bg: "reactor", skin: "#c79e7c", shade: "#6e4c34", deep: "#26170e", shape: "square",
      hair: "jotaro_cap", hairColor: "#1d1e22", eyes: "sharp", eyeColor: "#487068", brow: "heavy",
      nose: "straight", mouth: "grim", beard: "none", gear: "collar_chain",
      outfit: "dark_coat", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_kira",
    name: "Йошикагэ Кирин",
    age: 33,
    role: "Оператор стержней СУЗ",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "НА СМЕНЕ",
    stats: { tech: 92, end: 71, loy: 74 },
    quote: "«Мне 33 года. Я просто хочу спокойную смену без скачков потока и лишнего шума.»",
    dialog: {
      about: "«Я ложусь спать ровно в 23:00, выпиваю стакан тёплого молока из столовой и делаю разминку. Никаких амбиций, никаких фракций — только идеальный баланс стержней.»",
      sector: "«Стержни СУЗ любят аккуратность. Одно неверное движение — и вместо тихой жизни получим тепловой взрыв, от которого не останется и следа.»",
      rumor: "«Архивариус Рохан вечно суёт нос в чужие личные дела. Это крайне невежливо.»"
    },
    lore: "Безупречно пунктуальный физик-оператор, чьи смены никогда не заканчивались тревогой. Коллеги находят его чересчур спокойным, а под рабочим комбинезоном он зачем-то всегда носит идеально отглаженный галстук.",
    face: {
      bg: "reactor", skin: "#d6b497", shade: "#7d5b42", deep: "#2e1d12", shape: "oval",
      hair: "slick_blond", hairColor: "#d4be74", eyes: "calm", eyeColor: "#5c7a85", brow: "soft",
      nose: "thin", mouth: "neutral", beard: "none", gear: "kira_tie",
      outfit: "council", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_wamuu",
    name: "Вамуу Ветров",
    age: 44,
    role: "Дежурный турбинист ТГ-1",
    dept: "Энергоузел (Ярус -4)",
    shelterRoom: "reactor",
    mapRooms: ["reactor_core"],
    mapTarget: { floorId: "L4", roomId: "reactor_core" },
    status: "ОТДЫХ",
    stats: { tech: 84, end: 98, loy: 90 },
    quote: "«Три тысячи оборотов — песнь ветра. Только достойный оператор удержит эту бурю.»",
    dialog: {
      about: "«Я не лезу в интриги Госсовета. Моя честь — это стабильные 50 герц на шине и исправные лопатки ТГ-1.»",
      sector: "«Чувствуешь тягу в вентиляционных шахтах? Я слышу пылевую бурю на поверхности раньше, чем датчики Шлюза-01.»",
      rumor: "«Старик Джозеф на радиопосту хитрее, чем прикидывается. Уважаю таких противников.»"
    },
    lore: "Суровый ветеран турбинного зала с атлетическим сложением и кодексом чести. Говорят, при первом прорыве паропровода он в одиночку перекрыл раскалённую задвижку голыми руками и даже не ушёл в медблок.",
    face: {
      bg: "reactor", skin: "#ad7d5c", shade: "#5e3c26", deep: "#24130a", shape: "heavy",
      hair: "wamuu", hairColor: "#c9c4b4", eyes: "narrow", eyeColor: "#8f322a", brow: "heavy",
      nose: "broad", mouth: "grim", beard: "none", gear: "wamuu_mark",
      outfit: "engineer", scar: "brow", ageLines: true
    }
  },
  {
    id: "npc_ndoul",
    name: "Н'Доул Песчаный",
    age: 46,
    role: "Начальник артезианской скважины",
    dept: "Скважина и фильтры (Ярус -5)",
    shelterRoom: "water",
    mapRooms: ["deep_well"],
    mapTarget: { floorId: "L5", roomId: "deep_well" },
    status: "НА СМЕНЕ",
    stats: { tech: 87, end: 82, loy: 88 },
    quote: "«Мне не нужны мониторы. Я слышу каждый литр воды за сотню метров по дрожи труб.»",
    dialog: {
      about: "«Зрение я потерял ещё на довоенной буровой, но слух и чутьё на давление воды стали только острее.»",
      sector: "«Скважина яруса -5 — сердце второго контура. Забьются фильтры или пойдёт гидроудар — и весь комплекс захлебнётся.»",
      rumor: "«На нижнем уровне за глухой стенкой кто-то периодически постукивает по старым трубам. Может, эхо... а может, нет.»"
    },
    lore: "Опирается на металлическую трость, прикладывая её к магистралям, чтобы ловить кавитацию и микротрещины раньше электронных датчиков. Носит тёмные защитные очки и замотанный от сырости платок.",
    face: {
      bg: "water", skin: "#a87958", shade: "#593823", deep: "#211209", shape: "gaunt",
      hair: "headwrap", hairColor: "#6e6556", eyes: "narrow", eyeColor: "#222", brow: "heavy",
      nose: "thin", mouth: "grim", beard: "stubble", gear: "goggles_on",
      outfit: "vault", scar: "cheek", ageLines: true
    }
  },
  {
    id: "npc_jodio",
    name: "Джодио Джостар",
    age: 22,
    role: "Техник осадков и конденсаторов",
    dept: "Скважина и фильтры (Ярус -5)",
    shelterRoom: "water",
    mapRooms: ["deep_well"],
    mapTarget: { floorId: "L5", roomId: "deep_well" },
    status: "НА СМЕНЕ",
    stats: { tech: 83, end: 79, loy: 62 },
    quote: "«Всё в этом бункере работает по одному "механизму". Поймёшь потоки — разбогатеешь даже под землёй.»",
    dialog: {
      about: "«Я не герой и не фанатик устава. Просто слежу за конденсаторами, сбрасываю лишнюю воду и держу глаза открытыми.»",
      sector: "«Когда в конденсаторе яруса -5 падает тяга, с потолка начинает лить тяжёлый ноябрьский дождь. Лучше не стоять под трубами.»",
      rumor: "«Говорят, в секторе Омега спрятаны коды, которые стоят дороже всех запасов деталей на складе.»"
    },
    lore: "Самый молодой техник нижней шахты. Умудряется одновременно идеально чинить дренажные клапаны и проворачивать мелкий обмен дефицитными деталями между ярусами.",
    face: {
      bg: "water", skin: "#d1ab8f", shade: "#7d5940", deep: "#2c1b11", shape: "oval",
      hair: "jodio", hairColor: "#b8c7d4", eyes: "sharp", eyeColor: "#4f8ca8", brow: "arched",
      nose: "small", mouth: "smirk", beard: "none", gear: "jodio_clips",
      outfit: "vault", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_gyro",
    name: "Джайро Цеппели",
    age: 31,
    role: "Староста жилого блока «Север»",
    dept: "Жилой сектор (Ярус -3)",
    shelterRoom: "water",
    mapRooms: ["quarters_north"],
    mapTarget: { floorId: "L3", roomId: "quarters_north" },
    status: "В СЕКТОРЕ",
    stats: { tech: 79, end: 88, loy: 80 },
    quote: "«Ньо-хо! Вся разводка воды держится на вращении и золотом сечении, понял?»",
    dialog: {
      about: "«Раньше я был хирургом и механиком, а теперь разбираюсь с жалобами жилого блока. И да, мои стальные подшипники отлично чинят заклинившие краны.»",
      sector: "«Если свет в жилом ярусе моргает больше минуты, люди начинают паниковать. Держи шину ровно — и я спою тебе песню про моцареллу.»",
      rumor: "«Я видел Председателя в коридоре — от него буквально сквозняком несёт, словно дверь в другой мир приоткрыта.»"
    },
    lore: "Харизматичный староста гражданского сектора с безупречным чувством баланса и коллекцией полированных стальных шаров. Легко гасит конфликты в очередях за водой, но не терпит произвола сверху.",
    face: {
      bg: "council", skin: "#c99e7c", shade: "#754f34", deep: "#2b190d", shape: "gaunt",
      hair: "gyro_hat", hairColor: "#9c7e47", eyes: "wide", eyeColor: "#528a68", brow: "arched",
      nose: "thin", mouth: "smirk", beard: "gyro_beard", gear: "none",
      outfit: "civ", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_giorno",
    name: "Джорно Джованни",
    age: 24,
    role: "Главный агроном гидропоники",
    dept: "Гидропоника и столовая (Ярус -3)",
    shelterRoom: "hydro",
    mapRooms: ["hydroponics"],
    mapTarget: { floorId: "L3", roomId: "hydroponics" },
    status: "НА СМЕНЕ",
    stats: { tech: 86, end: 77, loy: 84 },
    quote: "«У меня есть мечта — однажды высадить этот сад не под лампами, а под живым солнцем.»",
    dialog: {
      about: "«Меня зовут Джорно. Я отвечаю за то, чтобы 320 человек не ели одну синтетику. Жизнь способна пробиться даже сквозь бетон.»",
      sector: "«Фитолампы на ярусе -3 требуют стабильного напряжения. Если реактор перегрузит линию, мы потеряем весь цикл ростков.»",
      rumor: "«Некоторые в карауле шепчутся, что Дио готовит переворот. Я не позволю ему сломать порядок в комплексе.»"
    },
    lore: "Удивительно спокойный молодой биолог, в чьих лотках прорастают даже безнадёжно пересохшие довоенные семена. Пользуется тихим, но непререкаемым авторитетом среди молодёжи бункера.",
    face: {
      bg: "hydro", skin: "#d9b79c", shade: "#826046", deep: "#301e12", shape: "oval",
      hair: "giorno", hairColor: "#e3c55f", eyes: "calm", eyeColor: "#46827c", brow: "soft",
      nose: "thin", mouth: "neutral", beard: "none", gear: "brooch",
      outfit: "chairman", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_tonio",
    name: "Тонио Труссарди",
    age: 35,
    role: "Шеф-повар столовой ГРК-01",
    dept: "Гидропоника и столовая (Ярус -3)",
    shelterRoom: "hydro",
    mapRooms: ["mess_hall", "quarters_north"],
    mapTarget: { floorId: "L3", roomId: "mess_hall" },
    status: "НА СМЕНЕ",
    stats: { tech: 72, end: 76, loy: 91 },
    quote: "«Мойте руки перед входом на кухню! Один мой бульон снимет усталость лучше стимулятора.»",
    dialog: {
      about: "«Бонджорно! Даже из гидропонного салата и артезианской воды можно сотворить блюдо, которое вернёт человеку вкус к жизни.»",
      sector: "«Когда повара оставляют без воды, столовая превращается в поле боя. Пожалуйста, берегите скважину яруса -5.»",
      rumor: "«Джорно приносит мне лучшую зелень, а ведьмак Геральт всегда просит двойную порцию горячего рагу после вылазки.»"
    },
    lore: "Его кухня сверкает чистотой сильнее операционной медблока. Персонал клянётся, что после супа Тонио действительно проходят мигрени, ломота в плечах и кашель от пыли.",
    face: {
      bg: "hydro", skin: "#d1a888", shade: "#7c553b", deep: "#2e1b10", shape: "oval",
      hair: "chef_hat", hairColor: "#5c402c", eyes: "narrow", eyeColor: "#3a2e25", brow: "soft",
      nose: "straight", mouth: "smirk", beard: "none", gear: "none",
      outfit: "med", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_yennefer",
    name: "Йеннифэр из Венгерберга",
    age: 40,
    role: "Секретарь Государственного совета",
    dept: "Аппарат управления (Ярус -1)",
    shelterRoom: "hydro",
    mapRooms: ["council_hall", "pres_office"],
    mapTarget: { floorId: "L1", roomId: "council_hall" },
    status: "НА ЗАСЕДАНИИ",
    stats: { tech: 88, end: 72, loy: 79 },
    quote: "«Сирень, крыжовник и запах озона от старых терминалов. Говори коротко — у меня заседание.»",
    dialog: {
      about: "«Я держу на плаву канцелярию Госсовета, пока шесть фракций пытаются перегрызть друг другу глотки за лишний киловатт.»",
      sector: "«Каждое донесение, которое ложится на твой стол внизу, сначала проходит через мои руки. Выбирай компромисс, когда силы равны.»",
      rumor: "«Передай Геральту на Шлюзе-01, что если он снова уйдёт в рейд без дозиметра, я лично перекрою ему доступ к арсеналу.»"
    },
    lore: "Холодная, блестящая стратег из аппарата управления с пронзительными фиалковыми глазами и серебряной звездой на бархатной ленте. Её боятся даже генералы караула.",
    face: {
      bg: "council", skin: "#dfc4b2", shade: "#856a5a", deep: "#2b1e19", shape: "oval",
      hair: "wavy_dark", hairColor: "#161418", eyes: "sharp", eyeColor: "#8b4ce6", brow: "arched",
      nose: "thin", mouth: "smirk", beard: "none", gear: "yen_star",
      outfit: "dark_coat", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_stroheim",
    name: "Рудольф фон Штрохайм",
    age: 39,
    role: "Мастер-робототехник и кибернетик",
    dept: "Ремонтные цеха (Ярус -4)",
    shelterRoom: "workshop",
    mapRooms: ["robot_bay"],
    mapTarget: { floorId: "L4", roomId: "robot_bay" },
    status: "НА СМЕНЕ",
    stats: { tech: 98, end: 93, loy: 87 },
    quote: "«БРАКА МОНОГА! Инженерия ГРК-01 — ЛУЧШАЯ В МИРЕ! Эти Протектроны переживут всех нас!»",
    dialog: {
      about: "«Половину моего корпуса собрали из титана после аварии на старом заводе. С тех пор я не устаю и чиню сервоприводы вдвое быстрее!»",
      sector: "«В ремонтном цехе не хватает только деталей. Гоняй вылазки на поверхность — я превращу этот хлам в броню для всего бункера!»",
      rumor: "«Тоору из медблока слишком часто крутится вокруг наших энергоячеек. Мои датчики ему не доверяют.»"
    },
    lore: "Громогласный гений кибернетики с оптическим прицелом вместо левого глаза и металлической пластиной на скуле. Перепрошивает Протектронов и лично проектирует новые отсеки расширения.",
    face: {
      bg: "workshop", skin: "#cfa98c", shade: "#78553d", deep: "#29180f", shape: "square",
      hair: "flattop", hairColor: "#d9c26c", eyes: "wide", eyeColor: "#4f88b5", brow: "heavy",
      nose: "straight", mouth: "grim", beard: "none", gear: "cyborg_eye",
      outfit: "security", scar: "cheek", ageLines: true
    }
  },
  {
    id: "npc_josuke",
    name: "Джоске Хигашиката",
    age: 23,
    role: "Сварщик и мастер расчистки завалов",
    dept: "Ремонтные цеха (Ярус -4)",
    shelterRoom: "workshop",
    mapRooms: ["robot_bay", "escape_tunnel"],
    mapTarget: { floorId: "L4", roomId: "robot_bay" },
    status: "НА СМЕНЕ",
    stats: { tech: 89, end: 91, loy: 88 },
    quote: "«Грейто дазе! Сломал задвижку? Дай секунду — соберу обратно как новенькую. Только не трогай причёску.»",
    dialog: {
      about: "«Меня зовут Джоске. Расчищаю заваленные отсеки 2E–5E и восстанавливаю убитую аппаратуру. Если кто-то обидел твою смену — зови.»",
      sector: "«За завалами на восточном крыле полно места под новые генераторы и биолабы. Давай детали — и мы достроим бункер прямо на 3D-карте.»",
      rumor: "«Никогда не спорь с Роханом в архиве и не шути над моей укладкой. Серьёзно.»"
    },
    lore: "Добродушный, но вспыльчивый ремонтник с легендарным высоким помпадуром, который он бережёт сильнее собственного шлема. Способен восстановить безнадёжно разбитый узел за считаные минуты.",
    face: {
      bg: "workshop", skin: "#d1aa8b", shade: "#7a563c", deep: "#2b1a0f", shape: "oval",
      hair: "pompadour", hairColor: "#1a1929", eyes: "wide", eyeColor: "#4a7ea8", brow: "soft",
      nose: "straight", mouth: "smirk", beard: "none", gear: "none",
      outfit: "vault", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_rohan",
    name: "Рохан Кишибе",
    age: 29,
    role: "Главный архивариус «Летописи»",
    dept: "Архив и Омега (Ярус -5)",
    shelterRoom: "workshop",
    mapRooms: ["national_archive", "cryo_server"],
    mapTarget: { floorId: "L5", roomId: "national_archive" },
    status: "В АРХИВЕ",
    stats: { tech: 90, end: 64, loy: 71 },
    quote: "«Дага котовару — я отказываюсь переписывать отчёты в угоду Госсовету. Реальность важнее.»",
    dialog: {
      about: "«Я веду хроники Ларвинии и храню довоенные ленты. Чтобы написать правду, нужно заглянуть прямо в душу свидетеля.»",
      sector: "«Если на шине архива снова просядет напряжение или пойдёт перегруз — я лично закрою вам доступ к сектору Омега.»",
      rumor: "«Я читал старые досье энергоузла... С оператором Кириным не всё так просто, как кажется по его анкете.»"
    },
    lore: "Язвительный перфекционист с зелёной зубчатой повязкой на лбу и вечным пером за ухом. Лично ведёт служебный блокнот и ненавидит, когда его отвлекают от систематизации архивных катушек.",
    face: {
      bg: "archive", skin: "#d9b9a0", shade: "#826149", deep: "#2e1f15", shape: "gaunt",
      hair: "rohan", hairColor: "#2d5c42", eyes: "sharp", eyeColor: "#438a5e", brow: "arched",
      nose: "thin", mouth: "smirk", beard: "none", gear: "rohan_band",
      outfit: "civ", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_triss",
    name: "Трисс Меригольд",
    age: 32,
    role: "Главный врач медблока",
    dept: "Медицинский блок (Ярус -2)",
    shelterRoom: "medbay",
    mapRooms: ["medbay"],
    mapTarget: { floorId: "L2", roomId: "medbay" },
    status: "НА СМЕНЕ",
    stats: { tech: 90, end: 74, loy: 91 },
    quote: "«Запас Антирадина не бесконечен. Берегите себя на ярусе -4, я не хочу снова тушить ожоги.»",
    dialog: {
      about: "«Я отвечаю за медблок и синтез препаратов. После войны полевая медицина и алхимия стали почти одним и тем же ремеслом.»",
      sector: "«Медблок держит мораль всего комплекса. Не забывай назначать сюда смену и собирать препараты до того, как вспыхнет ЧП.»",
      rumor: "«Геральт притащил с поверхности странные травы — из них вышел отличный антидот от пылевой лихорадки.»"
    },
    lore: "Рыжеволосая заведующая медблоком с изумрудными глазами и твёрдым характером. Провела десятки экстренных операций в первые месяцы изоляции и держит учёт всех стимуляторов.",
    face: {
      bg: "medbay", skin: "#dec0aa", shade: "#876652", deep: "#332017", shape: "oval",
      hair: "triss", hairColor: "#a83b20", eyes: "calm", eyeColor: "#3ea368", brow: "soft",
      nose: "small", mouth: "neutral", beard: "none", gear: "none",
      outfit: "med", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_tooru",
    name: "Тоору Уондер",
    age: 27,
    role: "Фармаколог-радиобиолог",
    dept: "Медицинский блок (Ярус -2)",
    shelterRoom: "medbay",
    mapRooms: ["medbay"],
    mapTarget: { floorId: "L2", roomId: "medbay" },
    status: "НА СМЕНЕ",
    stats: { tech: 91, end: 68, loy: 58 },
    quote: "«Зачем преследовать меня с проверками? Бедствие всегда настигает тех, кто задаёт лишние вопросы.»",
    dialog: {
      about: "«Я просто лаборант, слушаю старые записи и изучаю редкие штаммы в медблоке. Ничего особенного.»",
      sector: "«Забавно, правда? Как только кто-то пытается проверить мой шкаф с реагентами, у него то труба лопается, то клапан срывает.»",
      rumor: "«На ярусе -5 хранятся старые образцы, которые старше самого бункера. Но я бы не советовал за ними гнаться.»"
    },
    lore: "Загадочный, вечно спокойный сотрудник медблока, не расстающийся со старым плеером. Инспекторы Госсовета трижды пытались провести аудит его лаборатории — и все три раза попадали в нелепые бытовые аварии по дороге.",
    face: {
      bg: "medbay", skin: "#cfb099", shade: "#7c5c47", deep: "#2e1d14", shape: "oval",
      hair: "tooru", hairColor: "#262321", eyes: "tired", eyeColor: "#4f4640", brow: "soft",
      nose: "small", mouth: "smirk", beard: "none", gear: "headset",
      outfit: "med", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_geralt",
    name: "Геральт из Ривии",
    age: 54,
    role: "Комендант Шлюза-01 и разведки",
    dept: "Шлюз-01 и Караул (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main", "escape_tunnel"],
    mapTarget: { floorId: "L0", roomId: "airlock_main" },
    status: "ГОТОВ К ВЫЛАЗКЕ",
    stats: { tech: 74, end: 99, loy: 85 },
    quote: "«Зараза... Ветер воет у Шлюза-01. Медальон дрожит — значит, снаружи снова неспокойно.»",
    dialog: {
      about: "«Я не политик и не солдат Госсовета. Я выхожу за гермоворота, зачищаю маршруты от тварей и привожу детали. За честную плату.»",
      sector: "«На ярусе 0 и в Тоннеле-Б хватает сюрпризов. Держи в Шлюзе-01 не меньше двадцати бойцов, если хочешь, чтобы я водил отряды на поверхность.»",
      rumor: "«Выбирать между меньшим и большим злом? В бункере я предпочитаю вообще не выбирать — если только кто-то не угрожает людям внутри.»"
    },
    lore: "Седой ветеран внешнего периметра с жёлтыми глазами, вертикальным шрамом через левую бровь и старым серебряным медальоном Волка на шее. Прошёл десятки вылазок к Сциулу и возвращался даже из зон с зашкаливающим фоном.",
    face: {
      bg: "security", skin: "#cbb39d", shade: "#755d4a", deep: "#261c15", shape: "gaunt",
      hair: "geralt", hairColor: "#dad8d0", eyes: "cat", eyeColor: "#e6b82e", brow: "heavy",
      nose: "straight", mouth: "grim", beard: "stubble", gear: "wolf_medallion",
      outfit: "witcher", scar: "geralt_eye", ageLines: true
    }
  },
  {
    id: "npc_dio",
    name: "Дио Брандов",
    age: 37,
    role: "Командир особого караула",
    dept: "Шлюз-01 и Караул (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main"],
    mapTarget: { floorId: "L0", roomId: "airlock_main" },
    status: "НА ПОСТУ",
    stats: { tech: 81, end: 96, loy: 45 },
    quote: "«Ты думал, за пультом смены стоит обычный офицер? Но это был я — Дио!»",
    dialog: {
      about: "«Люди под землёй дрожат от страха и цепляются за пайки. Только абсолютная воля способна править этим склепом.»",
      sector: "«Караул подчиняется силе. Дайте Шлюзу-01 достаточно энергии — и ни одна живая душа не проскочит мимо моих постов.»",
      rumor: "«Джотаро на ярусе -4 считает себя хозяином энергоузла. Рано или поздно наши часы остановятся в одну секунду.»"
    },
    lore: "Холодный, харизматичный командир с золотистыми волосами и безупречной выправкой. Официально отвечает за дисциплину караула, но в тайных докладах Омеги числится как главный претендент на силовой захват комплекса.",
    face: {
      bg: "security", skin: "#dbc0a4", shade: "#826449", deep: "#2b1c12", shape: "square",
      hair: "dio", hairColor: "#e6c347", eyes: "sharp", eyeColor: "#d94b38", brow: "arched",
      nose: "thin", mouth: "smirk", beard: "none", gear: "dio_band",
      outfit: "chairman", scar: "none", ageLines: false
    }
  },
  {
    id: "npc_joseph",
    name: "Джозеф Джостаров",
    age: 62,
    role: "Радист перехвата «Волна-7»",
    dept: "Шлюз-01 и Связь (Ярус 0)",
    shelterRoom: "security",
    mapRooms: ["airlock_main", "radar_shaft"],
    mapTarget: { floorId: "L0", roomId: "radar_shaft" },
    status: "НА ПОСТУ",
    stats: { tech: 89, end: 78, loy: 90 },
    quote: "«Твоя следующая фраза будет: "Опять помехи на 95 мегагерц?" — Ага! Попался!»",
    dialog: {
      about: "«Ох май гад, старый приёмник снова барахлит, но стоит пару раз стукнуть по корпусу — и я ловлю сигналы хоть с другого края материка!»",
      sector: "«Крути частоту и фильтр на радиопосту "Волна-7". Там минимум пять живых несущих — одна из них вообще секретная.»",
      rumor: "«Мой внук Джотаро вечно хмурится в реакторной, но парень он надёжный. А вот к Дио спиной не поворачивайся.»"
    },
    lore: "Неунывающий ветеран связи с седой бородой, шляпой и механическим протезом левой кисти. Знает устройство всех старых ламповых передатчиков и умудряется перехватывать шифровки сквозь пылевые бури.",
    face: {
      bg: "security", skin: "#c49876", shade: "#6e4c33", deep: "#26170d", shape: "square",
      hair: "fedora", hairColor: "#b5b0a6", eyes: "wide", eyeColor: "#4b7c85", brow: "heavy",
      nose: "broad", mouth: "smirk", beard: "full", gear: "headset",
      outfit: "engineer", scar: "none", ageLines: true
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
    stats: { tech: 85, end: 90, loy: 99 },
    quote: "«Моё сердце и мои поступки абсолютно чисты. Все они вершатся ради справедливости и ГРК-01.»",
    dialog: {
      about: "«Тот, кто первым возьмёт салфетку за столом, определяет правила для всех остальных. Я взял её, когда мир наверху рухнул.»",
      sector: "«Государство держится на порядке: устав, баланс фракций и бесперебойный реактор. Выполняй свою смену — и Ларвиния выстоит.»",
      rumor: "«Говорят, если вписать моё имя в бланк допуска, протокол D4C открывает доступ к закрытым резервам. Разумеется, это лишь слухи.»"
    },
    lore: "Глава уцелевшего аппарата Ларвинии. Настоял на жёсткой изоляции ГРК-01 и сохранении единого Временного устава. Под его руководством комплекс пережил первые самые тяжёлые годы после катастрофы.",
    face: {
      bg: "council", skin: "#dbc0a6", shade: "#826149", deep: "#2b1c12", shape: "square",
      hair: "valentine", hairColor: "#d9c27a", eyes: "sharp", eyeColor: "#507fa8", brow: "heavy",
      nose: "thin", mouth: "neutral", beard: "none", gear: "none",
      outfit: "chairman", scar: "none", ageLines: false
    }
  }
];

const BG_THEMES = {
  reactor: { a: "#3a2510", b: "#0b0704", wall: "#291c11", pipe: "#5c4228", accent: "#ffb62e" },
  water: { a: "#142c33", b: "#060d10", wall: "#112226", pipe: "#385e66", accent: "#56cce0" },
  hydro: { a: "#19301b", b: "#060d07", wall: "#132415", pipe: "#3b5e3f", accent: "#5cd973" },
  workshop: { a: "#33281a", b: "#0b0906", wall: "#241d14", pipe: "#63513a", accent: "#d99d4c" },
  medbay: { a: "#1e302d", b: "#070d0c", wall: "#172624", pipe: "#4d6b66", accent: "#82d4c2" },
  security: { a: "#331e19", b: "#0b0706", wall: "#241714", pipe: "#5e3d36", accent: "#d65845" },
  archive: { a: "#19261c", b: "#060a07", wall: "#121c15", pipe: "#3c5442", accent: "#3dff72" },
  council: { a: "#302218", b: "#0b0806", wall: "#241a13", pipe: "#69543e", accent: "#d4ab58" }
};

const OUTFIT_COLORS = {
  vault: { main: "#27384a", trim: "#c9a03c", shade: "#111a24" },
  engineer: { main: "#4c3e2b", trim: "#bf7828", shade: "#1f180f" },
  med: { main: "#9ea8a3", trim: "#9e2a2a", shade: "#4d5752" },
  security: { main: "#2b322a", trim: "#6e7a68", shade: "#111511" },
  council: { main: "#302c33", trim: "#947a49", shade: "#141217" },
  chairman: { main: "#472235", trim: "#e0b952", shade: "#1f0d17" },
  civ: { main: "#54483a", trim: "#8c795e", shade: "#241e17" },
  dark_coat: { main: "#1d1f24", trim: "#bfa054", shade: "#0a0b0d" },
  witcher: { main: "#24211e", trim: "#7a7d80", shade: "#0d0c0b" }
};

function buildCharacterLayers(npc, uid, detailed) {
  const f = npc.face;
  const cloth = OUTFIT_COLORS[f.outfit] || OUTFIT_COLORS.vault;

  const headPath =
    f.shape === "square"
      ? "M37,44 C37,22 83,22 83,44 L82,76 C81,90 72,97 60,98 C48,97 39,90 38,76 Z"
      : f.shape === "gaunt"
        ? "M40,42 C40,21 80,21 80,42 L77,74 C75,89 67,98 60,99 C53,98 45,89 43,74 Z"
        : f.shape === "heavy"
          ? "M34,45 C34,21 86,21 86,45 L85,78 C84,93 73,99 60,100 C47,99 36,93 35,78 Z"
          : "M38,43 C38,21 82,21 82,43 L80,75 C79,89 70,97 60,98 C50,97 41,89 40,75 Z";

  let hairSvg = "";
  switch (f.hair) {
    case "jotaro_cap":
      hairSvg = `
        <path d="M34,42 L86,42 L88,24 C80,15 40,15 32,24 Z" fill="#18191d" stroke="#08090a" stroke-width="1.5"/>
        <path d="M32,40 Q60,34 88,41 L82,47 Q60,42 36,46 Z" fill="#101114"/>
        <polygon points="56,25 64,25 62,33 58,33" fill="#d4b24c"/>
        <path d="M35,44 L38,57 L41,45 M79,45 L82,57 L85,44" fill="#18191d"/>`;
      break;
    case "geralt":
      hairSvg = `
        <path d="M32,48 C30,17 90,17 88,48 L91,86 L81,82 L82,45 C77,31 43,31 38,45 L39,82 L29,86 Z" fill="${f.hairColor}" stroke="#595750" stroke-width="1.2"/>
        <path d="M38,34 Q60,26 82,34" fill="none" stroke="#a6a39a" stroke-width="2"/>`;
      break;
    case "slick_blond":
      hairSvg = `
        <path d="M36,47 C34,20 86,20 84,47 C79,31 70,29 60,29 C50,29 41,31 36,47 Z" fill="${f.hairColor}" stroke="#736230" stroke-width="1"/>
        <path d="M44,26 L48,35 M56,24 L58,33 M69,25 L67,34" stroke="#998341" stroke-width="1.2" opacity="0.6"/>`;
      break;
    case "wamuu":
      hairSvg = `
        <path d="M33,48 C32,18 88,18 87,48 L82,36 L72,30 L60,33 L48,30 L38,36 Z" fill="${f.hairColor}" stroke="#5e5b52" stroke-width="1.2"/>
        <path d="M55,21 L60,12 L65,21" fill="#b8b3a2" stroke="#5e5b52" stroke-width="1"/>`;
      break;
    case "headwrap":
      hairSvg = `
        <path d="M33,46 C31,16 89,16 87,46 C77,37 43,37 33,46 Z" fill="${f.hairColor}" stroke="#2b261f" stroke-width="1.5"/>
        <path d="M35,34 Q60,29 85,34 M34,40 Q60,35 86,40" fill="none" stroke="#3d372e" stroke-width="1.6"/>`;
      break;
    case "jodio":
      hairSvg = `
        <path d="M32,52 C30,18 90,18 88,52 L83,38 L76,43 L68,31 L58,41 L49,30 L41,42 Z" fill="${f.hairColor}" stroke="#4e5d6b" stroke-width="1.2"/>
        <path d="M34,50 L31,72 L37,70 L39,50 Z" fill="${f.hairColor}"/>`;
      break;
    case "gyro_hat":
      hairSvg = `
        <ellipse cx="60" cy="34" rx="44" ry="8" fill="#2c2924" stroke="#12100d" stroke-width="1.4"/>
        <path d="M36,34 C38,14 82,14 84,34 Z" fill="#3a352e" stroke="#12100d" stroke-width="1.4"/>
        <path d="M37,33 Q60,29 83,33" fill="none" stroke="#756847" stroke-width="3"/>
        <path d="M34,39 L31,66 L38,64 L40,42 M86,39 L89,66 L82,64 L80,42" fill="${f.hairColor}"/>`;
      break;
    case "giorno":
      hairSvg = `
        <path d="M34,52 C32,20 88,20 86,52 L81,40 C75,33 45,33 39,40 Z" fill="${f.hairColor}"/>
        <circle cx="46" cy="27" r="7.5" fill="${f.hairColor}" stroke="#876d26" stroke-width="1.4"/>
        <circle cx="60" cy="25" r="8" fill="${f.hairColor}" stroke="#876d26" stroke-width="1.4"/>
        <circle cx="74" cy="27" r="7.5" fill="${f.hairColor}" stroke="#876d26" stroke-width="1.4"/>
        <circle cx="46" cy="27" r="3" fill="#70591e"/><circle cx="60" cy="25" r="3.2" fill="#70591e"/><circle cx="74" cy="27" r="3" fill="#70591e"/>`;
      break;
    case "chef_hat":
      hairSvg = `
        <path d="M37,38 C32,22 44,12 60,14 C76,12 88,22 83,38 Z" fill="#d8d4c8" stroke="#5c594f" stroke-width="1.4"/>
        <rect x="38" y="34" width="44" height="7" fill="#c2bdb0" stroke="#5c594f" stroke-width="1"/>
        <path d="M36,41 L40,51 L42,41 M78,41 L80,51 L84,41" fill="${f.hairColor}"/>`;
      break;
    case "wavy_dark":
      hairSvg = `
        <path d="M30,52 C28,16 92,16 90,52 L93,92 L80,86 L82,45 C77,32 43,32 38,45 L40,86 L27,92 Z" fill="${f.hairColor}" stroke="#08070a" stroke-width="1.4"/>`;
      break;
    case "flattop":
      hairSvg = `
        <path d="M38,44 L36,15 L84,15 L82,44 C75,33 45,33 38,44 Z" fill="${f.hairColor}" stroke="#78652e" stroke-width="1.3"/>`;
      break;
    case "pompadour":
      hairSvg = `
        <path d="M35,45 L33,21 C45,10 77,10 89,22 L85,45 C78,34 42,34 35,45 Z" fill="${f.hairColor}" stroke="#090812" stroke-width="1.5"/>
        <path d="M40,22 Q60,16 82,22" fill="none" stroke="#3c3a5c" stroke-width="2" opacity="0.6"/>`;
      break;
    case "rohan":
      hairSvg = `
        <path d="M35,47 C32,16 86,14 86,44 L80,35 L68,31 L54,34 L41,37 Z" fill="${f.hairColor}" stroke="#12291b" stroke-width="1.3"/>`;
      break;
    case "triss":
      hairSvg = `
        <path d="M31,52 C30,17 90,17 89,52 L90,82 L79,76 L81,44 C76,32 44,32 39,44 L41,76 L30,82 Z" fill="${f.hairColor}" stroke="#54190c" stroke-width="1.2"/>`;
      break;
    case "tooru":
      hairSvg = `
        <path d="M32,48 C27,15 93,15 88,48 C83,34 74,31 60,31 C46,31 37,34 32,48 Z" fill="${f.hairColor}" stroke="#12100f" stroke-width="1.4"/>
        <circle cx="43" cy="24" r="6" fill="${f.hairColor}"/><circle cx="60" cy="20" r="7" fill="${f.hairColor}"/><circle cx="77" cy="24" r="6" fill="${f.hairColor}"/>`;
      break;
    case "dio":
      hairSvg = `
        <path d="M30,52 L34,26 L44,17 L52,25 L60,15 L69,25 L78,17 L86,27 L90,52 L82,42 L75,35 L60,36 L45,35 L38,42 Z" fill="${f.hairColor}" stroke="#876b1b" stroke-width="1.3"/>`;
      break;
    case "fedora":
      hairSvg = `
        <ellipse cx="60" cy="36" rx="43" ry="7.5" fill="#4f4332" stroke="#1c160f" stroke-width="1.4"/>
        <path d="M37,35 L42,16 Q60,12 78,16 L83,35 Z" fill="#5e503c" stroke="#1c160f" stroke-width="1.4"/>
        <path d="M38,32 Q60,29 82,32" fill="none" stroke="#261e16" stroke-width="4"/>`;
      break;
    case "valentine":
      hairSvg = `
        <path d="M31,55 C29,17 91,17 89,55 L85,78 C79,60 79,36 60,33 C41,36 41,60 35,78 Z" fill="${f.hairColor}" stroke="#7d6a36" stroke-width="1.2"/>
        <circle cx="35" cy="75" r="5" fill="${f.hairColor}"/><circle cx="85" cy="75" r="5" fill="${f.hairColor}"/>`;
      break;
    default:
      hairSvg = `<path d="M36,48 C36,21 84,21 84,48 C78,34 42,34 36,48 Z" fill="${f.hairColor}"/>`;
  }

  let beardSvg = "";
  if (f.beard === "stubble") {
    beardSvg = `<path d="M39,71 C41,89 50,97 60,98 C70,97 79,89 81,71 C74,80 46,80 39,71 Z" fill="#17120e" opacity="0.34"/>`;
  } else if (f.beard === "full") {
    beardSvg = `<path d="M38,68 C38,90 49,102 60,103 C71,102 82,90 82,68 C75,78 68,77 60,77 C52,77 45,78 38,68 Z" fill="${f.hairColor}" stroke="#3b3833" stroke-width="1"/>`;
  } else if (f.beard === "gyro_beard") {
    beardSvg = `
      <rect x="48" y="86" width="5" height="9" rx="1" fill="#3a2f22"/>
      <rect x="57.5" y="88" width="5" height="10" rx="1" fill="#3a2f22"/>
      <rect x="67" y="86" width="5" height="9" rx="1" fill="#3a2f22"/>`;
  }

  const eyeY = 55;
  const eyeH = f.eyes === "narrow" ? 2.2 : f.eyes === "wide" ? 4.1 : 3.2;
  const browY = f.brow === "heavy" ? 47.5 : 45.5;
  const browW = f.brow === "heavy" ? 3.5 : 2.0;

  const eyesSvg =
    f.eyes === "cat"
      ? `
        <ellipse cx="49" cy="${eyeY}" rx="5.2" ry="3.2" fill="${f.eyeColor}"/>
        <ellipse cx="71" cy="${eyeY}" rx="5.2" ry="3.2" fill="${f.eyeColor}"/>
        <ellipse cx="49" cy="${eyeY}" rx="1.1" ry="3.0" fill="#0d0b08"/>
        <ellipse cx="71" cy="${eyeY}" rx="1.1" ry="3.0" fill="#0d0b08"/>`
      : `
        <ellipse cx="49" cy="${eyeY}" rx="5.1" ry="${eyeH}" fill="#dcd6c8"/>
        <ellipse cx="71" cy="${eyeY}" rx="5.1" ry="${eyeH}" fill="#dcd6c8"/>
        <circle cx="49.5" cy="${eyeY}" r="2.3" fill="${f.eyeColor || "#221d18"}"/>
        <circle cx="71.5" cy="${eyeY}" r="2.3" fill="${f.eyeColor || "#221d18"}"/>
        <circle cx="49.5" cy="${eyeY}" r="1.1" fill="#0d0b09"/>
        <circle cx="71.5" cy="${eyeY}" r="1.1" fill="#0d0b09"/>`;

  const mouthSvg =
    f.mouth === "smirk"
      ? `<path d="M50,81 Q61,84 71,78" fill="none" stroke="${f.deep}" stroke-width="2.3" stroke-linecap="round"/><path d="M53,84.5 Q60,86 67,83" fill="none" stroke="${f.shade}" stroke-width="1.3"/>`
      : f.mouth === "grim"
        ? `<path d="M48,82.5 Q60,78 72,82.5" fill="none" stroke="${f.deep}" stroke-width="2.4" stroke-linecap="round"/><path d="M53,85.5 Q60,84.5 67,85.5" fill="none" stroke="${f.shade}" stroke-width="1.2"/>`
        : `<line x1="50" y1="81.5" x2="70" y2="81.5" stroke="${f.deep}" stroke-width="2.2" stroke-linecap="round"/><line x1="54" y1="84.5" x2="66" y2="84.5" stroke="${f.shade}" stroke-width="1.2"/>`;

  let scarSvg = "";
  if (f.scar === "geralt_eye") {
    scarSvg = `<path d="M67,41 L74,73" stroke="#69201c" stroke-width="2.2" stroke-linecap="round"/><path d="M68.2,41.5 L75.2,73.5" stroke="#e8ccb5" stroke-width="0.9" opacity="0.55"/>`;
  } else if (f.scar === "cheek") {
    scarSvg = `<path d="M68,61 L76,76" stroke="#5e1f1a" stroke-width="1.9" stroke-linecap="round"/>`;
  } else if (f.scar === "brow") {
    scarSvg = `<path d="M43,43 L49,54" stroke="#5e1f1a" stroke-width="1.9" stroke-linecap="round"/>`;
  }

  let gearSvg = "";
  if (f.gear === "wolf_medallion") {
    gearSvg = `
      <path d="M45,93 Q60,113 75,93" fill="none" stroke="#8f9499" stroke-width="1.6"/>
      <polygon points="60,101 54,108 57,114 60,112 63,114 66,108" fill="#aeb5bc" stroke="#2c3033" stroke-width="1.1"/>
      <circle cx="58" cy="107" r="0.9" fill="#ff3b28"/><circle cx="62" cy="107" r="0.9" fill="#ff3b28"/>`;
  } else if (f.gear === "collar_chain") {
    gearSvg = `
      <path d="M36,92 L46,102 L48,93 M84,92 L74,102 L72,93" fill="none" stroke="#2a2d33" stroke-width="4"/>
      <path d="M43,98 Q54,105 63,99" fill="none" stroke="#d4b24c" stroke-width="3" stroke-dasharray="4 2"/>`;
  } else if (f.gear === "kira_tie") {
    gearSvg = `
      <polygon points="56,94 64,94 62,118 58,118" fill="#3a284f" stroke="#181021" stroke-width="1"/>
      <circle cx="60" cy="102" r="2.2" fill="#d9c66c"/><circle cx="60" cy="111" r="2.2" fill="#d9c66c"/>`;
  } else if (f.gear === "wamuu_mark") {
    gearSvg = `<path d="M47,42 L60,37 L73,42" fill="none" stroke="#8f322a" stroke-width="2" opacity="0.8"/>`;
  } else if (f.gear === "goggles_on") {
    gearSvg = `
      <rect x="36" y="52" width="48" height="5" fill="#1d1a16"/>
      <circle cx="49" cy="55" r="7.8" fill="#162922" stroke="#967e4c" stroke-width="2.2"/>
      <circle cx="71" cy="55" r="7.8" fill="#162922" stroke="#967e4c" stroke-width="2.2"/>
      <circle cx="46.5" cy="52.5" r="1.9" fill="#8dffb0" opacity="0.6"/>
      <circle cx="68.5" cy="52.5" r="1.9" fill="#8dffb0" opacity="0.6"/>`;
  } else if (f.gear === "jodio_clips") {
    gearSvg = `<rect x="40" y="37" width="8" height="3" rx="1" fill="#d9c35f"/><rect x="72" y="37" width="8" height="3" rx="1" fill="#d9c35f"/>`;
  } else if (f.gear === "brooch") {
    gearSvg = `<ellipse cx="60" cy="108" rx="5.5" ry="7" fill="#2b5994" stroke="#e0c058" stroke-width="1.6"/>`;
  } else if (f.gear === "yen_star") {
    gearSvg = `
      <rect x="48" y="92" width="24" height="4.5" fill="#121014"/>
      <polygon points="60,91 61.8,95 66,95.5 62.5,98 63.5,102 60,99.5 56.5,102 57.5,98 54,95.5 58.2,95" fill="#d9e0e8" stroke="#363940" stroke-width="0.7"/>`;
  } else if (f.gear === "cyborg_eye") {
    gearSvg = `
      <path d="M63,46 L81,46 L80,68 L64,65 Z" fill="#6b7370" stroke="#242927" stroke-width="1.4"/>
      <circle cx="71.5" cy="55" r="4.6" fill="#290d0b" stroke="#c2984c" stroke-width="1.6"/>
      <circle cx="71.5" cy="55" r="2.2" fill="#ff3b28"/>`;
  } else if (f.gear === "rohan_band") {
    gearSvg = `<path d="M36,38 L44,34 L52,38 L60,34 L68,38 L76,34 L84,38 L84,43 L36,43 Z" fill="#3a8a52" stroke="#163b22" stroke-width="1"/>`;
  } else if (f.gear === "dio_band") {
    gearSvg = `
      <rect x="37" y="38" width="46" height="4.5" fill="#c9a83c"/>
      <path d="M60,36 C56,33 53,39 60,44 C67,39 64,33 60,36 Z" fill="#2c8f4b" stroke="#11381d" stroke-width="0.9"/>`;
  } else if (f.gear === "headset") {
    gearSvg = `
      <path d="M35,54 C35,19 85,19 85,54" fill="none" stroke="#232624" stroke-width="3.2"/>
      <rect x="32" y="49" width="6.5" height="15" rx="2" fill="#3d443f" stroke="#161816" stroke-width="1"/>
      <rect x="81.5" y="49" width="6.5" height="15" rx="2" fill="#3d443f" stroke="#161816" stroke-width="1"/>
      <path d="M83,63 Q78,80 65,81" fill="none" stroke="#1a1c1b" stroke-width="2"/>`;
  }

  return `
    <path d="M8,120 C12,94 34,90 60,90 C86,90 108,94 112,120 Z" fill="url(#${uid}_cloth)" stroke="#0d0b09" stroke-width="2"/>
    <path d="M43,92 L60,115 L77,92" fill="none" stroke="${cloth.trim}" stroke-width="3.2"/>
    <path d="M60,90 C86,90 108,94 112,120 L60,120 Z" fill="#000000" opacity="0.28"/>
    <rect x="49" y="82" width="22" height="20" rx="6" fill="${f.shade}"/>
    <path d="M49,88 Q60,98 71,88 L71,102 L49,102 Z" fill="${f.deep}" opacity="0.58"/>
    <path d="M53,91 L56,102 M67,91 L64,102" stroke="${f.deep}" stroke-width="1.2" opacity="0.45"/>

    <ellipse cx="37.5" cy="61" rx="4.3" ry="7.4" fill="${f.shade}" stroke="${f.deep}" stroke-width="1"/>
    <ellipse cx="82.5" cy="61" rx="4.3" ry="7.4" fill="${f.deep}" stroke="#0d0906" stroke-width="1"/>
    <path d="${headPath}" fill="url(#${uid}_skin)" stroke="${f.deep}" stroke-width="1.6"/>
    <path d="M61,24 C76,24 84,34 83,46 L81,76 C79,90 71,97 60,98 L61,24 Z" fill="#0d0805" opacity="0.3"/>

    <ellipse cx="49" cy="55.5" rx="9" ry="6.2" fill="${f.deep}" opacity="0.38"/>
    <ellipse cx="71" cy="55.5" rx="9" ry="6.2" fill="${f.deep}" opacity="0.46"/>
    <path d="M41,67 Q47,74 53,70" fill="none" stroke="${f.deep}" stroke-width="2" opacity="0.52"/>
    <path d="M79,67 Q73,74 67,70" fill="none" stroke="${f.deep}" stroke-width="2.1" opacity="0.58"/>
    <path d="M59,51 L56.5,68 Q60,72.5 64.5,68" fill="none" stroke="${f.deep}" stroke-width="1.9" stroke-linecap="round"/>
    <path d="M58.5,52 L57.5,66" stroke="#f7dfc6" stroke-width="1.2" opacity="0.32" stroke-linecap="round"/>
    <ellipse cx="60" cy="70.5" rx="4.8" ry="1.8" fill="${f.deep}" opacity="0.35"/>

    ${eyesSvg}
    <path d="M41,${browY + 1} Q49,${browY - 2.4} 56,${browY + 1}" fill="none" stroke="${f.hairColor === "#dad8d0" ? "#8c8982" : f.hairColor}" stroke-width="${browW}" stroke-linecap="round"/>
    <path d="M64,${browY + 1} Q71,${browY - 2.4} 79,${browY + 1}" fill="none" stroke="${f.hairColor === "#dad8d0" ? "#8c8982" : f.hairColor}" stroke-width="${browW}" stroke-linecap="round"/>

    ${f.ageLines ? `<path d="M46,41 Q60,38.5 74,41 M48,44 Q60,42 72,44 M44,68 Q47,76 50,80 M76,68 Q73,76 70,80" fill="none" stroke="${f.deep}" stroke-width="1.15" opacity="0.48"/>` : ""}
    ${mouthSvg}
    ${beardSvg}
    ${scarSvg}
    ${hairSvg}
    ${gearSvg}
    ${detailed ? `<path d="${headPath}" fill="none" stroke="#ffdfba" stroke-opacity="0.14" stroke-width="1.1"/>` : ""}
  `;
}

export function renderPortraitSVG(npc, size = 112) {
  const uid = `f1_${++svgUid}`;
  const f = npc.face;
  const bg = BG_THEMES[f.bg] || BG_THEMES.archive;
  const cloth = OUTFIT_COLORS[f.outfit] || OUTFIT_COLORS.vault;
  const detailed = size >= 64;

  return `
    <svg class="f1-portrait" width="${size}" height="${size}" viewBox="0 0 120 120" aria-label="${npc.name}">
      <defs>
        <radialGradient id="${uid}_bg" cx="38%" cy="32%" r="74%">
          <stop offset="0%" stop-color="${bg.a}"/>
          <stop offset="100%" stop-color="${bg.b}"/>
        </radialGradient>
        <radialGradient id="${uid}_skin" cx="30%" cy="28%" r="78%">
          <stop offset="0%" stop-color="${f.skin}"/>
          <stop offset="56%" stop-color="${f.shade}"/>
          <stop offset="100%" stop-color="${f.deep}"/>
        </radialGradient>
        <linearGradient id="${uid}_cloth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${cloth.main}"/>
          <stop offset="100%" stop-color="${cloth.shade}"/>
        </linearGradient>
        <pattern id="${uid}_scan" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="2" fill="rgba(0,0,0,0.22)"/>
        </pattern>
      </defs>

      <rect width="120" height="120" fill="url(#${uid}_bg)"/>
      <rect x="0" y="0" width="120" height="120" fill="${bg.wall}" opacity="0.35"/>
      <line x1="16" y1="0" x2="16" y2="120" stroke="${bg.pipe}" stroke-width="5" opacity="0.45"/>
      <line x1="104" y1="0" x2="104" y2="120" stroke="${bg.pipe}" stroke-width="5" opacity="0.45"/>
      <line x1="0" y1="22" x2="120" y2="22" stroke="${bg.accent}" stroke-opacity="0.16" stroke-width="2"/>

      ${buildCharacterLayers(npc, uid, detailed)}

      <rect width="120" height="120" fill="url(#${uid}_scan)" pointer-events="none"/>
      <rect x="1.5" y="1.5" width="117" height="117" fill="none" stroke="#424d3b" stroke-width="3"/>
    </svg>`;
}

export function renderTalkingHeadSVG(npc) {
  const uid = `th_${++svgUid}`;
  const f = npc.face;
  const bg = BG_THEMES[f.bg] || BG_THEMES.archive;
  const cloth = OUTFIT_COLORS[f.outfit] || OUTFIT_COLORS.vault;

  return `
    <svg class="fo1-head-svg" viewBox="0 0 260 170" aria-label="${npc.name}">
      <defs>
        <radialGradient id="${uid}_room" cx="42%" cy="34%" r="76%">
          <stop offset="0%" stop-color="${bg.a}"/>
          <stop offset="62%" stop-color="${bg.wall}"/>
          <stop offset="100%" stop-color="#050403"/>
        </radialGradient>
        <radialGradient id="${uid}_skin" cx="28%" cy="28%" r="80%">
          <stop offset="0%" stop-color="${f.skin}"/>
          <stop offset="54%" stop-color="${f.shade}"/>
          <stop offset="100%" stop-color="${f.deep}"/>
        </radialGradient>
        <linearGradient id="${uid}_cloth" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${cloth.main}"/>
          <stop offset="100%" stop-color="${cloth.shade}"/>
        </linearGradient>
        <linearGradient id="${uid}_glare" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,250,235,0.14)"/>
          <stop offset="28%" stop-color="rgba(255,250,235,0.02)"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0.42)"/>
        </linearGradient>
        <filter id="${uid}_grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="2" seed="11" result="n"/>
          <feColorMatrix type="saturate" values="0" in="n" result="g"/>
          <feComponentTransfer in="g" result="a"><feFuncA type="linear" slope="0.09"/></feComponentTransfer>
          <feBlend mode="overlay" in="SourceGraphic" in2="a"/>
        </filter>
        <pattern id="${uid}_scan" width="4" height="3" patternUnits="userSpaceOnUse">
          <rect width="4" height="1.4" fill="rgba(0,0,0,0.22)"/>
        </pattern>
      </defs>

      <g filter="url(#${uid}_grain)">
        <rect width="260" height="170" fill="url(#${uid}_room)"/>

        <g opacity="0.58">
          <rect x="10" y="6" width="52" height="158" fill="#181511" stroke="#0c0a08" stroke-width="2"/>
          <line x1="22" y1="6" x2="22" y2="164" stroke="#2c261d" stroke-width="4"/>
          <line x1="36" y1="6" x2="36" y2="164" stroke="#241f18" stroke-width="3"/>
          <line x1="50" y1="6" x2="50" y2="164" stroke="#2e271f" stroke-width="4"/>

          <rect x="196" y="8" width="54" height="156" fill="#171410" stroke="#0b0907" stroke-width="2"/>
          <line x1="210" y1="8" x2="210" y2="164" stroke="#2e281f" stroke-width="4"/>
          <line x1="226" y1="8" x2="226" y2="164" stroke="#231e18" stroke-width="3"/>
          <rect x="202" y="42" width="42" height="6" fill="#3a2f22"/>
          <rect x="202" y="96" width="42" height="6" fill="#3a2f22"/>

          <line x1="0" y1="26" x2="260" y2="26" stroke="${bg.pipe}" stroke-width="7"/>
          <line x1="0" y1="24" x2="260" y2="24" stroke="#9e8e74" stroke-opacity="0.22" stroke-width="1.5"/>
          <circle cx="48" cy="26" r="5" fill="#4f4335" stroke="#1a1510" stroke-width="1.2"/>
          <circle cx="214" cy="26" r="5" fill="#4f4335" stroke="#1a1510" stroke-width="1.2"/>
          <rect x="18" y="64" width="32" height="20" fill="#101812" stroke="#3d4238" stroke-width="1.5"/>
          <circle cx="26" cy="74" r="3" fill="${bg.accent}" opacity="0.75"/>
          <line x1="33" y1="71" x2="45" y2="71" stroke="${bg.accent}" stroke-opacity="0.5" stroke-width="1.5"/>
          <line x1="33" y1="77" x2="42" y2="77" stroke="${bg.accent}" stroke-opacity="0.4" stroke-width="1.5"/>
        </g>

        <g transform="translate(50, 8) scale(1.36)">
          ${buildCharacterLayers(npc, uid, true)}
        </g>
      </g>

      <rect width="260" height="170" fill="url(#${uid}_scan)" pointer-events="none"/>
      <rect width="260" height="170" fill="url(#${uid}_glare)" pointer-events="none"/>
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
    this.activeTopic = "quote";
    this.showDossierPanel = false;

    this.mount.addEventListener("click", (e) => {
      const fBtn = e.target.closest("[data-res-filter]");
      if (fBtn) {
        this.filter = fBtn.dataset.resFilter;
        const list = this._filtered();
        if (list.length && !list.some((r) => r.id === this.selectedId)) {
          this.selectedId = list[0].id;
          this.activeTopic = "quote";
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

      const topicBtn = e.target.closest("[data-fo-topic]");
      if (topicBtn) {
        this.activeTopic = topicBtn.dataset.foTopic;
        this.showDossierPanel = false;
        this.onSound("click");
        this.render();
        return;
      }

      const modeBtn = e.target.closest("[data-fo-mode]");
      if (modeBtn) {
        this.showDossierPanel = modeBtn.dataset.foMode === "dossier";
        this.onSound("switch");
        this.render();
        return;
      }

      const card = e.target.closest("[data-res-id]");
      if (card) {
        this.selectedId = card.dataset.resId;
        this.activeTopic = "quote";
        this.showDossierPanel = false;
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
    this.activeTopic = "quote";
    this.showDossierPanel = false;
    if (id && getResidentById(id)) {
      this.selectedId = id;
    } else {
      const list = this._filtered();
      if (list.length) this.selectedId = list[0].id;
    }
    this.render();
  }

  _getCurrentLine(npc) {
    if (this.activeTopic === "about" && npc.dialog?.about) return npc.dialog.about;
    if (this.activeTopic === "sector" && npc.dialog?.sector) return npc.dialog.sector;
    if (this.activeTopic === "rumor" && npc.dialog?.rumor) return npc.dialog.rumor;
    return npc.quote;
  }

  render() {
    const list = this._filtered();
    const active = getResidentById(this.selectedId) || list[0] || RESIDENTS[0];
    const currentLine = this._getCurrentLine(active);

    const screenBodyHtml = this.showDossierPanel
      ? `
        <div class="fo1-dossier-view">
          <div class="fo1-dossier-meta">${active.name.toUpperCase()} // ${active.age} ЛЕТ // ${active.dept.toUpperCase()}</div>
          <div class="res-stats">
            <div class="res-stat-row"><span>ТЕХНИКА</span><div class="res-bar"><div style="width:${active.stats.tech}%"></div></div><strong>${active.stats.tech}</strong></div>
            <div class="res-stat-row"><span>ВЫНОСЛ.</span><div class="res-bar"><div style="width:${active.stats.end}%"></div></div><strong>${active.stats.end}</strong></div>
            <div class="res-stat-row"><span>ЛОЯЛЬН.</span><div class="res-bar"><div style="width:${active.stats.loy}%"></div></div><strong>${active.stats.loy}</strong></div>
          </div>
          <p class="fo1-lore-text">${active.lore}</p>
        </div>`
      : `
        <div class="fo1-dialog-options">
          <button type="button" class="fo1-opt ${this.activeTopic === "about" ? "is-picked" : ""}" data-fo-topic="about">• Кто ты и чем занимаешься в ГРК-01?</button>
          <button type="button" class="fo1-opt ${this.activeTopic === "sector" ? "is-picked" : ""}" data-fo-topic="sector">• Как обстановка в твоём отсеке?</button>
          <button type="button" class="fo1-opt ${this.activeTopic === "rumor" ? "is-picked" : ""}" data-fo-topic="rumor">• Что нового слышно по бункеру?</button>
          <button type="button" class="fo1-opt" data-fo-mode="dossier">• Открыть личное дело и характеристики.</button>
          ${this.onOpenMapRoom ? `<button type="button" class="fo1-opt" data-res-map="${active.id}">• Покажи свой сектор на 3D-карте бункера.</button>` : ""}
        </div>`;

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
              ${renderPortraitSVG(npc, 68)}
              <div class="res-card-info">
                <strong>${npc.name}</strong>
                <span>${npc.role}</span>
                <small>${npc.status}</small>
              </div>
            </button>`
            )
            .join("")}
        </div>

        <aside class="fo1-console">
          <div class="fo1-top-bay">
            <div class="fo1-tubes-rack" aria-hidden="true">
              <div class="fo1-tube-row">
                <span class="fo1-tube"></span>
                <span class="fo1-tube is-tall"></span>
              </div>
              <div class="fo1-tube-row">
                <span class="fo1-tube is-tall"></span>
                <span class="fo1-tube"></span>
              </div>
            </div>

            <div class="fo1-crt-bezel">
              <div class="fo1-crt-glass">
                ${renderTalkingHeadSVG(active)}
              </div>
            </div>

            <div class="fo1-speaker-bay" aria-hidden="true">
              <div class="fo1-wire"></div>
              <div class="fo1-speaker">
                <div class="fo1-speaker-core"></div>
              </div>
              <div class="fo1-bolts"><span></span><span></span></div>
            </div>
          </div>

          <div class="fo1-subtitle-strip">
            <div class="fo1-npc-nameplate">${active.name} • ${active.role}</div>
            <div class="fo1-reply-text">${currentLine}</div>
          </div>

          <div class="fo1-bottom-deck">
            <div class="fo1-side-ctrl">
              <button type="button" class="fo1-red-btn ${!this.showDossierPanel ? "is-lit" : ""}" data-fo-mode="dialog">
                <span class="fo1-btn-cap"></span>
                <strong>ДИАЛОГ</strong>
              </button>
              <div class="fo1-hazard-vents"></div>
            </div>

            <div class="fo1-dialog-screen">
              ${screenBodyHtml}
            </div>

            <div class="fo1-side-ctrl">
              <button type="button" class="fo1-red-btn ${this.showDossierPanel ? "is-lit" : ""}" data-fo-mode="dossier">
                <span class="fo1-btn-cap"></span>
                <strong>ДОСЬЕ</strong>
              </button>
              ${
                this.onOpenMapRoom
                  ? `<button type="button" class="fo1-red-btn" data-res-map="${active.id}">
                      <span class="fo1-btn-cap"></span>
                      <strong>3D-КАРТА</strong>
                    </button>`
                  : ""
              }
            </div>
          </div>
        </aside>
      </div>
    `;
  }
}