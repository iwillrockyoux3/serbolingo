// [SHIELD_DAEMON: VALIDATED] 🛡️
// classroom.js — Priority 54, 54.2 & 54.3: "Učionica 2.1" Complete Latin-First A1–C2 Virtual School & Homeroom Academy
// Features:
//  - Dual-Track Home switcher (Stablo Veština vs Učionica) with 100% synced XP, Gems, Streak, SRS & History
//  - Full 4-Semester Academy (Osnovna Škola A1 ➔ Gimnazija A2 ➔ Fakultet B1/B2 ➔ Akademija C1/C2): 16 Weeks / 80 Periods
//  - Primary Foundation (v29): 100% Latinica (all 30/30 letters across W1 D1–D3 + Prvo Čitanje bridge), complete 0–1,000 Numbers + Live Builder
//  - Interactive Chalkboard: 1.0x/0.75x Speed, Blind Self-Test Flip mode, Grammar Mini-Charts & compact Full-Set Grids (7 Days, 12 Months)
//  - Thursday "Izlet / Field Trip" interactive multi-turn roleplay dialogues with Profesorka Ana coaching
//  - Wednesday "Veliki Odmor" 60s Recess Speed-Blitz minigame vs classmates for bonus Diamonds
//  - Test Out of Week (80%+ Skip Exam), Friday Cumulative Exams, Dnevnik Report Cards, Diplomas & Office Hours
//  - Homeroom Classmates Leaderboard ("Rang Lista Odeljenja" & Đak Generacije honor star)

