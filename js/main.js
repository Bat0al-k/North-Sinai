"use strict";
/* ===== Explore North Sinai — Vanilla JS ===== */

const translations = {
  ar: {
    skip: "تخطي إلى المحتوى",
    siteName: "رحلة استكشاف شمال سيناء",
    menu: "القائمة",
    home: "الرئيسية",
    map: "خريطة المغامرة",
    discover: "تعرّف علينا",
    explore: "اكتشف الأماكن",
    food: "أكلاتنا الشعبية",
    nature: "الطبيعة",
    heritage: "تراثنا",
    quiz: "اختبر معلوماتك",
    tagline: "مغامرة صغيرة لاكتشاف عالم كبير!",
    heroTitle: "أهلاً بيك في مغامرة شمال سيناء!",
    heroDesc:
      "استعد لرحلة ممتعة! هنكتشف أماكن جميلة، ونجرب أكلات شعبية، ونتعرف على أسرار الطبيعة والتراث.",
    startBtn: "ابدأ المغامرة",
    mapBtn: "شوف خريطة الرحلة",
    explorerAlt: "مستكشف كرتوني صغير بقبعة وحقيبة ظهر يرفع بوصلة",
    journal: "📒 دفتر المستكشف",
    rankLabel: "لقبك:",
    statPlaces: "أماكن مكتشفة",
    statChallenges: "تحديات مكتملة",
    statBadges: "شارات",
    reset: "ابدأ من جديد",
    resetConfirm: "هل تريد مسح تقدمك والبدء من جديد؟",
    ranks: ["مستكشف جديد", "مستكشف نشيط", "مستكشف ماهر", "خبير شمال سيناء"],
    mapTitle: "🗺️ خريطة المغامرة",
    mapSub:
      "اضغط على العلامات لتكتشف كل مكان. كل مكان تكتشفه يتلوّن بعلامة ✔ خضراء!",
    mapAria: "خريطة مصوّرة لشمال سيناء عليها علامات الأماكن",
    mapSea: "البحر المتوسط",
    mapDesert: "صحراء شمال سيناء",
    mapWest: "← غرباً: نحو قناة السويس",
    mapEast: "شرقاً: نحو رفح →",
    mapNote:
      "🎨 هذه خريطة استكشاف مصوّرة للتوضيح فقط، وليست خريطة دقيقة. ترتيب الأماكن من الغرب للشرق صحيح تقريباً.",
    discoverTitle: "🧭 تعرّف على شمال سيناء",
    discoverSub:
      "معلومات سريعة عن محافظتنا الجميلة. اضغط زر الاستماع لو حابب تسمع بدل ما تقرأ!",
    placesTitle: "📍 اكتشف الأماكن",
    placesSub: "ست محطات في رحلتنا. افتح كل بطاقة واجمع شارات الاكتشاف!",
    foodTitle: "مغامرة تذوق أكلاتنا الشعبية!",
    foodSub: "اضغط «جرّبتها!» على كل أكلة لتكمل تحدي التذوق.",
    localTag: "🌴 مرتبطة بشمال سيناء",
    wideTag: "🐪 من المطبخ البدوي والعربي الأوسع",
    natureTitle: "مغامرة في عالم الطبيعة!",
    natureSub: "بحيرات وطيور مهاجرة ونباتات صحراوية قوية.",
    heritageTitle: "حكايات من تراثنا",
    heritageSub: "اضغط «تعلّمت الحكاية» على كل بطاقة لتكمل تحدي التراث.",
    quizTitle: "🏆 اختبر معلوماتك",
    quizSub: "7 أسئلة ممتعة. لا تقلق، الغلط جزء من التعلم!",
    listen: "🔊 اسمع المعلومة",
    pause: "⏸ إيقاف مؤقت",
    resume: "▶ استكمال",
    stop: "⏹ إيقاف",
    learnMore: "📖 اعرف أكثر",
    markDiscovered: "✔ اكتشفته!",
    discovered: "✔ تم الاكتشاف",
    open: "🔎 افتح المكان",
    tasted: "😋 جرّبتها!",
    tastedDone: "✔ تذوّقتها",
    learned: "📜 تعلّمت الحكاية",
    learnedDone: "✔ تعلّمتها",
    funFact: "💡 هل تعلم؟",
    facts: "معلومات ممتعة",
    ingredients: "🥣 المكونات وطريقة التحضير",
    close: "إغلاق",
    nowPlaying: "الراوي يقرأ:",
    noSpeech:
      "عذراً، متصفحك لا يدعم القراءة الصوتية. يمكنك قراءة المعلومة بدلاً من ذلك 📖",
    noArabicVoice: "لا يوجد صوت عربي على جهازك، سنحاول القراءة بأفضل صوت متاح.",
    newBadge: "🎉 شارة جديدة:",
    discoveredToast: "رائع! اكتشفت مكاناً جديداً 🗺️",
    challengeToast: "🏅 أكملت تحدياً!",
    qOf: "سؤال {n} من {t}",
    next: "السؤال التالي ←",
    finish: "شوف النتيجة",
    correctMsg: "✅ إجابة صحيحة! أحسنت",
    wrongMsg: "❌ ليست هذه الإجابة، الإجابة الصحيحة:",
    listenQ: "🔊 اسمع السؤال",
    listenExp: "🔊 اسمع الشرح",
    score: "نتيجتك: {s} من {t}",
    restart: "🔄 العب مرة أخرى",
    reward3: "مذهل! أنت مستكشف حقيقي لشمال سيناء 🌟",
    reward2: "عمل رائع! تعرف الكثير عن رحلتنا 👏",
    reward1: "بداية جميلة! جرّب استكشاف الخريطة ثم العب مرة أخرى 💪",
    footer:
      "رحلة استكشاف شمال سيناء — موقع تعليمي للأطفال. تقدمك محفوظ على جهازك فقط، بدون تسجيل. —— حسن شادي 2026",
    sources:
      "المعلومات مبنية على مصادر عامة موثوقة مثل وزارة البيئة المصرية (المحميات الطبيعية) واتفاقية رامسار وهيئة الآثار المصرية. الأصوات تعتمد على المتصفح والجهاز.",
    challenges: {
      quiz: "إنهاء الاختبار",
      food: "تذوق كل الأكلات",
      heritage: "تعلم كل حكايات التراث",
    },
  },
  en: {
    skip: "Skip to content",
    siteName: "Explore North Sinai",
    menu: "Menu",
    home: "Home",
    map: "Adventure Map",
    discover: "About",
    explore: "Explore Places",
    food: "Traditional Food",
    nature: "Nature",
    heritage: "Heritage",
    quiz: "Test Your Knowledge",
    tagline: "A Little Adventure, A Big Discovery!",
    heroTitle: "Welcome to the North Sinai Adventure!",
    heroDesc:
      "Get ready for an exciting journey! Discover beautiful places, traditional food, amazing wildlife, and fascinating cultural heritage.",
    startBtn: "Start Exploring",
    mapBtn: "View Adventure Map",
    explorerAlt:
      "A cheerful cartoon explorer with a hat and backpack holding up a compass",
    journal: "📒 Explorer's Journal",
    rankLabel: "Your title:",
    statPlaces: "Places discovered",
    statChallenges: "Challenges done",
    statBadges: "Badges",
    reset: "Start over",
    resetConfirm: "Clear your progress and start a brand-new adventure?",
    ranks: [
      "New Explorer",
      "Busy Explorer",
      "Skilled Explorer",
      "North Sinai Expert",
    ],
    mapTitle: "🗺️ The Adventure Map",
    mapSub:
      "Tap the markers to explore each place. Every place you discover gets a green ✔!",
    mapAria: "Illustrated map of North Sinai with place markers",
    mapSea: "Mediterranean Sea",
    mapDesert: "North Sinai Desert",
    mapWest: "← West: towards the Suez Canal",
    mapEast: "East: towards Rafah →",
    mapNote:
      "🎨 This is an illustrated exploration map, not an exact map. The west-to-east order of places is roughly right.",
    discoverTitle: "🧭 Meet North Sinai",
    discoverSub:
      "Quick facts about this amazing part of Egypt. Press Listen if you'd rather hear than read!",
    placesTitle: "📍 Explore Places",
    placesSub:
      "Six stops on our journey. Open each card and collect discovery badges!",
    foodTitle: "A Taste of Our Traditions!",
    foodSub:
      "Press “I tried it!” on every dish to finish the tasting challenge.",
    localTag: "🌴 Linked to North Sinai",
    wideTag: "🐪 From wider Bedouin & Arab cooking",
    natureTitle: "Explore the World of Nature!",
    natureSub: "Lagoons, migrating birds and tough desert plants.",
    heritageTitle: "Stories of Our Heritage",
    heritageSub:
      "Press “I learned it” on each card to finish the heritage challenge.",
    quizTitle: "🏆 Test Your Knowledge",
    quizSub: "7 fun questions. Don't worry — mistakes help us learn!",
    listen: "🔊 Listen",
    pause: "⏸ Pause",
    resume: "▶ Resume",
    stop: "⏹ Stop",
    learnMore: "📖 Learn More",
    markDiscovered: "✔ Mark as Discovered",
    discovered: "✔ Discovered",
    open: "🔎 Open place",
    tasted: "😋 I tried it!",
    tastedDone: "✔ Tasted",
    learned: "📜 I learned it",
    learnedDone: "✔ Learned",
    funFact: "💡 Did you know?",
    facts: "Fun facts",
    ingredients: "🥣 Ingredients & how it's made",
    close: "Close",
    nowPlaying: "Narrator is reading:",
    noSpeech:
      "Sorry, your browser can't read aloud. You can read the card instead 📖",
    noArabicVoice:
      "No Arabic voice found on this device; we'll use the best voice available.",
    newBadge: "🎉 New badge:",
    discoveredToast: "Awesome! You discovered a new place 🗺️",
    challengeToast: "🏅 Challenge complete!",
    qOf: "Question {n} of {t}",
    next: "Next question →",
    finish: "See my score",
    correctMsg: "✅ Correct! Great job",
    wrongMsg: "❌ Not quite. The right answer is:",
    listenQ: "🔊 Listen to question",
    listenExp: "🔊 Listen to explanation",
    score: "Your score: {s} out of {t}",
    restart: "🔄 Play again",
    reward3: "Amazing! You're a true North Sinai explorer 🌟",
    reward2: "Great work! You know a lot about our journey 👏",
    reward1: "Nice start! Explore the map and try again 💪",
    footer:
      "Explore North Sinai — a learning site for kids. Your progress is saved only on this device, no sign-up needed. —— Hassan Shady 2026",
    sources:
      "Facts are based on trusted public sources such as Egypt's Ministry of Environment (protected areas), the Ramsar Convention and Egypt's antiquities authorities. Voices depend on your browser and device.",
    challenges: {
      quiz: "Finish the quiz",
      food: "Taste every dish",
      heritage: "Learn every heritage story",
    },
  },
};

