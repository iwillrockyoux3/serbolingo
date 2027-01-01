const state = {
    user: null, xp: 0, dailyXP: 0, dailyGoal: 50, streak: 0, maxStreak: 0, hearts: 5, hp: 100,
    unlockedHpSkins: ['rpg_emerald'], equippedHpSkin: 'rpg_emerald',
    lastHitDamage: 0, comboStreak: 0, comboStars: 3, comboDangerActive: false, combo40Count: 0,
    comboHealedWordsToday: null, promo: null, totalLessons: 0,
    correctAnswers: 0, totalAnswers: 0, chartPeriod: 'week', currentLevelKey: null, currentLessonIndex: 0,
    goalCelebrated: false,
    history: {}, // Format: "YYYY-MM-DD": { xp: 0, lessons: 0 }
    skills: { 'Slušanje': 50, 'Govor': 50, 'Čitanje': 50, 'Pisanje': 50, 'Gramatika': 50, 'Vokabular': 50 },
    settings: { darkMode: true, volume: { sfx: 1.0, tts: 1.0 }, textScale: 100, appLanguage: 'sr_lat', learningDirection: 'sr_to_en', hapticsEnabled: true, hardcoreImmersion: false },
    achievements: {},
    lastActiveDate: null,
    mistakeLog: {}, // New for Phase 4: Track missed words for SRS
    quests: [], // New for Phase 4: Daily quests array
    inventory: { xpBoosts: 0 }, // Arcade rewards
    gems: 50, // Priority 32: In-app currency
    unlockedAvatars: [],
    unlockedTitles: [],
    equippedTitle: null,
    earlyBirdClaimAvailable: false,
    earlyBirdEarnedDate: null,
    cantSpeak: false,
    cantListen: false,
    lessonMode: 'standard',
    basicsProgress: {
        words: { page: 0, completed: 0 },
        phrases: { page: 0, completed: 0 },
        sentences: { page: 0, completed: 0 }
    },
    basicsMastery: {
        words: {},
        phrases: {},
        sentences: {}
    },
    basicsWorkout: null,
    classroom: {
        activeMode: false,
        completedDays: {},
        reportCards: {},
        diplomas: {},
        homeworkPacks: {},
        homeworkDone: {},
        officeHoursNeeded: {},
        officeHoursDone: {},
        fridayScores: {},
        recessBestScores: {},
        classPoints: 0,
        boardBlind: false,
        boardScript: 'auto',
        audioSpeed: 1.0,
        totalClassroomXP: 0
    }
};
let apiKey = "";

// [SHIELD_DAEMON: VALIDATED] — UI Localization Strings (en, sr_lat, sr_cyr)
const UI_STRINGS = {
    // Auth Screen
    auth_title_login: { en: 'Log In', sr_lat: 'Prijavite se', sr_cyr: 'Пријавите се' },
    auth_title_register: { en: 'Create Account', sr_lat: 'Napravite nalog', sr_cyr: 'Направите налог' },
    auth_username: { en: 'Username', sr_lat: 'Korisničko ime', sr_cyr: 'Корисничко име' },
    auth_password: { en: 'Password', sr_lat: 'Lozinka', sr_cyr: 'Лозинка' },
    auth_remember: { en: 'Stay logged in', sr_lat: 'Ostanite prijavljeni', sr_cyr: 'Останите пријављени' },
    auth_login_btn: { en: 'Log In', sr_lat: 'Prijavi se', sr_cyr: 'Пријави се' },
    auth_register_btn: { en: 'Create Account', sr_lat: 'Napravi nalog', sr_cyr: 'Направи налог' },
    auth_toggle_to_register: { en: "Don't have an account? Create one", sr_lat: 'Nemate nalog? Napravite ga', sr_cyr: 'Немате налог? Направите га' },
    auth_toggle_to_login: { en: 'Already have an account? Log in', sr_lat: 'Već imate nalog? Prijavite se', sr_cyr: 'Већ имате налог? Пријавите се' },
    auth_or: { en: 'or', sr_lat: 'ili', sr_cyr: 'или' },
    auth_guest: { en: 'Try for free (Guest)', sr_lat: 'Probaj besplatno (Gost)', sr_cyr: 'Пробај бесплатно (Гост)' },

    // Header & Nav
    nav_learn: { en: 'Learn', sr_lat: 'Uči', sr_cyr: 'Учи' },
    nav_arcade: { en: 'Arcade', sr_lat: 'Igraonica', sr_cyr: 'Играоница' },
    nav_roleplay: { en: 'Chat', sr_lat: 'Razgovor', sr_cyr: 'Разговор' },
    nav_stats: { en: 'Stats', sr_lat: 'Statistika', sr_cyr: '\u0421\u0442\u0430\u0442\u0438\u0441\u0442\u0438\u043a\u0430' },
    nav_profile: { en: 'Profile', sr_lat: 'Profil', sr_cyr: '\u041f\u0440\u043e\u0444\u0438\u043b' },
    nav_mistakes: { en: 'Mistakes', sr_lat: 'Gre\u0161ke', sr_cyr: '\u0413\u0440\u0435\u0448\u043a\u0435' },
    nav_explore: { en: 'Explore', sr_lat: 'Istraži', sr_cyr: 'Истражи' },
    
    // Explore View
    explore_title: { en: 'Explore', sr_lat: 'Istraži', sr_cyr: 'Истражи' },
    explore_desc: { en: 'Media & Culture Hub', sr_lat: 'Mediji & Kultura', sr_cyr: 'Медији & Култура' },
    explore_search_placeholder: { en: 'Search (e.g. \'Ordering food\')', sr_lat: 'Pretraži (npr. \'Naručivanje hrane\')', sr_cyr: 'Претражи (нпр. \'Наручивање хране\')' },
    explore_tab_video: { en: '📺 Video', sr_lat: '📺 Video', sr_cyr: '📺 Видео' },
    explore_tab_pictures: { en: '🖼️ Pictures', sr_lat: '🖼️ Slike', sr_cyr: '🖼️ Слике' },
    explore_tab_articles: { en: '📄 Text', sr_lat: '📄 Tekst', sr_cyr: '📄 Текст' },
    explore_tab_extra: { en: '🍿 Extra', sr_lat: '🍿 Extra', sr_cyr: '🍿 Екстра' },
    explore_btn_yt: { en: '🌐 YouTube', sr_lat: '🌐 YouTube', sr_cyr: '🌐 YouTube' },
    explore_btn_ai: { en: '✨ AI Generate', sr_lat: '✨ AI Generiši', sr_cyr: '✨ АИ Генериши' },
    explore_suggested: { en: '✨ Suggested for you this week', sr_lat: '✨ Predloženo za tebe ove nedelje', sr_cyr: '✨ Предложено за тебе ове недеље' },
    explore_results_for: { en: 'Results for', sr_lat: 'Rezultati za', sr_cyr: 'Резултати за' },
    explore_no_local_results: { en: 'No local results for', sr_lat: 'Nema lokalnih rezultata za', sr_cyr: 'Нема локалних резултата за' },
    explore_try_youtube_or_ai: { en: 'Try searching YouTube or generating an AI lesson!', sr_lat: 'Probajte sa YouTube pretragom ili AI generisanjem!', sr_cyr: 'Пробајте са YouTube претрагом или АИ генерисањем!' },
    explore_search_youtube_btn: { en: '🌐 Search YouTube', sr_lat: '🌐 Pretraži YouTube', sr_cyr: '🌐 Претражи YouTube' },
    explore_generate_ai_btn: { en: '✨ Generate AI Lesson', sr_lat: '✨ AI Generiši Lekciju', sr_cyr: '✨ АИ Генериши Лекцију' },
    explore_youtube_results_for: { en: '🌐 YouTube results for', sr_lat: '🌐 YouTube rezultati za', sr_cyr: '🌐 YouTube резултати за' },
    explore_ai_generating: { en: 'AI is generating a lesson...', sr_lat: 'AI generiše lekciju...', sr_cyr: 'АИ генерише лекцију...' },
    explore_ai_creating_about: { en: 'Creating a lesson about', sr_lat: 'Kreiranje lekcije o', sr_cyr: 'Креирање лекције о' },
    explore_back_to_list: { en: '← Back to list', sr_lat: '← Nazad na listu', sr_cyr: '← Назад на листу' },
    explore_ai_generated_lesson: { en: '✨ AI GENERATED LESSON', sr_lat: '✨ AI GENERISANA LEKCIJA', sr_cyr: '✨ АИ ГЕНЕРИСАНА ЛЕКЦИЈА' },
    explore_youtube_quota: { en: 'YouTube API quota exceeded', sr_lat: 'YouTube API kvota istekla', sr_cyr: 'YouTube API квота истекла' },
    explore_youtube_quota_desc: { en: 'Daily limit reached. Try again tomorrow or use AI generation.', sr_lat: 'Dnevni limit pretrage je dostignut. Pokušajte ponovo sutra ili koristite AI generisanje.', sr_cyr: 'Дневни лимит претраге је достигнут. Покушајте поново сутра или користите АИ генерисање.' },
    explore_search_error: { en: 'Search Error', sr_lat: 'Greška prilikom pretrage', sr_cyr: 'Грешка приликом претраге' },
    explore_check_api_key: { en: 'Check API key', sr_lat: 'Proverite API ključ', sr_cyr: 'Проверите API кључ' },
    explore_not_educational: { en: 'Content is not educational', sr_lat: 'Sadržaj nije edukativnog karaktera', sr_cyr: 'Садржај није едукативног карактера' },
    explore_not_educational_desc: { en: 'Search for educational topics only (language, grammar, culture...).', sr_lat: 'Pretražujte samo edukativne teme (jezik, gramatika, kultura...).', sr_cyr: 'Претражујте само едукативне теме (језик, граматика, култура...).' },
    explore_ai_not_educational_desc: { en: 'AI can only generate educational lessons.', sr_lat: 'AI može da generiše samo edukativne lekcije.', sr_cyr: 'АИ може да генерише само едукативне лекције.' },
    explore_no_yt_results_for: { en: 'No YouTube results for', sr_lat: 'Nema YouTube rezultata za', sr_cyr: 'Нема YouTube резултата за' },
    explore_generate_ai_instead: { en: '✨ Generate AI Lesson instead', sr_lat: '✨ AI Generiši Lekciju umesto toga', sr_cyr: '✨ АИ Генериши Лекцију уместо тога' },
    explore_generation_error: { en: 'Generation Error', sr_lat: 'Greška prilikom generisanja', sr_cyr: 'Грешка приликом генерисања' },
    explore_yt_key_title: { en: 'YouTube API Key', sr_lat: 'YouTube API Ključ', sr_cyr: 'YouTube API Кључ' },
    explore_yt_key_desc: { en: 'Enter a free YouTube Data API key to search millions of educational videos directly in the app.', sr_lat: 'Unesite besplatan YouTube Data API ključ da bi pretraživali milione edukativnih videa direktno u aplikaciji.', sr_cyr: 'Унесите бесплатан YouTube Data API кључ да би претраживали милионе едукативних видеа директно у апликацији.' },
    explore_yt_key_link: { en: '👉 Click here to get a free API key', sr_lat: '👉 Kliknite ovde da dobijete besplatan API ključ', sr_cyr: '👉 Кликните овде да добијете бесплатан API кључ' },
    explore_yt_key_save: { en: 'Save', sr_lat: 'Sačuvaj', sr_cyr: 'Сачувај' },
    explore_yt_key_cancel: { en: 'Cancel', sr_lat: 'Otkaži', sr_cyr: 'Откажи' },
    explore_yt_key_saved: { en: 'YouTube API key saved!', sr_lat: 'YouTube API ključ sačuvan!', sr_cyr: 'YouTube API кључ сачуван!' },
    explore_gemini_key_prompt: { en: 'Enter your Gemini API key for AI lesson generation.', sr_lat: 'Unesite Gemini API ključ za AI generisanje lekcija.', sr_cyr: 'Унесите Gemini API кључ за АИ генерисање лекција.' },
    // Mistake Vault View
    mistakes_title: { en: 'My Mistakes', sr_lat: 'Moje Gre\u0161ke', sr_cyr: '\u041c\u043e\u0458\u0435 \u0413\u0440\u0435\u0448\u043a\u0435' },
    mistakes_desc: { en: 'Mistake Vault', sr_lat: 'Trezor Gre\u0161aka', sr_cyr: '\u0422\u0440\u0435\u0437\u043e\u0440 \u0413\u0440\u0435\u0448\u0430\u043a\u0430' },
    mistakes_empty: { en: 'No mistakes!', sr_lat: 'Nema gre\u0161aka!', sr_cyr: '\u041d\u0435\u043c\u0430 \u0433\u0440\u0435\u0448\u0430\u043a\u0430!' },
    mistakes_empty_desc: { en: 'You have no words to review. Great job!', sr_lat: 'Trenutno nemate re\u010di za ponavljanje. Odli\u010dan posao!', sr_cyr: '\u0422\u0440\u0435\u043d\u0443\u0442\u043d\u043e \u043d\u0435\u043c\u0430\u0442\u0435 \u0440\u0435\u0447\u0438 \u0437\u0430 \u043f\u043e\u043d\u0430\u0432\u0459\u0430\u045a\u0435. \u041e\u0434\u043b\u0438\u0447\u0430\u043d \u043f\u043e\u0441\u0430\u043e!' },

    // Home View
    home_curriculum: { en: 'Curriculum', sr_lat: 'Kurikulum', sr_cyr: 'Курикулум' },
    home_curriculum_desc: { en: 'Choose a level or create an AI lesson.', sr_lat: 'Izaberite nivo ili kreirajte AI lekciju.', sr_cyr: 'Изаберите ниво или креирајте АИ лекцију.' },
    home_beginner_label: { en: '1. Beginner Level', sr_lat: '1. Početni nivo', sr_cyr: '1. Почетни ниво' },
    home_beginner_title: { en: 'Start Here!', sr_lat: 'Počni ovde!', sr_cyr: 'Почни овде!' },
    home_beginner_desc: { en: 'Learn greetings, basic nouns and simple present tense.', sr_lat: 'Nauči pozdrave, osnovne imenice i prosto sadašnje vreme.', sr_cyr: 'Научи поздраве, основне именице и просто садашње vreme.' },
    home_intermediate_label: { en: '2. Intermediate Level', sr_lat: '2. Srednji nivo', sr_cyr: '2. Средњи ниво' },
    home_intermediate_title: { en: 'Master Sentences', sr_lat: 'Savlada rečenice', sr_cyr: 'Савлада реченице' },
    home_intermediate_desc: { en: 'Master complex sentences (and, but, or) and past tense.', sr_lat: 'Savladaj složene rečenice (i, ali, ili) i prošlo vreme.', sr_cyr: 'Савладај сложене реченице (и, али, или) и прошло време.' },
    home_advanced_label: { en: '3. Advanced Level', sr_lat: '3. Napredni nivo', sr_cyr: '3. Напредни ниво' },
    home_advanced_title: { en: 'Fluent Speech', sr_lat: 'Tečan razgovor', sr_cyr: 'Течан разговор' },
    home_advanced_desc: { en: 'Complex grammar, business terms and fluent speech.', sr_lat: 'Složena gramatika, poslovni termini i brz tečan govor.', sr_cyr: 'Сложена граматика, пословни термини и брз течан говор.' },

    // Stats View
    stats_title: { en: 'Statistics', sr_lat: 'Statistika', sr_cyr: 'Статистика' },
    stats_activity: { en: 'Activity', sr_lat: 'Aktivnost', sr_cyr: 'Активност' },
    stats_week: { en: 'Week', sr_lat: 'Nedelja', sr_cyr: 'Недеља' },
    stats_month: { en: 'Month', sr_lat: 'Mesec', sr_cyr: 'Месец' },
    stats_select_day: { en: 'Select a day on the chart', sr_lat: 'Izaberi dan na grafikonu', sr_cyr: 'Изабери дан на графикону' },
    stats_lessons: { en: 'Lessons', sr_lat: 'Lekcije', sr_cyr: 'Лекције' },
    stats_time: { en: 'Time', sr_lat: 'Vreme', sr_cyr: 'Време' },
    stats_skills: { en: 'Skills Analysis', sr_lat: 'Analiza Veština', sr_cyr: 'Анализа Вештина' },
    stats_daily_goal: { en: 'Daily Goal', sr_lat: 'Dnevni cilj', sr_cyr: 'Дневни циљ' },
    stats_loading: { en: 'Loading...', sr_lat: 'Učitavam...', sr_cyr: 'Учитавам...' },
    stats_xp_left: { en: 'XP Remaining', sr_lat: 'Preostalo XP', sr_cyr: 'Преостало XP' },
    stats_lesson_left: { en: 'Lessons', sr_lat: 'Lekcija', sr_cyr: 'Лекција' },
    stats_total_xp: { en: 'Total XP', sr_lat: 'Ukupni XP', sr_cyr: 'Укупни XP' },
    stats_current: { en: 'Current', sr_lat: 'Trenutno', sr_cyr: 'Тренутно' },
    stats_best: { en: 'Best', sr_lat: 'Najbolje', sr_cyr: 'Најбоље' },
    stats_streak: { en: 'Day Streak', sr_lat: 'Niz dana', sr_cyr: 'Низ дана' },
    stats_accuracy: { en: 'Accuracy', sr_lat: 'Tačnost', sr_cyr: 'Тачност' },

    // Profile View
    profile_member_since: { en: 'Member since:', sr_lat: 'Član od:', sr_cyr: 'Члан од:' },
    profile_achievements: { en: 'Achievements', sr_lat: 'Dostignuća', sr_cyr: 'Достигнућа' },
    profile_settings: { en: 'Settings', sr_lat: 'Opcije', sr_cyr: 'Опције' },
    profile_dark_mode: { en: 'Dark Mode', sr_lat: 'Tamni režim', sr_cyr: 'Тамни режим' },
    profile_text_size: { en: 'Text Size', sr_lat: 'Veličina teksta', sr_cyr: 'Величина текста' },
    profile_sounds: { en: 'Sounds', sr_lat: 'Zvukovi', sr_cyr: 'Звукови' },
    profile_tts: { en: 'Pronunciation (AI)', sr_lat: 'Izgovor (AI)', sr_cyr: 'Изговор (AI)' },
    profile_logout: { en: 'Log Out', sr_lat: 'Odjavi se', sr_cyr: 'Одјави се' },
    profile_language: { en: 'App Language', sr_lat: 'Jezik aplikacije', sr_cyr: 'Језик апликације' },
    profile_direction: { en: 'Learning Direction', sr_lat: 'Smer učenja', sr_cyr: 'Смер учења' },
    profile_direction_sr_en: { en: 'Serbian → English', sr_lat: 'Srpski → Engleski', sr_cyr: 'Српски → Енглески' },
    profile_direction_en_sr: { en: 'English → Serbian', sr_lat: 'Engleski → Srpski', sr_cyr: 'Енглески → Српски' },

    // Lesson View
    lesson_check: { en: 'Check', sr_lat: 'Proveri', sr_cyr: 'Провери' },
    lesson_continue: { en: 'Continue', sr_lat: 'Nastavi', sr_cyr: 'Настави' },
    lesson_explain: { en: 'EXPLAIN THIS', sr_lat: 'OBJASNI MI OVO', sr_cyr: 'ОБЈАСНИ МИ ОВО' },
    lesson_ai_explain: { en: 'AI EXPLANATION', sr_lat: 'AI OBJAŠNJENJE', sr_cyr: 'АИ ОБЈАШЊЕЊЕ' },
    lesson_back: { en: '⬅ Back', sr_lat: '⬅ Nazad', sr_cyr: '⬅ Назад' },
    lesson_quit: { en: 'Leave lesson?', sr_lat: 'Napustiti lekciju?', sr_cyr: 'Напустити лекцију?' },
    lesson_explain_offline: { en: 'EXPLAIN THIS', sr_lat: 'OBJASNI MI OVO', sr_cyr: 'ОБЈАСНИ МИ ОВО' },
    lesson_explain_ai: { en: 'AI EXPLANATION', sr_lat: 'AI OBJAŠNJENJE', sr_cyr: 'АИ ОБЈАШЊЕЊЕ' },

    // Goal Modal
    goal_title: { en: 'Goal Achieved!', sr_lat: 'Cilj Ostvaren!', sr_cyr: 'Циљ Остварен!' },
    goal_msg: { en: 'Bravo! You reached your goal today. Keep it up! 🚀', sr_lat: 'Bravo! Danas si dostigao svoj cilj. Samo tako nastavi! 🚀', sr_cyr: 'Браво! Данас си достигао свој циљ. Само тако настави! 🚀' },
    goal_continue: { en: 'Continue!', sr_lat: 'Nastavi!', sr_cyr: 'Настави!' },

    // API Key Modal
    api_title: { en: 'API Key Required', sr_lat: 'Potreban API Ključ', sr_cyr: 'Потребан API Кључ' },
    api_desc: { en: 'For AI features (online) to work, a free Google Gemini API key is needed.', sr_lat: 'Da bi AI funkcije (online) radile, potreban je besplatan Google Gemini API ključ.', sr_cyr: 'Да би АИ функције (онлајн) радиле, потребан је бесплатан Google Gemini API кључ.' },
    api_get_key: { en: '👉 Get key here', sr_lat: '👉 Preuzmi ključ ovde', sr_cyr: '👉 Преузми кључ овде' },
    api_placeholder: { en: 'Paste key here (AIz...)', sr_lat: 'Ovde nalepi ključ (AIz...)', sr_cyr: 'Овде налепи кључ (AIz...)' },
    api_later: { en: 'Later', sr_lat: 'Kasnije', sr_cyr: 'Касније' },
    api_save: { en: 'Save', sr_lat: 'Sačuvaj', sr_cyr: 'Сачувај' },

    // Omni-Bar
    omni_placeholder: { en: 'Search (e.g. House, Dog)', sr_lat: 'Traži / Search (npr. Kuća, Dog)', sr_cyr: 'Тражи / Search (нпр. Кућа, Dog)' },
    omni_no_results: { en: 'No results for', sr_lat: 'Nema rezultata za', sr_cyr: 'Нема резултата за' },

    // Toast messages
    toast_guest_level: { en: 'Create an account to unlock all levels!', sr_lat: 'Napravi nalog da bi otključao sve nivoe!', sr_cyr: 'Направи налог да би откључао све нивое!' },
    toast_guest_ai: { en: 'Create an account to use AI lessons!', sr_lat: 'Napravi nalog da bi koristio AI lekcije!', sr_cyr: 'Направи налог да би користио АИ лекције!' },
    toast_guest_finish: { en: 'Great job! Create an account to save your XP and start your streak.', sr_lat: 'Odličan posao! Napravi nalog da bi sačuvao XP i započeo niz dana.', sr_cyr: 'Одличан посао! Направи налог да би сачувао XP и започео низ дана.' },
    // Immersion Mode (Priority 34)
    profile_immersion_title: { en: 'Hardcore Immersion', sr_lat: 'Hardcore Imerzija', sr_cyr: 'Хардкор Имерзија' },
    profile_immersion_desc: { en: 'Removes English from entire UI. 100% Serbian only.', sr_lat: 'Uklanja engleski iz interfejsa. Sve prelazi na čist srpski.', sr_cyr: 'Уклања енглески из интерфејса. Све прелази на чист српски.' },
    profile_immersion_btn: { en: '🎬 Native Speaker Clips', sr_lat: '🎬 Izvorni Govor & Klipovi', sr_cyr: '🎬 Изворни Говор & Клипови' },
};

// Translation helper — returns string for current app language
const t = (key) => {
    let lang = state.settings.appLanguage || 'sr_lat';
    if (state.settings && state.settings.hardcoreImmersion) {
        lang = lang === 'sr_cyr' ? 'sr_cyr' : 'sr_lat';
    }
    const entry = UI_STRINGS[key];
    if (!entry) return key;
    return entry[lang] || entry['sr_lat'] || key;
};

const ACHIEVEMENTS_DATA = [
    { id: 'first_lesson', icon: '🌱', title: 'Prvi Koraci', title_en: 'First Steps', desc: 'Završi prvu lekciju', desc_en: 'Complete your first lesson', condition: (s) => s.totalLessons >= 1 },
    { id: 'streak_3', icon: '🔥', title: 'Zagrevanje', title_en: 'Warming Up', desc: 'Dostigni niz od 3 dana', desc_en: 'Reach a 3 day streak', condition: (s) => s.streak >= 3 },
    { id: 'streak_7', icon: '🏺', title: 'Nedelja Dana', title_en: 'A Whole Week', desc: 'Dostigni niz od 7 dana', desc_en: 'Reach a 7 day streak', condition: (s) => s.streak >= 7 },
    { id: 'perfect_lesson', icon: '🎯', title: 'Savršenstvo', title_en: 'Perfection', desc: 'Završi lekciju bez greške', desc_en: 'Finish a lesson flawlessly', condition: (s) => s.lastLessonPerfect === true },
    { id: 'xp_1000', icon: '⚡', title: 'Energičan', title_en: 'Energetic', desc: 'Sakupi ukupno 1000 XP', desc_en: 'Collect 1000 XP in total', condition: (s) => s.xp >= 1000 },
    { id: 'early_bird', icon: '🌅', title: 'Ranoranilac', title_en: 'Early Bird', desc: 'Vežbaj pre 9 ujutru', desc_en: 'Practice before 9 AM', condition: (s) => new Date().getHours() < 9 && s.dailyXP > 0 }
];

// Legacy CURRICULUM removed — now powered by SkillTreeEngine + QuestionEngine
const CURRICULUM = { BEGINNER: { skill: 'Vokabular', lessons: [] }, PRACTICE: { skill: 'Vežba', lessons: [] } };

// [SHIELD_DAEMON: VALIDATED] — Dynamic lesson data powered by IndexedDB + QuestionEngine
let ACTIVE_LESSON = [];
let _searchDebounceTimer = null;

// Omni-Bar Dictionary fallback for search (will query IndexedDB when available)
const DICTIONARY = [
    { en: 'Dog', sr_lat: 'Pas', sr_cyr: 'Пас', gender: 'm', pos: 'imenica', emoji: '🐕' },
    { en: 'Cat', sr_lat: 'Mačka', sr_cyr: 'Мачка', gender: 'ž', pos: 'imenica', emoji: '🐈' },
    { en: 'House', sr_lat: 'Kuća', sr_cyr: 'Кућа', gender: 'ž', pos: 'imenica', emoji: '🏠' },
    { en: 'Water', sr_lat: 'Voda', sr_cyr: 'Вода', gender: 'ž', pos: 'imenica', emoji: '💧' },
    { en: 'Book', sr_lat: 'Knjiga', sr_cyr: 'Књига', gender: 'ž', pos: 'imenica', emoji: '📖' },
    { en: 'Friend', sr_lat: 'Prijatelj', sr_cyr: 'Пријатељ', gender: 'm', pos: 'imenica', emoji: '🤝' },
    { en: 'Love', sr_lat: 'Ljubav', sr_cyr: 'Љубав', gender: 'ž', pos: 'imenica', emoji: '❤️' },
    { en: 'Sun', sr_lat: 'Sunce', sr_cyr: 'Сунце', gender: 's', pos: 'imenica', emoji: '☀️' },
    { en: 'Moon', sr_lat: 'Mesec', sr_cyr: 'Месец', gender: 'm', pos: 'imenica', emoji: '🌙' },
    { en: 'Food', sr_lat: 'Hrana', sr_cyr: 'Храна', gender: 'ž', pos: 'imenica', emoji: '🍽️' },
    { en: 'School', sr_lat: 'Škola', sr_cyr: 'Школа', gender: 'ž', pos: 'imenica', emoji: '🏫' },
    { en: 'Child', sr_lat: 'Dete', sr_cyr: 'Дете', gender: 's', pos: 'imenica', emoji: '👶' },
    { en: 'Mother', sr_lat: 'Majka', sr_cyr: 'Мајка', gender: 'ž', pos: 'imenica', emoji: '👩' },
    { en: 'Father', sr_lat: 'Otac', sr_cyr: 'Отац', gender: 'm', pos: 'imenica', emoji: '👨' },
    { en: 'Tree', sr_lat: 'Drvo', sr_cyr: 'Дрво', gender: 's', pos: 'imenica', emoji: '🌳' },
    { en: 'Car', sr_lat: 'Auto', sr_cyr: 'Ауто', gender: 's', pos: 'imenica', emoji: '🚗' },
    { en: 'City', sr_lat: 'Grad', sr_cyr: 'Град', gender: 'm', pos: 'imenica', emoji: '🏙️' },
    { en: 'Bird', sr_lat: 'Ptica', sr_cyr: 'Птица', gender: 'ž', pos: 'imenica', emoji: '🐦' },
    { en: 'Thank you', sr_lat: 'Hvala', sr_cyr: 'Хвала', gender: '-', pos: 'fraza', emoji: '🙏' },
    { en: 'Goodbye', sr_lat: 'Doviđenja', sr_cyr: 'Довиђења', gender: '-', pos: 'fraza', emoji: '👋' },
    { en: 'Hello', sr_lat: 'Zdravo', sr_cyr: 'Здраво', gender: '-', pos: 'fraza', emoji: '👋' },
    { en: 'Please', sr_lat: 'Molim', sr_cyr: 'Молим', gender: '-', pos: 'fraza', emoji: '🤲' },
    { en: 'Yes', sr_lat: 'Da', sr_cyr: 'Да', gender: '-', pos: 'rečca', emoji: '✅' },
    { en: 'No', sr_lat: 'Ne', sr_cyr: 'Не', gender: '-', pos: 'rečca', emoji: '❌' },
    { en: 'Good', sr_lat: 'Dobro', sr_cyr: 'Добро', gender: 's', pos: 'pridev', emoji: '👍' },
];

// Phase 4: Quests logic
const QUEST_TYPES = [
    { id: 'perfect_scholar', text: 'Complete 2 Perfect Lessons', target: 2, icon: '🌟' },
    { id: 'speaker', text: 'Get 3 Speaking questions right', target: 3, icon: '🎙️' },
    { id: 'grinder', text: 'Earn 50 XP today', target: 50, icon: '⚡' },
    { id: 'reviewer', text: 'Complete 1 Practice mode lesson', target: 1, icon: '🔄' },
];

const generateDailyQuests = () => {
    return QUEST_TYPES.map(q => ({
        ...q,
        progress: 0,
        completed: false
    }));
};

const TIER_DEFINITIONS = [
    { label: 'Foundation', labelEn: 'Foundation', ids: ['alphabet', 'numbers', 'colors', 'basics', 'phrases', 'verbs', 'pronouns', 'adjectives', 'gender'] },
    { label: 'Daily Life', labelEn: 'Daily Life', ids: ['food', 'cases_intro', 'family', 'household', 'time', 'days', 'months'] },
    { label: 'Survival & Self', labelEn: 'Survival & Self', ids: ['directions', 'prepositions', 'weather', 'body', 'health', 'emotions', 'conjunctions'] },
    { label: 'The World', labelEn: 'The World', ids: ['travel', 'adverbs', 'clothing', 'comparatives', 'animals', 'nature', 'sports', 'past_tense'] },
    { label: 'Modern Life', labelEn: 'Modern Life', ids: ['education', 'technology', 'business', 'advanced_adj', 'punctuation', 'future_tense'] },
    { label: 'Advanced', labelEn: 'Advanced', ids: ['dating', 'slang', 'particles', 'spelling'] }
];

