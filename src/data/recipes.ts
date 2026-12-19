import type {
  DayKey,
  MealSlot,
  PantryGroup,
  PantryItemMeta,
  Recipe,
  WeeklyPlan,
} from '../types/recipe';

export const DAYS: { key: DayKey; label: string; short: string }[] = [
  { key: 'dushanba', label: 'Dushanba', short: 'Du' },
  { key: 'seshanba', label: 'Seshanba', short: 'Se' },
  { key: 'chorshanba', label: 'Chorshanba', short: 'Ch' },
  { key: 'payshanba', label: 'Payshanba', short: 'Pa' },
  { key: 'juma', label: 'Juma', short: 'Ju' },
  { key: 'shanba', label: 'Shanba', short: 'Sh' },
  { key: 'yakshanba', label: 'Yakshanba', short: 'Ya' },
];

export const MEAL_SLOTS: { key: MealSlot; label: string }[] = [
  { key: 'nonushta', label: 'Nonushta' },
  { key: 'tushlik', label: 'Tushlik' },
  { key: 'kechki', label: 'Kechki ovqat' },
];

export const EMPTY_WEEKLY_PLAN: WeeklyPlan = {
  dushanba: { nonushta: null, tushlik: null, kechki: null },
  seshanba: { nonushta: null, tushlik: null, kechki: null },
  chorshanba: { nonushta: null, tushlik: null, kechki: null },
  payshanba: { nonushta: null, tushlik: null, kechki: null },
  juma: { nonushta: null, tushlik: null, kechki: null },
  shanba: { nonushta: null, tushlik: null, kechki: null },
  yakshanba: { nonushta: null, tushlik: null, kechki: null },
};

export const SAMPLE_WEEKLY_PLAN: WeeklyPlan = {
  dushanba: {
    nonushta: 'shakshuka',
    tushlik: 'mastava',
    kechki: 'tovuq-teriyaki',
  },
  seshanba: {
    nonushta: 'quymoq',
    tushlik: 'lagmon',
    kechki: 'suli-botqasi',
  },
  chorshanba: {
    nonushta: 'fransuz-omleti',
    tushlik: 'somsa',
    kechki: 'miso-ramen',
  },
  payshanba: {
    nonushta: 'suli-botqasi',
    tushlik: 'tovuq-teriyaki',
    kechki: 'manti',
  },
  juma: {
    nonushta: 'shakshuka',
    tushlik: 'toshkent-oshi',
    kechki: 'karbonara',
  },
  shanba: {
    nonushta: 'quymoq',
    tushlik: 'manti',
    kechki: 'lagmon',
  },
  yakshanba: {
    nonushta: 'fransuz-omleti',
    tushlik: 'toshkent-oshi',
    kechki: 'mastava',
  },
};

export const PANTRY_GROUPS_ORDER: PantryGroup[] = [
  'Go‘sht va tuxum',
  'Sabzavotlar',
  'Don va xamir',
  'Sut mahsulotlari',
  'Ziravorlar va yog‘',
  'Ko‘katlar va qo‘shimchalar',
];

export const COMMON_PANTRY_KEYS = [
  'tuxum',
  'piyoz',
  'pomidor',
  'sabzi',
  'kartoshka',
  'sarimsoq',
  'guruch',
  'un',
  'osimlik_yogi',
  'sariyog',
  'zira',
  'murch',
  'kokatlar',
];