/* ---- Content (bilingual) ---- */
const discoverCards = [
  {
    id: "d1",
    icon: "🇪🇬",
    bg: "bg-yellow",
    title: { ar: "أين نحن؟", en: "Where are we?" },
    text: {
      ar: "شمال سيناء محافظة في شمال شرق مصر، في الجزء الشمالي من شبه جزيرة سيناء.",
      en: "North Sinai is a governorate in north-east Egypt, covering the northern part of the Sinai Peninsula.",
    },
  },
  {
    id: "d2",
    icon: "🏙️",
    bg: "bg-orange",
    title: { ar: "العاصمة: العريش", en: "Capital: El Arish" },
    text: {
      ar: "العريش هي عاصمة المحافظة وأكبر مدنها، وتقع على ساحل البحر المتوسط.",
      en: "El Arish is the capital and biggest city, sitting right on the Mediterranean coast.",
    },
  },
  {
    id: "d3",
    icon: "🌊",
    bg: "bg-sea",
    title: { ar: "ساحل البحر المتوسط", en: "The Mediterranean coast" },
    text: {
      ar: "تطل المحافظة على البحر المتوسط بشواطئ رملية ناعمة، وفيها بحيرة البردويل الكبيرة.",
      en: "The governorate faces the Mediterranean with soft sandy beaches, and it's home to the big Lake Bardawil.",
    },
  },
  {
    id: "d4",
    icon: "🏜️",
    bg: "bg-sand",
    title: { ar: "بيئة صحراوية", en: "A desert land" },
    text: {
      ar: "معظم أرض شمال سيناء صحراء فيها كثبان رملية، والمطر قليل ويسقط غالباً في الشتاء.",
      en: "Most of North Sinai is desert with sand dunes. Rain is rare and mostly falls in winter.",
    },
  },
  {
    id: "d5",
    icon: "⛺",
    bg: "bg-palm",
    title: { ar: "تراث عريق", en: "Rich heritage" },
    text: {
      ar: "يعيش فيها أهل المدن والقبائل البدوية، ولهم تراث جميل من التطريز والكرم والشعر.",
      en: "Town families and Bedouin tribes live here, with a lovely heritage of embroidery, hospitality and poetry.",
    },
  },
];

const places = [
  {
    id: "arish",
    icon: "🏙️",
    bg: "bg-orange",
    x: 880,
    y: 300,
    cat: "city",
    name: { ar: "العريش", en: "El Arish" },
    desc: {
      ar: "عاصمة شمال سيناء، مدينة ساحلية مشهورة بأشجار النخيل وشواطئها الهادئة.",
      en: "The capital of North Sinai — a seaside city famous for its palm trees and calm beaches.",
    },
    facts: {
      ar: [
        "أكبر مدينة في شمال سيناء.",
        "تقع على ساحل البحر المتوسط.",
        "يمر بها وادي العريش، أكبر وادٍ في سيناء، قبل أن يصل إلى البحر.",
      ],
      en: [
        "It's the largest city in North Sinai.",
        "It lies on the Mediterranean coast.",
        "Wadi El Arish, Sinai's largest valley, reaches the sea here.",
      ],
    },
    more: {
      ar: "العريش مركز المحافظة للتعليم والتجارة. حولها مزارع نخيل كثيرة، ويحب الناس فيها التمر والأسماك الطازجة من البحر والبحيرة.",
      en: "El Arish is the governorate's hub for schools and trade. Palm groves surround it, and people love dates and fresh fish from the sea and the lagoon.",
    },
  },
  {
    id: "beach",
    icon: "🏖️",
    bg: "bg-sea",
    x: 860,
    y: 200,
    cat: "nature",
    name: { ar: "شاطئ العريش", en: "El Arish Beach" },
    desc: {
      ar: "رمال بيضاء ناعمة ونخيل على طول الشاطئ ومياه زرقاء صافية.",
      en: "Soft white sand, palm trees along the shore and clear blue water.",
    },
    facts: {
      ar: [
        "يشتهر بالنخيل الذي يصطف على الرمال.",
        "يُعدّ من أجمل شواطئ البحر المتوسط في مصر.",
        "يقع على الطرف الشمالي لمدينة العريش.",
      ],
      en: [
        "It's famous for palm trees lined up on the sand.",
        "It's known as one of Egypt's prettiest Mediterranean beaches.",
        "It runs along the northern edge of El Arish.",
      ],
    },
    more: {
      ar: "على الشاطئ يمكن مشاهدة البحر الواسع وأشجار النخيل. تذكّر دائماً: نحافظ على الشاطئ نظيفاً ونسبح فقط مع الكبار!",
      en: "From the beach you can watch the wide sea and the swaying palms. Remember: keep the beach clean and only swim with a grown-up!",
    },
  },
  {
    id: "bardawil",
    icon: "🐟",
    bg: "bg-sea",
    x: 450,
    y: 228,
    cat: "nature",
    name: { ar: "بحيرة البردويل", en: "Lake Bardawil" },
    desc: {
      ar: "بحيرة مالحة كبيرة يفصلها عن البحر شريط رملي رفيع، ومشهورة بأسماكها.",
      en: "A big salty lagoon separated from the sea by a thin strip of sand, famous for its fish.",
    },
    facts: {
      ar: [
        "من أنظف البحيرات في مصر وأقلها تلوثاً.",
        "مسجلة في اتفاقية رامسار كأرض رطبة ذات أهمية دولية.",
        "تتوقف فيها الطيور المهاجرة لتستريح وتأكل.",
      ],
      en: [
        "It's one of Egypt's cleanest, least polluted lakes.",
        "It's listed under the Ramsar Convention as a wetland of international importance.",
        "Migrating birds stop here to rest and feed.",
      ],
    },
    more: {
      ar: "يصطاد الصيادون في البحيرة أسماكاً مثل الدنيس والبوري. ويتوقف الصيد في فترة كل سنة لتتكاثر الأسماك وتكبر.",
      en: "Fishermen catch fish like sea bream and mullet here. Fishing pauses for part of each year so the fish can breed and grow.",
    },
  },
  {
    id: "zaranik",
    icon: "🦩",
    bg: "bg-palm",
    x: 672,
    y: 232,
    cat: "nature",
    name: { ar: "محمية الزرانيق", en: "Zaranik Protected Area" },
    desc: {
      ar: "محمية طبيعية في شرق بحيرة البردويل، محطة مهمة للطيور المهاجرة.",
      en: "A nature reserve at the eastern end of Lake Bardawil — a key stop for migrating birds.",
    },
    facts: {
      ar: [
        "أُعلنت محمية طبيعية عام 1985.",
        "تمر بها ملايين الطيور المهاجرة في الخريف.",
        "سُجل فيها أكثر من 270 نوعاً من الطيور.",
      ],
      en: [
        "It became a protected area in 1985.",
        "Huge numbers of migrating birds pass through every autumn.",
        "More than 270 bird species have been recorded there.",
      ],
    },
    more: {
      ar: "الزرانيق تقع على طريق هجرة الطيور بين أوروبا وأفريقيا. يأتي محبو الطيور لمشاهدة البلشون واللقلق والنحام (الفلامنجو) بهدوء دون إزعاجها.",
      en: "Zaranik sits on a bird migration route between Europe and Africa. Bird-watchers come to quietly spot herons, storks and flamingos without disturbing them.",
    },
  },
  {
    id: "citadel",
    icon: "🏰",
    bg: "bg-sand",
    x: 740,
    y: 335,
    cat: "history",
    name: { ar: "قلعة العريش", en: "Arish Citadel" },
    desc: {
      ar: "قلعة أثرية قديمة في العريش، بُنيت في العصر العثماني.",
      en: "An old historic fortress in El Arish, built in the Ottoman era.",
    },
    facts: {
      ar: [
        "بُنيت في عهد السلطان العثماني سليمان القانوني في القرن السادس عشر.",
        "كانت تحمي الطريق الساحلي القديم بين مصر والشام.",
        "لم يتبقَّ منها اليوم إلا أجزاء من أسوارها.",
      ],
      en: [
        "It was built under the Ottoman Sultan Suleiman the Magnificent in the 1500s.",
        "It guarded the old coastal road between Egypt and the Levant.",
        "Today only parts of its walls remain.",
      ],
    },
    more: {
      ar: "القلاع كانت مثل حراس كبار للمدن. قلعة العريش تذكرنا بأن مدينتنا كانت على طريق مهم يسافر عليه الناس والقوافل منذ مئات السنين.",
      en: "Citadels were like giant guards for towns. Arish Citadel reminds us that the city sat on an important road used by travellers and caravans for hundreds of years.",
    },
  },
  {
    id: "pelusium",
    icon: "🏛️",
    bg: "bg-yellow",
    x: 200,
    y: 215,
    cat: "history",
    name: { ar: "منطقة الفرما (بيلوزيوم)", en: "Pelusium (El Farama)" },
    desc: {
      ar: "آثار مدينة قديمة جداً كانت بوابة مصر الشرقية، في غرب شمال سيناء.",
      en: "Ruins of a very old city that was Egypt's eastern gateway, in the west of North Sinai.",
    },
    facts: {
      ar: [
        "كانت تقع عند مصب الفرع البيلوزي القديم لنهر النيل.",
        "يسميها المؤرخون «مفتاح مصر» لأنها كانت تحرس الحدود الشرقية.",
        "اكتُشفت فيها بقايا قلعة ومسرح روماني وحمامات.",
      ],
      en: [
        "It stood at the mouth of the old Pelusiac branch of the Nile.",
        "Historians called it a 'key to Egypt' because it guarded the eastern border.",
        "Archaeologists found remains of a fortress, a Roman theatre and baths.",
      ],
    },
    more: {
      ar: "اسمها بالعربية «الفرما» وتُعرف بتل الفرما. كانت مدينة مهمة لآلاف السنين، ويعمل علماء الآثار على دراستها حتى اليوم.",
      en: "Its Arabic name is El Farama, and the site is called Tell el-Farama. It was an important city for thousands of years, and archaeologists still study it today.",
    },
  },
];