(function () {
    'use strict';

    // ─── ORDERED BEGINNER FILTERS & CURATED LESSON SETS (PURE LATIN) ──
    const LATIN_PART1_ORDER = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K'];
    const LATIN_PART2_ORDER = ['L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'Z'];
    const SPECIAL_LETTERS_ORDER = ['Č', 'Ć', 'Dž', 'Đ', 'Lj', 'Nj', 'Š', 'Ž'];

    const FIRST_READING_CARDS = [
        { id: 'read_1', sr_lat: 'da', en: 'yes', phonetic: 'da (1 syllable)', emoji: '👍', example_sr: 'Da, spreman sam!', example_en: 'Yes, I am ready!' },
        { id: 'read_2', sr_lat: 'ne', en: 'no / not', phonetic: 'ne (1 syllable)', emoji: '👎', example_sr: 'Ne, hvala lepo.', example_en: 'No, thank you kindly.' },
        { id: 'read_3', sr_lat: 'ja', en: 'I', phonetic: 'ya (J = y)', emoji: '🙋', example_sr: 'Ja sam Marko.', example_en: 'I am Marko.' },
        { id: 'read_4', sr_lat: 'pas', en: 'dog', phonetic: 'pahs', emoji: '🐶', example_sr: 'Ovo je mali pas.', example_en: 'This is a small dog.' },
        { id: 'read_5', sr_lat: 'hleb', en: 'bread', phonetic: 'hleb', emoji: '🍞', example_sr: 'Svež hleb je topao.', example_en: 'Fresh bread is warm.' },
        { id: 'read_6', sr_lat: 'voda', en: 'water', phonetic: 'vo-da', emoji: '💧', example_sr: 'Hladna voda prija.', example_en: 'Cold water feels good.' },
        { id: 'read_7', sr_lat: 'kuća', en: 'house / home', phonetic: 'koo-cha (Ć soft)', emoji: '🏠', example_sr: 'Moja kuća je ovde.', example_en: 'My house is here.' },
        { id: 'read_8', sr_lat: 'čaša', en: 'glass / cup', phonetic: 'cha-sha (Č + Š)', emoji: '🥛', example_sr: 'Jedna čaša vode.', example_en: 'One glass of water.' },
        { id: 'read_9', sr_lat: 'šuma', en: 'forest', phonetic: 'shoo-ma (Š = sh)', emoji: '🌲', example_sr: 'Šuma je zelena.', example_en: 'The forest is green.' },
        { id: 'read_10', sr_lat: 'zdravo', en: 'hello', phonetic: 'zdra-vo', emoji: '👋', example_sr: 'Zdravo, prijatelju!', example_en: 'Hello, friend!' }
    ];

    const NUMBERS_0_10_ORDER = ['nula', 'jedan', 'dva', 'tri', 'četiri', 'pet', 'šest', 'sedam', 'osam', 'devet', 'deset'];
    const NUMBERS_11_90_ORDER = [
        'jedanaest', 'dvanaest', 'trinaest', 'četrnaest', 'petnaest', 'šesnaest', 'sedamnaest', 'osamnaest', 'devetnaest',
        'dvadeset', 'trideset', 'četrdeset', 'pedeset', 'šezdeset', 'sedamdeset', 'osamdeset', 'devedeset'
    ];
    const NUMBERS_100_1000_ORDER = ['sto', 'dvesta', 'trista', 'četiristo', 'petsto', 'šeststo', 'sedamsto', 'osamsto', 'devetsto', 'hiljada'];

    const POLITENESS_TIME_CARDS = [
        { id: 'pol_1', sr_lat: 'molim', en: 'please / you are welcome', phonetic: 'mo-leem', emoji: '🙏', example_sr: 'Jednu vodu, molim Vas.', example_en: 'One water, please.' },
        { id: 'pol_2', sr_lat: 'hvala', en: 'thank you', phonetic: 'hvah-la', emoji: '💐', example_sr: 'Hvala Vam puno!', example_en: 'Thank you very much!' },
        { id: 'pol_3', sr_lat: 'izvinite', en: 'excuse me / sorry (formal)', phonetic: 'eez-vee-nee-te', emoji: '🙇', example_sr: 'Izvinite, koliko košta?', example_en: 'Excuse me, how much does it cost?' },
        { id: 'pol_4', sr_lat: 'izvolite', en: 'here you go / please come in', phonetic: 'eez-vo-lee-te', emoji: '🎁', example_sr: 'Izvolite, sedite!', example_en: 'Here you go / please have a seat!' },
        { id: 'pol_5', sr_lat: 'danas', en: 'today', phonetic: 'da-nas', emoji: '📅', example_sr: 'Danas učim srpski.', example_en: 'Today I study Serbian.' },
        { id: 'pol_6', sr_lat: 'sutra', en: 'tomorrow', phonetic: 'soo-tra', emoji: '🌅', example_sr: 'Vidimo se sutra!', example_en: 'See you tomorrow!' },
        { id: 'pol_7', sr_lat: 'jutro', en: 'morning', phonetic: 'yoo-tro', emoji: '☀️', example_sr: 'Dobro jutro svima!', example_en: 'Good morning everyone!' },
        { id: 'pol_8', sr_lat: 'koliko košta?', en: 'how much does it cost?', phonetic: 'ko-lee-ko kosh-ta', emoji: '💶', example_sr: 'Izvinite, koliko košta kafa?', example_en: 'Excuse me, how much is coffee?' }
    ];

    const DAYS_MONTHS_ORDER = [
        'ponedeljak', 'utorak', 'sreda', 'četvrtak', 'petak', 'subota', 'nedelja',
        'januar', 'februar', 'mart', 'april', 'maj', 'jun', 'jul', 'avgust', 'septembar', 'oktobar', 'novembar', 'decembar'
    ];

    const BITI_CUSTOM_CARDS = [
        { id: 'biti_1', sr_lat: 'ja sam', sr_cyr: 'ја сам', en: 'I am', phonetic: 'yah sahm', emoji: '🙋', example_sr: 'Ja sam učenik.', example_en: 'I am a student.' },
        { id: 'biti_2', sr_lat: 'ti si', sr_cyr: 'ти си', en: 'you are (singular)', phonetic: 'tee see', emoji: '👉', example_sr: 'Ti si prijatelj.', example_en: 'You are a friend.' },
        { id: 'biti_3', sr_lat: 'on je', sr_cyr: 'он је', en: 'he is', phonetic: 'ohn yeh', emoji: '👨', example_sr: 'On je kod kuće.', example_en: 'He is at home.' },
        { id: 'biti_4', sr_lat: 'ona je', sr_cyr: 'она је', en: 'she is', phonetic: 'oh-nah yeh', emoji: '👩', example_sr: 'Ona je profesorka.', example_en: 'She is a teacher.' },
        { id: 'biti_5', sr_lat: 'mi smo', sr_cyr: 'ми смо', en: 'we are', phonetic: 'mee smoh', emoji: '👥', example_sr: 'Mi smo spremni.', example_en: 'We are ready.' },
        { id: 'biti_6', sr_lat: 'vi ste', sr_cyr: 'ви сте', en: 'you are (plural/formal)', phonetic: 'vee steh', emoji: '🎩', example_sr: 'Vi ste dobrodošli.', example_en: 'You are welcome.' },
        { id: 'biti_7', sr_lat: 'oni su', sr_cyr: 'они су', en: 'they are', phonetic: 'oh-nee soo', emoji: '🧑‍🤝‍🧑', example_sr: 'Oni su u gradu.', example_en: 'They are in town.' },
        { id: 'biti_8', sr_lat: 'nisam', sr_cyr: 'нисам', en: 'I am not', phonetic: 'nee-sahm', emoji: '🚫', example_sr: 'Ja nisam umoran.', example_en: 'I am not tired.' }
    ];

    // ─── COMPLETE 4-SEMESTER SYLLABUS (16 WEEKS • 80 PERIODS • A1 → C2) ──
    const SEMESTERS = [
        {
            id: 'sem1',
            cefr: 'A1',
            name: 'Semestar 1: Osnovna Škola (A1)',
            nameEn: 'Semester 1: Elementary School (A1)',
            emoji: '🏫',
            weeks: [
                {
                    id: 'w1', name: 'Puna Latinica i Prvo Čitanje', nameEn: 'Full Latin Alphabet & First Reading', emoji: '🔤',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Latinica 1: Slova A–K (11 slova & samoglasnici)', topicEn: 'Latin Alphabet Pt 1: Letters A–K (11)', categories: ['alphabet'], alphabetMode: 'alphabet_lat_print', letterFilter: LATIN_PART1_ORDER, maxBoardCards: 11, focusType: 'alphabet', tipKey: 'alphabet_lat' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Latinica 2: Slova L–Z (svih 22 standardna)', topicEn: 'Latin Alphabet Pt 2: Letters L–Z (11)', categories: ['alphabet'], alphabetMode: 'alphabet_lat_print', letterFilter: LATIN_PART2_ORDER, maxBoardCards: 11, focusType: 'alphabet', tipKey: 'alphabet_lat_2' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Svih 8 posebnih slova: Č, Ć, Dž, Đ, Lj, Nj, Š, Ž', topicEn: 'All 8 Special Letters: Č, Ć, Dž, Đ, Lj, Nj, Š, Ž', categories: ['alphabet'], alphabetSpecial: true, alphabetMode: 'alphabet_lat_print', letterFilter: SPECIAL_LETTERS_ORDER, maxBoardCards: 8, focusType: 'alphabet', tipKey: 'alphabet_special', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Prvo Čitanje (Prve reči) + Izlet u parku', topicEn: 'First Reading Bridge + Field Trip: Park', categories: ['basics', 'phrases'], customCards: FIRST_READING_CARDS, maxBoardCards: 10, alphabetMode: 'alphabet_lat_print', focusType: 'speaking', tipKey: 'reading_bridge', isFieldTrip: true, sceneKey: 'w1' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Svih 30 latiničnih slova i reči', topicEn: '📝 Weekly Exam: All 30 Latin Letters & First Words', categories: ['alphabet', 'basics', 'phrases'], alphabetMode: 'alphabet_lat_print', isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w2', name: 'Brojevi 0–1000 i Učtivost', nameEn: 'Numbers 0–1000 & Politeness', emoji: '🔢',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Brojevi 0–10 (Od nule do deset)', topicEn: 'Numbers 0–10 (Zero to Ten)', categories: ['numbers'], wordOrderList: NUMBERS_0_10_ORDER, maxBoardCards: 11, focusType: 'vocab', tipKey: 'numbers' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Brojevi 11–19 i Desetice 20–90', topicEn: 'Numbers 11–19 & Tens 20–90', categories: ['numbers'], wordOrderList: NUMBERS_11_90_ORDER, maxBoardCards: 17, focusType: 'vocab', tipKey: 'numbers_tens' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Stotine 100–1000 & Sklapač Brojeva', topicEn: 'Hundreds 100–1000 & Number Builder', categories: ['numbers', 'time'], wordOrderList: NUMBERS_100_1000_ORDER, maxBoardCards: 10, hasNumberBuilder: true, focusType: 'vocab', tipKey: 'numbers_1000', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Učtivost (Molim/Hvala), Vreme & Izlet: Kiosk', topicEn: 'Politeness, Time & Field Trip: At the Kiosk', categories: ['phrases', 'expressions', 'time', 'numbers', 'basics'], customCards: POLITENESS_TIME_CARDS, maxBoardCards: 8, focusType: 'speaking', tipKey: 'politeness', isFieldTrip: true, sceneKey: 'w2' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Brojevi 0–1000 & Učtivost', topicEn: '📝 Weekly Exam: Numbers 0–1000 & Politeness', categories: ['numbers', 'phrases', 'expressions', 'time'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w3', name: 'Osnovne Imenice', nameEn: 'Essential Nouns', emoji: '📦',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Porodica: mama, otac, brat, sestra', topicEn: 'Family: Mom, Dad, Brother, Sister', categories: ['family'], maxBoardCards: 10, focusType: 'vocab', tipKey: 'gender' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Hrana i Piće: hleb, voda, kafa, sir', topicEn: 'Food & Drink: Bread, Water, Coffee, Cheese', categories: ['food', 'food_1'], maxBoardCards: 10, focusType: 'vocab', tipKey: 'gender' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Životinje i Priroda', topicEn: 'Animals & Nature', categories: ['animals', 'animals_1', 'nature'], maxBoardCards: 10, focusType: 'vocab', tipKey: 'gender', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: U pekari i kod kuće', topicEn: 'Field Trip: At the Bakery & Home', categories: ['food', 'home', 'household'], focusType: 'speaking', tipKey: 'gender', isFieldTrip: true, sceneKey: 'w3' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Osnovne Imenice', topicEn: '📝 Weekly Exam: Essential Nouns', categories: ['family', 'food', 'animals', 'home', 'household'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w4', name: 'Rečenice i Glagol "Biti"', nameEn: 'Sentences & Verb "To Be"', emoji: '✍️',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Glagol BITI: Ja sam, Ti si, On/Ona je...', topicEn: 'Verb TO BE: Ja sam, Ti si, On/Ona je...', categories: ['pronouns', 'basics'], customCards: BITI_CUSTOM_CARDS, maxBoardCards: 8, focusType: 'grammar', tipKey: 'biti' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Pitanja i Rečce: Ko? Šta? Gde? Da li?', topicEn: 'Questions & Particles: Who? What? Where?', categories: ['pronouns_interrogative', 'particles', 'pronouns'], maxBoardCards: 10, focusType: 'grammar', tipKey: 'questions' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Pridevi, Rod i Opisi', topicEn: 'Adjectives, Gender & Descriptions', categories: ['adjectives', 'gender', 'adjectives_appearance'], maxBoardCards: 10, focusType: 'grammar', tipKey: 'adjectives', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Prva kafa u kafiću', topicEn: 'Field Trip: First Coffee at a Cafe', categories: ['basics', 'phrases', 'food'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w4' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '🎓 Završni ispit Semestra 1', topicEn: '🎓 Semester 1 Final Exam', categories: ['numbers', 'phrases', 'family', 'food', 'pronouns', 'adjectives'], isFriday: true, isFinal: true, tipKey: 'exam' }
                    ]
                }
            ]
        },
        {
            id: 'sem2',
            cefr: 'A2',
            name: 'Semestar 2: Gimnazija (A2)',
            nameEn: 'Semester 2: High School (A2)',
            emoji: '📚',
            weeks: [
                {
                    id: 'w5', name: 'Boje, Dani i Vreme', nameEn: 'Colors, Days & Weather', emoji: '🌈',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Boje: crvena, plava, zelena', topicEn: 'Colors: Red, Blue, Green', categories: ['colors'], maxBoardCards: 10, focusType: 'vocab', tipKey: 'adjectives' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Svih 7 dana u nedelji i 12 meseci', topicEn: 'All 7 Days of the Week & 12 Months', categories: ['days', 'months'], wordOrderList: DAYS_MONTHS_ORDER, maxBoardCards: 19, focusType: 'vocab', tipKey: 'time' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Vremenska prognoza', topicEn: 'Weather Forecast', categories: ['weather', 'adjectives_weather'], focusType: 'vocab', tipKey: 'vocab', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Planiranje vikenda', topicEn: 'Field Trip: Planning the Weekend', categories: ['weather', 'days', 'time'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w5' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Boje & Vreme', topicEn: '📝 Weekly Exam: Colors & Weather', categories: ['colors', 'days', 'months', 'weather'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w6', name: 'Svakodnevni Glagoli', nameEn: 'Everyday Verbs', emoji: '🏃',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Osnovni glagoli: jesti, piti, spavati', topicEn: 'Core Verbs: Eat, Drink, Sleep', categories: ['verbs'], focusType: 'vocab', tipKey: 'verbs' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Kretanje, komunikacija i kupovina', topicEn: 'Movement, Speech & Daily Actions', categories: ['verbs_movement', 'verbs_communication', 'verbs_daily'], focusType: 'vocab', tipKey: 'verbs' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Dnevna rutina i učestalost', topicEn: 'Daily Routine & Frequency', categories: ['daily_routine', 'adverbs_frequency'], focusType: 'grammar', tipKey: 'verbs', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Moj uobičajeni dan', topicEn: 'Field Trip: My Typical Day', categories: ['daily_routine', 'verbs'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w6' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Svakodnevni Glagoli', topicEn: '📝 Weekly Exam: Everyday Verbs', categories: ['verbs', 'daily_routine', 'verbs_daily', 'verbs_movement'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w7', name: 'U Gradu i Putovanja', nameEn: 'Around Town & Travel', emoji: '🏙️',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Mesta u gradu i predlozi mesta', topicEn: 'City Places & Prepositions', categories: ['places', 'city', 'prepositions_place'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Prevoz, vožnja i aerodrom', topicEn: 'Transport, Driving & Airport', categories: ['transport', 'driving', 'airport', 'travel'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Pravci: levo, desno, pravo', topicEn: 'Directions: Left, Right, Straight', categories: ['directions', 'places'], focusType: 'grammar', tipKey: 'vocab', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Vožnja taksijem u Beogradu', topicEn: 'Field Trip: Belgrade Taxi Ride', categories: ['directions', 'transport', 'city'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w7' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: U Gradu', topicEn: '📝 Weekly Exam: Around Town', categories: ['places', 'city', 'transport', 'directions', 'airport'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w8', name: 'Zdravlje, Dom & Život', nameEn: 'Health, Home & Everyday Life', emoji: '🏠',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Odeća i kupovina', topicEn: 'Clothing & Shopping', categories: ['clothing', 'furniture'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Telo, zdravlje i apoteka', topicEn: 'Body, Health & Pharmacy', categories: ['body', 'health'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Kuhinja, sport i hobiji', topicEn: 'Kitchen, Sports & Hobbies', categories: ['kitchen', 'sports', 'hobbies'], focusType: 'vocab', tipKey: 'vocab', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: U apoteci', topicEn: 'Field Trip: At the Pharmacy', categories: ['health', 'body', 'phrases'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w8' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '🎓 Završni ispit Semestra 2', topicEn: '🎓 Semester 2 Final Exam', categories: ['clothing', 'health', 'hobbies', 'verbs', 'places'], isFriday: true, isFinal: true, tipKey: 'exam' }
                    ]
                }
            ]
        },
        {
            id: 'sem3',
            cefr: 'B1–B2',
            name: 'Semestar 3: Fakultet — Padeži & Kultura (B1–B2)',
            nameEn: 'Semester 3: College — Cases & Culture (B1–B2)',
            emoji: '🏛️',
            weeks: [
                {
                    id: 'w9', name: 'Prva 4 Padeža (Cases I)', nameEn: 'First 4 Cases (Nom–Dat)', emoji: '1️⃣',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Nominativ (Ko/Šta) & Akuzativ (Koga/Šta)', topicEn: 'Nominative & Accusative (Direct Object)', categories: ['cases_intro', 'nominative', 'accusative'], focusType: 'grammar', tipKey: 'cases_1' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Genitiv (Čaša vode) & Predlozi', topicEn: 'Genitive (Possession/Of) & Prepositions', categories: ['genitive', 'prepositions', 'prepositions_time'], focusType: 'grammar', tipKey: 'cases_gen' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Dativ (Kome?) & Lične/Prisvojne zamenice', topicEn: 'Dative (To Whom?) & Pronouns', categories: ['dative', 'pronouns_personal', 'pronouns_possessive'], focusType: 'grammar', tipKey: 'cases_dat', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Naručivanje u restoranu', topicEn: 'Field Trip: Restaurant Order (Acc & Gen)', categories: ['accusative', 'genitive', 'food', 'culinary'], focusType: 'speaking', tipKey: 'cases_1', isFieldTrip: true, sceneKey: 'w9' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Padeži I', topicEn: '📝 Weekly Exam: Cases I', categories: ['nominative', 'accusative', 'genitive', 'dative'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w10', name: 'Lokativ, Instrumental & Vokativ', nameEn: 'Cases II: Loc, Inst, Voc', emoji: '📍',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Lokativ: Gde? U gradu, na stolu', topicEn: 'Locative: Location & Prepositions u/na', categories: ['locative', 'pronouns_demonstrative'], focusType: 'grammar', tipKey: 'cases_loc' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Instrumental: S kim? Sa prijateljem', topicEn: 'Instrumental: With Whom / By What', categories: ['instrumental', 'pronouns_indefinite'], focusType: 'grammar', tipKey: 'cases_inst' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Vokativ (Brate!), Poređenje & Način', topicEn: 'Vocative (Calling!), Comparatives & Manner', categories: ['vocative', 'comparatives', 'adverbs_manner'], focusType: 'grammar', tipKey: 'cases_voc', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Poziv prijatelju', topicEn: 'Field Trip: Calling a Friend (Voc & Inst)', categories: ['vocative', 'instrumental', 'emotions', 'dating'], focusType: 'speaking', tipKey: 'cases_voc', isFieldTrip: true, sceneKey: 'w10' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Svih 7 Padeža', topicEn: '📝 Weekly Exam: All 7 Cases', categories: ['locative', 'instrumental', 'vocative', 'comparatives'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w11', name: 'Prošlost, Budućnost & Imperativ', nameEn: 'Past, Future & Imperative', emoji: '⏳',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Prošlo vreme (Perfekat: radio sam)', topicEn: 'Past Tense (Perfect: radio sam)', categories: ['past_tense', 'adverbs_time', 'adverbs_place'], focusType: 'grammar', tipKey: 'past' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Buduće vreme (Futur I: radiću) & Veznici', topicEn: 'Future I & Conjunctions', categories: ['future_tense', 'conjunctions', 'conjunctions_coordinating'], focusType: 'grammar', tipKey: 'future' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Imperativ (Dođi!) & Zavisne rečenice', topicEn: 'Imperative & Subordinating Clauses', categories: ['imperative', 'conjunctions_subordinating', 'adverbs_probability'], focusType: 'grammar', tipKey: 'imperative', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Šta si radio prošlog vikenda?', topicEn: 'Field Trip: Weekend Stories & Future Plans', categories: ['past_tense', 'future_tense', 'travel'], focusType: 'speaking', tipKey: 'past', isFieldTrip: true, sceneKey: 'w11' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Glagolska vremena', topicEn: '📝 Weekly Exam: Verb Tenses', categories: ['past_tense', 'future_tense', 'imperative', 'conjunctions'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w12', name: 'Kultura, Žargon & Umetnost', nameEn: 'Culture, Street Slang & Arts', emoji: '🌶️',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Beogradski žargon & Dijalekti', topicEn: 'Belgrade Slang & Regional Expressions', categories: ['slang', 'dialects'], focusType: 'vocab', tipKey: 'slang' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Srpski običaji, Slava & Gastronomija', topicEn: 'Customs, Slava & Serbian Cuisine', categories: ['culture', 'customs', 'gastronomy', 'culinary'], focusType: 'vocab', tipKey: 'culture' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Muzika, Filmovi i Pozorište', topicEn: 'Music, Movies & Theater', categories: ['music', 'movies', 'arts', 'arts_culture'], focusType: 'vocab', tipKey: 'culture', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: U goste na Slavu / Kafanu', topicEn: 'Field Trip: Invited to a Slava & Kafana', categories: ['customs', 'gastronomy', 'slang'], focusType: 'speaking', tipKey: 'culture', isFieldTrip: true, sceneKey: 'w12' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '🎓 Završni ispit Semestra 3', topicEn: '🎓 Semester 3 Final Exam', categories: ['nominative', 'genitive', 'past_tense', 'future_tense', 'slang', 'culture'], isFriday: true, isFinal: true, tipKey: 'exam' }
                    ]
                }
            ]
        },
        {
            id: 'sem4',
            cefr: 'C1–C2',
            name: 'Semestar 4: Akademija — C1/C2 Majstorstvo',
            nameEn: 'Semester 4: Academy — C1/C2 Mastery',
            emoji: '👑',
            weeks: [
                {
                    id: 'w13', name: 'Posao, Karijera & Tehnologija', nameEn: 'Career, Tech & Finance', emoji: '💼',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Kancelarija, Sastanci & Menadžment', topicEn: 'Office, Meetings & Management', categories: ['business', 'office', 'meetings', 'professions', 'professions_adv'], focusType: 'vocab', tipKey: 'formal' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Karijera & Formalno obraćanje (Vi)', topicEn: 'Workplace & Formal Register', categories: ['workplace', 'formal_register', 'finance'], focusType: 'grammar', tipKey: 'formal' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Banke, Tehnologija & Interpunkcija', topicEn: 'Banking, Tech & Punctuation', categories: ['finance_banking', 'technology', 'tech', 'punctuation'], focusType: 'vocab', tipKey: 'vocab', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Razgovor za posao', topicEn: 'Field Trip: Formal Job Interview', categories: ['workplace', 'formal_register', 'business'], focusType: 'speaking', tipKey: 'formal', isFieldTrip: true, sceneKey: 'w13' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Poslovni srpski', topicEn: '📝 Weekly Exam: Professional Serbian', categories: ['business', 'workplace', 'formal_register', 'technology', 'finance_banking'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w14', name: 'Potencijal, Futur II & Glagolski Vid', nameEn: 'Conditional, Futur II & Aspects', emoji: '🔄',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Potencijal (Hteo bih...) & Misli', topicEn: 'Conditional Mood ("Would") & Thought Verbs', categories: ['conditional', 'verbs_thought', 'verbs_emotion'], focusType: 'grammar', tipKey: 'conditional' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Futur II (Ako budem...) & Glagolski vid', topicEn: 'Exact Future II & Verb Aspects', categories: ['future_2', 'aspects', 'verbs_senses'], focusType: 'grammar', tipKey: 'aspects' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'B2 Glagoli, Pridevi, Prilozi & Pravopis', topicEn: 'B2 Verbs, Adjectives, Adverbs & Spelling', categories: ['verbs_b2', 'adjectives_b2', 'adverbs', 'adverbs_degree', 'advanced_adj', 'spelling'], focusType: 'grammar', tipKey: 'aspects', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Hitne situacije, Lekar & Carina', topicEn: 'Field Trip: Medical & Airport Customs', categories: ['medical', 'travel_advanced', 'conditional'], focusType: 'speaking', tipKey: 'conditional', isFieldTrip: true, sceneKey: 'w14' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Napredna gramatika', topicEn: '📝 Weekly Exam: Advanced Grammar', categories: ['conditional', 'future_2', 'aspects', 'verbs_b2', 'medical'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w15', name: 'Društvo, Nauka, Pravo & Mediji', nameEn: 'Society, Science, Law & Press', emoji: '⚖️',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Nauka, Priroda, Ekologija & Geografija', topicEn: 'Science, Nature, Ecology & Geography', categories: ['science', 'environment', 'science_nature', 'geography'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Politika, Istorija, Etika & Filozofija', topicEn: 'Politics, History, Ethics & Philosophy', categories: ['politics', 'history', 'philosophy_society', 'abstract'], focusType: 'vocab', tipKey: 'vocab' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Pravo, Vesti, Mediji, Fakultet & Stanovanje', topicEn: 'Law, Press, Academia & Living', categories: ['law', 'news', 'media_press', 'education', 'education_academic', 'home_living'], focusType: 'vocab', tipKey: 'vocab', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: TV Studio & Novinarski intervju', topicEn: 'Field Trip: Press & TV Panel', categories: ['media_press', 'news', 'debate'], focusType: 'speaking', tipKey: 'speaking', isFieldTrip: true, sceneKey: 'w15' },
                        { id: 'd5', name: 'Pet', nameEn: 'Fri', topic: '📝 Nedeljni ispit: Nauka, Pravo & Mediji', topicEn: '📝 Weekly Exam: Society & Science', categories: ['science_nature', 'law', 'media_press', 'philosophy_society', 'education_academic'], isFriday: true, tipKey: 'exam' }
                    ]
                },
                {
                    id: 'w16', name: 'Idiomi, Nijanse & C2 Majstorstvo', nameEn: 'Idioms, Nuances & C2 Mastery', emoji: '🎓',
                    days: [
                        { id: 'd1', name: 'Pon', nameEn: 'Mon', topic: 'Frazalni glagoli, Um, Sport & Veze', topicEn: 'Phrasal Verbs, Mind, Romance & Fitness', categories: ['phrasal_verbs', 'emotions_mind', 'dating_romance', 'sports_fitness'], focusType: 'vocab', tipKey: 'nuance' },
                        { id: 'd2', name: 'Uto', nameEn: 'Tue', topic: 'Srpski Idiomi, Izrazi & Odnosne zamenice', topicEn: 'Serbian Idioms & Relative Pronouns', categories: ['idioms_1', 'idioms_2', 'phrases_idioms', 'pronouns_relative', 'grammar'], focusType: 'grammar', tipKey: 'nuance' },
                        { id: 'd3', name: 'Sre', nameEn: 'Wed', topic: 'Nijanse značenja, Ličnost & Osećanja', topicEn: 'Subtle Nuances, Personality & Feelings', categories: ['nuance', 'adjectives_personality', 'adjectives_feelings', 'c2_mastery'], focusType: 'grammar', tipKey: 'nuance', isRecess: true },
                        { id: 'd4', name: 'Čet', nameEn: 'Thu', topic: 'Izlet: Velika Završna Debata (C2)', topicEn: 'Field Trip: Grand C2 Academy Debate', categories: ['debate', 'c2_mastery', 'phrases_idioms'], focusType: 'speaking', tipKey: 'nuance', isFieldTrip: true, sceneKey: 'w16' },
                        { id: 'd5', name: 'Pet', nameEn: '👑 Završni Ispit Akademije (C2 Diploma)', topicEn: '👑 Grand C2 Academy Final Exam', categories: ['c2_mastery', 'nuance', 'debate', 'phrases_idioms', 'aspects', 'conditional'], isFriday: true, isFinal: true, tipKey: 'exam' }
                    ]
                }
            ]
        }
    ];

    // ─── THURSDAY FIELD TRIP DIALOGUE SCENES (16 WKS, 100% OFFLINE) ───
    const FIELD_TRIP_SCENES = {
        w1: {
            titleSr: 'Upoznavanje na Kalemegdanu', titleEn: 'Meeting at Kalemegdan Park', emoji: '🌳', partner: 'Marko', partnerEmoji: '🧑',
            turns: [
                { npcSr: 'Zdravo! Ja sam Marko. Kako se zoveš?', npcEn: 'Hello! I am Marko. What is your name?', options: [
                    { text: 'Zdravo, ja sam učenik!', en: 'Hello, I am a student!', score: 1, coachSr: 'Odlično! Prirodan i srdačan početak.', coachEn: 'Great! Natural and friendly opener.' },
                    { text: 'Koliko je sati?', en: 'What time is it?', score: 0, coachSr: 'Marko te je pitao kako se zoveš, ne koliko je sati!', coachEn: 'Marko asked your name, not the time!' },
                    { text: 'Doviđenja.', en: 'Goodbye.', score: 0, coachSr: 'Tek ste se sreli — „Zdravo!“ ide na početku.', coachEn: 'You just met — say "Zdravo!" first.' }
                ]},
                { npcSr: 'Drago mi je! Kako si danas?', npcEn: 'Nice to meet you! How are you today?', options: [
                    { text: 'Dobro sam, hvala! A ti?', en: "I'm good, thanks! And you?", score: 1, coachSr: 'Savršeno! Učtivo je i vratiti pitanje sa „A ti?“.', coachEn: 'Perfect! Returning "A ti?" is polite.' },
                    { text: 'Molim vodu.', en: 'Water please.', score: 0, coachSr: 'Na „Kako si?“ odgovaramo sa „Dobro sam!“.', coachEn: 'Answer "Kako si?" with "Dobro sam!".' },
                    { text: 'Ja sam Marko.', en: 'I am Marko.', score: 0, coachSr: 'To je Markovo ime — ti reci „Dobro sam“!', coachEn: "That's Marko's name — say \"Dobro sam\"!" }
                ]},
                { npcSr: 'Odlično! Vidimo se na času srpskog!', npcEn: 'Great! See you in Serbian class!', options: [
                    { text: 'Važi! Vidimo se uskoro!', en: 'Deal! See you soon!', score: 1, coachSr: 'Bravo! Završio/la si prvi razgovor!', coachEn: 'Bravo! You completed your first dialogue!' },
                    { text: 'Dobro jutro.', en: 'Good morning.', score: 0.5, coachSr: 'Malo neobično za pozdrav na kraju, „Vidimo se!“ je bolje.', coachEn: '"Vidimo se!" is better when parting.' },
                    { text: 'Ne znam brojeve.', en: "I don't know numbers.", score: 0, coachSr: 'Bolje odgovori sa „Važi / Vidimo se!“.', coachEn: 'Respond with "Važi / Vidimo se!" instead.' }
                ]}
            ]
        },
        w2: {
            titleSr: 'Na Beogradskom kiosku', titleEn: 'At the Belgrade Kiosk', emoji: '📰', partner: 'Prodavačica', partnerEmoji: '🏪',
            turns: [
                { npcSr: 'Dobar dan! Izvolite, šta želite?', npcEn: 'Good day! Here you go, what would you like?', options: [
                    { text: 'Jednu vodu, molim Vas.', en: 'One water, please (formal).', score: 1, coachSr: 'Super! Koristio/la si učtivo „molim Vas“.', coachEn: 'Great use of polite "molim Vas"!' },
                    { text: 'Gde si brate!', en: "What's up bro!", score: 0.5, coachSr: 'Na kiosku je lepše reći „Dobar dan / Molim Vas“.', coachEn: '"Dobar dan / Molim Vas" fits shops better.' },
                    { text: 'Spavam.', en: "I'm sleeping.", score: 0, coachSr: 'Ovde tražimo vodu ili novine.', coachEn: 'Ask for water or an item here.' }
                ]},
                { npcSr: 'Izvolite vodu. To košta sto dinara.', npcEn: 'Here is the water. That costs 100 dinars.', options: [
                    { text: 'Izvolite sto dinara. Hvala!', en: 'Here is 100 dinars. Thank you!', score: 1, coachSr: 'Odlično! „Izvolite“ se kaže i kad daješ novac.', coachEn: 'Great! "Izvolite" also works when handing over money.' },
                    { text: 'Koliko košta?', en: 'How much does it cost?', score: 0, coachSr: 'Upravo ti je rekla cenu: „sto dinara“!', coachEn: 'She just told you the price: 100 dinars!' },
                    { text: 'Nisam gladan.', en: "I'm not hungry.", score: 0, coachSr: 'Treba da platiš sto dinara i kažeš „Hvala!“.', coachEn: 'Hand over 100 dinars and say "Hvala!".' }
                ]},
                { npcSr: 'Hvala i Vama! Prijatan dan!', npcEn: 'Thank you too! Have a nice day!', options: [
                    { text: 'Hvala, takođe! Doviđenja!', en: 'Thanks, likewise! Goodbye!', score: 1, coachSr: '„Takođe“ znači „likewise“ — zvučiš kao lokalac!', coachEn: '"Takođe" means "likewise" — very natural!' },
                    { text: 'Izvinite.', en: 'Excuse me.', score: 0.5, coachSr: 'Bolje je reći „Hvala, doviđenja!“ na izlasku.', coachEn: '"Hvala, doviđenja!" is better when leaving.' },
                    { text: 'Zdravo jutro.', en: 'Hello morning.', score: 0, coachSr: 'Na kraju kažemo „Doviđenja!“.', coachEn: 'Finish with "Doviđenja!".' }
                ]}
            ]
        },
        w3: {
            titleSr: 'Ujutro u Pekari', titleEn: 'Morning at the Bakery', emoji: '🥐', partner: 'Pekar', partnerEmoji: '👨‍🍳',
            turns: [
                { npcSr: 'Dobro jutro! Imamo svež hleb i burek!', npcEn: 'Good morning! We have fresh bread and burek!', options: [
                    { text: 'Dobro jutro! Dajte mi svež hleb, molim.', en: 'Good morning! Give me fresh bread, please.', score: 1, coachSr: 'Odlično! Hleb je muškog roda (svež hleb).', coachEn: 'Great! "Hleb" is masculine (svež hleb).' },
                    { text: 'Životinje jedu hleb.', en: 'Animals eat bread.', score: 0, coachSr: 'Naruči za sebe: „Dajte mi...“.', coachEn: 'Order for yourself with "Dajte mi...".' },
                    { text: 'Mačka je mala.', en: 'The cat is small.', score: 0, coachSr: 'Pekara je za hleb, pecivo i jogurt!', coachEn: 'Stick to ordering bakery items!' }
                ]},
                { npcSr: 'Želite li i jogurt uz to?', npcEn: 'Would you like yogurt with that too?', options: [
                    { text: 'Da, jedan jogurt i vodu, hvala.', en: 'Yes, one yogurt and water, thanks.', score: 1, coachSr: 'Prava srpska kombinacija uz doručak!', coachEn: 'Classic Serbian breakfast combo!' },
                    { text: 'Ne volim porodicu.', en: "I don't like family.", score: 0, coachSr: 'Odgovori sa „Da, molim“ ili „Ne, hvala“!', coachEn: 'Answer with "Da, molim" or "Ne, hvala"!' },
                    { text: 'Kuća je velika.', en: 'The house is big.', score: 0, coachSr: 'Fokus na narudžbinu u pekari.', coachEn: 'Focus on the bakery order.' }
                ]},
                { npcSr: 'Prijatno! Vidimo se sutra!', npcEn: 'Enjoy your meal! See you tomorrow!', options: [
                    { text: 'Hvala lepo, prijatno i Vama!', en: 'Thank you kindly, enjoy as well!', score: 1, coachSr: 'Savršeno! Kulturno i tačno.', coachEn: 'Spot on! Polite and idiomatic.' },
                    { text: 'Pas laje.', en: 'The dog barks.', score: 0, coachSr: 'Ovde kažemo „Hvala!“ ili „Prijatno!“.', coachEn: 'Reply with "Hvala!" here.' },
                    { text: 'Ja sam hleb.', en: 'I am bread.', score: 0, coachSr: 'Šaljivo, ali „Hvala lepo!“ je pravi odgovor!', coachEn: 'Funny mistake — "Hvala lepo!" is right!' }
                ]}
            ]
        },
        w4: {
            titleSr: 'Kafa sa društvom', titleEn: 'Coffee with Friends', emoji: '☕', partner: 'Jovana', partnerEmoji: '🙋‍♀️',
            turns: [
                { npcSr: 'Ćao! Ja sam Jovana. Jesi li ti nov/a u školi?', npcEn: 'Hey! I am Jovana. Are you new at school?', options: [
                    { text: 'Ćao Jovana! Da, ja sam nov/a ovde.', en: 'Hey Jovana! Yes, I am new here.', score: 1, coachSr: 'Bravo za tačan glagol BITI („ja sam“)!', coachEn: 'Nice use of "ja sam" (I am)!' },
                    { text: 'Mi smo kafa.', en: 'We are coffee.', score: 0, coachSr: 'Pazi: „Ja sam nov/a“!', coachEn: 'Careful: say "Ja sam nov/a"!' },
                    { text: 'Ona je kuća.', en: 'She is a house.', score: 0, coachSr: 'Odgovori sa „Da, ja sam...“.', coachEn: 'Reply with "Da, ja sam...".' }
                ]},
                { npcSr: 'Odakle si i kakav je tvoj grad?', npcEn: 'Where are you from and what is your city like?', options: [
                    { text: 'Moj grad je lep i veoma velik!', en: 'My city is pretty and very big!', score: 1, coachSr: 'Odlično slaganje prideva: „lep grad“ (muški rod)!', coachEn: 'Great masculine adjective agreement: "lep grad"!' },
                    { text: 'Da li je zeleno pas?', en: 'Is green a dog?', score: 0, coachSr: 'Opiši svoj grad pridevom (lep, velik, miran).', coachEn: 'Describe your city with adjectives.' },
                    { text: 'Ja nisam grad.', en: 'I am not a city.', score: 0, coachSr: 'Reci: „Moj grad je lep!“', coachEn: 'Try: "Moj grad je lep!"' }
                ]},
                { npcSr: 'Super! Da li hoćeš jednu kafu?', npcEn: 'Awesome! Do you want a coffee?', options: [
                    { text: 'Da, rado! Ti si sjajan prijatelj.', en: 'Yes, gladly! You are a great friend.', score: 1, coachSr: 'Odlično — „Ti si“ + prijatna fraza!', coachEn: 'Awesome — "Ti si" plus natural phrasing!' },
                    { text: 'Nismo kafa.', en: 'We are not coffee.', score: 0, coachSr: 'Reci „Da, molim!“ ili „Ne, hvala!“.', coachEn: 'Say "Da, molim!" or "Ne, hvala!".' },
                    { text: 'Ko je voda?', en: 'Who is water?', score: 0, coachSr: 'Drži se poziva na kafu: „Da, rado!“', coachEn: 'Accept or decline cleanly: "Da, rado!"' }
                ]}
            ]
        },
        w5: {
            titleSr: 'Planiranje vikenda', titleEn: 'Planning the Weekend', emoji: '☀️', partner: 'Stefan', partnerEmoji: '😎',
            turns: [
                { npcSr: 'Koji je danas dan i kakvo je vreme napolju?', npcEn: 'What day is today and how is the weather?', options: [
                    { text: 'Danas je četvrtak i sunčano je!', en: 'Today is Thursday and it is sunny!', score: 1, coachSr: 'Tačno! Dani se u srpskom pišu malim slovom.', coachEn: 'Correct! Days of the week are lowercase in Serbian.' },
                    { text: 'Danas je plavo.', en: 'Today is blue.', score: 0, coachSr: 'Koristi dan (četvrtak) i vreme (sunčano/kiša).', coachEn: 'Name the day and weather.' },
                    { text: 'Januar je sto.', en: 'January is a table.', score: 0, coachSr: 'Kažemo npr. „Danas je sunčano i toplo!“', coachEn: 'Say e.g. "Danas je sunčano i toplo!"' }
                ]},
                { npcSr: 'Hoćemo li u šetnju u subotu?', npcEn: 'Shall we go for a walk on Saturday?', options: [
                    { text: 'Naravno, ako u subotu ne bude padala kiša!', en: 'Sure, if it does not rain on Saturday!', score: 1, coachSr: 'Bravo za „u subotu“ + vreme!', coachEn: 'Great phrasing with "u subotu" and weather!' },
                    { text: 'Zeleno je maj.', en: 'Green is May.', score: 0, coachSr: 'Dogovori se za subotu.', coachEn: 'Respond about Saturday.' },
                    { text: 'Hladno sam četvrtak.', en: 'I am cold Thursday.', score: 0, coachSr: 'Kažemo „Važi, vidimo se u subotu!“', coachEn: 'Try "Važi, vidimo se u subotu!"' }
                ]}
            ]
        },
        w6: {
            titleSr: 'Dnevna rutina', titleEn: 'Daily Routine Chat', emoji: '⏰', partner: 'Profesorka Ana', partnerEmoji: '👩‍🏫',
            turns: [
                { npcSr: 'Šta obično radiš kad se probudiš ujutru?', npcEn: 'What do you usually do when you wake up?', options: [
                    { text: 'Prvo ustanem, pijem kafu i doručkujem.', en: 'First I get up, drink coffee, and eat breakfast.', score: 1, coachSr: 'Savršeni glagoli u 1. licu (-em/-im)!', coachEn: 'Great first-person present verbs!' },
                    { text: 'Trčim u spavanje.', en: 'I run into sleeping.', score: 0, coachSr: 'Upotrebi svakodnevne glagole: ustanem, jedem, pijem.', coachEn: 'Use everyday routine verbs!' },
                    { text: 'Juče je plavo.', en: 'Yesterday is blue.', score: 0, coachSr: 'Odgovori u sadašnjem vremenu!', coachEn: 'Answer in present tense!' }
                ]},
                { npcSr: 'A koliko često vežbaš srpski jezik?', npcEn: 'And how often do you practice Serbian?', options: [
                    { text: 'Učim i čitam srpski skoro svaki dan!', en: 'I study and read Serbian almost every day!', score: 1, coachSr: 'To je taj duh! Bravo!', coachEn: "That's the spirit! Well said!" },
                    { text: 'Nikada ne budim.', en: 'I never wake.', score: 0, coachSr: 'Kaži „Često“ ili „Svaki dan učim“!', coachEn: 'Use frequency adverbs like "često" or "svaki dan"!' },
                    { text: 'Jesti voda.', en: 'To eat water.', score: 0, coachSr: 'Pazimo na glagole: „učiti / vežbati“.', coachEn: 'Use "učim / vežbam"!' }
                ]}
            ]
        },
        w7: {
            titleSr: 'Vožnja taksijem u Beogradu', titleEn: 'Belgrade Taxi Ride', emoji: '🚕', partner: 'Taksista', partnerEmoji: '🚕',
            turns: [
                { npcSr: 'Dobar dan, kuda idemo danas?', npcEn: 'Good day, where are we going today?', options: [
                    { text: 'Molim Vas, vozite me do centra grada.', en: 'Please drive me to the city center.', score: 1, coachSr: 'Sjajno! „Do centra“ je prirodno i tačno.', coachEn: 'Great! "Do centra" is completely natural.' },
                    { text: 'Autobus je u džepu.', en: 'The bus is in the pocket.', score: 0, coachSr: 'Reci taksisti kuda želiš da ideš!', coachEn: 'Tell the driver your destination!' },
                    { text: 'Zovem se taksi.', en: 'My name is taxi.', score: 0, coachSr: 'Traži pravac ili mesto u gradu.', coachEn: 'Ask to go to a place in the city.' }
                ]},
                { npcSr: 'Da li stanemo odmah posle raskrsnice levo ili desno?', npcEn: 'Should we stop right after the intersection left or right?', options: [
                    { text: 'Idite pravo, pa skrenite levo ispred trga.', en: 'Go straight, then turn left in front of the square.', score: 1, coachSr: 'Odlična navigacija — pravo, pa levo!', coachEn: 'Clear directions — straight, then left!' },
                    { text: 'Aerodrom spava.', en: 'The airport sleeps.', score: 0, coachSr: 'Koristi reči „pravo, levo, desno“.', coachEn: 'Use "pravo, levo, desno".' },
                    { text: 'Voz je plav.', en: 'The train is blue.', score: 0, coachSr: 'Daj uputstvo za skretanje levo ili desno.', coachEn: 'Give a left/right instruction.' }
                ]}
            ]
        },
        w8: {
            titleSr: 'U apoteci i kupovini', titleEn: 'At the Pharmacy & Store', emoji: '💊', partner: 'Apotekar', partnerEmoji: '🧑‍⚕️',
            turns: [
                { npcSr: 'Izvolite, kako mogu da Vam pomognem?', npcEn: 'How can I help you today?', options: [
                    { text: 'Boli me glava, imate li neki lek za glavobolju?', en: 'My head hurts, do you have medicine for a headache?', score: 1, coachSr: 'Odlično! „Boli me glava“ je najvažnija fraza kod lekara.', coachEn: '"Boli me glava" is essential!' },
                    { text: 'Želim plave cipele za glavu.', en: 'I want blue shoes for my head.', score: 0, coachSr: 'U apoteci tražimo lek ili čaj.', coachEn: 'Ask for medicine in a pharmacy.' },
                    { text: 'Noga je kuhinja.', en: 'Foot is kitchen.', score: 0, coachSr: 'Reci šta te boli (glava, grlo...).', coachEn: 'Say what hurts!' }
                ]},
                { npcSr: 'Evo tableta. Pijte puno vode i odmorite se.', npcEn: 'Here are tablets. Drink lots of water and rest.', options: [
                    { text: 'Hvala Vam puno, uzeću i jednu jaknu na putu kući.', en: 'Thank you very much, I will rest.', score: 1, coachSr: 'Odlično i učtivo!', coachEn: 'Great polite response!' },
                    { text: 'Neću zdravlje.', en: "I don't want health.", score: 0, coachSr: 'Zahvali se sa „Hvala Vam puno!“.', coachEn: 'Thank the pharmacist warmly.' },
                    { text: 'Fudbal ima temperaturu.', en: 'Football has a fever.', score: 0, coachSr: 'Reci „Hvala!“ apotekaru.', coachEn: 'Respond politely.' }
                ]}
            ]
        },
        w9: {
            titleSr: 'Večera u restoranu (Padeži I)', titleEn: 'Restaurant Dinner (Nom/Acc/Gen/Dat)', emoji: '🍽️', partner: 'Konobar', partnerEmoji: '🤵',
            turns: [
                { npcSr: 'Dobro veče! Šta ćete naručiti večeras?', npcEn: 'Good evening! What will you order tonight?', options: [
                    { text: 'Želim čašu hladne vode i porciju sarme (Akuzativ + Genitiv).', en: 'I want a glass of cold water and a serving of sarma.', score: 1, coachSr: 'Maestralno! „čašu vode“ = Akuzativ + Genitiv!', coachEn: 'Masterful Accusative ("čašu") + Genitive ("vode")!' },
                    { text: 'Želim čaša voda.', en: 'I want glass water (Nom).', score: 0.5, coachSr: 'Skoro! Imenice na -a u akuzativu prelaze u -u (čašu), a „of water“ u genitiv (-e: vode)!', coachEn: 'Remember Accusative -u ("čašu") + Genitive -e ("vode")!' },
                    { text: 'Konobar je hladan.', en: 'The waiter is cold.', score: 0, coachSr: 'Naruči hranu ili piće u akuzativu!', coachEn: 'Order food or drink using Accusative!' }
                ]},
                { npcSr: 'Kome da donesem račun na kraju?', npcEn: 'To whom (Dative) should I bring the bill at the end?', options: [
                    { text: 'Donesite račun meni ili mom prijatelju, molim Vas (Dativ).', en: 'Bring the bill to me or my friend, please.', score: 1, coachSr: 'Odličan Dativ: „meni / prijatelju“!', coachEn: 'Spot-on Dative: "meni / prijatelju"!' },
                    { text: 'Knjiga je bez šećera.', en: 'The book is without sugar.', score: 0, coachSr: 'Na pitanje „Kome?“ odgovaramo Dativom!', coachEn: 'Answer "Kome?" with the Dative case!' },
                    { text: 'Vidim račun u čaši.', en: 'I see a bill in a glass.', score: 0, coachSr: 'Reci „Meni, molim Vas“.', coachEn: 'Say "Meni, molim Vas".' }
                ]}
            ]
        },
        w10: {
            titleSr: 'Poziv na druženje (Lok/Inst/Vok)', titleEn: 'Inviting Friends (Loc/Inst/Voc)', emoji: '📞', partner: 'Stefan', partnerEmoji: '😎',
            turns: [
                { npcSr: 'Halo? Ko je to?', npcEn: 'Hello? Who is calling?', options: [
                    { text: 'Gde si, brate! Hoćeš li sa mnom u grad (Vokativ + Instrumental)?', en: "Hey brother! Want to come downtown with me?", score: 1, coachSr: 'Savršeno: Vokativ „brate“ + Instrumental „sa mnom“!', coachEn: 'Perfect Vocative ("brate") + Instrumental ("sa mnom")!' },
                    { text: 'Gde si, brat! Sa ja!', en: 'Brother (Nom)! With I (Nom)!', score: 0.5, coachSr: 'Pazi padeže: Vokativ „brate!“, a Instrumental „sa mnom“!', coachEn: 'Watch the cases: Vocative "brate!", Instrumental "sa mnom"!' },
                    { text: 'Olovka je veća.', en: 'The pencil is bigger.', score: 0, coachSr: 'Pozovi prijatelja Vokativom!', coachEn: 'Call your friend using Vocative!' }
                ]},
                { npcSr: 'Može! Gde se nalazimo večeras?', npcEn: 'Sure! Where (Locative) are we meeting tonight?', options: [
                    { text: 'U centru, na trgu ili u onom kafiću (Lokativ).', en: 'Downtown, at the square or in that cafe.', score: 1, coachSr: 'Bravo za Lokativ na -u („u centru, na trgu, u kafiću“)!', coachEn: 'Great Locative -u endings!' },
                    { text: 'Idem olovkom.', en: 'I go by pencil.', score: 0, coachSr: 'Za lokaciju koristi „u/na + Lokativ“.', coachEn: 'Use "u/na + Locative" for location.' },
                    { text: 'Niko ne zna.', en: 'Nobody knows.', score: 0, coachSr: 'Dogovori mesto susreta!', coachEn: 'Suggest a meeting place!' }
                ]}
            ]
        },
        w11: {
            titleSr: 'Vikend priče i planovi', titleEn: 'Past Stories & Future Plans', emoji: '🕰️', partner: 'Jelena', partnerEmoji: '🎨',
            turns: [
                { npcSr: 'Ćao! Šta si radio/la prošlog vikenda?', npcEn: 'Hey! What did you do last weekend?', options: [
                    { text: 'Putovao/la sam vozom i čitao/la dobru knjigu (Perfekat).', en: 'I traveled by train and read a good book.', score: 1, coachSr: 'Odlično prošlo vreme (Perfekat)!', coachEn: 'Great use of Serbian Past Tense!' },
                    { text: 'Radiću juče ujutro.', en: 'I will work yesterday morning.', score: 0.5, coachSr: 'Pazi! „Juče“ ide sa prošlim vremenom (radio/la sam), ne sa futurom!', coachEn: '"Yesterday" takes Past Tense, not Future!' },
                    { text: 'Sedi ovde odmah.', en: 'Sit here now.', score: 0, coachSr: 'Ispričaj šta je bilo prošlog vikenda.', coachEn: 'Tell a past tense story.' }
                ]},
                { npcSr: 'A kakav ti je plan za sutra? Hajde sa nama!', npcEn: 'What is your plan for tomorrow? Come with us!', options: [
                    { text: 'Sutra ću završiti posao pa ću doći kod vas (Futur I)!', en: 'Tomorrow I will finish work and come to your place!', score: 1, coachSr: 'Tačan Futur I (završiću / ću doći)!', coachEn: 'Accurate Future I!' },
                    { text: 'Išao sam sutra.', en: 'I went tomorrow.', score: 0, coachSr: 'Za sutra koristi Futur I („ići ću / doći ću“).', coachEn: 'Use Future I for tomorrow.' },
                    { text: 'Nisam znao zašto.', en: "I didn't know why.", score: 0, coachSr: 'Odgovori u budućem vremenu!', coachEn: 'Reply in Future Tense!' }
                ]}
            ]
        },
        w12: {
            titleSr: 'Na Slavi & U Kafani', titleEn: 'Slava Feast & Kafana Culture', emoji: '🕯️', partner: 'Domaćin Milan', partnerEmoji: '🥂',
            turns: [
                { npcSr: 'Dobrodošao na našu Krsnu Slavu! Posluži se žitom i kolačem!', npcEn: 'Welcome to our Krsna Slava! Help yourself to wheat and bread!', options: [
                    { text: 'Hvala domaćine, srećna slava! Sve je vrh i pravi merak!', en: 'Thank you host, Happy Slava! Everything is awesome and pure joy!', score: 1, coachSr: 'Domaćin je oduševljen! Znaš i običaj („Srećna slava“) i duh jezika!', coachEn: 'You nailed both cultural etiquette and authentic expression!' },
                    { text: 'Ovaj film je dosadan.', en: 'This movie is boring.', score: 0, coachSr: 'Domaćinu za Slavu uvek čestitamo sa „Srećna slava!“', coachEn: 'Greet a Slava host with "Srećna slava!"' },
                    { text: 'Gde je tramvaj?', en: 'Where is the tram?', score: 0, coachSr: 'Čestitaj Slavu i pohvali sarmu!', coachEn: 'Congratulate the host!' }
                ]},
                { npcSr: 'Hoćeš li još sarmu i domaću kafu uz muziku?', npcEn: 'Would you like more sarma and domestic coffee with live music?', options: [
                    { text: 'Naravno, brate! Sarma je fantastična!', en: 'Of course, bro! The sarma is fantastic!', score: 1, coachSr: 'Pravi balkanski duh!', coachEn: 'True Balkan hospitality spirit!' },
                    { text: 'Sutra idem u apoteku.', en: 'Tomorrow I go to pharmacy.', score: 0, coachSr: 'Uživaj u gostoprimstvu!', coachEn: 'Respond warmly to the host!' },
                    { text: 'Ne volim kafu ni muziku.', en: "I don't like coffee or music.", score: 0, coachSr: 'Prihvati domaću kafu sa „Naravno!“', coachEn: 'Accept gracefully!' }
                ]}
            ]
        },
        w13: {
            titleSr: 'Razgovor za posao (Formalni Vi)', titleEn: 'Formal Job Interview', emoji: '💼', partner: 'Direktorka', partnerEmoji: '👩‍💼',
            turns: [
                { npcSr: 'Poštovani/a, drago mi je što ste došli na sastanak. Recite mi nešto o svom iskustvu.', npcEn: 'Dear candidate, glad you came. Tell me about your experience.', options: [
                    { text: 'Hvala Vam na pozivu. Imam iskustvo u vođenju projekata i finansijama.', en: 'Thank you for the invitation. I have experience in project management and finance.', score: 1, coachSr: 'Odličan formalni registar (persiranje „Vam“)!', coachEn: 'Excellent formal register!' },
                    { text: 'Brate, bleja u kancelariji je vrh!', en: 'Bro, chilling in the office is awesome!', score: 0, coachSr: 'Nikako žargon na intervjuu! Koristi formalno „Vi / Hvala Vam“!', coachEn: 'Avoid street slang in interviews — stay formal!' },
                    { text: 'Daj mi platu sad.', en: 'Give me salary now.', score: 0, coachSr: 'Drži profesionalan ton.', coachEn: 'Maintain professional tone.' }
                ]},
                { npcSr: 'Odlično. Koji je Vaš glavni cilj u narednoj godini?', npcEn: 'Great. What is your main goal next year?', options: [
                    { text: 'Želim da unapredim timsku komunikaciju i ispoštujem svaki rok.', en: 'I want to improve team communication and meet every deadline.', score: 1, coachSr: 'Profesionalno i precizno!', coachEn: 'Professional and clear!' },
                    { text: 'Kupujem sir.', en: "I'm buying cheese.", score: 0, coachSr: 'Pomeni projekte, tim ili učenje.', coachEn: 'Mention teamwork, projects, or goals.' },
                    { text: 'Ne volim sastanke.', en: "I hate meetings.", score: 0, coachSr: 'Bolje zvuči pozitivan cilj!', coachEn: 'Share a positive career goal!' }
                ]}
            ]
        },
        w14: {
            titleSr: 'Kod lekara specijaliste & Potencijal', titleEn: 'Specialist Visit & Conditional', emoji: '🩺', partner: 'Dr. Petrović', partnerEmoji: '👨‍⚕️',
            turns: [
                { npcSr: 'Šta biste želeli da proverimo danas? Kakve simptome imate?', npcEn: 'What would you like us to check today? What symptoms do you have?', options: [
                    { text: 'Hteo/Htela bih da uradim analizu jer bih voleo/la da znam uzrok umora.', en: 'I would like to run a test because I would like to know the cause of fatigue.', score: 1, coachSr: 'Odlično korišćenje Potencijala („Hteo bih / voleo bih“)!', coachEn: 'Smooth Conditional mood ("Hteo bih")!' },
                    { text: 'Ako budem zdrav, spavam juče.', en: 'If healthy, I sleep yesterday.', score: 0, coachSr: 'Koristi Potencijal („Hteo/Htela bih...“).', coachEn: 'Use Conditional mood ("bih...")!' },
                    { text: 'Pasoš nije u avionu.', en: 'Passport is not on plane.', score: 0, coachSr: 'Razgovaraš sa lekarom o simptomima!', coachEn: 'Talk to the doctor about your symptoms!' }
                ]},
                { npcSr: 'Ako budete pili dovoljno tečnosti i odmarali se, bićete brzo bolje.', npcEn: 'If you drink enough fluids and rest, you will feel better soon.', options: [
                    { text: 'Razumem doktore — čim završim pregled, odmoriću se kod kuće.', en: 'Understood doctor — as soon as I finish the checkup, I will rest at home.', score: 1, coachSr: 'Bravo za perfektivan svršeni vid glagola („završim / odmoriću se“)!', coachEn: 'Perfect aspect distinction ("završim / odmoriću se")!' },
                    { text: 'Hvala za carinu.', en: 'Thanks for customs.', score: 0, coachSr: 'Zahvali se lekaru za savet!', coachEn: 'Thank the doctor!' },
                    { text: 'Neću čitati ni pročitati.', en: 'I will neither read nor finish.', score: 0, coachSr: 'Odgovori da ćeš se odmoriti.', coachEn: 'Confirm you will rest.' }
                ]}
            ]
        },
        w15: {
            titleSr: 'TV Panel & Mediji', titleEn: 'TV Studio Panel Discussion', emoji: '📺', partner: 'Voditeljka', partnerEmoji: '🎤',
            turns: [
                { npcSr: 'Kao gost naše emisije, šta mislite o uticaju tehnologije na ekologiju?', npcEn: 'As our show guest, what do you think about tech impact on ecology?', options: [
                    { text: 'Smatram da nauka i ulaganje u zaštitu životne sredine mogu doneti napredak.', en: 'I believe science and environmental investment can bring progress.', score: 1, coachSr: 'Zrelo i elokventno — pravi akademski stil!', coachEn: 'Mature, eloquent academic phrasing!' },
                    { text: 'Brate, daj jednu sarmu.', en: 'Bro, give me one sarma.', score: 0, coachSr: 'U TV debati koristimo akademski rečnik!', coachEn: 'Keep an academic register on a TV panel!' },
                    { text: 'Jedan, dva, tri.', en: 'One, two, three.', score: 0, coachSr: 'Iznesi mišljenje o nauci i ekologiji.', coachEn: 'State an opinion on science & ecology.' }
                ]},
                { npcSr: 'Zahvaljujem se na jasnom stavu za naše gledaoce!', npcEn: 'Thank you for sharing a clear viewpoint with our viewers!', options: [
                    { text: 'Bila mi je čast da gostujem i razgovaram o ovoj važnoj temi.', en: 'It was an honor to appear and discuss this important topic.', score: 1, coachSr: 'Kraljevski završetak intervjua!', coachEn: 'Flawless media sign-off!' },
                    { text: 'Gde je moj sendvič?', en: 'Where is my sandwich?', score: 0, coachSr: 'Zahvali se voditeljki profesionalno.', coachEn: 'Thank the host professionally.' },
                    { text: 'Idem levo pa pravo.', en: 'Going left then straight.', score: 0, coachSr: 'Reci „Hvala na pozivu!“', coachEn: 'Say "Hvala na pozivu!"' }
                ]}
            ]
        },
        w16: {
            titleSr: 'Završna C2 Debata na Akademiji', titleEn: 'Grand C2 Academy Debate', emoji: '👑', partner: 'Dekan', partnerEmoji: '🎓',
            turns: [
                { npcSr: 'Kolega, neki tvrde da su idiomi suvišni u modernoj komunikaciji. Vaš komentar?', npcEn: 'Colleague, some claim idioms are unnecessary in modern speech. Your comment?', options: [
                    { text: 'S druge strane, bez idioma jezik gubi nijanse — oni zapravo čine govor rečitim i živim.', en: 'On the other hand, without idioms language loses nuance — they make speech eloquent.', score: 1, coachSr: 'C2 savršenstvo! „S druge strane“, „zapravo“, „rečitim“!', coachEn: 'True C2 mastery — discourse markers + nuance!' },
                    { text: 'Prosto ko pasulj, ja ne pričam.', en: 'Piece of cake, I do not talk.', score: 0.5, coachSr: 'Dobar idiom („prosto ko pasulj“), ali za akademsku debatu poveži argument!', coachEn: 'Nice idiom, now build a full C2 argument!' },
                    { text: 'Pas i mačka.', en: 'Dog and cat.', score: 0, coachSr: 'Brani svoj stav punom C2 rečenicom!', coachEn: 'Defend your position in full C2 style!' }
                ]},
                { npcSr: 'Sjajan zaključak! Da li ste spremni za završni C2 ispit?', npcEn: 'Brilliant conclusion! Are you ready for your Grand C2 Exam?', options: [
                    { text: 'Apsolutno — uzeti u obzir sve nijanse srpskog bilo je pravo zadovoljstvo!', en: 'Absolutely — taking every Serbian nuance into account was a true pleasure!', score: 1, coachSr: 'Doktorski nivo! Vreme je za diplomu Akademije!', coachEn: 'Doctoral level! Ready for your C2 Academy Diploma!' },
                    { text: 'Možda sutra.', en: 'Maybe tomorrow.', score: 0.5, coachSr: 'Verujemo u tebe — idemo na ispit!', coachEn: 'You got this — head into the exam!' },
                    { text: 'Nemam olovku.', en: 'I have no pencil.', score: 0, coachSr: 'Reci „Spreman sam!“ i osvoji krunu!', coachEn: 'Declare readiness!' }
                ]}
            ]
        }
    };

    // ─── VIRTUAL HOMEROOM CLASSMATES ────────────────────────────────
    const CLASSMATES = [
        { id: 'cm_mila', name: 'Mila_Štreberka', avatar: '🤓', basePerWeek: 115, titleSr: 'Obožava gramatiku', titleEn: 'Grammar Ace' },
        { id: 'cm_marko', name: 'Marko_Bot', avatar: '🤖', basePerWeek: 92, titleSr: 'Neumorni vežbač', titleEn: 'Steady Grinder' },
        { id: 'cm_stefan', name: 'Stefan_Kafana', avatar: '☕', basePerWeek: 75, titleSr: 'Majstor žargona', titleEn: 'Slang Specialist' },
        { id: 'cm_jelena', name: 'Jelena_Art', avatar: '🎨', basePerWeek: 58, titleSr: 'Ljubitelj kulture', titleEn: 'Culture Fan' }
    ];

    // ─── GRADE THRESHOLDS (Serbian 5–1 + US Letter A–F) ──────────────
    const GRADE_THRESHOLDS = [
        { min: 90, grade: '5', letter: 'A', label: 'Odličan', labelEn: 'Excellent', emoji: '⭐', color: 'text-yellow-500', bgBadge: 'bg-yellow-100 dark:bg-yellow-900/40 border-yellow-300 dark:border-yellow-700' },
        { min: 75, grade: '4', letter: 'B', label: 'Vrlo dobar', labelEn: 'Very Good', emoji: '👏', color: 'text-blue-500', bgBadge: 'bg-blue-100 dark:bg-blue-900/40 border-blue-300 dark:border-blue-700' },
        { min: 60, grade: '3', letter: 'C', label: 'Dobar', labelEn: 'Good', emoji: '👍', color: 'text-emerald-500', bgBadge: 'bg-emerald-100 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700' },
        { min: 45, grade: '2', letter: 'D', label: 'Dovoljan (Ponovi)', labelEn: 'Below Pass (Review)', emoji: '📝', color: 'text-orange-500', bgBadge: 'bg-orange-100 dark:bg-orange-900/40 border-orange-300 dark:border-orange-700' },
        { min: 0,  grade: '1', letter: 'F', label: 'Nedovoljan (Dopunska)', labelEn: 'Fail (Office Hours)', emoji: '📉', color: 'text-red-500', bgBadge: 'bg-red-100 dark:bg-red-900/40 border-red-300 dark:border-red-700' }
    ];

    const TEACHER = {
        name: 'Profesorka Ana',
        emoji: '👩‍🏫',
        greetingsSr: [
            'Dobrodošao/la na čas, {name}! Jesi li spreman/na?',
            'Zdravo, {name}! Hajde da danas napravimo odličan napredak.',
            'Lepo je videti te u klupi, {name}! Krećemo!',
            'Dobar dan, {name}! Otvaramo sveske i počinjemo čas.'
        ],
        greetingsEn: [
            'Welcome to class, {name}! Ready for today’s period?',
            'Hello, {name}! Let’s make solid progress today.',
            'Great to see you in homeroom, {name}! Let’s begin.',
            'Good day, {name}! Notebooks open — class is in session!'
        ],
        encouragementsSr: [
            'Odlično urađeno, {name}! Zaslužena ocena!',
            'Svaka čast, {name}! Lepo si savladao/la lekciju.',
            'Bravo, {name}! Iz časa u čas si sve sigurniji/ja.',
            'Fantastičan trud danas, {name}!'
        ],
        encouragementsEn: [
            'Well done, {name}! You earned a great mark today!',
            'Bravo, {name}! You mastered today’s material nicely.',
            'Great job, {name}! Your Serbian is getting stronger every class.',
            'Fantastic effort today, {name}!'
        ]
    };

    // Runtime-only state (never written to localStorage)
    let _session = null;
    let _modalMode = null; // 'period' | 'summary' | 'recess'
    let _blitzTimer = null;
    let _blitzState = null;
    let _builderVal = 365;

    // ─── STATE HELPERS ──────────────────────────────────────────────
    const getAppState = () => {
        if (typeof state !== 'undefined') return state;
        if (typeof window !== 'undefined' && window.appState) return window.appState;
        return null;
    };

    const getState = () => {
        const st = getAppState();
        const defaults = {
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
            audioSpeed: 1.0,
            boardBlind: false,
            boardScript: 'auto', // 'auto' | 'latin' | 'cyrillic'
            totalClassroomXP: 0
        };
        if (!st) return { ...defaults };
        if (!st.classroom) st.classroom = { ...defaults };
        const cs = st.classroom;
        for (const [k, v] of Object.entries(defaults)) {
            if (cs[k] === undefined || cs[k] === null) cs[k] = typeof v === 'object' ? {} : v;
        }
        return cs;
    };

    const isSerbianUI = () => {
        const st = getAppState();
        if (!st || !st.settings) return true;
        if (st.settings.hardcoreImmersion) return true;
        return st.settings.learningDirection !== 'en_to_sr';
    };

    const useCyrillicOnBoard = () => false; // Učionica teaches 100% Latinica script

    const localizeSr = (latText, cyrText) => {
        if (!useCyrillicOnBoard()) return latText || '';
        if (cyrText) return cyrText;
        if (typeof window !== 'undefined' && window.app && typeof window.app.toCyrillic === 'function') {
            return window.app.toCyrillic(latText || '');
        }
        return latText || '';
    };

    const escHtml = (str) => String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const save = () => {
        if (typeof window !== 'undefined' && window.app && typeof window.app.saveStats === 'function') {
            window.app.saveStats();
        }
    };

    const getDayKey = (semIdx, weekIdx, dayIdx) => `sem${semIdx + 1}_w${weekIdx + 1}_d${dayIdx + 1}`;
    const getWeekKey = (semIdx, weekIdx) => `sem${semIdx + 1}_w${weekIdx + 1}`;

    const getStudentName = () => {
        const st = getAppState();
        if (st && st.user && st.user.name && st.user.name !== 'GUEST_USER') {
            return st.user.name;
        }
        return isSerbianUI() ? 'Učeniče' : 'Student';
    };

    const getGrade = (score) => {
        const s = Number(score) || 0;
        for (const g of GRADE_THRESHOLDS) {
            if (s >= g.min) return g;
        }
        return GRADE_THRESHOLDS[GRADE_THRESHOLDS.length - 1];
    };

    const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    const getPreviousDayMeta = (semIdx, weekIdx, dayIdx) => {
        if (dayIdx > 0) {
            return { semIdx, weekIdx, dayIdx: dayIdx - 1, day: SEMESTERS[semIdx].weeks[weekIdx].days[dayIdx - 1] };
        }
        if (weekIdx > 0) {
            const prevDays = SEMESTERS[semIdx].weeks[weekIdx - 1].days;
            return { semIdx, weekIdx: weekIdx - 1, dayIdx: prevDays.length - 1, day: prevDays[prevDays.length - 1] };
        }
        if (semIdx > 0) {
            const prevWeeks = SEMESTERS[semIdx - 1].weeks;
            const prevDays = prevWeeks[prevWeeks.length - 1].days;
            return { semIdx: semIdx - 1, weekIdx: prevWeeks.length - 1, dayIdx: prevDays.length - 1, day: prevDays[prevDays.length - 1] };
        }
        return null;
    };

    const isDayUnlocked = (semIdx, weekIdx, dayIdx) => {
        const cs = getState();
        if (semIdx === 0 && weekIdx === 0 && dayIdx === 0) return true;

        if (dayIdx > 0) {
            return !!cs.completedDays[getDayKey(semIdx, weekIdx, dayIdx - 1)];
        }
        if (weekIdx > 0) {
            const prevWeekKey = getWeekKey(semIdx, weekIdx - 1);
            const prevFridayKey = getDayKey(semIdx, weekIdx - 1, 4);
            if (!cs.completedDays[prevFridayKey]) return false;
            if (cs.officeHoursNeeded[prevWeekKey] && !cs.officeHoursDone[prevWeekKey]) return false;
            return true;
        }
        if (semIdx > 0) {
            const prevSem = SEMESTERS[semIdx - 1];
            const lastWeekIdx = prevSem.weeks.length - 1;
            const prevWeekKey = getWeekKey(semIdx - 1, lastWeekIdx);
            const prevFridayKey = getDayKey(semIdx - 1, lastWeekIdx, 4);
            if (!cs.completedDays[prevFridayKey]) return false;
            if (cs.officeHoursNeeded[prevWeekKey] && !cs.officeHoursDone[prevWeekKey]) return false;
            return true;
        }
        return false;
    };

    const countCompletedDays = () => Object.keys(getState().completedDays || {}).length;
    const countTotalDays = () => SEMESTERS.reduce((acc, s) => acc + s.weeks.reduce((wa, w) => wa + w.days.length, 0), 0);

    // ─── DATA & PEDAGOGY-ALIGNED CARD SELECTION ─────────────────────
    const getSeedEntriesForCategories = (categories, day = null) => {
        const cats = Array.isArray(categories) ? categories.map(c => String(c).toLowerCase()) : ['basics'];
        const seedData = (typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : [];
        let list = seedData.filter(e => e && e.category && cats.includes(String(e.category).toLowerCase()));

        if (day && Array.isArray(day.excludeWords) && day.excludeWords.length) {
            const excl = new Set(day.excludeWords.map(w => w.toLowerCase()));
            const filtered = list.filter(e => !excl.has((e.sr_lat || '').toLowerCase()));
            if (filtered.length >= 4) list = filtered;
        }

        if (day && Array.isArray(day.wordOrderList) && day.wordOrderList.length) {
            const ordered = [];
            const seen = new Set();
            for (const targetWord of day.wordOrderList) {
                const hit = list.find(e => (e.sr_lat || '').toLowerCase() === targetWord.toLowerCase() && !seen.has(e.id));
                if (hit) {
                    ordered.push(hit);
                    seen.add(hit.id);
                }
            }
            if (ordered.length > 0) return ordered;
        }

        list = [...list].sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1));

        if ((cats.includes('basics') || cats.includes('phrases')) && typeof window !== 'undefined' && Array.isArray(window.BASICS_CATALOG)) {
            const seen = new Set(list.map(e => (e.sr_lat || '').toLowerCase()));
            for (const b of window.BASICS_CATALOG) {
                const key = (b.sr_lat || '').toLowerCase();
                if (key && !seen.has(key)) {
                    seen.add(key);
                    list.push({
                        id: b.id, en: b.en, sr_lat: b.sr_lat, sr_cyr: b.sr_cyr,
                        emoji: b.emoji, phonetic: b.phonetic,
                        example_sr: b.sentence_sr, example_en: b.sentence_en,
                        accepted_sr: b.accepted_sr, accepted_en: b.accepted_en,
                        category: 'basics', difficulty: 1
                    });
                }
            }
        }
        const dedup = [];
        const seenSrKey = new Set();
        for (const item of list) {
            const k = (item && item.sr_lat ? item.sr_lat : '').trim().toLowerCase();
            if (k && !seenSrKey.has(k)) {
                seenSrKey.add(k);
                dedup.push(item);
            }
        }
        return dedup;
    };

    const numberToSerbian = (num) => {
        const n = Math.max(0, Math.min(1000, Math.floor(Number(num) || 0)));
        if (n === 0) return 'nula';
        if (n === 1000) return 'hiljada';
        const ones = ['', 'jedan', 'dva', 'tri', 'četiri', 'pet', 'šest', 'sedam', 'osam', 'devet'];
        const teens = ['deset', 'jedanaest', 'dvanaest', 'trinaest', 'četrnaest', 'petnaest', 'šesnaest', 'sedamnaest', 'osamnaest', 'devetnaest'];
        const tens = ['', '', 'dvadeset', 'trideset', 'četrdeset', 'pedeset', 'šezdeset', 'sedamdeset', 'osamdeset', 'devedeset'];
        const hundreds = ['', 'sto', 'dvesta', 'trista', 'četiristo', 'petsto', 'šeststo', 'sedamsto', 'osamsto', 'devetsto'];
        const h = Math.floor(n / 100);
        const rem = n % 100;
        const parts = [];
        if (h > 0) parts.push(hundreds[h]);
        if (rem >= 10 && rem < 20) {
            parts.push(teens[rem - 10]);
        } else {
            const t = Math.floor(rem / 10);
            const o = rem % 10;
            if (t >= 2) parts.push(tens[t]);
            if (o > 0) parts.push(ones[o]);
        }
        return parts.join(' ');
    };

    const getWhiteboardCardsForDay = (day, defaultCount = 6) => {
        const isSr = isSerbianUI();
        const count = day.maxBoardCards || defaultCount;

        // Curated cards (e.g. Week 1 Day 4 Prvo Čitanje, Week 4 Day 1 Glagol "BITI")
        if (Array.isArray(day.customCards) && day.customCards.length > 0) {
            return day.customCards.slice(0, count).map(e => ({
                id: e.id,
                sr: localizeSr(e.sr_lat, e.sr_cyr),
                speakText: e.sr_lat,
                en: e.en,
                phonetic: e.phonetic || '',
                emoji: e.emoji || '📝',
                rawEntry: { ...e, category: (day.categories && day.categories[0]) || 'basics' }
            }));
        }

        // Authentic Latin Alphabet days (100% Latinica, full set up to count)
        if (day.focusType === 'alphabet' && typeof window !== 'undefined' && window.ALPHABET_DATA) {
            const pool = window.ALPHABET_DATA.latin;
            let chosen = [];
            if (Array.isArray(day.letterFilter) && day.letterFilter.length) {
                chosen = day.letterFilter.map(u => pool.find(l => l.upper === u)).filter(Boolean);
            }
            if (!chosen.length) {
                chosen = pool.slice(0, count);
            }
            return chosen.slice(0, count).map(l => ({
                sr: `${l.upper} ${l.lower} — ${l.word}`,
                speakText: l.word,
                en: isSr ? `${l.en} • izgovor [${l.sound}]` : `${l.en} • sound [${l.sound}]`,
                phonetic: l.sound || '',
                emoji: l.emoji || '🔤',
                isAlphabet: true,
                isCyrillic: false,
                rawLetter: l,
                badge: `${l.upper} / ${l.lower}`
            }));
        }

        // Ordered or leveled SEED_DATA cards
        const entries = getSeedEntriesForCategories(day.categories, day);
        const picked = [];
        if (Array.isArray(day.wordOrderList) && day.wordOrderList.length) {
            picked.push(...entries.slice(0, count));
        } else {
            const seenSr = new Set();
            const stride = Math.max(1, Math.min(2, Math.floor(entries.length / Math.max(count, 1))));
            for (let i = 0; i < entries.length && picked.length < count; i += stride) {
                const k = (entries[i].sr_lat || '').toLowerCase();
                if (k && !seenSr.has(k)) {
                    seenSr.add(k);
                    picked.push(entries[i]);
                }
            }
            for (const e of entries) {
                if (picked.length >= count) break;
                const k = (e.sr_lat || '').toLowerCase();
                if (k && !seenSr.has(k)) {
                    seenSr.add(k);
                    picked.push(e);
                }
            }
        }

        return picked.map(e => ({
            id: e.id,
            sr: localizeSr(e.sr_lat || e.sr, e.sr_cyr),
            speakText: e.sr_lat || e.sr,
            en: e.en || '',
            phonetic: e.phonetic || '',
            emoji: e.emoji || '📝',
            example_sr: e.example_sr ? localizeSr(e.example_sr) : '',
            example_en: e.example_en || '',
            rawEntry: e
        }));
    };

    const GRAMMAR_MINI_TABLES = {
        alphabet_lat: [['Samoglasnici (Vowels)', 'A • E • I • O • U'], ['C vs K vs J', 'C=[ts] • K=[k] • J=[y]']],
        alphabet_lat_2: [['Oštri suglasnici', 'L, M, N, P, R, S, T, V, Z'], ['R (kotrljajuće)', 'Reka, Ruka, Zdravo']],
        alphabet_special: [['Tvrdo vs Meko', 'Č (čokolada) vs Ć (kuća)'], ['Dž vs Đ', 'Dž (džem) vs Đ (đak)'], ['Digrafi (1 glas)', 'Lj (ljubav) • Nj (njiva)'], ['Š vs Ž', 'Š (šuma) • Ž (žena)']],
        numbers_tens: [['11–19 (-naest)', 'jeda-naest, četr-naest, pet-naest'], ['20–90 (-deset)', 'dvadeset, trideset, šezdeset']],
        numbers_1000: [['24 = 20 + 4', 'dvadeset četiri'], ['150 = 100 + 50', 'sto pedeset'], ['365 = 300+60+5', 'trista šezdeset pet']],
        biti: [['Ja / Ti / On', 'ja sam • ti si • on je'], ['Mi / Vi / Oni', 'mi smo • vi ste • oni su'], ['Negacija', 'nisam • nisi • nije • nismo']],
        questions: [['Da / Ne pitanje', 'Da li...? / Je l’...?'], ['Upitne reči', 'Ko? • Šta? • Gde? • Kad?']],
        gender: [['Muški (suglasnik)', 'brat, pas, hleb'], ['Ženski (-a)', 'mama, voda, kuća'], ['Srednji (-o / -e)', 'dete, mleko, more']],
        adjectives: [['Muški rod', 'dobar čovek, lep grad'], ['Ženski rod (-a)', 'dobra žena, lepa kuća'], ['Srednji rod (-o)', 'dobro jutro, lepo selo']],
        verbs: [['Ja (-m)', 'radim, učim, pijem'], ['Ti (-š) / On (-)', 'radiš, učiš • radi, uči']],
        cases_1: [['Nominativ (Ko/Šta)', 'voda • kuća • kafa'], ['Akuzativ (-a ➔ -u)', 'pijem vod<b>u</b> • vidim kuć<b>u</b>']],
        cases_gen: [['Posle bez / od / iz', 'čaša vod<b>e</b> • bez šećer<b>a</b>'], ['Poreklo', 'iz Beograd<b>a</b> • iz Srbij<b>e</b>']],
        cases_dat: [['Muški (+ -u)', 'brat ➔ brat<b>u</b>, pas ➔ ps<b>u</b>'], ['Ženski (-a ➔ -i)', 'mama ➔ mam<b>i</b>, Ana ➔ An<b>i</b>']],
        cases_loc: [['U / Na + Lokativ', 'u grad<b>u</b> (m) • u kuć<b>i</b> (ž)'], ['Srednji rod', 'u sel<b>u</b> • na mor<b>u</b>']],
        cases_inst: [['Sa + Instrumental', 'sa prijatelj<b>em</b> • sa mam<b>om</b>'], ['Prevoz (-om)', 'autobus<b>om</b> • voz<b>om</b>']],
        cases_voc: [['Dozivanje (Ej!)', 'Brat ➔ Brat<b>e</b>! • Drug ➔ Druž<b>e</b>!'], ['Ženski / Formalno', 'Mama ➔ Mam<b>o</b>! • Profesor<b>e</b>!']],
        past: [['Muški (-o)', 'radi<b>o</b> sam • bi<b>o</b> sam'], ['Ženski (-la)', 'radi<b>la</b> sam • bi<b>la</b> sam'], ['Množina (-li)', 'radi<b>li</b> smo • iš<b>li</b> su']],
        future: [['Bez zamenice', 'radi<b>ću</b> • i<b>ći ću</b>'], ['Sa zamenicom', 'ja <b>ću raditi</b> • mi <b>ćemo ići</b>']],
        imperative: [['Ti (Neformalno)', 'Dođ<b>i</b>! • Čekaj! • Uč<b>i</b>!'], ['Vi (Formalno)', 'Dođ<b>ite</b>! • Izvol<b>ite</b>!']],
        conditional: [['Učtiva želja', 'Ja <b>bih</b> hteo / htela...'], ['Svi oblici', 'bih • bi • bismo • biste']],
        aspects: [['Nesvršeni (proces)', 'čitati • pisati • raditi'], ['Svršeni (cilj)', '<b>pro</b>čitati • <b>na</b>pisati • <b>u</b>raditi']]
    };

    const getGrammarCalloutHtml = (day, isSr) => {
        const key = day.tipKey || day.focusType || 'vocab';
        const tips = {
            alphabet_lat: { title: isSr ? 'Deo 1 (A–K) & 5 Samoglasnika' : 'Part 1 (A–K) & 5 Crisp Vowels', body: isSr ? '„Piši kao što govoriš“ — svih 5 samoglasnika (<b>A, E, I, O, U</b>) zvuče čisto. Pazi: <b>C = ts</b> (<i>cipela</i>), <b>J = y</b> (<i>jabuka</i>)!' : '"Write as you speak" — vowels <b>A, E, I, O, U</b> never reduce! Note: <b>C = ts</b>, <b>J = y</b> ("yes").' },
            alphabet_lat_2: { title: isSr ? 'Deo 2 (L–Z): Sva 22 standardna slova' : 'Part 2 (L–Z): Completing 22 Core Letters', body: isSr ? 'Uz slova <b>L–Z</b> sada znaš sva 22 osnovna latinična slova (uključujući <b>F, H, N, Z</b>)!' : 'Combining <b>L–Z</b> with <b>A–K</b> gives all 22 standard Latin letters — <b>R</b> is rolled cleanly!' },
            alphabet_special: { title: isSr ? 'Svih 8 posebnih glasova (30/30!)' : 'All 8 Special Serbian Letters (30/30!)', body: isSr ? '<b>Č</b> (tvrdo) vs <b>Ć</b> (meko) • <b>Dž</b> vs <b>Đ</b> • <b>Lj</b> & <b>Nj</b> (jedan glas!) • <b>Š</b> (sh) & <b>Ž</b> (measure).' : '<b>Č</b> vs <b>Ć</b> • <b>Dž</b> vs <b>Đ</b> • <b>Lj</b> & <b>Nj</b> (single letters) • <b>Š</b> ("sh") & <b>Ž</b> ("s" in measure).' },
            reading_bridge: { title: isSr ? 'Prvo Čitanje: Slovo + Slovo = Reč!' : 'Reading Bridge: Letters into Real Words', body: isSr ? 'Sada kada znaš svih 30 latiničnih slova, čitaj slog po slog: <b>ku-ća</b>, <b>ča-ša</b>, <b>zdra-vo</b>!' : 'Now that you know all 30 letters, sound out syllable by syllable: <b>ku-ća</b>, <b>ča-ša</b>, <b>zdra-vo</b>!' },
            biti: { title: isSr ? 'Glagol BITI (To Be) + Negacija' : 'Verb BITI (To Be) + Negation', body: isSr ? '<b>sam, si, je, smo, ste, su</b>. Negacija dodaje <b>ni-</b>: <i>nisam, nisi, nije, nismo, niste, nisu</i>!' : '<b>sam, si, je, smo, ste, su</b>. Negation prefixes <b>ni-</b>: <i>nisam, nisi, nije, nismo...</i>' },
            questions: { title: isSr ? 'Upitne reči & Da li' : 'Question Words & Da li', body: isSr ? 'Da/Ne pitanja počinju sa <b>„Da li...?”</b> ili <b>„Je l’...?”</b>; za podatke koristimo <i>Ko, Šta, Gde, Kad</i>.' : 'Yes/No questions start with <b>"Da li...?"</b>; info questions use <i>Ko, Šta, Gde, Kad</i>.' },
            adjectives: { title: isSr ? 'Slaganje prideva po rodu' : 'Adjective Gender Agreement', body: isSr ? 'Muški: <b>dobar</b> čovek • Ženski: <b>dobra</b> kuća • Srednji: <b>dobro</b> jutro.' : 'Masc: <b>dobar</b> • Fem (-a): <b>dobra</b> • Neut (-o): <b>dobro</b>.' },
            gender: { title: isSr ? 'Tri roda imenica' : 'Three Noun Genders', body: isSr ? 'Muški rod na suglasnik (<i>brat</i>), ženski na <b>-a</b> (<i>mama, voda</i>), srednji na <b>-o/-e</b> (<i>dete, mleko</i>).' : 'Masculine: consonant (<i>brat</i>), Feminine: <b>-a</b> (<i>mama</i>), Neuter: <b>-o/-e</b> (<i>mleko</i>).' },
            numbers: { title: isSr ? 'Brojevi 0–10 i padež' : 'Numbers 0–10 & Case Harmony', body: isSr ? 'Počni od <b>nule (0)</b>! <b>1</b> = Nominativ (<i>jedan pas</i>), <b>2–4</b> = <i>dva psa</i>, <b>5+</b> = <i>pet pasa</i>.' : 'Start from <b>nula (0)</b>! <b>1</b> singular (<i>jedan pas</i>), <b>2–4</b> (<i>dva psa</i>), <b>5+</b> (<i>pet pasa</i>).' },
            numbers_tens: { title: isSr ? 'Pravilo za 11–19 (-naest) i 20–90 (-deset)' : 'Pattern for 11–19 (-naest) & 20–90 (-deset)', body: isSr ? 'Brojevi <b>11–19</b> završavaju na <b>-naest</b> (<i>dvanaest, petnaest</i>), a desetice <b>20–90</b> na <b>-deset</b>!' : 'Numbers <b>11–19</b> end in <b>-naest</b> ("-teen"), and tens <b>20–90</b> end in <b>-deset</b>!' },
            numbers_1000: { title: isSr ? 'Kako napraviti SVAKI broj do 1.000!' : 'Build ANY Number 0–1,000!', body: isSr ? 'Samo spoji reči s leva na desno bez „i“: <b>300 (trista) + 60 (šezdeset) + 5 (pet) = trista šezdeset pet</b>! Probaj sklapač ispod 👇' : 'Just chain hundreds + tens + ones left-to-right (no "and"): <b>365 = trista šezdeset pet</b>! Try the live builder below 👇' },
            politeness: { title: isSr ? 'Ti vs. Vi (Persiranje) & Vreme' : 'Informal "Ti" vs Formal "Vi" & Time', body: isSr ? 'Prijateljima kažemo <b>Ti</b> (<i>Hvala ti</i>), a u radnjama i starijima <b>Vi</b> (<i>Izvinite, hvala Vam</i>).' : 'Use <b>Ti</b> with peers and <b>Vi</b> in shops/formal settings.' },
            verbs: { title: isSr ? 'Sadašnje vreme (-m)' : 'Present Tense Endings', body: isSr ? 'Prvo lice jednine (Ja) skoro uvek završava na <b>-m</b>: <i>radim, spavam, pijem, učim</i>!' : 'First-person singular ends in <b>-m</b>: <i>radim, spavam, pijem</i> (pronoun optional!).' },
            cases_1: { title: isSr ? 'Nominativ (Ko?) vs Akuzativ (Koga/Šta?)' : 'Nominative vs Accusative', body: isSr ? 'Ženski rod na <b>-a</b> u Akuzativu postaje <b>-u</b>: <i>Vidim kuć<b>u</b>, čitam knjig<b>u</b>, pijem vod<b>u</b>!</i>' : 'Feminine <b>-a</b> nouns become <b>-u</b> in Accusative: <i>Vidim kuć<b>u</b>, pijem vod<b>u</b>!</i>' },
            cases_gen: { title: isSr ? 'Genitiv: Porekla, Količine & „Bez/Od“' : 'Genitive: "Of", Origin & Without', body: isSr ? 'Čaša vod<b>e</b> (ž. -a ➔ -e), komad hleb<b>a</b> (m. + -a). Uvek ide posle <i>bez, od, do, iz, kod</i>!' : 'Feminine <b>-a ➔ -e</b> (<i>čaša vod<b>e</b></i>), masculine <b>+ -a</b>. Always follows <i>bez, od, iz, kod</i>!' },
            cases_dat: { title: isSr ? 'Dativ: Smer & Primalac (Kome/Čemu?)' : 'Dative: Recipient & Direction', body: isSr ? 'Dajem knjigu brat<b>u</b> / sestr<b>i</b>! Pazi: u ženskom rodu <b>-a ➔ -i</b> (<i>mami, Ani</i>).' : 'Masc/Neut add <b>-u</b> (<i>bratu</i>); Fem changes <b>-a ➔ -i</b> (<i>sestri</i>).' },
            cases_loc: { title: isSr ? 'Lokativ: Mesto mirovanja (U/Na/O)' : 'Locative: Static Location', body: isSr ? 'Uvek ide sa predlogom! <i>U grad<b>u</b></i> (m. -u), <i>na stol<b>ici</b></i> (ž. -i), <i>u sel<b>u</b></i> (s. -u).' : 'Always needs a preposition (<i>u, na, o, po</i>): <i>u grad<b>u</b>, na stol<b>ici</b></i>.' },
            cases_inst: { title: isSr ? 'Instrumental: Društvo i Sredstvo (S kim/Čime?)' : 'Instrumental: Company & Tool', body: isSr ? '<i>Sa prijatelj<b>em</b></i> (m. -em/-om), <i>olovk<b>om</b></i> (ž. -om). Koristi se za prevoz (<i>autobus<b>om</b></i>)!' : '<i>Sa prijatelj<b>em</b></i> (m), <i>olovk<b>om</b></i> (f). Expresses "with" or transport by!' },
            cases_voc: { title: isSr ? 'Vokativ: Dozivanje (Hej!)' : 'Vocative: Addressing Someone', body: isSr ? 'Za oslovljavanje: <i>Brat ➔ Brat<b>e</b>! Gospodin ➔ Gospodin<b>e</b>! Mama ➔ Mam<b>o</b>!</i> Uvek sa zarezom.' : 'Used when calling someone: <i>Brate!, Druže!, Profesore!, Mamo!</i>' },
            past: { title: isSr ? 'Perfekat: Prošlo vreme (-o / -la / -li)' : 'Past Tense (Gender Agreement!)', body: isSr ? 'Pomoćni glagol <i>sam/si/je</i> + radni pridev po rodu: muški <b>radio sam</b>, ženski <b>radila sam</b>, množina <b>radili smo</b>!' : '<i>sam/si/je</i> + participle by gender: masc <b>radio sam</b>, fem <b>radila sam</b>!' },
            future: { title: isSr ? 'Futur I (Infinitiv + ću/ćeš/će)' : 'Future Tense I', body: isSr ? 'Kada je glagol na prvom mestu, spajaju se: <i>Raditi + ću = <b>Radiću</b>!</i> Ili sa zamenicom: <i>Ja <b>ću raditi</b>.</i>' : 'Without pronoun they fuse: <i>Radiću</i> (I will work); with pronoun: <i>Ja ću raditi</i>.' },
            imperative: { title: isSr ? 'Imperativ (Naredbe i Molbe)' : 'Imperative (Commands)', body: isSr ? 'Jednina (ti): <i>Dođ<b>i</b>! Čekaj!</i> Množina/Vi: <i>Dođ<b>ite</b>! Izvol<b>ite</b>!</i>' : 'Informal: <i>Dođi! Slušaj!</i> • Formal/Plural: <i>Dođite! Slušajte!</i>' },
            slang: { title: isSr ? 'Savremeni ulični srpski' : 'Authentic Belgrade Street Slang', body: isSr ? '<i>Brate</i> (često kao poštapalica za sve), <i>Vrh</i> (odlično), <i>Bleja</i> (opušteno druženje), <i>Merak</i> (posebno uživanje)!' : '<i>Brate</i> (universal bro/dude), <i>Vrh</i> (top/awesome), <i>Bleja</i> (chilling out), <i>Merak</i> (pure bliss)!' },
            culture: { title: isSr ? 'Srpska kultura & Krsna Slava' : 'Serbian Culture & Hospitality', body: isSr ? '<i>Slava</i> je porodični zaštitnik pod UNESCO zaštitom — gost se dočekuje žitom, pogačom i rečima „Dobrodošli!“' : '<i>Slava</i> is a UNESCO-listed family saint celebration centered on hospitality, <i>žito</i>, and festive bread.' },
            formal: { title: isSr ? 'Poslovni i formalni ton (Vi)' : 'Business & Formal Register', body: isSr ? 'U mejlovima koristimo <b>Poštovani,</b> na početku i <b>S poštovanjem,</b> na kraju, uz obavezno veliko <b>Vi/Vaš</b>.' : 'Use <b>Poštovani,</b> (Dear Sir/Madam) & <b>S poštovanjem,</b> (Sincerely), always capitalizing <b>Vi/Vaš</b>!' },
            conditional: { title: isSr ? 'Potencijal (bih / bi / bismo)' : 'Conditional Mood ("Would")', body: isSr ? '<i>Ja <b>bih</b> hteo</i> (m) / <i>htela</i> (ž) = "I would like". Najlepši način za učtive želje!' : '<i>Ja <b>bih</b> hteo/htela</i> = "I would like" — polite way to make wishes or requests!' },
            aspects: { title: isSr ? 'Glagolski vid (Nesvršeni vs Svršeni)' : 'Verb Aspects (Ongoing vs Completed)', body: isSr ? '<b>Čitati</b> (trajno: proces čitanja) vs <b>Pročitati</b> (svršeno: završiti knjigu do kraja)!' : 'Imperfective <b>čitati</b> (ongoing process) vs Perfective <b>pročitati</b> (finished to completion)!' },
            nuance: { title: isSr ? 'C2 Nijanse & Idiomi' : 'C2 Idioms & Discourse Markers', body: isSr ? 'Povezuj misli sa <i>s druge strane, uzeti u obzir, zapravo</i> i idiome koristi kao prirodan začin govora.' : 'Connect complex points with <i>s druge strane</i> ("on the other hand") & <i>uzeti u obzir</i>!' },
            speaking: { title: isSr ? 'Savet za izgovor' : 'Pronunciation Tip', body: isSr ? 'Svih 5 samoglasnika (A, E, I, O, U) izgovaraju se jasno i čisto bez skraćivanja.' : 'Keep all 5 vowels (A, E, I, O, U) crisp and clear!' },
            exam: { title: isSr ? 'Pravila ispita & Preskoka' : 'Exam & Test-Out Rules', body: isSr ? 'Dijamantska pomoć (💡) je zaključana tokom ispita. Redovan prolaz: 60%+ • Preskok nedelje: 80%+.' : 'Diamond hints (💡) are locked during exams. Passing: 60%+ • Week Test-Out: 80%+.' },
            vocab: { title: isSr ? 'Aktivno pamćenje reči' : 'Active Vocabulary Tip', body: isSr ? 'Koristi „🙈“ i „🐢 0.75x“ na tabli pre nego što pokreneš vežbu!' : 'Try "🙈" (Hide Meanings) and "🐢 0.75x" on the board before starting practice!' }
        };
        const t = tips[key] || tips.vocab;
        const rows = GRAMMAR_MINI_TABLES[key] || null;
        const tableHtml = rows ? `
            <div class="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                ${rows.map(([label, val]) => `
                    <div class="bg-white/80 dark:bg-slate-800/80 border border-amber-200/80 dark:border-amber-700/50 rounded-lg px-2.5 py-1.5 min-w-0">
                        <p class="text-[9px] font-black text-amber-700 dark:text-amber-400 uppercase tracking-wide truncate">${label}</p>
                        <p class="text-[11px] font-bold text-slate-800 dark:text-slate-100 break-words">${val}</p>
                    </div>`).join('')}
            </div>` : '';

        return `
            <div class="mt-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/70 rounded-xl p-3 text-left">
                <p class="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1">💡 ${t.title}</p>
                <p class="text-xs font-medium text-amber-900 dark:text-amber-100 leading-relaxed">${t.body}</p>
                ${tableHtml}
            </div>`;
    };

    // ─── LECTURE-SYNCED QUESTION BUILDER ────────────────────────────
    const buildAlphabetQuestionsForLetters = (qe, letters, isCyr, count, allowVoice) => {
        if (!qe || !Array.isArray(letters) || !letters.length) return [];
        const fullSet = isCyr ? window.ALPHABET_DATA.cyrillic : window.ALPHABET_DATA.latin;
        const pool = qe.shuffle(letters);
        const questions = [];

        for (let i = 0; i < count; i++) {
            const letter = pool[i % pool.length];
            const modeIdx = i % 4;
            let type = modeIdx === 0 ? 'alphabet_picture'
                : (modeIdx === 1 ? 'alphabet_listen'
                : (modeIdx === 2 ? 'whiteboard'
                : (allowVoice ? 'speaking' : 'alphabet_picture')));

            if (type === 'speaking') {
                questions.push(qe.generateSpeaking({
                    id: 'alpha_' + letter.upper,
                    sr_lat: letter.word,
                    en: letter.en || letter.word
                }));
                continue;
            }

            // Build 3 distractors preferring today's lesson letters first so students distinguish them!
            const optLetters = [letter];
            const candPool = qe.shuffle(letters.length >= 4 ? letters : fullSet);
            for (const c of candPool) {
                if (optLetters.length >= 4) break;
                if (c.upper !== letter.upper && !optLetters.some(o => o.upper === c.upper)) {
                    optLetters.push(c);
                }
            }
            for (const c of qe.shuffle(fullSet)) {
                if (optLetters.length >= 4) break;
                if (c.upper !== letter.upper && !optLetters.some(o => o.upper === c.upper)) {
                    optLetters.push(c);
                }
            }

            const q = {
                type,
                targetLetter: letter,
                options: qe.shuffle(optLetters),
                isCyrillic: isCyr,
                isCursive: false,
                word: { sr: letter.upper + letter.lower, en: `${letter.word} ${letter.emoji}`, category: 'alphabet' }
            };
            if (type === 'whiteboard') {
                q.target = letter.upper;
                q.target_rev = letter.upper;
                q.q = letter.emoji;
                q.q_rev = letter.emoji;
                q.q_sub = 'Napišite slovo';
                q.q_sub_rev = 'Write the letter';
                q.audioWord = letter.word;
                q.audioLang = 'sr-RS';
            }
            questions.push(q);
        }
        return questions;
    };

    const buildQuestionsFromBoardCards = (qe, boardCards, distractorPool, count, allowVoice) => {
        if (!qe || !Array.isArray(boardCards) || !boardCards.length) return [];
        const entries = boardCards.map(c => c.rawEntry).filter(Boolean);
        if (!entries.length) return [];

        const pool = (distractorPool && distractorPool.length >= 4)
            ? distractorPool
            : ((typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : entries);

        const qs = [];
        const shuffled = qe.shuffle(entries);
        for (let i = 0; i < count; i++) {
            const w = shuffled[i % shuffled.length];
            let q = null;
            const slot = i % 5;
            if (slot === 1 && w.example_en && w.example_sr) {
                q = qe.generateWordOrder(w);
            } else if (slot === 2) {
                q = qe.generateListening(w, pool);
            } else if (slot === 3 && w.example_en && w.example_sr) {
                q = qe.generateFillBlank(w);
            } else if (slot === 4 && allowVoice) {
                q = qe.generateSpeaking(w);
            } else if (w.emoji && i % 2 === 1) {
                q = qe.generatePictureChoice(w, pool);
            }
            if (!q) q = qe.generateMultipleChoice(w, pool);
            if (q) {
                q.wordId = q.wordId || w.id;
                qs.push(q);
            }
        }
        return qs;
    };

    const buildLessonQuestions = async (day, count, options = {}) => {
        const qe = (typeof window !== 'undefined' && window.QuestionEngine) ? window.QuestionEngine : null;
        const db = (typeof window !== 'undefined' && window.appDb) ? window.appDb : null;
        const cats = day.categories || ['basics'];
        const allowVoice = options.allowVoice !== false;
        const boardCards = options.boardCards || null;
        const prevCards = options.prevCards || null;
        let questions = [];

        // 0. If this is a daily lesson with today's Whiteboard cards (NOT a broad Friday exam):
        //    Prioritize drilling the EXACT Whiteboard letters/words just studied + 1 yesterday recap item!
        if (boardCards && boardCards.length && !day.isFriday) {
            const pEntries = Array.isArray(prevCards) ? prevCards.map(c => c && c.rawEntry).filter(Boolean) : [];
            const pLetters = Array.isArray(prevCards) ? prevCards.map(c => c && c.rawLetter).filter(Boolean) : [];

            if (day.focusType === 'alphabet' && typeof window !== 'undefined' && window.ALPHABET_DATA) {
                const letters = boardCards.map(c => c.rawLetter).filter(Boolean);
                const fullLetterDrill = count >= letters.length;
                const hasRecap = !day.alphabetSpecial && !fullLetterDrill && pLetters.length > 0;
                const mainTarget = hasRecap ? Math.max(count - 1, 1) : count;
                questions = questions.concat(buildAlphabetQuestionsForLetters(qe, letters, false, mainTarget, allowVoice));
                if (hasRecap && questions.length < count) {
                    questions = questions.concat(buildAlphabetQuestionsForLetters(qe, [pLetters[0]], false, 1, allowVoice));
                }
            } else {
                const entriesPool = getSeedEntriesForCategories(cats, day);
                const hasRecap = pEntries.length > 0;
                const compoundCount = day.hasNumberBuilder ? 2 : 0;
                const mainTarget = Math.max(count - (hasRecap ? 1 : 0) - compoundCount, 1);
                questions = questions.concat(buildQuestionsFromBoardCards(qe, boardCards, entriesPool, mainTarget, allowVoice));
                if (compoundCount > 0 && qe) {
                    questions = questions.concat(buildCompoundNumberQuestions(qe, compoundCount));
                }
                if (hasRecap && questions.length < count && qe) {
                    const seedPool = (typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : pEntries;
                    const recapQ = qe.generateMultipleChoice(pEntries[0], seedPool);
                    if (recapQ) questions.push(recapQ);
                }
            }
        }

        // 1. Alphabet fallback for Friday Exam / Office Hours / Test-Out
        if (questions.length < count && day.alphabetMode && qe && typeof qe.generateAlphabetLesson === 'function') {
            try {
                let alphaQs = await qe.generateAlphabetLesson(day.alphabetMode, count + 2);
                alphaQs = alphaQs.map(q => {
                    if (q.type === 'alphabet_voice' && q.targetLetter) {
                        if (!allowVoice) return null;
                        return qe.generateSpeaking({
                            id: 'alpha_' + q.targetLetter.upper,
                            sr_lat: q.targetLetter.word,
                            en: q.targetLetter.en || q.targetLetter.word
                        });
                    }
                    return q;
                }).filter(Boolean);
                questions = questions.concat(alphaQs);
            } catch (e) {}
        }

        // 2. Category generation via QuestionEngine.generateLesson
        if (questions.length < count && qe && db) {
            const perCat = Math.max(3, Math.ceil((count - questions.length) / Math.max(cats.length, 1)) + 2);
            const qMode = (day.focusType === 'speaking' && allowVoice) ? 'speaking' : 'standard';
            for (const cat of cats) {
                if (cat === 'alphabet') continue;
                try {
                    const catQs = await qe.generateLesson(cat, db, perCat, qMode);
                    if (Array.isArray(catQs) && catQs.length) {
                        questions = questions.concat(catQs);
                    }
                } catch (e) {}
            }
        }

        // 3. Filter voice if disallowed before fallback fills remainder to exact count
        if (!allowVoice) {
            questions = questions.filter(q => q && q.type !== 'speaking' && q.type !== 'spelling_voice' && q.type !== 'alphabet_voice');
        }

        // 4. Direct SEED_DATA fallback using real QuestionEngine generators to hit exact count
        if (questions.length < count && qe) {
            const entries = getSeedEntriesForCategories(cats, day);
            const fallbackPool = entries.length >= 4
                ? entries
                : ((typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : []);

            if (fallbackPool.length >= 4) {
                const shuffled = qe.shuffle(fallbackPool);
                for (let i = 0; i < shuffled.length && questions.length < count; i++) {
                    const w = shuffled[i];
                    let q = null;
                    if (w.example_en && w.example_sr && i % 4 === 1) q = qe.generateWordOrder(w);
                    else if (i % 4 === 2) q = qe.generateListening(w, fallbackPool);
                    else if (i % 4 === 3 && w.emoji) q = qe.generatePictureChoice(w, fallbackPool);
                    if (!q) q = qe.generateMultipleChoice(w, fallbackPool);
                    if (q) {
                        q.wordId = q.wordId || w.id;
                        questions.push(q);
                    }
                }
            }
        }

        if (!allowVoice) {
            questions = questions.filter(q => q && q.type !== 'speaking' && q.type !== 'spelling_voice' && q.type !== 'alphabet_voice');
        }

        return (qe ? qe.shuffle(questions) : questions).slice(0, count);
    };

    const getDomainForQuestionType = (type) => {
        if (!type) return 'vocabulary';
        if (['speaking', 'listening', 'alphabet_voice', 'alphabet_listen', 'spelling_voice'].includes(type)) return 'pronunciation';
        if (['fill_blank', 'word_order', 'drag_punctuation'].includes(type)) return 'grammar';
        return 'vocabulary';
    };

    // ─── HOMEROOM CLASSMATES & RANKING ──────────────────────────────
    const computeHomeroomRoster = () => {
        const cs = getState();
        const isSr = isSerbianUI();
        const completed = countCompletedDays();
        const weeksActive = Math.max(1, Math.ceil((completed + 1) / 5));

        // Deterministic score per classmate scaled to learner's week + slight deterministic variance
        const userPts = (cs.totalClassroomXP || 0) + (cs.classPoints || 0);
        const roster = CLASSMATES.map((m, idx) => ({
            id: m.id,
            name: m.name,
            avatar: m.avatar,
            title: isSr ? m.titleSr : m.titleEn,
            points: Math.round((m.basePerWeek * weeksActive * 0.72) + (idx * 7)),
            isUser: false
        }));
        roster.push({
            id: 'user',
            name: getStudentName(),
            avatar: (getAppState()?.user?.avatar) || '🎓',
            title: isSr ? 'Ti (Učenik)' : 'You (Student)',
            points: userPts,
            isUser: true
        });
        roster.sort((a, b) => b.points - a.points);
        const rank = roster.findIndex(r => r.isUser) + 1;
        return { roster, rank, isTop: rank === 1 && userPts > 0 };
    };

    // ─── RENDER: UČIONICA HOME VIEW ─────────────────────────────────
    const renderClassroomView = () => {
        const container = document.getElementById('classroom-content');
        if (!container) return;

        const cs = getState();
        const isSr = isSerbianUI();
        const completed = countCompletedDays();
        const total = countTotalDays();
        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

        const reportEntries = Object.values(cs.reportCards || {});
        const avgOverall = reportEntries.length > 0
            ? Math.round(reportEntries.reduce((sum, rc) => sum + (rc.overall || 0), 0) / reportEntries.length)
            : null;
        const avgGrade = avgOverall !== null ? getGrade(avgOverall) : null;
        const homeroom = computeHomeroomRoster();

        let html = '';

        // Teacher Homeroom Card + Rank Badge + Live Voice Tutor Launcher
        const greeting = randomPick(isSr ? TEACHER.greetingsSr : TEACHER.greetingsEn).replace('{name}', escHtml(getStudentName()));
        let activeTopicLabel = '';
        outerTopicLoop:
        for (let si = 0; si < SEMESTERS.length; si++) {
            for (let wi = 0; wi < SEMESTERS[si].weeks.length; wi++) {
                for (let di = 0; di < SEMESTERS[si].weeks[wi].days.length; di++) {
                    if (!cs.completedDays[getDayKey(si, wi, di)]) {
                        const dObj = SEMESTERS[si].weeks[wi].days[di];
                        activeTopicLabel = isSr ? dObj.topic : dObj.topicEn;
                        break outerTopicLoop;
                    }
                }
            }
        }
        html += `
        <div class="bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950/50 dark:to-blue-950/40 border-2 border-indigo-200 dark:border-indigo-800/70 rounded-2xl p-4 mb-3 shadow-sm">
            <div class="flex items-center gap-3">
                <div class="w-12 h-12 shrink-0 rounded-2xl bg-indigo-100 dark:bg-indigo-900/60 flex items-center justify-center text-3xl shadow-sm border border-indigo-200 dark:border-indigo-700">
                    ${TEACHER.emoji}
                </div>
                <div class="flex-1 min-w-0">
                    <div class="flex items-center justify-between gap-2">
                        <p class="text-sm font-black text-indigo-900 dark:text-indigo-100 truncate">${TEACHER.name}</p>
                        <div class="flex items-center gap-1.5 shrink-0">
                            ${homeroom.isTop ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-400/30 border border-amber-400 text-amber-800 dark:text-amber-200">🌟 ${isSr ? 'Đak Gen.' : '#1 Honor'}</span>` : `<span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-indigo-200/60 dark:bg-indigo-800/60 text-indigo-800 dark:text-indigo-200">#${homeroom.rank}/5</span>`}
                            ${avgGrade ? `<span class="text-[10px] font-black px-2 py-0.5 rounded-full border ${avgGrade.bgBadge} ${avgGrade.color}">${avgGrade.grade}/${avgGrade.letter}</span>` : ''}
                        </div>
                    </div>
                    <p class="text-xs text-indigo-700 dark:text-indigo-300 font-medium mt-0.5">${greeting}</p>
                </div>
            </div>
            <div class="mt-3 pt-2.5 border-t border-indigo-200/70 dark:border-indigo-700/60">
                <div class="flex justify-between text-[11px] font-black text-indigo-700 dark:text-indigo-300 mb-1">
                    <span>${isSr ? 'Akademija A1 → C2' : 'Academy A1 → C2'}</span>
                    <span>${completed}/${total} ${isSr ? 'časova' : 'periods'} (${pct}%)</span>
                </div>
                <div class="w-full h-2.5 bg-indigo-200/60 dark:bg-indigo-800/60 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full transition-all duration-500" style="width: ${pct}%"></div>
                </div>
            </div>
            <button type="button" id="classroom-voice-tutor-btn" onclick="if(window.VoiceTutor) VoiceTutor.open({ scenario: 'free', classTopic: '${escHtml(activeTopicLabel)}' })"
                class="mt-3 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 text-white font-black text-xs shadow-sm active:scale-[0.99] transition-all flex items-center justify-between gap-2 cursor-pointer">
                <span class="flex items-center gap-2 min-w-0"><span>🎙️</span><span class="truncate">${isSr ? 'Pričaj Uživo sa Profesorkom (Glas + Tabla)' : 'Talk Live 1-on-1 with Teacher (Voice + Board)'}</span></span>
                <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded-full shrink-0">Live</span>
            </button>
        </div>`;

        // Collapsible Homeroom Classmates Leaderboard ("Rang Lista Odeljenja")
        html += `
        <div class="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl mb-4 overflow-hidden shadow-sm">
            <button type="button" onclick="ClassroomEngine.toggleWeek('homeroom-board')" class="w-full px-4 py-2.5 flex items-center justify-between text-left bg-slate-50 dark:bg-slate-800/80 cursor-pointer">
                <div class="flex items-center gap-2 min-w-0">
                    <span>🏆</span>
                    <span class="text-xs font-black text-slate-700 dark:text-slate-200 truncate">${isSr ? 'Rang Lista Odeljenja (4 drugara)' : 'Homeroom Classmates Ranking'}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                    <span class="text-[10px] font-black text-indigo-500">#${homeroom.rank} • ${(cs.totalClassroomXP || 0) + (cs.classPoints || 0)} pts</span>
                    <span id="week-chevron-homeroom-board" class="text-slate-400 text-xs transition-transform">▼</span>
                </div>
            </button>
            <div id="week-body-homeroom-board" class="hidden divide-y divide-slate-100 dark:divide-slate-700/60 px-3 py-1">
                ${homeroom.roster.map((p, idx) => `
                    <div class="py-2 flex items-center justify-between gap-2 ${p.isUser ? 'bg-indigo-50/70 dark:bg-indigo-950/40 -mx-3 px-3 rounded-lg' : ''}">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="w-5 text-center text-xs font-black ${idx === 0 ? 'text-amber-500' : 'text-slate-400'}">${idx === 0 ? '👑' : idx + 1}</span>
                            <span class="text-lg">${escHtml(p.avatar)}</span>
                            <div class="min-w-0">
                                <p class="text-xs font-black ${p.isUser ? 'text-indigo-700 dark:text-indigo-300' : 'text-slate-800 dark:text-white'} truncate">${escHtml(p.name)}</p>
                                <p class="text-[10px] text-slate-400 font-medium truncate">${escHtml(p.title)}</p>
                            </div>
                        </div>
                        <span class="text-xs font-black text-slate-600 dark:text-slate-300 shrink-0">${p.points} pts</span>
                    </div>`).join('')}
            </div>
        </div>`;

        // Semesters & Weeks Accordion
        SEMESTERS.forEach((sem, semIdx) => {
            const semDiploma = cs.diplomas && cs.diplomas[sem.id];
            const semDone = sem.weeks.reduce((sum, w, wi) => sum + w.days.filter((_, di) => !!cs.completedDays[getDayKey(semIdx, wi, di)]).length, 0);
            const semTotal = sem.weeks.reduce((sum, w) => sum + w.days.length, 0);

            html += `
            <div class="mb-5">
                <div class="flex items-center justify-between gap-2 mb-2.5 px-1">
                    <div class="flex items-center gap-2 min-w-0">
                        <span class="text-xl shrink-0">${sem.emoji}</span>
                        <div class="min-w-0">
                            <h3 class="text-xs font-black text-slate-700 dark:text-slate-200 uppercase tracking-wider truncate">${isSr ? sem.name : sem.nameEn}</h3>
                            <p class="text-[10px] font-bold text-slate-400">${sem.cefr} • ${semDone}/${semTotal} ${isSr ? 'časova' : 'periods'}</p>
                        </div>
                    </div>
                    ${semDiploma ? `<button onclick="ClassroomEngine.showDiplomaModal('${sem.id}')" class="shrink-0 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 text-amber-950 font-black text-[10px] uppercase tracking-wider shadow-sm active:scale-95 transition-transform cursor-pointer flex items-center gap-1"><span>🎓</span><span>Diploma</span></button>` : ''}
                </div>`;

            sem.weeks.forEach((week, weekIdx) => {
                const weekKey = getWeekKey(semIdx, weekIdx);
                const reportCard = cs.reportCards[weekKey];
                const needsOffice = !!(cs.officeHoursNeeded[weekKey] && !cs.officeHoursDone[weekKey]);
                const doneInWeek = week.days.filter((_, di) => !!cs.completedDays[getDayKey(semIdx, weekIdx, di)]).length;
                const weekStartUnlocked = isDayUnlocked(semIdx, weekIdx, 0);
                const weekComplete = !!cs.completedDays[getDayKey(semIdx, weekIdx, 4)];
                const canTestOut = !weekComplete && !needsOffice && (doneInWeek < 5);
                const weekIsVipOnly = (semIdx > 0 || weekIdx >= 2) && !(window.VipEngine && window.VipEngine.hasVipAccess());

                html += `
                <div class="bg-white dark:bg-slate-800 border-2 ${needsOffice ? 'border-amber-300 dark:border-amber-700' : 'border-slate-200 dark:border-slate-700'} rounded-2xl mb-3 overflow-hidden shadow-sm">
                    <div class="px-4 py-3 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 cursor-pointer select-none"
                         onclick="ClassroomEngine.toggleWeek('${weekKey}')">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="text-lg shrink-0">${week.emoji}</span>
                            <div class="min-w-0">
                                <p class="text-[13px] font-black text-slate-800 dark:text-white truncate">${isSr ? week.name : week.nameEn}</p>
                                <p class="text-[10px] font-bold text-slate-400">${isSr ? `Nedelja ${semIdx * 4 + weekIdx + 1}` : `Week ${semIdx * 4 + weekIdx + 1}`} • ${doneInWeek}/5</p>
                            </div>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            ${weekIsVipOnly ? `<span class="px-2 py-0.5 rounded-lg bg-amber-400/20 border border-amber-400/50 text-amber-700 dark:text-amber-300 font-black text-[10px] uppercase tracking-wide">👑 VIP</span>` : ''}
                            ${canTestOut && !weekStartUnlocked ? `<button type="button" onclick="event.stopPropagation(); ClassroomEngine.startWeekTestOut(${semIdx}, ${weekIdx})" class="px-2 py-0.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 font-black text-[10px] uppercase tracking-wide cursor-pointer active:scale-95" title="${isSr ? 'Preskoči ovu nedelju ispitom (80%+)' : 'Test out of this week (80%+)'}">⚡ ${isSr ? 'Preskoči' : 'Test Out'}</button>` : ''}
                            ${reportCard ? `<span class="text-[11px] font-black px-2 py-0.5 rounded-lg border ${getGrade(reportCard.overall).bgBadge} ${getGrade(reportCard.overall).color}">${getGrade(reportCard.overall).grade}/${getGrade(reportCard.overall).letter}</span>` : ''}
                            <span id="week-chevron-${weekKey}" class="text-slate-400 text-xs transition-transform duration-200">▼</span>
                        </div>
                    </div>

                    <div id="week-body-${weekKey}" class="hidden divide-y divide-slate-100 dark:divide-slate-700/60">`;

                // Allow testing out of an unlocked incomplete week too if intermediate learner wants to jump
                if (canTestOut && weekStartUnlocked && doneInWeek === 0 && !(semIdx === 0 && weekIdx === 0)) {
                    html += `
                        <div class="px-4 py-2 bg-indigo-50/70 dark:bg-indigo-950/30 flex items-center justify-between gap-2">
                            <span class="text-[11px] font-bold text-indigo-700 dark:text-indigo-300">${isSr ? 'Već znaš ovu nedelju?' : 'Already know this week?'}</span>
                            <button type="button" onclick="ClassroomEngine.startWeekTestOut(${semIdx}, ${weekIdx})" class="px-2.5 py-1 rounded-lg bg-indigo-500 text-white font-black text-[10px] uppercase tracking-wider active:scale-95 cursor-pointer">⚡ ${isSr ? 'Preskoči ispitom (80%+)' : 'Test Out (80%+)'}</button>
                        </div>`;
                }

                week.days.forEach((day, dayIdx) => {
                    const dayKey = getDayKey(semIdx, weekIdx, dayIdx);
                    const unlocked = isDayUnlocked(semIdx, weekIdx, dayIdx);
                    const completedInfo = cs.completedDays[dayKey];
                    const dayScore = completedInfo ? completedInfo.score : null;
                    const dayGrade = dayScore !== null ? getGrade(dayScore) : null;

                    const statusIcon = completedInfo
                        ? `<span class="text-base ${dayGrade.color}">${dayGrade.emoji}</span>`
                        : (unlocked ? '<span class="text-xs font-black px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">START</span>' : '<span class="text-sm">🔒</span>');
                    const rowStyle = unlocked
                        ? 'cursor-pointer hover:bg-blue-50/50 dark:hover:bg-slate-700/40 active:scale-[0.99]'
                        : 'opacity-50 cursor-not-allowed';
                    const clickHandler = unlocked
                        ? (completedInfo ? `onclick="ClassroomEngine.showDaySummary('${dayKey}', ${semIdx}, ${weekIdx}, ${dayIdx})"` : `onclick="ClassroomEngine.startDay(${semIdx}, ${weekIdx}, ${dayIdx})"`)
                        : '';

                    const dayTag = day.isFriday
                        ? (isSr ? 'Nedeljni ispit (60%+ za prolaz)' : 'Cumulative Exam (60%+ pass)')
                        : (day.isFieldTrip
                            ? (isSr ? '🎭 Interaktivni Izlet + Kviz' : '🎭 Interactive Field Trip + Quiz')
                            : (day.isRecess ? (isSr ? '5 faza + 🕹️ Veliki odmor' : '5-part + 🕹️ Recess Blitz') : (isSr ? '5 faza • ~15 min' : '5-part period • ~15 min')));

                    html += `
                        <div class="px-4 py-3 flex items-center gap-3 transition-all ${rowStyle}" ${clickHandler}>
                            <div class="w-9 h-9 shrink-0 rounded-xl ${day.isFriday ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400' : (day.isFieldTrip ? 'bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300')} flex items-center justify-center text-xs font-black">
                                ${isSr ? day.name : day.nameEn}
                            </div>
                            <div class="flex-1 min-w-0">
                                <p class="text-xs font-bold text-slate-800 dark:text-white truncate">${isSr ? day.topic : day.topicEn}</p>
                                ${dayScore !== null
                                    ? `<p class="text-[10px] font-black ${dayGrade.color}">${completedInfo.testedOut ? '⚡ ' : ''}${isSr ? 'Ocena' : 'Grade'} ${dayGrade.grade}/${dayGrade.letter} (${dayScore}%)</p>`
                                    : `<p class="text-[10px] font-medium text-slate-400 truncate">${dayTag}</p>`}
                            </div>
                            <div class="shrink-0">${statusIcon}</div>
                        </div>`;
                });

                // Wednesday Recess 60s Blitz launcher (unlocked once Wednesday of this week is completed!)
                const wedKey = getDayKey(semIdx, weekIdx, 2);
                if (cs.completedDays[wedKey]) {
                    const bestBlitz = cs.recessBestScores && cs.recessBestScores[weekKey];
                    html += `
                        <div class="px-4 py-2.5 bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30 flex items-center gap-3 cursor-pointer hover:brightness-95 active:scale-[0.99] transition-all"
                             onclick="ClassroomEngine.startRecessBlitz(${semIdx}, ${weekIdx})">
                            <div class="w-9 h-9 shrink-0 rounded-xl bg-cyan-200 dark:bg-cyan-800 flex items-center justify-center text-base">🕹️</div>
                            <div class="flex-1 min-w-0">
                                <p class="text-xs font-black text-cyan-800 dark:text-cyan-200 truncate">${isSr ? 'Veliki Odmor: 60s Brza Igra!' : 'Recess: 60s Speed-Blitz!'}</p>
                                <p class="text-[10px] font-bold text-cyan-600 dark:text-cyan-400">${bestBlitz ? `${isSr ? 'Rekord' : 'Best'}: ${bestBlitz} pts • ` : ''}${isSr ? 'Pobedi Marka za +5 💎!' : 'Beat Marko for +5 💎!'}</p>
                            </div>
                            <span class="text-[10px] font-black px-2 py-1 rounded-lg bg-cyan-600 text-white shrink-0">60s ⚡</span>
                        </div>`;
                }

                // Office Hours row
                if (needsOffice) {
                    html += `
                        <div class="px-4 py-3 bg-amber-50 dark:bg-amber-950/40 flex items-center gap-3 cursor-pointer hover:bg-amber-100 dark:hover:bg-amber-900/50 active:scale-[0.99] transition-all"
                             onclick="ClassroomEngine.startOfficeHours(${semIdx}, ${weekIdx})">
                            <div class="w-9 h-9 shrink-0 rounded-xl bg-amber-200 dark:bg-amber-800 flex items-center justify-center text-base">📖</div>
                            <div class="flex-1 min-w-0">
                                <p class="text-xs font-black text-amber-800 dark:text-amber-200">${isSr ? 'Dopunska Nastava (Office Hours)' : 'Office Hours (Remedial Review)'}</p>
                                <p class="text-[10px] font-bold text-amber-600 dark:text-amber-400">${isSr ? 'Prijateljsko ponavljanje (5 min) da otključaš sledeću nedelju' : 'Friendly 5-min review to unlock next week'}</p>
                            </div>
                            <span class="text-xs font-black px-2 py-1 rounded-lg bg-amber-500 text-white">5 MIN</span>
                        </div>`;
                }

                // Pending Homework packs for this week
                week.days.forEach((_, di) => {
                    const dk = getDayKey(semIdx, weekIdx, di);
                    if (cs.completedDays[dk] && Array.isArray(cs.homeworkPacks[dk]) && cs.homeworkPacks[dk].length > 0 && !cs.homeworkDone[dk]) {
                        const dLabel = isSr ? week.days[di].name : week.days[di].nameEn;
                        html += `
                        <div class="px-4 py-2.5 bg-purple-50 dark:bg-purple-950/30 flex items-center gap-3 cursor-pointer hover:bg-purple-100 dark:hover:bg-purple-900/40 active:scale-[0.99] transition-all"
                             onclick="ClassroomEngine.startHomework('${dk}')">
                            <div class="w-8 h-8 shrink-0 rounded-xl bg-purple-200 dark:bg-purple-800 flex items-center justify-center text-sm">📓</div>
                            <div class="flex-1 min-w-0">
                                <p class="text-xs font-black text-purple-700 dark:text-purple-300 truncate">${isSr ? `Domaći (${dLabel})` : `Homework (${dLabel})`}</p>
                                <p class="text-[10px] font-bold text-purple-500">${isSr ? '3 kartice sa današnjeg časa' : '3 cards from today’s board'}</p>
                            </div>
                            <span class="text-xs font-black text-purple-600 dark:text-purple-300 animate-pulse">✏️ +5 XP</span>
                        </div>`;
                    }
                });

                html += `</div></div>`;
            });

            html += `</div>`;
        });

        html += renderReportCardSection();
        container.innerHTML = html;
        autoExpandCurrentWeek();
    };

    const autoExpandCurrentWeek = () => {
        const cs = getState();
        for (let si = 0; si < SEMESTERS.length; si++) {
            for (let wi = 0; wi < SEMESTERS[si].weeks.length; wi++) {
                const wk = getWeekKey(si, wi);
                const needsOffice = !!(cs.officeHoursNeeded[wk] && !cs.officeHoursDone[wk]);
                const hasIncomplete = SEMESTERS[si].weeks[wi].days.some((_, di) => !cs.completedDays[getDayKey(si, wi, di)]);
                if (needsOffice || hasIncomplete) {
                    const body = document.getElementById(`week-body-${wk}`);
                    const chevron = document.getElementById(`week-chevron-${wk}`);
                    if (body) body.classList.remove('hidden');
                    if (chevron) chevron.style.transform = 'rotate(180deg)';
                    return;
                }
            }
        }
    };

    const renderReportCardSection = () => {
        const cs = getState();
        const isSr = isSerbianUI();
        const cards = Object.entries(cs.reportCards || {});
        const diplomas = Object.values(cs.diplomas || {});
        if (cards.length === 0 && diplomas.length === 0) return '';

        let html = `<div class="mt-4 mb-6 space-y-4">`;

        if (diplomas.length > 0) {
            html += `
            <div>
                <h3 class="text-xs font-black text-amber-500 uppercase tracking-wider mb-2.5 flex items-center gap-2 px-1">
                    <span>🎓</span> ${isSr ? 'Zaslužene Diplome (Certificates)' : 'Earned Diplomas (Certificates)'}
                </h3>
                <div class="space-y-2">
                    ${diplomas.map(d => `
                        <div onclick="ClassroomEngine.showDiplomaModal('${escHtml(d.semesterId)}')"
                             class="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-100/80 dark:from-amber-950/50 dark:via-yellow-950/30 dark:to-amber-900/40 border-2 border-amber-300 dark:border-amber-700/80 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-sm cursor-pointer active:scale-[0.99] transition-transform">
                            <div class="flex items-center gap-3 min-w-0">
                                <div class="w-10 h-10 shrink-0 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-2xl">🎓</div>
                                <div class="min-w-0">
                                    <p class="text-xs font-black text-amber-900 dark:text-amber-100 truncate">${escHtml(isSr ? d.name : d.nameEn)}</p>
                                    <p class="text-[10px] font-bold text-amber-700 dark:text-amber-300">${isSr ? 'Ocena' : 'Grade'} ${escHtml(d.grade)}/${escHtml(d.letter)} (${d.avgScore}%) • ${escHtml(d.date)}</p>
                                </div>
                            </div>
                            <span class="shrink-0 text-[10px] font-black px-2.5 py-1 rounded-xl bg-amber-500 text-white uppercase tracking-wider">${isSr ? 'Otvori' : 'View'}</span>
                        </div>`).join('')}
                </div>
            </div>`;
        }

        if (cards.length > 0) {
            html += `
            <div>
                <h3 class="text-xs font-black text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2 px-1">
                    <span>📋</span> ${isSr ? 'Dnevnik & Svedočanstvo (Report Cards)' : 'Dnevnik & Report Cards'}
                </h3>
                <div class="space-y-2">`;

            cards.forEach(([weekKey, card]) => {
                const grade = getGrade(card.overall);
                const m = weekKey.match(/sem(\d+)_w(\d+)/);
                let weekName = weekKey;
                if (m) {
                    const si = parseInt(m[1], 10) - 1;
                    const wi = parseInt(m[2], 10) - 1;
                    if (SEMESTERS[si] && SEMESTERS[si].weeks[wi]) {
                        weekName = `${SEMESTERS[si].weeks[wi].emoji} ${isSr ? SEMESTERS[si].weeks[wi].name : SEMESTERS[si].weeks[wi].nameEn}`;
                    }
                }

                html += `
                    <div class="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-sm">
                        <div class="min-w-0 flex-1">
                            <p class="text-xs font-black text-slate-800 dark:text-white truncate">${weekName}</p>
                            <div class="flex flex-wrap gap-x-3 gap-y-1 mt-1.5 text-[10px] font-bold text-slate-500 dark:text-slate-400">
                                <span>📖 ${isSr ? 'Vokabular' : 'Vocab'}: <strong class="text-slate-700 dark:text-slate-200">${card.vocab}%</strong></span>
                                <span>📝 ${isSr ? 'Gramatika' : 'Grammar'}: <strong class="text-slate-700 dark:text-slate-200">${card.grammar}%</strong></span>
                                <span>🎙️ ${isSr ? 'Izgovor' : 'Pronunciation'}: <strong class="text-slate-700 dark:text-slate-200">${card.pronunciation}%</strong></span>
                            </div>
                        </div>
                        <div class="text-center shrink-0 px-2.5 py-1 rounded-xl border ${grade.bgBadge}">
                            <div class="text-lg font-black leading-none ${grade.color}">${grade.grade} <span class="text-xs">(${grade.letter})</span></div>
                            <div class="text-[9px] font-bold text-slate-500 dark:text-slate-400 mt-0.5">${isSr ? grade.label : grade.labelEn}</div>
                        </div>
                    </div>`;
            });

            html += `</div></div>`;
        }

        html += `</div>`;
        return html;
    };

    const toggleWeek = (weekKey) => {
        const body = document.getElementById(`week-body-${weekKey}`);
        const chevron = document.getElementById(`week-chevron-${weekKey}`);
        if (!body) return;
        const wasHidden = body.classList.contains('hidden');
        body.classList.toggle('hidden');
        if (chevron) chevron.style.transform = wasHidden ? 'rotate(180deg)' : '';
    };

    // ─── 5-PART DAILY PERIOD FLOW ───────────────────────────────────
    const startDay = (semIdx, weekIdx, dayIdx, forceRetake = false) => {
        const cs = getState();
        const dayKey = getDayKey(semIdx, weekIdx, dayIdx);
        if (!isDayUnlocked(semIdx, weekIdx, dayIdx)) {
            if (window.app && window.app.showToast) {
                window.app.showToast(isSerbianUI() ? '🔒 Završi prethodni čas prvo!' : '🔒 Complete the previous class first!', 'error');
            }
            return;
        }
        if (cs.completedDays[dayKey] && !forceRetake) {
            showDaySummary(dayKey, semIdx, weekIdx, dayIdx);
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canOpenClassroomPeriod === 'function' && !window.VipEngine.canOpenClassroomPeriod(semIdx, weekIdx)) {
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
            return;
        }

        const sem = SEMESTERS[semIdx];
        const week = sem.weeks[weekIdx];
        const day = week.days[dayIdx];
        const boardCards = getWhiteboardCardsForDay(day, 6);
        const prevMeta = getPreviousDayMeta(semIdx, weekIdx, dayIdx);
        const prevCards = prevMeta && prevMeta.day ? getWhiteboardCardsForDay(prevMeta.day, 3) : [];

        _modalMode = 'period';
        _session = {
            kind: 'day',
            semIdx,
            weekIdx,
            dayIdx,
            dayKey,
            day,
            week,
            sem,
            phase: 0, // 0=RollCall, 1=Whiteboard, 2=Practice/FieldTrip, 3=PopQuiz/Exam, 4=HomeworkDismissal
            boardCards,
            prevCards,
            fieldTripIdx: 0,
            fieldTripFeedback: null,
            practiceStats: { correct: 0, total: 0 },
            quizStats: { correct: 0, total: 0 },
            domains: {
                vocabulary: { c: 0, t: 0 },
                grammar: { c: 0, t: 0 },
                pronunciation: { c: 0, t: 0 }
            }
        };

        openClassroomModal();
        renderPhase();
    };

    const openClassroomModal = () => {
        const overlay = document.getElementById('classroom-lesson-overlay');
        if (!overlay) return;
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
    };

    const clearBlitzTimer = () => {
        if (_blitzTimer) {
            clearInterval(_blitzTimer);
            _blitzTimer = null;
        }
        _blitzState = null;
    };

    const closeClassroomOverlay = () => {
        clearBlitzTimer();
        const overlay = document.getElementById('classroom-lesson-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
        }
        if (_modalMode === 'summary' || _modalMode === 'recess') {
            _modalMode = null;
        }
    };

    // ─── INTERACTIVE BLACKBOARD CONTROLS ────────────────────────────
    const getAudioSpeed = () => (getState().audioSpeed === 0.75 ? 0.75 : 1.0);

    const toggleAudioSpeed = () => {
        const cs = getState();
        cs.audioSpeed = (cs.audioSpeed === 0.75) ? 1.0 : 0.75;
        save();
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        if (_session && _session.phase <= 1) renderPhase();
        if (window.app && window.app.showToast) {
            window.app.showToast(
                cs.audioSpeed === 0.75
                    ? (isSerbianUI() ? '🐢 Sporiji izgovor (0.75x)' : '🐢 Slow pronunciation (0.75x)')
                    : (isSerbianUI() ? '🐇 Normalna brzina (1.0x)' : '🐇 Normal speed (1.0x)'),
                'info'
            );
        }
        return cs.audioSpeed;
    };

    const toggleBoardBlind = () => {
        const cs = getState();
        cs.boardBlind = !cs.boardBlind;
        save();
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        if (_session && _session.phase === 1) renderPhase();
        return cs.boardBlind;
    };

    const toggleBoardScript = () => {
        const cs = getState();
        cs.boardScript = 'latin';
        save();
        return cs.boardScript;
    };

    const getPracticeQuestionCount = (day) => {
        if (!day) return 5;
        if (day.focusType === 'alphabet') return Math.min(day.maxBoardCards || 8, 8);
        if (day.maxBoardCards && day.maxBoardCards >= 10) return 7;
        return 5;
    };

    const getQuizQuestionCount = (day) => {
        if (!day) return 5;
        if (day.isFriday) return 10;
        if (day.focusType === 'alphabet') return day.maxBoardCards || 8;
        if (day.maxBoardCards && day.maxBoardCards >= 10) return 7;
        return 5;
    };

    const getNumberBreakdown = (n) => {
        if (n === 0) return '0 = nula';
        if (n === 1000) return '1,000 = hiljada';
        const h = Math.floor(n / 100) * 100;
        const rem = n % 100;
        if (rem >= 10 && rem < 20) {
            return [h > 0 ? `${h} (${numberToSerbian(h)})` : '', `${rem} (${numberToSerbian(rem)})`].filter(Boolean).join(' + ');
        }
        const t = Math.floor(rem / 10) * 10;
        const o = rem % 10;
        return [h, t, o].filter(x => x > 0).map(x => `${x} (${numberToSerbian(x)})`).join(' + ');
    };

    const buildCompoundNumberQuestions = (qe, count = 2) => {
        const samples = [24, 58, 125, 240, 365, 482, 519, 673, 742, 815, 999];
        const pickedNums = qe && qe.shuffle ? qe.shuffle(samples).slice(0, count) : samples.slice(0, count);
        return pickedNums.map(n => {
            const correctSr = numberToSerbian(n);
            const distractorNums = [n + 10, n - 10, n + 100, n - 100, n + 2, n + 20]
                .filter(d => d >= 0 && d <= 1000 && d !== n);
            const uniqD = [];
            const seenTxt = new Set([correctSr]);
            for (const d of (qe && qe.shuffle ? qe.shuffle(distractorNums) : distractorNums)) {
                const txt = numberToSerbian(d);
                if (!seenTxt.has(txt)) {
                    seenTxt.add(txt);
                    uniqD.push({ num: d, sr: txt });
                }
                if (uniqD.length >= 2) break;
            }
            const optsSr = qe && qe.shuffle ? qe.shuffle([correctSr, ...uniqD.map(x => x.sr)]) : [correctSr, ...uniqD.map(x => x.sr)];
            const optsEn = qe && qe.shuffle ? qe.shuffle([String(n), ...uniqD.map(x => String(x.num))]) : [String(n), ...uniqD.map(x => String(x.num))];
            return {
                type: 'multiple_choice',
                wordId: 'num_cmp_' + n,
                q: `Build the number: "${n}"`,
                q_rev: `Koji broj je "${correctSr}"?`,
                options: optsSr,
                options_rev: optsEn,
                correct: correctSr,
                correct_rev: String(n),
                accepted: [correctSr],
                accepted_rev: [String(n)],
                explanation: `<div>✅ <b>${n}</b> = ${escHtml(correctSr)} (${escHtml(getNumberBreakdown(n))})</div>`,
                explanation_rev: `<div>✅ <b>${escHtml(correctSr)}</b> = ${n} (${escHtml(getNumberBreakdown(n))})</div>`
            };
        });
    };

    const setBuilderNumber = (num) => {
        _builderVal = Math.max(0, Math.min(1000, Math.floor(Number(num) || 0)));
        if (_session && _session.phase === 1 && _session.day && _session.day.hasNumberBuilder) {
            const valEl = document.getElementById('classroom-num-builder-val');
            const wordEl = document.getElementById('classroom-num-builder-word');
            const partEl = document.getElementById('classroom-num-builder-parts');
            const inpEl = document.getElementById('classroom-num-builder-input');
            if (valEl && wordEl && partEl) {
                valEl.textContent = String(_builderVal);
                wordEl.textContent = numberToSerbian(_builderVal);
                partEl.textContent = getNumberBreakdown(_builderVal);
                if (inpEl && inpEl.value !== String(_builderVal)) inpEl.value = String(_builderVal);
            } else {
                renderPhase();
            }
        }
        return _builderVal;
    };

    const stepBuilderNumber = (delta) => setBuilderNumber((_builderVal || 0) + delta);

    const speakBuilderNumber = () => {
        const phrase = numberToSerbian(_builderVal || 0);
        if (window.app && typeof window.app.speakPhrase === 'function') {
            window.app.speakPhrase(phrase, 'sr-RS', getAudioSpeed());
        }
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        return phrase;
    };

    const renderNumberBuilderHtml = (isSr) => {
        const val = _builderVal;
        const words = numberToSerbian(val);
        const parts = getNumberBreakdown(val);
        const presets = [24, 58, 150, 365, 742, 999];
        return `
            <div class="mt-3 bg-indigo-50 dark:bg-indigo-950/40 border-2 border-indigo-300 dark:border-indigo-700/70 rounded-xl p-3 text-left">
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="text-[10px] font-black text-indigo-600 dark:text-indigo-300 uppercase tracking-wider">🧮 ${isSr ? 'Interaktivni Sklapač Brojeva (0–1.000)' : 'Interactive Number Builder (0–1,000)'}</span>
                    <button type="button" onclick="ClassroomEngine.speakBuilderNumber()" aria-label="Speak Number" class="w-8 h-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center text-sm active:scale-90 cursor-pointer shadow-sm">🔊</button>
                </div>
                <div class="bg-white dark:bg-slate-800 rounded-xl p-2.5 border border-indigo-200 dark:border-indigo-700 flex items-center justify-between gap-2 mb-2">
                    <span id="classroom-num-builder-val" class="text-2xl font-black text-indigo-600 dark:text-indigo-300 shrink-0 px-1">${val}</span>
                    <div class="flex-1 min-w-0 text-right">
                        <p id="classroom-num-builder-word" class="text-sm font-black text-slate-800 dark:text-white break-words">${escHtml(words)}</p>
                        <p id="classroom-num-builder-parts" class="text-[10px] font-bold text-slate-400 break-words">${escHtml(parts)}</p>
                    </div>
                </div>
                <div class="flex flex-wrap gap-1 mb-2">
                    ${[-100, -10, -1, 1, 10, 100].map(d => `
                        <button type="button" onclick="ClassroomEngine.stepBuilderNumber(${d})" class="flex-1 min-w-[44px] py-1 rounded-lg bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-700 text-[11px] font-black text-indigo-700 dark:text-indigo-200 active:scale-95 cursor-pointer">${d > 0 ? `+${d}` : d}</button>`).join('')}
                </div>
                <div class="flex flex-wrap gap-1 mb-2">
                    ${presets.map(p => `
                        <button type="button" onclick="ClassroomEngine.setBuilderNumber(${p})" class="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-[10px] font-black text-indigo-700 dark:text-indigo-200 active:scale-95 cursor-pointer">${p}</button>`).join('')}
                </div>
                <div class="flex items-center gap-1.5">
                    <label for="classroom-num-builder-input" class="text-[10px] font-black text-indigo-700 dark:text-indigo-300 shrink-0">${isSr ? 'Upiši (0–1000):' : 'Type (0–1000):'}</label>
                    <input id="classroom-num-builder-input" type="number" min="0" max="1000" value="${val}"
                           aria-label="${isSr ? 'Upiši broj od 0 do 1000' : 'Type a number from 0 to 1000'}"
                           oninput="if(this.value!=='') ClassroomEngine.setBuilderNumber(this.value)"
                           class="flex-1 min-w-0 bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-700 rounded-lg px-2.5 py-1 text-xs font-black text-slate-800 dark:text-white outline-none focus:border-indigo-500">
                </div>
            </div>`;
    };

    const peekBoardCard = (idx) => {
        const el = document.getElementById(`wb-meaning-${idx}`);
        if (el) el.classList.toggle('blur-sm');
    };

    const speakFromEl = (btn) => {
        if (!btn) return;
        const phrase = btn.getAttribute('data-speak') || '';
        const lang = btn.getAttribute('data-lang') || 'sr-RS';
        if (!phrase || !window.app || typeof window.app.speakPhrase !== 'function') return;
        window.app.speakPhrase(phrase, lang, getAudioSpeed());
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
    };

    // ─── RENDER CURRENT DAILY PERIOD PHASE ──────────────────────────
    const renderPhase = () => {
        const content = document.getElementById('classroom-lesson-content');
        if (!content || !_session) return;

        const cs = getState();
        const isSr = isSerbianUI();
        const day = _session.day;
        const phase = _session.phase;

        const phases = [
            { name: isSr ? '1. Prozivka' : '1. Roll Call', emoji: '📋', duration: '2 min', activeBg: 'bg-indigo-500 text-white animate-pulse', activeText: 'text-indigo-600 dark:text-indigo-400' },
            { name: isSr ? '2. Tabla' : '2. Whiteboard', emoji: '📖', duration: '4 min', activeBg: 'bg-blue-500 text-white animate-pulse', activeText: 'text-blue-600 dark:text-blue-400' },
            { name: day.isFieldTrip ? (isSr ? '3. Izlet' : '3. Field Trip') : (isSr ? '3. Vežba' : '3. Practice'), emoji: day.isFieldTrip ? '🎭' : '✏️', duration: '5 min', activeBg: 'bg-emerald-500 text-white animate-pulse', activeText: 'text-emerald-600 dark:text-emerald-400' },
            { name: day.isFriday ? (isSr ? '4. Ispit' : '4. Exam') : (isSr ? '4. Kviz' : '4. Pop Quiz'), emoji: '🧪', duration: '5 min', activeBg: 'bg-amber-500 text-white animate-pulse', activeText: 'text-amber-600 dark:text-amber-400' },
            { name: isSr ? '5. Domaći' : '5. Homework', emoji: '📓', duration: '2 min', activeBg: 'bg-purple-500 text-white animate-pulse', activeText: 'text-purple-600 dark:text-purple-400' }
        ];

        const dotsHtml = phases.map((p, i) => {
            const done = i < phase;
            const active = i === phase;
            const dotCls = done ? 'bg-emerald-500 text-white' : (active ? p.activeBg : 'bg-slate-200 dark:bg-slate-700 text-slate-400');
            const lblCls = active ? p.activeText : 'text-slate-400';
            return `<div class="flex flex-col items-center gap-1 min-w-0">
                <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${dotCls}">${done ? '✓' : p.emoji}</div>
                <span class="text-[8px] font-bold truncate ${lblCls}">${p.name.split('. ')[1]}</span>
            </div>`;
        }).join('<div class="flex-1 h-0.5 bg-slate-200 dark:bg-slate-700 self-start mt-4 mx-0.5"></div>');

        let phaseHtml = '';

        if (phase === 0) {
            const greeting = randomPick(isSr ? TEACHER.greetingsSr : TEACHER.greetingsEn).replace('{name}', escHtml(getStudentName()));
            const topicText = isSr ? day.topic : day.topicEn;
            const prevMeta = getPreviousDayMeta(_session.semIdx, _session.weekIdx, _session.dayIdx);
            const sample = (_session.prevCards && _session.prevCards[0]) || null;

            const recallCardHtml = (prevMeta && prevMeta.day) ? `
                <div class="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-left">
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">🔁 ${isSr ? 'Podsetnik sa jučerašnjeg časa' : "Yesterday's Recap"}</p>
                    <p class="text-xs font-bold text-slate-700 dark:text-slate-200">${escHtml(isSr ? prevMeta.day.topic : prevMeta.day.topicEn)}</p>
                    ${sample ? `
                    <div class="mt-2 flex items-center justify-between gap-2 bg-white dark:bg-slate-800 rounded-lg px-2.5 py-1.5 border border-slate-100 dark:border-slate-700">
                        <div class="text-xs truncate"><span class="font-black text-slate-800 dark:text-white">${escHtml(sample.sr)}</span> <span class="text-slate-400">→</span> <span class="text-blue-500 font-bold">${escHtml(sample.en)}</span></div>
                        <div class="flex items-center gap-1 shrink-0">
                            <button type="button" id="classroom-recap-speed-btn" onclick="ClassroomEngine.toggleAudioSpeed()" class="px-1.5 py-1 rounded-md bg-slate-100 dark:bg-slate-700 text-[10px] font-black text-slate-600 dark:text-slate-300 cursor-pointer">${getAudioSpeed() === 0.75 ? '🐢 0.75x' : '🐇 1.0x'}</button>
                            <button type="button" data-speak="${escHtml(sample.speakText)}" onclick="ClassroomEngine.speakFromEl(this)" class="w-7 h-7 shrink-0 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-xs active:scale-90 cursor-pointer">🔊</button>
                        </div>
                    </div>` : ''}
                </div>` : '';

            phaseHtml = `
                <div class="text-center space-y-4 py-3">
                    <div class="text-6xl">${TEACHER.emoji}</div>
                    <p class="text-base font-black text-slate-800 dark:text-white leading-snug">${greeting}</p>
                    ${recallCardHtml}
                    <div class="bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl p-4">
                        <p class="text-[10px] font-black text-blue-500 uppercase tracking-wider mb-1">${isSr ? 'Današnja tema časa' : "Today's Period Topic"}</p>
                        <p class="text-sm font-black text-blue-900 dark:text-blue-100">${escHtml(topicText)}</p>
                    </div>
                    <button onclick="ClassroomEngine.nextPhase()" class="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform uppercase tracking-wider text-sm cursor-pointer">
                        ${isSr ? '✋ Prisutan/na sam! Otvori Tablu →' : "✋ I'm Here! Open Whiteboard →"}
                    </button>
                </div>`;
        } else if (phase === 1) {
            const cards = _session.boardCards || [];
            const isSlow = getAudioSpeed() === 0.75;
            const isBlind = !!cs.boardBlind;
            const useCompactGrid = cards.length >= 9;

            const cardsHtml = cards.map((w, idx) => `
                <div onclick="${isBlind ? `ClassroomEngine.peekBoardCard(${idx})` : ''}" class="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-xl ${useCompactGrid ? 'p-2.5 gap-2' : 'p-3 gap-3'} flex items-center shadow-sm text-left min-w-0 ${isBlind ? 'cursor-pointer' : ''}">
                    <div class="${useCompactGrid ? 'w-8 h-8 text-base rounded-lg' : 'w-10 h-10 text-xl rounded-xl'} shrink-0 bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center">${escHtml(w.emoji || '📝')}</div>
                    <div class="flex-1 min-w-0">
                        <p class="${useCompactGrid ? 'text-xs' : 'text-sm'} font-black text-slate-800 dark:text-white break-words">${escHtml(w.sr)}</p>
                        <p id="wb-meaning-${idx}" class="${useCompactGrid ? 'text-[11px]' : 'text-xs'} text-blue-600 dark:text-blue-400 font-bold break-words transition-all ${isBlind ? 'blur-sm select-none' : ''}">${escHtml(w.en)}</p>
                        ${w.phonetic ? `<p class="text-[10px] text-slate-400 italic truncate">[${escHtml(w.phonetic)}]</p>` : ''}
                        ${w.badge ? `<p class="text-[10px] font-bold text-indigo-500">${escHtml(w.badge)}</p>` : ''}
                    </div>
                    <button type="button" data-speak="${escHtml(w.speakText)}" onclick="event.stopPropagation(); ClassroomEngine.speakFromEl(this)" aria-label="Listen" class="${useCompactGrid ? 'w-8 h-8 text-sm rounded-lg' : 'w-9 h-9 text-base rounded-xl'} shrink-0 bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center active:scale-90 transition-transform cursor-pointer">🔊</button>
                </div>`).join('');

            phaseHtml = `
                <div class="bg-gradient-to-b from-slate-700 to-slate-800 dark:from-slate-900 dark:to-slate-950 rounded-2xl p-3.5 mb-4 border border-slate-600 dark:border-slate-700 shadow-inner">
                    <div class="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
                        <p class="text-[10px] font-black text-slate-300 uppercase tracking-widest">📋 ${isSr ? `Tabla (${cards.length})` : `Board (${cards.length})`}</p>
                        <div class="flex items-center gap-1">
                            <button type="button" id="classroom-wb-blind-btn" onclick="ClassroomEngine.toggleBoardBlind()" class="px-2 py-1 rounded-full ${isBlind ? 'bg-purple-500/30 border-purple-400 text-purple-100' : 'bg-slate-600/60 border-slate-500/60 text-slate-200'} border font-black text-[10px] active:scale-95 cursor-pointer">${isBlind ? '👁️' : '🙈'}</button>
                            <button type="button" id="classroom-wb-speed-btn" onclick="ClassroomEngine.toggleAudioSpeed()" class="classroom-speed-btn px-2 py-1 rounded-full ${isSlow ? 'bg-amber-500/20 border-amber-400/60 text-amber-200' : 'bg-slate-600/60 border-slate-500/60 text-slate-200'} border font-black text-[10px] active:scale-95 cursor-pointer">${isSlow ? '🐢 0.75x' : '🐇 1.0x'}</button>
                        </div>
                    </div>
                    ${isBlind ? `<p class="text-[10px] text-purple-200 font-bold text-center mb-2">${isSr ? '🙈 Dodirni karticu da otkriješ prevod!' : '🙈 Tap any card to peek at its meaning!'}</p>` : ''}
                    <div class="${useCompactGrid ? 'grid grid-cols-1 sm:grid-cols-2 gap-2' : 'space-y-2'}">${cardsHtml}</div>
                    ${getGrammarCalloutHtml(day, isSr)}
                    ${day.hasNumberBuilder ? renderNumberBuilderHtml(isSr) : ''}
                </div>
                <button onclick="ClassroomEngine.startPracticeOrFieldTrip()" class="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform uppercase tracking-wider text-sm cursor-pointer">
                    ${day.isFieldTrip
                        ? (isSr ? '🎭 Kreni na Izlet (Interaktivna Scena) →' : '🎭 Go on Field Trip Dialogue →')
                        : (isSr ? '✏️ Razumem! Vežbaj ove reči →' : '✏️ Got it! Practice These Cards →')}
                </button>`;
        } else if (phase === 2) {
            // Thursday Interactive Field Trip Dialogue
            if (day.isFieldTrip && FIELD_TRIP_SCENES[day.sceneKey]) {
                phaseHtml = renderFieldTripPhase(day.sceneKey, isSr);
            } else {
                phaseHtml = `
                    <div class="text-center space-y-4 py-4">
                        <div class="text-5xl">✏️</div>
                        <p class="text-base font-black text-slate-800 dark:text-white">${isSr ? 'Vođena Vežba' : 'Guided Practice'}</p>
                        <button onclick="ClassroomEngine.startPracticePhase()" class="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform uppercase tracking-wider text-sm cursor-pointer">
                            ${isSr ? 'Započni Vežbu →' : 'Start Practice →'}
                        </button>
                    </div>`;
            }
        } else if (phase === 3) {
            const ps = _session.practiceStats;
            const pTotal = ps.total || 1;
            const pPct = Math.round((ps.correct / pTotal) * 100);
            const qCount = getQuizQuestionCount(day);
            phaseHtml = `
                <div class="text-center space-y-4 py-3">
                    <div class="text-5xl">${day.isFriday ? '📝' : '🧪'}</div>
                    <div>
                        <p class="text-xs font-black text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">✅ ${isSr ? `${day.isFieldTrip ? 'Izlet' : 'Vežba'} završen (${ps.correct}/${pTotal} • ${pPct}%)` : `${day.isFieldTrip ? 'Field Trip' : 'Practice'} Done (${ps.correct}/${pTotal} • ${pPct}%)`}</p>
                        <h3 class="text-lg font-black text-slate-800 dark:text-white mt-1">${day.isFriday ? (isSr ? 'Vreme je za Nedeljni Ispit!' : 'Time for the Weekly Exam!') : (isSr ? 'Vreme je za Kratki Kviz!' : 'Time for the Pop Quiz!')}</h3>
                    </div>
                    <div class="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3.5 text-left space-y-1">
                        <p class="text-xs font-black text-amber-700 dark:text-amber-300">🚫 ${isSr ? 'Samostalna provera bez pomoći' : 'Independent Check — No Hints'}</p>
                        <p class="text-xs text-amber-800 dark:text-amber-200">${isSr ? `Čeka te ${qCount} pitanja sa današnjeg časa.` : `${qCount} graded questions from today’s class.`}${day.isFriday ? (isSr ? ' Minimum za prolaz: 60%.' : ' Passing grade: 60%.') : ''}</p>
                    </div>
                    <button onclick="ClassroomEngine.startQuizPhase()" class="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform uppercase tracking-wider text-sm cursor-pointer">
                        ${day.isFriday ? (isSr ? `📝 Pokreni Ispit (${qCount} pitanja) →` : `📝 Start Exam (${qCount} Qs) →`) : (isSr ? `🧪 Pokreni Kviz (${qCount} pitanja) →` : `🧪 Start Pop Quiz (${qCount} Qs) →`)}
                    </button>
                </div>`;
        } else if (phase === 4) {
            phaseHtml = renderHomeworkDismissal(isSr);
        }

        content.innerHTML = `
            <div class="flex items-center gap-0 px-1 mb-5">${dotsHtml}</div>
            <div class="flex items-center gap-2 mb-3 px-1">
                <span class="text-xl">${phases[phase].emoji}</span>
                <div>
                    <p class="text-sm font-black text-slate-800 dark:text-white">${phases[phase].name}</p>
                    <p class="text-[10px] font-bold text-slate-400">${phases[phase].duration}</p>
                </div>
            </div>
            ${phaseHtml}`;
    };

    // ─── FIELD TRIP INTERACTIVE SCENE ENGINE ─────────────────────────
    const startPracticeOrFieldTrip = () => {
        if (!_session) return;
        if (_session.day.isFieldTrip && FIELD_TRIP_SCENES[_session.day.sceneKey]) {
            _session.phase = 2;
            _session.fieldTripIdx = 0;
            _session.fieldTripFeedback = null;
            renderPhase();
        } else {
            return startPracticePhase();
        }
    };

    const renderFieldTripPhase = (sceneKey, isSr) => {
        const scene = FIELD_TRIP_SCENES[sceneKey];
        const idx = _session.fieldTripIdx || 0;
        const turn = scene.turns[idx];
        const fb = _session.fieldTripFeedback;

        if (!turn) {
            _session.phase = 3;
            return '';
        }

        const displayNpc = localizeSr(turn.npcSr);
        const vtScenarioMap = { w1: 'friends', w2: 'kiosk', w3: 'kiosk', w4: 'cafe', w7: 'taxi', w9: 'cafe', w10: 'friends', w12: 'cafe' };
        const vtScenario = vtScenarioMap[sceneKey] || 'free';
        const vtTopic = isSr ? scene.titleSr : scene.titleEn;
        return `
            <div class="space-y-3.5">
                <div class="flex items-center justify-between bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-xl px-3 py-2">
                    <span class="text-xs font-black text-purple-700 dark:text-purple-300">${scene.emoji} ${escHtml(vtTopic)}</span>
                    <span class="text-[10px] font-black text-purple-500">${idx + 1}/${scene.turns.length}</span>
                </div>
                <button type="button" id="field-trip-voice-tutor-btn"
                        onclick="ClassroomEngine.closeClassroomOverlay(); if(window.VoiceTutor) VoiceTutor.open({ scenario: '${vtScenario}', classTopic: '${escHtml(vtTopic)}' });"
                        class="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 text-white font-black text-[11px] flex items-center justify-center gap-1.5 shadow-sm active:scale-[0.99] transition-transform cursor-pointer">
                    <span>🎙️</span><span>${isSr ? 'Vežbaj ovu scenu uživo (Glas + Tabla)' : 'Practice This Scene Live (Voice + Board)'}</span>
                </button>

                <!-- NPC Dialogue Bubble -->
                <div class="flex items-start gap-2.5">
                    <div class="w-10 h-10 shrink-0 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-xl border border-indigo-200 dark:border-indigo-700">${scene.partnerEmoji}</div>
                    <div class="flex-1 bg-slate-100 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-md p-3">
                        <div class="flex items-start justify-between gap-2">
                            <p class="text-sm font-black text-slate-800 dark:text-white">${escHtml(displayNpc)}</p>
                            <button type="button" data-speak="${escHtml(turn.npcSr)}" onclick="ClassroomEngine.speakFromEl(this)" class="w-7 h-7 shrink-0 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-xs active:scale-90 cursor-pointer">🔊</button>
                        </div>
                        <p class="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">${escHtml(turn.npcEn)}</p>
                    </div>
                </div>

                ${fb ? `
                    <div class="p-3 rounded-xl border-2 ${fb.ok ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-400 text-emerald-800 dark:text-emerald-200' : 'bg-amber-50 dark:bg-amber-950/40 border-amber-400 text-amber-800 dark:text-amber-200'} space-y-1.5">
                        <p class="text-xs font-black">${TEACHER.emoji} Profesorka Ana: ${escHtml(fb.coach)}</p>
                        <button type="button" onclick="ClassroomEngine.nextFieldTripTurn()" class="w-full mt-2 py-2.5 rounded-xl bg-indigo-500 text-white font-black text-xs uppercase tracking-wider active:scale-95 cursor-pointer">
                            ${idx + 1 < scene.turns.length ? (isSr ? 'Sledeća replika →' : 'Next Line →') : (isSr ? 'Završi Izlet & Na Kviz →' : 'Finish Trip & Start Quiz →')}
                        </button>
                    </div>
                ` : `
                    <p class="text-[10px] font-black text-slate-400 uppercase tracking-wider text-center">${isSr ? 'Izaberi svoj odgovor:' : 'Choose your response:'}</p>
                    <div class="space-y-2">
                        ${turn.options.map((opt, oi) => `
                            <button type="button" onclick="ClassroomEngine.pickFieldTripOption(${oi})" class="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-left transition-all active:scale-[0.99] cursor-pointer">
                                <p class="text-xs font-black text-slate-800 dark:text-white">💬 ${escHtml(localizeSr(opt.text))}</p>
                                <p class="text-[10px] text-slate-400 font-medium mt-0.5">${escHtml(opt.en)}</p>
                            </button>`).join('')}
                    </div>
                `}
            </div>`;
    };

    const pickFieldTripOption = (optIdx) => {
        if (!_session || !_session.day || !_session.day.sceneKey) return;
        const scene = FIELD_TRIP_SCENES[_session.day.sceneKey];
        const turn = scene && scene.turns[_session.fieldTripIdx];
        if (!turn || !turn.options[optIdx] || _session.fieldTripFeedback) return;

        const chosen = turn.options[optIdx];
        const ok = chosen.score >= 0.75;
        const isSr = isSerbianUI();

        _session.practiceStats.total++;
        if (ok) _session.practiceStats.correct++;
        if (_session.domains) {
            _session.domains.pronunciation.t++;
            if (ok) _session.domains.pronunciation.c++;
        }

        if (window.app && typeof window.app.speakPhrase === 'function') {
            window.app.speakPhrase(chosen.text, 'sr-RS', getAudioSpeed());
        }
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate(ok ? 'correct' : 'wrong');

        _session.fieldTripFeedback = {
            ok,
            coach: isSr ? chosen.coachSr : chosen.coachEn
        };
        renderPhase();
    };

    const nextFieldTripTurn = () => {
        if (!_session || !_session.day || !_session.day.sceneKey) return;
        const scene = FIELD_TRIP_SCENES[_session.day.sceneKey];
        _session.fieldTripFeedback = null;
        _session.fieldTripIdx++;
        if (!scene || _session.fieldTripIdx >= scene.turns.length) {
            _session.phase = 3; // Pop Quiz bridge
        }
        renderPhase();
    };

    // ─── PRACTICE, QUIZ, & TEST-OUT LAUNCHERS ───────────────────────
    const startPracticePhase = async () => {
        if (!_session) return;
        const day = _session.day;
        const isSr = isSerbianUI();

        try {
            const pCount = getPracticeQuestionCount(day);
            const questions = await buildLessonQuestions(day, pCount, {
                allowVoice: true,
                boardCards: _session.boardCards,
                prevCards: _session.prevCards
            });
            if (!questions || questions.length === 0) {
                _session.phase = 3;
                renderPhase();
                return;
            }
            _session.phase = 2;
            closeClassroomOverlay();

            if (window.app && typeof window.app.startClassroomLesson === 'function') {
                window.app.startClassroomLesson(questions, {
                    mode: 'classroom_practice',
                    badge: isSr ? `🏫 Učionica • ✏️ Vežba` : `🏫 Classroom • ✏️ Guided Practice`,
                    isReplay: !!(_session.dayKey && getState().completedDays && getState().completedDays[_session.dayKey])
                });
            }
        } catch (e) {
            console.error('[Classroom] Practice phase error:', e);
            _session.phase = 3;
            openClassroomModal();
            renderPhase();
        }
    };

    const startQuizPhase = async () => {
        if (!_session) return;
        const day = _session.day;
        const isSr = isSerbianUI();
        const qCount = getQuizQuestionCount(day);
        const mode = day.isFriday ? 'classroom_exam' : 'classroom_quiz';

        try {
            const questions = await buildLessonQuestions(day, qCount, {
                allowVoice: false,
                boardCards: day.isFriday ? null : _session.boardCards,
                prevCards: day.isFriday ? null : _session.prevCards
            });
            if (!questions || questions.length === 0) {
                _session.phase = 4;
                renderPhase();
                return;
            }
            _session.phase = 3;
            closeClassroomOverlay();

            if (window.app && typeof window.app.startClassroomLesson === 'function') {
                window.app.startClassroomLesson(questions, {
                    mode,
                    badge: day.isFriday
                        ? (isSr ? `🏫 Učionica • 📝 Nedeljni Ispit` : `🏫 Classroom • 📝 Weekly Exam`)
                        : (isSr ? `🏫 Učionica • 🧪 Kviz (Bez pomoći)` : `🏫 Classroom • 🧪 Pop Quiz`)
                });
            }
        } catch (e) {
            console.error('[Classroom] Quiz phase error:', e);
            _session.phase = 4;
            openClassroomModal();
            renderPhase();
        }
    };

    const startWeekTestOut = async (semIdx, weekIdx) => {
        if (window.VipEngine && typeof window.VipEngine.canOpenClassroomPeriod === 'function' && !window.VipEngine.canOpenClassroomPeriod(semIdx, weekIdx)) {
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
            return;
        }
        const sem = SEMESTERS[semIdx];
        const week = sem && sem.weeks[weekIdx];
        if (!week) return;
        const friday = week.days[4];
        const isSr = isSerbianUI();

        _session = {
            kind: 'testout',
            semIdx,
            weekIdx,
            weekKey: getWeekKey(semIdx, weekIdx),
            week,
            sem,
            day: friday,
            quizStats: { correct: 0, total: 0 },
            domains: { vocabulary: { c: 0, t: 0 }, grammar: { c: 0, t: 0 }, pronunciation: { c: 0, t: 0 } }
        };

        try {
            const questions = await buildLessonQuestions(friday, 10, { allowVoice: false });
            if (!questions || !questions.length) {
                onTestOutComplete(100);
                return;
            }
            if (window.app && typeof window.app.startClassroomLesson === 'function') {
                window.app.startClassroomLesson(questions, {
                    mode: 'classroom_testout',
                    badge: isSr ? `⚡ Preskok: ${week.name} (80%+)` : `⚡ Test Out: ${week.nameEn} (80%+)`
                });
            }
        } catch (e) {
            console.error('[Classroom] Test-Out error:', e);
        }
    };

    const onTestOutComplete = (pct) => {
        const cs = getState();
        const st = getAppState();
        if (!_session) return;
        const { semIdx, weekIdx, weekKey, week } = _session;
        const isSr = isSerbianUI();

        if (pct >= 80) {
            const today = new Date().toISOString().split('T')[0];
            const grade = getGrade(pct);
            week.days.forEach((_, di) => {
                const dk = getDayKey(semIdx, weekIdx, di);
                if (!cs.completedDays[dk] || cs.completedDays[dk].score < pct) {
                    cs.completedDays[dk] = { score: pct, grade: grade.letter, date: today, testedOut: true, vocab: pct, grammar: pct, pronunciation: pct };
                }
            });
            cs.fridayScores[weekKey] = Math.max(cs.fridayScores[weekKey] || 0, pct);
            cs.reportCards[weekKey] = { vocab: pct, grammar: pct, pronunciation: pct, overall: pct };
            cs.officeHoursDone[weekKey] = true;
            delete cs.officeHoursNeeded[weekKey];

            cs.totalClassroomXP += 20;
            if (st) {
                st.xp = (st.xp || 0) + 20;
                st.dailyXP = (st.dailyXP || 0) + 20;
                if (!st.history) st.history = {};
                if (!st.history[today]) st.history[today] = { xp: 0, lessons: 0 };
                st.history[today].xp += 20;
            }

            const earnedSem = (weekIdx === SEMESTERS[semIdx].weeks.length - 1) ? issueDiplomaIfEarned(semIdx, true) : null;
            save();
            if (window.app) {
                if (window.app.fireConfetti) window.app.fireConfetti();
                if (window.app.showToast) window.app.showToast(isSr ? `⚡ Nedelja preskočena sa ${pct}%! +20 XP` : `⚡ Week Tested Out at ${pct}%! +20 XP`, 'success');
                if (window.app.updateStatsUI) window.app.updateStatsUI();
                window.app.navigate('home');
            }
            renderClassroomView();
            if (earnedSem) setTimeout(() => showDiplomaModal(earnedSem), 350);
        } else {
            if (window.app) {
                if (window.app.showToast) window.app.showToast(isSr ? `⚡ Postigao/la si ${pct}% — za preskok nedelje treba 80%+!` : `⚡ Scored ${pct}% — need 80%+ to test out of the week.`, 'warning');
                window.app.navigate('home');
            }
            renderClassroomView();
        }
        _session = null;
    };

    // ─── WEDNESDAY "VELIKI ODMOR" (60s RECESS SPEED BLITZ) ───────────
    const startRecessBlitz = (semIdx, weekIdx) => {
        if (window.VipEngine && typeof window.VipEngine.canOpenClassroomPeriod === 'function' && !window.VipEngine.canOpenClassroomPeriod(semIdx, weekIdx)) {
            return;
        }
        if (window.VipEngine && typeof window.VipEngine.canStartHeartLesson === 'function' && !window.VipEngine.canStartHeartLesson()) {
            return;
        }
        const week = SEMESTERS[semIdx] && SEMESTERS[semIdx].weeks[weekIdx];
        if (!week) return;

        const cats = [...new Set(week.days.flatMap(d => d.categories || []))];
        const entries = getSeedEntriesForCategories(cats.filter(c => c !== 'alphabet'), week.days[0]);
        const fallback = (typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : [];
        const pool = entries.length >= 6 ? entries : fallback;
        if (pool.length < 4) return;

        clearBlitzTimer();
        _modalMode = 'recess';
        _blitzState = {
            semIdx,
            weekIdx,
            weekKey: getWeekKey(semIdx, weekIdx),
            timeLeft: 60,
            score: 0,
            combo: 0,
            targetMarko: 80,
            pool,
            current: null
        };

        openClassroomModal();
        nextBlitzQuestion();
        renderBlitzUI();

        if (typeof setInterval === 'function') {
            _blitzTimer = setInterval(() => {
                if (!_blitzState) { clearBlitzTimer(); return; }
                _blitzState.timeLeft--;
                if (_blitzState.timeLeft <= 0) {
                    finishRecessBlitz();
                } else {
                    const tEl = document.getElementById('recess-timer-display');
                    if (tEl) tEl.textContent = `${_blitzState.timeLeft}s`;
                }
            }, 1000);
        }
    };

    const nextBlitzQuestion = () => {
        if (!_blitzState) return;
        const pool = _blitzState.pool;
        const item = pool[Math.floor(Math.random() * pool.length)];
        const opts = [item];
        let guard = 0;
        while (opts.length < 3 && guard < 40) {
            guard++;
            const cand = pool[Math.floor(Math.random() * pool.length)];
            if (cand && cand.en !== item.en && !opts.some(o => o.sr_lat === cand.sr_lat)) {
                opts.push(cand);
            }
        }
        opts.sort(() => Math.random() - 0.5);
        _blitzState.current = { item, opts };
    };

    const answerRecessBlitz = (pickedIdx) => {
        if (!_blitzState || !_blitzState.current) return;
        const picked = _blitzState.current.opts[pickedIdx];
        const correct = picked && picked.sr_lat === _blitzState.current.item.sr_lat;

        if (correct) {
            _blitzState.combo++;
            const mult = _blitzState.combo >= 5 ? 2 : 1;
            _blitzState.score += 10 * mult;
            if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('correct');
        } else {
            _blitzState.combo = 0;
            if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('wrong');
        }

        nextBlitzQuestion();
        renderBlitzUI();
    };

    const renderBlitzUI = () => {
        const content = document.getElementById('classroom-lesson-content');
        if (!content || !_blitzState || !_blitzState.current) return;
        const isSr = isSerbianUI();
        const { item, opts } = _blitzState.current;
        const isSrToEn = getAppState()?.settings?.learningDirection === 'sr_to_en';
        const promptText = isSrToEn ? localizeSr(item.sr_lat, item.sr_cyr) : item.en;

        content.innerHTML = `
            <div class="space-y-4 py-1 text-center">
                <div class="flex items-center justify-between bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 rounded-xl px-3 py-2">
                    <span class="text-xs font-black text-cyan-700 dark:text-cyan-300">🕹️ ${isSr ? 'Veliki Odmor' : 'Recess Blitz'}</span>
                    <span id="recess-timer-display" class="text-sm font-black text-rose-500">⏱️ ${_blitzState.timeLeft}s</span>
                    <span class="text-xs font-black text-indigo-600 dark:text-indigo-300">⭐ ${_blitzState.score} ${_blitzState.combo >= 3 ? `🔥x${_blitzState.combo}` : ''}</span>
                </div>

                <div class="text-[11px] font-bold text-slate-400">🤖 ${isSr ? `Cilj: pobedi Marka (${_blitzState.targetMarko} pts)` : `Goal: Beat Marko (${_blitzState.targetMarko} pts)`}</div>

                <div class="py-4 px-3 bg-slate-50 dark:bg-slate-900/70 rounded-2xl border-2 border-slate-200 dark:border-slate-700">
                    <div class="text-3xl mb-1">${escHtml(item.emoji || '⚡')}</div>
                    <p class="text-xl font-black text-slate-800 dark:text-white">${escHtml(promptText)}</p>
                </div>

                <div class="grid gap-2.5">
                    ${opts.map((o, i) => `
                        <button type="button" onclick="ClassroomEngine.answerRecessBlitz(${i})" class="py-3 px-4 rounded-xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 hover:border-cyan-400 font-black text-sm text-slate-800 dark:text-white active:scale-95 transition-transform cursor-pointer">
                            ${escHtml(isSrToEn ? o.en : localizeSr(o.sr_lat, o.sr_cyr))}
                        </button>`).join('')}
                </div>
            </div>`;
    };

    const finishRecessBlitz = () => {
        if (!_blitzState) return;
        const { score, targetMarko, weekKey } = _blitzState;
        clearBlitzTimer();

        const cs = getState();
        const st = getAppState();
        const isSr = isSerbianUI();
        const beatMarko = score >= targetMarko;

        if (!cs.recessBestScores) cs.recessBestScores = {};
        const prevBest = cs.recessBestScores[weekKey] || 0;
        cs.recessBestScores[weekKey] = Math.max(prevBest, score);
        cs.classPoints = (cs.classPoints || 0) + Math.round(score / 4);

        const gemReward = beatMarko ? 5 : 0;
        if (gemReward > 0) {
            if (window.LeagueEngine && typeof window.LeagueEngine.addGems === 'function') {
                window.LeagueEngine.addGems(gemReward, 'Veliki odmor (Učionica)');
            } else if (st) {
                st.gems = (st.gems || 50) + gemReward;
            }
        }
        save();
        if (window.app && window.app.updateStatsUI) window.app.updateStatsUI();

        const content = document.getElementById('classroom-lesson-content');
        if (content) {
            content.innerHTML = `
                <div class="text-center space-y-4 py-3">
                    <div class="text-5xl">${beatMarko ? '🏆' : '🕹️'}</div>
                    <h3 class="text-lg font-black text-slate-800 dark:text-white">${beatMarko ? (isSr ? 'Pobedio/la si Marka!' : 'You Beat Marko!') : (isSr ? 'Zvoni za kraj odmora!' : 'Bell Rang — Recess Over!')}</h3>
                    <div class="bg-slate-50 dark:bg-slate-900/70 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-4 grid grid-cols-2 gap-3">
                        <div><div class="text-2xl font-black text-cyan-600">${score}</div><div class="text-[10px] font-bold text-slate-400">${isSr ? 'Poeni' : 'Score'}</div></div>
                        <div><div class="text-2xl font-black text-amber-500">+${gemReward} 💎</div><div class="text-[10px] font-bold text-slate-400">${isSr ? 'Nagrada' : 'Reward'}</div></div>
                    </div>
                    <button type="button" onclick="ClassroomEngine.closeClassroomOverlay(); ClassroomEngine.renderClassroomView();" class="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-black text-xs uppercase tracking-wider cursor-pointer">
                        ${isSr ? 'Nazad u Učionicu' : 'Back to Classroom'}
                    </button>
                </div>`;
        }
    };

    // ─── HOMEWORK & DISMISSAL ───────────────────────────────────────
    const renderHomeworkDismissal = (isSr) => {
        if (!_session) return '';
        const cs = getState();
        const { dayKey, day, boardCards, practiceStats, quizStats } = _session;

        const pPct = practiceStats.total > 0 ? Math.round((practiceStats.correct / practiceStats.total) * 100) : 75;
        const qPct = quizStats.total > 0 ? Math.round((quizStats.correct / quizStats.total) * 100) : pPct;
        const finalScore = day.isFriday ? qPct : Math.round((qPct * 0.7) + (pPct * 0.3));
        const grade = getGrade(finalScore);
        const bonusXp = Math.round(finalScore * 0.2) + (day.isFriday ? 15 : 5);

        const hwWords = (boardCards || []).slice(0, 3).map(c => ({
            sr: c.speakText || c.sr,
            en: c.en || '',
            emoji: c.emoji || '📝'
        }));
        if (hwWords.length > 0) {
            cs.homeworkPacks[dayKey] = hwWords;
            delete cs.homeworkDone[dayKey];
            save();
        }

        const enc = randomPick(isSr ? TEACHER.encouragementsSr : TEACHER.encouragementsEn).replace('{name}', escHtml(getStudentName()));
        const fridayFailed = !!(day.isFriday && finalScore < 60);

        return `
            <div class="text-center space-y-3.5 py-2">
                <div class="text-5xl">${grade.emoji}</div>
                <p class="text-base font-black text-slate-800 dark:text-white">${enc}</p>

                <div class="bg-slate-50 dark:bg-slate-900/70 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
                    <div class="grid grid-cols-3 gap-2">
                        <div class="text-center"><div class="text-xl font-black ${grade.color}">${finalScore}%</div><div class="text-[10px] font-bold text-slate-400">${day.isFriday ? (isSr ? 'Ispit' : 'Exam') : (isSr ? 'Ukupno' : 'Score')}</div></div>
                        <div class="text-center"><div class="text-xl font-black text-blue-500">+${bonusXp}</div><div class="text-[10px] font-bold text-slate-400">Bonus XP</div></div>
                        <div class="text-center"><div class="text-xl font-black ${grade.color}">${grade.grade}/${grade.letter}</div><div class="text-[10px] font-bold text-slate-400">${isSr ? 'Ocena' : 'Grade'}</div></div>
                    </div>
                </div>

                ${fridayFailed ? `
                <div class="bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl p-3 text-left">
                    <p class="text-xs font-black text-amber-800 dark:text-amber-200">📖 ${isSr ? 'Dopunska Nastava spremna!' : 'Office Hours Activated!'}</p>
                    <p class="text-[11px] text-amber-700 dark:text-amber-300 mt-0.5">${isSr ? 'Završi kratko 5-minutno ponavljanje pre sledeće nedelje (potrebno 60%+).' : 'Complete the quick 5-min Office Hours review before unlocking next week (60%+ needed).'}</p>
                </div>` : ''}

                ${hwWords.length > 0 ? `
                <div class="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-3 text-left">
                    <p class="text-[10px] font-black text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-2">📓 ${isSr ? 'Večernji Domaći (3 kartice sačuvane)' : 'Evening Homework (3 Cards Unlocked)'}</p>
                    <div class="space-y-1.5">
                        ${hwWords.map(w => `
                            <div class="flex items-center gap-2 bg-white dark:bg-slate-800 rounded-lg p-2">
                                <span class="text-sm">${escHtml(w.emoji)}</span>
                                <span class="text-xs font-black text-slate-800 dark:text-white">${escHtml(w.sr)}</span>
                                <span class="text-xs text-slate-400">→</span>
                                <span class="text-xs font-bold text-blue-500 truncate">${escHtml(w.en)}</span>
                            </div>`).join('')}
                    </div>
                </div>` : ''}

                <button onclick="ClassroomEngine.finishDay(${finalScore})" class="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-500 text-white font-black rounded-2xl shadow-lg active:scale-95 transition-transform uppercase tracking-wider text-sm cursor-pointer">
                    ${isSr ? '🏠 Završi Čas & Upiši Ocenu' : '🏠 End Class & Record Grade'}
                </button>
            </div>`;
    };

    const nextPhase = () => {
        if (!_session) return;
        _session.phase = (_session.phase || 0) + 1;
        renderPhase();
    };

    // ─── APP.JS LESSON LIFECYCLE CALLBACKS ──────────────────────────
    const recordAnswer = (questionObj, isCorrect) => {
        if (!_session) return;
        const st = getAppState();
        const mode = st ? st.lessonMode : '';

        if (mode === 'classroom_practice') {
            _session.practiceStats.total++;
            if (isCorrect) _session.practiceStats.correct++;
        } else if (['classroom_quiz', 'classroom_exam', 'classroom_office', 'classroom_homework', 'classroom_testout'].includes(mode)) {
            _session.quizStats.total++;
            if (isCorrect) _session.quizStats.correct++;
        }

        if (_session.domains) {
            const domain = getDomainForQuestionType(questionObj && questionObj.type);
            _session.domains[domain].t++;
            if (isCorrect) _session.domains[domain].c++;
        }
    };

    const handleAppLessonFinished = () => {
        const st = getAppState();
        const mode = st ? st.lessonMode : '';
        if (st) st.lessonMode = 'standard';

        if (!_session) {
            if (window.app) window.app.navigate('home');
            return;
        }

        if (mode === 'classroom_practice') {
            _session.phase = 3;
            if (window.app) window.app.navigate('home');
            openClassroomModal();
            renderPhase();
        } else if (mode === 'classroom_quiz' || mode === 'classroom_exam') {
            _session.phase = 4;
            if (window.app) window.app.navigate('home');
            openClassroomModal();
            renderPhase();
        } else if (mode === 'classroom_office') {
            const qs = _session.quizStats;
            const pct = qs.total > 0 ? Math.round((qs.correct / qs.total) * 100) : 0;
            onOfficeHoursComplete(pct);
        } else if (mode === 'classroom_testout') {
            const qs = _session.quizStats;
            const pct = qs.total > 0 ? Math.round((qs.correct / qs.total) * 100) : 0;
            onTestOutComplete(pct);
        } else if (mode === 'classroom_homework') {
            onHomeworkComplete();
        } else {
            if (window.app) window.app.navigate('home');
        }
    };

    const abortActiveLesson = () => {
        clearBlitzTimer();
        _session = null;
        _modalMode = null;
        closeClassroomOverlay();
        const st = getAppState();
        if (st) {
            st.lessonMode = 'standard';
            st._classroomBadge = null;
        }
    };

    const finishDay = (score) => {
        if (!_session) return;
        const cs = getState();
        const st = getAppState();
        const { semIdx, weekIdx, dayKey, day, week, domains } = _session;
        const grade = getGrade(score);

        const prev = cs.completedDays[dayKey];
        const recordedScore = prev ? Math.max(prev.score, score) : score;
        const recordedGrade = getGrade(recordedScore);
        const domainPct = (d) => (domains[d] && domains[d].t > 0) ? Math.round((domains[d].c / domains[d].t) * 100) : score;

        cs.completedDays[dayKey] = {
            score: recordedScore,
            grade: recordedGrade.letter,
            date: new Date().toISOString().split('T')[0],
            vocab: domainPct('vocabulary'),
            grammar: domainPct('grammar'),
            pronunciation: domainPct('pronunciation')
        };

        const xpReward = Math.round(score * 0.2) + (day.isFriday ? 15 : 5);
        cs.totalClassroomXP += xpReward;
        if (st) {
            st.xp = (st.xp || 0) + xpReward;
            st.dailyXP = (st.dailyXP || 0) + xpReward;
            const today = new Date().toISOString().split('T')[0];
            if (!st.history) st.history = {};
            if (!st.history[today]) st.history[today] = { xp: 0, lessons: 0 };
            st.history[today].xp += xpReward;
            if (window.LeagueEngine && typeof window.LeagueEngine.recordUserXp === 'function') {
                window.LeagueEngine.recordUserXp(xpReward);
            }
        }

        if (day.isFriday) {
            const weekKey = getWeekKey(semIdx, weekIdx);
            cs.fridayScores[weekKey] = recordedScore;

            let vSum = 0, gSum = 0, pSum = 0, totalSum = 0, dCount = 0;
            week.days.forEach((_, di) => {
                const res = cs.completedDays[getDayKey(semIdx, weekIdx, di)];
                if (res) {
                    vSum += (typeof res.vocab === 'number' ? res.vocab : res.score);
                    gSum += (typeof res.grammar === 'number' ? res.grammar : res.score);
                    pSum += (typeof res.pronunciation === 'number' ? res.pronunciation : res.score);
                    totalSum += res.score;
                    dCount++;
                }
            });

            cs.reportCards[weekKey] = {
                vocab: dCount > 0 ? Math.round(vSum / dCount) : recordedScore,
                grammar: dCount > 0 ? Math.round(gSum / dCount) : recordedScore,
                pronunciation: dCount > 0 ? Math.round(pSum / dCount) : recordedScore,
                overall: dCount > 0 ? Math.round(totalSum / dCount) : recordedScore
            };

            if (recordedScore < 60 && !cs.officeHoursDone[weekKey]) {
                cs.officeHoursNeeded[weekKey] = true;
            } else if (recordedScore >= 60) {
                cs.officeHoursDone[weekKey] = true;
                delete cs.officeHoursNeeded[weekKey];
            }
        }

        const earnedDiplomaSemId = issueDiplomaIfEarned(semIdx, day.isFinal && recordedScore >= 60);

        _session = null;
        _modalMode = null;
        save();
        closeClassroomOverlay();

        if (window.app) {
            if ((grade.min >= 75 || earnedDiplomaSemId) && window.app.fireConfetti) window.app.fireConfetti();
            if (window.app.showToast) {
                window.app.showToast(`${grade.emoji} ${isSerbianUI() ? grade.label : grade.labelEn} (${grade.grade}/${grade.letter}) • +${xpReward} XP`, 'success');
            }
            if (window.app.updateStatsUI) window.app.updateStatsUI();
        }
        renderClassroomView();

        if (earnedDiplomaSemId) {
            setTimeout(() => showDiplomaModal(earnedDiplomaSemId), 320);
        }
    };

    // ─── DIPLOMA CERTIFICATES ───────────────────────────────────────
    const issueDiplomaIfEarned = (semIdx, forceGrant = false) => {
        const cs = getState();
        const sem = SEMESTERS[semIdx];
        if (!sem) return null;

        const lastWeekIdx = sem.weeks.length - 1;
        const finalWeekKey = getWeekKey(semIdx, lastWeekIdx);
        const finalFriKey = getDayKey(semIdx, lastWeekIdx, 4);
        const finalFri = cs.completedDays[finalFriKey];
        const passedFinal = forceGrant || (finalFri && (finalFri.score >= 60 || cs.officeHoursDone[finalWeekKey]));
        if (!passedFinal) return null;

        let scoreSum = 0, count = 0;
        sem.weeks.forEach((_, wi) => {
            const rc = cs.reportCards[getWeekKey(semIdx, wi)];
            if (rc && typeof rc.overall === 'number') {
                scoreSum += rc.overall;
                count++;
            }
        });
        const avgScore = count > 0 ? Math.round(scoreSum / count) : (finalFri ? finalFri.score : 65);
        const gradeObj = getGrade(Math.max(60, avgScore));
        const alreadyEarned = !!cs.diplomas[sem.id];

        cs.diplomas[sem.id] = {
            semesterId: sem.id,
            name: sem.name,
            nameEn: sem.nameEn,
            student: getStudentName(),
            avgScore: Math.max(60, avgScore),
            grade: gradeObj.grade,
            letter: gradeObj.letter,
            label: gradeObj.label,
            labelEn: gradeObj.labelEn,
            date: (alreadyEarned && cs.diplomas[sem.id].date) ? cs.diplomas[sem.id].date : new Date().toISOString().split('T')[0]
        };

        return alreadyEarned ? null : sem.id;
    };

    const renderDiplomaCanvas = (diploma) => {
        if (typeof document === 'undefined') return null;
        const canvas = document.createElement('canvas');
        canvas.width = 1000;
        canvas.height = 700;
        const ctx = canvas.getContext && canvas.getContext('2d');
        if (!ctx) return null;

        const bgGrad = ctx.createLinearGradient(0, 0, 1000, 700);
        bgGrad.addColorStop(0, '#fffbeb');
        bgGrad.addColorStop(1, '#fef3c7');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1000, 700);

        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 952, 652);
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3; ctx.strokeRect(40, 40, 920, 620);
        ctx.fillStyle = '#dc2626'; ctx.fillRect(42, 42, 916, 12);
        ctx.fillStyle = '#1d4ed8'; ctx.fillRect(42, 54, 916, 12);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(42, 66, 916, 10);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#92400e'; ctx.font = 'bold 20px sans-serif'; ctx.fillText('SERBOLINGO AKADEMIJA • UČIONICA', 500, 130);
        ctx.fillStyle = '#1e293b'; ctx.font = 'bold 54px serif'; ctx.fillText('DIPLOMA', 500, 200);
        ctx.fillStyle = '#64748b'; ctx.font = 'bold 22px sans-serif'; ctx.fillText('SERTIFIKAT O ZAVRŠENOM SEMESTRU / CERTIFICATE OF COMPLETION', 500, 240);
        ctx.fillStyle = '#475569'; ctx.font = '24px sans-serif'; ctx.fillText('Dodeljuje se učeniku / Awarded to:', 500, 310);
        ctx.fillStyle = '#0f172a'; ctx.font = 'bold 48px serif'; ctx.fillText(String(diploma.student || 'Učenik'), 500, 372);
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(260, 395); ctx.lineTo(740, 395); ctx.stroke();
        ctx.fillStyle = '#1e3a8a'; ctx.font = 'bold 26px sans-serif'; ctx.fillText(String(diploma.name || ''), 500, 445);
        ctx.fillStyle = '#b45309'; ctx.font = 'bold 24px sans-serif'; ctx.fillText(`Ocena / Grade: ${diploma.grade} (${diploma.letter}) • ${diploma.avgScore}% — ${diploma.label}`, 500, 495);

        ctx.textAlign = 'left'; ctx.fillStyle = '#334155'; ctx.font = 'italic 24px serif'; ctx.fillText('Profesorka Ana', 120, 585);
        ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#64748b'; ctx.fillText('Odeljenjski starešina / Homeroom Teacher', 120, 610);

        ctx.textAlign = 'right'; ctx.fillStyle = '#334155'; ctx.font = 'bold 20px sans-serif'; ctx.fillText(`Datum / Date: ${diploma.date || ''}`, 880, 585);
        ctx.font = 'bold 14px sans-serif'; ctx.fillStyle = '#b45309'; ctx.fillText('★ ZVANIČNI PEČAT SERBOLINGO ★', 880, 610);
        return canvas;
    };

    const showDiplomaModal = (semId) => {
        const cs = getState();
        const diploma = cs.diplomas && cs.diplomas[semId];
        if (!diploma) return;

        const content = document.getElementById('classroom-lesson-content');
        if (!content) return;

        const isSr = isSerbianUI();
        _modalMode = 'summary';
        openClassroomModal();

        content.innerHTML = `
            <div class="text-center space-y-4 py-2">
                <div class="relative rounded-2xl p-5 bg-gradient-to-br from-amber-50 via-yellow-50 to-amber-100 dark:from-amber-950/60 dark:via-slate-900 dark:to-amber-950/40 border-4 border-amber-400 dark:border-amber-600 shadow-lg overflow-hidden">
                    <div class="flex h-1.5 w-full rounded-full overflow-hidden mb-3"><div class="flex-1 bg-red-600"></div><div class="flex-1 bg-blue-700"></div><div class="flex-1 bg-white"></div></div>
                    <p class="text-[10px] font-black uppercase tracking-widest text-amber-700 dark:text-amber-400">🏫 SerboLingo Akademija • Učionica</p>
                    <div class="text-5xl my-2">🎓</div>
                    <h3 class="text-xl font-black text-slate-900 dark:text-white tracking-tight uppercase">${isSr ? 'DIPLOMA SEMESTRA' : 'SEMESTER DIPLOMA'}</h3>
                    <p class="text-xs font-bold text-slate-500 dark:text-slate-400 mt-1">${isSr ? 'Dodeljuje se učeniku:' : 'Awarded with honors to:'}</p>
                    <p class="text-xl font-black text-indigo-700 dark:text-indigo-300 mt-1">${escHtml(diploma.student)}</p>
                    <div class="my-3 py-2 px-3 rounded-xl bg-white/80 dark:bg-slate-800/80 border border-amber-300 dark:border-amber-700/70">
                        <p class="text-xs font-black text-slate-800 dark:text-white">${escHtml(isSr ? diploma.name : diploma.nameEn)}</p>
                        <p class="text-sm font-black text-amber-600 dark:text-amber-400 mt-0.5">${isSr ? 'Ocena' : 'Grade'}: ${escHtml(diploma.grade)} (${escHtml(diploma.letter)}) • ${diploma.avgScore}%</p>
                    </div>
                    <div class="flex justify-between items-center text-[10px] font-bold text-slate-500 dark:text-slate-400 pt-1">
                        <span>👩‍🏫 Profesorka Ana</span>
                        <span>📅 ${escHtml(diploma.date)}</span>
                    </div>
                </div>
                <div class="grid grid-cols-2 gap-2.5">
                    <button type="button" onclick="ClassroomEngine.downloadDiplomaPng('${escHtml(semId)}')" class="py-3 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"><span>🖼️</span> <span>${isSr ? 'Sačuvaj PNG' : 'Save PNG'}</span></button>
                    <button type="button" onclick="ClassroomEngine.shareDiploma('${escHtml(semId)}')" class="py-3 px-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"><span>📤</span> <span>${isSr ? 'Podeli' : 'Share'}</span></button>
                </div>
                <button type="button" onclick="ClassroomEngine.closeClassroomOverlay()" class="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-black text-xs uppercase tracking-wider active:scale-95 transition-transform cursor-pointer">${isSr ? 'Zatvori' : 'Close'}</button>
            </div>`;
    };

    const downloadDiplomaPng = (semId) => {
        const cs = getState();
        const diploma = cs.diplomas && cs.diplomas[semId];
        if (!diploma) return false;
        const canvas = renderDiplomaCanvas(diploma);
        if (!canvas || typeof document === 'undefined') return false;
        try {
            const url = canvas.toDataURL('image/png');
            const a = document.createElement('a');
            a.href = url;
            a.download = `serbolingo-diploma-${semId}.png`;
            if (document.body && document.body.appendChild) document.body.appendChild(a);
            a.click();
            if (a.remove) a.remove();
            if (window.app && window.app.showToast) window.app.showToast(isSerbianUI() ? '🖼️ Diploma sačuvana kao PNG!' : '🖼️ Diploma saved as PNG!', 'success');
            return true;
        } catch (e) { return false; }
    };

    const shareDiploma = async (semId) => {
        const cs = getState();
        const diploma = cs.diplomas && cs.diplomas[semId];
        if (!diploma) return false;
        const isSr = isSerbianUI();
        const text = isSr
            ? `🎓 Završio/la sam "${diploma.name}" u SerboLingo Učionici sa ocenom ${diploma.grade}/${diploma.letter} (${diploma.avgScore}%)! 🇷🇸`
            : `🎓 I graduated "${diploma.nameEn}" in SerboLingo Classroom with Grade ${diploma.grade}/${diploma.letter} (${diploma.avgScore}%)! 🇷🇸`;

        try {
            if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
                await navigator.share({ title: 'SerboLingo Diploma', text });
                return true;
            }
        } catch (e) {}
        try {
            if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                if (window.app && window.app.showToast) window.app.showToast(isSr ? '📋 Tekst diplome kopiran!' : '📋 Diploma text copied!', 'success');
                return true;
            }
        } catch (e) {}
        if (window.app && window.app.showToast) window.app.showToast(text, 'info');
        return true;
    };

    // ─── OFFICE HOURS & HOMEWORK REVIEW ─────────────────────────────
    const startOfficeHours = async (semIdx, weekIdx) => {
        const cs = getState();
        const weekKey = getWeekKey(semIdx, weekIdx);
        if (!cs.officeHoursNeeded[weekKey] || cs.officeHoursDone[weekKey]) return;

        const week = SEMESTERS[semIdx].weeks[weekIdx];
        const allCategories = [...new Set(week.days.flatMap(d => d.categories || []))];
        const isSr = isSerbianUI();

        _session = { kind: 'office', semIdx, weekIdx, weekKey, week, quizStats: { correct: 0, total: 0 } };

        try {
            const questions = await buildLessonQuestions({
                categories: allCategories.length ? allCategories : ['basics'],
                alphabetMode: week.id === 'w1' ? 'alphabet_lat_print' : null
            }, 5, { allowVoice: false });

            if (!questions || !questions.length) { onOfficeHoursComplete(100); return; }
            if (window.app && typeof window.app.startClassroomLesson === 'function') {
                window.app.startClassroomLesson(questions, { mode: 'classroom_office', badge: isSr ? '📖 Dopunska Nastava' : '📖 Office Hours' });
            }
        } catch (e) { console.error('[Classroom] Office hours error:', e); }
    };

    const onOfficeHoursComplete = (pct) => {
        const cs = getState();
        if (!_session) return;
        const { semIdx, weekIdx, weekKey } = _session;
        const isSr = isSerbianUI();

        if (pct >= 60) {
            cs.officeHoursDone[weekKey] = true;
            delete cs.officeHoursNeeded[weekKey];
            if (cs.reportCards[weekKey] && cs.reportCards[weekKey].overall < 60) {
                cs.reportCards[weekKey].overall = 65;
            }
            const earnedSem = (weekIdx === SEMESTERS[semIdx].weeks.length - 1) ? issueDiplomaIfEarned(semIdx, true) : null;
            save();
            if (window.app && window.app.showToast) {
                window.app.showToast(isSr ? '✅ Dopunska nastava položena! Sledeća nedelja otključana!' : '✅ Office Hours passed! Next week unlocked!', 'success');
            }
            if (earnedSem) setTimeout(() => showDiplomaModal(earnedSem), 350);
        } else if (window.app && window.app.showToast) {
            window.app.showToast(isSr ? `📝 Rezultat ${pct}% — potrebno je 60%+ za prolaz. Pokušaj ponovo!` : `📝 Scored ${pct}% — need 60%+ to unlock next week. Try again!`, 'warning');
        }

        _session = null;
        if (window.app) window.app.navigate('home');
        renderClassroomView();
    };

    const startHomework = (dayKey) => {
        const cs = getState();
        const words = cs.homeworkPacks[dayKey];
        if (!Array.isArray(words) || !words.length || cs.homeworkDone[dayKey]) return;

        const qe = (typeof window !== 'undefined' && window.QuestionEngine) ? window.QuestionEngine : null;
        const seedData = (typeof window !== 'undefined' && Array.isArray(window.SEED_DATA)) ? window.SEED_DATA : [];
        const isSr = isSerbianUI();

        const questions = words.map(w => (qe && seedData.length >= 4)
            ? qe.generateMultipleChoice({ id: w.id || 'hw_' + w.sr, sr_lat: w.sr, en: w.en }, seedData)
            : null).filter(Boolean);

        if (!questions.length) return;
        _session = { kind: 'homework', dayKey, quizStats: { correct: 0, total: 0 } };
        if (window.app && typeof window.app.startClassroomLesson === 'function') {
            window.app.startClassroomLesson(questions, { mode: 'classroom_homework', badge: isSr ? '📓 Domaći Zadatak' : '📓 Homework Review' });
        }
    };

    const onHomeworkComplete = () => {
        const cs = getState();
        const st = getAppState();
        const isSr = isSerbianUI();

        if (_session && _session.dayKey) {
            cs.homeworkDone[_session.dayKey] = true;
            if (st) {
                st.xp = (st.xp || 0) + 5;
                st.dailyXP = (st.dailyXP || 0) + 5;
                const today = new Date().toISOString().split('T')[0];
                if (!st.history) st.history = {};
                if (!st.history[today]) st.history[today] = { xp: 0, lessons: 0 };
                st.history[today].xp += 5;
            }
            save();
            if (window.app) {
                if (window.app.showToast) window.app.showToast(isSr ? '📓 Domaći zadatak završen! +5 XP' : '📓 Homework complete! +5 XP', 'success');
                if (window.app.updateStatsUI) window.app.updateStatsUI();
            }
        }
        _session = null;
        if (window.app) window.app.navigate('home');
        renderClassroomView();
    };

    const showDaySummary = (dayKey, semIdx, weekIdx, dayIdx) => {
        const cs = getState();
        const result = cs.completedDays[dayKey];
        if (!result) return;

        const sem = SEMESTERS[semIdx];
        const week = sem.weeks[weekIdx];
        const day = week.days[dayIdx];
        const grade = getGrade(result.score);
        const isSr = isSerbianUI();
        const content = document.getElementById('classroom-lesson-content');
        if (!content) return;

        _modalMode = 'summary';
        openClassroomModal();

        content.innerHTML = `
            <div class="text-center space-y-4 py-2">
                <div class="text-5xl">${grade.emoji}</div>
                <div>
                    <p class="text-[10px] font-black uppercase tracking-wider text-indigo-500">${escHtml(isSr ? week.name : week.nameEn)} • ${escHtml(isSr ? day.name : day.nameEn)}</p>
                    <h3 class="text-lg font-black text-slate-800 dark:text-white mt-0.5">${escHtml(isSr ? day.topic : day.topicEn)}</h3>
                    <p class="text-[11px] font-bold text-slate-400 mt-1">${isSr ? 'Završeno:' : 'Completed:'} ${escHtml(result.date || '')}</p>
                </div>
                <div class="bg-slate-50 dark:bg-slate-900/70 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-4 grid grid-cols-2 gap-3">
                    <div><div class="text-2xl font-black ${grade.color}">${grade.grade} (${grade.letter})</div><div class="text-[10px] font-bold text-slate-400">${isSr ? grade.label : grade.labelEn}</div></div>
                    <div><div class="text-2xl font-black text-slate-800 dark:text-white">${result.score}%</div><div class="text-[10px] font-bold text-slate-400">${isSr ? 'Najbolji rezultat' : 'Best Score'}</div></div>
                </div>
                <div class="flex gap-2.5 pt-1">
                    <button onclick="ClassroomEngine.closeClassroomOverlay()" class="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-black text-xs uppercase tracking-wider active:scale-95 transition-transform cursor-pointer">${isSr ? 'Zatvori' : 'Close'}</button>
                    <button onclick="ClassroomEngine.startDay(${semIdx}, ${weekIdx}, ${dayIdx}, true)" class="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-md active:scale-95 transition-transform cursor-pointer">🔄 ${isSr ? 'Ponovi Čas' : 'Retake Class'}</button>
                </div>
            </div>`;
    };

    // ─── MODE SWITCHER & HOME TRACK ─────────────────────────────────
    const updateModeSwitcher = () => {
        const cs = getState();
        const isSr = isSerbianUI();
        const treeBtn = document.getElementById('mode-skill-tree');
        const classBtn = document.getElementById('mode-classroom');
        const treeLabel = document.getElementById('mode-skill-tree-label');
        const classLabel = document.getElementById('mode-classroom-label');

        if (treeLabel) treeLabel.textContent = isSr ? 'Stablo Veština' : 'Skill Tree';
        if (classLabel) classLabel.textContent = isSr ? 'Učionica' : 'Classroom';
        if (!treeBtn || !classBtn) return;

        if (cs.activeMode) {
            classBtn.classList.add('bg-indigo-500', 'text-white', 'shadow-md');
            classBtn.classList.remove('bg-slate-100', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
            treeBtn.classList.remove('bg-emerald-500', 'text-white', 'shadow-md');
            treeBtn.classList.add('bg-slate-100', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
        } else {
            treeBtn.classList.add('bg-emerald-500', 'text-white', 'shadow-md');
            treeBtn.classList.remove('bg-slate-100', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
            classBtn.classList.remove('bg-indigo-500', 'text-white', 'shadow-md');
            classBtn.classList.add('bg-slate-100', 'dark:bg-slate-700', 'text-slate-500', 'dark:text-slate-400');
        }
    };

    const renderHomeTrack = () => {
        const cs = getState();
        updateModeSwitcher();
        const treeContainer = document.getElementById('skill-tree-container');
        const classroomContainer = document.getElementById('classroom-content');
        const practiceRow = document.getElementById('practice-row');

        if (cs.activeMode) {
            if (treeContainer) treeContainer.classList.add('hidden');
            if (practiceRow) practiceRow.classList.add('hidden');
            if (classroomContainer) classroomContainer.classList.remove('hidden');
            renderClassroomView();
        } else {
            if (treeContainer) treeContainer.classList.remove('hidden');
            if (practiceRow) practiceRow.classList.remove('hidden');
            if (classroomContainer) classroomContainer.classList.add('hidden');
        }
    };

    const setMode = (mode) => {
        const cs = getState();
        cs.activeMode = (mode === 'classroom');
        save();
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        renderHomeTrack();
        if (!cs.activeMode && window.app && window.app.renderSkillTree) window.app.renderSkillTree();
    };

    const init = () => renderHomeTrack();

    window.ClassroomEngine = {
        init,
        renderHomeTrack,
        renderClassroomView,
        setMode,
        toggleWeek,
        startDay,
        startPracticeOrFieldTrip,
        startPracticePhase,
        startQuizPhase,
        startWeekTestOut,
        startRecessBlitz,
        answerRecessBlitz,
        finishRecessBlitz,
        pickFieldTripOption,
        nextFieldTripTurn,
        nextPhase,
        finishDay,
        startOfficeHours,
        startHomework,
        showDaySummary,
        showDiplomaModal,
        downloadDiplomaPng,
        shareDiploma,
        toggleAudioSpeed,
        toggleBoardBlind,
        toggleBoardScript,
        peekBoardCard,
        getAudioSpeed,
        numberToSerbian,
        getNumberBreakdown,
        setBuilderNumber,
        stepBuilderNumber,
        speakBuilderNumber,
        closeClassroomOverlay,
        speakFromEl,
        recordAnswer,
        handleAppLessonFinished,
        abortActiveLesson,
        updateModeSwitcher,
        computeHomeroomRoster,
        SEMESTERS,
        FIELD_TRIP_SCENES,
        GRADE_THRESHOLDS,
        getState,
        isDayUnlocked,
        getGrade
    };
})();