export const RECIPES: Recipe[] = [
  {
    id: 'toshkent-oshi',
    title: 'Toshkentcha bayram oshi',
    subtitle: 'Dona-dona guruch, sariq sabzi va qo‘y go‘shti',
    description:
      'O‘zbek dasturxonining shohi bo‘lgan an’anaviy to‘y oshi: xushbo‘y zira, noxot, butun sarimsoq va shirin sabzi uyg‘unligi.',
    cuisine: 'Milliy',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'Murakkab',
    prepMinutes: 25,
    cookMinutes: 85,
    totalMinutes: 110,
    baseServings: 6,
    caloriesPerServing: 640,
    image: '/src/assets/images/hero_osh_plov_1797670985446.jpg',
    featured: true,
    ingredients: [
      { key: 'guruch', name: 'Lazer yoki devzira guruch', amount: 800, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'qoy_goshti', name: 'Qo‘y yoki mol go‘shti', amount: 800, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'sabzi', name: 'Sariq va qizil sabzi', amount: 750, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'piyoz', name: 'Piyoz', amount: 250, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'osimlik_yogi', name: 'O‘simlik yog‘i', amount: 200, unit: 'ml', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'noxot', name: 'Ivitilgan noxot', amount: 120, unit: 'g', pantryGroup: 'Don va xamir', optional: true },
      { key: 'sarimsoq', name: 'Butun sarimsoq', amount: 2, unit: 'bosh', pantryGroup: 'Sabzavotlar' },
      { key: 'zira', name: 'Butun zira', amount: 2, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'murch', name: 'Qora murch va zirk', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Anor donalari va ko‘kat', amount: null, unit: 'ta’bga ko‘ra', pantryGroup: 'Ko‘katlar va qo‘shimchalar', optional: true },
    ],
    steps: [
      {
        title: 'Tayyorgarlik',
        instruction:
          'Guruchni 3–4 marta tiniq suv chiqquncha yuvib, iliq tuzli suvda 20 daqiqa iviting. Sabzini somoncha, piyozni yarim halqa qilib to‘g‘rang.',
        timerMinutes: 20,
      },
      {
        title: 'Go‘sht va piyozni qovurish',
        instruction:
          'Qozonda yog‘ni yaxshilab qizdirib, avval piyozni tilla rangga kirguncha qovuring. So‘ng bo‘laklangan go‘shtni solib, baland olovda qizartiring.',
        timerMinutes: 12,
      },
      {
        title: 'Sabzi va zirvak tayyorlash',
        instruction:
          'Sabzini solib, yumshaguncha aralashtirib qovuring. Ivitilgan noxot, butun sarimsoq, tuz va zira qo‘shing. Masalliqlar ko‘miladigan qilib issiq suv quying va past olovda qaynatib pishiring.',
        timerMinutes: 35,
      },
      {
        title: 'Guruch solish',
        instruction:
          'Zirvak ustidan suvini silqitilgan guruchni tekis qilib yoying. Olovni balandlatib, guruch yuzasidan 1 sm balandlikda qaynagan suv quying va suvi tortilguncha kuting.',
        timerMinutes: 15,
      },
      {
        title: 'Damlash',
        instruction:
          'Guruchni gumbaz qilib yig‘ing, yog‘och cho‘p bilan bir necha joyidan teshik oching va qopqoqni mahkam yopib, eng past olovda damlang.',
        timerMinutes: 20,
      },
    ],
    tip: 'Guruch ezilib ketmasligi uchun suvini tortib bo‘lguncha qozon tubini aralashtirmang, faqat yuqori qatlamni ehtiyotkorlik bilan ag‘daring.',
  },
  {
    id: 'somsa',
    title: 'Tandir somsa',
    subtitle: 'Qatlama xamir va shirali qiyma bilan',
    description:
      'Ustiga sedana va kunjut sepilgan, chetlari qirsillab turadigan, ichi esa piyozli va ziravorli shirali go‘shtga to‘la an’anaviy somsa.',
    cuisine: 'Milliy',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'O‘rta',
    prepMinutes: 40,
    cookMinutes: 35,
    totalMinutes: 75,
    baseServings: 6,
    caloriesPerServing: 430,
    image: '/src/assets/images/dish_somsa_1797670986667.jpg',
    featured: true,
    ingredients: [
      { key: 'un', name: 'Bug‘doy uni', amount: 500, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'qoy_goshti', name: 'Mayda to‘g‘ralgan go‘sht', amount: 450, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'piyoz', name: 'Piyoz', amount: 400, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sariyog', name: 'Eritilgan sariyog‘ (qatlamga)', amount: 150, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'tuxum', name: 'Tuxum sarig‘i (surtishga)', amount: 1, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'zira', name: 'Zira', amount: 1.5, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'murch', name: 'Qora murch', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kunjut', name: 'Kunjut va sedana', amount: 1, unit: 'osh qoshiq', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Xamir qorish',
        instruction:
          'Un, 1 choy qoshiq tuz va 220 ml iliq suvdan o‘rtacha qattiqlikda xamir qoring. Uni o‘rab, 20 daqiqa tindiring.',
        timerMinutes: 20,
      },
      {
        title: 'Qatlama qilish',
        instruction:
          'Xamirni yupqa yoyib, ustiga iliq eritilgan sariyog‘ surting. Zich rulet qilib o‘rab, sovutgichda yog‘i qotguncha ushlang.',
        timerMinutes: 25,
      },
      {
        title: 'Qiyma tayyorlash',
        instruction:
          'Go‘shtni mayda kubik qilib to‘g‘rang, yupqa to‘g‘ralgan piyoz, zira, qora murch va tuz bilan yaxshilab aralashtiring.',
      },
      {
        title: 'Tugish va pishirish',
        instruction:
          'Ruletni bo‘laklarga kesib, doira shaklida yoying. Har biriga qiyma solib uchburchak tuging. Ustiga tuxum sarig‘i surtib, kunjut seping va 200°C qizdirilgan duxovkada tilla rangga kirguncha pishiring.',
        timerMinutes: 35,
      },
    ],
    tip: 'Go‘sht qiymasi yanada shirali chiqishi uchun piyoz miqdorini go‘shtga teng qilib oling va go‘shtni go‘shtqiymalagichdan emas, pichoq bilan to‘g‘rang.',
  },
  {
    id: 'manti',
    title: 'Bug‘da pishgan manti',
    subtitle: 'Yupqa xamir va qatiqli suzma bilan',
    description:
      'Sariyog‘ surtilgan nozik tugilgan manti, qatiq-suzma va yangi shivit bilan dasturxonga tortiladigan oilaviy sevimli taom.',
    cuisine: 'Milliy',
    mealTimes: ['Kechki ovqat', 'Tushlik'],
    difficulty: 'O‘rta',
    prepMinutes: 35,
    cookMinutes: 45,
    totalMinutes: 80,
    baseServings: 5,
    caloriesPerServing: 460,
    image: '/src/assets/images/dish_manti_1797670985594.jpg',
    featured: true,
    ingredients: [
      { key: 'un', name: 'Oliy navli un', amount: 500, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'tuxum', name: 'Tuxum', amount: 1, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'qoy_goshti', name: 'Mol yoki qo‘y go‘shti', amount: 600, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'piyoz', name: 'Piyoz', amount: 500, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sariyog', name: 'Sariyog‘', amount: 60, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'suzma', name: 'Suzma yoki smetana', amount: 200, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'zira', name: 'Zira', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'murch', name: 'Qora murch', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Shivit (ukrop)', amount: 0.5, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Elastik xamir',
        instruction:
          'Un, tuxum, tuz va 200 ml iliq suvdan silliq, qattiqroq xamir qoring va ustini yopib tindiring.',
        timerMinutes: 20,
      },
      {
        title: 'Qiyma tayyorlash',
        instruction:
          'Go‘sht va piyozni mayda to‘g‘rab, tuz, zira va yangi yanchilgan qora murch aralashtiring.',
      },
      {
        title: 'Tugish',
        instruction:
          'Xamirni yupqa yoyib, 10×10 sm kvadratlarga bo‘ling. O‘rtasiga qiyma va kichik bo‘lak sariyog‘ qo‘yib, chiroyli burma qilib tuging.',
      },
      {
        title: 'Bug‘da pishirish',
        instruction:
          'Mantiqasqon lishlarini yog‘lab, mantilarni orasida joy qoldirib tering. Qaynab turgan suv ustida 40–45 daqiqa pishiring.',
        timerMinutes: 42,
      },
    ],
    tip: 'Pishgan mantilar bir-biriga yopishmasligi uchun issiqligida ustidan eritilgan sariyog‘ surting va suzmani mayda to‘g‘ralgan shivit bilan torting.',
  },
  {
    id: 'lagmon',
    title: 'Qo‘lda cho‘zilgan lag‘mon',
    subtitle: 'Xushbo‘y sabzavotli qayla va qalin ugra',
    description:
      'Boy pomidorli mol go‘shti qaylasi, rang-barang bulg‘or qalampiri, turp va yangi kashnich bilan tortiladigan to‘yimli lag‘mon.',
    cuisine: 'Milliy',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'Murakkab',
    prepMinutes: 40,
    cookMinutes: 55,
    totalMinutes: 95,
    baseServings: 4,
    caloriesPerServing: 520,
    image: '/src/assets/images/dish_lagman_1797670987159.jpg',
    featured: true,
    ingredients: [
      { key: 'lapsha', name: 'Lag‘mon xamiri yoki ugra', amount: 500, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'mol_goshti', name: 'Mol go‘shti', amount: 500, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'pomidor', name: 'Pishgan pomidor', amount: 350, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'bulgor_qalampiri', name: 'Qizil va yashil bulg‘or qalampiri', amount: 250, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'piyoz', name: 'Piyoz', amount: 200, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sabzi', name: 'Sabzi', amount: 150, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sarimsoq', name: 'Sarimsoq', amount: 4, unit: 'tish', pantryGroup: 'Sabzavotlar' },
      { key: 'osimlik_yogi', name: 'O‘simlik yog‘i', amount: 80, unit: 'ml', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'soya_sousi', name: 'Soya sousi', amount: 2, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Kashnich va ko‘k piyoz', amount: 1, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Qayla masalliqlarini tayyorlash',
        instruction:
          'Go‘shtni yupqa bo‘laklarga, sabzavotlarni esa taxminan teng o‘lchamdagi somoncha yoki kubiklarga to‘g‘rang.',
      },
      {
        title: 'Qovurish',
        instruction:
          'Qizdirilgan qozonda go‘shtni baland olovda qizartiring. Piyoz, sabzi va sarimsoqni qo‘shib 5 daqiqa aralashtiring.',
        timerMinutes: 8,
      },
      {
        title: 'Pomidor va dimlash',
        instruction:
          'Pomidor, soya sousi va bulg‘or qalampirini soling. 400 ml issiq suv quyib, past olovda sabzavotlar shirasini chiqarguncha qaynatib pishiring.',
        timerMinutes: 25,
      },
      {
        title: 'Ugrani qaynatish va tortish',
        instruction:
          'Lag‘mon ugrasini tuzli suvda alohida pishirib oling. Chuqur kosalarga ugra, ustidan issiq qayla soling va kashnich seping.',
        timerMinutes: 10,
      },
    ],
    tip: 'Qayla rangini boyitish va xushbo‘y hid berish uchun eng oxirida olovdan olishdan 2 daqiqa oldin maydalangan sarimsoq va ko‘kat qo‘shing.',
  },
  {
    id: 'shakshuka',
    title: 'O‘rta yer dengizi shakshukasi',
    subtitle: 'Pomidor sousida pishgan tuxum va brinza',
    description:
      'Qarsildoq non bilan tortiladigan issiq, xushbo‘y va juda tez tayyor bo‘ladigan tonggi nonushta.',
    cuisine: 'Yevropa',
    mealTimes: ['Nonushta', 'Tushlik'],
    difficulty: 'Oson',
    prepMinutes: 8,
    cookMinutes: 17,
    totalMinutes: 25,
    baseServings: 3,
    caloriesPerServing: 290,
    image: '/src/assets/images/dish_shakshuka_1797670987144.jpg',
    featured: true,
    ingredients: [
      { key: 'tuxum', name: 'Tuxum', amount: 4, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'pomidor', name: 'Pishgan pomidor', amount: 450, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'bulgor_qalampiri', name: 'Qizil bulg‘or qalampiri', amount: 150, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'piyoz', name: 'Piyoz', amount: 120, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sarimsoq', name: 'Sarimsoq', amount: 2, unit: 'tish', pantryGroup: 'Sabzavotlar' },
      { key: 'pishloq', name: 'Brinza yoki feta pishlog‘i', amount: 80, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'osimlik_yogi', name: 'Zaytun yoki o‘simlik yog‘i', amount: 2, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'zira', name: 'Zira va qizil qalampir', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Rayhon va petrushka', amount: 0.5, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Sabzavotlarni qovurish',
        instruction:
          'Qalin tovada yog‘ qizdirib, mayda to‘g‘ralgan piyoz va bulg‘or qalampirini yumshaguncha qovuring.',
        timerMinutes: 6,
      },
      {
        title: 'Pomidor sousini quyultirish',
        instruction:
          'Sarimsoq, zira va po‘sti archilgan mayda to‘g‘ralgan pomidorlarni qo‘shing. Ortiqcha suv bug‘lanib, sous quyulguncha dimlang.',
        timerMinutes: 8,
      },
      {
        title: 'Tuxumlarni pishirish',
        instruction:
          'Sousda 4 ta chuqurcha ochib, har biriga bittadan tuxum chaqing. Qopqoqni yopib, tuxum oqi qotguncha, sarig‘i esa yumshoq qolguncha pishiring.',
        timerMinutes: 5,
      },
      {
        title: 'Bezatish',
        instruction:
          'Ustidan uvalangan pishloq va yangi ko‘katlar sepib, qizartirilgan non bo‘laklari bilan issiq torting.',
      },
    ],
    tip: 'Tuxum sarig‘i qattiq bo‘lib ketmasligi uchun olovni minimal darajaga tushiring va tovani pishishi bilan dasturxonga oling.',
  },
  {
    id: 'miso-ramen',
    title: 'Miso ramen',
    subtitle: 'Boy bulyon, yumshoq tuxum va mol go‘shti',
    description:
      'Sovuq kunlarda tanani isitadigan, yumshoq ugra, kunjut, ko‘k piyoz va xushbo‘y bulyondan iborat Osiyo klassikasi.',
    cuisine: 'Osiyo',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'O‘rta',
    prepMinutes: 15,
    cookMinutes: 30,
    totalMinutes: 45,
    baseServings: 2,
    caloriesPerServing: 495,
    image: '/src/assets/images/dish_ramen_1797670987209.jpg',
    featured: true,
    ingredients: [
      { key: 'lapsha', name: 'Ramen yoki bug‘doy lapshasi', amount: 220, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'mol_goshti', name: 'Yupqa kesilgan mol go‘shti', amount: 250, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'tuxum', name: 'Tuxum', amount: 2, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'soya_sousi', name: 'Soya sousi', amount: 3, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'sarimsoq', name: 'Sarimsoq', amount: 3, unit: 'tish', pantryGroup: 'Sabzavotlar' },
      { key: 'osimlik_yogi', name: 'Kunjut yoki o‘simlik yog‘i', amount: 1.5, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kunjut', name: 'Qovurilgan kunjut', amount: 1, unit: 'osh qoshiq', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
      { key: 'kokatlar', name: 'Ko‘k piyoz va ismaloq', amount: 1, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Yumshoq tuxum tayyorlash',
        instruction:
          'Qaynab turgan suvda tuxumlarni roppa-rosa 6.5 daqiqa pishiring, so‘ng darhol muzdek suvga solib sovuting va tozalang.',
        timerMinutes: 7,
      },
      {
        title: 'Xushbo‘y bulyon',
        instruction:
          'Qozonda yog‘ni qizdirib, maydalangan sarimsoq va go‘shtni tez qovuring. 900 ml issiq suv yoki go‘sht sho‘rvasi va soya sousini quyib, past olovda qaynating.',
        timerMinutes: 15,
      },
      {
        title: 'Lapsha pishirish',
        instruction:
          'Alohida idishda lapshani yo‘riqnomaga ko‘ra 3–4 daqiqa qaynatib, suvini to‘king.',
        timerMinutes: 4,
      },
      {
        title: 'Kosada yig‘ish',
        instruction:
          'Kosalarga lapshani joylashtirib, issiq bulyon quying. Ustiga go‘sht, ikkiga bo‘lingan tuxum, ko‘k piyoz va qovurilgan kunjut seping.',
      },
    ],
    tip: 'Tuxumni avvaldan soya sousiga 15 daqiqa botirib qo‘ysangiz, rangi va mazasi restoran rameni kabi chiqadi.',
  },
  // Secondary editorial index recipes (6 curated culinary-plate cards)
  {
    id: 'mastava',
    title: 'Suyuq mastava',
    subtitle: 'Sabzavotli guruch sho‘rva va qatiq',
    description:
      'Yengil hazm bo‘ladigan, to‘yimli o‘zbek sho‘rvasi. Issiq qatiq va yangi rayhon bilan dasturxonga tortiladi.',
    cuisine: 'Milliy',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'Oson',
    prepMinutes: 15,
    cookMinutes: 40,
    totalMinutes: 55,
    baseServings: 4,
    caloriesPerServing: 360,
    artwork: 'mastava',
    ingredients: [
      { key: 'mol_goshti', name: 'Mol go‘shti', amount: 400, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'guruch', name: 'Guruch', amount: 150, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'kartoshka', name: 'Kartoshka', amount: 250, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'sabzi', name: 'Sabzi', amount: 150, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'piyoz', name: 'Piyoz', amount: 120, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'pomidor', name: 'Pomidor', amount: 200, unit: 'g', pantryGroup: 'Sabzavotlar' },
      { key: 'osimlik_yogi', name: 'O‘simlik yog‘i', amount: 50, unit: 'ml', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'suzma', name: 'Qatiq yoki suzma', amount: 120, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'zira', name: 'Zira', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Rayhon va shivit', amount: 0.5, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Go‘sht va sabzavotlar',
        instruction:
          'Qozonda yog‘ni qizdirib, mayda kubik go‘sht va piyozni qovuring. So‘ng pomidor va sabzini solib 5 daqiqa aralashtiring.',
        timerMinutes: 10,
      },
      {
        title: 'Suv va kartoshka',
        instruction:
          '1.8 litr suv quyib, kubik kartoshka va yuvilgan guruchni qo‘shing. Zira va tuz bilan ziravorlang.',
        timerMinutes: 25,
      },
      {
        title: 'Tortish',
        instruction:
          'Guruch ochilgach, olovni o‘chirib 5 daqiqa tindiring. Kosalarda bir qoshiq qatiq va ko‘kat bilan torting.',
        timerMinutes: 5,
      },
    ],
    tip: 'Mastavaga bir oz maydalangan qizil qalampir qo‘shsangiz, ishtahaochar hid yanada kuchayadi.',
  },
  {
    id: 'quymoq',
    title: 'Tuxumli quymoq va ko‘katlar',
    subtitle: '15 daqiqada yumshoq tonggi taom',
    description:
      'Qizdirilgan sariyog‘da pishgan, xushbo‘y ko‘k piyoz va shivitli an’anaviy o‘zbekcha quymoq.',
    cuisine: 'Milliy',
    mealTimes: ['Nonushta'],
    difficulty: 'Oson',
    prepMinutes: 5,
    cookMinutes: 10,
    totalMinutes: 15,
    baseServings: 2,
    caloriesPerServing: 260,
    artwork: 'quymoq',
    ingredients: [
      { key: 'tuxum', name: 'Tuxum', amount: 4, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'sut', name: 'Sut', amount: 80, unit: 'ml', pantryGroup: 'Sut mahsulotlari' },
      { key: 'un', name: 'Un', amount: 1, unit: 'osh qoshiq', pantryGroup: 'Don va xamir' },
      { key: 'sariyog', name: 'Sariyog‘', amount: 25, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'kokatlar', name: 'Ko‘k piyoz va shivit', amount: 0.5, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
      { key: 'murch', name: 'Qora murch', amount: null, unit: 'ta’bga ko‘ra', pantryGroup: 'Ziravorlar va yog‘' },
    ],
    steps: [
      {
        title: 'Aralashtirish',
        instruction:
          'Tuxumlarni sut, tuz va bir qoshiq un bilan ko‘pirtiring. Mayda to‘g‘ralgan ko‘katlarni qo‘shing.',
      },
      {
        title: 'Pishirish',
        instruction:
          'Tovada sariyog‘ni eritib, aralashmani quying. Past olovda qopqog‘i yopiq holda ikki tomonidan mayin qizarguncha pishiring.',
        timerMinutes: 8,
      },
    ],
    tip: 'Issiq tandir noni va bir piyola ko‘k choy bilan dasturxonga tortsangiz ayni muddao bo‘ladi.',
  },
  {
    id: 'karbonara',
    title: 'Krem-pishloqli pasta',
    subtitle: 'Qora murch va mayin tuxumli sous',
    description:
      'Qaymoqsiz, faqat pishloq, tuxum sarig‘i va pasta suvi yordamida ipakdek chiqadigan italyancha kechki ovqat.',
    cuisine: 'Yevropa',
    mealTimes: ['Kechki ovqat', 'Tushlik'],
    difficulty: 'Oson',
    prepMinutes: 8,
    cookMinutes: 17,
    totalMinutes: 25,
    baseServings: 3,
    caloriesPerServing: 480,
    artwork: 'karbonara',
    ingredients: [
      { key: 'lapsha', name: 'Spagetti pasta', amount: 300, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'tuxum', name: 'Tuxum', amount: 3, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'pishloq', name: 'Qattiq pishloq (parmezan)', amount: 100, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'sarimsoq', name: 'Sarimsoq', amount: 2, unit: 'tish', pantryGroup: 'Sabzavotlar' },
      { key: 'sariyog', name: 'Sariyog‘', amount: 25, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'murch', name: 'Yangi yanchilgan qora murch', amount: 1, unit: 'choy qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Petrushka', amount: null, unit: 'ta’bga ko‘ra', pantryGroup: 'Ko‘katlar va qo‘shimchalar', optional: true },
    ],
    steps: [
      {
        title: 'Pastani qaynatish',
        instruction:
          'Spagettini tuzli suvda al dente holatida pishiring. Suvidan bir chashka (120 ml) olib qo‘ying.',
        timerMinutes: 10,
      },
      {
        title: 'Sous tayyorlash',
        instruction:
          'Idishda tuxum, qirg‘ichdan o‘tkazilgan pishloq va qora murchni silliq massa bo‘lguncha aralashtiring.',
      },
      {
        title: 'Birlashtirish',
        instruction:
          'Tovada sariyog‘ va sarimsoqni 1 daqiqa isiting, olovni o‘chiring. Issiq pasta, pishloqli sous va oz-ozdan pasta suvini qo‘shib tez aralashtiring.',
        timerMinutes: 3,
      },
    ],
    tip: 'Tuxum quymoq bo‘lib qotib qolmasligi uchun sousni har doim olovdan olingan issiq tovada aralashtiring.',
  },
  {
    id: 'fransuz-omleti',
    title: 'Sabzavotli fransuz omleti',
    subtitle: 'Yumshoq ichki qatlam va erigan pishloq',
    description:
      'Tez va nafis tonggi nonushta: sariyog‘, yangi pomidor va erigan pishloq uyg‘unligida.',
    cuisine: 'Yevropa',
    mealTimes: ['Nonushta'],
    difficulty: 'Oson',
    prepMinutes: 4,
    cookMinutes: 8,
    totalMinutes: 12,
    baseServings: 2,
    caloriesPerServing: 245,
    artwork: 'omlet',
    ingredients: [
      { key: 'tuxum', name: 'Tuxum', amount: 4, unit: 'dona', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'pishloq', name: 'Pishloq', amount: 60, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'pomidor', name: 'Pomidor', amount: 1, unit: 'dona', pantryGroup: 'Sabzavotlar' },
      { key: 'sariyog', name: 'Sariyog‘', amount: 20, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'murch', name: 'Qora murch', amount: null, unit: 'ta’bga ko‘ra', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kokatlar', name: 'Petrushka yoki shivit', amount: null, unit: 'ta’bga ko‘ra', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Tuxumni tayyorlash',
        instruction:
          'Tuxumlarni tuz va murch bilan sanchqida yaxshilab aralashtiring.',
      },
      {
        title: 'Qovurish va o‘rash',
        instruction:
          'Sariyog‘ erigan tovada tuxumni o‘rtacha-past olovda doim aralashtirib pishiring. Ichiga pomidor va pishloq solib rulet shaklida buklang.',
        timerMinutes: 6,
      },
    ],
    tip: 'Omlet rangi och sariq va mayin bo‘lishi uchun tovani juda qizdirib yubormang.',
  },
  {
    id: 'tovuq-teriyaki',
    title: 'Tovuq teriyaki va guruch',
    subtitle: 'Yaltiroq soya sousi va kunjutli tovuq',
    description:
      'Ishdan keyin atigi yarim soatda tayyor bo‘ladigan, shirin-sho‘r sousli yaponcha uslubdagi taom.',
    cuisine: 'Osiyo',
    mealTimes: ['Tushlik', 'Kechki ovqat'],
    difficulty: 'Oson',
    prepMinutes: 10,
    cookMinutes: 20,
    totalMinutes: 30,
    baseServings: 3,
    caloriesPerServing: 440,
    artwork: 'teriyaki',
    ingredients: [
      { key: 'tovuq_goshti', name: 'Tovuq filesi', amount: 500, unit: 'g', pantryGroup: 'Go‘sht va tuxum' },
      { key: 'guruch', name: 'Oq guruch', amount: 250, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'soya_sousi', name: 'Soya sousi', amount: 4, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'sarimsoq', name: 'Sarimsoq', amount: 3, unit: 'tish', pantryGroup: 'Sabzavotlar' },
      { key: 'osimlik_yogi', name: 'O‘simlik yog‘i', amount: 2, unit: 'osh qoshiq', pantryGroup: 'Ziravorlar va yog‘' },
      { key: 'kunjut', name: 'Kunjut', amount: 1, unit: 'osh qoshiq', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
      { key: 'kokatlar', name: 'Ko‘k piyoz', amount: 0.5, unit: 'bog‘', pantryGroup: 'Ko‘katlar va qo‘shimchalar' },
    ],
    steps: [
      {
        title: 'Guruch qaynatish',
        instruction:
          'Guruchni yuvib, 1:2 nisbatda suv bilan past olovda qopqog‘ini yopib pishiring.',
        timerMinutes: 18,
      },
      {
        title: 'Tovuqni qovurish',
        instruction:
          'Tovuq bo‘laklarini yog‘da qizartirib qovuring. Maydalangan sarimsoq va soya sousini (1 choy qoshiq shakar yoki asal bilan) quying.',
        timerMinutes: 10,
      },
      {
        title: 'Tortish',
        instruction:
          'Sous yaltiroq bo‘lib quyilgach, issiq guruch ustiga tovuqni qo‘yib, kunjut va ko‘k piyoz seping.',
      },
    ],
    tip: 'Tovuq suvini chiqarmay tez qizarishi uchun tovani haddan tashqari to‘ldirmang.',
  },
  {
    id: 'suli-botqasi',
    title: 'Sutli suli bo‘tqasi',
    subtitle: 'Sariyog‘ va iliq nonushta klassikasi',
    description:
      'Kuningizni yengil va quvvatli boshlash uchun 10 daqiqada tayyor bo‘ladigan qaymoqsimon bo‘tqa.',
    cuisine: 'Yevropa',
    mealTimes: ['Nonushta'],
    difficulty: 'Oson',
    prepMinutes: 2,
    cookMinutes: 8,
    totalMinutes: 10,
    baseServings: 2,
    caloriesPerServing: 230,
    artwork: 'suli',
    ingredients: [
      { key: 'suli', name: 'Suli yormasi', amount: 120, unit: 'g', pantryGroup: 'Don va xamir' },
      { key: 'sut', name: 'Sut', amount: 400, unit: 'ml', pantryGroup: 'Sut mahsulotlari' },
      { key: 'sariyog', name: 'Sariyog‘', amount: 15, unit: 'g', pantryGroup: 'Sut mahsulotlari' },
      { key: 'kunjut', name: 'Kunjut yoki yong‘oq', amount: 1, unit: 'osh qoshiq', pantryGroup: 'Ko‘katlar va qo‘shimchalar', optional: true },
    ],
    steps: [
      {
        title: 'Sutni isitish',
        instruction:
          'Sut va bir chimdim tuzni kastrulkada qaynash darajasiga yetkazing.',
        timerMinutes: 3,
      },
      {
        title: 'Bo‘tqani pishirish',
        instruction:
          'Suli yormasini solib, past olovda muntazam aralashtirib qaymoqsimon bo‘lguncha pishiring. Sariyog‘ bilan issiq torting.',
        timerMinutes: 7,
      },
    ],
    tip: 'Dasturxonga tortishdan oldin ustiga yangi meva yoki asal qo‘shsangiz yanada mazali bo‘ladi.',
  },
];

// Master pantry dictionary automatically built from all recipes
export const PANTRY_ITEMS: PantryItemMeta[] = (() => {
  const map = new Map<string, PantryItemMeta>();
  const labelOverrides: Record<string, string> = {
    guruch: 'Guruch',
    qoy_goshti: 'Qo‘y / mol go‘shti',
    mol_goshti: 'Mol go‘shti',
    tovuq_goshti: 'Tovuq filesi',
    tuxum: 'Tuxum',
    sabzi: 'Sabzi',
    piyoz: 'Piyoz',
    kartoshka: 'Kartoshka',
    pomidor: 'Pomidor',
    bulgor_qalampiri: 'Bulg‘or qalampiri',
    sarimsoq: 'Sarimsoq',
    un: 'Un',
    lapsha: 'Lapsha / pasta',
    noxot: 'Noxot',
    suli: 'Suli yormasi',
    sariyog: 'Sariyog‘',
    suzma: 'Suzma / qatiq',
    pishloq: 'Pishloq / brinza',
    sut: 'Sut',
    osimlik_yogi: 'O‘simlik yog‘i',
    zira: 'Zira',
    murch: 'Qora murch',
    soya_sousi: 'Soya sousi',
    kunjut: 'Kunjut',
    kokatlar: 'Ko‘katlar',
  };

  for (const recipe of RECIPES) {
    for (const ing of recipe.ingredients) {
      if (!map.has(ing.key)) {
        map.set(ing.key, {
          key: ing.key,
          label: labelOverrides[ing.key] ?? ing.name,
          group: ing.pantryGroup,
        });
      }
    }
  }
  return Array.from(map.values());
})();

export function formatQuantity(amount: number | null, scale: number): string {
  if (amount === null) return '';
  const scaled = amount * scale;
  if (scaled >= 100) return String(Math.round(scaled / 5) * 5);
  if (scaled >= 10) return String(Math.round(scaled * 10) / 10);
  const rounded = Math.round(scaled * 4) / 4;
  return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(rounded * 2 % 1 === 0 ? 1 : 2).replace(/\.?0+$/, '');
}