const foods = [
  {
    id: "maftoul",
    icon: "🍲",
    bg: "bg-yellow",
    local: true,
    name: { ar: "المفتول", en: "Maftoul" },
    desc: {
      ar: "حبيبات من القمح تُفتل باليد، وتُطهى بالبخار وتُقدم مع مرق الخضار أو الدجاج.",
      en: "Little wheat pearls rolled by hand, steamed and served with vegetable or chicken stew.",
    },
    ing: {
      ar: "برغل ودقيق وماء، تُفرك باليد حتى تصير كرات صغيرة ثم تُطهى على البخار.",
      en: "Bulgur, flour and water are rubbed by hand into tiny balls, then steamed.",
    },
    fact: {
      ar: "المفتول طبق معروف في شمال سيناء وفي بلاد الشام أيضاً، ويُحضَّر غالباً في المناسبات العائلية.",
      en: "Maftoul is known in North Sinai and in the Levant too, and families often make it for gatherings.",
    },
  },
  {
    id: "dates",
    icon: "🌴",
    bg: "bg-orange",
    local: true,
    name: { ar: "التمر وأكلاته", en: "Dates & date treats" },
    desc: {
      ar: "نخيل العريش يعطي تمراً لذيذاً، يؤكل وحده أو يُصنع منه العجوة والحلويات.",
      en: "El Arish palms give tasty dates, eaten on their own or made into date paste and sweets.",
    },
    ing: {
      ar: "التمر يُجفف أو يُهرس ليصبح عجوة، وتُحشى به الكعك والمعمول.",
      en: "Dates are dried or mashed into paste, then used to fill cookies like ka'ak and ma'amoul.",
    },
    fact: {
      ar: "النخيل من أشهر رموز العريش، والتمر يُقدَّم للضيوف كعلامة ترحيب.",
      en: "Palm trees are a famous symbol of El Arish, and dates are offered to guests as a welcome.",
    },
  },
  {
    id: "saj",
    icon: "🫓",
    bg: "bg-sand",
    local: false,
    name: { ar: "خبز الصاج", en: "Saj Bread" },
    desc: {
      ar: "خبز رقيق جداً يُخبز على صاج معدني مقبب فوق النار.",
      en: "Super-thin bread baked on a domed metal griddle over a fire.",
    },
    ing: {
      ar: "دقيق وماء وملح، تُفرد العجينة رقيقة وتُقلب بين اليدين ثم توضع على الصاج الساخن.",
      en: "Flour, water and salt. The dough is stretched thin, tossed between the hands and laid on the hot saj.",
    },
    fact: {
      ar: "البدو يخبزونه في أي مكان لأن الصاج سهل الحمل في الترحال.",
      en: "Bedouins can bake it anywhere because the saj is easy to carry on journeys.",
    },
  },
  {
    id: "mansaf",
    icon: "🍛",
    bg: "bg-palm",
    local: false,
    name: { ar: "المنسف", en: "Mansaf" },
    desc: {
      ar: "أرز ولحم يُطبخ في لبن مجفف، ويُقدم في صينية كبيرة للمشاركة.",
      en: "Rice and meat cooked in a dried-yogurt sauce, served on one big tray to share.",
    },
    ing: {
      ar: "لحم ضأن، جميد (لبن مجفف)، أرز، وخبز رقيق في أسفل الصينية.",
      en: "Lamb, jameed (dried yogurt), rice and thin bread lining the tray.",
    },
    fact: {
      ar: "المنسف هو الطبق الوطني للأردن، ويُعرف عند كثير من القبائل البدوية.",
      en: "Mansaf is Jordan's national dish and is known among many Bedouin tribes.",
    },
  },
  {
    id: "mandi",
    icon: "🍗",
    bg: "bg-orange",
    local: false,
    name: { ar: "المندي", en: "Mandi" },
    desc: {
      ar: "أرز بالبهارات ولحم أو دجاج يُطهى ببطء حتى يصبح طرياً جداً.",
      en: "Spiced rice with meat or chicken cooked slowly until super tender.",
    },
    ing: {
      ar: "أرز، لحم أو دجاج، وبهارات. يُطهى تقليدياً في حفرة في الأرض فيها جمر.",
      en: "Rice, meat or chicken, and spices. Traditionally cooked in a pit in the ground with hot coals.",
    },
    fact: {
      ar: "أصل المندي من اليمن، وانتشر في الجزيرة العربية والمنطقة.",
      en: "Mandi comes from Yemen and spread across Arabia and the region.",
    },
  },
];

const natureCards = [
  {
    id: "n1",
    icon: "🐟",
    bg: "bg-sea",
    title: { ar: "بحيرة البردويل", en: "Lake Bardawil" },
    text: {
      ar: "بحيرة ساحلية مالحة صافية، بيت للأسماك ومحطة للطيور المهاجرة.",
      en: "A clear, salty coastal lagoon — home to fish and a rest stop for migrating birds.",
    },
  },
  {
    id: "n2",
    icon: "🌾",
    bg: "bg-palm",
    title: { ar: "محمية الزرانيق", en: "Zaranik Protected Area" },
    text: {
      ar: "مستنقعات ورمال وجزر صغيرة تحميها الدولة لتعيش فيها الطيور بأمان.",
      en: "Marshes, sand and little islands protected so birds can live safely.",
    },
  },
  {
    id: "n3",
    icon: "🕊️",
    bg: "bg-yellow",
    title: { ar: "الطيور المهاجرة", en: "Migratory birds" },
    text: {
      ar: "في الخريف تطير طيور كثيرة من أوروبا إلى أفريقيا وتمر فوق شمال سيناء، مثل السمان واللقلق والبلشون.",
      en: "Every autumn many birds fly from Europe to Africa over North Sinai — like quails, storks and herons.",
    },
  },
  {
    id: "n4",
    icon: "🦩",
    bg: "bg-orange",
    title: { ar: "النحام (الفلامنجو)", en: "Flamingos" },
    text: {
      ar: "طيور وردية بأرجل طويلة، تقف في المياه الضحلة وتصفّي طعامها بمنقارها المنحني.",
      en: "Pink birds with long legs that stand in shallow water and filter food with their curved beaks.",
    },
  },
  {
    id: "n5",
    icon: "🐚",
    bg: "bg-sea",
    title: { ar: "البيئة الساحلية", en: "Coastal ecosystems" },
    text: {
      ar: "الشاطئ والكثبان والبحيرة تعمل معاً: النباتات تثبت الرمال، والأسماك تغذي الطيور.",
      en: "Beach, dunes and lagoon work together: plants hold the sand, and fish feed the birds.",
    },
  },
  {
    id: "n6",
    icon: "🌵",
    bg: "bg-sand",
    title: { ar: "نباتات الصحراء", en: "Desert plants" },
    text: {
      ar: "نباتات قوية تتحمل الحر وقلة الماء، لها جذور طويلة تبحث عن الماء عميقاً في الرمال، والنخيل أشهرها.",
      en: "Tough plants handle heat and little water, with long roots reaching deep into the sand. Palms are the most famous.",
    },
  },
];

const heritageCards = [
  {
    id: "h1",
    icon: "☕",
    bg: "bg-orange",
    title: { ar: "كرم الضيافة", en: "Hospitality" },
    text: {
      ar: "الضيف عند البدو له مكانة كبيرة؛ يُستقبل بالترحيب ويُقدَّم له القهوة أو الشاي.",
      en: "Among Bedouins, a guest is greatly honoured — welcomed warmly and offered coffee or tea.",
    },
  },
  {
    id: "h2",
    icon: "👗",
    bg: "bg-palm",
    title: { ar: "الملابس التقليدية", en: "Traditional clothing" },
    text: {
      ar: "ثوب المرأة السيناوية مطرز بغرز ملونة، ويلبس الرجال الجلباب والشماغ أو الكوفية على الرأس.",
      en: "Sinai women's dresses are embroidered with colourful stitches, and men wear a long robe with a headscarf.",
    },
  },
  {
    id: "h3",
    icon: "🧵",
    bg: "bg-yellow",
    title: { ar: "التطريز السيناوي", en: "Sinai embroidery" },
    text: {
      ar: "حرفة تتوارثها النساء جيلاً بعد جيل، بغرزة الصليب ونقوش هندسية جميلة.",
      en: "A craft passed down from mothers to daughters, using cross-stitch and beautiful geometric patterns.",
    },
  },
  {
    id: "h4",
    icon: "⛺",
    bg: "bg-sand",
    title: { ar: "بيت الشعر والنسيج", en: "Tents & weaving" },
    text: {
      ar: "كان البدو ينسجون بيوتهم (بيت الشعر) من شعر الماعز، وينسجون السجاد والأكياس الملونة.",
      en: "Bedouins wove their tents (beit al-sha'r) from goat hair, and wove colourful rugs and bags too.",
    },
  },
  {
    id: "h5",
    icon: "🎶",
    bg: "bg-sea",
    title: { ar: "الموسيقى التقليدية", en: "Traditional music" },
    text: {
      ar: "الربابة آلة وترية يعزف عليها البدو مع الشعر والقصص، والشبابة ناي صغير يعزف عليه الرعاة.",
      en: "The rababa is a string instrument Bedouins play with poems and stories; the shabbaba is a small flute played by shepherds.",
    },
  },
  {
    id: "h6",
    icon: "📜",
    bg: "bg-palm",
    title: { ar: "الشعر والحكايات", en: "Poems & stories" },
    text: {
      ar: "يحفظ البدو تاريخهم بالشعر والحكايات التي تُروى حول النار في الليالي.",
      en: "Bedouins keep their history alive through poems and stories told around the fire at night.",
    },
  },
];

const quizQs = [
  {
    q: {
      ar: "ما هي عاصمة محافظة شمال سيناء؟",
      en: "What is the capital of North Sinai?",
    },
    o: {
      ar: ["العريش", "رفح", "بئر العبد"],
      en: ["El Arish", "Rafah", "Bir al-Abd"],
    },
    a: 0,
    e: {
      ar: "العريش هي العاصمة وأكبر مدينة في المحافظة.",
      en: "El Arish is the capital and the largest city.",
    },
  },
  {
    q: {
      ar: "على أي بحر تطل شمال سيناء؟",
      en: "Which sea does North Sinai face?",
    },
    o: {
      ar: ["البحر الأحمر", "البحر المتوسط", "بحر العرب"],
      en: ["The Red Sea", "The Mediterranean Sea", "The Arabian Sea"],
    },
    a: 1,
    e: {
      ar: "ساحل شمال سيناء كله على البحر المتوسط.",
      en: "North Sinai's whole coast is on the Mediterranean.",
    },
  },
  {
    q: {
      ar: "ما الذي يفصل بحيرة البردويل عن البحر؟",
      en: "What separates Lake Bardawil from the sea?",
    },
    o: {
      ar: ["جبل عالٍ", "سور من الحجارة", "شريط رملي رفيع"],
      en: ["A tall mountain", "A stone wall", "A thin strip of sand"],
    },
    a: 2,
    e: {
      ar: "شريط رملي رفيع يفصل البحيرة عن البحر المتوسط.",
      en: "A thin sandbar separates the lagoon from the Mediterranean.",
    },
  },
  {
    q: {
      ar: "لماذا محمية الزرانيق مهمة؟",
      en: "Why is Zaranik Protected Area important?",
    },
    o: {
      ar: [
        "لأنها محطة للطيور المهاجرة",
        "لأن فيها أهرامات",
        "لأنها غابة استوائية",
      ],
      en: [
        "It's a stop for migrating birds",
        "It has pyramids",
        "It's a rainforest",
      ],
    },
    a: 0,
    e: {
      ar: "تمر بها ملايين الطيور المهاجرة كل خريف.",
      en: "Huge numbers of migrating birds pass through it every autumn.",
    },
  },
  {
    q: {
      ar: "في عهد أي سلطان بُنيت قلعة العريش؟",
      en: "Which sultan's reign saw Arish Citadel built?",
    },
    o: {
      ar: ["صلاح الدين", "سليمان القانوني", "محمد علي"],
      en: ["Saladin", "Suleiman the Magnificent", "Muhammad Ali"],
    },
    a: 1,
    e: {
      ar: "بُنيت في عهد السلطان العثماني سليمان القانوني في القرن السادس عشر.",
      en: "It was built under Ottoman Sultan Suleiman the Magnificent in the 1500s.",
    },
  },
  {
    q: { ar: "المفتول مصنوع من...", en: "Maftoul is made from..." },
    o: {
      ar: ["الأرز", "حبيبات القمح المفتولة باليد", "البطاطس"],
      en: ["Rice", "Hand-rolled wheat pearls", "Potatoes"],
    },
    a: 1,
    e: {
      ar: "المفتول حبيبات قمح تُفتل باليد ثم تُطهى على البخار.",
      en: "Maftoul is wheat rolled by hand into pearls, then steamed.",
    },
  },
  {
    q: {
      ar: "ما اسم الآلة الوترية التي يعزف عليها البدو مع الشعر؟",
      en: "What's the string instrument Bedouins play with poems?",
    },
    o: {
      ar: ["الربابة", "البيانو", "الطبلة"],
      en: ["The rababa", "The piano", "The drum"],
    },
    a: 0,
    e: {
      ar: "الربابة آلة وترية بسيطة ترافق الشعر والحكايات البدوية.",
      en: "The rababa is a simple string instrument that goes with Bedouin poems and stories.",
    },
  },
];