const app = {
    init: async () => {
        // Unlock Web Audio / HTMLAudio on first user gesture (Chrome / iOS compliance)
        const unlockAudio = () => {
            if (app.unlockAudioContext) app.unlockAudioContext();
            document.removeEventListener('pointerdown', unlockAudio);
            document.removeEventListener('keydown', unlockAudio);
        };
        document.addEventListener('pointerdown', unlockAudio, { passive: true });
        document.addEventListener('keydown', unlockAudio, { passive: true });

        // Initialize IndexedDB - wrapped in try-catch so app works even if DB fails
        try {
            if (window.appDb) await window.appDb.init();
        } catch (e) {
            console.warn("IndexedDB init failed (app will use fallback):", e);
        }
        let sAuth = sessionStorage.getItem('serbolingo_auth');
        if (!sAuth) sAuth = localStorage.getItem('serbolingo_auth');

        if (sAuth) {
            state.user = JSON.parse(sAuth);
            // Default join date if missing
            if (!state.user.joinedDate) state.user.joinedDate = new Date().toISOString().split('T')[0];
        }

        const username = state.user ? state.user.name : 'guest';
        let sStats = localStorage.getItem('serbolingo_stats_' + username);
        
        // Migration from global stats to namespaced stats
        if (!sStats && localStorage.getItem('serbolingo_stats')) {
            sStats = localStorage.getItem('serbolingo_stats');
            localStorage.setItem('serbolingo_stats_' + username, sStats);
            localStorage.removeItem('serbolingo_stats');
        }

        // Restore API Key if present
        const savedKey = localStorage.getItem('serbolingo_api_key');
        if (savedKey) {
            apiKey = savedKey;
            console.log("API Key restored from storage.");
        }

        if (sStats) {
            const parsed = JSON.parse(sStats);
            const currentUser = state.user; // preserve auth user
            Object.assign(state, parsed);
            if (currentUser) state.user = currentUser; // restore auth user

            if (!state.basicsProgress) {
                state.basicsProgress = {
                    words: { page: 0, completed: 0 },
                    phrases: { page: 0, completed: 0 },
                    sentences: { page: 0, completed: 0 }
                };
            }
            if (!state.basicsMastery) {
                state.basicsMastery = { words: {}, phrases: {}, sentences: {} };
            } else {
                if (!state.basicsMastery.words) state.basicsMastery.words = {};
                if (!state.basicsMastery.phrases) state.basicsMastery.phrases = {};
                if (!state.basicsMastery.sentences) state.basicsMastery.sentences = {};
            }

            // Migrate legacy state or ensure settings exist
            if (!state.settings) state.settings = { darkMode: true, volume: { sfx: 1.0, tts: 1.0 } };
            if (!state.settings.volume) state.settings.volume = { sfx: 1.0, tts: 1.0 };
            if (state.settings.volume.tts === undefined) state.settings.volume.tts = 1.0;
            if (state.settings.volume.sfx === undefined) state.settings.volume.sfx = 1.0;
            if (!state.settings.appLanguage) state.settings.appLanguage = 'sr_lat';
            if (!state.settings.learningDirection) state.settings.learningDirection = 'sr_to_en';
            if (state.settings.hardcoreImmersion === undefined) state.settings.hardcoreImmersion = false;
            if (!state.achievements) state.achievements = {};
            // Fix missing history
            if (!state.history) state.history = {};
            // Phase 4 Defaults
            if (!state.mistakeLog) state.mistakeLog = {};
            if (!state.badges) state.badges = [];
            if (!state.quests || state.quests.length === 0) state.quests = generateDailyQuests();
            // Phase 6 Arcade Defaults
            if (!state.inventory) state.inventory = { xpBoosts: 0 };
            // Priority 32 Defaults
            if (typeof state.gems !== 'number') state.gems = 50;
            if (!state.unlockedAvatars) state.unlockedAvatars = [];
            if (!state.unlockedTitles) state.unlockedTitles = [];
            if (state.equippedTitle === undefined) state.equippedTitle = null;
            if (!state.classroom) {
                state.classroom = {
                    activeMode: false,
                    completedDays: {},
                    reportCards: {},
                    diplomas: {},
                    homeworkPacks: {},
                    homeworkDone: {},
                    officeHoursNeeded: {},
                    officeHoursDone: {},
                    fridayScores: {},
                    recessBestScores: {},
                    classPoints: 0,
                    boardBlind: false,
                    boardScript: 'auto',
                    audioSpeed: 1.0,
                    totalClassroomXP: 0
                };
            }
            if (!state.classroom.diplomas) state.classroom.diplomas = {};
            if (!state.classroom.recessBestScores) state.classroom.recessBestScores = {};
            if (typeof state.classroom.classPoints !== 'number') state.classroom.classPoints = 0;
            if (typeof state.classroom.boardBlind !== 'boolean') state.classroom.boardBlind = false;
            if (!state.classroom.boardScript) state.classroom.boardScript = 'auto';
            if (typeof state.classroom.audioSpeed !== 'number') state.classroom.audioSpeed = 1.0;
            if (state.lessonMode && state.lessonMode.startsWith('classroom_')) {
                state.lessonMode = 'standard';
            }
            if (window.HealthEngine && typeof window.HealthEngine.ensureStateMigration === 'function') {
                window.HealthEngine.ensureStateMigration(state);
            }
            if (window.PromoEngine && typeof window.PromoEngine.ensurePromoState === 'function') {
                window.PromoEngine.ensurePromoState(state);
            }
        } else {
            // Apply defaults if no stats exist
            if (!state.settings) state.settings = { darkMode: true, volume: { sfx: 1.0, tts: 1.0 }, appLanguage: 'sr_lat', learningDirection: 'sr_to_en' };
            state.quests = generateDailyQuests();
            state.mistakeLog = {};
            state.basicsMastery = { words: {}, phrases: {}, sentences: {} };
            state.badges = [];
            state.inventory = { xpBoosts: 0 };
            state.gems = 50;
            state.hp = 100;
            state.hearts = 5;
            state.unlockedHpSkins = ['rpg_emerald'];
            state.equippedHpSkin = 'rpg_emerald';
            state.lastHitDamage = 0;
            state.comboStreak = 0;
            state.comboStars = 3;
            state.comboDangerActive = false;
            state.combo40Count = 0;
            state.comboHealedWordsToday = { date: new Date().toISOString().split('T')[0], words: {} };
            if (window.PromoEngine && typeof window.PromoEngine.ensurePromoState === 'function') {
                window.PromoEngine.ensurePromoState(state);
            }
            state.unlockedAvatars = [];
            state.unlockedTitles = [];
            state.equippedTitle = null;
        }

        // DAILY RESET LOGIC
        const today = new Date().toISOString().split('T')[0];
        if (state.lastActiveDate !== today) {
            if (state.lastActiveDate) {
                const lastDate = new Date(state.lastActiveDate);
                const currentDate = new Date(today);
                const diffDays = Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24));
                if (diffDays > 1) {
                    if (diffDays === 2 && window.ShopEngine && window.ShopEngine.hasStreakFreeze()) {
                        window.ShopEngine.useStreakFreeze();
                        setTimeout(() => {
                            if (window.app && window.app.showToast) {
                                window.app.showToast('🛡️ Štit za Niz je sačuvao tvoj niz!', 'success');
                            }
                        }, 1200);
                    } else {
                        // Priority 37: Save broken streak for 24h recovery window instead of silent loss
                        if (state.streak > 0) {
                            state.brokenStreak = {
                                streak: state.streak,
                                brokenDate: today,
                                expiresAt: Date.now() + (24 * 60 * 60 * 1000)
                            };
                        }
                        state.streak = 0; // Lost streak
                    }
                }
            }
            state.dailyXP = 0;
            state.goalCelebrated = false;
            state.questChestClaimed = false;
            state.hp = 100; // Refill HP & hearts daily
            state.hearts = 5;
            state.lastHitDamage = 0;
            state.comboHealedWordsToday = { date: today, words: {} };
            state.quests = (window.ShopEngine && window.ShopEngine.generateDailyQuests)
                ? window.ShopEngine.generateDailyQuests()
                : generateDailyQuests(); // Reset quests daily
            
            if (state.user) {
                localStorage.setItem('serbolingo_stats_' + (state.user ? state.user.name : 'guest'), JSON.stringify(state));
            }
        }

        app.applyDarkMode();
        app.applyTextScale();
        // Learning Direction now controls both lesson direction AND app UI language
        app.setLearningDirection(state.settings.learningDirection || 'sr_to_en');
        app.updateProfileUI(); // Update UI with latest values
        if (window.LeagueEngine) {
            window.LeagueEngine.updateGemsHeaderUI();
            window.LeagueEngine.updateHeaderBoostUI();
            window.LeagueEngine.renderHomeBanner();
        }
        if (window.StreakEngine) {
            window.StreakEngine.init();
        }
        if (window.VipEngine && typeof window.VipEngine.init === 'function') {
            window.VipEngine.init();
        }

        app.initPwa();

        // Mobile Web Audio unlock on first human touch (iOS Safari & Android Chrome compliance)
        const unlockOnFirstTouch = () => {
            if (app.unlockAudioContext) app.unlockAudioContext();
            document.removeEventListener('touchstart', unlockOnFirstTouch);
            document.removeEventListener('click', unlockOnFirstTouch);
        };
        document.addEventListener('touchstart', unlockOnFirstTouch, { passive: true });
        document.addEventListener('click', unlockOnFirstTouch, { passive: true });

        if (state.user) {
            app.showMainApp();
        }

        // PWA App Shortcuts Route Handler (?action=streak | lens | flashcards | exchange)
        try {
            const urlParams = new URLSearchParams(window.location.search);
            const action = urlParams.get('action');
            if (action) {
                setTimeout(() => {
                    if (action === 'streak' && window.StreakEngine) {
                        window.StreakEngine.openStreakModal();
                    } else if (action === 'lens' && window.VisualLens) {
                        window.VisualLens.openModal();
                    } else if (action === 'flashcards') {
                        if (window.SrsEngine) window.SrsEngine.openSwipeSession();
                        else app.navigate('mistakes');
                    } else if (action === 'exchange' && window.LanguageExchange) {
                        window.LanguageExchange.openModal();
                    }
                }, 400);
            }

            // Shared Profile Spectator Route Handler (?user=... or ?profile=...)
            const sharedUser = urlParams.get('user') || urlParams.get('profile');
            if (sharedUser) {
                setTimeout(() => {
                    if (app.openSpectatorModal) {
                        app.openSpectatorModal({
                            user: sharedUser,
                            lvl: urlParams.get('lvl') || '1',
                            streak: urlParams.get('streak') || '1',
                            xp: urlParams.get('xp') || '0',
                            tr: urlParams.get('tr') || '0',
                            lg: urlParams.get('lg') || 'bronze',
                            tt: urlParams.get('tt') || 'Kafanska Legenda',
                            av: urlParams.get('av') || '👤'
                        });
                    }
                }, 500);
            }
        } catch (e) {
            console.warn('[PWA Shortcuts / Spectator] Route error:', e);
        }

        // Priority 12.2: 7-Day Frequency-Capped Monty Winner Community Spotlight evaluation
        try {
            if (typeof MontyWinner !== 'undefined' && typeof MontyWinner.checkCommunityPopup === 'function') {
                setTimeout(() => {
                    MontyWinner.checkCommunityPopup();
                }, 1200);
            }
        } catch (e) {
            console.warn('[MontyWinner] Spotlight popup check failed:', e);
        }
    },
    applyDarkMode: () => {
        const html = document.documentElement;
        if (state.settings.darkMode) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
        // Update button visual state if exists
        const btn = document.getElementById('btn-dark-mode');
        if (btn) {
            if (state.settings.darkMode) {
                btn.classList.replace('bg-slate-200', 'bg-blue-500');
                btn.children[0].classList.add('translate-x-5');
            } else {
                btn.classList.replace('bg-blue-500', 'bg-slate-200');
                btn.children[0].classList.remove('translate-x-5');
            }
        }
    },
    toggleDarkMode: () => {
        state.settings.darkMode = !state.settings.darkMode;
        app.applyDarkMode();
        app.saveStats();
    },
    applyTextScale: () => {
        const scale = state.settings.textScale || 100;
        document.documentElement.style.fontSize = scale + '%';
    },
    setTextScale: (val) => {
        state.settings.textScale = parseInt(val);
        document.getElementById('text-scale-val').innerText = val + '%';
        app.applyTextScale();
        app.saveStats();
    },
    setVolume: (type, val) => {
        state.settings.volume[type] = parseFloat(val);
        document.getElementById(`vol-${type}-val`).innerText = Math.round(state.settings.volume[type] * 100) + '%';
        app.saveStats();
    },
    setTtsApiKey: (val) => {
        state.settings.ttsApiKey = val.trim();
        app.saveStats();
        app.updateTtsInputUI();
        if (val.trim()) {
            app.showToast('Premium AI Voice Key Saved!', 'success');
        }
    },
    setTtsProvider: (val) => {
        state.settings.ttsProvider = val;
        app.saveStats();
        
        const linkGcp = document.getElementById('link-gcp');
        const linkOai = document.getElementById('link-oai');
        const linkGem = document.getElementById('link-gem');
        if (linkGcp && linkOai && linkGem) {
            linkGcp.classList.add('hidden');
            linkOai.classList.add('hidden');
            linkGem.classList.add('hidden');
            if (val === 'google') linkGcp.classList.remove('hidden');
            else if (val === 'openai') linkOai.classList.remove('hidden');
            else if (val === 'gemini') linkGem.classList.remove('hidden');
        }
        app.updateTtsInputUI();
    },
    updateTtsInputUI: () => {
        const ttsInput = document.getElementById('tts-api-key');
        if (!ttsInput) return;
        
        const provider = state.settings.ttsProvider || 'none';
        const hasTtsKey = !!state.settings.ttsApiKey;
        const hasGlobalKey = !!(window.apiKey || localStorage.getItem('serbolingo_api_key'));
        
        if (hasTtsKey) {
            ttsInput.value = '';
            ttsInput.placeholder = "✅ Key is good, go ahead!";
            ttsInput.classList.add('border-green-400', 'dark:border-green-500', 'bg-green-50', 'dark:bg-green-900/30', 'placeholder-green-700', 'dark:placeholder-green-400');
            ttsInput.classList.remove('border-slate-200', 'dark:border-slate-700', 'bg-slate-50', 'dark:bg-slate-900');
        } else if (provider === 'gemini' && hasGlobalKey) {
            ttsInput.value = '';
            ttsInput.placeholder = "✅ Using your saved Gemini key!";
            ttsInput.classList.add('border-green-400', 'dark:border-green-500', 'bg-green-50', 'dark:bg-green-900/30', 'placeholder-green-700', 'dark:placeholder-green-400');
            ttsInput.classList.remove('border-slate-200', 'dark:border-slate-700', 'bg-slate-50', 'dark:bg-slate-900');
        } else {
            ttsInput.value = '';
            ttsInput.placeholder = "Paste API key here...";
            ttsInput.classList.remove('border-green-400', 'dark:border-green-500', 'bg-green-50', 'dark:bg-green-900/30', 'placeholder-green-700', 'dark:placeholder-green-400');
            ttsInput.classList.add('border-slate-200', 'dark:border-slate-700', 'bg-slate-50', 'dark:bg-slate-900');
        }
    },
    updateProfileUI: () => {
        if (!state.user) return;
        
        // Fix for corrupted avatars saved during encoding issue
        if (state.user.avatar && state.user.avatar.length > 3) {
            state.user.avatar = '👤';
            app.saveStats();
        }

        // Header
        const isEnToSr = state.settings.learningDirection === 'en_to_sr';
        const displayName = state.user.name === "GUEST_USER" ? (isEnToSr ? "Guest" : "Gost") : state.user.name;
        document.getElementById('profile-name').innerText = displayName;
        document.getElementById('profile-avatar').innerText = state.user.avatar || '👤';
        document.getElementById('profile-joined').innerText = `Član od: ${state.user.joinedDate}`;
        if (window.HealthEngine && typeof window.HealthEngine.renderProfileBar === 'function') {
            window.HealthEngine.renderProfileBar();
        }

        // Migrate legacy key if present
        if (state.settings.googleTtsApiKey && !state.settings.ttsApiKey) {
            state.settings.ttsApiKey = state.settings.googleTtsApiKey;
            state.settings.ttsProvider = 'google';
            delete state.settings.googleTtsApiKey;
        }

        // Settings Controls
        document.getElementById('text-scale').value = state.settings.textScale || 100;
        document.getElementById('text-scale-val').innerText = (state.settings.textScale || 100) + '%';
        document.getElementById('vol-sfx').value = state.settings.volume.sfx;
        document.getElementById('vol-sfx-val').innerText = Math.round(state.settings.volume.sfx * 100) + '%';
        document.getElementById('vol-tts').value = state.settings.volume.tts;
        document.getElementById('vol-tts-val').innerText = Math.round(state.settings.volume.tts * 100) + '%';
        
        const ttsInput = document.getElementById('tts-api-key');
        
        const ttsSelect = document.getElementById('tts-provider');
        if (ttsSelect) {
            ttsSelect.value = state.settings.ttsProvider || 'none';
            app.setTtsProvider(ttsSelect.value); // Trigger link UI update
        }
        
        app.updateTtsInputUI();

        // Avatar Picker
        const avatars = ['👤', '👨‍🎓', '👩‍🎓', '🦄', '🦁', '🦉', '🐶', '🤖', '👻', '🐸', '🐨', '🐼'];
        const picker = document.getElementById('avatar-picker');
        picker.innerHTML = avatars.map(a =>
            `<button onclick="app.selectAvatar('${a}')" class="text-2xl p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${state.user.avatar === a ? 'bg-blue-100 dark:bg-blue-900 ring-2 ring-blue-500' : ''}">${a}</button>`
        ).join('');

        app.renderBadges();
        app.renderAchievements();
        app.updateImmersionUI();
        app.updatePwaInstallUi();
        if (window.VipEngine && typeof window.VipEngine.renderProfileVipCard === 'function') {
            window.VipEngine.renderProfileVipCard();
        }
        if (window.LeagueEngine && window.LeagueEngine.updateProfileHeader) {
            window.LeagueEngine.updateProfileHeader();
        }
    },
    renderBadges: () => {
        const container = document.getElementById('badges-list');
        if (!container) return;
        
        if (!state.badges || state.badges.length === 0) {
            container.innerHTML = '<div class="col-span-4 text-center text-slate-400 text-xs py-4 italic">No badges yet. Master a skill to earn one!</div>';
            return;
        }

        container.innerHTML = state.badges.map(b => `
            <div class="bg-white dark:bg-slate-800 p-2 rounded-2xl border-2 border-yellow-400 shadow-sm flex flex-col items-center justify-center text-center">
                <div class="text-3xl drop-shadow-md mb-1">${b.icon}</div>
                <div class="text-[9px] font-black leading-tight text-slate-800 dark:text-slate-200 uppercase tracking-tighter">${b.name}</div>
            </div>
        `).join('');
    },
    toggleAvatarPicker: () => {
        document.getElementById('avatar-picker').classList.toggle('hidden');
    },
    selectAvatar: (avatar) => {
        state.user.avatar = avatar;
        localStorage.setItem('serbolingo_auth', JSON.stringify(state.user));
        app.updateProfileUI();
        document.getElementById('avatar-picker').classList.add('hidden');
    },
    renderAchievements: () => {
        const list = document.getElementById('achievements-list');
        const isEn = state.settings.appLanguage === 'en';
        list.innerHTML = ACHIEVEMENTS_DATA.map(a => {
            const unlocked = state.achievements[a.id];
            const title = isEn ? a.title_en : a.title;
            const desc = isEn ? a.desc_en : a.desc;
            return `
            <div class="flex items-center gap-3 p-3 rounded-xl border-2 ${unlocked ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/10 dark:border-yellow-900/30' : 'bg-slate-50 border-slate-100 dark:bg-slate-800 dark:border-slate-700 grayscale opacity-70'}">
                <div class="text-2xl ${unlocked ? 'animate-bounce' : ''}">${a.icon}</div>
                <div class="flex-1">
                    <h4 class="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-tight">${title}</h4>
                    <p class="text-[10px] font-bold text-slate-400 leading-tight">${desc}</p>
                </div>
                ${unlocked ? '<span class="text-green-500 text-lg">✓</span>' : '<span class="text-slate-300 text-lg">🔒</span>'}
            </div>`;
        }).join('');
    },
    authMode: 'login',
    toggleAuthMode: () => {
        app.authMode = app.authMode === 'login' ? 'register' : 'login';
        const submitBtn = document.getElementById('auth-submit-btn');
        const toggleBtn = document.getElementById('auth-toggle-mode');
        const title = document.getElementById('auth-title');
        
        if (app.authMode === 'login') {
            title.innerText = "Login / Prijavite se";
            submitBtn.innerText = "Login / Prijavi se";
            toggleBtn.innerText = "Don't have an account? Create one / Nemate nalog? Napravite ga";
        } else {
            title.innerText = "Register / Registrujte se";
            submitBtn.innerText = "Create Account / Napravi nalog";
            toggleBtn.innerText = "Already have an account? Login / Već imate nalog? Prijavite se";
        }
    },
    handleAuth: () => {
        const u = document.getElementById('auth-username').value;
        const p = document.getElementById('auth-password').value;
        
        if (!u || !p) {
            if (window.app && window.app.showToast) {
                app.showToast("Please enter username and password / Unesite ime i lozinku", "error");
            } else {
                alert("Please enter username and password.");
            }
            return;
        }

        const usersDb = JSON.parse(localStorage.getItem('serbolingo_users_db') || '{}');

        if (app.authMode === 'register') {
            if (usersDb[u]) {
                app.showToast("Username already exists! / Korisničko ime već postoji!", "error");
                return;
            }
            usersDb[u] = { password: p };
            localStorage.setItem('serbolingo_users_db', JSON.stringify(usersDb));
        } else {
            if (!usersDb[u]) {
                app.showToast("Account not found. Please create an account first / Nalog ne postoji. Molimo napravite nalog prvo.", "error");
                return;
            }
            if (usersDb[u].password !== p) {
                app.showToast("Invalid password! / Pogrešna lozinka!", "error");
                return;
            }
        }

        state.user = {
            name: u,
            joinedDate: new Date().toISOString().split('T')[0],
            avatar: '👤',
            isGuest: false
        };
        
        const remember = document.getElementById('auth-remember').checked;
        if (remember) {
            localStorage.setItem('serbolingo_auth', JSON.stringify(state.user));
        } else {
            sessionStorage.setItem('serbolingo_auth', JSON.stringify(state.user));
        }

        // Reload to let app.init load the user's namespaced local storage
        location.reload();
    },

    handleGuest: () => {
        state.user = {
            name: "GUEST_USER",
            joinedDate: new Date().toISOString().split('T')[0],
            avatar: "👤",
            isGuest: true
        };
        sessionStorage.setItem('serbolingo_auth', JSON.stringify(state.user));
        location.reload();
    },
    saveState: () => {
        const u = state.user ? state.user.name : 'guest';
        localStorage.setItem('serbolingo_stats_' + u, JSON.stringify(state));
    },
    updateQuestProgress: (questId, amount) => {
        const quest = state.quests.find(q => q.id === questId);
        if (quest && !quest.completed) {
            quest.progress += amount;
            if (quest.progress >= quest.target) {
                quest.progress = quest.target;
                quest.completed = true;
                const reward = quest.reward || 15;
                state.xp += reward;
                state.dailyXP += reward;
                app.playSound('level_up');
                app.showToast(`Quest Completed! +${reward} XP 🌟`);
                app.updateProfileUI(); // Update XP
                if (window.ShopEngine && window.ShopEngine.checkAllQuestsComplete) {
                    window.ShopEngine.checkAllQuestsComplete();
                }
            }
            app.saveState();
            app.renderQuests(); 
        }
    },
    renderQuests: () => {
        if (window.ShopEngine && window.ShopEngine.renderQuests) {
            window.ShopEngine.renderQuests();
            return;
        }
        const container = document.getElementById('quests-container');
        if (!container) return;
        
        container.innerHTML = state.quests.map(q => `
            <div class="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border-2 ${q.completed ? 'border-yellow-400' : 'border-slate-100 dark:border-slate-700'} mb-2 flex items-center justify-between">
                <div class="flex items-center gap-3">
                    <div class="text-2xl">${q.icon}</div>
                    <div>
                        <div class="font-bold text-slate-800 dark:text-white text-sm">${q.text}</div>
                        <div class="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            ${q.completed ? 'COMPLETED' : `${q.progress} / ${q.target}`}
                        </div>
                    </div>
                </div>
                ${q.completed ? '<div class="text-yellow-500 font-bold">✓</div>' : `
                    <div class="w-16 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-blue-500 transition-all" style="width: ${(q.progress / q.target) * 100}%"></div>
                    </div>
                `}
            </div>
        `).join('');
    },
    showMainApp: () => {
        document.getElementById('view-auth').classList.add('hidden');
        document.getElementById('main-header').classList.remove('hidden');
        document.getElementById('app-container').classList.remove('hidden');
        document.getElementById('main-nav').classList.remove('hidden');

        if (window.HealthEngine && typeof window.HealthEngine.init === 'function') {
            window.HealthEngine.init();
        }
        if (window.PromoEngine && typeof window.PromoEngine.init === 'function') {
            window.PromoEngine.init();
        }
        app.applyLanguage();
        app.updateProfileUI();
        app.updateStatsUI();
        app.navigate('home');
    },
    resetDetailBox: () => {
        const l = document.getElementById('line-lesson-container');
        const t = document.getElementById('line-time-container');
        const vl = document.getElementById('val-lesson');
        const vt = document.getElementById('val-time');
        if (l && t && vl && vt) {
            l.classList.remove('hidden');
            t.classList.remove('hidden');
            vl.classList.add('hidden');
            vt.classList.add('hidden');
        }
    },
    navigate: (vid) => {
        ['view-home', 'view-lesson', 'view-stats', 'view-profile', 'view-arcade', 'view-mistakes', 'view-explore', 'view-karaoke', 'view-audio-commute'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });
        document.getElementById(`view-${vid}`).classList.remove('hidden');

        const navBar = document.getElementById('main-nav');
        const appContainer = document.getElementById('app-container');
        const pwaBanner = document.getElementById('pwa-floating-banner');
        if (vid === 'lesson' || vid === 'karaoke' || vid === 'audio-commute') {
            if (navBar) navBar.classList.add('hidden');
            if (appContainer) appContainer.style.paddingBottom = '0px';
            if (pwaBanner) pwaBanner.classList.add('hidden');
        } else {
            if (navBar) navBar.classList.remove('hidden');
            if (appContainer) appContainer.style.paddingBottom = '';
            app.updatePwaInstallUi();
        }
        if (vid !== 'lesson' && window.HealthEngine) {
            if (typeof window.HealthEngine.stopHeartbeat === 'function') {
                window.HealthEngine.stopHeartbeat();
            }
            if (typeof window.HealthEngine.clearWinFlash === 'function') {
                window.HealthEngine.clearWinFlash();
            }
        }

        if (vid === 'explore') {
            if (window.ExploreHub) ExploreHub.init();
        }

        if (vid === 'home') {
            app.renderSkillTree();
            app.renderQuests();
            if (window.ClassroomEngine && typeof window.ClassroomEngine.renderHomeTrack === 'function') {
                window.ClassroomEngine.renderHomeTrack();
            }
            if (window.PlacementEngine && window.PlacementEngine.renderHomeBanner) {
                window.PlacementEngine.renderHomeBanner();
            }
            if (window.LeagueEngine) {
                if (window.LeagueEngine.renderHomeBanner) window.LeagueEngine.renderHomeBanner();
                if (window.LeagueEngine.updateHeaderBoostUI) window.LeagueEngine.updateHeaderBoostUI();
            }
        }
        if (vid === 'stats') {
            app.resetDetailBox();
            app.renderChart();
            app.renderRadar();
            app.updateStatsUI();
            app.updateGoalUI();
            if (window.SrsEngine && window.SrsEngine.renderHeatmap) {
                window.SrsEngine.renderHeatmap();
            }
            if (window.LeagueEngine && window.LeagueEngine.renderStatsCard) {
                window.LeagueEngine.renderStatsCard();
            }
        }
        if (vid === 'profile') {
            app.updateProfileUI();
            if (window.LeagueEngine && window.LeagueEngine.updateProfileHeader) {
                window.LeagueEngine.updateProfileHeader();
            }
        }
        if (vid === 'arcade') {
            const boostEl = document.getElementById('xp-boost-count');
            if (boostEl && state.inventory) {
                boostEl.textContent = state.inventory.xpBoosts || 0;
            }
            if (window.TrophyEngine && typeof window.TrophyEngine.updateArcadeBanner === 'function') {
                window.TrophyEngine.updateArcadeBanner();
            }
            if (window.VipEngine && typeof window.VipEngine.syncArcadeBadges === 'function') {
                window.VipEngine.syncArcadeBadges();
            }
        }
        if (vid === 'mistakes') {
            app.renderMistakes();
        }

        document.querySelectorAll('.nav-btn').forEach(b => b.classList.replace('text-blue-500', 'text-slate-400'));
        const navBtn = document.getElementById(`nav-${vid}`);
        if (navBtn) navBtn.classList.replace('text-slate-400', 'text-blue-500');
    },
    startClassroomLesson: (questions, opts = {}) => {
        if (!Array.isArray(questions) || !questions.length) {
            app.showToast('Nema dovoljno pitanja za ovaj čas.', 'error');
            return;
        }
        ACTIVE_LESSON = questions;
        state.tierWorkout = null;
        state.basicsWorkout = null;
        state.cantSpeak = false;
        state.cantListen = false;
        state.lessonMode = opts.mode || 'classroom_practice';
        state._classroomBadge = opts.badge || null;
        state.currentLevelKey = opts.levelKey || state.lessonMode;
        state.currentSkillId = 'classroom';
        state.isReplayLesson = Boolean(opts && opts.isReplay);
        state.currentLessonIndex = 0;
        state.lastLessonMistakes = 0;
        state.currentLessonXpEarned = 0;
        app.saveStats();
        app.navigate('lesson');
        app.renderQuestion();
    },
    startLevel: async (k) => {
        if (state.user && state.user.isGuest && k !== 'BEGINNER') {
            app.showToast(t('toast_guest_level'), 'error');
            return;
        }
        
        try {
            // Map generic levels to categories for now
            const categoryMap = { 'BEGINNER': 'basics', 'INTERMEDIATE': 'animals', 'ADVANCED': 'food' };
            const category = categoryMap[k] || 'basics';
            
            // Generate lesson from DB
            ACTIVE_LESSON = await window.QuestionEngine.generateLesson(category, window.appDb, 10);
            
            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                alert("Nema dovoljno reči u bazi za ovu lekciju.");
                return;
            }

            state.tierWorkout = null;
            state.basicsWorkout = null;
            state.isReplayLesson = false;
            state.currentLevelKey = k;
            state.currentSkillId = null;
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            state.currentLessonXpEarned = 0;
            
            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (e) {
            console.error("Error starting level:", e);
            app.navigate('home');
        }
    },
    renderSkillTree: () => {
        const container = document.getElementById('skill-tree-container');
        if (!container) return;
        const skills = SkillTreeEngine.getSkillsWithStatus();
        const isSrToEn = state.settings.learningDirection === 'sr_to_en';

        const renderNode = (skill, isRowItem = false) => {
            if (!skill) return '';
            const colors = CROWN_COLORS[skill.crown] || CROWN_COLORS[0];
            const isLocked = skill.locked;
            const crownLabel = skill.crown > 0 ? '\u{1F451}'.repeat(Math.min(skill.crown, 5)) : '';
            const optionalBadge = skill.optional ? '<span class="text-[8px] font-bold bg-slate-100 dark:bg-slate-700 text-slate-400 px-1 py-0.5 rounded-md uppercase">Opt</span>' : '';
            
            const displayName = isSrToEn ? skill.name : skill.nameEn;
            const widthClass = isRowItem ? 'flex-1 w-full min-w-0 relative' : 'w-full max-w-xs relative';
            
            const guideBtn = skill.guideHtml ? `<button onclick="app.showGuide('${skill.id}'); event.stopPropagation();" class="text-[10px] font-black bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full px-2 py-1 absolute -top-2 -right-2 border-2 border-white dark:border-slate-900 z-10 shadow-sm transition-colors">\u{1F4A1} TIPS</button>` : '';
            
            if (isLocked) {
                return `<div class="${widthClass} opacity-50 cursor-not-allowed"><div class="flex items-center gap-3 bg-slate-100 dark:bg-slate-800 p-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 h-full"><div class="w-12 h-12 flex-shrink-0 ${colors.bg} rounded-2xl flex items-center justify-center text-xl ${colors.shadow}">\u{1F512}</div><div class="flex-1 min-w-0"><div class="flex items-center gap-1"><p class="font-black text-slate-400 dark:text-slate-500 text-[13px] truncate">${displayName}</p></div><div class="mt-0.5">${optionalBadge}</div></div></div></div>`;
            }
            return `<div class="${widthClass} cursor-pointer group" onclick="app.startSkillLesson('${skill.id}')">${guideBtn}<div class="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-2xl border-2 border-slate-200 dark:border-slate-700 shadow-sm group-hover:border-blue-400 dark:group-hover:border-blue-500 active:scale-[0.97] transition-all h-full"><div class="w-12 h-12 flex-shrink-0 ${colors.bg} rounded-2xl flex items-center justify-center text-xl ${colors.text} ${colors.shadow} transition-colors">${skill.emoji}</div><div class="flex-1 min-w-0"><div class="flex items-center gap-1"><p class="font-black text-slate-800 dark:text-slate-100 text-[13px] truncate">${displayName}</p></div><div class="flex items-center gap-1 mt-0.5">${optionalBadge} <span class="text-[9px] tracking-tighter">${crownLabel}</span></div><div class="mt-1.5 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden w-full"><div class="h-full ${skill.crown >= 5 ? 'bg-yellow-400' : 'bg-green-400'} rounded-full transition-all" style="width: ${skill.crown >= 5 ? 100 : (skill.lessonsInCrown / SkillTreeEngine.getLessonsPerCrown()) * 100}%"></div></div></div></div></div>`;
        };

        const tiers = TIER_DEFINITIONS;

        let html = '';

        tiers.forEach((tier, tierIndex) => {
            const tierSkills = tier.ids.map(id => skills.find(s => s.id === id)).filter(Boolean);
            if (tierSkills.length === 0) return;

            // Check if any skill in tier is unlocked for visual styling
            const anyUnlocked = tierSkills.some(s => !s.locked);
            const tierOpacity = anyUnlocked ? '' : 'opacity-60';

            // Tier connector (dotted line between tiers)
            if (tierIndex > 0) {
                html += `<div class="flex flex-col items-center my-1">
                    <div class="w-0.5 h-3 bg-slate-300 dark:bg-slate-600 rounded-full"></div>
                    <div class="w-0.5 h-1 bg-slate-300 dark:bg-slate-600 rounded-full mt-1"></div>
                    <div class="w-0.5 h-3 bg-slate-300 dark:bg-slate-600 rounded-full mt-1"></div>
                </div>`;
            }

            // Tier header label
            const tierLabel = isSrToEn ? tier.label : tier.labelEn;
            html += `<div class="w-full max-w-xs ${tierOpacity}">
                <div class="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-center mb-2 mt-1">${tierLabel}</div>`;

            // Custom rendering for Foundation vs the rest
            if (tier.labelEn === 'Foundation') {
                // Render all as pairs
                for (let i = 0; i < tierSkills.length; i += 2) {
                    if (i > 0) {
                        html += `<div class="flex justify-center w-full"><div class="w-1 h-4 bg-slate-200 dark:bg-slate-700 rounded-full my-0.5"></div></div>`;
                    }
                    html += `<div class="flex justify-center gap-2 w-full mb-1">
                        ${renderNode(tierSkills[i], true)}`;
                    if (tierSkills[i+1]) {
                        html += renderNode(tierSkills[i+1], true);
                    } else {
                        html += `<div class="flex-1 w-full min-w-0"></div>`; // spacer
                    }
                    html += `</div>`;
                }
            } else {
                // Render all sequentially (single column)
                for (let i = 0; i < tierSkills.length; i++) {
                    if (i > 0) {
                        html += `<div class="flex flex-col items-center w-full"><div class="w-1 h-4 bg-slate-200 dark:bg-slate-700 rounded-full my-0.5"></div></div>`;
                    }
                    html += `<div class="flex flex-col items-center w-full">${renderNode(tierSkills[i], false)}</div>`;
                }
            }

            // Dedicated Companion Audio & Speaking Workouts for this Tier
            const workoutDisabled = !anyUnlocked ? 'opacity-40 pointer-events-none' : '';

            html += `
                <div class="flex items-center gap-2 mt-3 pt-2.5 border-t border-dashed border-slate-200 dark:border-slate-700/60 ${workoutDisabled}">
                    <button onclick="app.startTierWorkout(${tierIndex}, 'listening')" 
                            class="flex-1 py-2 px-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 dark:hover:bg-purple-900/50 border border-purple-200 dark:border-purple-800/60 text-purple-700 dark:text-purple-300 font-black text-[11px] flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer" 
                            title="${isSrToEn ? 'Vežbaj samo slušanje u ovom nivou' : 'Practice listening for this tier'}">
                        <span>🎧</span>
                        <span class="truncate">${isSrToEn ? 'Slušanje' : 'Listening'}</span>
                    </button>
                    <button onclick="app.startTierWorkout(${tierIndex}, 'speaking')" 
                            class="flex-1 py-2 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/50 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 font-black text-[11px] flex items-center justify-center gap-1.5 shadow-sm active:scale-95 transition-all cursor-pointer" 
                            title="${isSrToEn ? 'Vežbaj samo govor u ovom nivou' : 'Practice speaking for this tier'}">
                        <span>🎙️</span>
                        <span class="truncate">${isSrToEn ? 'Govor' : 'Speaking'}</span>
                    </button>
                </div>
            `;

            html += `</div>`; // Close tier wrapper
        });

        container.innerHTML = html;
    },
    startSkillLesson: async (skillId, mode = 'standard') => {
        if (skillId === 'alphabet') {
            app.showAlphabetModal();
            return;
        }
        if (skillId === 'basics') {
            app.showBasicsHub();
            return;
        }
        const skill = SKILL_TREE.find(s => s.id === skillId);
        if (!skill) return;
        if (!SkillTreeEngine.isUnlocked(skillId)) {
            app.showToast('🔒 Završi prethodne lekcije prvo!', 'error');
            return;
        }
        const guestAllowed = ['basics', 'alphabet', 'numbers', 'colors', 'phrases'];
        if (state.user && state.user.isGuest && !guestAllowed.includes(skillId)) {
            app.showToast(t('toast_guest_level'), 'error');
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
            return;
        }
        try {
            state.cantSpeak = false;
            state.cantListen = false;
            state.lessonMode = mode;
            ACTIVE_LESSON = await window.QuestionEngine.generateLesson(skill.category, window.appDb, 10, mode);
            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                app.showToast('Nema dovoljno reÄi u bazi za ovu lekciju.', 'error');
                return;
            }
            state.tierWorkout = null;
            state.basicsWorkout = null;
            state.isReplayLesson = false;
            state.currentLevelKey = skillId;
            state.currentSkillId = skillId;
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            app.saveStats();
            app.navigate('lesson');
            
            // Tutorial popup for specialized lessons (first time only)
            const tutorialMessages = {
                'spelling': { title: '\u{1F50D} Spelling Training', body: 'In this lesson you will spell words letter-by-letter! Type them out or use the mic to spell out loud. If you make a mistake, tap "Hear Spelling" to hear the correct answer.' },
                'punctuation': { title: '\u{270D}\u{FE0F} Punctuation Training', body: 'Tap a punctuation mark from the bank below, then tap the empty slot in the sentence where it belongs. Fill all slots to check your answer!' },
                'comparatives': { title: '\u{2696}\u{FE0F} Grammar Training', body: 'In this lesson you will fill in blanks and speak full sentences to practice comparatives and superlatives. No multiple choice here!' }
            };
            const tut = tutorialMessages[skill.category];
            if (tut) {
                const tutKey = `tutorial_seen_${skill.category}`;
                if (!localStorage.getItem(tutKey)) {
                    localStorage.setItem(tutKey, 'true');
                    // Show a simple overlay
                    const overlay = document.createElement('div');
                    overlay.className = 'fixed inset-0 bg-black/60 z-[300] flex items-center justify-center p-6 fade-in';
                    overlay.innerHTML = `
                        <div class="bg-white dark:bg-slate-800 rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border-2 border-white dark:border-slate-700">
                            <h2 class="text-xl font-black text-slate-800 dark:text-white mb-3">${tut.title}</h2>
                            <p class="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">${tut.body}</p>
                            <button onclick="this.closest('.fixed').remove()" class="w-full py-3 bg-blue-500 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_4px_0_rgb(29,78,216)] active:shadow-none active:translate-y-1 transition-all">Got it!</button>
                        </div>
                    `;
                    document.body.appendChild(overlay);
                }
            }
            
            app.renderQuestion();
        } catch (e) {
            console.error('Error starting skill lesson:', e);
            app.navigate('home');
        }
    },
    startTierWorkout: async (tierIndex, mode = 'listening', requestedPage = null) => {
        const tier = TIER_DEFINITIONS[tierIndex];
        if (!tier) return;

        // Check if any skill in tier is unlocked
        const skills = SkillTreeEngine.getSkillsWithStatus();
        const tierSkills = tier.ids.map(id => skills.find(s => s.id === id)).filter(Boolean);
        const anyUnlocked = tierSkills.some(s => !s.locked);
        if (!anyUnlocked) {
            app.showToast('🔒 Završi prethodne lekcije prvo!', 'error');
            return;
        }

        const guestAllowedTiers = [0]; // Tier 0 allowed for guest
        if (state.user && state.user.isGuest && !guestAllowedTiers.includes(tierIndex)) {
            app.showToast(t('toast_guest_level'), 'error');
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
            return;
        }

        try {
            // Collect categories for this tier (skipping alphabet letter charts)
            const categories = tierSkills
                .map(s => s.category)
                .filter(c => c && c !== 'alphabet');

            let allWords = [];
            if (window.appDb && window.appDb.getWordsByCategory) {
                const wordsNested = await Promise.all(categories.map(c => window.appDb.getWordsByCategory(c)));
                allWords = wordsNested.flat();
            }
            if (!allWords || allWords.length === 0) {
                allWords = (window.SEED_DATA || []).filter(w => categories.includes(w.category));
            }

            // Deduplicate words by id or text
            const seen = new Set();
            const pool = [];
            for (const w of allWords) {
                if (!w || (!w.sr_lat && !w.en)) continue;
                const key = (w.id || w.sr_lat).toLowerCase().trim();
                if (!seen.has(key)) {
                    seen.add(key);
                    pool.push(w);
                }
            }

            if (pool.length === 0) {
                app.showToast('Nema reči za ovaj nivo.', 'error');
                return;
            }

            // Preserve current shuffled pool if re-running or paging through same tier & mode
            let masterPool;
            if (state.tierWorkout && 
                state.tierWorkout.tierIndex === tierIndex && 
                state.tierWorkout.mode === mode && 
                state.tierWorkout.pool && 
                state.tierWorkout.pool.length === pool.length) {
                masterPool = state.tierWorkout.pool;
            } else {
                masterPool = [...pool].sort(() => 0.5 - Math.random());
            }

            const batchSize = 10;
            const totalPages = Math.ceil(masterPool.length / batchSize);

            // Determine page
            let page = 0;
            if (requestedPage !== null && requestedPage !== undefined) {
                page = Number(requestedPage);
            } else if (state.tierWorkoutProgress && state.tierWorkoutProgress[`${tierIndex}_${mode}`] !== undefined) {
                page = Number(state.tierWorkoutProgress[`${tierIndex}_${mode}`]);
            }

            if (page >= totalPages) page = 0;
            if (page < 0) page = 0;

            // Save progress persistently
            state.tierWorkoutProgress = state.tierWorkoutProgress || {};
            state.tierWorkoutProgress[`${tierIndex}_${mode}`] = page;

            const startIdx = page * batchSize;
            const currentBatch = masterPool.slice(startIdx, startIdx + batchSize);

            ACTIVE_LESSON = window.QuestionEngine.generateQuestionsFromWords(currentBatch, mode, masterPool);

            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                app.showToast('Nije moguće generisati pitanja.', 'error');
                return;
            }

            state.tierWorkout = {
                tierIndex: tierIndex,
                tierLabel: tier.label,
                tierLabelEn: tier.labelEn,
                mode: mode,
                pool: masterPool,
                page: page,
                batchSize: batchSize,
                totalPages: totalPages,
                totalWords: masterPool.length,
                currentBatchCount: currentBatch.length
            };

            state.cantSpeak = false;
            state.cantListen = false;
            state.lessonMode = mode;
            state.basicsWorkout = null;
            state.isReplayLesson = false;
            state.currentLevelKey = `tier_workout_${tierIndex}_${mode}`;
            state.currentSkillId = null;
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            state.currentLessonXpEarned = 0;

            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (err) {
            console.error("Error starting tier workout:", err);
            app.showToast('Greška pri pokretanju vežbe.', 'error');
        }
    },
    tierWorkoutNext: () => {
        if (!state.tierWorkout) return;
        const tw = state.tierWorkout;
        const nextPage = tw.page + 1;
        if (nextPage < tw.totalPages) {
            app.startTierWorkout(tw.tierIndex, tw.mode, nextPage);
        } else {
            app.startTierWorkout(tw.tierIndex, tw.mode, 0);
        }
    },
    tierWorkoutPrev: () => {
        if (!state.tierWorkout) return;
        const tw = state.tierWorkout;
        const prevPage = Math.max(0, tw.page - 1);
        app.startTierWorkout(tw.tierIndex, tw.mode, prevPage);
    },
    endTierWorkout: () => {
        state.tierWorkout = null;
        app.navigate('home');
    },
    renderTierWorkoutCompletion: () => {
        const tw = state.tierWorkout;
        if (!tw) {
            app.navigate('home');
            return;
        }

        const area = document.getElementById('lesson-content-area');
        if (!area) return;

        const isSrToEn = state.settings.learningDirection === 'sr_to_en';
        const isListening = tw.mode === 'listening';
        const modeLabel = isListening ? (isSrToEn ? 'Slušanje' : 'Listening') : (isSrToEn ? 'Govor' : 'Speaking');
        const modeEmoji = isListening ? '🎧' : '🎙️';
        const tierName = isSrToEn ? tw.tierLabel : tw.tierLabelEn;

        const startWord = (tw.page * tw.batchSize) + 1;
        const endWord = Math.min((tw.page + 1) * tw.batchSize, tw.totalWords);
        const hasNext = (tw.page + 1) < tw.totalPages;
        const hasPrev = tw.page > 0;

        setTimeout(() => app.fireConfetti(), 200);

        // Hide lesson footer during completion screen
        const footer = document.getElementById('lesson-footer');
        if (footer) footer.classList.add('hidden');

        const bar = document.getElementById('lesson-progress-bar');
        if (bar) bar.style.width = '100%';

        area.innerHTML = `
            <div class="w-full max-w-sm flex flex-col items-center gap-5 text-center fade-in py-4">
                <div class="w-20 h-20 rounded-3xl ${isListening ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300' : 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300'} flex items-center justify-center text-4xl shadow-md border-2 ${isListening ? 'border-purple-200 dark:border-purple-800' : 'border-emerald-200 dark:border-emerald-800'} animate-bounce">
                    ${modeEmoji}
                </div>

                <div>
                    <h2 class="text-2xl font-black text-slate-800 dark:text-white">
                        ${isSrToEn ? 'Odlično odrađeno!' : 'Great Job!'}
                    </h2>
                    <p class="text-xs font-bold text-slate-400 dark:text-slate-500 mt-1">
                        ${tierName} • ${modeLabel}
                    </p>
                </div>

                <div class="w-full bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border-2 border-slate-200/80 dark:border-slate-700/60 shadow-sm">
                    <div class="flex justify-between items-center text-xs font-black text-slate-600 dark:text-slate-300 mb-2">
                        <span>${isSrToEn ? `Deo ${tw.page + 1} od ${tw.totalPages}` : `Part ${tw.page + 1} of ${tw.totalPages}`}</span>
                        <span class="text-blue-600 dark:text-blue-400 font-bold">${isSrToEn ? `Reči ${startWord}–${endWord} od ${tw.totalWords}` : `Words ${startWord}–${endWord} of ${tw.totalWords}`}</span>
                    </div>
                    <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full transition-all duration-500" style="width: ${((tw.page + 1) / tw.totalPages) * 100}%"></div>
                    </div>
                </div>

                <div class="w-full flex flex-col gap-2.5 mt-2">
                    <!-- SLEDEĆIH 10 -->
                    ${hasNext ? `
                        <button onclick="app.tierWorkoutNext()" class="w-full py-3.5 px-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>➡️</span>
                            <span>${isSrToEn ? 'Sledećih 10 lekcija' : 'Next 10 Lessons'}</span>
                        </button>
                    ` : `
                        <button onclick="app.tierWorkoutNext()" class="w-full py-3.5 px-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>🔄</span>
                            <span>${isSrToEn ? 'Ponovi ispočetka (Deo 1)' : 'Restart from Beginning'}</span>
                        </button>
                    `}

                    <!-- PRETHODNIH 10 -->
                    <button onclick="app.tierWorkoutPrev()" ${!hasPrev ? 'disabled' : ''} class="w-full py-3 px-4 rounded-xl ${hasPrev ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer shadow-sm active:translate-y-0.5' : 'bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-50'} border border-slate-200 dark:border-slate-700 font-black text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-2">
                        <span>⬅️</span>
                        <span>${isSrToEn ? 'Prethodnih 10 lekcija' : 'Previous 10 Lessons'}</span>
                    </button>

                    <!-- REPLAY CURRENT 10 -->
                    <button onclick="app.startTierWorkout(${tw.tierIndex}, '${tw.mode}', ${tw.page})" class="w-full py-2.5 px-4 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 font-black text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer">
                        <span>🔁</span>
                        <span>${isSrToEn ? 'Ponovi ovih 10 ponovo' : 'Replay these 10'}</span>
                    </button>

                    <!-- ZAVRŠI -->
                    <button onclick="app.endTierWorkout()" class="w-full mt-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-black text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm">
                        <span>🏠</span>
                        <span>${isSrToEn ? 'Završi i vrati se na stablo' : 'Finish & Return to Tree'}</span>
                    </button>
                </div>
            </div>
        `;
    },
    getWorkoutBadgeHtml: (isSrToEn) => {
        if (state.tierWorkout) {
            const isListening = state.tierWorkout.mode === 'listening';
            return `
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${isListening ? 'bg-purple-50 dark:bg-purple-950/50 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300' : 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'} text-[10px] font-black uppercase tracking-widest mb-3">
                    <span>${isListening ? '🎧' : '🎙️'}</span> <span>${isSrToEn ? state.tierWorkout.tierLabel : state.tierWorkout.tierLabelEn} • ${isSrToEn ? `Deo ${state.tierWorkout.page + 1}/${state.tierWorkout.totalPages}` : `Part ${state.tierWorkout.page + 1}/${state.tierWorkout.totalPages}`}</span>
                </div>
            `;
        }
        if (state.basicsWorkout) {
            const stageLabels = {
                words: { sr: '🔤 Reči (Words)', en: '🔤 Words' },
                phrases: { sr: '💬 Fraze (Phrases)', en: '💬 Phrases' },
                sentences: { sr: '📝 Rečenice (Sentences)', en: '📝 Sentences' }
            };
            const label = stageLabels[state.basicsWorkout.stage] || stageLabels.words;
            const stageText = isSrToEn ? label.sr : label.en;
            const bMode = state.basicsWorkout.mode || 'standard';
            const subBadge = bMode === 'hard'
                ? '🔥 HARD MODE'
                : (bMode === 'mastery'
                    ? (isSrToEn ? '🧠 PAMETNI MIX' : '🧠 SMART MIX')
                    : (isSrToEn ? `Nivo ${state.basicsWorkout.page + 1}/${state.basicsWorkout.totalPages}` : `Level ${state.basicsWorkout.page + 1}/${state.basicsWorkout.totalPages}`));
            const pillClass = bMode === 'hard'
                ? 'bg-orange-50 dark:bg-orange-950/50 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300'
                : (bMode === 'mastery'
                    ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                    : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300');
            return `
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${pillClass} text-[10px] font-black uppercase tracking-widest mb-3">
                    <span>${bMode === 'hard' ? '🔥' : (bMode === 'mastery' ? '🧠' : '🌱')}</span>
                    <span>Osnove • ${stageText} • ${subBadge}</span>
                </div>
            `;
        }
        if (state.lessonMode && state.lessonMode.startsWith('classroom_')) {
            const label = state._classroomBadge || (isSrToEn ? '🏫 Učionica' : '🏫 Classroom');
            return `
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-[10px] font-black uppercase tracking-widest mb-3">
                    <span>${label}</span>
                </div>
            `;
        }
        if (state.lessonMode === 'hard') {
            return `
                <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 dark:bg-orange-950/50 border border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300 text-[10px] font-black uppercase tracking-widest mb-3">
                    <span>🔥</span>
                    <span>${isSrToEn ? 'Hard Mode • Bez pomoći' : 'Hard Mode • Active Recall'}</span>
                </div>
            `;
        }
        return '';
    },
    getContextHintHtml: (l, isSrToEn) => {
        if (!l) return '';
        const raw = (isSrToEn && l.hint_rev) ? l.hint_rev : (l.hint || '');
        if (!raw || typeof raw !== 'string' || !raw.trim()) return '';
        const safe = raw.trim()
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
        return `<div class="mb-3 flex justify-center"><span class="inline-flex flex-wrap items-center justify-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-amber-700 dark:text-amber-300 text-[11px] font-bold max-w-xs text-center"><span>💡</span><span>${safe}</span></span></div>`;
    },
    getAcceptedAnswers: (l, isSrToEn) => {
        if (!l) return [];
        const primary = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
        const alt = (isSrToEn && l.alt_correct_rev) ? l.alt_correct_rev : l.alt_correct;
        const extra = (isSrToEn && l.accepted_rev) ? l.accepted_rev : l.accepted;
        const out = [];
        const seen = new Set();
        const add = (val) => {
            if (!val || typeof val !== 'string') return;
            const t = val.trim();
            const k = t.toLowerCase();
            if (!t || seen.has(k)) return;
            seen.add(k);
            out.push(t);
        };
        add(primary);
        add(alt);
        if (Array.isArray(extra)) extra.forEach(add);
        return out;
    },
    evaluateAcceptedAnswer: (userStr, acceptedList, allowFuzzy = false, strictExact = false) => {
        const list = Array.isArray(acceptedList) ? acceptedList.filter(v => typeof v === 'string' && v.trim()) : [];
        if (!userStr || typeof userStr !== 'string' || !list.length) {
            return { isCorrect: false, matched: null, exactCase: false, usedAlternate: false };
        }
        if (strictExact) {
            const uExact = userStr.trim().toLowerCase().replace(/\s+/g, ' ');
            if (!uExact) return { isCorrect: false, matched: null, exactCase: false, usedAlternate: false };
            const pExact = list[0].trim().toLowerCase().replace(/\s+/g, ' ');
            for (const cand of list) {
                const cExact = cand.trim().toLowerCase().replace(/\s+/g, ' ');
                if (uExact === cExact) {
                    return { isCorrect: true, matched: cand, exactCase: true, usedAlternate: cExact !== pExact };
                }
            }
            return { isCorrect: false, matched: null, exactCase: false, usedAlternate: false };
        }
        const cleanRaw = (s) => s.trim().toLowerCase().replace(/[.,?!]+$/g, '').replace(/\s+/g, ' ').trim();
        const normalize = (s) => {
            if (!s || typeof s !== 'string') return '';
            const base = (typeof app !== 'undefined' && typeof app._phoneticNormalize === 'function')
                ? app._phoneticNormalize(s)
                : s.toLowerCase().trim()
                    .replace(/y/g, 'j').replace(/w/g, 'v')
                    .replace(/đ/g, 'dj').replace(/dž/g, 'dz')
                    .replace(/č/g, 'c').replace(/ć/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z');
            return base.replace(/[.,?!\/#!$%\^&\*;:{}=\-_`~()'"]/g, '').replace(/\s+/g, ' ').trim();
        };

        const primaryRaw = cleanRaw(list[0]);
        const uRaw = cleanRaw(userStr);
        if (!uRaw) return { isCorrect: false, matched: null, exactCase: false, usedAlternate: false };

        for (const cand of list) {
            if (uRaw === cleanRaw(cand)) {
                return { isCorrect: true, matched: cand, exactCase: true, usedAlternate: cleanRaw(cand) !== primaryRaw };
            }
        }

        const uNorm = normalize(userStr);
        if (uNorm) {
            for (const cand of list) {
                if (uNorm === normalize(cand)) {
                    return { isCorrect: true, matched: cand, exactCase: false, usedAlternate: cleanRaw(cand) !== primaryRaw };
                }
            }
            if (allowFuzzy && typeof app !== 'undefined' && typeof app._levenshtein === 'function') {
                for (const cand of list) {
                    const tNorm = normalize(cand);
                    if (tNorm.length >= 4 && app._levenshtein(uNorm, tNorm) <= 1) {
                        return { isCorrect: true, matched: cand, exactCase: false, usedAlternate: cleanRaw(cand) !== primaryRaw };
                    }
                }
            }
        }

        return { isCorrect: false, matched: null, exactCase: false, usedAlternate: false };
    },
    startBasicsLesson: async (stage = 'words', requestedPage = null, mode = 'standard') => {
        try {
            app.closeBasicsHub();
            if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
                return;
            }

            if (!window.BASICS_CATALOG || !window.BASICS_CATALOG.length) {
                app.showToast('Katalog osnova se učitava...', 'error');
                return;
            }

            state.basicsProgress = state.basicsProgress || {
                words: { page: 0, completed: 0 },
                phrases: { page: 0, completed: 0 },
                sentences: { page: 0, completed: 0 }
            };
            if (!state.basicsProgress[stage]) {
                state.basicsProgress[stage] = { page: 0, completed: 0 };
            }
            state.basicsMastery = state.basicsMastery || { words: {}, phrases: {}, sentences: {} };
            if (!state.basicsMastery[stage]) state.basicsMastery[stage] = {};

            const totalPages = 25;
            let page = 0;
            if (mode === 'mastery' || mode === 'hard' || requestedPage === -1) {
                page = state.basicsProgress[stage].page || 0;
            } else if (requestedPage !== null && requestedPage !== undefined) {
                page = Number(requestedPage);
            } else if (state.basicsProgress[stage].page !== undefined) {
                page = Number(state.basicsProgress[stage].page);
            }
            if (page >= totalPages) page = 0;
            if (page < 0) page = 0;

            const genPage = (mode === 'mastery' || mode === 'hard' || requestedPage === -1) ? -1 : page;
            ACTIVE_LESSON = window.QuestionEngine.generateBasicsLesson(stage, genPage, 10, mode);
            if (!ACTIVE_LESSON || !ACTIVE_LESSON.length) {
                app.showToast('Nije moguće generisati lekciju za osnove.', 'error');
                return;
            }

            state.basicsWorkout = {
                stage: stage,
                mode: mode,
                page: page,
                totalPages: totalPages,
                batchSize: 10,
                totalItems: window.BASICS_CATALOG.length || 250,
                currentBatchCount: ACTIVE_LESSON.length
            };

            state.cantSpeak = false;
            state.cantListen = false;
            state.lessonMode = mode;
            state.tierWorkout = null;
            state.isReplayLesson = false;
            state.currentLevelKey = `basics_${stage}_${mode === 'standard' ? page : mode}`;
            state.currentSkillId = 'basics';
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            state.currentLessonXpEarned = 0;

            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (err) {
            console.error("Error starting basics lesson:", err);
            app.showToast('Greška pri pokretanju lekcije osnova.', 'error');
        }
    },
    basicsWorkoutNext: () => {
        if (!state.basicsWorkout) return;
        const bw = state.basicsWorkout;
        if (bw.mode === 'mastery' || bw.mode === 'hard') {
            app.startBasicsLesson(bw.stage, -1, bw.mode);
            return;
        }
        const nextPage = bw.page + 1;
        if (nextPage < bw.totalPages) {
            app.startBasicsLesson(bw.stage, nextPage, 'standard');
        } else {
            app.startBasicsLesson(bw.stage, -1, 'mastery');
        }
    },
    basicsWorkoutPrev: () => {
        if (!state.basicsWorkout) return;
        const bw = state.basicsWorkout;
        const prevPage = Math.max(0, bw.page - 1);
        app.startBasicsLesson(bw.stage, prevPage, 'standard');
    },
    endBasicsWorkout: () => {
        state.basicsWorkout = null;
        state.lessonMode = 'standard';
        app.navigate('home');
        if (typeof SkillTreeEngine !== 'undefined' && SkillTreeEngine.render) {
            SkillTreeEngine.render('skill-tree-container');
        }
    },
    renderBasicsWorkoutCompletion: () => {
        const bw = state.basicsWorkout;
        if (!bw) {
            app.navigate('home');
            return;
        }

        const area = document.getElementById('lesson-content-area');
        if (!area) return;

        const isSrToEn = state.settings.learningDirection === 'sr_to_en';
        const stageLabels = {
            words: { sr: '🔤 Reči (Words)', en: '🔤 Words' },
            phrases: { sr: '💬 Fraze (Phrases)', en: '💬 Phrases' },
            sentences: { sr: '📝 Rečenice (Sentences)', en: '📝 Sentences' }
        };
        const stageInfo = stageLabels[bw.stage] || stageLabels.words;
        const stageTitle = isSrToEn ? stageInfo.sr : stageInfo.en;
        const bMode = bw.mode || 'standard';

        const startItem = (bw.page * bw.batchSize) + 1;
        const endItem = Math.min((bw.page + 1) * bw.batchSize, bw.totalItems);
        const hasNext = (bw.page + 1) < bw.totalPages;
        const hasPrev = bw.page > 0;

        // Compute true per-stage mastery breakdown across all 250 items
        const stageMap = (state.basicsMastery && state.basicsMastery[bw.stage]) ? state.basicsMastery[bw.stage] : {};
        const breakdown = (window.QuestionEngine && window.QuestionEngine.getMasteryBreakdown)
            ? window.QuestionEngine.getMasteryBreakdown(window.BASICS_CATALOG || [], stageMap)
            : { total: bw.totalItems, masteredCount: 0, needsPracticeCount: 0, unseenCount: bw.totalItems, allMastered: false };

        // Update progress in state
        if (!state.basicsProgress) state.basicsProgress = {};
        if (!state.basicsProgress[bw.stage]) state.basicsProgress[bw.stage] = { page: 0, completed: 0 };
        if (bMode === 'standard') {
            state.basicsProgress[bw.stage].completed = Math.max(state.basicsProgress[bw.stage].completed, endItem, breakdown.masteredCount);
            if (hasNext) {
                state.basicsProgress[bw.stage].page = bw.page + 1;
            }
        } else {
            state.basicsProgress[bw.stage].completed = Math.max(state.basicsProgress[bw.stage].completed, breakdown.masteredCount);
        }
        app.saveStats();

        // Also advance crown progress on the skill tree so mastering basics earns crowns & badges
        if (typeof SkillTreeEngine !== 'undefined' && SkillTreeEngine.recordLessonComplete) {
            try {
                SkillTreeEngine.recordLessonComplete('basics', state.lastLessonPerfect);
            } catch(e) {}
        }

        setTimeout(() => app.fireConfetti(), 200);

        const footer = document.getElementById('lesson-footer');
        if (footer) footer.classList.add('hidden');

        const bar = document.getElementById('lesson-progress-bar');
        if (bar) bar.style.width = '100%';

        const pctMastered = breakdown.total > 0 ? Math.round((breakdown.masteredCount / breakdown.total) * 100) : 0;

        area.innerHTML = `
            <div class="w-full max-w-sm flex flex-col items-center gap-4 text-center fade-in py-4">
                <div class="w-20 h-20 rounded-3xl ${bMode === 'hard' ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-300 border-orange-200 dark:border-orange-800' : 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'} flex items-center justify-center text-4xl shadow-md border-2 animate-bounce">
                    ${bMode === 'hard' ? '🔥' : (bMode === 'mastery' ? '🧠' : '🌱')}
                </div>

                <div>
                    <h2 class="text-2xl font-black text-slate-800 dark:text-white">
                        ${isSrToEn ? 'Odlično odrađeno!' : 'Great Job!'}
                    </h2>
                    <p class="text-xs font-bold text-slate-400 dark:text-slate-500 mt-1">
                        Osnove • ${stageTitle}${bMode === 'hard' ? ' • Hard Mode' : (bMode === 'mastery' ? ' • Smart Mix' : '')}
                    </p>
                </div>

                <div class="w-full bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border-2 border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-2.5">
                    <div class="flex justify-between items-center text-xs font-black text-slate-600 dark:text-slate-300">
                        <span>${bMode === 'standard' ? (isSrToEn ? `Nivo ${bw.page + 1} od ${bw.totalPages}` : `Level ${bw.page + 1} of ${bw.totalPages}`) : (isSrToEn ? 'Pametna rotacija reči' : 'Smart Mastery Pool')}</span>
                        <span class="text-emerald-600 dark:text-emerald-400 font-bold">${breakdown.masteredCount}/${breakdown.total} ${isSrToEn ? 'savladano' : 'mastered'} (${pctMastered}%)</span>
                    </div>
                    <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500" style="width: ${bMode === 'standard' ? Math.max(pctMastered, ((bw.page + 1) / bw.totalPages) * 100) : pctMastered}%"></div>
                    </div>
                    <div class="flex justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-1">
                        <span>🟢 ${breakdown.masteredCount} ${isSrToEn ? 'Savladano' : 'Mastered'}</span>
                        <span>🟡 ${breakdown.needsPracticeCount} ${isSrToEn ? 'Za vežbu' : 'Needs Practice'}</span>
                        <span>⚪ ${breakdown.unseenCount} ${isSrToEn ? 'Novo' : 'Unseen'}</span>
                    </div>
                </div>

                <div class="w-full flex flex-col gap-2.5 mt-1">
                    ${bMode === 'standard' && hasNext ? `
                        <button onclick="app.basicsWorkoutNext()" class="w-full py-3.5 px-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>➡️</span>
                            <span>${isSrToEn ? `Sledećih 10 lekcija (Nivo ${bw.page + 2})` : `Next 10 Lessons (Level ${bw.page + 2})`}</span>
                        </button>
                    ` : `
                        <button onclick="app.startBasicsLesson('${bw.stage}', -1, '${bMode === 'hard' ? 'hard' : 'mastery'}')" class="w-full py-3.5 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(67,56,202)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>🧠</span>
                            <span>${isSrToEn ? 'Još 10 Novih / Slabih Reči' : 'Next 10 Unseen / Weak Words'}</span>
                        </button>
                    `}

                    ${bMode === 'standard' ? `
                        <button onclick="app.startBasicsLesson('${bw.stage}', -1, 'mastery')" class="w-full py-3 px-4 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/40 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border-2 border-indigo-200 dark:border-indigo-800/60 font-black text-xs uppercase tracking-wide transition-all flex items-center justify-center gap-2 cursor-pointer">
                            <span>🧠</span>
                            <span>${isSrToEn ? 'Pametno Ponavljanje (Preskoči naučeno)' : 'Smart Mix (Skip Mastered)'}</span>
                        </button>
                    ` : ''}

                    ${breakdown.allMastered ? `
                        <button onclick="app.startBasicsLesson('${bw.stage}', -1, 'hard')" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black text-xs uppercase tracking-wide shadow-[0_3px_0_rgb(154,52,18)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer">
                            <span>🔥</span>
                            <span>${isSrToEn ? 'Hard Mode (Aktivno pisanje bez pomoći)' : 'Hard Mode (Active Recall Unlocked!)'}</span>
                        </button>
                    ` : `
                        <div class="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            🔒 ${isSrToEn ? `Hard Mode se otključava na 250/250 (${breakdown.masteredCount}/250)` : `Hard Mode unlocks at 250/250 mastery (${breakdown.masteredCount}/250)`}
                        </div>
                    `}

                    ${bMode === 'standard' ? `
                        <div class="flex gap-2">
                            <button onclick="app.basicsWorkoutPrev()" ${!hasPrev ? 'disabled' : ''} class="flex-1 py-2.5 px-3 rounded-xl ${hasPrev ? 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer' : 'bg-slate-50 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 cursor-not-allowed opacity-50'} border border-slate-200 dark:border-slate-700 font-black text-[11px] uppercase tracking-wide transition-all flex items-center justify-center gap-1">
                                <span>⬅️</span>
                                <span>${isSrToEn ? 'Prethodnih 10' : 'Prev 10'}</span>
                            </button>
                            <button onclick="app.startBasicsLesson('${bw.stage}', ${bw.page}, 'standard')" class="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-black text-[11px] uppercase tracking-wide transition-all flex items-center justify-center gap-1 cursor-pointer">
                                <span>🔁</span>
                                <span>${isSrToEn ? 'Ponovi Nivo' : 'Replay Level'}</span>
                            </button>
                        </div>
                    ` : ''}

                    <button onclick="app.endBasicsWorkout()" class="w-full mt-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-black text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm">
                        <span>🏠</span>
                        <span>${isSrToEn ? 'Završi i vrati se na stablo' : 'Finish & Return to Tree'}</span>
                    </button>
                </div>
            </div>
        `;
    },
    startPractice: async () => {
        const unlockedSkills = SKILL_TREE.filter(s => SkillTreeEngine.isUnlocked(s.id) && SkillTreeEngine.getCrownLevel(s.id) >= 1);
        if (unlockedSkills.length === 0) {
            app.showToast('ZavrÅ¡i bar jednu lekciju prvo! / Complete at least one lesson first!', 'error');
            return;
        }
        
        try {
            const unlockedCategories = unlockedSkills.map(s => s.category);
            ACTIVE_LESSON = await window.QuestionEngine.generatePracticeLesson(unlockedCategories, window.appDb, state.mistakeLog, 10);
            
            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                app.showToast('Nema reÄi za veÅ¾bu.', 'error');
                return;
            }
            state.currentLevelKey = 'PRACTICE';
            state.currentSkillId = unlockedSkills[0].id;
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (e) {
            console.error('Error starting practice:', e);
            app.navigate('home');
        }
    },
    startDailyPractice: async () => {
        try {
            const unlockedSkills = SKILL_TREE.filter(s => window.SkillTreeEngine && window.SkillTreeEngine.isUnlocked(s.id));
            if (unlockedSkills.length > 0) {
                // Pick first skill that is not maxed out (crown < 5) or first unlocked
                const activeSkill = unlockedSkills.find(s => window.SkillTreeEngine.getCrownLevel(s.id) < 5) || unlockedSkills[0];
                await app.startSkillLesson(activeSkill.id);
            } else {
                app.navigate('home');
            }
        } catch (err) {
            console.error('Error starting daily practice:', err);
            app.navigate('home');
        }
    },
    setMistakesFilter: (filter) => {
        state._mistakesFilter = filter;
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        app.renderMistakes();
    },
    renderMistakes: async () => {
        const listEl = document.getElementById('mistakes-list');
        const emptyEl = document.getElementById('mistakes-empty-state');
        const btnEl = document.getElementById('mistakes-review-btn');
        const badgeEl = document.getElementById('mistakes-count-badge');
        
        if (!listEl) return;
        listEl.innerHTML = '';
        if (window.SrsEngine && typeof window.SrsEngine.renderCustomDecks === 'function') {
            window.SrsEngine.renderCustomDecks();
        }
        
        if (!state.mistakeLog) state.mistakeLog = {};
        if (!state.srsData) state.srsData = {};
        
        // Gather all active word IDs tracked in either mistakeLog or srsData
        const allIdsSet = new Set([
            ...Object.keys(state.mistakeLog),
            ...Object.keys(state.srsData)
        ]);
        const allIds = Array.from(allIdsSet);
        
        if (allIds.length === 0) {
            if (emptyEl) emptyEl.classList.remove('hidden');
            if (btnEl) btnEl.classList.add('hidden');
            const dueStat = document.getElementById('srs-stat-due');
            const retStat = document.getElementById('srs-stat-retention');
            const mastStat = document.getElementById('srs-stat-mastered');
            if (dueStat) dueStat.textContent = '0';
            if (retStat) retStat.textContent = '100%';
            if (mastStat) mastStat.textContent = '0';
            ['all', 'due', 'learning', 'mastered'].forEach(f => {
                const el = document.getElementById(`srs-chip-${f}-count`);
                if (el) el.textContent = '0';
            });
            return;
        }
        
        if (emptyEl) emptyEl.classList.add('hidden');
        if (btnEl) btnEl.classList.remove('hidden');
        
        // Compute live SM-2 metrics for all tracked words
        const todayStr = new Date().toISOString().split('T')[0];
        let dueCount = 0;
        let learningCount = 0;
        let masteredCount = 0;
        let totalRetention = 0;
        
        const cardMetadata = {};
        for (const id of allIds) {
            const rec = window.SrsEngine ? window.SrsEngine.getWordRecord(id) : { repetitions: 0, interval: 1, strength: 30 };
            const retention = window.SrsEngine ? window.SrsEngine.getRetentionScore(rec) : (rec.strength || 30);
            const stage = window.SrsEngine ? window.SrsEngine.getCardStage(rec) : ((rec.nextReview && rec.nextReview <= todayStr) ? 'critical' : 'learning');
            const timing = window.SrsEngine ? window.SrsEngine.getTimeUntilReview(rec) : 'Danas!';
            
            cardMetadata[id] = { rec, retention, stage, timing };
            totalRetention += retention;
            
            if (stage === 'critical') dueCount++;
            else if (stage === 'mastered') masteredCount++;
            else learningCount++;
        }
        
        // Update header banner
        const avgRetention = Math.round(totalRetention / allIds.length);
        const dueStat = document.getElementById('srs-stat-due');
        const retStat = document.getElementById('srs-stat-retention');
        const mastStat = document.getElementById('srs-stat-mastered');
        if (dueStat) dueStat.textContent = dueCount;
        if (retStat) retStat.textContent = `${avgRetention}%`;
        if (mastStat) mastStat.textContent = masteredCount;
        
        // Update chip counters
        const cAll = document.getElementById('srs-chip-all-count');
        const cDue = document.getElementById('srs-chip-due-count');
        const cLearn = document.getElementById('srs-chip-learning-count');
        const cMast = document.getElementById('srs-chip-mastered-count');
        if (cAll) cAll.textContent = allIds.length;
        if (cDue) cDue.textContent = dueCount;
        if (cLearn) cLearn.textContent = learningCount;
        if (cMast) cMast.textContent = masteredCount;
        if (badgeEl) badgeEl.textContent = dueCount > 0 ? dueCount : allIds.length;
        
        // Active filter
        const filter = state._mistakesFilter || 'all';
        ['all', 'due', 'learning', 'mastered'].forEach(f => {
            const btn = document.getElementById(`srs-filter-${f}`);
            if (btn) {
                if (f === filter) {
                    btn.className = 'category-chip px-3 py-1.5 rounded-xl text-xs font-black transition-all bg-blue-600 text-white shadow-sm shadow-blue-500/20 active:scale-95';
                } else {
                    btn.className = 'category-chip px-3 py-1.5 rounded-xl text-xs font-black transition-all bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 active:scale-95';
                }
            }
        });
        
        // Filter and sort items by True SM-2 Urgency:
        // Overdue/due first, then lowest retention, then highest mistake weight
        let filteredIds = allIds.filter(id => {
            if (filter === 'all') return true;
            if (filter === 'due') return cardMetadata[id].stage === 'critical';
            if (filter === 'learning') return cardMetadata[id].stage === 'learning';
            if (filter === 'mastered') return cardMetadata[id].stage === 'mastered';
            return true;
        });
        
        filteredIds.sort((a, b) => {
            const metaA = cardMetadata[a];
            const metaB = cardMetadata[b];
            const isCritA = metaA.stage === 'critical' ? 1 : 0;
            const isCritB = metaB.stage === 'critical' ? 1 : 0;
            if (isCritA !== isCritB) return isCritB - isCritA;
            if (metaA.retention !== metaB.retention) return metaA.retention - metaB.retention;
            const wA = state.mistakeLog[a] || 0;
            const wB = state.mistakeLog[b] || 0;
            return wB - wA;
        });
        
        const displayIds = filteredIds.slice(0, 50);
        
        if (displayIds.length === 0) {
            listEl.innerHTML = `
                <div class="text-center py-8 text-slate-400 dark:text-slate-500 text-sm font-medium">
                    Nema reči u ovoj kategoriji.
                </div>
            `;
            return;
        }
        
        for (const id of displayIds) {
            const word = await window.appDb.getWord(id);
            if (!word) continue;
            
            const meta = cardMetadata[id];
            const isToEn = state.settings.learningDirection === 'sr_to_en';
            
            // Script parity for Serbian text
            const srDisplay = (state.settings.script === 'cyrillic' && word.sr_cyr)
                ? word.sr_cyr
                : (word.sr_lat || word.sr || '');
            const primary = isToEn ? word.en : srDisplay;
            const secondary = isToEn ? srDisplay : word.en;
            
            const retention = meta.retention;
            const timing = meta.timing;
            const stage = meta.stage;
            
            // Color coding based on retention
            let barColor = 'bg-red-500';
            let stageBadge = 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800';
            let stageText = `🔴 ${timing}`;
            if (stage === 'mastered') {
                barColor = 'bg-emerald-500';
                stageBadge = 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800';
                stageText = `🟢 Savladano (${meta.rec.interval || 14}d)`;
            } else if (stage === 'learning') {
                barColor = 'bg-amber-500';
                stageBadge = 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-800';
                stageText = `🟡 ${timing}`;
            }
            
            const phoneticStr = word.phonetic ? `• [${word.phonetic}]` : '';
            const posStr = word.pos ? `<span class="uppercase tracking-wider font-extrabold text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">${word.pos}</span>` : '';
            const audioWord = (word.sr_lat || word.sr || '').replace(/'/g, "\\'");
            
            const item = document.createElement('div');
            item.className = 'bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border-2 border-slate-100 dark:border-slate-700 flex flex-col gap-3 transition-all hover:border-blue-200 dark:hover:border-blue-800';
            
            item.innerHTML = `
                <div class="flex items-start justify-between gap-3">
                    <div class="space-y-0.5">
                        <div class="flex items-center gap-2">
                            <h4 class="font-black text-slate-800 dark:text-white text-base">${primary}</h4>
                            <button onclick="event.stopPropagation(); app.speakPhrase('${audioWord}', 'sr-RS'); if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');" class="w-7 h-7 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/60 active:scale-95 transition-all flex items-center justify-center text-xs" title="Izgovor">
                                🔊
                            </button>
                        </div>
                        <p class="text-slate-500 dark:text-slate-400 text-xs font-medium">${secondary} <span class="text-slate-400 text-[10px] font-normal">${phoneticStr}</span></p>
                    </div>
                    <div class="flex flex-col items-end gap-1.5">
                        <span class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg ${stageBadge}">
                            ${stageText}
                        </span>
                        <div class="flex items-center gap-1.5">
                            ${posStr}
                            <button onclick="app.toggleFlashcard('${id}'); setTimeout(() => app.renderMistakes(), 100);" class="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors px-1" title="Ukloni iz grešaka">✖</button>
                        </div>
                    </div>
                </div>
                
                <!-- Retention Progress Bar & Ease Factor -->
                <div class="pt-2 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-3 text-[10px] text-slate-400 font-bold">
                    <div class="flex items-center gap-2 flex-1">
                        <span>Pamćenje:</span>
                        <div class="flex-1 max-w-[120px] bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                            <div class="${barColor} h-full rounded-full transition-all duration-300" style="width: ${retention}%"></div>
                        </div>
                        <span class="text-slate-600 dark:text-slate-300 font-extrabold">${retention}%</span>
                    </div>
                    <div class="flex items-center gap-2 text-slate-400">
                        <span>Faza: <strong class="text-slate-600 dark:text-slate-300">${meta.rec.repetitions || 0}</strong></span>
                        <span>EF: <strong class="text-slate-600 dark:text-slate-300">${meta.rec.easeFactor || 2.5}</strong></span>
                    </div>
                </div>
            `;
            listEl.appendChild(item);
        }
    },
    startMistakeReview: async () => {
        const mistakeIds = Object.keys(state.mistakeLog || {});
        const srsKeys = (state.srsData) ? Object.keys(state.srsData) : [];
        if (mistakeIds.length === 0 && srsKeys.length === 0) return;
        
        try {
            ACTIVE_LESSON = await window.QuestionEngine.generateMistakeReviewLesson(window.appDb, state.mistakeLog, 10);
            
            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                app.showToast('Nema reči za ponavljanje / No words due for review.', 'info');
                return;
            }
            state.currentLevelKey = 'PRACTICE';
            state.currentSkillId = 'mistakes'; // Special flag
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (e) {
            console.error('Error starting mistake review:', e);
            app.navigate('mistakes');
        }
    },
    formatQuestionText: (text) => {
        if (!text) return '';
        if (typeof GrammarEngine !== 'undefined' && GrammarEngine.wrapInteractiveWords) {
            return GrammarEngine.wrapInteractiveWords(text);
        }
        return text;
    },
    getActiveQuestion: () => (ACTIVE_LESSON && ACTIVE_LESSON[state.currentLessonIndex]) ? ACTIVE_LESSON[state.currentLessonIndex] : null,
    renderQuestion: () => {
        if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
        if (typeof GrammarEngine !== 'undefined') {
            if (GrammarEngine.setAnswered) GrammarEngine.setAnswered(false);
            if (GrammarEngine.hideTooltip) GrammarEngine.hideTooltip();
        }
        if (window.HintEngine && typeof window.HintEngine.resetQuestionHint === 'function') {
            window.HintEngine.resetQuestionHint(null);
        }
        if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
            alert("Lesson data missing. Returning to home.");
            app.navigate('home');
            return;
        }

        state.currentLessonIndex = Number(state.currentLessonIndex) || 0;
        if (state.currentLessonIndex < 0) state.currentLessonIndex = 0;
        if (state.currentLessonIndex >= ACTIVE_LESSON.length) state.currentLessonIndex = 0;

        const l = ACTIVE_LESSON[state.currentLessonIndex];
        const area = document.getElementById('lesson-content-area');
        document.getElementById('lesson-progress-bar').style.width = `${(state.currentLessonIndex / ACTIVE_LESSON.length) * 100}%`;

        // Reset UI state for new question
        const footer = document.getElementById('lesson-footer');
        if (footer) footer.classList.remove('hidden');
        const actionRow = document.getElementById('lesson-action-row');
        if (actionRow) actionRow.classList.remove('hidden');
        document.getElementById('check-btn').classList.remove('hidden');
        document.getElementById('next-btn').classList.add('hidden');
        document.getElementById('feedback-area').classList.add('hidden');

        // Reset button state
        document.getElementById('check-btn').disabled = true;
        document.getElementById('check-btn').classList.replace('bg-blue-500', 'bg-slate-200');
        document.getElementById('check-btn').classList.replace('text-white', 'text-slate-400');

        state.userSelection = null;

        if (window.HealthEngine && typeof window.HealthEngine.onQuestionShown === 'function') {
            window.HealthEngine.onQuestionShown(l, state.lessonMode);
        }

        if (state.cantSpeak && (l.type === 'speaking' || l.type === 'spelling_voice')) {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            state.userSelection = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
            setTimeout(() => app.checkAnswer(), 50);
            return;
        }

        if (l.type === 'speaking') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            // Note: The UI shows the source word to the user, and they must speak the TARGET translation.
            const speakQuestion = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const speakCorrect = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
            const targetLang = (isSrToEn && l.targetLang_rev) ? l.targetLang_rev : l.targetLang;
            
            // Format question text nicely
            const qParts = speakQuestion.split('\n');
            const qHeader = qParts[0];
            const qWord = qParts[1] || '';
            const qSub = qParts[2] || '';
            
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';

            area.innerHTML = `
                <div class="text-center w-full max-w-xs">
                    ${workoutBadge}
                    ${contextHint}
                    <h2 class="text-lg font-bold text-slate-500 dark:text-slate-400 mb-2">${qHeader}</h2>
                    <div class="text-2xl font-black text-slate-800 dark:text-white mb-6">${app.formatQuestionText(qWord)}</div>
                    
                    <div class="flex flex-col items-center gap-4">
                        <button id="mic-btn" onclick="app.startMicRecognition('${targetLang}')" class="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900 border-4 border-blue-200 dark:border-blue-700 flex items-center justify-center text-4xl shadow-md transition-all active:scale-95 cursor-pointer">
                            🎙️
                        </button>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${qSub}</p>
                        
                        <div id="transcription-box" class="min-h-[80px] w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-slate-100 dark:border-slate-700 text-center flex flex-col items-center justify-center">
                            <p class="text-xs font-bold text-slate-400 uppercase mb-1 hidden" id="transcription-label">Rekli ste:</p>
                            <p id="transcription-text" class="text-lg font-black text-slate-700 dark:text-white">...</p>
                        </div>

                        <button type="button" onclick="app.skipSpeakingForSession()" class="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline flex items-center justify-center gap-1 mx-auto cursor-pointer">
                            <span>🔇</span> ${isSrToEn ? 'Ne mogu sada da pričam (Preskoči)' : "Can't speak now (Skip)"}
                        </button>
                    </div>
                </div>
            `;
        } else if (l.type === 'fill_blank') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';
            
            // Format the question: Split by \n\n to show the translation on top, and the blanked sentence below
            const parts = questionText.split('\n\n');
            const mainText = parts[0];
            const blankText = parts[1] || "";
            
            area.innerHTML = `
                ${workoutBadge}
                ${contextHint}
                <h2 class="text-xl font-black mb-2 text-slate-700 dark:text-slate-100">${app.formatQuestionText(mainText)}</h2>
                <div class="text-lg font-bold text-slate-500 mb-8">${app.formatQuestionText(blankText)}</div>
                <div class="w-full max-w-xs">
                    <input type="text" id="fill-blank-input" placeholder="Type the missing word..." 
                           autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"
                           class="w-full px-4 py-3 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-bold text-lg focus:outline-none focus:border-blue-500 transition-colors"
                           oninput="state.userSelection = this.value.trim(); if(this.value.trim().length > 0) app.enableCheckBtn(); else document.getElementById('check-btn').disabled = true;" />
                </div>
            `;
            setTimeout(() => document.getElementById('fill-blank-input').focus(), 100);

        } else if (l.type === 'word_order') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const scrambled = (isSrToEn && l.scrambled_rev) ? l.scrambled_rev : l.scrambled;
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';
            
            // We need a drop zone and a word bank
            state.userSelection = []; // it will be an array of words
            area.innerHTML = `
                ${workoutBadge}
                ${contextHint}
                <h2 class="text-xl font-black mb-8 text-slate-700 dark:text-slate-100">${app.formatQuestionText(questionText)}</h2>
                <div class="w-full max-w-md flex flex-col gap-6">
                    <div id="word-order-answer" class="min-h-[60px] p-4 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 flex flex-wrap gap-2 items-center justify-center">
                        <!-- Words move here when clicked -->
                    </div>
                    <div id="word-order-bank" class="flex flex-wrap gap-2 justify-center">
                        ${scrambled.map((w, i) => `<button id="word-tile-${i}" onclick="app.moveWordOrderTile(this, '${String(w).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;')}')" class="px-4 py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-transform">${w}</button>`).join('')}
                    </div>
                </div>
            `;
        } else if (l.type.startsWith('alphabet_')) {
            const fontClass = l.isCursive ? 'font-cursive' : '';
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const txt = {
                whichWord: isSrToEn ? 'Koja slika predstavlja ovo slovo?' : 'Which picture does this letter represent?',
                whichLetter: isSrToEn ? 'Koje slovo čuješ?' : 'Which letter do you hear?',
                sayWord: isSrToEn ? 'Izgovori reč' : 'Say the word',
                youSaid: isSrToEn ? 'Rekli ste:' : 'You said:',
                matchPairs: isSrToEn ? 'Poveži slova sa slikama' : 'Match letters to pictures'
            };
            if (l.type === 'alphabet_picture') {
                area.innerHTML = `
                    <div class="text-center w-full max-w-xs flex flex-col items-center">
                        <div class="text-[120px] leading-none text-slate-800 dark:text-white mb-2 ${fontClass}">${l.targetLetter.upper}</div>
                        <h2 class="text-sm font-bold text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-widest">${txt.whichWord}</h2>
                        <div class="grid grid-cols-2 gap-3 w-full">
                            ${l.options.map((opt, i) => `
                                <button data-option="${opt.upper}" onclick="app.selectOption(this, '${opt.upper}')" id="opt-${i}"
                                    class="option-btn p-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm text-center active:scale-95 transition-all hover:border-blue-400 flex items-center justify-center">
                                    <div class="text-6xl">${opt.emoji}</div>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            } else if (l.type === 'alphabet_listen') {
                area.innerHTML = `
                    <div class="text-center w-full max-w-xs flex flex-col items-center">
                        <div class="w-32 h-32 mb-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-7xl shadow-inner border-4 border-white dark:border-slate-800">${l.targetLetter.emoji}</div>
                        <h3 class="text-xs font-bold text-slate-500 dark:text-slate-400 mb-6 uppercase tracking-widest">${txt.whichLetter}</h3>
                        <div class="grid grid-cols-2 gap-3 w-full">
                            ${l.options.map((opt, i) => `
                                <button data-option="${opt.upper}" onclick="app.selectOption(this, '${opt.upper}')" id="opt-${i}"
                                    class="option-btn p-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm text-center active:scale-95 transition-all hover:border-blue-400 flex items-center justify-center">
                                    <div class="text-5xl font-black text-slate-800 dark:text-white ${fontClass}">${opt.upper}</div>
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
                // Play audio automatically
                setTimeout(() => app.speakPhrase(l.targetLetter.word, 'sr-RS'), 300);
            } else if (l.type === 'alphabet_voice') {
                area.innerHTML = `
                    <div class="text-center w-full max-w-xs flex flex-col items-center">
                        <div class="text-[120px] leading-none text-slate-800 dark:text-white mb-2 ${fontClass}">${l.targetLetter.upper}</div>
                        <div class="flex items-center gap-2 mb-8 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full border-2 border-slate-200 dark:border-slate-700">
                            <span class="text-2xl">${l.targetLetter.emoji}</span>
                            <span class="text-xl font-black text-slate-700 dark:text-slate-200">${l.targetLetter.word}</span>
                        </div>
                        <h2 class="text-xs font-bold text-slate-500 dark:text-slate-400 mb-4 uppercase tracking-widest">${txt.sayWord}</h2>
                        
                        <button id="mic-btn" onclick="app.startMicRecognition('sr-RS')" class="w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900 border-4 border-blue-200 dark:border-blue-700 flex items-center justify-center text-4xl shadow-md transition-all active:scale-95">
                            🎙️
                        </button>
                        
                        <div id="transcription-box" class="mt-6 min-h-[60px] w-full p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-slate-100 dark:border-slate-700 text-center flex flex-col items-center justify-center">
                            <p class="text-xs font-bold text-slate-400 uppercase mb-1 hidden" id="transcription-label">${txt.youSaid}</p>
                            <p id="transcription-text" class="text-lg font-black text-slate-700 dark:text-white">...</p>
                        </div>
                    </div>
                `;
            } else if (l.type === 'alphabet_match') {
                state.matchingState = {
                    selectedLeft: null,
                    selectedRight: null,
                    matched: 0,
                    totalPairs: l.pairsData.length
                };
                
                const leftCol = [...l.pairsData].sort(() => 0.5 - Math.random());
                const rightCol = [...l.pairsData].sort(() => 0.5 - Math.random());
                
                area.innerHTML = `
                    <h2 class="text-xl font-black mb-6 text-slate-700 dark:text-slate-100 text-center">${txt.matchPairs}</h2>
                    <div class="flex gap-4 w-full max-w-sm">
                        <div class="flex-1 flex flex-col gap-3">
                            ${leftCol.map((d, i) => `<button id="match-l-${d.upper}" onclick="app.selectMatchingPair(this, '${d.upper}', 'left')" class="w-full py-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-4xl text-slate-800 dark:text-white shadow-sm transition-all ${fontClass}">${d.upper}</button>`).join('')}
                        </div>
                        <div class="flex-1 flex flex-col gap-3">
                            ${rightCol.map((d, i) => `<button id="match-r-${d.upper}" onclick="app.selectMatchingPair(this, '${d.upper}', 'right')" class="w-full py-2 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm transition-all flex items-center justify-center"><span class="text-5xl">${d.emoji}</span></button>`).join('')}
                        </div>
                    </div>
                `;
                document.getElementById('check-btn').classList.add('hidden');
            }
        } else if (l.type === 'whiteboard') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            // Bilingual text
            const txt = {
                clear: isSrToEn ? 'Obriši' : 'Clear',
                good: isSrToEn ? 'Dobro je!' : 'I got it right!',
                bad: isSrToEn ? 'Pogrešio sam' : 'I messed up'
            };
            
            // Set up prompt and target text based on question context
            let targetText = l.target;
            let promptText = l.q;
            let subText = l.q_sub || '';
            let fontClass = l.isCursive ? 'font-cursive' : '';
            
            if (isSrToEn && l.target_rev) {
                targetText = l.target_rev;
                promptText = l.q_rev;
                subText = l.q_sub_rev || '';
            }

            // For full sentences, scale down the font size of the overlay
            let textSizeClass = targetText.length > 5 ? 'text-5xl' : 'text-[120px]';

            area.innerHTML = `
                <div class="text-center w-full max-w-sm flex flex-col items-center">
                    <h2 class="text-xl font-black text-slate-700 dark:text-slate-100 mb-1">${promptText}</h2>
                    ${subText ? `<p class="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">${subText}</p>` : ''}
                    
                    <div class="relative w-full h-64 bg-white dark:bg-slate-900 border-4 border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-sm mb-4" id="canvas-container">
                        <!-- Grid background for writing practice -->
                        <div class="absolute inset-0 flex flex-col justify-evenly pointer-events-none opacity-20">
                            <div class="w-full h-[2px] bg-blue-500 border-dashed"></div>
                            <div class="w-full h-[2px] bg-red-500"></div>
                            <div class="w-full h-[2px] bg-blue-500 border-dashed"></div>
                        </div>
                        
                        <!-- The overlay that shows the perfect text after check -->
                        <div id="whiteboard-overlay" class="absolute inset-0 flex items-center justify-center ${textSizeClass} text-center leading-tight font-black text-green-500 opacity-0 pointer-events-none transition-opacity duration-700 ${fontClass} drop-shadow-md px-4" style="z-index: 10;">
                            ${targetText}
                        </div>
                        <canvas id="drawing-canvas" class="w-full h-full cursor-crosshair touch-none" style="z-index: 5; position: relative;"></canvas>
                    </div>
                    
                    <button id="clear-canvas-btn" onclick="app.clearCanvas()" class="px-6 py-2 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-slate-600 dark:text-slate-300 font-bold active:scale-95 mb-4 shadow-sm transition-transform">${txt.clear}</button>
                    
                    <div id="self-grade-btns" class="hidden w-full gap-4">
                        <button onclick="app.selfGradeWhiteboard(true)" class="flex-1 py-4 bg-green-500 text-white rounded-xl font-black text-lg active:scale-95 shadow-lg flex justify-center items-center gap-2">🟢 ${txt.good}</button>
                        <button onclick="app.selfGradeWhiteboard(false)" class="flex-1 py-4 bg-red-500 text-white rounded-xl font-black text-lg active:scale-95 shadow-lg flex justify-center items-center gap-2">🔴 ${txt.bad}</button>
                    </div>
                </div>
            `;
            
            // Auto-enable check button because user might not draw anything or we just trust them to hit check when ready
            app.enableCheckBtn();
            
            // Play audio if provided
            if (l.audioWord) {
                 setTimeout(() => app.speakPhrase(l.audioWord, l.audioLang), 300);
            }
            
            // Init canvas
            setTimeout(() => app.initCanvas(), 50);
        } else if (l.type === 'hangman') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const correctText = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
            // Clean non-letter characters (strip punctuation like ? ! . , so only spellable letters get blank slots)
            const cleanTarget = (correctText || '').replace(/[^a-zA-ZčćžšđČĆŽŠĐ\s]/g, '').replace(/\s+/g, ' ').trim();
            
            state.hangmanState = {
                target: cleanTarget.toUpperCase(),
                guesses: [],
                mistakes: 0
            };

            const keyboard = "QWERTYUIOPASDFGHJKLZXCVBNMČĆŽŠĐ".split('');
            // Only show Serbian letters if learning Serbian
            const keys = (isSrToEn) ? "QWERTYUIOPASDFGHJKLZXCVBNM".split('') : keyboard;
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';

            area.innerHTML = `
                ${workoutBadge}
                ${contextHint}
                <h2 class="text-xl font-black mb-4 text-slate-700 dark:text-slate-100">${app.formatQuestionText(questionText)}</h2>
                <div class="w-full max-w-sm flex flex-col gap-6 items-center">
                    <div id="hangman-figure" class="text-4xl h-16 flex items-center justify-center font-black text-red-500"></div>
                    <div id="hangman-word" class="flex gap-2 flex-wrap justify-center font-black text-2xl text-slate-800 dark:text-slate-100">
                        ${state.hangmanState.target.split('').map(char => char === ' ' ? '<span class="w-4"></span>' : `<span class="border-b-4 border-slate-400 w-8 text-center uppercase hangman-letter" data-char="${char}">_</span>`).join('')}
                    </div>
                    <div class="flex flex-wrap justify-center gap-2 mt-4" id="hangman-keyboard">
                        ${keys.map(k => `<button onclick="app.guessHangmanLetter(this, '${k}')" class="w-10 h-12 bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-lg font-black text-slate-700 dark:text-slate-200 active:scale-95 transition-transform uppercase">${k}</button>`).join('')}
                    </div>
                </div>
            `;
            // Auto-enable check button because hangman doesn't use the check button, it auto-checks
            document.getElementById('check-btn').classList.add('hidden');
        } else if (l.type === 'matching_pairs') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            
            state.matchingState = {
                selectedLeft: null,
                selectedRight: null,
                matched: 0,
                totalPairs: l.pairs
            };

            const isLongTile = [...(l.leftCol || []), ...(l.rightCol || [])].some(item => String(item.text || '').length > 20);
            const tileClass = isLongTile
                ? 'p-2.5 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-bold text-xs leading-snug text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-all text-center break-words'
                : 'p-4 bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl font-bold text-sm text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-all text-center break-words';

            area.innerHTML = `
                <h2 class="text-xl font-black mb-6 text-slate-700 dark:text-slate-100">${questionText}</h2>
                <div class="flex gap-3 w-full max-w-sm">
                    <div class="flex flex-col gap-3 w-1/2">
                        ${l.leftCol.map(item => `<button id="match-l-${item.id}" onclick="app.selectMatchingPair(this, '${item.id}', 'left')" class="${tileClass}">${item.text}</button>`).join('')}
                    </div>
                    <div class="flex flex-col gap-3 w-1/2">
                        ${l.rightCol.map(item => `<button id="match-r-${item.id}" onclick="app.selectMatchingPair(this, '${item.id}', 'right')" class="${tileClass}">${item.text}</button>`).join('')}
                    </div>
                </div>
            `;
            document.getElementById('check-btn').classList.add('hidden'); // auto-checks
        } else if (l.type === 'picture_choice') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const rawQuestion = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const cleanQuestion = String(rawQuestion || '')
                .replace(/^(?:What is|Šta je)\s+"([^"]+)"\??$/i, '$1')
                .replace(/^"|"$/g, '')
                .trim();
            const optionsArray = (isSrToEn && l.options_rev) ? l.options_rev : l.options;
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';

            area.innerHTML = `
                <div class="text-center w-full max-w-sm">
                    ${workoutBadge}
                    ${contextHint}
                    <p class="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">Which picture is...</p>
                    <h2 class="text-2xl font-black mb-8 text-slate-800 dark:text-white">"${app.formatQuestionText(cleanQuestion)}"</h2>
                    <div class="grid grid-cols-2 gap-4">
                        ${optionsArray.map(opt => {
                            const safeOptAttr = String(opt.text).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
                            const safeOptJs = String(opt.text).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                            return `
                            <button data-option="${safeOptAttr}" onclick="app.selectOption(this, '${safeOptJs}')" 
                                class="option-btn flex flex-col items-center justify-center gap-2 p-6 bg-white dark:bg-slate-800 border-3 border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm active:scale-95 transition-all hover:border-blue-400 dark:hover:border-blue-500">
                                <span class="text-5xl">${opt.emoji}</span>
                                <span class="text-xs font-bold text-slate-500 dark:text-slate-400">${opt.text}</span>
                            </button>
                        `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (l.type === 'listening') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const audioWord = (isSrToEn && l.q_audio_rev) ? l.q_audio_rev : (l.q_audio || l.correct || '');
            const audioLang = (isSrToEn && l.audioLang_rev) ? l.audioLang_rev : (l.audioLang || 'sr-RS');
            const optionsArray = (isSrToEn && l.options_rev) ? l.options_rev : l.options;

            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';

            area.innerHTML = `
                <div class="text-center w-full max-w-sm">
                    ${workoutBadge}
                    ${contextHint}
                    <p class="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-2">${isSrToEn ? 'Šta čuješ?' : 'What do you hear?'}</p>
                    <button id="listening-speaker-btn" onclick="if (app.unlockAudioContext) app.unlockAudioContext(); app.speakPhrase('${audioWord.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}', '${audioLang}'); if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');" 
                        class="w-24 h-24 mx-auto rounded-full bg-blue-100 dark:bg-blue-900/50 border-4 border-blue-200 dark:border-blue-700 flex items-center justify-center text-5xl shadow-md transition-all active:scale-90 hover:scale-105 hover:bg-blue-200 dark:hover:bg-blue-800 mb-2 cursor-pointer select-none">
                        🔊
                    </button>
                    <p id="listening-tap-hint" class="text-xs font-bold text-slate-400 dark:text-slate-500 mb-4 transition-all">
                        ${isSrToEn ? '👆 Dodirni zvučnik da čuješ' : '👆 Tap speaker to listen'}
                    </p>

                    <div class="flex items-center justify-center gap-2 mb-4">
                        <button type="button" onclick="app.revealListeningText()" class="text-xs font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 underline flex items-center justify-center gap-1 cursor-pointer">
                            <span>🔇</span> ${isSrToEn ? 'Ne mogu da slušam (Prikaži tekst)' : "Can't listen now (Show text)"}
                        </button>
                    </div>
                    <div id="listening-revealed-text" class="hidden text-sm font-black text-blue-600 dark:text-blue-400 mb-4 p-2.5 bg-blue-50 dark:bg-blue-900/30 rounded-xl border border-blue-200 dark:border-blue-800"></div>

                    <div class="grid w-full gap-3">
                        ${optionsArray.map(o => {
                            const safeOptAttr = String(o).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
                            const safeOptJs = String(o).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                            return `<button data-option="${safeOptAttr}" onclick="app.selectOption(this, '${safeOptJs}')" class="option-btn py-3 rounded-xl border-2 font-black text-xs text-slate-700 border-slate-200 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800">${o}</button>`;
                        }).join('')}
                    </div>
                </div>
            `;

            // Auto-trigger audio on question load
            setTimeout(() => {
                try {
                    app.speakPhrase(audioWord, audioLang);
                } catch(e) {}
            }, 300);
        } else if (l.type === 'dialogue') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const npcMsg = (isSrToEn && l.npcMessage_rev) ? l.npcMessage_rev : l.npcMessage;
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const optionsArray = (isSrToEn && l.options_rev) ? l.options_rev : l.options;

            area.innerHTML = `
                <div class="w-full max-w-sm flex flex-col gap-4">
                    <!-- NPC Chat Bubble -->
                    <div class="flex items-start gap-3">
                        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-black text-sm shadow-md flex-shrink-0">AI</div>
                        <div class="bg-slate-100 dark:bg-slate-800 rounded-2xl rounded-tl-md p-4 max-w-[80%] shadow-sm">
                            <p class="font-bold text-slate-700 dark:text-slate-200 text-sm">${npcMsg}</p>
                        </div>
                    </div>

                    <!-- Question Prompt -->
                    <p class="text-sm font-bold text-slate-400 dark:text-slate-500 text-center uppercase tracking-widest mt-2">${questionText}</p>

                    <!-- Reply Options -->
                    <div class="grid w-full gap-3 mt-2">
                        ${optionsArray.map(o => {
                            const safeOptAttr = String(o).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
                            const safeOptJs = String(o).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                            return `
                            <button data-option="${safeOptAttr}" onclick="app.selectOption(this, '${safeOptJs}')" 
                                class="option-btn py-3 px-4 rounded-2xl border-2 font-bold text-xs text-left text-slate-700 border-slate-200 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800 transition-all">
                                💬 ${o}
                            </button>
                        `;
                        }).join('')}
                    </div>
                </div>
            `;
        } else if (l.type === 'spelling_voice') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const speakQuestion = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const correctText = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
            const targetLang = (isSrToEn && l.targetLang_rev) ? l.targetLang_rev : l.targetLang;
            
            const qParts = speakQuestion.split('\n');
            const qHeader = qParts[0];
            const qWord = qParts[1] || '';
            const qSub = qParts[2] || '';

            // Build letter display
            const letters = correctText.split('');
            const letterDisplay = letters.map((ch, i) => `<span class="inline-block w-8 h-10 mx-0.5 border-b-4 border-slate-300 dark:border-slate-600 text-center text-xl font-black text-transparent spelling-letter" data-idx="${i}">${ch}</span>`).join('');

            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';

            area.innerHTML = `
                <div class="text-center w-full max-w-xs">
                    ${workoutBadge}
                    <h2 class="text-lg font-bold text-slate-500 dark:text-slate-400 mb-2">${qHeader}</h2>
                    <div class="text-2xl font-black text-slate-800 dark:text-white mb-4">${qWord}</div>
                    
                    <div class="flex flex-wrap justify-center mb-6" id="spelling-letter-display">
                        ${letterDisplay}
                    </div>

                    <div class="flex flex-col items-center gap-4">
                        <button id="mic-btn" onclick="app.startMicRecognition('${targetLang}')" class="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900 border-4 border-blue-200 dark:border-blue-700 flex items-center justify-center text-3xl shadow-md transition-all active:scale-95">
                            \u{1F3A4}
                        </button>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">${qSub}</p>
                        
                        <div id="transcription-box" class="min-h-[60px] w-full p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border-2 border-slate-100 dark:border-slate-700 text-center flex flex-col items-center justify-center">
                            <p class="text-xs font-bold text-slate-400 uppercase mb-1 hidden" id="transcription-label">You said:</p>
                            <p id="transcription-text" class="text-lg font-black text-slate-700 dark:text-white">...</p>
                        </div>

                        <button onclick="app.playSpelledOut('${correctText.replace(/'/g, "\\'")}', '${targetLang}')" class="px-4 py-2 bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 rounded-xl text-xs font-bold border-2 border-amber-200 dark:border-amber-700 active:scale-95 transition-transform">
                            \u{1F50A} Hear Spelling
                        </button>
                    </div>
                </div>
            `;
        } else if (l.type === 'drag_punctuation') {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const sentence = (isSrToEn && l.sentence_rev) ? l.sentence_rev : l.sentence;
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const marks = (isSrToEn && l.marks_rev) ? l.marks_rev : l.marks;
            
            // Available punctuation marks to drag
            const allPunc = ['.', '?', '!', ',', ':', ';'];
            // Include marks that are correct + some distractors
            const distractors = allPunc.filter(p => !marks.includes(p)).slice(0, 2);
            const puncBank = QuestionEngine.shuffle([...marks, ...distractors]);

            // Build the sentence with clickable slots
            let slotIndex = 0;
            const sentenceHtml = sentence.replace(/<span class="punc-slot[^"]*"><\/span>/g, () => {
                const idx = slotIndex++;
                return `<span class="punc-slot inline-block w-8 h-8 mx-1 border-b-2 border-dashed border-blue-400 dark:border-blue-500 text-center text-lg font-black text-blue-600 dark:text-blue-400 cursor-pointer rounded bg-blue-50 dark:bg-blue-900/30 align-bottom" data-slot="${idx}" onclick="app.placePunctuation(${idx})"></span>`;
            });

            state.puncState = {
                selectedMark: null,
                placed: new Array(marks.length).fill(''),
                correct: marks
            };

            area.innerHTML = `
                <div class="text-center w-full max-w-sm">
                    <h2 class="text-lg font-black mb-2 text-slate-700 dark:text-slate-100">${questionText}</h2>
                    <p class="text-xs text-slate-400 dark:text-slate-500 mb-6">Tap a mark, then tap the slot</p>
                    
                    <div class="text-xl font-bold text-slate-800 dark:text-white leading-relaxed mb-8 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border-2 border-slate-100 dark:border-slate-700" id="punc-sentence">
                        ${sentenceHtml}
                    </div>
                    
                    <div class="flex flex-wrap gap-3 justify-center" id="punc-bank">
                        ${puncBank.map((p, i) => `<button id="punc-mark-${i}" onclick="app.selectPuncMark(this, '${p}')" class="w-14 h-14 bg-white dark:bg-slate-800 border-3 border-slate-200 dark:border-slate-700 rounded-2xl font-black text-2xl text-slate-700 dark:text-slate-200 shadow-sm active:scale-95 transition-all hover:border-blue-400">${p}</button>`).join('')}
                    </div>
                </div>
            `;
        } else {
            // Apply bidirectional learning for standard questions (multiple_choice)
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const questionText = (isSrToEn && l.q_rev) ? l.q_rev : l.q;
            const optionsArray = (isSrToEn && l.options_rev) ? l.options_rev : l.options;
            const workoutBadge = (typeof app.getWorkoutBadgeHtml === 'function') ? app.getWorkoutBadgeHtml(isSrToEn) : '';
            const contextHint = (typeof app.getContextHintHtml === 'function') ? app.getContextHintHtml(l, isSrToEn) : '';

            area.innerHTML = `${workoutBadge}${contextHint}<h2 class="text-xl font-black mb-8 text-slate-700 dark:text-slate-100">${app.formatQuestionText(questionText)}</h2><div class="grid w-full max-w-xs gap-3">` +
                optionsArray.map(o => {
                    const safeOptAttr = String(o).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
                    const safeOptJs = String(o).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '&quot;');
                    return `<button data-option="${safeOptAttr}" onclick="app.selectOption(this, '${safeOptJs}')" class="option-btn py-3 rounded-xl border-2 font-black text-xs text-slate-700 border-slate-200 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-800">${o}</button>`;
                }).join('') + `</div>`;
        }
        if (window.HintEngine && typeof window.HintEngine.resetQuestionHint === 'function') {
            window.HintEngine.resetQuestionHint(l);
        }
    },
    moveWordOrderTile: (btn, word) => {
        const answerArea = document.getElementById('word-order-answer');
        const bankArea = document.getElementById('word-order-bank');
        
        if (btn.parentElement.id === 'word-order-bank') {
            // Move to answer area
            answerArea.appendChild(btn);
            state.userSelection.push(word);
        } else {
            // Move back to bank
            bankArea.appendChild(btn);
            const index = state.userSelection.indexOf(word);
            if (index > -1) {
                state.userSelection.splice(index, 1);
            }
        }
        
        // Enable check button if all words are placed (or at least one)
        if (bankArea.children.length === 0) {
            app.enableCheckBtn();
        } else {
            document.getElementById('check-btn').disabled = true;
            document.getElementById('check-btn').classList.replace('bg-blue-500', 'bg-slate-200');
            document.getElementById('check-btn').classList.replace('text-white', 'text-slate-400');
        }
    },
    guessHangmanLetter: (btn, letter) => {
        if (btn.disabled) return;
        btn.disabled = true;
        
        state.hangmanState.guesses.push(letter);
        
        const target = state.hangmanState.target;
        if (target.includes(letter)) {
            btn.classList.replace('bg-slate-100', 'bg-green-100');
            btn.classList.replace('dark:bg-slate-800', 'dark:bg-green-900');
            btn.classList.replace('text-slate-700', 'text-green-700');
            app.playSound('correct');
            
            // Update blanks
            const spans = document.querySelectorAll('.hangman-letter');
            let isComplete = true;
            let idx = 0;
            for(let i = 0; i < target.length; i++) {
                if (target[i] === ' ' || !/[A-ZČĆŽŠĐ]/.test(target[i])) continue;
                if (state.hangmanState.guesses.includes(target[i])) {
                    spans[idx].innerText = target[i];
                    spans[idx].classList.remove('border-b-4');
                } else {
                    isComplete = false;
                }
                idx++;
            }
            
            if (isComplete) {
                state.userSelection = target; // simulate correct guess
                // Mock the correct logic flow
                document.getElementById('check-btn').classList.remove('hidden');
                document.getElementById('check-btn').disabled = false;
                app.checkAnswer(); // Trigger grade
            }
        } else {
            btn.classList.replace('bg-slate-100', 'bg-red-100');
            btn.classList.replace('dark:bg-slate-800', 'dark:bg-red-900');
            btn.classList.replace('text-slate-700', 'text-red-700');
            app.playSound('incorrect');
            
            state.hangmanState.mistakes++;
            
            const figure = document.getElementById('hangman-figure');
            const parts = ["O", "O<br/>|", "O<br/>/|", "O<br/>/|\\", "O<br/>/|\\<br/>/", "O<br/>/|\\<br/>/ \\"];
            figure.innerHTML = parts[state.hangmanState.mistakes - 1] || "💀";
            
            if (state.hangmanState.mistakes >= 6) {
                state.userSelection = "FAILED"; 
                document.getElementById('check-btn').classList.remove('hidden');
                document.getElementById('check-btn').disabled = false;
                app.checkAnswer(); // Trigger grade (will fail)
            }
        }
    },
    // --- ACCESSIBILITY & QUIET-MODE SAFETY VALVES ---
    skipSpeakingForSession: () => {
        if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
        state.cantSpeak = true;
        const isSr = state.settings.learningDirection === 'sr_to_en';
        app.showToast(isSr ? 'Govorne vežbe isključene za ovu sesiju.' : 'Speaking exercises skipped for this session.', 'info');
        const l = ACTIVE_LESSON[state.currentLessonIndex];
        if (l) {
            state.userSelection = (isSr && l.correct_rev) ? l.correct_rev : l.correct;
            app.checkAnswer();
        }
    },
    revealListeningText: () => {
        state.cantListen = true;
        const l = ACTIVE_LESSON[state.currentLessonIndex];
        if (!l) return;
        const isSr = state.settings.learningDirection === 'sr_to_en';
        const audioWord = (isSr && l.q_audio_rev) ? l.q_audio_rev : (l.q_audio || l.correct || '');
        const box = document.getElementById('listening-revealed-text');
        if (box) {
            box.innerHTML = `<span>💡 ${isSr ? 'Reč koju čujete:' : 'Word you hear:'} <b class="underline">"${audioWord}"</b></span>`;
            box.classList.remove('hidden');
        }
    },
    // --- PUNCTUATION DRAG & DROP HELPERS ---
    selectPuncMark: (btn, mark) => {
        // Deselect all
        document.querySelectorAll('#punc-bank button').forEach(b => {
            b.classList.remove('border-blue-500', 'bg-blue-100', 'dark:bg-blue-900', 'ring-2', 'ring-blue-400');
            b.classList.add('border-slate-200', 'dark:border-slate-700');
        });
        // Select this one
        btn.classList.remove('border-slate-200', 'dark:border-slate-700');
        btn.classList.add('border-blue-500', 'bg-blue-100', 'dark:bg-blue-900', 'ring-2', 'ring-blue-400');
        state.puncState.selectedMark = mark;
    },
    placePunctuation: (slotIdx) => {
        if (!state.puncState.selectedMark) {
            app.showToast('Tap a punctuation mark first!', 'error');
            return;
        }
        const slot = document.querySelector(`[data-slot="${slotIdx}"]`);
        if (!slot) return;

        state.puncState.placed[slotIdx] = state.puncState.selectedMark;
        slot.textContent = state.puncState.selectedMark;
        slot.classList.remove('border-dashed', 'border-blue-400', 'dark:border-blue-500');
        slot.classList.add('border-solid', 'border-green-400', 'dark:border-green-500', 'bg-green-50', 'dark:bg-green-900/30');

        // Check if all slots are filled
        const allFilled = state.puncState.placed.every(p => p !== '');
        if (allFilled) {
            app.enableCheckBtn();
        }
    },
    // --- AUDIO SPELLED OUT HELPER ---
    playSpelledOut: (word, lang) => {
        // Spell out the word letter by letter, then say the whole word
        const letters = word.split('');
        let delay = 0;
        letters.forEach((ch, i) => {
            setTimeout(() => {
                app.speakPhrase(ch, lang);
                // Reveal the letter in the display
                const span = document.querySelector(`.spelling-letter[data-idx="${i}"]`);
                if (span) {
                    span.classList.remove('text-transparent');
                    span.classList.add('text-green-600', 'dark:text-green-400');
                }
            }, delay);
            delay += 700;
        });
        // Say the full word at the end
        setTimeout(() => {
            app.speakPhrase(word, lang);
        }, delay + 300);
    },
    selectMatchingPair: (btn, id, side) => {
        if (btn.disabled) return;
        
        // Helper to reset a button's visual state
        const resetBtn = (b) => {
            b.classList.remove('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500', 'bg-red-100', 'border-red-500', 'dark:bg-red-900', 'dark:border-red-500', 'text-red-700', 'dark:text-red-200');
            b.classList.add('bg-white', 'border-slate-200', 'dark:bg-slate-800', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200');
        };

        // Helper to set selected state
        const selectBtn = (b) => {
            b.classList.remove('bg-white', 'border-slate-200', 'dark:bg-slate-800', 'dark:border-slate-700');
            b.classList.add('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500');
        };

        // Visual selection
        selectBtn(btn);
        
        if (side === 'left') {
            if (state.matchingState.selectedLeft && state.matchingState.selectedLeft !== id) {
                resetBtn(document.getElementById(`match-l-${state.matchingState.selectedLeft}`));
            }
            state.matchingState.selectedLeft = id;
        } else {
            if (state.matchingState.selectedRight && state.matchingState.selectedRight !== id) {
                resetBtn(document.getElementById(`match-r-${state.matchingState.selectedRight}`));
            }
            state.matchingState.selectedRight = id;
        }
        
        // If both selected, evaluate
        if (state.matchingState.selectedLeft && state.matchingState.selectedRight) {
            const leftId = state.matchingState.selectedLeft;
            const rightId = state.matchingState.selectedRight;
            const leftBtn = document.getElementById(`match-l-${leftId}`);
            const rightBtn = document.getElementById(`match-r-${rightId}`);
            
            if (leftId === rightId) {
                // Match!
                app.playSound('correct');
                leftBtn.classList.remove('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500', 'text-slate-700', 'dark:text-slate-200');
                leftBtn.classList.add('bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-200');
                
                rightBtn.classList.remove('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500', 'text-slate-700', 'dark:text-slate-200');
                rightBtn.classList.add('bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-200');
                
                leftBtn.disabled = true;
                rightBtn.disabled = true;
                
                setTimeout(() => {
                    leftBtn.style.opacity = '0';
                    rightBtn.style.opacity = '0';
                }, 300);
                
                state.matchingState.matched++;
                
                if (state.matchingState.matched >= state.matchingState.totalPairs) {
                    // Won
                    state.userSelection = "MATCHED";
                    document.getElementById('check-btn').classList.remove('hidden');
                    document.getElementById('check-btn').disabled = false;
                    app.checkAnswer(); 
                }
            } else {
                // Mismatch
                app.playSound('incorrect');
                leftBtn.classList.remove('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500', 'text-slate-700', 'dark:text-slate-200');
                leftBtn.classList.add('bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-200');
                
                rightBtn.classList.remove('bg-blue-100', 'border-blue-500', 'dark:bg-blue-900', 'dark:border-blue-500', 'text-slate-700', 'dark:text-slate-200');
                rightBtn.classList.add('bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-200');
                
                // We don't fail the whole question, just clear selection
                setTimeout(() => {
                    resetBtn(leftBtn);
                    resetBtn(rightBtn);
                }, 400);
            }
            
            state.matchingState.selectedLeft = null;
            state.matchingState.selectedRight = null;
        }
    },
    selectOption: (btn, v) => {
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected', 'option-correct', 'option-wrong', 'bg-blue-50', 'border-blue-400', 'dark:bg-blue-900', 'dark:border-blue-500'));
        btn.classList.add('selected', 'bg-blue-50', 'border-blue-400', 'dark:bg-blue-900', 'dark:border-blue-500');
        state.userSelection = v;
        app.enableCheckBtn();
    },
    enableCheckBtn: () => {
        const btn = document.getElementById('check-btn');
        btn.disabled = false;
        btn.classList.replace('bg-slate-200', 'bg-blue-500');
        btn.classList.replace('text-slate-400', 'text-white');

        // Add dark mode support logic for classes if needed, 
        // but utility classes in HTML usually handle the rest.
        // The check-btn starts as bg-slate-200 dark:bg-slate-800.
        // When enabled, it switches to bg-blue-500.
        btn.classList.remove('dark:bg-slate-800', 'dark:text-slate-600');
    },
    
    // ======== WHITEBOARD CANVAS ENGINE (Priority 7) ========
    initCanvas: () => {
        const canvas = document.getElementById('drawing-canvas');
        if (!canvas) return;
        const container = document.getElementById('canvas-container');
        
        // Set actual pixel dimensions to match CSS layout
        canvas.width = container.offsetWidth;
        canvas.height = container.offsetHeight;
        
        const ctx = canvas.getContext('2d');
        ctx.strokeStyle = document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#1e293b';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        let drawing = false;
        
        const getPos = (e) => {
            const rect = canvas.getBoundingClientRect();
            const scaleX = canvas.width / rect.width;
            const scaleY = canvas.height / rect.height;
            if (e.touches) {
                return { x: (e.touches[0].clientX - rect.left) * scaleX, y: (e.touches[0].clientY - rect.top) * scaleY };
            }
            return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
        };
        
        const startDraw = (e) => {
            e.preventDefault();
            drawing = true;
            const pos = getPos(e);
            ctx.beginPath();
            ctx.moveTo(pos.x, pos.y);
        };
        
        const draw = (e) => {
            e.preventDefault();
            if (!drawing) return;
            const pos = getPos(e);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
        };
        
        const stopDraw = (e) => {
            if (e) e.preventDefault();
            drawing = false;
        };
        
        // Mouse events
        canvas.addEventListener('mousedown', startDraw);
        canvas.addEventListener('mousemove', draw);
        canvas.addEventListener('mouseup', stopDraw);
        canvas.addEventListener('mouseleave', stopDraw);
        
        // Touch events (mobile)
        canvas.addEventListener('touchstart', startDraw, { passive: false });
        canvas.addEventListener('touchmove', draw, { passive: false });
        canvas.addEventListener('touchend', stopDraw, { passive: false });
        canvas.addEventListener('touchcancel', stopDraw, { passive: false });
        
        // Store ctx reference for clearCanvas
        state.canvasCtx = ctx;
    },
    
    clearCanvas: () => {
        const canvas = document.getElementById('drawing-canvas');
        if (!canvas || !state.canvasCtx) return;
        state.canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    },
    
    selfGradeWhiteboard: (correct) => {
        state.userSelection = correct;
        app.checkAnswer();
    },
    // ======== END WHITEBOARD ENGINE ========

    toCyrillic: (text) => {
        if (!text || typeof text !== 'string') return '';
        const digraphs = {
            'dž': 'џ', 'Dž': 'Џ', 'DŽ': 'Џ',
            'nj': 'њ', 'Nj': 'Њ', 'NJ': 'Њ',
            'lj': 'љ', 'Lj': 'Љ', 'LJ': 'Љ'
        };
        let res = text;
        for (const [lat, cyr] of Object.entries(digraphs)) {
            res = res.split(lat).join(cyr);
        }
        const singles = {
            'a': 'а', 'b': 'б', 'v': 'в', 'g': 'г', 'd': 'д', 'đ': 'ђ', 'e': 'е',
            'ž': 'ж', 'z': 'з', 'i': 'и', 'j': 'ј', 'k': 'к', 'l': 'л', 'm': 'м',
            'n': 'н', 'o': 'о', 'p': 'п', 'r': 'р', 's': 'с', 't': 'т', 'ć': 'ћ',
            'u': 'у', 'f': 'ф', 'h': 'х', 'c': 'ц', 'č': 'ч', 'š': 'ш',
            'A': 'А', 'B': 'Б', 'V': 'В', 'G': 'Г', 'D': 'Д', 'Đ': 'Ђ', 'E': 'Е',
            'Ž': 'Ж', 'Z': 'З', 'I': 'И', 'J': 'Ј', 'K': 'К', 'L': 'Л', 'M': 'М',
            'N': 'Н', 'O': 'О', 'P': 'П', 'R': 'Р', 'S': 'С', 'T': 'Т', 'Ć': 'Ћ',
            'U': 'У', 'F': 'Ф', 'H': 'Х', 'C': 'Ц', 'Č': 'Ч', 'Š': 'Ш'
        };
        return res.split('').map(ch => singles[ch] || ch).join('');
    },

    pcmToWavBlob: (base64Pcm, sampleRate = 24000) => {
        try {
            const binaryStr = atob(base64Pcm);
            const pcmLength = binaryStr.length;
            const wavBuffer = new ArrayBuffer(44 + pcmLength);
            const view = new DataView(wavBuffer);

            const writeString = (offset, str) => {
                for (let i = 0; i < str.length; i++) {
                    view.setUint8(offset + i, str.charCodeAt(i));
                }
            };

            writeString(0, 'RIFF');
            view.setUint32(4, 36 + pcmLength, true);
            writeString(8, 'WAVE');
            writeString(12, 'fmt ');
            view.setUint32(16, 16, true);
            view.setUint16(20, 1, true); // PCM format
            view.setUint16(22, 1, true); // Mono
            view.setUint32(24, sampleRate, true);
            view.setUint32(28, sampleRate * 2, true); // Byte rate (sampleRate * 1 * 16/8)
            view.setUint16(32, 2, true); // Block align (1 * 16/8)
            view.setUint16(34, 16, true); // 16 bits per sample
            writeString(36, 'data');
            view.setUint32(40, pcmLength, true);

            const pcmView = new Uint8Array(wavBuffer, 44);
            for (let i = 0; i < pcmLength; i++) {
                pcmView[i] = binaryStr.charCodeAt(i);
            }

            return new Blob([wavBuffer], { type: 'audio/wav' });
        } catch (e) {
            console.error("pcmToWavBlob error:", e);
            return null;
        }
    },

    unlockAudioContext: () => {
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                if (!window._serbolingoAudioCtx) window._serbolingoAudioCtx = new AudioCtx();
                if (window._serbolingoAudioCtx.state === 'suspended') {
                    window._serbolingoAudioCtx.resume().catch(() => {});
                }
            }
            window._serbolingoAudioUnlocked = true;
        } catch (e) {
            console.warn("AudioContext unlock note:", e);
        }
    },

    speakPhrase: (text, lang = 'en-US', rateOverride = null, onDone = null) => {
        if (!text || typeof text !== 'string') { if (typeof onDone === 'function') try { onDone(); } catch(e){} return; }
        const playbackRate = (typeof rateOverride === 'number' && rateOverride > 0)
            ? Math.min(2.0, Math.max(0.5, rateOverride))
            : null;
        // Universal Audio Sanitizer: strip phonetic guides [like-this], (/like-this/), and notes
        text = text.replace(/\[.*?\]/g, '').replace(/\(.*?\)/g, '').replace(/\/.*?\//g, '').trim();
        if (!text) { if (typeof onDone === 'function') try { onDone(); } catch(e){} return; }

        if (app.unlockAudioContext) app.unlockAudioContext();

        try {
            if (window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            if (state.currentAudioSource) {
                try { state.currentAudioSource.stop(); } catch(e){}
                state.currentAudioSource = null;
            }
            if (state.currentAudio) {
                state.currentAudio.onerror = null;
                state.currentAudio.onended = null;
                state.currentAudio.pause();
                state.currentAudio = null;
            }

            const isSrToEn = (state && state.settings && state.settings.learningDirection === 'sr_to_en');
            const speakerBtn = document.getElementById('listening-speaker-btn');
            const tapHint = document.getElementById('listening-tap-hint');

            if (speakerBtn) {
                speakerBtn.classList.remove('ring-amber-400');
                speakerBtn.classList.add('ring-4', 'ring-blue-400', 'animate-pulse');
            }
            if (tapHint) {
                tapHint.innerHTML = '<span>🔊</span> ' + (isSrToEn ? 'Reprodukovanje...' : 'Playing...');
                tapHint.className = 'text-xs font-bold text-blue-500 dark:text-blue-400 mb-4 transition-all';
            }

            let _doneFired = false;
            const resetVisual = () => {
                if (speakerBtn) {
                    speakerBtn.classList.remove('ring-4', 'ring-blue-400', 'animate-pulse', 'ring-amber-400');
                }
                if (tapHint) {
                    tapHint.innerHTML = '<span>🔄</span> ' + (isSrToEn ? 'Dodirni za ponovno slušanje' : 'Tap to replay');
                    tapHint.className = 'text-xs font-bold text-slate-400 dark:text-slate-500 mb-4 transition-all';
                }
                if (!_doneFired && typeof onDone === 'function') {
                    _doneFired = true;
                    try { onDone(); } catch (errCb) {}
                }
            };

            const handleAutoplayBlocked = (err) => {
                console.info('[Audio] Autoplay blocked by browser policy; user gesture fallback active:', err);
                if (speakerBtn) {
                    speakerBtn.classList.remove('ring-blue-400');
                    speakerBtn.classList.add('ring-4', 'ring-amber-400', 'animate-pulse');
                    setTimeout(() => {
                        if (speakerBtn) speakerBtn.classList.remove('ring-4', 'ring-amber-400', 'animate-pulse');
                    }, 3500);
                }
                if (tapHint) {
                    tapHint.innerHTML = '<span>👆</span> ' + (isSrToEn ? 'Dodirni zvučnik da čuješ' : 'Tap speaker to listen');
                    tapHint.className = 'text-xs font-bold text-amber-600 dark:text-amber-400 mb-4 transition-all';
                }
            };

            const ttsVol = (state.settings && state.settings.volume && typeof state.settings.volume.tts === 'number' && state.settings.volume.tts > 0)
                ? state.settings.volume.tts
                : 1.0;

            const isSerbian = lang.startsWith('sr');
            const provider = state.settings.ttsProvider || 'none';

            // 1. SERBIAN AUDIO -> CORS Audio Blob Stream FIRST, fallback to Direct Stream, then Native Voice
            if (isSerbian) {
                // Ensure terminal punctuation so TTS synthesizer renders full vowel form instead of clipped clitic (e.g. "ne" -> "Не.")
                let cleanSrText = text.trim();
                if (!/[.!?,\-:;]$/.test(cleanSrText)) {
                    cleanSrText += '.';
                }

                // Check if device OS has an authentic native Serbian voice installed
                const voices = (window._cachedVoices && window._cachedVoices.length)
                    ? window._cachedVoices
                    : ((window.speechSynthesis && typeof window.speechSynthesis.getVoices === 'function')
                        ? window.speechSynthesis.getVoices()
                        : []);
                const nativeSrVoice = voices.find(v => v.lang && (v.lang.toLowerCase().startsWith('sr') || v.lang.toLowerCase().startsWith('hr')));

                const speakNativeDevice = () => {
                    try {
                        if (!window.speechSynthesis) {
                            resetVisual();
                            return;
                        }
                        window.speechSynthesis.cancel();
                        const u = new SpeechSynthesisUtterance(cleanSrText);
                        u.lang = 'sr-RS';
                        u.volume = ttsVol;
                        u.rate = playbackRate || 0.85;

                        const allVoices = (window._cachedVoices && window._cachedVoices.length)
                            ? window._cachedVoices
                            : (window.speechSynthesis.getVoices() || []);
                        
                        const bestVoice = allVoices.find(v => v.lang && (v.lang.toLowerCase().startsWith('sr') || v.lang.toLowerCase().startsWith('hr') || v.lang.toLowerCase().startsWith('bs')))
                            || allVoices.find(v => v.name && (v.name.toLowerCase().includes('serbian') || v.name.toLowerCase().includes('croatian')));
                        
                        if (bestVoice) {
                            u.voice = bestVoice;
                        }
                        u.onend = resetVisual;
                        u.onerror = (e) => {
                            if (e && (e.error === 'not-allowed' || e.name === 'NotAllowedError')) {
                                handleAutoplayBlocked(e);
                            } else {
                                resetVisual();
                            }
                        };
                        window.speechSynthesisUtteranceStorage = u;
                        window.speechSynthesis.speak(u);
                    } catch (errNative) {
                        resetVisual();
                        console.warn("Native speech synthesis fallback note:", errNative);
                    }
                };

                // If user explicitly chose 'native' in Settings OR device is offline, use native device voice
                if (provider === 'native' || (!navigator.onLine && nativeSrVoice)) {
                    speakNativeDevice();
                    return;
                }

                // Fallback direct HTML5 Audio Stream (tw-ob)
                const tryDirectGoogleTts = () => {
                    try {
                        const textForGoogle = (app.toCyrillic) ? app.toCyrillic(cleanSrText) : cleanSrText;
                        const encoded = encodeURIComponent(textForGoogle);
                        const primaryUrl = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=sr&q=${encoded}`;
                        const audio = new Audio();
                        audio.referrerPolicy = "no-referrer";
                        audio.volume = ttsVol;
                        if (playbackRate) audio.playbackRate = playbackRate;
                        audio.onended = () => {
                            resetVisual();
                            if (state.currentAudio === audio) state.currentAudio = null;
                        };
                        audio.onerror = () => {
                            console.warn("Direct Google TTS error, falling back to device native voice");
                            speakNativeDevice();
                        };
                        state.currentAudio = audio;
                        const p = audio.play();
                        if (p && p.catch) {
                            p.catch(e => {
                                if (e && e.name === 'NotAllowedError') {
                                    handleAutoplayBlocked(e);
                                    return;
                                }
                                console.warn("Direct Google TTS play rejected, falling back to device voice:", e);
                                speakNativeDevice();
                            });
                        }
                    } catch (e) {
                        speakNativeDevice();
                    }
                };

                // Helper: Play raw audio bytes via Web Audio API (immune to mobile gesture expiration)
                const playWithWebAudio = (uint8Array) => {
                    try {
                        const AudioCtx = window.AudioContext || window.webkitAudioContext;
                        if (!AudioCtx) return false;
                        if (!window._serbolingoAudioCtx) window._serbolingoAudioCtx = new AudioCtx();
                        const ctx = window._serbolingoAudioCtx;
                        if (ctx.state === 'suspended') {
                            ctx.resume().catch(() => {});
                        }

                        const arrayBuffer = uint8Array.buffer.slice(uint8Array.byteOffset, uint8Array.byteOffset + uint8Array.byteLength);

                        ctx.decodeAudioData(arrayBuffer, (decodedBuffer) => {
                            try {
                                if (state.currentAudioSource) {
                                    try { state.currentAudioSource.stop(); } catch(e){}
                                    state.currentAudioSource = null;
                                }
                                const source = ctx.createBufferSource();
                                source.buffer = decodedBuffer;
                                if (playbackRate && source.playbackRate) {
                                    source.playbackRate.value = playbackRate;
                                }
                                const gainNode = ctx.createGain();
                                gainNode.gain.value = ttsVol;
                                source.connect(gainNode);
                                gainNode.connect(ctx.destination);

                                source.onended = () => {
                                    resetVisual();
                                    if (state.currentAudioSource === source) state.currentAudioSource = null;
                                };

                                state.currentAudioSource = source;
                                source.start(0);
                            } catch (errStart) {
                                console.warn("Web Audio start error, falling back to Blob audio:", errStart);
                                playWithBlobAudio(uint8Array);
                            }
                        }, (errDecode) => {
                            console.warn("Web Audio decode error, falling back to Blob audio:", errDecode);
                            playWithBlobAudio(uint8Array);
                        });
                        return true;
                    } catch (e) {
                        console.warn("Web Audio initialization error, falling back to Blob audio:", e);
                        return false;
                    }
                };

                // Helper: Fallback HTML5 Blob Audio (desktop / older engines)
                const playWithBlobAudio = (uint8Array) => {
                    try {
                        const blob = new Blob([uint8Array], { type: 'audio/mpeg' });
                        const blobUrl = URL.createObjectURL(blob);
                        const blobAudio = new Audio(blobUrl);
                        blobAudio.volume = ttsVol;
                        if (playbackRate) blobAudio.playbackRate = playbackRate;
                        blobAudio.onended = () => {
                            resetVisual();
                            URL.revokeObjectURL(blobUrl);
                            if (state.currentAudio === blobAudio) state.currentAudio = null;
                        };
                        blobAudio.onerror = () => {
                            resetVisual();
                            URL.revokeObjectURL(blobUrl);
                            tryDirectGoogleTts();
                        };
                        state.currentAudio = blobAudio;
                        const playPromise = blobAudio.play();
                        if (playPromise && playPromise.catch) {
                            playPromise.catch((err) => {
                                if (err && err.name === 'NotAllowedError') {
                                    handleAutoplayBlocked(err);
                                    return;
                                }
                                tryDirectGoogleTts();
                            });
                        }
                    } catch (e) {
                        tryDirectGoogleTts();
                    }
                };

                // In-Memory Rolling Audio Cache (0ms latency & offline replay during active session)
                window._serbolingoAudioCache = window._serbolingoAudioCache || {};
                const cacheKey = cleanSrText.toLowerCase().trim();

                if (window._serbolingoAudioCache[cacheKey]) {
                    const cachedBytes = window._serbolingoAudioCache[cacheKey];
                    if (!playWithWebAudio(cachedBytes)) {
                        playWithBlobAudio(cachedBytes);
                    }
                    return;
                }

                // Tier 1: Fetch via CORS-enabled Google TTS proxy (lingva.ml) -> Decode via Web Audio
                const textParam = encodeURIComponent(cleanSrText);
                fetch(`https://lingva.ml/api/v1/audio/sr/${textParam}`)
                    .then(res => {
                        if (!res.ok) throw new Error(`HTTP ${res.status}`);
                        return res.json();
                    })
                    .then(data => {
                        if (data && data.audio && Array.isArray(data.audio) && data.audio.length > 0) {
                            const uint8 = new Uint8Array(data.audio);
                            // Store in rolling memory cache (capped at 100 items to protect low-end mobile RAM)
                            const cacheKeys = Object.keys(window._serbolingoAudioCache);
                            if (cacheKeys.length > 100) {
                                delete window._serbolingoAudioCache[cacheKeys[0]];
                            }
                            window._serbolingoAudioCache[cacheKey] = uint8;

                            // Decode and play via Web Audio API first (immune to mobile gesture timeout)
                            if (!playWithWebAudio(uint8)) {
                                playWithBlobAudio(uint8);
                            }
                        } else {
                            tryDirectGoogleTts();
                        }
                    })
                    .catch(err => {
                        console.warn("CORS audio fetch failed, falling back to direct stream:", err);
                        tryDirectGoogleTts();
                    });

                return;
            }

            // 2. ENGLISH AUDIO -> Web Speech or explicit Cloud Provider
            const ttsKey = state.settings.ttsApiKey;
            if (provider === 'openai' && ttsKey && navigator.onLine) {
                // OpenAI Cloud TTS
                fetch('https://api.openai.com/v1/audio/speech', {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${ttsKey}`, 'Content-Type': 'application/json' },
                    body: JSON.stringify({ model: 'tts-1', input: text, voice: 'nova' })
                }).then(res => res.blob()).then(blob => {
                    const audioUrl = URL.createObjectURL(blob);
                    const cloudAudio = new Audio(audioUrl);
                    cloudAudio.volume = ttsVol;
                    if (playbackRate) cloudAudio.playbackRate = playbackRate;
                    cloudAudio.onended = () => { resetVisual(); URL.revokeObjectURL(audioUrl); };
                    cloudAudio.onerror = () => { resetVisual(); URL.revokeObjectURL(audioUrl); };
                    const playPromise = cloudAudio.play();
                    if (playPromise && playPromise.catch) {
                        playPromise.catch(err => {
                            if (err && err.name === 'NotAllowedError') {
                                handleAutoplayBlocked(err);
                            } else {
                                resetVisual();
                            }
                        });
                    }
                    state.currentAudio = cloudAudio;
                }).catch(() => resetVisual());
                return;
            }

            // Fallback English via browser voice
            const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
            const enVoices = voices.filter(v => v.lang.startsWith('en'));
            const enVoice = enVoices.find(v => v.name.includes('Google')) || enVoices[0];

            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-US';
            if (enVoice) u.voice = enVoice;
            u.volume = ttsVol;
            if (playbackRate) u.rate = playbackRate;
            u.onend = resetVisual;
            u.onerror = (e) => {
                if (e && (e.error === 'not-allowed' || e.name === 'NotAllowedError')) {
                    handleAutoplayBlocked(e);
                } else {
                    resetVisual();
                }
            };
            window.speechSynthesisUtteranceStorage = u;
            window.speechSynthesis.speak(u);

        } catch (e) {
            console.error("speakPhrase error:", e);
        }
    },
    fallbackSpeech: (text, lang, isEmergency = false) => {
        try {
            const u = new SpeechSynthesisUtterance(text);
            u.lang = lang;
            u.volume = state.settings.volume.tts !== undefined ? state.settings.volume.tts : 1;
            
            const voices = window.speechSynthesis.getVoices();
            const langVoices = voices.filter(v => v.lang.startsWith(lang.split('-')[0]));
            if (langVoices.length > 0) {
                u.voice = langVoices[0]; // Grab matching language voice
            } else if (lang.startsWith('sr')) {
                // Windows has NO Serbian voice. NEVER allow an English voice (Zira/David) to mangle Serbian words!
                console.warn("No native Serbian voice installed on device; suppressing robotic English fallback.");
                return;
            }
            
            if (lang.startsWith('sr')) {
                u.rate = 0.85; 
            }
            
            window.speechSynthesisUtteranceStorage = u;
            
            if (isEmergency && window.app) {
                if (window.app.showToast) {
                    app.showToast(`🔊 Playing emergency backup voice...`, 'info');
                }
                if (lang.startsWith('sr') && !localStorage.getItem('serbolingo_voice_recommendation_shown')) {
                    const modal = document.getElementById('voice-recommendation-modal');
                    if (modal) {
                        modal.classList.remove('hidden');
                        localStorage.setItem('serbolingo_voice_recommendation_shown', 'true');
                    }
                }
            }
            
            window.speechSynthesis.speak(u);
        } catch (e) {
            console.error("fallbackSpeech error:", e);
        }
    },
    stopMicRecognition: (keepTranscript = false) => {
        app._micListening = false;
        const rec = app.activeRecognition;
        app.activeRecognition = null;
        if (rec) {
            try {
                if (!keepTranscript) {
                    rec.onresult = null;
                    rec.onerror = null;
                    rec.onspeechend = null;
                    rec.onend = null;
                    if (typeof rec.abort === 'function') rec.abort();
                    else rec.stop();
                } else {
                    rec.stop();
                }
            } catch (e) {}
        }
        const micBtn = document.getElementById('mic-btn');
        if (micBtn) micBtn.classList.remove('animate-pulse', 'bg-red-100', 'dark:bg-red-900', 'border-red-400', 'text-red-500');
    },
    startMicRecognition: (targetLang = 'en-US', _isRetry = false) => {
        const isSrUi = !!(state && state.settings && state.settings.learningDirection === 'sr_to_en');
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const label = document.getElementById('transcription-label');
        const textEl = document.getElementById('transcription-text');
        const micBtn = document.getElementById('mic-btn');

        const setStatus = (heading, msg) => {
            if (label) {
                label.innerText = heading;
                label.classList.remove('hidden');
            }
            if (textEl) textEl.innerText = msg;
        };

        if (!SpeechRecognition) {
            const msg = isSrUi
                ? 'Vaš pregledač ne podržava mikrofon — probajte Chrome ili dugme Preskoči.'
                : 'Your browser does not support speech recognition — try Chrome or tap Skip.';
            setStatus(isSrUi ? 'Napomena:' : 'Note:', msg);
            if (app.showToast) app.showToast(msg, 'warning');
            return;
        }

        // Toggle off cleanly if user taps the mic button while already listening
        if (app.activeRecognition && app._micListening && !_isRetry) {
            app.stopMicRecognition(true);
            return;
        }

        // Stop any lingering recognition instance before opening a new one
        if (app.activeRecognition) {
            app.stopMicRecognition(false);
        }

        // Stop any active TTS/audio playback so phones & Bluetooth headsets release the mic cleanly
        try {
            if (window.speechSynthesis) window.speechSynthesis.cancel();
            if (state && state.currentAudioSource) {
                try { state.currentAudioSource.stop(); } catch (e) {}
                state.currentAudioSource = null;
            }
            if (state && state.currentAudio) {
                state.currentAudio.onended = null;
                state.currentAudio.onerror = null;
                state.currentAudio.pause();
                state.currentAudio = null;
            }
        } catch (e) {}

        const recognition = new SpeechRecognition();
        app.activeRecognition = recognition;
        app._micListening = true;

        recognition.lang = targetLang;
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        let gotFinal = false;
        let lastTranscript = '';
        let hasError = false;
        let retryingLang = false;

        const cleanTranscript = (raw) => {
            let t = String(raw || '').trim();
            const words = t.split(/\s+/);
            if (words.length === 2 && words[0].toLowerCase() === words[1].toLowerCase()) {
                t = words[0]; // "jabuka jabuka" -> "jabuka"
            }
            return t;
        };

        const commitTranscript = (raw) => {
            const transcript = cleanTranscript(raw);
            if (!transcript) return;
            setStatus(isSrUi ? 'Rekli ste:' : 'You said:', transcript);
            state.userSelection = transcript;
            app.enableCheckBtn();
        };

        const resetMicUI = () => {
            if (app.activeRecognition === recognition) {
                app.activeRecognition = null;
                app._micListening = false;
            }
            if (micBtn) micBtn.classList.remove('animate-pulse', 'bg-red-100', 'dark:bg-red-900', 'border-red-400', 'text-red-500');
        };

        if (micBtn) micBtn.classList.add('animate-pulse', 'bg-red-100', 'dark:bg-red-900', 'border-red-400', 'text-red-500');
        setStatus(isSrUi ? 'Slušam...' : 'Listening...', isSrUi ? '🎙️ Pričaj sada...' : '🎙️ Speak now...');

        recognition.onstart = () => {
            if (app.activeRecognition !== recognition) return;
            app._micListening = true;
            if (micBtn) micBtn.classList.add('animate-pulse', 'bg-red-100', 'dark:bg-red-900', 'border-red-400', 'text-red-500');
            setStatus(isSrUi ? 'Slušam...' : 'Listening...', isSrUi ? '🎙️ Pričaj sada...' : '🎙️ Speak now...');
        };

        recognition.onresult = (event) => {
            if (app.activeRecognition !== recognition) return;
            let interimText = '';
            let finalText = '';
            for (let i = 0; i < event.results.length; i++) {
                const res = event.results[i];
                const chunk = (res && res[0] && res[0].transcript) ? res[0].transcript : '';
                if (res.isFinal) finalText += chunk + ' ';
                else interimText += chunk + ' ';
            }
            const live = cleanTranscript(finalText || interimText);
            if (live) {
                lastTranscript = live;
                setStatus(isSrUi ? 'Čujem:' : 'Hearing:', live);
            }
            if (finalText.trim() && !gotFinal) {
                gotFinal = true;
                commitTranscript(finalText);
                resetMicUI();
                try { recognition.stop(); } catch (e) {}
            }
        };

        recognition.onerror = (event) => {
            const errCode = (event && event.error) ? event.error : 'unknown';
            console.error('Speech recognition error:', errCode);

            if (errCode === 'language-not-supported' && targetLang === 'sr-RS' && !_isRetry) {
                retryingLang = true;
                hasError = true;
                resetMicUI();
                app.startMicRecognition('sr', true);
                return;
            }

            if (errCode === 'aborted') {
                hasError = true;
                resetMicUI();
                return;
            }

            hasError = true;
            resetMicUI();

            let msg = isSrUi
                ? 'Mikrofon nije uspeo da snimi glas — probaj ponovo ili dodirni Preskoči.'
                : 'Microphone could not capture speech — try again or tap Skip.';
            if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
                msg = isSrUi
                    ? 'Dozvola za mikrofon je blokirana. Klikni ikonicu pored adrese sajta i dozvoli mikrofon.'
                    : 'Microphone permission is blocked. Tap the lock/site icon next to the URL and allow Microphone.';
            } else if (errCode === 'audio-capture') {
                msg = isSrUi
                    ? 'Mikrofon nije pronađen ili ga koristi druga aplikacija.'
                    : 'No microphone was found, or another app is using it.';
            } else if (errCode === 'no-speech') {
                msg = isSrUi
                    ? 'Nisam čuo glas — pričaj malo glasnije ili bliže mikrofonu.'
                    : 'No speech detected — try speaking a bit louder or closer to the mic.';
            } else if (errCode === 'network') {
                msg = isSrUi
                    ? 'Prepoznavanje govora traži internet konekciju ili ga pregledač blokira (probaj Chrome).'
                    : 'Speech recognition needs an internet connection or is blocked by this browser (try Chrome).';
            } else if (errCode === 'language-not-supported') {
                msg = isSrUi
                    ? 'Ovaj pregledač ne podržava srpski govor za mikrofon — probaj Chrome ili Preskoči.'
                    : 'This browser does not support Serbian speech recognition — try Chrome or tap Skip.';
            }

            setStatus(isSrUi ? 'Greška mikrofona:' : 'Mic issue:', msg);
            if (app.showToast && errCode !== 'no-speech') app.showToast(msg, 'warning');
        };

        recognition.onspeechend = () => {
            if (app.activeRecognition !== recognition || gotFinal || hasError) return;
            setStatus(isSrUi ? 'Obrađujem...' : 'Processing...', lastTranscript || '⏳ ...');
        };

        recognition.onend = () => {
            if (retryingLang) return;
            const wasActive = (app.activeRecognition === recognition);
            resetMicUI();
            if (!gotFinal && lastTranscript && !hasError) {
                gotFinal = true;
                commitTranscript(lastTranscript);
            } else if (wasActive && !gotFinal && !lastTranscript && !hasError) {
                setStatus(
                    isSrUi ? 'Nisam čuo glas:' : 'Nothing heard:',
                    isSrUi ? 'Dodirni mikrofon i probaj ponovo.' : 'Tap the mic and try again.'
                );
            }
        };

        try {
            recognition.start();
        } catch (e) {
            console.error('Speech recognition start error:', e);
            hasError = true;
            resetMicUI();
            setStatus(
                isSrUi ? 'Greška mikrofona:' : 'Mic issue:',
                isSrUi ? 'Mikrofon se nije pokrenuo — probaj ponovo.' : 'Microphone could not start — please tap again.'
            );
        }
    },
    checkAnswer: () => {
        try {
            if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
            const l = ACTIVE_LESSON[state.currentLessonIndex];
            let isC = false;
            let evalResult = { isCorrect: false, matched: null, exactCase: true, usedAlternate: false };

            const normalize = (s) => {
                if (!s || typeof s !== 'string') return "";
                const base = (typeof app !== 'undefined' && typeof app._phoneticNormalize === 'function')
                    ? app._phoneticNormalize(s)
                    : s.toLowerCase().trim()
                        .replace(/y/g, "j").replace(/w/g, "v")
                        .replace(/đ/g, "dj").replace(/dž/g, "dz")
                        .replace(/č/g, "c").replace(/ć/g, "c").replace(/š/g, "s").replace(/ž/g, "z");
                return base.replace(/[.,?!\/#!$%\^&\*;:{}=\-_`~()'"]/g, "").replace(/\s+/g, " ").trim();
            };

            if (l.type.startsWith('alphabet_')) {
                if (l.type === 'alphabet_match') {
                    isC = true; // Auto-checked in matching
                } else if (l.type === 'alphabet_voice') {
                    const expectedWord = normalize(l.targetLetter.word);
                    const userSaid = normalize(state.userSelection || "");
                    // They might say the letter and then the word, e.g. "d delfin". We just check if the anchor word is inside.
                    isC = userSaid.includes(expectedWord);
                } else {
                    isC = state.userSelection === l.targetLetter.upper;
                    document.querySelectorAll('.option-btn').forEach(btn => {
                        const wasSelected = btn.classList.contains('selected');
                        btn.disabled = true;
                        btn.classList.remove('selected', 'bg-blue-50', 'border-blue-400', 'dark:bg-blue-900', 'dark:border-blue-500');
                        const btnOpt = btn.getAttribute('data-option');
                        if (btnOpt === l.targetLetter.upper) {
                            btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                            btn.classList.add('option-correct', 'bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-300', 'cursor-not-allowed');
                        } else if (wasSelected && !isC) {
                            btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                            btn.classList.add('option-wrong', 'bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-300', 'cursor-not-allowed');
                        } else {
                            btn.classList.add('opacity-60', 'cursor-not-allowed');
                        }
                    });
                }
            } else if (l.type === 'whiteboard') {
                if (state.userSelection === null || state.userSelection === undefined) {
                    // Phase 1: Reveal overlay and prompt self-grade
                    document.getElementById('whiteboard-overlay').classList.remove('opacity-0');
                    document.getElementById('check-btn').classList.add('hidden');
                    document.getElementById('clear-canvas-btn').classList.add('hidden');
                    
                    const gradeBtns = document.getElementById('self-grade-btns');
                    gradeBtns.classList.remove('hidden');
                    gradeBtns.classList.add('flex');
                    return; // Stop here, wait for selfGradeWhiteboard
                } else {
                    // Phase 2: Grading complete
                    isC = !!state.userSelection;
                }
            } else if (l.type === 'speaking' || l.type === 'fill_blank') {
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                evalResult = app.evaluateAcceptedAnswer(state.userSelection || "", acceptedList, true);
                isC = evalResult.isCorrect;
                
                const inputElement = document.getElementById('fill-blank-input');
                if (inputElement) {
                    inputElement.disabled = true;
                    inputElement.classList.remove('bg-slate-50', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700');
                    if (isC) {
                        inputElement.classList.add('bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900/60', 'dark:text-green-300');
                    } else {
                        inputElement.classList.add('bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900/60', 'dark:text-red-300');
                    }
                }
            } else if (l.type === 'word_order') {
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                
                // state.userSelection is an array of words
                const userSentence = (state.userSelection || []).join(' ');
                evalResult = app.evaluateAcceptedAnswer(userSentence, acceptedList, false);
                isC = evalResult.isCorrect;
                
                // Lock buttons
                document.querySelectorAll('#word-order-answer button').forEach(btn => {
                    btn.disabled = true;
                    btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200');
                    if (isC) {
                        btn.classList.add('bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-300');
                    } else {
                        btn.classList.add('bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-300');
                    }
                });
            } else if (l.type === 'hangman') {
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const correctText = (isSrToEn && l.correct_rev) ? l.correct_rev : l.correct;
                // In hangman, userSelection is either the target word (if won) or "FAILED" (if lost)
                isC = state.userSelection === correctText.toUpperCase();
                
                // Disable all remaining keys
                document.querySelectorAll('#hangman-keyboard button').forEach(b => b.disabled = true);
            } else if (l.type === 'matching_pairs') {
                // If it reached checkAnswer, it means they matched everything successfully
                isC = true;
            } else if (l.type === 'spelling_voice') {
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                const correctText = acceptedList[0] || ((isSrToEn && l.correct_rev) ? l.correct_rev : l.correct);
                const targetLang = (isSrToEn && l.targetLang_rev) ? l.targetLang_rev : l.targetLang;
                
                let userS = normalize(state.userSelection || "");
                
                // Allow exact match, or if they spelled it out then said the word (kucakuca)
                isC = acceptedList.some(cand => {
                    const cText = normalize(cand);
                    return cText && ((userS === cText) || (userS === cText + cText) || userS.endsWith(cText));
                });
                
                // Reveal all letters on check
                document.querySelectorAll('.spelling-letter').forEach(span => {
                    span.classList.remove('text-transparent');
                    if (isC) {
                        span.classList.add('text-green-600', 'dark:text-green-400');
                    } else {
                        span.classList.add('text-red-600', 'dark:text-red-400');
                    }
                });
                
                // If wrong, auto-play the correct spelling so user can hear it
                if (!isC) {
                    setTimeout(() => app.playSpelledOut(correctText, targetLang), 500);
                }
            } else if (l.type === 'drag_punctuation') {
                // Compare the placed marks array against the correct marks array
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const correctMarks = (isSrToEn && l.marks_rev) ? l.marks_rev : l.marks;
                const placed = state.puncState.placed;
                
                isC = placed.length === correctMarks.length && placed.every((p, i) => p === correctMarks[i]);
                
                // Color the slots
                document.querySelectorAll('.punc-slot').forEach((slot, i) => {
                    if (placed[i] === correctMarks[i]) {
                        slot.classList.add('text-green-600', 'bg-green-50', 'dark:text-green-400', 'dark:bg-green-900/30');
                    } else {
                        slot.textContent = correctMarks[i] || '?';
                        slot.classList.add('text-red-600', 'bg-red-50', 'dark:text-red-400', 'dark:bg-red-900/30');
                    }
                });
                
                // Disable the bank
                document.querySelectorAll('#punc-bank button').forEach(b => b.disabled = true);
            } else if (l.type === 'picture_choice' || l.type === 'listening' || l.type === 'dialogue') {
                // Clicked option buttons must match exact accepted text (preserving diacritics & punctuation)
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                evalResult = app.evaluateAcceptedAnswer(state.userSelection || "", acceptedList, false, true);
                isC = evalResult.isCorrect;
                // Lock and highlight all option buttons (keep untouched distractor borders intact)
                document.querySelectorAll('.option-btn').forEach(btn => {
                    const wasSelected = btn.classList.contains('selected');
                    btn.disabled = true;
                    btn.classList.remove('selected', 'bg-blue-50', 'border-blue-400', 'dark:bg-blue-900', 'dark:border-blue-500');
                    const btnText = btn.getAttribute('data-option') || btn.innerText.replace(/^💬\s*/, '').trim();
                    if (app.evaluateAcceptedAnswer(btnText, acceptedList, false, true).isCorrect) {
                        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                        btn.classList.add('option-correct', 'bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-300', 'cursor-not-allowed');
                    } else if (wasSelected && !isC) {
                        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                        btn.classList.add('option-wrong', 'bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-300', 'cursor-not-allowed');
                    } else {
                        btn.classList.add('opacity-60', 'cursor-not-allowed');
                    }
                });
            } else {
                const isSrToEn = state.settings.learningDirection === 'sr_to_en';
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                // Clicked MCQ options must match exact accepted text (no fuzzy Levenshtein cross-matching!)
                evalResult = app.evaluateAcceptedAnswer(state.userSelection || "", acceptedList, false, true);
                isC = evalResult.isCorrect;
                // Lock answers for multiple choice (keep untouched distractor borders intact)
                document.querySelectorAll('.option-btn').forEach(btn => {
                    const wasSelected = btn.classList.contains('selected');
                    btn.disabled = true;
                    btn.classList.remove('selected', 'bg-blue-50', 'border-blue-400', 'dark:bg-blue-900', 'dark:border-blue-500');
                    const btnText = btn.getAttribute('data-option') || btn.innerText.replace(/^💬\s*/, '').trim();
                    if (app.evaluateAcceptedAnswer(btnText, acceptedList, false, true).isCorrect) {
                        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                        btn.classList.add('option-correct', 'bg-green-100', 'border-green-500', 'text-green-700', 'dark:bg-green-900', 'dark:border-green-500', 'dark:text-green-300', 'cursor-not-allowed');
                    } else if (wasSelected && !isC) {
                        btn.classList.remove('bg-white', 'dark:bg-slate-800', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-200', 'opacity-60');
                        btn.classList.add('option-wrong', 'bg-red-100', 'border-red-500', 'text-red-700', 'dark:bg-red-900', 'dark:border-red-500', 'dark:text-red-300', 'cursor-not-allowed');
                    } else {
                        btn.classList.add('opacity-60', 'cursor-not-allowed');
                    }
                });
            }

            state.totalAnswers++;

            if (isC) {
                app.playSound('correct');
                if (window.HealthEngine && typeof window.HealthEngine.applyRightAnswerCombo === 'function') {
                    window.HealthEngine.applyRightAnswerCombo(l, state.lessonMode);
                } else {
                    state.comboStreak = (state.comboStreak || 0) + 1;
                    state.lessonCombo = state.comboStreak;
                }
                const xpMult = (window.ShopEngine && window.ShopEngine.isDoubleXpActive()) ? 2 : 1;
                const earnedXp = 10 * xpMult;
                state.xp += earnedXp;
                if (!state.currentLessonXpEarned) state.currentLessonXpEarned = 0;
                state.currentLessonXpEarned += earnedXp;
                if (window.LeagueEngine && window.LeagueEngine.recordUserXp) {
                    window.LeagueEngine.recordUserXp(earnedXp);
                }
                
                // Priority 6 + Phase 1: True SuperMemo-2 SRS Logic & Basics per-stage mastery tracking
                const trackIds = Array.isArray(l.wordIds) && l.wordIds.length ? l.wordIds : (l.wordId ? [l.wordId] : []);
                trackIds.forEach(tid => {
                    if (window.SrsEngine && typeof window.SrsEngine.recordReview === 'function') {
                        window.SrsEngine.recordReview(tid, true, 5);
                    } else if (state.mistakeLog[tid]) {
                        state.mistakeLog[tid]--;
                        if (state.mistakeLog[tid] <= 0) delete state.mistakeLog[tid];
                    }
                    if (state.basicsWorkout && state.basicsWorkout.stage) {
                        state.basicsMastery = state.basicsMastery || { words: {}, phrases: {}, sentences: {} };
                        state.basicsMastery[state.basicsWorkout.stage] = state.basicsMastery[state.basicsWorkout.stage] || {};
                        state.basicsMastery[state.basicsWorkout.stage][tid] = 'mastered';
                    }
                });
                
                // Phase 4: Quest logic
                app.updateQuestProgress('grinder', 10);
                if (l.type === 'speaking') {
                    app.updateQuestProgress('speaker', 1);
                }
                
                // STREAK AND DAILY ACTIVE LOGIC
                const today = new Date().toISOString().split('T')[0];
                if (state.lastActiveDate !== today) {
                    if (state.lastActiveDate) {
                        const lastDate = new Date(state.lastActiveDate);
                        const currentDate = new Date(today);
                        const diffDays = Math.round((currentDate - lastDate) / (1000 * 60 * 60 * 24));
                        if (diffDays === 1) {
                            state.streak += 1;
                        } else if (diffDays > 1) {
                            if (diffDays === 2 && window.ShopEngine && window.ShopEngine.hasStreakFreeze()) {
                                window.ShopEngine.useStreakFreeze();
                                state.streak += 1;
                                app.showToast('🛡️ Štit za Niz je iskorišćen! Tvoj niz je nastavljen!', 'success');
                            } else {
                                state.streak = 1;
                            }
                        }
                    } else {
                        state.streak = 1;
                    }
                    state.lastActiveDate = today;
                    if (state.streak > state.maxStreak) state.maxStreak = state.streak;
                    // Priority 37: Clear pending broken streak since user is active today
                    state.brokenStreak = null;
                    if (window.StreakEngine) {
                        window.StreakEngine.onStreakAdvanced(state.streak);
                    }
                }

                state.dailyXP += 10;
                state.correctAnswers++;
                if (window.StreakEngine && typeof window.StreakEngine.recordVipActivity === 'function') {
                    window.StreakEngine.recordVipActivity(10, 1);
                }

                // Update History
                if (!state.history[today]) state.history[today] = { xp: 0, lessons: 0 };
                state.history[today].xp += 10;

                // Update Skills
                const skillNode = SKILL_TREE.find(s => s.id === state.currentSkillId);
                const skill = skillNode ? skillNode.name : 'Vokabular';
                if (state.skills[skill] < 100) state.skills[skill] += 2;
            } else {
                app.playSound('incorrect');
                const isVipUnlimited = !!((window.VipEngine && typeof window.VipEngine.hasVipAccess === 'function' && window.VipEngine.hasVipAccess()) || (window.StreakEngine && typeof window.StreakEngine.isVipActive === 'function' && window.StreakEngine.isVipActive()));
                if (window.HealthEngine && typeof window.HealthEngine.applyWrongAnswerDamage === 'function') {
                    window.HealthEngine.applyWrongAnswerDamage(l, state.lessonMode);
                } else if (!isVipUnlimited) {
                    state.hearts--;
                    state.hp = Math.max(0, Math.min(100, (state.hearts || 0) * 20));
                }
                state.lastLessonMistakes = (state.lastLessonMistakes || 0) + 1;
                
                // Priority 6 + Phase 1: True SuperMemo-2 SRS Logic & Basics per-stage weakness tracking
                const trackIds = Array.isArray(l.wordIds) && l.wordIds.length ? l.wordIds : (l.wordId ? [l.wordId] : []);
                trackIds.forEach(tid => {
                    if (window.SrsEngine && typeof window.SrsEngine.recordReview === 'function') {
                        window.SrsEngine.recordReview(tid, false, 1);
                    } else {
                        state.mistakeLog[tid] = (state.mistakeLog[tid] || 0) + 1;
                    }
                    if (state.basicsWorkout && state.basicsWorkout.stage) {
                        state.basicsMastery = state.basicsMastery || { words: {}, phrases: {}, sentences: {} };
                        state.basicsMastery[state.basicsWorkout.stage] = state.basicsMastery[state.basicsWorkout.stage] || {};
                        state.basicsMastery[state.basicsWorkout.stage][tid] = 'needs_practice';
                    }
                });
            }

            if (state.lessonMode && state.lessonMode.startsWith('classroom_') && window.ClassroomEngine && typeof window.ClassroomEngine.recordAnswer === 'function') {
                window.ClassroomEngine.recordAnswer(l, isC);
            }

            const fb = document.getElementById('feedback-area');
            fb.classList.remove('hidden', 'bg-green-100', 'bg-red-100', 'dark:bg-green-900/40', 'dark:bg-red-900/40');

            fb.classList.add(isC ? 'bg-green-100' : 'bg-red-100', isC ? 'dark:bg-green-900/40' : 'dark:bg-red-900/40');
            // Add dark mode support to feedback logic handled via classes above directly

            let displayCorrect = l.correct;
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            if (l.type.startsWith('alphabet_') && l.targetLetter) {
                displayCorrect = l.targetLetter.upper;
            } else if (l.type === 'whiteboard') {
                displayCorrect = (isSrToEn && l.target_rev) ? l.target_rev : l.target;
            } else if (isSrToEn && l.correct_rev) {
                displayCorrect = l.correct_rev;
            }

            // Priority 31 + Phase 2: Gentle Typo Feedback detection (checks ALL accepted alternates first)
            let hasTypoWarning = false;
            let typoTarget = displayCorrect;
            let matchedAlternate = null;
            if (isC && state.userSelection && typeof state.userSelection === 'string' && displayCorrect) {
                const acceptedList = app.getAcceptedAnswers(l, isSrToEn);
                if (acceptedList.length > 0 && (l.type === 'speaking' || l.type === 'fill_blank')) {
                    const checkRes = (evalResult && evalResult.matched) ? evalResult : app.evaluateAcceptedAnswer(state.userSelection, acceptedList, true);
                    if (checkRes.matched) {
                        if (!checkRes.exactCase) {
                            hasTypoWarning = true;
                            typoTarget = checkRes.matched;
                        } else if (checkRes.usedAlternate) {
                            matchedAlternate = checkRes.matched;
                        }
                    }
                } else if (acceptedList.length > 0 && (l.type === 'picture_choice' || l.type === 'listening' || l.type === 'dialogue' || l.type === 'multiple_choice' || !l.type)) {
                    if (evalResult && evalResult.usedAlternate) {
                        matchedAlternate = evalResult.matched;
                    }
                } else {
                    const uRaw = state.userSelection.trim();
                    const cRaw = displayCorrect.trim();
                    if (uRaw.toLowerCase() !== cRaw.toLowerCase()) {
                        hasTypoWarning = true;
                    }
                }
            }

            // Activate smart grammar word inspection now that the user has submitted their answer!
            if (typeof GrammarEngine !== 'undefined' && GrammarEngine.setAnswered) {
                GrammarEngine.setAnswered(true);
            }

            if (isC) {
                if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('correct');
                if (hasTypoWarning) {
                    if (l.wordId && window.SrsEngine && typeof window.SrsEngine.recordReview === 'function') {
                        window.SrsEngine.recordReview(l.wordId, true, 3);
                    }
                    document.getElementById('feedback-title').innerText = "Tačno sa greškom!";
                    document.getElementById('feedback-title').className = "font-black text-sm text-amber-600 dark:text-amber-400";
                    document.getElementById('feedback-msg').innerHTML = `⚠️ Obrati pažnju: pravilno se piše "${typoTarget}"<p class="text-[10px] text-slate-400 dark:text-slate-400 mt-1 font-normal">💡 Dodirni reči gore u pitanju za gramatičko objašnjenje</p>`;
                    document.getElementById('feedback-msg').className = "text-[11px] font-bold text-amber-700 dark:text-amber-300";
                    document.getElementById('feedback-icon').innerText = "⚠️";
                    app.showToast(`Pazi na pravopis: ${typoTarget}`, "warning");
                } else {
                    const altLabel = matchedAlternate ? `("${matchedAlternate}" · i "${displayCorrect}")` : `("${displayCorrect}")`;
                    document.getElementById('feedback-title').innerText = "Bravo!";
                    document.getElementById('feedback-title').className = "font-black text-sm text-green-700 dark:text-green-400";
                    document.getElementById('feedback-msg').innerHTML = `+10 XP <span class="text-slate-500 dark:text-slate-400 font-normal">${altLabel}</span><p class="text-[10px] text-slate-400 dark:text-slate-400 mt-1 font-normal">💡 Dodirni reči gore u pitanju za gramatičko objašnjenje</p>`;
                    document.getElementById('feedback-msg').className = "text-[11px] font-bold text-green-600 dark:text-green-300";
                    document.getElementById('feedback-icon').innerText = "✅";
                }
            } else {
                if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('wrong');
                document.getElementById('feedback-title').innerText = "Netačno";
                document.getElementById('feedback-title').className = "font-black text-sm text-red-700 dark:text-red-400";
                document.getElementById('feedback-msg').innerHTML = `Tačno: <span class="font-black text-slate-800 dark:text-white">${displayCorrect}</span><p class="text-[10px] text-slate-400 dark:text-slate-400 mt-1 font-normal">💡 Dodirni reči gore u pitanju za gramatičko objašnjenje</p>`;
                document.getElementById('feedback-msg').className = "text-[11px] font-bold text-red-600 dark:text-red-300";
                document.getElementById('feedback-icon').innerText = "❌";
            }

            const expContainer = document.getElementById('feedback-explanation-container');
            const expText = document.getElementById('explanation-text');
            const expButtons = document.getElementById('explanation-buttons');

            if (isC) {
                expContainer.classList.add('hidden');
            } else {
                expContainer.classList.remove('hidden');
                expButtons.classList.remove('hidden');
                expText.classList.add('hidden');
                expText.innerText = "";
            }

            app.updateStatsUI(); app.saveStats();
            if (window.HintEngine && typeof window.HintEngine.onQuestionAnswered === 'function') {
                window.HintEngine.onQuestionAnswered();
            }
            const actionRow = document.getElementById('lesson-action-row');
            if (actionRow) actionRow.classList.add('hidden');
            document.getElementById('check-btn').classList.add('hidden');
            document.getElementById('next-btn').classList.remove('hidden');

            if (state.dailyXP >= state.dailyGoal && !state.goalCelebrated) {
                state.goalCelebrated = true;
                setTimeout(app.showGoalModal, 500);
            }
        } catch (e) {
            console.error("Error in checkAnswer:", e);
            alert("Something went wrong. Please try reloading.");
        }
    },
    nextQuestion: () => {
        if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
        if (window.HealthEngine && typeof window.HealthEngine.getHp === 'function' && window.HealthEngine.getHp() <= 0 && !window.HealthEngine.isDamageImmune()) {
            window.HealthEngine.openGameOver();
            return;
        }
        if (typeof GrammarEngine !== 'undefined' && GrammarEngine.hideTooltip) {
            GrammarEngine.hideTooltip();
        }
        state.currentLessonIndex++;
        app.saveStats(); // Save immediately
        if (state.currentLessonIndex < ACTIVE_LESSON.length) {
            app.renderQuestion();
        } else {
            app.finishLesson();
        }
    },
    finishLesson: () => {
        if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
        if (window.HealthEngine && typeof window.HealthEngine.stopHeartbeat === 'function') {
            window.HealthEngine.stopHeartbeat();
        }
        if (typeof GrammarEngine !== 'undefined' && GrammarEngine.hideTooltip) {
            GrammarEngine.hideTooltip();
        }
        state.totalLessons++;
        const today = new Date().toISOString().split('T')[0];
        if (!state.history[today]) state.history[today] = { xp: 0, lessons: 0 };
        state.history[today].lessons += 1;

        // Apply XP Boost if available
        if (state.inventory && state.inventory.xpBoosts > 0 && state.currentLessonXpEarned > 0) {
            state.inventory.xpBoosts--;
            state.xp += state.currentLessonXpEarned;
            state.dailyXP += state.currentLessonXpEarned;
            state.history[today].xp += state.currentLessonXpEarned;
            setTimeout(() => {
                app.showToast(`🚀 Double XP Boost Used! +${state.currentLessonXpEarned} Bonus XP!`, 'success');
            }, 1500); // Show after standard toasts
        }
        state.currentLessonXpEarned = 0;
        state.isReplayLesson = false;

        if (!state.lastLessonMistakes) {
            state.lastLessonPerfect = true;
            app.updateQuestProgress('perfect_scholar', 1); // Phase 4
        } else {
            state.lastLessonPerfect = false;
        }

        if (state.currentLevelKey === 'PRACTICE') {
            app.updateQuestProgress('reviewer', 1); // Phase 4
        }

        // Record skill tree progress
        if (state.currentSkillId && state.currentSkillId !== 'classroom' && state.currentLevelKey !== 'PRACTICE') {
            const result = SkillTreeEngine.recordLessonComplete(state.currentSkillId, state.lastLessonPerfect);
            if (result && result.lessonsInCrown === 0 && result.crown > 0) {
                // Crown leveled up!
                const skillNode = SKILL_TREE.find(s => s.id === state.currentSkillId);
                app.showToast(`👑 Crown Level Up! ${skillNode ? skillNode.name : ''} → Level ${result.crown}`, 'success');
                setTimeout(() => app.fireConfetti(), 300);
                
                // Phase 4: Badges for mastering a skill (Crown 5)
                if (result.crown === 5) {
                    const badgeId = `${state.currentSkillId}_master`;
                    if (!state.badges.find(b => b.id === badgeId)) {
                        state.badges.push({
                            id: badgeId,
                            name: `${skillNode.name} Master`,
                            icon: skillNode.emoji,
                            date: new Date().toISOString()
                        });
                        setTimeout(() => app.showToast(`🏅 Badge Unlocked: ${skillNode.name} Master!`, 'success'), 2000);
                    }
                }
            }
        }

        app.checkAchievements();
        app.saveStats();
        
        if (state.user && state.user.isGuest) {
            app.showToast(t('toast_guest_finish'), 'success');
        }
        
        // Priority 32: Award Gems for Lesson Completion (+2 gems, +1 bonus for perfect lesson)
        if (window.LeagueEngine) {
            const lessonGems = state.lastLessonPerfect ? 3 : 2;
            window.LeagueEngine.addGems(lessonGems, state.lastLessonPerfect ? 'Savršena lekcija' : 'Završena lekcija');
            window.LeagueEngine.checkEarlyBirdOnLessonComplete();
            window.LeagueEngine.updateHeaderBoostUI();
        }
        
        // Priority 32.3: Time-Based & Dopamine Badges (Noćna Ptica, Rani Starosedelac, Perfekcionista)
        app.checkTimeBadges();

        if (state.lessonMode && state.lessonMode.startsWith('classroom_') && window.ClassroomEngine && typeof window.ClassroomEngine.handleAppLessonFinished === 'function') {
            state._classroomBadge = null;
            window.ClassroomEngine.handleAppLessonFinished();
            return;
        }
        
        if (state.tierWorkout) {
            app.renderTierWorkoutCompletion();
            return;
        }

        if (state.basicsWorkout) {
            app.renderBasicsWorkoutCompletion();
            return;
        }

        if (state.currentSkillId === 'mistakes') {
            state.lessonMode = 'standard';
            app.navigate('mistakes');
        } else if (state.currentSkillId && state.currentSkillId !== 'alphabet' && state.currentLevelKey !== 'PRACTICE') {
            app.renderSkillLessonCompletion(state.currentSkillId);
        } else {
            state.lessonMode = 'standard';
            app.navigate('home');
        }
    },
    endSkillLesson: () => {
        state.lessonMode = 'standard';
        app.navigate('home');
        if (typeof SkillTreeEngine !== 'undefined' && SkillTreeEngine.render) {
            SkillTreeEngine.render('skill-tree-container');
        } else if (app.renderSkillTree) {
            app.renderSkillTree();
        }
    },
    renderSkillLessonCompletion: async (skillId) => {
        const skill = (typeof SKILL_TREE !== 'undefined') ? SKILL_TREE.find(s => s.id === skillId) : null;
        if (!skill) {
            app.endSkillLesson();
            return;
        }

        const area = document.getElementById('lesson-content-area');
        if (!area) {
            app.endSkillLesson();
            return;
        }

        let allWords = [];
        try {
            if (window.appDb && window.appDb.getWordsByCategory) {
                allWords = await window.appDb.getWordsByCategory(skill.category);
            }
        } catch (e) {}
        if (!allWords || !allWords.length) {
            allWords = (window.SEED_DATA || []).filter(w => w.category === skill.category);
        }

        const breakdown = (window.QuestionEngine && window.QuestionEngine.getMasteryBreakdown)
            ? window.QuestionEngine.getMasteryBreakdown(allWords)
            : { total: allWords.length, masteredCount: 0, needsPracticeCount: 0, unseenCount: allWords.length, allMastered: false };

        const isSrToEn = state.settings.learningDirection === 'sr_to_en';
        const displayName = isSrToEn ? skill.name : skill.nameEn;
        const pct = breakdown.total > 0 ? Math.round((breakdown.masteredCount / breakdown.total) * 100) : 0;
        const crown = (typeof SkillTreeEngine !== 'undefined' && SkillTreeEngine.getCrownLevel) ? SkillTreeEngine.getCrownLevel(skill.id) : 0;
        const remainingCount = breakdown.needsPracticeCount + breakdown.unseenCount;
        const isHard = state.lessonMode === 'hard';

        setTimeout(() => app.fireConfetti(), 200);
        const footer = document.getElementById('lesson-footer');
        if (footer) footer.classList.add('hidden');
        const bar = document.getElementById('lesson-progress-bar');
        if (bar) bar.style.width = '100%';

        area.innerHTML = `
            <div class="w-full max-w-sm flex flex-col items-center gap-4 text-center fade-in py-4">
                <div class="w-20 h-20 rounded-3xl ${isHard ? 'bg-orange-100 dark:bg-orange-900/50 border-orange-200 dark:border-orange-800' : 'bg-blue-100 dark:bg-blue-900/50 border-blue-200 dark:border-blue-800'} flex items-center justify-center text-4xl shadow-md border-2 animate-bounce">
                    ${isHard ? '🔥' : (skill.emoji || '⭐')}
                </div>

                <div>
                    <h2 class="text-2xl font-black text-slate-800 dark:text-white">
                        ${isSrToEn ? 'Lekcija završena!' : 'Lesson Complete!'}
                    </h2>
                    <p class="text-xs font-bold text-slate-400 dark:text-slate-500 mt-1">
                        ${displayName} • ${'👑'.repeat(Math.min(crown, 5)) || '🌱'} ${isHard ? '• Hard Mode' : ''}
                    </p>
                </div>

                <div class="w-full bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border-2 border-slate-200/80 dark:border-slate-700/60 shadow-sm space-y-2.5">
                    <div class="flex justify-between items-center text-xs font-black text-slate-600 dark:text-slate-300">
                        <span>${isSrToEn ? 'Savladane reči' : 'Topic Mastery'}</span>
                        <span class="text-emerald-600 dark:text-emerald-400 font-bold">${breakdown.masteredCount}/${breakdown.total} (${pct}%)</span>
                    </div>
                    <div class="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                    </div>
                    <div class="flex justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-1">
                        <span>🟢 ${breakdown.masteredCount} ${isSrToEn ? 'Savladano' : 'Mastered'}</span>
                        <span>🟡 ${breakdown.needsPracticeCount} ${isSrToEn ? 'Za vežbu' : 'Needs Practice'}</span>
                        <span>⚪ ${breakdown.unseenCount} ${isSrToEn ? 'Novo' : 'Unseen'}</span>
                    </div>
                </div>

                <div class="w-full flex flex-col gap-2.5 mt-1">
                    ${!breakdown.allMastered ? `
                        <button onclick="app.startSkillLesson('${skill.id}', 'standard')" class="w-full py-3.5 px-4 rounded-xl bg-green-500 hover:bg-green-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(21,128,61)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>➡️</span>
                            <span>${isSrToEn ? `Sledećih ${Math.min(10, remainingCount)} Novih / Slabih Reči` : `Next ${Math.min(10, remainingCount)} Unseen / Weak Words`}</span>
                        </button>
                    ` : `
                        <button onclick="app.startSkillLesson('${skill.id}', 'standard')" class="w-full py-3.5 px-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-black text-sm uppercase tracking-wide shadow-[0_4px_0_rgb(29,78,216)] active:translate-y-1 active:shadow-none transition-all cursor-pointer flex items-center justify-center gap-2">
                            <span>🔄</span>
                            <span>${isSrToEn ? 'Ponovi Sve Reči (Review Mix)' : 'Review Mode (All Words)'}</span>
                        </button>
                    `}

                    ${breakdown.allMastered ? `
                        <button onclick="app.startSkillLesson('${skill.id}', 'hard')" class="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-black text-xs uppercase tracking-wide shadow-[0_3px_0_rgb(154,52,18)] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer">
                            <span>🔥</span>
                            <span>${isSrToEn ? 'Hard Mode (Pisanje bez ponuđenih odgovora)' : 'Hard Mode (Active Recall Unlocked!)'}</span>
                        </button>
                    ` : `
                        <div class="w-full py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            🔒 ${isSrToEn ? `Hard Mode otključava se na 100% savladanih reči (${breakdown.masteredCount}/${breakdown.total})` : `Hard Mode unlocks at 100% mastery (${breakdown.masteredCount}/${breakdown.total})`}
                        </div>
                    `}

                    <button onclick="app.endSkillLesson()" class="w-full mt-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-black text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm">
                        <span>🏠</span>
                        <span>${isSrToEn ? 'Završi i vrati se na stablo' : 'Finish & Return to Tree'}</span>
                    </button>
                </div>
            </div>
        `;
    },
    checkAchievements: () => {
        let newUnlock = false;
        ACHIEVEMENTS_DATA.forEach(a => {
            if (!state.achievements[a.id] && a.condition(state)) {
                state.achievements[a.id] = true;
                newUnlock = true;
            }
        });
        if (newUnlock) {
            app.saveStats();
        }
    },
    checkTimeBadges: () => {
        if (!state.badges) state.badges = [];
        const hr = new Date().getHours();
        
        // 1. Noćna Ptica (Night Owl - studying between 22:00 and 04:00)
        if (hr >= 22 || hr < 4) {
            if (!state.badges.find(b => b.id === 'badge_nocna_ptica')) {
                state.badges.push({
                    id: 'badge_nocna_ptica',
                    name: 'Noćna Ptica',
                    icon: '🦉',
                    date: new Date().toISOString()
                });
                setTimeout(() => app.showToast('🦉 Osvojena Značka: Noćna Ptica (Učenje kasno noću)!', 'success'), 1500);
            }
        }
        
        // 2. Rani Starosedelac (Early Bird - studying between 05:00 and 08:00)
        if (hr >= 5 && hr < 8) {
            if (!state.badges.find(b => b.id === 'badge_rani_starosedelac')) {
                state.badges.push({
                    id: 'badge_rani_starosedelac',
                    name: 'Rani Starosedelac',
                    icon: '🌅',
                    date: new Date().toISOString()
                });
                setTimeout(() => app.showToast('🌅 Osvojena Značka: Rani Starosedelac (Jutarnji učenik)!', 'success'), 1500);
            }
        }
        
        // 3. Perfekcionista (Perfect Lesson)
        if (state.lastLessonPerfect) {
            if (!state.badges.find(b => b.id === 'badge_perfekcionista')) {
                state.badges.push({
                    id: 'badge_perfekcionista',
                    name: 'Perfekcionista',
                    icon: '🎯',
                    date: new Date().toISOString()
                });
                setTimeout(() => app.showToast('🎯 Osvojena Značka: Perfekcionista (100% tačnost)!', 'success'), 1800);
            }
        }
    },
    showAlphabetModal: () => {
        const modal = document.getElementById('alphabet-selection-modal');
        const content = document.getElementById('alphabet-modal-content');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        
        requestAnimationFrame(() => {
            modal.classList.remove('opacity-0');
            content.classList.remove('translate-y-full');
        });
    },
    closeAlphabetModal: () => {
        const modal = document.getElementById('alphabet-selection-modal');
        const content = document.getElementById('alphabet-modal-content');
        
        modal.classList.add('opacity-0');
        content.classList.add('translate-y-full');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    },
    showBasicsHub: () => {
        const modal = document.getElementById('basics-hub-modal');
        const content = document.getElementById('basics-modal-content');
        if (!modal || !content) return;

        state.basicsProgress = state.basicsProgress || {
            words: { page: 0, completed: 0 },
            phrases: { page: 0, completed: 0 },
            sentences: { page: 0, completed: 0 }
        };

        const updateStageUI = (stage, elPrefix) => {
            const p = state.basicsProgress[stage] || { page: 0, completed: 0 };
            const stageMap = (state.basicsMastery && state.basicsMastery[stage]) ? state.basicsMastery[stage] : {};
            const catalog = window.BASICS_CATALOG || [];
            const breakdown = (window.QuestionEngine && window.QuestionEngine.getMasteryBreakdown && catalog.length)
                ? window.QuestionEngine.getMasteryBreakdown(catalog, stageMap)
                : null;
            const total = breakdown ? breakdown.total : 250;
            const masteredOrDone = breakdown ? Math.max(breakdown.masteredCount, p.completed || 0) : (p.completed || 0);
            const pageEl = document.getElementById(`${elPrefix}-level`);
            const countEl = document.getElementById(`${elPrefix}-count`);
            const barEl = document.getElementById(`${elPrefix}-bar`);
            if (pageEl) pageEl.textContent = `Nivo ${(p.page || 0) + 1}/25`;
            if (countEl) countEl.textContent = breakdown
                ? `${breakdown.masteredCount}/${total} savladano`
                : `${masteredOrDone}/250 naučeno`;
            if (barEl) barEl.style.width = `${Math.min(100, (masteredOrDone / total) * 100)}%`;
        };

        updateStageUI('words', 'basics-words');
        updateStageUI('phrases', 'basics-phrases');
        updateStageUI('sentences', 'basics-sentences');

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        
        requestAnimationFrame(() => {
            modal.classList.remove('opacity-0');
            content.classList.remove('translate-y-full');
        });
    },
    closeBasicsHub: () => {
        const modal = document.getElementById('basics-hub-modal');
        const content = document.getElementById('basics-modal-content');
        if (!modal || !content) return;
        
        modal.classList.add('opacity-0');
        content.classList.add('translate-y-full');
        
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }, 300);
    },
    startAlphabetMode: async (modeKey) => {
        app.closeAlphabetModal();
        // Fallback to start the normal 'alphabet' lesson for now. 
        // We will build the dedicated cursive logic and data next.
        // But we store the chosen mode to apply the specific fonts and filtering.
        state.alphabetMode = modeKey; 
        
        try {
            ACTIVE_LESSON = await window.QuestionEngine.generateAlphabetLesson(modeKey, 10);
            if (!ACTIVE_LESSON || ACTIVE_LESSON.length === 0) {
                app.showToast('Nema dovoljno reči u bazi za ovu lekciju.', 'error');
                return;
            }
            state.currentLevelKey = 'alphabet';
            state.currentSkillId = 'alphabet';
            state.currentLessonIndex = 0;
            state.lastLessonMistakes = 0;
            app.saveStats();
            app.navigate('lesson');
            app.renderQuestion();
        } catch (e) {
            console.error(e);
            app.showToast('Greška!', 'error');
        }
    },
    showGuide: (skillId) => {
        const skill = SKILL_TREE.find(s => s.id === skillId);
        if (!skill) return;
        
        // Pick the correct guide based on learning direction
        const dir = state.settings.learningDirection || 'en_to_sr';
        const guideContent = (dir === 'sr_to_en' && skill.guideHtmlSr) ? skill.guideHtmlSr : skill.guideHtml;
        if (!guideContent) return;

        const modal = document.getElementById('guide-modal');
        document.getElementById('guide-modal-title').innerText = `\u{1F4A1} ${skill.name} / ${skill.nameEn}`;
        document.getElementById('guide-modal-content').innerHTML = guideContent;
        
        modal.classList.remove('hidden');
        modal.style.display = 'flex';
        // Small delay to allow display:flex to apply before transition
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            modal.querySelector('div').classList.remove('translate-y-full');
        }, 10);
    },
    closeGuide: () => {
        const modal = document.getElementById('guide-modal');
        modal.classList.add('opacity-0');
        modal.querySelector('div').classList.add('translate-y-full');
        setTimeout(() => {
            modal.classList.add('hidden');
            modal.style.display = '';
        }, 300);
    },
    showGoalModal: () => {
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('celebrate');
        document.getElementById('goal-modal').classList.remove('hidden');
        app.fireConfetti();
        const icon = document.getElementById('goal-icon');
        if (icon) icon.innerText = "🥳";
    },
    closeGoalModal: () => document.getElementById('goal-modal').classList.add('hidden'),
    fireConfetti: () => {
        const container = document.getElementById('confetti-container');
        const colors = ['#3b82f6', '#fb923c', '#ef4444', '#10b981'];
        for (let i = 0; i < 40; i++) {
            const c = document.createElement('div');
            c.className = 'confetti';
            c.style.left = Math.random() * 100 + 'vw';
            c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            c.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(c);
            setTimeout(() => c.remove(), 4000);
        }
    },
    updateStatsUI: () => {
        document.getElementById('xp-display').innerText = state.xp;
        if (window.HealthEngine && typeof window.HealthEngine.syncAllUI === 'function') {
            window.HealthEngine.syncAllUI();
        } else {
            const hd = document.getElementById('hearts-display');
            if (hd) hd.innerText = (typeof state.hp === 'number' ? `${state.hp}%` : `${(state.hearts ?? 5) * 20}%`);
        }
        document.getElementById('streak-display').innerText = state.streak;
        if (window.HintEngine && typeof window.HintEngine.updateBalanceUI === 'function') {
            window.HintEngine.updateBalanceUI();
        }
        
        // Priority 37 & 56: Sync Streak Retention Header, VIP Countdown & Banner
        if (window.StreakEngine) {
            window.StreakEngine.updateHeaderUI();
            if (typeof window.StreakEngine.updateVipHeaderUI === 'function') {
                window.StreakEngine.updateVipHeaderUI();
            }
            window.StreakEngine.renderHomeBanner();
        }
        
        // Update header XP boost badge
        const headerBoostContainer = document.getElementById('header-xp-boost-container');
        const headerBoostCount = document.getElementById('header-xp-boost-count');
        if (headerBoostContainer && headerBoostCount) {
            headerBoostCount.innerText = (state.inventory && state.inventory.xpBoosts) || 0;
            headerBoostContainer.classList.remove('hidden'); // Always visible
            // Add or remove glow based on > 0
            if (state.inventory && state.inventory.xpBoosts > 0) {
                headerBoostContainer.classList.add('arcade-glow');
            } else {
                headerBoostContainer.classList.remove('arcade-glow');
            }
        }
        
        // Update arcade view XP boost badge if it exists
        const arcadeBoostCount = document.getElementById('xp-boost-count');
        if (arcadeBoostCount && state.inventory) {
            arcadeBoostCount.innerText = state.inventory.xpBoosts || 0;
            arcadeBoostCount.parentElement.classList.remove('hidden'); // Always visible
        }
        document.getElementById('stat-total-xp').innerText = state.xp;
        document.getElementById('stat-current-streak').innerText = state.streak;
        document.getElementById('stat-best-streak').innerText = state.maxStreak;
        document.getElementById('stat-total-lessons').innerText = state.totalLessons;
        const acc = state.totalAnswers > 0 ? Math.round((state.correctAnswers / state.totalAnswers) * 100) : 0;
        document.getElementById('stat-accuracy').innerText = `${acc}%`;
    },
    updateGoalUI: () => {
        const perc = Math.min(100, (state.dailyXP / state.dailyGoal) * 100);
        document.getElementById('goal-ring').style.strokeDashoffset = 125.6 - (perc / 100 * 125.6);
        document.getElementById('goal-percent').innerText = `${Math.round(perc)}%`;
        const xpLeft = Math.max(0, state.dailyGoal - state.dailyXP);
        document.getElementById('goal-xp-left').innerText = xpLeft;
        const lessonsLeft = Math.ceil(xpLeft / 20);
        document.getElementById('goal-lessons-left').innerText = `~${lessonsLeft}`;

        const goalText = document.getElementById('goal-text');
        const goalIcon = document.getElementById('goal-icon');
        const isEn = state.settings.appLanguage === 'en';
        if (perc >= 100) { 
            goalText.innerText = isEn ? "Goal reached! Great job!" : "Cilj ostvaren! Odličan posao!"; 
            goalIcon.innerText = "🥳"; 
        } else { 
            goalText.innerText = isEn ? `${xpLeft} more XP to goal` : `Još ${xpLeft} XP do cilja`; 
            goalIcon.innerText = "🏆"; 
        }
    },
    toggleChart: (p) => {
        state.chartPeriod = p;
        document.querySelectorAll('.chart-toggle-btn').forEach(btn => btn.classList.remove('active', 'bg-blue-500', 'text-white'));

        const btn = document.getElementById(`btn-${p}`);
        btn.classList.add('active');

        document.querySelectorAll('.chart-toggle-btn').forEach(b => {
            if (b.id === `btn-${p}`) {
                b.classList.add('bg-blue-500', 'text-white');
                b.classList.remove('bg-slate-100', 'text-slate-500', 'dark:bg-slate-700', 'dark:text-slate-400');
            } else {
                b.classList.remove('bg-blue-500', 'text-white');
                b.classList.add('bg-slate-100', 'text-slate-500', 'dark:bg-slate-700', 'dark:text-slate-400');
            }
        })

        app.resetDetailBox();
        app.renderChart();
    },
    renderChart: () => {
        const ctx = document.getElementById('xpChart').getContext('2d');
        if (app.chartInstance) app.chartInstance.destroy();

        const isW = state.chartPeriod === 'week';
        const labels = [];
        const chartData = [];

        // Generate last 7 or 30 days
        const days = isW ? 7 : 30;
        for (let i = days - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateStr = d.toISOString().split('T')[0];

            // Label
            if (isW) {
                const dayNames = ['N', 'P', 'U', 'S', 'Č', 'P', 'S'];
                labels.push(dayNames[d.getDay()]);
            } else {
                labels.push(d.getDate());
            }

            // Data
            const dayData = state.history[dateStr];
            chartData.push(dayData ? dayData.lessons : 0);
        }

        // Dark mode colors
        const isDark = state.settings.darkMode;
        const barColor = isDark ? '#3b82f6' : '#3b82f6';
        const tickColor = isDark ? '#94a3b8' : '#64748b';

        app.chartInstance = new Chart(ctx, {
            type: 'bar', data: { labels, datasets: [{ data: chartData, backgroundColor: barColor, borderRadius: 4 }] },
            options: {
                maintainAspectRatio: false, plugins: { legend: false, tooltip: { enabled: false } },
                onClick: (e, items) => {
                    if (items.length > 0) {
                        const idx = items[0].index;
                        document.getElementById('line-lesson-container').classList.add('hidden');
                        document.getElementById('line-time-container').classList.add('hidden');
                        const vLesson = document.getElementById('val-lesson');
                        const vTime = document.getElementById('val-time');
                        vLesson.classList.remove('hidden'); vLesson.innerText = chartData[idx];
                        vTime.classList.remove('hidden'); vTime.innerText = `${chartData[idx] * 3}m`;
                    }
                },
                scales: {
                    y: { display: false, beginAtZero: true },
                    x: { grid: { display: false }, ticks: { font: { size: 9, weight: 'bold' }, color: tickColor } }
                }
            }
        });
    },
    renderRadar: () => {
        const ctx = document.getElementById('skillsRadarChart').getContext('2d');
        if (app.radarInstance) app.radarInstance.destroy();

        const isDark = state.settings.darkMode;
        const pointLabelColor = isDark ? '#94a3b8' : '#64748b';
        const gridColor = isDark ? '#334155' : '#f1f5f9';

        const isEn = state.settings.appLanguage === 'en';
        const labels = Object.keys(state.skills).map(k => {
            if (!isEn) return k;
            const t = { 'Slušanje': 'Listening', 'Govor': 'Speaking', 'Čitanje': 'Reading', 'Pisanje': 'Writing', 'Gramatika': 'Grammar', 'Vokabular': 'Vocabulary' };
            return t[k] || k;
        });

        app.radarInstance = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    data: Object.values(state.skills),
                    backgroundColor: 'rgba(59,130,246,0.1)',
                    borderColor: '#3b82f6',
                    pointBackgroundColor: '#3b82f6',
                    datalabels: {
                        align: 'top',
                        color: isDark ? '#e2e8f0' : '#1e293b',
                        font: { weight: 'bold', size: 10 },
                        padding: 4
                    }
                }]
            },
            plugins: [ChartDataLabels],
            options: {
                maintainAspectRatio: false,
                plugins: { legend: false },
                scales: {
                    r: {
                        min: 0, max: 120, // Raised max to give space for labels
                        ticks: { display: false },
                        pointLabels: { font: { size: 8, weight: '800' }, color: pointLabelColor },
                        grid: { color: gridColor },
                        angleLines: { color: gridColor }
                    }
                }
            }
        });
    },
    generateAILesson: async () => {
        if (state.user && state.user.isGuest) {
            app.showToast(t('toast_guest_ai'), 'error');
            return;
        }
        const btn = document.getElementById('ai-gen-btn');
        const originalText = "✨";
        btn.innerText = "⏳";

        // 1. Check for API Key immediately
        if (!apiKey) {
            app.openApiKeyModal();
            btn.innerText = originalText;
            return;
        }

        // 2. Prepare for API Call
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

        try {
            const isEnToSr = state.settings.learningDirection === 'en_to_sr';
            let promptText = "Generate 5 English vocabulary or grammar questions for a Serbian student learning English. Do not include literal translations in brackets in the question. Return ONLY a valid JSON array of 5 objects: [{ \"q\": \"Prevedi: [Serbian word]\", \"options\": [\"[English option 1]\", \"[English option 2]\", \"[English option 3]\"], \"correct\": \"[exact correct English option string]\", \"explanation\": \"Objašnjenje na srpskom zašto je to tačno.\" }]";
            
            if (isEnToSr) {
                promptText = "Generate 5 Serbian vocabulary or grammar questions for an English student learning Serbian. Do not include literal translations in brackets in the question. Return ONLY a valid JSON array of 5 objects: [{ \"q\": \"Translate: [English word]\", \"options\": [\"[Serbian option 1]\", \"[Serbian option 2]\", \"[Serbian option 3]\"], \"correct\": \"[exact correct Serbian option string]\", \"explanation\": \"Explanation in English why this is correct.\" }]";
            }
            // Updated models list for 2026 compatibility
            const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash', 'gemini-2.0-pro', 'gemini-1.5-flash', 'gemini-1.5-pro'];
            let resp;
            let errors = [];

            // 3. Loop through models
            for (const model of models) {
                try {
                    const fetchPromise = fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }], generationConfig: { responseMimeType: "application/json" } }),
                        signal: controller.signal
                    });

                    resp = await fetchPromise;

                    if (!resp.ok) {
                        errors.push(`${model}: ${resp.status} ${resp.statusText}`);
                        continue;
                    }
                    break; // Success
                } catch (e) {
                    errors.push(`${model}: ${e.message}`);
                    if (e.name === 'AbortError') throw e;
                }
            }

            clearTimeout(timeoutId);

            // 4. Handle No Success
            if (!resp || !resp.ok) {
                throw new Error("Svi modeli neuspešni: " + errors.join(", "));
            }

            const d = await resp.json();
            if (d.error) throw new Error(d.error.message);

            if (!d.candidates || !d.candidates[0] || !d.candidates[0].content) {
                throw new Error("Invalid response format from AI");
            }

            let jsonString = d.candidates[0].content.parts[0].text;
            jsonString = jsonString.replace(/```json/g, "").replace(/```/g, "").trim();
            
            let lessonData = JSON.parse(jsonString);
            if (!Array.isArray(lessonData)) {
                lessonData = [lessonData]; // Fallback in case AI returns a single object
            }
            
            CURRICULUM.AI = { lessons: lessonData };
            app.startLevel('AI');
            btn.innerText = originalText;

        } catch (e) {
            console.error("AI Lesson Error:", e);
            btn.innerText = originalText;
            
            // Extract the real error message
            let msg = e.message;
            if (e.name === 'SyntaxError') msg = "Invalid JSON from AI: " + e.message;
            if (e.message === 'Hard Timeout' || e.name === 'AbortError') msg = "Network timeout.";
            
            // Show exact error in a toast
            app.showToast("Greška: " + msg, "error");
            
            // Only pop the modal if it's explicitly a 400 or 403 API Key error
            if (msg.includes("400") || msg.includes("403") || msg.includes("API_KEY_INVALID")) {
                app.openApiKeyModal("Nevažeći API ključ (400/403). Proveri ključ.");
            }
        }
    },
    saveStats: () => { 
        if (state.streak > state.maxStreak) state.maxStreak = state.streak; 
        localStorage.setItem('serbolingo_stats_' + (state.user ? state.user.name : 'guest'), JSON.stringify(state)); 
    },
    toastQueue: [],
    isToastPlaying: false,
    showToast: (msg, type = 'info') => {
        app.toastQueue.push({msg, type});
        if (!app.isToastPlaying) {
            app.playNextToast();
        }
    },
    playNextToast: () => {
        if (app.toastQueue.length === 0) {
            app.isToastPlaying = false;
            return;
        }
        app.isToastPlaying = true;
        const {msg, type} = app.toastQueue.shift();
        
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        
        let bgColor = 'bg-blue-500';
        let icon = 'ℹ️';
        if (type === 'success') { bgColor = 'bg-green-500'; icon = '✅'; }
        if (type === 'error') { bgColor = 'bg-red-500'; icon = '❌'; }
        
        // Highly compact styling changed to wrap text vertically and fit perfectly between header elements
        toast.className = `${bgColor} text-white px-2 py-1.5 rounded-lg shadow-md font-bold text-[10px] flex items-center justify-center gap-1 transform transition-all duration-300 translate-y-[-10px] opacity-0 pointer-events-auto w-[140px] text-center leading-tight break-words`;
        toast.innerHTML = `<span>${icon}</span> <span>${msg}</span>`;
        
        container.innerHTML = '';
        container.appendChild(toast);
        
        // Animate in
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                toast.classList.remove('translate-y-[-10px]', 'opacity-0');
            });
        });
        
        // Remove after 3.5 seconds, then trigger next
        setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-[-10px]');
            setTimeout(() => {
                if (toast.parentNode) toast.remove();
                app.playNextToast();
            }, 300);
        }, 3500);
    },
    // ─── FUZZY SEARCH & TYPO TOLERANCE ENGINE (Priority 1 & 31) ───
    _levenshtein: (a, b) => {
        if (a === b) return 0;
        if (!a || !a.length) return b ? b.length : 0;
        if (!b || !b.length) return a.length;
        let v0 = new Int16Array(b.length + 1);
        let v1 = new Int16Array(b.length + 1);
        for (let i = 0; i <= b.length; i++) v0[i] = i;
        for (let i = 0; i < a.length; i++) {
            v1[0] = i + 1;
            const aCode = a.charCodeAt(i);
            for (let j = 0; j < b.length; j++) {
                const cost = aCode === b.charCodeAt(j) ? 0 : 1;
                v1[j + 1] = Math.min(v1[j] + 1, v0[j + 1] + 1, v0[j] + cost);
            }
            for (let j = 0; j <= b.length; j++) v0[j] = v1[j];
        }
        return v1[b.length];
    },

    _phoneticNormalize: (str) => {
        if (!str || typeof str !== 'string') return "";
        let s = str.toLowerCase().trim();

        // 1. Cyrillic to Latin transliteration for universal cross-script parity
        const cyrToLat = {
            'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'ђ': 'dj', 'е': 'e',
            'ж': 'z', 'з': 'z', 'и': 'i', 'ј': 'j', 'к': 'k', 'л': 'l', 'љ': 'lj',
            'м': 'm', 'н': 'n', 'њ': 'nj', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's',
            'т': 't', 'ћ': 'c', 'у': 'u', 'ф': 'f', 'х': 'h', 'ц': 'c', 'ч': 'c',
            'џ': 'dz', 'ш': 's'
        };
        s = s.split('').map(ch => cyrToLat[ch] || ch).join('');

        // 2. Phonetic sound substitutions
        s = s.replace(/y/g, 'j');
        s = s.replace(/w/g, 'v');
        s = s.replace(/x/g, 'ks');
        s = s.replace(/q/g, 'k');

        // 3. Multi-letter digraphs & bald Latin
        s = s.replace(/sh/g, 's').replace(/ch/g, 'c').replace(/zh/g, 'z').replace(/dž/g, 'dz');
        s = s.replace(/č/g, 'c').replace(/ć/g, 'c').replace(/š/g, 's').replace(/ž/g, 'z');
        s = s.replace(/đ/g, 'dj');

        return s.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, "").trim();
    },

    _fuzzySearchDictionary: (query) => {
        const qRaw = query.trim().toLowerCase();
        const qPhon = app._phoneticNormalize(qRaw);
        if (!qRaw) return { results: [], suggestion: null, isFuzzy: false };

        // 1. Tier 1: Exact Substring matches
        const exactMatches = [];
        for (let i = 0; i < DICTIONARY.length; i++) {
            const entry = DICTIONARY[i];
            const enL = entry.en.toLowerCase();
            const latL = entry.sr_lat.toLowerCase();
            const cyrL = entry.sr_cyr.toLowerCase();
            if (enL.includes(qRaw) || latL.includes(qRaw) || cyrL.includes(qRaw)) {
                exactMatches.push(entry);
                if (exactMatches.length >= 10) break;
            }
        }

        if (exactMatches.length > 0) {
            return { results: exactMatches, suggestion: null, isFuzzy: false };
        }

        // 2. Tier 2: Phonetic normalized matches (e.g. 'yabuka' -> matches 'jabuka')
        const phoneticMatches = [];
        let bestSuggestion = null;

        for (let i = 0; i < DICTIONARY.length; i++) {
            const entry = DICTIONARY[i];
            const enPhon = app._phoneticNormalize(entry.en);
            const latPhon = app._phoneticNormalize(entry.sr_lat);
            if (enPhon.includes(qPhon) || latPhon.includes(qPhon)) {
                phoneticMatches.push(entry);
                if (!bestSuggestion) {
                    bestSuggestion = latPhon.includes(qPhon) ? entry.sr_lat : entry.en;
                }
                if (phoneticMatches.length >= 10) break;
            }
        }

        if (phoneticMatches.length > 0) {
            return { results: phoneticMatches, suggestion: bestSuggestion, isFuzzy: true };
        }

        // 3. Tier 3: Levenshtein distance matching (typo tolerance)
        const scored = [];
        const maxDist = qRaw.length <= 4 ? 1 : 2;

        for (let i = 0; i < DICTIONARY.length; i++) {
            const entry = DICTIONARY[i];
            const enWords = entry.en.toLowerCase().split(/\s+/);
            const latWords = entry.sr_lat.toLowerCase().split(/\s+/);
            
            let minD = 99;
            let matchedWord = null;

            for (const w of latWords) {
                const d = app._levenshtein(qPhon, app._phoneticNormalize(w));
                if (d < minD) { minD = d; matchedWord = entry.sr_lat; }
            }
            for (const w of enWords) {
                const d = app._levenshtein(qRaw, w);
                if (d < minD) { minD = d; matchedWord = entry.en; }
            }

            if (minD <= maxDist) {
                scored.push({ entry, dist: minD, matchedWord });
            }
        }

        if (scored.length > 0) {
            scored.sort((a, b) => a.dist - b.dist);
            const results = scored.slice(0, 10).map(s => s.entry);
            const suggestion = scored[0].matchedWord;
            return { results, suggestion, isFuzzy: true };
        }

        return { results: [], suggestion: null, isFuzzy: false };
    },

    // ─── OMNI-BAR SEARCH ENGINE ───
    handleSearch: (query) => {
        const clearBtn = document.getElementById('omni-clear');
        if (clearBtn) clearBtn.classList.toggle('hidden', !query);

        clearTimeout(_searchDebounceTimer);
        const container = document.getElementById('search-results');
        if (!query || query.trim().length < 1) {
            if (container) {
                container.innerHTML = '';
                container.classList.add('hidden');
            }
            return;
        }
        // 300ms debounce — UI Freeze Prevention (Section 1)
        _searchDebounceTimer = setTimeout(() => {
            const searchData = app._fuzzySearchDictionary(query);
            app.renderSearchResults(searchData.results, query.trim(), searchData.suggestion, searchData.isFuzzy);
        }, 300);
    },
    setSearchQuery: (word) => {
        const input = document.getElementById('omni-search');
        if (input) {
            input.value = word;
            app.handleSearch(word);
        }
    },
    renderSearchResults: (results, query, suggestion, isFuzzy) => {
        const container = document.getElementById('search-results');
        if (!container) return;
        container.classList.remove('hidden');
        if (!results.length) {
            container.innerHTML = `
                <div class="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-5 text-center shadow-sm">
                    <span class="text-3xl block mb-2">🤷</span>
                    <p class="font-bold text-slate-500 dark:text-slate-400 text-xs">${t('omni_no_results')} "${query}"</p>
                </div>`;
            return;
        }

        let suggestionHtml = '';
        if (isFuzzy && suggestion) {
            const safeSuggestion = suggestion.replace(/'/g, "\\'");
            suggestionHtml = `
            <div class="bg-amber-100 dark:bg-amber-950 border-2 border-amber-400 dark:border-amber-500 rounded-2xl p-3.5 mb-1 flex items-center justify-between shadow-sm">
                <div class="flex items-center gap-2.5">
                    <span class="text-xl">💡</span>
                    <div>
                        <p class="text-xs font-black text-amber-950 dark:text-amber-100">
                            Da li ste mislili: <button onclick="app.setSearchQuery('${safeSuggestion}')" class="font-black underline text-amber-700 dark:text-amber-300 hover:text-amber-600 dark:hover:text-amber-200">${suggestion}</button>?
                        </p>
                        <p class="text-[10px] font-medium text-amber-800 dark:text-amber-300/90">
                            Prikazujemo rezultate za slične reči (ispravljeno sa "${query}").
                        </p>
                    </div>
                </div>
            </div>`;
        }

        container.innerHTML = suggestionHtml + results.map(entry => {
            const genderBadge = entry.gender !== '-' ? `<span class="text-[9px] font-black px-1.5 py-0.5 rounded-md ${
                entry.gender === 'm' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400' :
                entry.gender === 'ž' ? 'bg-pink-100 text-pink-600 dark:bg-pink-900/40 dark:text-pink-400' :
                'bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400'
            }">${entry.gender === 'm' ? t('gender_m') || 'muški' : entry.gender === 'ž' ? t('gender_f') || 'ženski' : t('gender_n') || 'srednji'}</span>` : '';

            const isEnToSr = state.settings.learningDirection === 'en_to_sr';
            const showCyrillic = state.settings.appLanguage === 'sr_cyr';
            const primarySr = showCyrillic ? entry.sr_cyr : entry.sr_lat;
            const secondarySr = showCyrillic ? entry.sr_lat : entry.sr_cyr;
            
            const mainText = isEnToSr ? primarySr : entry.en;
            const subText1 = isEnToSr ? entry.en : primarySr;
            const subText2 = secondarySr;

            return `
            <div class="bg-white dark:bg-slate-800 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-4 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer active:scale-[0.98]" onclick="app.playSound('correct')">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">${entry.emoji}</span>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center gap-2 mb-1">
                            <p class="font-black text-slate-800 dark:text-white text-sm">${mainText}</p>
                            <span class="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">${entry.pos}</span>
                            ${genderBadge}
                        </div>
                        <p class="text-blue-500 font-bold text-xs">${subText1}</p>
                        <p class="text-slate-400 dark:text-slate-500 font-bold text-[10px]">${subText2}</p>
                    </div>
                    <button onclick="event.stopPropagation(); app.toggleFlashcard('${entry.id}')" class="w-10 h-10 flex items-center justify-center rounded-xl transition-all ${state.mistakeLog[entry.id] ? 'text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20' : 'text-slate-300 dark:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'}">
                        <span class="text-xl">★</span>
                    </button>
                </div>
            </div>`;
        }).join('');
    },
    clearSearch: () => {
        document.getElementById('omni-search').value = '';
        const container = document.getElementById('search-results');
        if (container) {
            container.innerHTML = '';
            container.classList.add('hidden');
        }
        document.getElementById('omni-clear').classList.add('hidden');
    },
    toggleFlashcard: (id) => {
        if (!state.mistakeLog) state.mistakeLog = {};
        if (!state.srsData) state.srsData = {};
        if (state.mistakeLog[id] || state.srsData[id]) {
            delete state.mistakeLog[id];
            delete state.srsData[id];
            app.showToast("Uklonjeno iz rečnika / Removed from flashcards", "info");
        } else {
            state.mistakeLog[id] = 5; // Give it high weight so it appears in Practice mode
            if (window.SrsEngine) {
                window.SrsEngine.getWordRecord(id);
            }
            app.showToast("Dodato u rečnik / Added to flashcards!", "success");
        }
        app.saveStats();
        // Re-render search results to update star color
        const query = document.getElementById('omni-search')?.value;
        if (query) app.handleSearch(query);
    },
    editProfileName: () => {
        if (!state.user) return;
        const newName = prompt("Enter your new display name / Unesite novo ime:", state.user.name === "GUEST_USER" ? "Gost" : state.user.name);
        if (newName && newName.trim() !== "") {
            state.user.name = newName.trim();
            localStorage.setItem('serbolingo_stats_' + (state.user ? state.user.name : 'guest'), JSON.stringify(state)); 
            
            // If they are in the auth object, update it so it survives reloads
            const authStr = localStorage.getItem('serbolingo_auth');
            if (authStr) {
                try {
                    const authObj = JSON.parse(authStr);
                    authObj.name = state.user.name;
                    localStorage.setItem('serbolingo_auth', JSON.stringify(authObj));
                } catch (e) {}
            }
            app.updateProfileUI();
            app.showToast("Name updated successfully!", "success");
        }
    },
    logout: () => { 
        localStorage.removeItem('serbolingo_auth');
        // Do not clear serbolingo_stats so it remembers user progress
        sessionStorage.clear(); 
        location.reload(); 
    },
    exportSaveData: () => {
        try {
            const username = state.user ? state.user.name : 'guest';
            const shopData = window.ShopEngine ? window.ShopEngine.getShopData() : {};
            const ghosts = window.GhostEngine ? window.GhostEngine.getRoster() : [];

            const backup = {
                version: '3.0',
                app: 'SerboLingo',
                exportedAt: new Date().toISOString(),
                username: username,
                state: state,
                shop: shopData,
                ghosts: ghosts
            };

            const jsonStr = JSON.stringify(backup, null, 2);
            const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const dlAnchor = document.createElement('a');
            const dateStr = new Date().toISOString().split('T')[0];
            dlAnchor.href = url;
            dlAnchor.download = `serbolingo-backup-${username}-${dateStr}.json`;
            document.body.appendChild(dlAnchor);
            dlAnchor.click();
            document.body.removeChild(dlAnchor);
            URL.revokeObjectURL(url);

            app.showToast('💾 Rezervna kopija je uspešno preuzeta!', 'success');
        } catch (err) {
            console.error('Export failed:', err);
            app.showToast('Greška prilikom izvoza podataka.', 'error');
        }
    },
    importSaveData: (file) => {
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const parsed = JSON.parse(e.target.result);
                if (!parsed.state || !parsed.app) {
                    throw new Error('Nevažeći format SerboLingo fajla.');
                }

                const u = parsed.username || 'Igrač';
                if (!confirm(`Da li želiš da vratiš podatke za profil "${u}"? Trenutni nesačuvani podaci biće zamenjeni.`)) {
                    return;
                }

                // Restore state
                Object.assign(state, parsed.state);

                // Restore shop if present
                if (parsed.shop && window.ShopEngine) {
                    window.ShopEngine.saveShopData(parsed.shop);
                }

                // Restore ghosts if present
                if (parsed.ghosts && window.GhostEngine) {
                    window.GhostEngine.saveRoster(parsed.ghosts);
                }

                // Save restored state to localStorage
                app.saveState();
                app.applyDarkMode();
                app.applyTextScale();
                app.setLearningDirection(state.settings?.learningDirection || 'sr_to_en');
                app.updateProfileUI();

                app.showToast('🎉 Podaci su uspešno vraćeni!', 'success');
                setTimeout(() => location.reload(), 1200);
            } catch (err) {
                console.error('Import error:', err);
                app.showToast('Nevažeći rezervni fajl: ' + err.message, 'error');
            }
        };
        reader.readAsText(file);
    },
    // ─── SOCIAL PROFILE SHARING & BRAGGING CARD (PRIORITY 32.2 UPGRADE) ───
    _shareCardBlob: null,
    _shareCardDataUrl: null,

    getProfileShareData: () => {
        const username = (state.user && state.user.name && state.user.name !== 'GUEST_USER') ? state.user.name : 'Učenik';
        const avatar = (state.user && state.user.avatar) || '👤';
        const totalXp = (state.stats && state.stats.totalXp) || 0;
        const level = Math.max(1, Math.floor(totalXp / 100) + 1);
        const streak = (state.stats && state.stats.streak) || 1;
        const mastered = state.mistakeLog ? Object.keys(state.mistakeLog).length : 0;
        
        let trophies = 0;
        if (window.TrophyCabinet && window.TrophyCabinet.getState) {
            try {
                trophies = Object.keys(window.TrophyCabinet.getState().unlockedMedals || {}).length;
            } catch (e) { trophies = 0; }
        }

        let tierId = 'bronze';
        let tierName = 'Bronzana';
        let tierIcon = '🥉';
        if (window.LeagueEngine && window.LeagueEngine.getLeagueData && window.LeagueEngine.TIERS) {
            try {
                const lData = window.LeagueEngine.getLeagueData();
                tierId = lData.tier || 'bronze';
                const tierObj = window.LeagueEngine.TIERS[tierId] || window.LeagueEngine.TIERS.bronze;
                tierName = tierObj.name || 'Bronzana';
                tierIcon = tierObj.icon || '🥉';
            } catch (e) {}
        }

        let societyName = '';
        if (window.StreakEngine && window.StreakEngine.getSocietyTier) {
            try {
                const soc = window.StreakEngine.getSocietyTier(streak);
                if (soc && soc.name) societyName = soc.name;
            } catch (e) {}
        }

        const equippedTitle = state.equippedTitle || 'Kafanska Legenda';

        let skillsCount = 0;
        if (window.SkillTreeEngine && window.SkillTreeEngine.getProgress) {
            try {
                skillsCount = Object.keys(window.SkillTreeEngine.getProgress() || {}).length;
            } catch (e) { skillsCount = 0; }
        }

        const isLocalFile = window.location.protocol === 'file:' || !window.location.origin || window.location.origin === 'null';
        const baseUrl = isLocalFile ? 'https://iwillrockyoux3.github.io/serbolingo/' : (window.location.origin + window.location.pathname);
        const params = new URLSearchParams({
            user: username,
            lvl: level,
            streak: streak,
            xp: totalXp,
            tr: trophies,
            lg: tierId,
            tt: equippedTitle,
            av: avatar
        });
        const spectatorUrl = `${baseUrl}?${params.toString()}`;

        const shareText = `🔥 Učim srpski na SerboLingo!\n👤 ${username} • Nivo ${level} • Niz: ${streak} dana\n⚡ ${totalXp} XP • 🏆 ${trophies} Trofeja • ${tierIcon} ${tierName} Liga\n🇷🇸 Pridruži se besplatno i izazovi me:\n${spectatorUrl}`;

        return {
            username,
            avatar,
            level,
            streak,
            totalXp,
            mastered,
            trophies,
            tierId,
            tierName,
            tierIcon,
            societyName,
            equippedTitle,
            skillsCount,
            spectatorUrl,
            shareText
        };
    },

    shareProfileCard: async () => {
        try {
            const data = app.getProfileShareData();
            const canvas = document.createElement('canvas');
            canvas.width = 1080;
            canvas.height = 1350; // High-res 4:5 Instagram & social standard
            const ctx = canvas.getContext('2d');

            // Cross-browser roundRect helper
            const drawRoundRect = (x, y, w, h, r) => {
                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(x, y, w, h, r);
                } else {
                    ctx.moveTo(x + r, y);
                    ctx.lineTo(x + w - r, y);
                    ctx.arcTo(x + w, y, x + w, y + r, r);
                    ctx.lineTo(x + w, y + h - r);
                    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
                    ctx.lineTo(x + r, y + h);
                    ctx.arcTo(x, y + h, x, y + h - r, r);
                    ctx.lineTo(x, y + r);
                    ctx.arcTo(x, y, x + r, y, r);
                    ctx.closePath();
                }
            };

            // 1. Deep Midnight Background
            const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
            bgGrad.addColorStop(0, '#090d16');
            bgGrad.addColorStop(0.35, '#111827');
            bgGrad.addColorStop(0.7, '#1e1b4b');
            bgGrad.addColorStop(1, '#090d16');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, 1080, 1350);

            // Subtle Serbian Flag Tricolor on top edge
            ctx.fillStyle = '#C6363C'; // Red
            ctx.fillRect(0, 0, 1080, 14);
            ctx.fillStyle = '#0C4076'; // Blue
            ctx.fillRect(0, 14, 1080, 14);
            ctx.fillStyle = '#FFFFFF'; // White
            ctx.fillRect(0, 28, 1080, 14);

            // 2. Glassmorphic Main Frame Container
            ctx.save();
            ctx.fillStyle = 'rgba(17, 24, 39, 0.82)';
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
            ctx.lineWidth = 3;
            drawRoundRect(60, 65, 960, 1220, 44);
            ctx.fill();
            ctx.stroke();
            ctx.restore();

            // 3. App Header Brand
            ctx.font = '900 46px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#38bdf8';
            ctx.textAlign = 'center';
            ctx.fillText('🇷🇸 SerboLingo', 540, 140);

            ctx.font = '700 20px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#94a3b8';
            ctx.fillText('PASOŠ ZNANJA • LEARNER PASSPORT', 540, 178);

            // 4. Center Avatar Circle
            const avatarCenterY = 285;
            ctx.save();
            ctx.beginPath();
            ctx.arc(540, avatarCenterY, 82, 0, Math.PI * 2);
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#3b82f6';
            ctx.lineWidth = 6;
            ctx.fill();
            ctx.stroke();

            // Avatar Emoji
            ctx.font = '82px system-ui';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(data.avatar, 540, avatarCenterY + 4);
            ctx.restore();

            // Level Pill floating at avatar base
            const lvlPillY = avatarCenterY + 68;
            ctx.save();
            const pillGrad = ctx.createLinearGradient(440, lvlPillY, 640, lvlPillY);
            pillGrad.addColorStop(0, '#f59e0b');
            pillGrad.addColorStop(1, '#d97706');
            ctx.fillStyle = pillGrad;
            ctx.strokeStyle = '#fef3c7';
            ctx.lineWidth = 2;
            drawRoundRect(445, lvlPillY, 190, 36, 18);
            ctx.fill();
            ctx.stroke();
            ctx.font = '900 18px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#0f172a';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(`⭐ NIVO ${data.level}`, 540, lvlPillY + 18);
            ctx.restore();

            // 5. User Name & Equipped Title
            ctx.font = '900 46px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'alphabetic';
            ctx.fillText(data.username, 540, 440);

            // Title & League Tier in one cohesive subtitle
            const titleSubtitle = `${data.tierIcon} ${data.tierName} Liga • ✨ ${data.equippedTitle}`;
            ctx.font = '700 24px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#fbbf24';
            ctx.fillText(titleSubtitle, 540, 480);

            // 6. 4-Box Stats Grid (2 rows x 2 cols)
            const boxW = 420;
            const boxH = 115;
            const col1X = 100;
            const col2X = 560;

            const gridStats = [
                // Row 1
                { x: col1X, y: 520, label: 'DNEVNI NIZ', val: `🔥 ${data.streak} Dana`, sub: data.societyName ? `👑 ${data.societyName}` : 'Aktivni Učenik', color: '#f97316' },
                { x: col2X, y: 520, label: 'UKUPNO ISKUSTVO', val: `⚡ ${data.totalXp}`, sub: 'XP Poena Znanja', color: '#eab308' },
                // Row 2
                { x: col1X, y: 655, label: 'TROFEJI & MEDALJE', val: `🏆 ${data.trophies}`, sub: 'Osvojenih Odlikovanja', color: '#a855f7' },
                { x: col2X, y: 655, label: 'SAVLAĐANO REČI', val: `⭐ ${data.mastered}`, sub: 'U Rečniku & SRS-u', color: '#10b981' }
            ];

            gridStats.forEach(st => {
                ctx.save();
                ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
                ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
                ctx.lineWidth = 2;
                drawRoundRect(st.x, st.y, boxW, boxH, 22);
                ctx.fill();
                ctx.stroke();

                // Value
                ctx.font = '900 32px Inter, system-ui, sans-serif';
                ctx.fillStyle = st.color;
                ctx.textAlign = 'center';
                ctx.fillText(st.val, st.x + boxW / 2, st.y + 50);

                // Label
                ctx.font = '800 15px Inter, system-ui, sans-serif';
                ctx.fillStyle = '#94a3b8';
                ctx.fillText(st.label, st.x + boxW / 2, st.y + 78);

                // Subtitle
                ctx.font = '600 13px Inter, system-ui, sans-serif';
                ctx.fillStyle = '#64748b';
                ctx.fillText(st.sub, st.x + boxW / 2, st.y + 98);
                ctx.restore();
            });

            // 7. Skills & Curriculum Progress Bar Banner
            const skillBoxY = 795;
            const skillBoxW = 880;
            ctx.save();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.2)';
            ctx.lineWidth = 2;
            drawRoundRect(col1X, skillBoxY, skillBoxW, 125, 22);
            ctx.fill();
            ctx.stroke();

            // Progress Header
            ctx.font = '800 17px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#94a3b8';
            ctx.textAlign = 'left';
            ctx.fillText('👑 NAPREDAK U STABLU ZNANJA', col1X + 30, skillBoxY + 40);

            ctx.font = '900 24px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#38bdf8';
            ctx.textAlign = 'right';
            ctx.fillText(`${data.skillsCount} / 82 Celina`, col1X + skillBoxW - 30, skillBoxY + 40);

            // Progress Bar Track
            const barX = col1X + 30;
            const barY = skillBoxY + 65;
            const barW = skillBoxW - 60;
            const barH = 16;
            ctx.fillStyle = '#1e293b';
            drawRoundRect(barX, barY, barW, barH, 8);
            ctx.fill();

            // Progress Bar Fill
            const pct = Math.max(0.04, Math.min(1, data.skillsCount / 82));
            const fillW = Math.round(barW * pct);
            const fillGrad = ctx.createLinearGradient(barX, 0, barX + fillW, 0);
            fillGrad.addColorStop(0, '#38bdf8');
            fillGrad.addColorStop(1, '#3b82f6');
            ctx.fillStyle = fillGrad;
            drawRoundRect(barX, barY, fillW, barH, 8);
            ctx.fill();

            // Progress Subtitle
            ctx.font = '600 13px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#64748b';
            ctx.textAlign = 'left';
            ctx.fillText(`Završeno ${Math.round(pct * 100)}% celokupnog nastavnog programa`, barX, skillBoxY + 105);
            ctx.restore();

            // 8. Footer Call To Action & Learner Invitation
            ctx.font = '900 30px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.fillText('Učim srpski na SerboLingo! 🇷🇸', 540, 975);

            ctx.font = '600 21px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#94a3b8';
            ctx.fillText('100% Besplatna & Offline Aplikacija za Jezik', 540, 1015);

            ctx.font = '800 20px Inter, system-ui, sans-serif';
            ctx.fillStyle = '#38bdf8';
            ctx.fillText('Započni svoj niz • serbolingo.app', 540, 1055);

            // Bottom subtle Tricolor Accent
            ctx.fillStyle = '#C6363C';
            ctx.fillRect(100, 1240, 293, 8);
            ctx.fillStyle = '#0C4076';
            ctx.fillRect(393, 1240, 293, 8);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(686, 1240, 294, 8);

            // Cache Blob & DataURL
            app._shareCardDataUrl = canvas.toDataURL('image/png');
            canvas.toBlob((blob) => {
                app._shareCardBlob = blob;
            }, 'image/png');

            // Open Share Sheet Modal
            const previewImg = document.getElementById('share-profile-preview-img');
            if (previewImg) previewImg.src = app._shareCardDataUrl;

            const modal = document.getElementById('share-profile-modal');
            if (modal) {
                modal.classList.remove('hidden');
                modal.classList.add('flex');
            }
            if (window.TouchHaptics) window.TouchHaptics.play('modal_pop');

        } catch (err) {
            console.error('Share profile failed:', err);
            app.showToast('Greška prilikom pripreme profila.', 'error');
        }
    },

    closeShareProfileModal: () => {
        const modal = document.getElementById('share-profile-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    },

    shareToSocial: async (platform) => {
        const data = app.getProfileShareData();
        const username = data.username;
        const text = data.shareText;
        const url = data.spectatorUrl;

        // Ensure Blob exists
        const blob = app._shareCardBlob;
        const file = blob ? new File([blob], `serbolingo-profil-${username.toLowerCase().replace(/[^a-z0-9]/g, '_')}.png`, { type: 'image/png' }) : null;

        if (platform === 'whatsapp') {
            const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
            window.open(waUrl, '_blank');
            app.addXp(10);
            app.showToast('💬 WhatsApp deljenje pokrenuto! (+10 XP)', 'success');
        } else if (platform === 'telegram') {
            const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`🔥 Moj profil na SerboLingo!\nNivo ${data.level} • Niz: ${data.streak}d • ⚡ ${data.totalXp} XP`)}`;
            window.open(tgUrl, '_blank');
            app.addXp(10);
            app.showToast('✈️ Telegram deljenje pokrenuto! (+10 XP)', 'success');
        } else if (platform === 'twitter') {
            const tweetText = `Učim srpski na SerboLingo! 🔥 Moj niz: ${data.streak} dana | Nivo ${data.level} | ⚡ ${data.totalXp} XP! 🇷🇸 #SerboLingo #Serbian #LanguageLearning`;
            const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(url)}`;
            window.open(twUrl, '_blank');
            app.addXp(10);
            app.showToast('🐦 X (Twitter) deljenje pokrenuto! (+10 XP)', 'success');
        } else if (platform === 'facebook') {
            const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
            window.open(fbUrl, '_blank');
            app.addXp(10);
            app.showToast('📘 Facebook deljenje pokrenuto! (+10 XP)', 'success');
        } else if (platform === 'instagram') {
            // Instagram Stories: Native file share on mobile, or clipboard copy on desktop
            if (navigator.share && file && navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        title: `SerboLingo Profil: ${username}`,
                        text: text,
                        files: [file]
                    });
                    app.addXp(10);
                    app.showToast('📱 Podeljeno na Instagram Stories! (+10 XP)', 'success');
                    return;
                } catch (e) {}
            }
            // Fallback: Copy image and open Instagram
            await app.copyProfileCardImage();
            window.open('https://www.instagram.com', '_blank');
            app.showToast('📱 Slika je kopirana! Možeš je dodati u Instagram Story.', 'info');
        } else {
            // Generic 'more' / Web Share API
            if (navigator.share) {
                try {
                    const sharePayload = {
                        title: `SerboLingo Profil: ${username}`,
                        text: text,
                        url: url
                    };
                    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
                        sharePayload.files = [file];
                    }
                    await navigator.share(sharePayload);
                    app.addXp(10);
                    app.showToast('✨ Profil uspešno podeljen! (+10 XP)', 'success');
                    return;
                } catch (e) {}
            }
            app.copyProfileShareLink();
        }
    },

    copyProfileShareLink: async () => {
        const data = app.getProfileShareData();
        try {
            await navigator.clipboard.writeText(data.shareText);
            app.addXp(10);
            app.showToast('🔗 Link profila sa porukom je kopiran! (+10 XP)', 'success');
        } catch (e) {
            // Fallback input copy
            const temp = document.createElement('textarea');
            temp.value = data.shareText;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            app.addXp(10);
            app.showToast('🔗 Link profila je kopiran! (+10 XP)', 'success');
        }
    },

    copyProfileCardImage: async () => {
        try {
            if (app._shareCardBlob && window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) {
                await navigator.clipboard.write([
                    new ClipboardItem({ 'image/png': app._shareCardBlob })
                ]);
                app.addXp(10);
                app.showToast('🖼️ Slika profila je kopirana! Nalepi je (Ctrl+V) u čet. (+10 XP)', 'success');
                return;
            }
        } catch (e) {
            console.warn('Clipboard image write failed:', e);
        }
        // Fallback: download the image
        app.downloadProfileCardImage();
    },

    downloadProfileCardImage: () => {
        const data = app.getProfileShareData();
        const username = data.username.toLowerCase().replace(/[^a-z0-9]/g, '_');
        const dlAnchor = document.createElement('a');
        dlAnchor.href = app._shareCardDataUrl || '';
        dlAnchor.download = `serbolingo-pasos-${username}.png`;
        document.body.appendChild(dlAnchor);
        dlAnchor.click();
        document.body.removeChild(dlAnchor);
        app.addXp(10);
        app.showToast('💾 HD Pasoš je preuzet! (+10 XP)', 'success');
    },

    openSpectatorModal: (spec) => {
        const modal = document.getElementById('spectator-profile-modal');
        if (!modal) return;

        const nameEl = document.getElementById('spec-name');
        const calloutEl = document.getElementById('spec-callout-name');
        const avatarEl = document.getElementById('spec-avatar');
        const lvlEl = document.getElementById('spec-level-badge');
        const titleEl = document.getElementById('spec-title');
        const leagueEl = document.getElementById('spec-league');
        const streakEl = document.getElementById('spec-streak');
        const xpEl = document.getElementById('spec-xp');
        const trEl = document.getElementById('spec-trophies');

        const userName = spec.user || 'Učenik';
        if (nameEl) nameEl.textContent = userName;
        if (calloutEl) calloutEl.textContent = userName;
        if (avatarEl) avatarEl.textContent = spec.av || '👤';
        if (lvlEl) lvlEl.textContent = `NIVO ${spec.lvl || 1}`;
        if (titleEl) titleEl.textContent = `✨ ${spec.tt || 'Kafanska Legenda'} ✨`;

        // League lookup
        let lgText = '🥉 Bronzana Liga';
        if (window.LeagueEngine && window.LeagueEngine.TIERS) {
            const t = window.LeagueEngine.TIERS[spec.lg] || window.LeagueEngine.TIERS.bronze;
            if (t) lgText = `${t.icon || '🏆'} ${t.name} Liga`;
        }
        if (leagueEl) leagueEl.textContent = lgText;
        if (streakEl) streakEl.textContent = `🔥 ${spec.streak || 1}d`;
        if (xpEl) xpEl.textContent = `⚡ ${spec.xp || 0}`;
        if (trEl) trEl.textContent = `🏆 ${spec.tr || 0}`;

        modal.classList.remove('hidden');
        modal.classList.add('flex');
        if (window.TouchHaptics) window.TouchHaptics.play('modal_pop');
    },

    closeSpectatorModal: () => {
        const modal = document.getElementById('spectator-profile-modal');
        if (modal) {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }
    },
    endLesson: () => { 
        if (typeof GrammarEngine !== 'undefined' && GrammarEngine.hideTooltip) {
            GrammarEngine.hideTooltip();
        }
        if (confirm(t('lesson_quit'))) {
            if (typeof app.stopMicRecognition === 'function') app.stopMicRecognition();
            if (window.HealthEngine && typeof window.HealthEngine.stopHeartbeat === 'function') {
                window.HealthEngine.stopHeartbeat();
            }
            state.tierWorkout = null;
            state.basicsWorkout = null;
            state._classroomBadge = null;
            const wasClassroom = state.lessonMode && state.lessonMode.startsWith('classroom_');
            state.lessonMode = 'standard';
            if (wasClassroom && window.ClassroomEngine && typeof window.ClassroomEngine.abortActiveLesson === 'function') {
                window.ClassroomEngine.abortActiveLesson();
            }
            app.navigate(state.currentSkillId === 'mistakes' ? 'mistakes' : 'home');
        }
    },
    // ─── LOCALIZATION ENGINE ───
    applyLanguage: () => {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            const target = el.getAttribute('data-i18n-attr');
            if (target === 'placeholder') {
                el.placeholder = t(key);
            } else {
                el.innerText = t(key);
            }
        });
    },
    setAppLanguage: (lang) => {
        state.settings.appLanguage = lang;
        app.applyLanguage();
        app.saveStats();
        // Update the language selector active states
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.remove('ring-2', 'ring-blue-500', 'bg-blue-50', 'dark:bg-blue-900/30');
            if (btn.dataset.lang === lang) {
                btn.classList.add('ring-2', 'ring-blue-500', 'bg-blue-50', 'dark:bg-blue-900/30');
            }
        });
        if (window.PlacementEngine && typeof window.PlacementEngine.renderHomeBanner === 'function') {
            window.PlacementEngine.renderHomeBanner();
        }
    },
    setLearningDirection: (dir) => {
        state.settings.learningDirection = dir;
        // Auto-set app language based on direction
        // en_to_sr = user speaks English, learning Serbian → app UI in English
        // sr_to_en = user speaks Serbian, learning English → app UI in Serbian (Latinica)
        state.settings.appLanguage = (dir === 'en_to_sr') ? 'en' : 'sr_lat';
        app.saveStats();
        // Update active state on direction buttons
        document.querySelectorAll('.dir-btn').forEach(btn => {
            btn.classList.remove('ring-2', 'ring-blue-500', 'bg-blue-50', 'dark:bg-blue-900/30');
            if (btn.dataset.dir === dir) {
                btn.classList.add('ring-2', 'ring-blue-500', 'bg-blue-50', 'dark:bg-blue-900/30');
            }
        });
        app.applyLanguage();
        app.updateProfileUI();
        app.updateStatsUI();
        
        // Refresh placement test banner
        if (window.PlacementEngine && typeof window.PlacementEngine.renderHomeBanner === 'function') {
            window.PlacementEngine.renderHomeBanner();
        }
        
        // Refresh roleplay list if we are currently looking at it
        if (window.RoleplayEngine && typeof window.RoleplayEngine.renderScenarioList === 'function') {
            window.RoleplayEngine.renderScenarioList();
        }
        
        // Refresh Explore Hub to load the correct library
        if (window.ExploreHub && typeof window.ExploreHub.refresh === 'function') {
            window.ExploreHub.refresh();
        }
        // Refresh Učionica Classroom labels & view if active
        if (window.ClassroomEngine && typeof window.ClassroomEngine.renderHomeTrack === 'function') {
            window.ClassroomEngine.renderHomeTrack();
        }
        if (window.VipEngine && typeof window.VipEngine.syncVipUI === 'function') {
            window.VipEngine.syncVipUI();
        }
    },
    // ─── HARDCORE IMMERSION ENGINE (Priority 34) ───
    toggleHardcoreImmersion: () => {
        state.settings.hardcoreImmersion = !state.settings.hardcoreImmersion;
        app.saveStats();
        app.applyLanguage();
        app.updateImmersionUI();
        app.updateProfileUI();
        if (window.ClassroomEngine && typeof ClassroomEngine.renderHomeTrack === 'function') {
            ClassroomEngine.renderHomeTrack();
        }
        const isCyr = state.settings.appLanguage === 'sr_cyr';
        if (state.settings.hardcoreImmersion) {
            const msg = isCyr ? '🇷🇸 Имерзија активна! 100% српски интерфејс.' : '🇷🇸 Imerzija aktivna! 100% srpski interfejs.';
            app.showToast(msg, 'success');
        } else {
            const msg = isCyr ? 'Имерзија искључена.' : 'Hardcore Imerzija isključena.';
            app.showToast(msg, 'info');
        }
    },
    updateImmersionUI: () => {
        const isImmersion = !!(state.settings && state.settings.hardcoreImmersion);
        const btn = document.getElementById('btn-immersion');
        const knob = document.getElementById('knob-immersion');
        if (btn && knob) {
            if (isImmersion) {
                btn.classList.remove('bg-slate-200', 'dark:bg-slate-700');
                btn.classList.add('bg-red-500');
                knob.classList.add('translate-x-5');
            } else {
                btn.classList.remove('bg-red-500');
                btn.classList.add('bg-slate-200', 'dark:bg-slate-700');
                knob.classList.remove('translate-x-5');
            }
        }
        const badge = document.getElementById('header-immersion-badge');
        if (badge) {
            if (isImmersion) {
                badge.classList.remove('hidden');
                badge.classList.add('inline-flex');
            } else {
                badge.classList.add('hidden');
                badge.classList.remove('inline-flex');
            }
        }
    },
    playSound: (type) => {
        if (!app.audioCtx) app.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const vol = state.settings.volume.sfx;
        if (vol <= 0) return;
        if (app.audioCtx.state === 'suspended') app.audioCtx.resume();
        const ctx = app.audioCtx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        if (type === 'correct') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.1 * vol, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01 * vol, ctx.currentTime + 0.5);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.5);
        } else if (type === 'incorrect') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.1 * vol, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01 * vol, ctx.currentTime + 0.3);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.3);
        }
    },
    openApiKeyModal: (msg) => {
        document.getElementById('api-key-modal').classList.remove('hidden');
        document.getElementById('api-key-input').focus();
        const err = document.getElementById('api-modal-error');
        if (msg) {
            err.innerText = msg;
            err.classList.remove('hidden');
        } else {
            err.classList.add('hidden');
        }
    },
    closeApiKeyModal: () => {
        document.getElementById('api-key-modal').classList.add('hidden');
    },
    saveApiKeyFromModal: () => {
        const input = document.getElementById('api-key-input');
        const val = input.value.trim();
        if (!val) {
            const err = document.getElementById('api-modal-error');
            err.innerText = "Molimo unesite ključ.";
            err.classList.remove('hidden');
            return;
        }
        apiKey = val;
        localStorage.setItem('serbolingo_api_key', apiKey);
        app.closeApiKeyModal();
        alert("Ključ sačuvan! Pokušajte ponovo funkciju.");
    },

    showExplanation: () => {
        document.getElementById('explanation-buttons').classList.add('hidden');
        document.getElementById('explanation-content').classList.remove('hidden');
        document.getElementById('explanation-text').classList.remove('hidden');
        const l = ACTIVE_LESSON[state.currentLessonIndex];
        const expText = document.getElementById('explanation-text');
        
        let text = null;
        if (l.explanation) {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            text = (isSrToEn && l.explanation_rev) ? l.explanation_rev : l.explanation;
        } else if (l.guide) {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const guideObj = (isSrToEn && l.guide_rev) ? l.guide_rev : l.guide;
            if (guideObj[state.userSelection]) {
                text = guideObj[state.userSelection];
                if (isSrToEn) text = text.replace(/ means /g, ' znači ');
                else text = text.replace(/ znači /g, ' means ');
            }
        }
        
        if (!text && (l.type.startsWith('alphabet_') || l.type === 'whiteboard')) {
            const isSrToEn = state.settings.learningDirection === 'sr_to_en';
            const tgt = l.targetLetter || l;
            if (tgt.word && tgt.word.en) {
                // it's a standard word object
                text = isSrToEn 
                    ? `Slovo predstavlja reč "${tgt.word.sr}" (${tgt.word.en}).` 
                    : `The letter stands for the word "${tgt.word.sr}" (${tgt.word.en}).`;
            } else if (tgt.upper) {
                // it's from ALPHABET_DATA directly
                text = isSrToEn
                    ? `Ovo slovo predstavlja reč "${tgt.word}" (${tgt.en}).`
                    : `This letter stands for the word "${tgt.word}" (${tgt.en}).`;
            } else if (l.audioWord) {
                text = isSrToEn
                    ? `Tražena reč je bila "${l.audioWord}".`
                    : `The required word was "${l.audioWord}".`;
            }
        }
        
        const finalText = text || (state.settings.appLanguage === 'en' ? "No explanation available." : "Nema dodatnog objašnjenja.");
        const headerText = state.settings.appLanguage === 'en' ? "💡 Offline Explanation (Prepared)" : "💡 Offline Objašnjenje (Pripremljeno)";
        
        expText.innerHTML = `<span class="block mb-2 text-[10px] font-black text-purple-500 uppercase tracking-widest border-b border-purple-100 pb-1">${headerText}</span>${finalText}`;
    },
    showAIExplanation: async () => {
        const expText = document.getElementById('explanation-text');
        document.getElementById('explanation-buttons').classList.add('hidden');
        document.getElementById('explanation-content').classList.remove('hidden');
        expText.classList.remove('hidden');
        expText.innerHTML = '<span class="animate-pulse">🤖 Generisanje objašnjenja...</span>';

        // 1. Check API Key
        if (!apiKey) {
            expText.innerHTML = `
                <div class="p-2">
                    <p class="text-xs text-slate-500 mb-2">Za AI objašnjenje potreban je Google Gemini API ključ.</p>
                    <button onclick="app.openApiKeyModal()" class="text-xs bg-blue-500 text-white px-3 py-1 rounded shadow hover:bg-blue-600 transition-colors">
                        🔑 Unesi Ključ
                    </button>
                    <button onclick="app.resetExplanationUI()" class="ml-2 text-xs text-blue-500 underline">Nazad</button>
                </div>
            `;
            return;
        }

        // 2. Prepare API Call
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s

        try {
            const l = ACTIVE_LESSON[state.currentLessonIndex];
            const isEnToSr = state.settings.learningDirection === 'en_to_sr';
            const lang = isEnToSr ? "English" : "Serbian";
            
            // Reconstruct the exact question text the user saw
            let questionText = (state.settings.learningDirection === 'sr_to_en' && l.q_rev) ? l.q_rev : l.q;
            let correctText = (state.settings.learningDirection === 'sr_to_en' && l.correct_rev) ? l.correct_rev : l.correct;
            
            if (l.type && l.type.startsWith('alphabet_') && l.targetLetter) {
                correctText = l.targetLetter.upper;
                if (!questionText) questionText = l.targetLetter.word;
            } else if (l.type === 'whiteboard') {
                correctText = (state.settings.learningDirection === 'sr_to_en' && l.target_rev) ? l.target_rev : l.target;
            }
            
            let promptText = "";
            if (l.type === 'multiple_choice' || !l.type) {
                const optionsText = (state.settings.learningDirection === 'sr_to_en' && l.options_rev) ? l.options_rev.join(', ') : (l.options ? l.options.join(', ') : "");
                promptText = `Explain in ${lang} why '${state.userSelection}' is incorrect for the question '${questionText}' (correct answer is '${correctText}'). Also, briefly explain all 3 options: [${optionsText}].`;
            } else {
                promptText = `Explain in ${lang} why '${state.userSelection}' is incorrect for the question '${questionText}' (correct answer is '${correctText}'). Briefly explain why the correct answer is what it is.`;
            }

            promptText += ` 
CRITICAL CONSTRAINTS:
1. Be extremely concise and punchy. Do NOT write a long essay or intro/outro paragraphs. 
2. Use exactly one short bullet point per option to explain what it means.
3. The language is SERBIAN (srpski). NEVER use the word 'Croatian' or 'hrvatski'. Always say 'Serbian' or 'srpski'.`;

            // Updated models list for 2026 compatibility
            const models = ['gemini-2.5-flash', 'gemini-2.5-pro', 'gemini-2.0-flash', 'gemini-2.0-pro', 'gemini-1.5-flash', 'gemini-1.5-pro'];
            let resp;
            let errors = [];

            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Hard Timeout')), 12000)
            );

            // 3. Loop through models
            for (const model of models) {
                try {
                    const fetchPromise = fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] }),
                        signal: controller.signal
                    });

                    resp = await Promise.race([fetchPromise, timeoutPromise]);

                    if (!resp.ok) {
                        errors.push(`${model}: ${resp.status}`);
                        continue;
                    }
                    break;
                } catch (e) {
                    errors.push(`${model}: ${e.message}`);
                    if (e.message === 'Hard Timeout' || e.name === 'AbortError') throw e;
                }
            }

            clearTimeout(timeoutId);

            // 4. Handle Failure
            if (!resp || !resp.ok) {
                throw new Error("Svi modeli neuspešni: " + errors.join(", "));
            }

            const d = await resp.json();
            if (d.error) throw new Error(d.error.message || "API Error");
            if (!d.candidates || !d.candidates[0] || !d.candidates[0].content) throw new Error("Prazan odgovor od servera.");

            // 5. Success Display
            expText.innerText = d.candidates[0].content.parts[0].text;

        } catch (e) {
            console.error("AI Error:", e);
            let msg = e.message;
            if (e.message === 'Hard Timeout' || e.name === 'AbortError') msg = "Isteklo vreme.";

            expText.innerHTML = `
                <div class="text-red-500 font-bold text-xs mb-2">Greška: ${msg}</div>
                <div class="flex gap-2">
                    <button class="text-blue-500 underline text-xs" onclick="app.showAIExplanation()">Probaj ponovo</button>
                    <button class="text-blue-500 underline text-xs" onclick="app.openApiKeyModal('Proveri svoj API key.')">Proveri API key</button>
                    <button class="text-slate-400 underline text-xs" onclick="app.resetExplanationUI()">Zatvori</button>
                </div>
            `;
        }
    },
    clearKey: () => {
        localStorage.removeItem('serbolingo_api_key');
        apiKey = "";
        app.resetExplanationUI();
        alert("API Ključ obrisan. Pokušajte ponovo.");
    },
    resetExplanationUI: () => {
        document.getElementById('explanation-content').classList.add('hidden');
        document.getElementById('explanation-buttons').classList.remove('hidden');
    },

    // ======== PWA (PROGRESSIVE WEB APP) CONTROLLER (Priority 19) ========
    initPwa: () => {
        // 1. Safe Service Worker Registration with Instant Auto-Update
        // Guard against file:/// protocol which blocks service workers with SecurityError
        if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:' || location.hostname === 'localhost')) {
            let refreshing = false;
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                if (!refreshing) {
                    refreshing = true;
                    console.log('[PWA] Novi Service Worker je preuzeo kontrolu — osvežavam za najnovije fajlove...');
                    window.location.reload();
                }
            });

            navigator.serviceWorker.register('./sw.js').then((reg) => {
                console.log('[PWA] Service Worker registered with scope:', reg.scope);

                // Proactively check for new version from server on every load
                reg.update().catch(() => {});

                // If a worker is already waiting, tell it to take over immediately
                if (reg.waiting && reg.waiting.postMessage) {
                    reg.waiting.postMessage({ type: 'SKIP_WAITING' });
                }

                reg.onupdatefound = () => {
                    const installingWorker = reg.installing;
                    if (installingWorker) {
                        installingWorker.onstatechange = () => {
                            if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                console.log('[PWA] Nova verzija SerboLingo aplikacije je spremna — aktiviram odmah...');
                                if (installingWorker.postMessage) {
                                    installingWorker.postMessage({ type: 'SKIP_WAITING' });
                                }
                            }
                        };
                    }
                };
            }).catch((err) => {
                console.warn('[PWA] Service Worker registration failed:', err);
            });
        }

        // 2. Capture beforeinstallprompt event for custom install CTA
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            state.deferredPwaPrompt = e;
            console.log('[PWA] beforeinstallprompt captured and ready');
            app.updatePwaInstallUi();
        });

        // 3. Track successful installation
        window.addEventListener('appinstalled', () => {
            state.deferredPwaPrompt = null;
            console.log('[PWA] App successfully installed!');
            app.updatePwaInstallUi();
            if (window.app && window.app.showToast) {
                app.showToast('🎉 SerboLingo je uspešno instaliran na početni ekran!', 'success');
            }
        });

        // Initial UI check
        app.updatePwaInstallUi();
    },

    purgeCodeCacheAndReload: async () => {
        try {
            if (window.app && window.app.showToast) {
                app.showToast('Učitavanje najnovije verzije koda...', 'info');
            }
            if ('caches' in window) {
                const keys = await caches.keys();
                await Promise.all(keys.map(k => caches.delete(k)));
            }
            if ('serviceWorker' in navigator) {
                const regs = await navigator.serviceWorker.getRegistrations();
                for (const r of regs) {
                    await r.unregister();
                }
            }
            if (window.sessionStorage) {
                try { sessionStorage.clear(); } catch(e){}
            }
            localStorage.setItem('serbolingo_app_version', '38');
            // Force bypass of Chrome mobile HTTP disk cache via timestamped redirect
            const freshUrl = window.location.origin + window.location.pathname + '?_hard=' + Date.now();
            window.location.replace(freshUrl);
        } catch (e) {
            window.location.replace(window.location.origin + window.location.pathname + '?_hard=' + Date.now());
        }
    },

    isNativeApp: () => {
        return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
    },

    isPwaStandalone: () => {
        return app.isNativeApp() ||
               window.matchMedia('(display-mode: standalone)').matches ||
               window.navigator.standalone === true ||
               (typeof document !== 'undefined' && document.referrer && document.referrer.includes('android-app://'));
    },

    installPwa: async () => {
        if (state.deferredPwaPrompt) {
            try {
                state.deferredPwaPrompt.prompt();
                const choiceResult = await state.deferredPwaPrompt.userChoice;
                if (choiceResult && choiceResult.outcome === 'accepted') {
                    console.log('[PWA] User accepted the install prompt');
                } else {
                    console.log('[PWA] User dismissed the install prompt');
                }
                state.deferredPwaPrompt = null;
                app.updatePwaInstallUi();
            } catch (err) {
                console.warn('[PWA] Error launching install prompt:', err);
            }
            return;
        }

        // iOS Safari detection
        const isIos = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());
        const iosInstructions = document.getElementById('pwa-ios-instructions');
        if (isIos) {
            if (iosInstructions) iosInstructions.classList.toggle('hidden');
            return;
        }

        // Fallback for browsers / environments without deferred prompt
        if (app.isPwaStandalone()) {
            if (window.app && window.app.showToast) {
                app.showToast('✅ SerboLingo je već pokrenut kao instalirana aplikacija!', 'info');
            }
        } else {
            if (window.app && window.app.showToast) {
                app.showToast('💡 Otvorite meni browsera (⋮) i kliknite "Instaliraj aplikaciju".', 'info');
            }
        }
    },

    dismissPwaBanner: (isAuto = false) => {
        const floatingBanner = document.getElementById('pwa-floating-banner');
        if (floatingBanner) {
            floatingBanner.classList.add('opacity-0');
            setTimeout(() => {
                floatingBanner.classList.add('hidden');
                floatingBanner.classList.remove('opacity-0');
            }, 500);
        }
        if (app._pwaBannerTimer) {
            clearTimeout(app._pwaBannerTimer);
            app._pwaBannerTimer = null;
        }
        try {
            // Dismiss for 7 days so it never bugs the user
            localStorage.setItem('serbolingo_pwa_dismissed', Date.now().toString());
        } catch (e) {}
    },

    updatePwaInstallUi: () => {
        const installContainer = document.getElementById('pwa-install-container');
        const installedBadge = document.getElementById('pwa-installed-badge');
        const nativeBadge = document.getElementById('native-installed-badge');
        const playstoreCard = document.getElementById('playstore-option-card');
        const pwaCard = document.getElementById('pwa-option-card');
        const iosInstructions = document.getElementById('pwa-ios-instructions');
        const floatingBanner = document.getElementById('pwa-floating-banner');
        const bannerTitle = document.getElementById('pwa-banner-title');
        const bannerText = document.getElementById('pwa-banner-text');
        const bannerBtnText = document.getElementById('pwa-banner-btn-text');

        const isNative = app.isNativeApp();
        const isStandalone = app.isPwaStandalone();
        const isIos = /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase());

        // Language & Script detection
        const isEnToSr = state.settings && state.settings.learningDirection === 'en_to_sr';
        const isHardcore = state.settings && state.settings.hardcoreImmersion;
        const isCyrillic = state.settings && (state.settings.script === 'cyrillic' || state.settings.appLanguage === 'sr_cyr');

        // Dynamic Bilingual Strings
        let titleStr = "Preuzmi SerboLingo";
        let msg = "100% offline učenje na tvom telefonu!";
        let btnMsg = "Na Ekran";

        if (isEnToSr && !isHardcore) {
            titleStr = "Get SerboLingo";
            msg = "100% offline learning on your device!";
            btnMsg = "Home Screen";
        } else if (isCyrillic || (isHardcore && isCyrillic)) {
            titleStr = "Преузми SerboLingo";
            msg = "100% рад без интернета на твом уређају!";
            btnMsg = "На Екран";
        }

        if (bannerTitle) bannerTitle.innerText = titleStr;
        if (bannerText) bannerText.innerText = msg;
        if (bannerBtnText) bannerBtnText.innerText = btnMsg;

        // In Profile View:
        if (isNative) {
            // If running inside Capacitor APK, hide install cards & show native badge
            if (playstoreCard) playstoreCard.classList.add('hidden');
            if (pwaCard) pwaCard.classList.add('hidden');
            if (installedBadge) installedBadge.classList.add('hidden');
            if (nativeBadge) nativeBadge.classList.remove('hidden');
            if (iosInstructions) iosInstructions.classList.add('hidden');
        } else if (isStandalone) {
            // If running in PWA standalone display mode
            if (nativeBadge) nativeBadge.classList.add('hidden');
            if (installedBadge) installedBadge.classList.remove('hidden');
            if (installContainer) installContainer.classList.add('hidden');
            if (iosInstructions) iosInstructions.classList.add('hidden');
        } else {
            // Regular Web Browser
            if (nativeBadge) nativeBadge.classList.add('hidden');
            if (installedBadge) installedBadge.classList.add('hidden');
            if (installContainer) installContainer.classList.remove('hidden');
            if (isIos && iosInstructions) {
                iosInstructions.classList.remove('hidden');
            }
        }

        // Automatic Floating Banner:
        if (floatingBanner) {
            // Never show floating banner if already running native or standalone
            if (isNative || isStandalone) {
                floatingBanner.classList.add('hidden');
                if (app._pwaBannerTimer) {
                    clearTimeout(app._pwaBannerTimer);
                    app._pwaBannerTimer = null;
                }
                return;
            }

            let isDismissed = false;
            try {
                const dismissedAt = localStorage.getItem('serbolingo_pwa_dismissed');
                if (dismissedAt) {
                    const elapsed = Date.now() - parseInt(dismissedAt);
                    // Dismiss for 7 days before softly suggesting again
                    if (elapsed < (7 * 24 * 60 * 60 * 1000)) {
                        isDismissed = true;
                    }
                }
            } catch (e) {}

            if (!isDismissed) {
                floatingBanner.classList.remove('hidden');
                // Auto-dismiss smoothly after 9 seconds if not already set
                if (!app._pwaBannerTimer) {
                    app._pwaBannerTimer = setTimeout(() => {
                        app.dismissPwaBanner(true);
                    }, 9000);
                }
            } else {
                floatingBanner.classList.add('hidden');
            }
        }
    },
    // ======== END PWA CONTROLLER ========

};

// Pre-populate and bind speech synthesis voices for instant offline mobile TTS
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const _initVoices = () => {
        try {
            window._cachedVoices = window.speechSynthesis.getVoices();
        } catch (e) {}
    };
    _initVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
        window.speechSynthesis.addEventListener('voiceschanged', _initVoices);
    } else {
        window.speechSynthesis.onvoiceschanged = _initVoices;
    }
}

window.app = app;
window.appState = state;
window.onload = app.init;