const badgeDefs = [
  {
    id: "first",
    icon: "⭐",
    name: { ar: "أول اكتشاف", en: "First Discovery" },
    test: (s) => s.places.length >= 1,
  },
  {
    id: "nature",
    icon: "🦩",
    name: { ar: "مستكشف الطبيعة", en: "Nature Explorer" },
    test: (s) =>
      ["bardawil", "zaranik", "beach"].every((p) => s.places.includes(p)),
  },
  {
    id: "food",
    icon: "🍲",
    name: { ar: "مستكشف الأكلات", en: "Food Explorer" },
    test: (s) => s.challenges.includes("food"),
  },
  {
    id: "history",
    icon: "🏰",
    name: { ar: "مستكشف التاريخ", en: "History Explorer" },
    test: (s) => ["citadel", "pelusium"].every((p) => s.places.includes(p)),
  },
  {
    id: "expert",
    icon: "🏆",
    name: { ar: "خبير شمال سيناء", en: "North Sinai Expert" },
    test: (s) => s.places.length === places.length && s.challenges.length === 3,
  },
];

// /* ---- State ---- */
// const STORE="ens-progress-v1";
// let lang = localStorage.getItem("ens-lang") || "ar";
// let state = (()=>{try{return Object.assign({places:[],tasted:[],learned:[],challenges:[],badges:[]},JSON.parse(localStorage.getItem(STORE)||"{}"))}catch{return {places:[],tasted:[],learned:[],challenges:[],badges:[]}}})();
// const save=()=>localStorage.setItem(STORE,JSON.stringify(state));
// const t=k=>translations[lang][k];
// const L=o=>o[lang];
// const $=s=>document.querySelector(s);
// const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// /* ---- Speech ---- */
// const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
// let voices=[], speakingEl=null, paused=false, warnedVoice=false;
// function loadVoices(){ if(synth) voices=synth.getVoices(); }
// if(synth){ loadVoices(); synth.onvoiceschanged=loadVoices; }
// function pickVoice(){
//   const pref = lang==="ar" ? ["ar-EG","ar-SA","ar"] : ["en-US","en-GB","en"];
//   for(const p of pref){ const v=voices.find(v=>v.lang.replace("_","-").toLowerCase().startsWith(p.toLowerCase())); if(v) return v; }
//   return null;
// }
// function speak(text, el, label){
//   if(!synth){ toast(t("noSpeech")); return; }
//   stopSpeech();
//   const u = new SpeechSynthesisUtterance(text);
//   u.lang = lang==="ar" ? "ar" : "en-US";
//   const v = pickVoice();
//   if(v) u.voice=v; else if(lang==="ar" && !warnedVoice){ warnedVoice=true; toast(t("noArabicVoice")); }
//   u.rate = 0.85; u.pitch = 1.05;
//   speakingEl = el; el && el.classList.add("speaking");
//   u.onend = u.onerror = ()=>{ if(speakingEl===el) stopSpeech(); };
//   paused=false; $("#narratorText").textContent = t("nowPlaying")+" "+(label||"");
//   $("#nPause").textContent=t("pause"); $("#nStop").textContent=t("stop");
//   $("#narrator").hidden=false;
//   synth.speak(u);
// }
// function stopSpeech(){
//   if(synth) synth.cancel();
//   if(speakingEl) speakingEl.classList.remove("speaking");
//   speakingEl=null; paused=false; $("#narrator").hidden=true;
// }
// $("#nPause").addEventListener("click",()=>{
//   if(!synth) return;
//   if(paused){ synth.resume(); paused=false; $("#nPause").textContent=t("pause"); }
//   else { synth.pause(); paused=true; $("#nPause").textContent=t("resume"); }
// });
// $("#nStop").addEventListener("click",stopSpeech);

// /* ---- Toast ---- */
// let toastTimer;
// function toast(msg){ const el=$("#toast"); el.textContent=msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2800); }

// /* ---- Rendering ---- */
// function listenBtn(key){ return `<button class="btn btn-small btn-sea" data-speak="${key}">${t("listen")}</button>`; }

// function infoCard(c,key,extra=""){
//   return `<article class="card" id="card-${c.id}">
//     <div class="card-art ${c.bg}" role="img" aria-label="${esc(L(c.title))}">${c.icon}</div>
//     <div class="card-body"><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p>
//     <div class="actions">${listenBtn(key+":"+c.id)}${extra}</div></div></article>`;
// }

// function render(){
//   $("#discoverGrid").innerHTML = discoverCards.map(c=>infoCard(c,"discover")).join("");
//   $("#natureGrid").innerHTML = natureCards.map(c=>infoCard(c,"nature")).join("");
//   $("#heritageGrid").innerHTML = heritageCards.map(c=>{
//     const done=state.learned.includes(c.id);
//     return infoCard(c,"heritage",`<button class="btn btn-small ${done?"btn-palm":""}" data-learn="${c.id}" ${done?"disabled":""}>${done?t("learnedDone"):t("learned")}</button>`);
//   }).join("");
//   $("#placesGrid").innerHTML = places.map(p=>{
//     const d=state.places.includes(p.id);
//     return `<article class="card" id="card-${p.id}">
//       ${d?`<span class="stamp">${t("discovered")}</span>`:""}
//       <div class="card-art ${p.bg}" role="img" aria-label="${esc(L(p.name))}">${p.icon}</div>
//       <div class="card-body"><h3>${esc(L(p.name))}</h3><span class="sub-name">${esc(p.name[lang==="ar"?"en":"ar"])}</span>
//       <p>${esc(L(p.desc))}</p><p class="fact"><b>${t("funFact")}</b> ${esc(L(p.facts)[0])}</p>
//       <div class="actions">${listenBtn("place:"+p.id)}<button class="btn btn-small" data-open="${p.id}">${t("open")}</button></div></div></article>`;
//   }).join("");
//   $("#foodGrid").innerHTML = foods.map(f=>{
//     const d=state.tasted.includes(f.id);
//     return `<article class="card" id="card-${f.id}">
//       <div class="card-art ${f.bg}" role="img" aria-label="${esc(L(f.name))}">${f.icon}</div>
//       <div class="card-body"><span class="chip ${f.local?"chip-local":"chip-wide"}">${f.local?t("localTag"):t("wideTag")}</span>
//       <h3>${esc(L(f.name))}</h3><span class="sub-name">${esc(f.name[lang==="ar"?"en":"ar"])}</span>
//       <p>${esc(L(f.desc))}</p><p><b>${t("ingredients")}:</b> ${esc(L(f.ing))}</p>
//       <p class="fact"><b>${t("funFact")}</b> ${esc(L(f.fact))}</p>
//       <div class="actions">${listenBtn("food:"+f.id)}<button class="btn btn-small ${d?"btn-palm":""}" data-taste="${f.id}" ${d?"disabled":""}>${d?t("tastedDone"):t("tasted")}</button></div></div></article>`;
//   }).join("");
//   renderMarkers(); renderProgress();
// }

// function renderMarkers(){
//   const g=$("#markers");
//   g.innerHTML = places.map(p=>{
//     const d=state.places.includes(p.id);
//     const labelY = p.y>300 ? 40 : (p.y<215?-62:38);
//     return `<g class="marker" tabindex="0" role="button" data-open="${p.id}" transform="translate(${p.x},${p.y})" aria-label="${esc(L(p.name))}${d?" — "+t("discovered"):""}">
//       ${d?"":`<circle class="pulse" r="22" fill="#F5CF68"/>`}
//       <g class="pin"><path d="M0 0 C-22 -26 -22 -54 0 -54 C22 -54 22 -26 0 0Z" fill="${d?"#66865B":"#D9823B"}" class="ring" stroke="#FFF9EF" stroke-width="3"/>
//       <text y="-27" text-anchor="middle" dominant-baseline="middle" font-size="22">${d?"✔":p.icon}</text></g>
//       <text class="mname" y="${labelY}" text-anchor="middle">${esc(L(p.name))}</text></g>`;
//   }).join("");
// }

// function computeRank(){
//   const n=state.places.length+state.challenges.length;
//   return t("ranks")[n>=9?3:n>=5?2:n>=1?1:0];
// }
// function renderProgress(){
//   $("#statPlaces").textContent=`${state.places.length}/${places.length}`;
//   $("#statChallenges").textContent=`${state.challenges.length}/3`;
//   $("#statBadges").textContent=`${state.badges.length}/${badgeDefs.length}`;
//   $("#rank").textContent=computeRank();
//   $("#badges").innerHTML = badgeDefs.map(b=>{const e=state.badges.includes(b.id);
//     return `<li class="badge ${e?"earned":""}" title="${esc(L(b.name))}"><i aria-hidden="true">${e?b.icon:"🔒"}</i>${esc(L(b.name))}<span class="sr">${e?"✔":"🔒"}</span></li>`}).join("");
// }

// function checkProgress(){
//   if(state.tasted.length===foods.length && !state.challenges.includes("food")){ state.challenges.push("food"); toast(t("challengeToast")+" "+t("challenges").food); }
//   if(state.learned.length===heritageCards.length && !state.challenges.includes("heritage")){ state.challenges.push("heritage"); toast(t("challengeToast")+" "+t("challenges").heritage); }
//   badgeDefs.forEach(b=>{ if(!state.badges.includes(b.id) && b.test(state)){ state.badges.push(b.id); setTimeout(()=>toast(t("newBadge")+" "+b.icon+" "+L(b.name)),900); }});
//   save(); render();
// }

// /* ---- Panel ---- */
// let lastFocus=null, openId=null;
// function openPanel(id){
//   const p=places.find(x=>x.id===id); if(!p) return;
//   openId=id; lastFocus=document.activeElement;
//   const d=state.places.includes(id);
//   $("#panelBody").innerHTML=`<div class="panel-art ${p.bg}" role="img" aria-label="${esc(L(p.name))}">${p.icon}</div>
//     <div class="panel-body" id="panelContent"><h2 id="panelTitle">${esc(L(p.name))}</h2><span class="sub-name">${esc(p.name[lang==="ar"?"en":"ar"])}</span>
//     <p>${esc(L(p.desc))}</p><h3>${t("facts")}</h3><ul>${L(p.facts).map(f=>`<li>${esc(f)}</li>`).join("")}</ul>
//     <div class="more" id="moreBox" hidden><p>${esc(L(p.more))}</p></div>
//     <div class="actions">${listenBtn("panel:"+p.id)}
//       <button class="btn btn-small" id="moreBtn" aria-expanded="false" aria-controls="moreBox">${t("learnMore")}</button>
//       <button class="btn btn-small ${d?"btn-palm":"btn-primary"}" id="discBtn" ${d?"disabled":""}>${d?t("discovered"):t("markDiscovered")}</button></div></div>`;
//   $("#overlay").hidden=false; $("#panel").hidden=false; $("#panelClose").focus();
//   $("#moreBtn").onclick=e=>{const b=$("#moreBox"); b.hidden=!b.hidden; e.currentTarget.setAttribute("aria-expanded",String(!b.hidden));};
//   $("#discBtn").onclick=()=>{ if(!state.places.includes(id)){ state.places.push(id); toast(t("discoveredToast")); checkProgress(); openPanel(id);} };
// }
// function closePanel(){ stopSpeech(); $("#overlay").hidden=true; $("#panel").hidden=true; openId=null; lastFocus&&lastFocus.focus&&lastFocus.focus(); }
// $("#panelClose").addEventListener("click",closePanel);
// $("#overlay").addEventListener("click",closePanel);
// document.addEventListener("keydown",e=>{
//   if(e.key==="Escape" && !$("#panel").hidden) closePanel();
//   if(e.key==="Tab" && !$("#panel").hidden){
//     const f=[...$("#panel").querySelectorAll("button:not([disabled])")]; if(!f.length) return;
//     if(e.shiftKey && document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}
//     else if(!e.shiftKey && document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}
//   }
//   if((e.key==="Enter"||e.key===" ") && e.target.classList && e.target.classList.contains("marker")){ e.preventDefault(); openPanel(e.target.dataset.open); }
// });

// /* ---- Speak lookup ---- */
// function speechFor(key){
//   const [kind,id]=key.split(":");
//   const find=(arr)=>arr.find(x=>x.id===id);
//   if(kind==="discover"||kind==="nature"||kind==="heritage"){ const c=find({discover:discoverCards,nature:natureCards,heritage:heritageCards}[kind]); return [L(c.title)+". "+L(c.text), $("#card-"+id), L(c.title)]; }
//   if(kind==="place"){ const p=find(places); return [L(p.name)+". "+L(p.desc)+" "+t("funFact").replace(/^\S+\s/,"")+" "+L(p.facts)[0], $("#card-"+id), L(p.name)]; }
//   if(kind==="panel"){ const p=find(places); const more=$("#moreBox")&&!$("#moreBox").hidden?" "+L(p.more):""; return [L(p.name)+". "+L(p.desc)+" "+L(p.facts).join(" ")+more, $("#panelContent"), L(p.name)]; }
//   if(kind==="food"){ const f=find(foods); return [L(f.name)+". "+L(f.desc)+" "+L(f.ing)+" "+L(f.fact), $("#card-"+id), L(f.name)]; }
//   if(kind==="quizq"){ const q=quizQs[+id]; return [L(q.q)+" "+L(q.o).map((o,i)=>(i+1)+". "+o).join(". "), $("#quizBox"), t("quiz")]; }
//   if(kind==="quize"){ const q=quizQs[+id]; return [L(q.e), $("#quizBox"), t("quiz")]; }
// }

// document.addEventListener("click",e=>{
//   const s=e.target.closest("[data-speak]");
//   if(s){ const r=speechFor(s.dataset.speak); if(r) speak(r[0],r[1],r[2]); return; }
//   const o=e.target.closest("[data-open]"); if(o){ openPanel(o.dataset.open); return; }
//   const ta=e.target.closest("[data-taste]"); if(ta){ if(!state.tasted.includes(ta.dataset.taste)){state.tasted.push(ta.dataset.taste); toast("😋 "+t("tastedDone")); checkProgress();} return; }
//   const le=e.target.closest("[data-learn]"); if(le){ if(!state.learned.includes(le.dataset.learn)){state.learned.push(le.dataset.learn); toast("📜 "+t("learnedDone")); checkProgress();} return; }
// });

// /* ---- Quiz ---- */
// let qi=0, qscore=0, qanswered=false;
// function renderQuiz(){
//   const box=$("#quizBox");
//   if(qi>=quizQs.length){
//     const r=qscore>=6?"reward3":qscore>=4?"reward2":"reward1";
//     box.innerHTML=`<div class="qfinal"><div class="big" aria-hidden="true">${qscore>=6?"🏆":qscore>=4?"🎉":"🌱"}</div>
//       <h3>${t("score").replace("{s}",qscore).replace("{t}",quizQs.length)}</h3><p>${t(r)}</p>
//       <button class="btn btn-primary" id="qRestart">${t("restart")}</button></div>`;
//     $("#qRestart").onclick=()=>{qi=0;qscore=0;qanswered=false;renderQuiz();$("#quizBox").focus?.();};
//     return;
//   }
//   const q=quizQs[qi];
//   box.innerHTML=`<p class="sub-name">${t("qOf").replace("{n}",qi+1).replace("{t}",quizQs.length)}</p>
//     <div class="qprog" role="progressbar" aria-valuemin="0" aria-valuemax="${quizQs.length}" aria-valuenow="${qi}"><span style="width:${qi/quizQs.length*100}%"></span></div>
//     <h3>${esc(L(q.q))}</h3>${listenBtn("quizq:"+qi).replace(t("listen"),t("listenQ"))}
//     <div class="qopts">${L(q.o).map((o,i)=>`<button class="qopt" data-ans="${i}">${esc(o)}</button>`).join("")}</div>
//     <div id="qfeed"></div>`;
//   box.querySelectorAll("[data-ans]").forEach(b=>b.onclick=()=>answer(+b.dataset.ans));
// }
// function answer(i){
//   if(qanswered) return; qanswered=true;
//   const q=quizQs[qi], ok=i===q.a; if(ok) qscore++;
//   document.querySelectorAll(".qopt").forEach((b,j)=>{ b.disabled=true; if(j===q.a) b.classList.add("correct"); else if(j===i) b.classList.add("wrong"); });
//   $("#qfeed").innerHTML=`<div class="qfeed"><p><b>${ok?t("correctMsg"):t("wrongMsg")+" "+esc(L(q.o)[q.a])}</b></p><p>${esc(L(q.e))}</p>
//     <div class="actions">${listenBtn("quize:"+qi).replace(t("listen"),t("listenExp"))}<button class="btn btn-primary btn-small" id="qNext">${qi===quizQs.length-1?t("finish"):t("next")}</button></div></div>`;
//   $("#qNext").onclick=()=>{ stopSpeech(); qi++; qanswered=false;
//     if(qi>=quizQs.length && !state.challenges.includes("quiz")){ state.challenges.push("quiz"); toast(t("challengeToast")+" "+t("challenges").quiz); checkProgress(); }
//     renderQuiz(); };
//   $("#qNext").focus();
// }

// /* ---- Language ---- */
// function applyLang(newLang, first){
//   if(!first) stopSpeech();
//   lang=newLang; localStorage.setItem("ens-lang",lang);
//   document.documentElement.lang=lang; document.documentElement.dir=lang==="ar"?"rtl":"ltr";
//   document.title = lang==="ar"?"رحلة استكشاف شمال سيناء":"Explore North Sinai";
//   document.querySelectorAll("[data-i18n]").forEach(el=>{const v=t(el.dataset.i18n); if(typeof v==="string") el.textContent=v;});
//   document.querySelectorAll("[data-i18n-alt]").forEach(el=>el.alt=t(el.dataset.i18nAlt));
//   document.querySelectorAll("[data-i18n-aria]").forEach(el=>el.setAttribute("aria-label",t(el.dataset.i18nAria)));
//   document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
//   const y=window.scrollY;
//   render(); renderQuiz();
//   if(openId) openPanel(openId);
//   if(!first) window.scrollTo(0,y); // keep current section
// }
// document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{ if(b.dataset.lang!==lang) applyLang(b.dataset.lang); }));

// /* ---- Nav ---- */
// const menuBtn=$("#menuBtn"), links=$("#navLinks");
// menuBtn.addEventListener("click",()=>{const o=links.classList.toggle("open"); menuBtn.setAttribute("aria-expanded",String(o));});
// links.addEventListener("click",e=>{ if(e.target.tagName==="A"){ links.classList.remove("open"); menuBtn.setAttribute("aria-expanded","false"); }});
// if("IntersectionObserver" in window){
//   const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ links.querySelectorAll("a").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+en.target.id)); }}),{rootMargin:"-45% 0px -50% 0px"});
//   document.querySelectorAll("main section[id]").forEach(s=>io.observe(s));
// }
// $("#resetProgress").addEventListener("click",()=>{ if(confirm(t("resetConfirm"))){ state={places:[],tasted:[],learned:[],challenges:[],badges:[]}; save(); qi=0;qscore=0;qanswered=false; render(); renderQuiz(); }});

// applyLang(lang,true);

/* ---- State ---- */

// اسم المكان اللي هنحفظ فيه التقدم
var STORE = "ens-progress-v1";

// نجيب اللغة المحفوظة، ولو مفيش نخليها عربي
var lang = localStorage.getItem("ens-lang");

if (!lang) {
  lang = "ar";
}

// البيانات اللي هنحفظ فيها تقدم المستخدم
var state = {
  places: [],
  tasted: [],
  learned: [],
  challenges: [],
  badges: [],
};

// نحاول نجيب التقدم القديم من المتصفح
try {
  var oldState = JSON.parse(localStorage.getItem(STORE) || "{}");

  if (oldState.places) {
    state.places = oldState.places;
  }

  if (oldState.tasted) {
    state.tasted = oldState.tasted;
  }

  if (oldState.learned) {
    state.learned = oldState.learned;
  }

  if (oldState.challenges) {
    state.challenges = oldState.challenges;
  }

  if (oldState.badges) {
    state.badges = oldState.badges;
  }
} catch (error) {
  // لو حصلت مشكلة، نبدأ بتقدم فارغ
  state = {
    places: [],
    tasted: [],
    learned: [],
    challenges: [],
    badges: [],
  };
}

// حفظ التقدم في المتصفح
function save() {
  localStorage.setItem(STORE, JSON.stringify(state));
}

// نجيب النص المناسب للغة الحالية
function t(key) {
  return translations[lang][key];
}

// نجيب البيانات المناسبة للغة الحالية
function L(object) {
  return object[lang];
}

// اختصار للوصول لأي عنصر في الصفحة
function $(selector) {
  return document.querySelector(selector);
}

// منع الأكواد المكتوبة داخل النصوص من التأثير على HTML
function esc(text) {
  return String(text).replace(/[&<>"]/g, function (character) {
    if (character === "&") {
      return "&amp;";
    }

    if (character === "<") {
      return "&lt;";
    }

    if (character === ">") {
      return "&gt;";
    }

    if (character === '"') {
      return "&quot;";
    }

    return character;
  });
}

// نتأكد هل القيمة موجودة داخل المصفوفة
function contains(array, value) {
  for (var i = 0; i < array.length; i++) {
    if (array[i] === value) {
      return true;
    }
  }

  return false;
}

// نبحث عن عنصر باستخدام الـ id
function findById(array, id) {
  for (var i = 0; i < array.length; i++) {
    if (array[i].id === id) {
      return array[i];
    }
  }

  return null;
}

/* ---- Speech ---- */

// نتأكد هل المتصفح يدعم قراءة النصوص بالصوت
var synth = null;

if ("speechSynthesis" in window) {
  synth = window.speechSynthesis;
}

// متغيرات خاصة بالصوت
var voices = [];
var speakingEl = null;
var paused = false;
var warnedVoice = false;

// تحميل الأصوات المتاحة
function loadVoices() {
  if (synth) {
    voices = synth.getVoices();
  }
}

// تحميل الأصوات أول مرة
if (synth) {
  loadVoices();

  // إعادة تحميل الأصوات لما المتصفح يجهزها
  synth.onvoiceschanged = loadVoices;
}

// اختيار صوت مناسب للغة
function pickVoice() {
  var preferences = [];

  if (lang === "ar") {
    preferences = ["ar-EG", "ar-SA", "ar"];
  } else {
    preferences = ["en-US", "en-GB", "en"];
  }

  // نجرب نلاقي صوت مناسب
  for (var i = 0; i < preferences.length; i++) {
    var preferredLanguage = preferences[i];

    for (var j = 0; j < voices.length; j++) {
      var voice = voices[j];

      var voiceLanguage = voice.lang.replace("_", "-").toLowerCase();

      if (voiceLanguage.indexOf(preferredLanguage.toLowerCase()) === 0) {
        return voice;
      }
    }
  }

  return null;
}

// قراءة النص بصوت مسموع
function speak(text, el, label) {
  // لو المتصفح مش بيدعم الصوت
  if (!synth) {
    toast(t("noSpeech"));
    return;
  }

  // نوقف أي صوت شغال قبل ما نبدأ صوت جديد
  stopSpeech();

  var utterance = new SpeechSynthesisUtterance(text);

  if (lang === "ar") {
    utterance.lang = "ar";
  } else {
    utterance.lang = "en-US";
  }

  // نختار الصوت المناسب
  var voice = pickVoice();

  if (voice) {
    utterance.voice = voice;
  } else if (lang === "ar" && !warnedVoice) {
    warnedVoice = true;
    toast(t("noArabicVoice"));
  }

  // إعدادات سرعة ونبرة الصوت
  utterance.rate = 0.85;
  utterance.pitch = 1.05;

  // نحفظ العنصر اللي بيتقرأ حاليًا
  speakingEl = el;

  if (el) {
    el.classList.add("speaking");
  }

  // لما الصوت يخلص أو يحصل خطأ، نوقفه
  utterance.onend = function () {
    if (speakingEl === el) {
      stopSpeech();
    }
  };

  utterance.onerror = function () {
    if (speakingEl === el) {
      stopSpeech();
    }
  };

  paused = false;

  $("#narratorText").textContent = t("nowPlaying") + " " + (label || "");

  $("#nPause").textContent = t("pause");
  $("#nStop").textContent = t("stop");

  $("#narrator").hidden = false;

  synth.speak(utterance);
}

// إيقاف الصوت
function stopSpeech() {
  if (synth) {
    synth.cancel();
  }

  if (speakingEl) {
    speakingEl.classList.remove("speaking");
  }

  speakingEl = null;
  paused = false;

  $("#narrator").hidden = true;
}

// زر إيقاف مؤقت واستكمال الصوت
$("#nPause").addEventListener("click", function () {
  if (!synth) {
    return;
  }

  // لو الصوت متوقف مؤقتًا، نشغله تاني
  if (paused) {
    synth.resume();
    paused = false;

    $("#nPause").textContent = t("pause");
  } else {
    // لو الصوت شغال، نوقفه مؤقتًا
    synth.pause();
    paused = true;

    $("#nPause").textContent = t("resume");
  }
});

// زر إيقاف الصوت نهائيًا
$("#nStop").addEventListener("click", stopSpeech);

/* ---- Toast ---- */

// متغير لحفظ وقت رسالة التنبيه
var toastTimer;

// إظهار رسالة صغيرة للمستخدم
function toast(message) {
  var element = $("#toast");

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toastTimer);

  // نخفي الرسالة بعد وقت معين
  toastTimer = setTimeout(function () {
    element.classList.remove("show");
  }, 2800);
}

/* ---- Rendering ---- */

// إنشاء زر قراءة النص
function listenBtn(key) {
  return `
        <button class="btn btn-small btn-sea" data-speak="${key}">
            ${t("listen")}
        </button>
    `;
}

// إنشاء كارت معلومات
function infoCard(card, key, extra) {
  if (!extra) {
    extra = "";
  }

  return `
        <article class="card" id="card-${card.id}">

            <div class="card-art ${card.bg}"
                 role="img"
                 aria-label="${esc(L(card.title))}">

                ${card.icon}

            </div>

            <div class="card-body">

                <h3>${esc(L(card.title))}</h3>

                <p>${esc(L(card.text))}</p>

                <div class="actions">

                    ${listenBtn(key + ":" + card.id)}

                    ${extra}

                </div>

            </div>

        </article>
    `;
}

// عرض كل الكروت الموجودة في الموقع
function render() {
  var html = "";
  var card;

  // كروت الاستكشاف
  for (var i = 0; i < discoverCards.length; i++) {
    card = discoverCards[i];

    html += infoCard(card, "discover");
  }

  $("#discoverGrid").innerHTML = html;

  // كروت الطبيعة
  html = "";

  for (var i = 0; i < natureCards.length; i++) {
    card = natureCards[i];

    html += infoCard(card, "nature");
  }

  $("#natureGrid").innerHTML = html;

  // كروت التراث
  html = "";

  for (var i = 0; i < heritageCards.length; i++) {
    card = heritageCards[i];

    var done = contains(state.learned, card.id);

    var extra = "";

    if (done) {
      extra = `
                <button class="btn btn-small btn-palm"
                        data-learn="${card.id}"
                        disabled>

                    ${t("learnedDone")}

                </button>
            `;
    } else {
      extra = `
                <button class="btn btn-small"
                        data-learn="${card.id}">

                    ${t("learned")}

                </button>
            `;
    }

    html += infoCard(card, "heritage", extra);
  }

  $("#heritageGrid").innerHTML = html;

  // كروت الأماكن
  html = "";

  for (var i = 0; i < places.length; i++) {
    var place = places[i];

    var discovered = contains(state.places, place.id);

    var stamp = "";

    if (discovered) {
      stamp = `<span class="stamp">${t("discovered")}</span>`;
    }

    html += `
            <article class="card" id="card-${place.id}">

                ${stamp}

                <div class="card-art ${place.bg}"
                     role="img"
                     aria-label="${esc(L(place.name))}">

                    ${place.icon}

                </div>

                <div class="card-body">

                    <h3>${esc(L(place.name))}</h3>

                    <span class="sub-name">
                        ${esc(place.name[lang === "ar" ? "en" : "ar"])}
                    </span>

                    <p>${esc(L(place.desc))}</p>

                    <p class="fact">
                        <b>${t("funFact")}</b>
                        ${esc(L(place.facts)[0])}
                    </p>

                    <div class="actions">

                        ${listenBtn("place:" + place.id)}

                        <button class="btn btn-small"
                                data-open="${place.id}">

                            ${t("open")}

                        </button>

                    </div>

                </div>

            </article>
        `;
  }

  $("#placesGrid").innerHTML = html;

  // كروت الأكلات
  html = "";

  for (var i = 0; i < foods.length; i++) {
    var food = foods[i];

    var tasted = contains(state.tasted, food.id);

    var foodButton = "";
    var foodClass = "";

    if (tasted) {
      foodButton = t("tastedDone");
      foodClass = "btn-palm";
    } else {
      foodButton = t("tasted");
    }

    var foodTag = "";

    if (food.local) {
      foodTag = t("localTag");
    } else {
      foodTag = t("wideTag");
    }

    var chipClass = "";

    if (food.local) {
      chipClass = "chip-local";
    } else {
      chipClass = "chip-wide";
    }

    var disabled = "";

    if (tasted) {
      disabled = "disabled";
    }

    html += `
            <article class="card" id="card-${food.id}">

                <div class="card-art ${food.bg}"
                     role="img"
                     aria-label="${esc(L(food.name))}">

                    ${food.icon}

                </div>

                <div class="card-body">

                    <span class="chip ${chipClass}">
                        ${foodTag}
                    </span>

                    <h3>${esc(L(food.name))}</h3>

                    <span class="sub-name">
                        ${esc(food.name[lang === "ar" ? "en" : "ar"])}
                    </span>

                    <p>${esc(L(food.desc))}</p>

                    <p>
                        <b>${t("ingredients")}:</b>
                        ${esc(L(food.ing))}
                    </p>

                    <p class="fact">
                        <b>${t("funFact")}</b>
                        ${esc(L(food.fact))}
                    </p>

                    <div class="actions">

                        ${listenBtn("food:" + food.id)}

                        <button class="btn btn-small ${foodClass}"
                                data-taste="${food.id}"
                                ${disabled}>

                            ${foodButton}

                        </button>

                    </div>

                </div>

            </article>
        `;
  }

  $("#foodGrid").innerHTML = html;

  // تحديث علامات الخريطة والتقدم
  renderMarkers();
  renderProgress();
}

// عرض علامات الأماكن على الخريطة
function renderMarkers() {
  var group = $("#markers");

  var html = "";

  for (var i = 0; i < places.length; i++) {
    var place = places[i];

    var discovered = contains(state.places, place.id);

    // تحديد مكان اسم المكان على الخريطة
    var labelY = 38;

    if (place.y > 300) {
      labelY = 40;
    } else if (place.y < 215) {
      labelY = -62;
    }

    var pulse = "";

    if (!discovered) {
      pulse = `<circle class="pulse" r="22" fill="#F5CF68"/>`;
    }

    var pinColor = "#D9823B";
    var pinIcon = place.icon;
    var discoveredText = "";

    if (discovered) {
      pinColor = "#66865B";
      pinIcon = "✔";
      discoveredText = " — " + t("discovered");
    }

    html += `
            <g class="marker"
               tabindex="0"
               role="button"
               data-open="${place.id}"
               transform="translate(${place.x},${place.y})"
               aria-label="${esc(L(place.name))}${discoveredText}">

                ${pulse}

                <g class="pin">

                    <path d="M0 0 C-22 -26 -22 -54 0 -54 C22 -54 22 -26 0 0Z"
                          fill="${pinColor}"
                          class="ring"
                          stroke="#FFF9EF"
                          stroke-width="3"/>

                    <text y="-27"
                          text-anchor="middle"
                          dominant-baseline="middle"
                          font-size="22">

                        ${pinIcon}

                    </text>

                </g>

                <text class="mname"
                      y="${labelY}"
                      text-anchor="middle">

                    ${esc(L(place.name))}

                </text>

            </g>
        `;
  }

  group.innerHTML = html;
}

// حساب رتبة المستخدم
function computeRank() {
  var number = state.places.length + state.challenges.length;

  var ranks = t("ranks");

  if (number >= 9) {
    return ranks[3];
  }

  if (number >= 5) {
    return ranks[2];
  }

  if (number >= 1) {
    return ranks[1];
  }

  return ranks[0];
}

// عرض تقدم المستخدم
function renderProgress() {
  $("#statPlaces").textContent = state.places.length + "/" + places.length;

  $("#statChallenges").textContent = state.challenges.length + "/3";

  $("#statBadges").textContent = state.badges.length + "/" + badgeDefs.length;

  $("#rank").textContent = computeRank();

  // عرض الشارات
  var html = "";

  for (var i = 0; i < badgeDefs.length; i++) {
    var badge = badgeDefs[i];

    var earned = contains(state.badges, badge.id);

    var icon = "🔒";
    var className = "";
    var status = "🔒";

    if (earned) {
      icon = badge.icon;
      className = "earned";
      status = "✔";
    }

    html += `
            <li class="badge ${className}"
                title="${esc(L(badge.name))}">

                <i aria-hidden="true">${icon}</i>

                ${esc(L(badge.name))}

                <span class="sr">${status}</span>

            </li>
        `;
  }

  $("#badges").innerHTML = html;
}

// التأكد من إن المستخدم حقق التحديات والشارات
function checkProgress() {
  // هل المستخدم جرب كل الأكلات؟
  if (
    state.tasted.length === foods.length &&
    !contains(state.challenges, "food")
  ) {
    state.challenges.push("food");

    toast(t("challengeToast") + " " + t("challenges").food);
  }

  // هل المستخدم تعلم كل معلومات التراث؟
  if (
    state.learned.length === heritageCards.length &&
    !contains(state.challenges, "heritage")
  ) {
    state.challenges.push("heritage");

    toast(t("challengeToast") + " " + t("challenges").heritage);
  }

  // فحص الشارات واحدة واحدة
  for (var i = 0; i < badgeDefs.length; i++) {
    var badge = badgeDefs[i];

    if (!contains(state.badges, badge.id) && badge.test(state)) {
      state.badges.push(badge.id);

      setTimeout(
        (function (currentBadge) {
          return function () {
            toast(
              t("newBadge") +
                " " +
                currentBadge.icon +
                " " +
                L(currentBadge.name),
            );
          };
        })(badge),
        900,
      );
    }
  }

  // نحفظ التقدم ونحدث الصفحة
  save();
  render();
}

/* ---- Panel ---- */

// متغيرات النافذة اللي بتعرض تفاصيل المكان
var lastFocus = null;
var openId = null;

// فتح نافذة تفاصيل المكان
function openPanel(id) {
  var place = findById(places, id);

  if (!place) {
    return;
  }

  openId = id;

  // نحفظ العنصر اللي كان المستخدم واقف عليه
  lastFocus = document.activeElement;

  var discovered = contains(state.places, id);

  // تجهيز زر اكتشاف المكان
  var discoverButton = "";
  var discoverClass = "";

  if (discovered) {
    discoverButton = t("discovered");
    discoverClass = "btn-palm";
  } else {
    discoverButton = t("markDiscovered");
    discoverClass = "btn-primary";
  }

  var disabled = "";

  if (discovered) {
    disabled = "disabled";
  }

  // تجهيز معلومات المكان
  var factsHTML = "";

  var facts = L(place.facts);

  for (var i = 0; i < facts.length; i++) {
    factsHTML += `
            <li>${esc(facts[i])}</li>
        `;
  }

  $("#panelBody").innerHTML = `

        <div class="panel-art ${place.bg}"
             role="img"
             aria-label="${esc(L(place.name))}">

            ${place.icon}

        </div>

        <div class="panel-body" id="panelContent">

            <h2 id="panelTitle">
                ${esc(L(place.name))}
            </h2>

            <span class="sub-name">
                ${esc(place.name[lang === "ar" ? "en" : "ar"])}
            </span>

            <p>${esc(L(place.desc))}</p>

            <h3>${t("facts")}</h3>

            <ul>
                ${factsHTML}
            </ul>

            <div class="more" id="moreBox" hidden>

                <p>${esc(L(place.more))}</p>

            </div>

            <div class="actions">

                ${listenBtn("panel:" + place.id)}

                <button class="btn btn-small"
                        id="moreBtn"
                        aria-expanded="false"
                        aria-controls="moreBox">

                    ${t("learnMore")}

                </button>

                <button class="btn btn-small ${discoverClass}"
                        id="discBtn"
                        ${disabled}>

                    ${discoverButton}

                </button>

            </div>

        </div>
    `;

  // إظهار النافذة
  $("#overlay").hidden = false;
  $("#panel").hidden = false;

  $("#panelClose").focus();

  // زر عرض معلومات إضافية
  $("#moreBtn").onclick = function (event) {
    var box = $("#moreBox");

    box.hidden = !box.hidden;

    event.currentTarget.setAttribute("aria-expanded", String(!box.hidden));
  };

  // زر اكتشاف المكان
  $("#discBtn").onclick = function () {
    if (!contains(state.places, id)) {
      state.places.push(id);

      toast(t("discoveredToast"));

      checkProgress();

      openPanel(id);
    }
  };
}

// إغلاق نافذة تفاصيل المكان
function closePanel() {
  stopSpeech();

  $("#overlay").hidden = true;
  $("#panel").hidden = true;

  openId = null;

  // نرجع التركيز للعنصر اللي كان المستخدم واقف عليه
  if (lastFocus && lastFocus.focus) {
    lastFocus.focus();
  }
}

// زر إغلاق النافذة
$("#panelClose").addEventListener("click", closePanel);

// إغلاق النافذة عند الضغط على الخلفية
$("#overlay").addEventListener("click", closePanel);

// التعامل مع أزرار الكيبورد
document.addEventListener("keydown", function (event) {
  // زر Escape يقفل النافذة
  if (event.key === "Escape" && !$("#panel").hidden) {
    closePanel();
  }

  // زر Tab للتنقل داخل النافذة
  if (event.key === "Tab" && !$("#panel").hidden) {
    var buttons = $("#panel").querySelectorAll("button:not([disabled])");

    var focusableElements = Array.prototype.slice.call(buttons);

    if (focusableElements.length === 0) {
      return;
    }

    // أول وآخر زر في النافذة
    var firstButton = focusableElements[0];

    var lastButton = focusableElements[focusableElements.length - 1];

    // لو المستخدم بيرجع للخلف من أول زر
    if (event.shiftKey && document.activeElement === firstButton) {
      event.preventDefault();
      lastButton.focus();
    }

    // لو المستخدم بيتقدم من آخر زر
    else if (!event.shiftKey && document.activeElement === lastButton) {
      event.preventDefault();
      firstButton.focus();
    }
  }

  // فتح المكان باستخدام Enter أو Space
  if (
    (event.key === "Enter" || event.key === " ") &&
    event.target.classList &&
    event.target.classList.contains("marker")
  ) {
    event.preventDefault();

    openPanel(event.target.dataset.open);
  }
});

/* ---- Speak lookup ---- */

// تجهيز النصوص اللي هنقرأها بالصوت
function speechFor(key) {
  var parts = key.split(":");

  var kind = parts[0];
  var id = parts[1];

  var item = null;

  // كروت الاستكشاف والطبيعة والتراث
  if (kind === "discover" || kind === "nature" || kind === "heritage") {
    var array = [];

    if (kind === "discover") {
      array = discoverCards;
    }

    if (kind === "nature") {
      array = natureCards;
    }

    if (kind === "heritage") {
      array = heritageCards;
    }

    item = findById(array, id);

    if (!item) {
      return null;
    }

    return [
      L(item.title) + ". " + L(item.text),
      $("#card-" + id),
      L(item.title),
    ];
  }

  // معلومات الأماكن
  if (kind === "place") {
    item = findById(places, id);

    if (!item) {
      return null;
    }

    return [
      L(item.name) +
        ". " +
        L(item.desc) +
        " " +
        t("funFact").replace(/^\S+\s/, "") +
        " " +
        L(item.facts)[0],

      $("#card-" + id),

      L(item.name),
    ];
  }

  // تفاصيل المكان داخل النافذة
  if (kind === "panel") {
    item = findById(places, id);

    if (!item) {
      return null;
    }

    var moreText = "";

    if ($("#moreBox") && !$("#moreBox").hidden) {
      moreText = " " + L(item.more);
    }

    return [
      L(item.name) +
        ". " +
        L(item.desc) +
        " " +
        L(item.facts).join(" ") +
        moreText,

      $("#panelContent"),

      L(item.name),
    ];
  }

  // معلومات الأكلات
  if (kind === "food") {
    item = findById(foods, id);

    if (!item) {
      return null;
    }

    return [
      L(item.name) +
        ". " +
        L(item.desc) +
        " " +
        L(item.ing) +
        " " +
        L(item.fact),

      $("#card-" + id),

      L(item.name),
    ];
  }

  // قراءة سؤال الاختبار
  if (kind === "quizq") {
    var question = quizQs[Number(id)];

    if (!question) {
      return null;
    }

    var questionText = L(question.q);

    var options = L(question.o);

    for (var i = 0; i < options.length; i++) {
      questionText += " " + (i + 1) + ". " + options[i] + ". ";
    }

    return [questionText, $("#quizBox"), t("quiz")];
  }

  // قراءة شرح إجابة الاختبار
  if (kind === "quize") {
    var question = quizQs[Number(id)];

    if (!question) {
      return null;
    }

    return [L(question.e), $("#quizBox"), t("quiz")];
  }

  return null;
}

// التعامل مع ضغطات المستخدم على الصفحة
document.addEventListener("click", function (event) {
  // زر قراءة النص
  var speakButton = event.target.closest("[data-speak]");

  if (speakButton) {
    var result = speechFor(speakButton.dataset.speak);

    if (result) {
      speak(result[0], result[1], result[2]);
    }

    return;
  }

  // زر فتح تفاصيل المكان
  var openButton = event.target.closest("[data-open]");

  if (openButton) {
    openPanel(openButton.dataset.open);

    return;
  }

  // زر تجربة الأكلة
  var tasteButton = event.target.closest("[data-taste]");

  if (tasteButton) {
    var foodId = tasteButton.dataset.taste;

    if (!contains(state.tasted, foodId)) {
      state.tasted.push(foodId);

      toast("😋 " + t("tastedDone"));

      checkProgress();
    }

    return;
  }

  // زر تعلم معلومة من التراث
  var learnButton = event.target.closest("[data-learn]");

  if (learnButton) {
    var learnId = learnButton.dataset.learn;

    if (!contains(state.learned, learnId)) {
      state.learned.push(learnId);

      toast("📜 " + t("learnedDone"));

      checkProgress();
    }

    return;
  }
});

/* ---- Quiz ---- */

// متغيرات الاختبار
var qi = 0;
var qscore = 0;
var qanswered = false;

// عرض أسئلة الاختبار
function renderQuiz() {
  var box = $("#quizBox");

  // لو خلصنا كل الأسئلة
  if (qi >= quizQs.length) {
    var reward = "";
    var bigIcon = "";

    if (qscore >= 6) {
      reward = "reward3";
      bigIcon = "🏆";
    } else if (qscore >= 4) {
      reward = "reward2";
      bigIcon = "🎉";
    } else {
      reward = "reward1";
      bigIcon = "🌱";
    }

    box.innerHTML = `

            <div class="qfinal">

                <div class="big" aria-hidden="true">
                    ${bigIcon}
                </div>

                <h3>
                    ${t("score")
                      .replace("{s}", qscore)
                      .replace("{t}", quizQs.length)}
                </h3>

                <p>${t(reward)}</p>

                <button class="btn btn-primary" id="qRestart">
                    ${t("restart")}
                </button>

            </div>
        `;

    // إعادة الاختبار من البداية
    $("#qRestart").onclick = function () {
      qi = 0;
      qscore = 0;
      qanswered = false;

      renderQuiz();

      // نقل التركيز لمنطقة الاختبار
      var quizBox = $("#quizBox");

      if (quizBox.focus) {
        quizBox.focus();
      }
    };

    return;
  }

  // نجيب السؤال الحالي
  var question = quizQs[qi];

  var questionNumber = qi + 1;

  var progress = (qi / quizQs.length) * 100;

  // تجهيز الاختيارات
  var optionsHTML = "";

  var options = L(question.o);

  for (var i = 0; i < options.length; i++) {
    optionsHTML += `
            <button class="qopt" data-ans="${i}">
                ${esc(options[i])}
            </button>
        `;
  }

  box.innerHTML = `

        <p class="sub-name">
            ${t("qOf")
              .replace("{n}", questionNumber)
              .replace("{t}", quizQs.length)}
        </p>

        <div class="qprog"
             role="progressbar"
             aria-valuemin="0"
             aria-valuemax="${quizQs.length}"
             aria-valuenow="${qi}">

            <span style="width:${progress}%"></span>

        </div>

        <h3>${esc(L(question.q))}</h3>

        ${listenBtn("quizq:" + qi).replace(t("listen"), t("listenQ"))}

        <div class="qopts">
            ${optionsHTML}
        </div>

        <div id="qfeed"></div>
    `;

  // إضافة حدث الضغط لكل اختيار
  var answerButtons = box.querySelectorAll("[data-ans]");

  for (var i = 0; i < answerButtons.length; i++) {
    answerButtons[i].onclick = function () {
      var answerNumber = Number(this.dataset.ans);

      answer(answerNumber);
    };
  }
}

// تصحيح إجابة المستخدم
function answer(selectedAnswer) {
  // منع المستخدم من الإجابة مرتين
  if (qanswered) {
    return;
  }

  qanswered = true;

  var question = quizQs[qi];

  var correct = selectedAnswer === question.a;

  // لو الإجابة صحيحة نزود النتيجة
  if (correct) {
    qscore++;
  }

  // نحدد الإجابات الصحيحة والخاطئة
  var buttons = document.querySelectorAll(".qopt");

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;

    if (i === question.a) {
      buttons[i].classList.add("correct");
    } else if (i === selectedAnswer) {
      buttons[i].classList.add("wrong");
    }
  }

  // تجهيز رسالة النتيجة
  var message = "";

  if (correct) {
    message = t("correctMsg");
  } else {
    message = t("wrongMsg") + " " + esc(L(question.o)[question.a]);
  }

  // تحديد نص زر الانتقال للسؤال التالي
  var nextText = t("next");

  if (qi === quizQs.length - 1) {
    nextText = t("finish");
  }

  $("#qfeed").innerHTML = `

        <div class="qfeed">

            <p>
                <b>${message}</b>
            </p>

            <p>${esc(L(question.e))}</p>

            <div class="actions">

                ${listenBtn("quize:" + qi).replace(t("listen"), t("listenExp"))}

                <button class="btn btn-primary btn-small" id="qNext">
                    ${nextText}
                </button>

            </div>

        </div>
    `;

  // زر الانتقال للسؤال التالي
  $("#qNext").onclick = function () {
    stopSpeech();

    qi++;

    qanswered = false;

    // لو الاختبار خلص، نضيف تحدي الاختبار
    if (qi >= quizQs.length && !contains(state.challenges, "quiz")) {
      state.challenges.push("quiz");

      toast(t("challengeToast") + " " + t("challenges").quiz);

      checkProgress();
    }

    renderQuiz();
  };

  // نقل التركيز لزر السؤال التالي
  $("#qNext").focus();
}

/* ---- Language ---- */

// تغيير لغة الموقع
function applyLang(newLang, first) {
  // نوقف الصوت عند تغيير اللغة
  if (!first) {
    stopSpeech();
  }

  lang = newLang;

  // حفظ اللغة الجديدة
  localStorage.setItem("ens-lang", lang);

  // تغيير اتجاه الصفحة
  document.documentElement.lang = lang;

  if (lang === "ar") {
    document.documentElement.dir = "rtl";
  } else {
    document.documentElement.dir = "ltr";
  }

  // تغيير عنوان الصفحة
  if (lang === "ar") {
    document.title = "رحلة استكشاف شمال سيناء";
  } else {
    document.title = "Explore North Sinai";
  }

  // تغيير النصوص الموجودة في الصفحة
  var elements = document.querySelectorAll("[data-i18n]");

  for (var i = 0; i < elements.length; i++) {
    var element = elements[i];

    var key = element.dataset.i18n;

    var value = t(key);

    if (typeof value === "string") {
      element.textContent = value;
    }
  }

  // تغيير النصوص البديلة للصور
  var altElements = document.querySelectorAll("[data-i18n-alt]");

  for (var i = 0; i < altElements.length; i++) {
    var element = altElements[i];

    element.alt = t(element.dataset.i18nAlt);
  }

  // تغيير وصف العناصر لقارئات الشاشة
  var ariaElements = document.querySelectorAll("[data-i18n-aria]");

  for (var i = 0; i < ariaElements.length; i++) {
    var element = ariaElements[i];

    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  }

  // تحديد زر اللغة الحالية
  var languageButtons = document.querySelectorAll("[data-lang]");

  for (var i = 0; i < languageButtons.length; i++) {
    var button = languageButtons[i];

    var isSelected = button.dataset.lang === lang;

    button.setAttribute("aria-pressed", String(isSelected));
  }

  // حفظ مكان المستخدم في الصفحة
  var currentScroll = window.scrollY;

  // تحديث الكروت والاختبار باللغة الجديدة
  render();
  renderQuiz();

  // لو نافذة مكان مفتوحة، نعرضها باللغة الجديدة
  if (openId) {
    openPanel(openId);
  }

  // نرجع المستخدم لنفس مكانه في الصفحة
  if (!first) {
    window.scrollTo(0, currentScroll);
  }
}

// أزرار تغيير اللغة
var languageButtons = document.querySelectorAll("[data-lang]");

for (var i = 0; i < languageButtons.length; i++) {
  languageButtons[i].addEventListener("click", function () {
    if (this.dataset.lang !== lang) {
      applyLang(this.dataset.lang);
    }
  });
}

/* ---- Nav ---- */

// زر فتح وإغلاق القائمة
var menuBtn = $("#menuBtn");

// روابط القائمة
var links = $("#navLinks");

// فتح وإغلاق القائمة عند الضغط على الزر
menuBtn.addEventListener("click", function () {
  var isOpen = links.classList.toggle("open");

  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// إغلاق القائمة عند الضغط على أي رابط
links.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    links.classList.remove("open");

    menuBtn.setAttribute("aria-expanded", "false");
  }
});

// متابعة الجزء الظاهر من الصفحة أثناء التمرير
if ("IntersectionObserver" in window) {
  var observer = new IntersectionObserver(
    function (entries) {
      for (var i = 0; i < entries.length; i++) {
        var entry = entries[i];

        if (entry.isIntersecting) {
          var navigationLinks = links.querySelectorAll("a");

          for (var j = 0; j < navigationLinks.length; j++) {
            var link = navigationLinks[j];

            var linkAddress = link.getAttribute("href");

            var sectionAddress = "#" + entry.target.id;

            if (linkAddress === sectionAddress) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }
          }
        }
      }
    },
    {
      rootMargin: "-45% 0px -50% 0px",
    },
  );

  // نراقب كل الأقسام الموجودة داخل main
  var sections = document.querySelectorAll("main section[id]");

  for (var i = 0; i < sections.length; i++) {
    observer.observe(sections[i]);
  }
}

// زر إعادة التقدم من البداية
$("#resetProgress").addEventListener("click", function () {
  // نتأكد من المستخدم قبل مسح التقدم
  if (confirm(t("resetConfirm"))) {
    state = {
      places: [],
      tasted: [],
      learned: [],
      challenges: [],
      badges: [],
    };

    save();

    // إعادة الاختبار من البداية
    qi = 0;
    qscore = 0;
    qanswered = false;

    render();
    renderQuiz();
  }
});

// تشغيل الموقع باللغة المحفوظة
applyLang(lang, true);
