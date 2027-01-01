// [SHIELD_DAEMON: VALIDATED]
// voice-tutor.js — Priority 55: Spoken Voice-to-Voice AI Language Tutor + Live Teacher Chalkboard
// Features:
//  - Walkie-Talkie spoken conversation loop (Teacher speaks -> Pulsing waveform -> Auto/Manual Mic -> Teacher writes on Chalkboard & replies)
//  - Real-time animated Teacher Chalkboard ("Tabla") showing target phrase, meaning, clickable words & grammar tips while speaking
//  - Dual Online Gemini AI cascade (gemini-2.5-flash -> 2.0-flash -> 1.5-flash) + 100% Offline Guided Curriculum Fallback
//  - Teacher Personas: Profesorka Ana (Warm & Encouraging) & Profesor Milan (Structured & Detail-Oriented)
//  - Accessible from Učionica Homeroom (context-aware) & Arcade AI Razgovor Hub + 1-tap Flashcard saving

(function () {
    'use strict';

    const PREFS_KEY = 'serbolingo_voice_tutor_prefs';

    const PERSONAS = {
        ana: {
            id: 'ana',
            name: 'Profesorka Ana',
            emoji: '👩‍🏫',
            roleSr: 'Topla, strpljiva i ohrabrujuća nastavnica (ti/neformalno ili meko)',
            roleEn: 'Warm, patient & encouraging teacher',
            stylePrompt: 'You are Profesorka Ana, a warm, friendly, encouraging Serbian teacher who praises effort and explains gently.'
        },
        milan: {
            id: 'milan',
            name: 'Profesor Milan',
            emoji: '👨‍🏫',
            roleSr: 'Precizan nastavnik fokusiran na gramatiku, padeže i formalno obraćanje (Vi)',
            roleEn: 'Structured teacher focused on grammar, cases & polite forms',
            stylePrompt: 'You are Profesor Milan, a crisp, structured Serbian teacher who focuses on accurate cases (padeži), natural phrasing, and polite register.'
        }
    };

    const SCENARIOS = [
        {
            id: 'cafe',
            emoji: '☕',
            nameSr: 'U kafiću',
            nameEn: 'At the Cafe',
            turns: [
                {
                    teacherSr: 'Dobar dan! Izvolite, sedite. Šta želite da popijete danas?',
                    teacherEn: 'Good day! Please have a seat. What would you like to drink today?',
                    boardTitle: '☕ Naručivanje u kafiću',
                    boardPhrase: 'Želim jednu kafu, molim.',
                    boardTranslation: 'I would like one coffee, please.',
                    grammarNote: 'Akuzativ jednine: kafa ➔ kafu, voda ➔ vodu (posle „želim“).',
                    hintsSr: ['Želim jednu kafu, molim.', 'Jedan čaj i vodu, molim.', 'Hvala, samo čašu vode.'],
                    hintsEn: ['I would like a coffee, please.', 'One tea and water, please.', 'Just a glass of water, thanks.']
                },
                {
                    teacherSr: 'Odlično! Hoćete li kafu sa mlekom ili bez šećera?',
                    teacherEn: 'Great! Would you like your coffee with milk or without sugar?',
                    boardTitle: '🥛 Instrumental & Genitiv',
                    boardPhrase: 'Sa mlekom i bez šećera.',
                    boardTranslation: 'With milk and without sugar.',
                    grammarNote: 'Sa + Instrumental (mlekom), bez + Genitiv (šećera).',
                    hintsSr: ['Sa mlekom i malo šećera.', 'Bez mleka, hvala.', 'Crnu kafu bez šećera, molim.'],
                    hintsEn: ['With milk and a little sugar.', 'Without milk, thank you.', 'Black coffee without sugar, please.']
                },
                {
                    teacherSr: 'Evo Vaše kafe, izvolite! Želite li još nešto?',
                    teacherEn: 'Here is your coffee! Would you like anything else?',
                    boardTitle: '💶 Traženje računa',
                    boardPhrase: 'Ne, hvala. Račun, molim Vas.',
                    boardTranslation: 'No, thank you. The bill, please.',
                    grammarNote: 'Učtivo „molim Vas“ uvek ostavlja sjajan utisak kod konobara.',
                    hintsSr: ['Ne, hvala. Račun, molim Vas.', 'Koliko košta kafa?', 'Hvala puno, sve je super!'],
                    hintsEn: ['No, thank you. The bill, please.', 'How much does the coffee cost?', 'Thank you very much!']
                }
            ]
        },
        {
            id: 'kiosk',
            emoji: '🥪',
            nameSr: 'Na kiosku',
            nameEn: 'At the Grill / Kiosk',
            turns: [
                {
                    teacherSr: 'Zdravo! Dobrodošao na kiosk brze hrane! Šta ćemo danas?',
                    teacherEn: 'Hello! Welcome to the Belgrade grill kiosk! What are we having today?',
                    boardTitle: '🍖 Beogradski kiosk',
                    boardPhrase: 'Jednu pljeskavicu, molim.',
                    boardTranslation: 'One Serbian burger (pljeskavica), please.',
                    grammarNote: 'Imenica ženskog roda na -a dobija nastavak -u u Akuzativu (pljeskavicu).',
                    hintsSr: ['Jednu pljeskavicu, molim.', 'Deset ćevapa, molim.', 'Jedan sendvič sa sirom.'],
                    hintsEn: ['One burger, please.', 'A sandwich with cheese, please.', 'What do you have?']
                },
                {
                    teacherSr: 'Super izbor! Šta stavljaš od priloga — luk, kupus ili kečap?',
                    teacherEn: 'Great choice! What toppings would you like — onion, cabbage, or ketchup?',
                    boardTitle: '🥗 Prilozi (Toppings)',
                    boardPhrase: 'Samo kupus i malo luka, hvala.',
                    boardTranslation: 'Just cabbage and a bit of onion, thanks.',
                    grammarNote: 'Posle reči „malo“ ide Genitiv: malo luk-a, malo sir-a.',
                    hintsSr: ['Samo kupus i kečap.', 'Sve od priloga, molim.', 'Bez luka, molim Vas.'],
                    hintsEn: ['Just cabbage and ketchup.', 'Everything on it, please.', 'No onions, please.']
                },
                {
                    teacherSr: 'Izvoli, prijatno! To je trista pedeset dinara.',
                    teacherEn: 'Here you go, enjoy! That will be 350 dinars.',
                    boardTitle: '🙏 Prijatno & Hvala',
                    boardPhrase: 'Hvala lepo! Prijatan dan!',
                    boardTranslation: 'Thank you kindly! Have a nice day!',
                    grammarNote: 'Na „Prijatno!“ uvek možeš odgovoriti sa „Hvala takođe!“ (Thanks, likewise!).',
                    hintsSr: ['Izvolite novac, hvala!', 'Hvala takođe, doviđenja!', 'Hvala puno!'],
                    hintsEn: ['Here is the money, thank you!', 'Thank you too, goodbye!', 'Thanks a lot!']
                }
            ]
        },
        {
            id: 'taxi',
            emoji: '🚕',
            nameSr: 'Vožnja taksijem',
            nameEn: 'Taxi Navigation',
            turns: [
                {
                    teacherSr: 'Dobar dan, izvolite u taksi! Kuda idemo danas?',
                    teacherEn: 'Good day, hop in the taxi! Where are we heading today?',
                    boardTitle: '📍 Pravci u gradu',
                    boardPhrase: 'Idemo do centra grada, molim.',
                    boardTranslation: 'We are going to the city center, please.',
                    grammarNote: 'Predlog „do“ (until/to) traži Genitiv: do centr-a, do park-a.',
                    hintsSr: ['Idemo do centra grada.', 'Na aerodrom, molim Vas.', 'Do Kalemegdana, molim.'],
                    hintsEn: ['To the city center, please.', 'To the airport, please.', 'Take me to the hotel, please.']
                },
                {
                    teacherSr: 'Važi! Da li skrećemo levo na raskrsnici ili idemo pravo?',
                    teacherEn: 'Got it! Do we turn left at the intersection or go straight?',
                    boardTitle: '🧭 Smerovi (Directions)',
                    boardPhrase: 'Idite pravo, pa skrenite desno.',
                    boardTranslation: 'Go straight, then turn right.',
                    grammarNote: 'Levo = Left • Desno = Right • Pravo = Straight ahead.',
                    hintsSr: ['Idite pravo, pa desno.', 'Skrenite levo ovde, molim.', 'Stanite ispred one zgrade.'],
                    hintsEn: ['Go straight, then turn right.', 'Turn left here, please.', 'Stop in front of that building.']
                },
                {
                    teacherSr: 'Stigli smo na adresu! Evo nas tačno ispred ulaza.',
                    teacherEn: 'We have arrived at the address! Right in front of the entrance.',
                    boardTitle: '👋 Izlazak iz taksija',
                    boardPhrase: 'Hvala Vam, doviđenja!',
                    boardTranslation: 'Thank you, goodbye!',
                    grammarNote: '„Stigli smo“ = We arrived (množina u prošlom vremenu).',
                    hintsSr: ['Koliko sam dužan?', 'Hvala puno, doviđenja!', 'Zadržite kusur, hvala!'],
                    hintsEn: ['How much do I owe you?', 'Thank you very much, goodbye!', 'Keep the change, thanks!']
                }
            ]
        },
        {
            id: 'friends',
            emoji: '👋',
            nameSr: 'Upoznavanje',
            nameEn: 'Meeting Friends',
            turns: [
                {
                    teacherSr: 'Ćao! Ja se zovem Ana. Kako se ti zoveš i odakle si?',
                    teacherEn: 'Hi! My name is Ana. What is your name and where are you from?',
                    boardTitle: '🙋 Predstavljanje',
                    boardPhrase: 'Zdravo! Ja sam Marko.',
                    boardTranslation: 'Hello! I am Marko.',
                    grammarNote: 'Glagol BITI: Ja sam... • „Odakle si?“ ➔ „Iz Srbije / Amerike / Engleske sam.“',
                    hintsSr: ['Zdravo, ja sam učenik srpskog.', 'Ćao! Drago mi je!', 'Zovem se... i učim srpski.'],
                    hintsEn: ['Hi, I am a student.', 'Nice to meet you!', 'My name is... and I am learning English.']
                },
                {
                    teacherSr: 'Drago mi je! Koliko dugo učiš jezik i kako ti ide?',
                    teacherEn: 'Nice to meet you! How long have you been studying and how is it going?',
                    boardTitle: '📅 Trajanje & Utisak',
                    boardPhrase: 'Učim svaki dan i super mi ide!',
                    boardTranslation: 'I study every day and it is going great!',
                    grammarNote: 'Present tense prvo lice (Ja) završava na -m: učim, govorim, vežbam.',
                    hintsSr: ['Učim svaki dan pomalo.', 'Volim da učim srpski!', 'Malo je teško, ali vežbam.'],
                    hintsEn: ['I study a little every day.', 'I love learning!', 'It is a bit hard, but I practice.']
                },
                {
                    teacherSr: 'Bravo, odlično pričaš! Hoćemo li na kafu posle časa?',
                    teacherEn: 'Bravo, you speak great! Shall we grab a coffee after class?',
                    boardTitle: '☕ Poziv na druženje',
                    boardPhrase: 'Naravno, jedva čekam! Vidimo se!',
                    boardTranslation: 'Of course, I cannot wait! See you!',
                    grammarNote: '„Važi!“ (Deal / Sounds good!) je najčešća reč za pristanak u Srbiji.',
                    hintsSr: ['Važi, vrlo rado!', 'Naravno, vidimo se!', 'Super ideja, idemo!'],
                    hintsEn: ['Sure, gladly!', 'Of course, see you!', 'Great idea, let us go!']
                }
            ]
        },
        {
            id: 'free',
            emoji: '🗣️',
            nameSr: 'Slobodan Čas',
            nameEn: 'Open Lesson Chat',
            turns: [
                {
                    teacherSr: 'Zdravo! Danas imamo otvoren čas — pričaj o čemu god želiš ili vežbaj reči sa table!',
                    teacherEn: 'Hello! Today is an open lesson — talk about anything you like or practice words from the board!',
                    boardTitle: '🏫 Slobodan Razgovor',
                    boardPhrase: 'Danas je lep dan za učenje.',
                    boardTranslation: 'Today is a nice day for learning.',
                    grammarNote: 'Pitaj bilo šta ili kaži rečenicu naglas — ja pišem na tablu dok razgovaramo!',
                    hintsSr: ['Kako se kaže... na srpskom?', 'Danas sam dobro i učim srpski.', 'Volim muziku i putovanja.'],
                    hintsEn: ['How do you say...?', 'Today I feel good and I am studying.', 'I like music and traveling.']
                }
            ]
        }
    ];

    // Runtime & Persistent State
    let _prefs = null;
    let _session = null;
    let _recognition = null;
    let _turnToken = 0;
    let _chalkTimer = null;
    let _speechSafetyTimer = null;
    let _showKeyboard = false;
    let _showBoardHistory = false;

    const loadPrefs = () => {
        if (_prefs) return _prefs;
        try {
            const raw = localStorage.getItem(PREFS_KEY);
            _prefs = raw ? JSON.parse(raw) : {};
        } catch (e) {
            _prefs = {};
        }
        _prefs = {
            persona: _prefs.persona === 'milan' ? 'milan' : 'ana',
            autoListen: _prefs.autoListen !== false,
            slowSpeech: !!_prefs.slowSpeech
        };
        return _prefs;
    };

    const savePrefs = () => {
        try {
            localStorage.setItem(PREFS_KEY, JSON.stringify(loadPrefs()));
        } catch (e) {}
    };

    const getAppState = () => (typeof state !== 'undefined' ? state : (window.appState || null));

    const getLangConfig = () => {
        const st = getAppState();
        const dir = (st && st.settings && st.settings.learningDirection) || 'en_to_sr';
        const isSrUi = st && st.settings ? (st.settings.hardcoreImmersion || dir === 'sr_to_en') : false;
        const targetIsEnglish = (dir === 'sr_to_en');
        return {
            dir,
            isSrUi,
            targetIsEnglish,
            aiLang: targetIsEnglish ? 'English' : 'Serbian',
            nativeLang: targetIsEnglish ? 'Serbian' : 'English',
            aiTtsLang: targetIsEnglish ? 'en-US' : 'sr-RS',
            micLang: targetIsEnglish ? 'en-US' : 'sr-RS'
        };
    };

    const getEffectiveApiKey = () => {
        const st = getAppState();
        const ttsKey = (st && st.settings && st.settings.ttsApiKey) ? st.settings.ttsApiKey : '';
        return ttsKey || (typeof apiKey !== 'undefined' ? apiKey : '') || window.apiKey || localStorage.getItem('serbolingo_api_key') || '';
    };

    const esc = (s) => String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const normalizeSr = (s) => String(s || '')
        .toLowerCase()
        .replace(/[čć]/g, 'c')
        .replace(/š/g, 's')
        .replace(/ž/g, 'z')
        .replace(/đ/g, 'dj')
        .replace(/[^\w\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    // Gentle offline learner mistake detector + smart pedagogical feedback
    const evaluateOfflineReply = (userText, scenario, turnIdx, cfg) => {
        const norm = normalizeSr(userText);
        let correction = null;

        if (!cfg.targetIsEnglish) {
            if (/\b(zelim|hocu|molim|jedan|jedna|daj|volim)\s+kafa\b/.test(norm)) {
                correction = cfg.isSrUi
                    ? 'Mala ispravka: Posle glagola „želim/hoću“ ide Akuzativ ➔ „želim kafu“ (ne „kafa“).'
                    : 'Gentle tip: Say "želim kafu" (Accusative case) instead of "kafa".';
            } else if (/\bjedan\s+(kafa|kafu|pljeskavica|pljeskavicu|voda|vodu)\b/.test(norm)) {
                correction = cfg.isSrUi
                    ? 'Rod imenice: „kafa / voda / pljeskavica“ su ženskog roda ➔ „jednu kafu“.'
                    : 'Gender agreement: feminine nouns take "jednu" ➔ "jednu kafu / vodu".';
            } else if (/\bja\s+sam\s+dobar\b/.test(norm) || /\bsam\s+dobar\b/.test(norm)) {
                correction = cfg.isSrUi
                    ? 'Uz „Kako si?“ prirodnije je reći „Dobro sam!“ (prilog) nego „Dobar sam“.'
                    : 'Tip: Answer "Kako si?" with "Dobro sam!" rather than "Dobar sam".';
            } else if (/\bbez\s+(secer|mleko)\b/.test(norm)) {
                correction = cfg.isSrUi
                    ? 'Posle „bez“ ide Genitiv: „bez šećera“ / „bez mleka“.'
                    : 'Genitive tip: After "bez" (without), add -a ➔ "bez šećera / bez mleka".';
            } else if (/\bu\s+(grad|beograd|park)\b/.test(norm) && /\b(sam|zivim|radim)\b/.test(norm)) {
                correction = cfg.isSrUi
                    ? 'Za mesto mirovanja (Gde?) dodaj -u: „u gradu“, „u Beogradu“, „u parku“.'
                    : 'Locative tip: Static places use -u ➔ "u gradu" / "u parku".';
            }
        }

        const turns = scenario.turns || [];
        const nextIdx = turnIdx + 1;
        const p = PERSONAS[loadPrefs().persona];

        if (nextIdx < turns.length) {
            const nt = turns[nextIdx];
            const speakText = cfg.targetIsEnglish ? nt.teacherEn : nt.teacherSr;
            const subText = cfg.targetIsEnglish ? nt.teacherSr : nt.teacherEn;
            const praise = p.id === 'ana'
                ? (cfg.targetIsEnglish ? 'Well done! ' : 'Odlično! ')
                : (cfg.targetIsEnglish ? 'Good answer. ' : 'Vrlo dobro. ');
            return {
                speak: correction ? speakText : (praise + speakText),
                speakSubtitle: subText,
                correction,
                boardTitle: nt.boardTitle,
                boardPhrase: nt.boardPhrase,
                boardTranslation: nt.boardTranslation,
                grammarNote: correction || nt.grammarNote,
                hints: cfg.targetIsEnglish ? (nt.hintsEn || []) : (nt.hintsSr || []),
                nextTurnIdx: nextIdx,
                completedRound: false
            };
        }

        // End of guided scenario — loop nicely or encourage free continuation
        const topicName = cfg.targetIsEnglish ? scenario.nameEn : scenario.nameSr;
        const wrapSpeak = cfg.targetIsEnglish
            ? `Bravo! You finished the "${topicName}" conversation! Say another sentence to keep practicing, or pick a new scene.`
            : `Bravo! Sjajno si završio/la razgovor „${topicName}“! Reci još neku rečenicu ili izaberi novu scenu.`;

        return {
            speak: wrapSpeak,
            speakSubtitle: cfg.targetIsEnglish
                ? `Završen dijalog „${scenario.nameSr}“! Nastavi ili promeni temu.`
                : `Finished "${scenario.nameEn}" dialogue! Keep speaking or switch scenes.`,
            correction,
            boardTitle: cfg.targetIsEnglish ? '🎓 Lesson Complete!' : '🎓 Sjajan Razgovor!',
            boardPhrase: cfg.targetIsEnglish ? 'Practice makes perfect!' : 'Vežbom do savršenstva!',
            boardTranslation: cfg.targetIsEnglish ? 'Vežbom do savršenstva!' : 'Practice makes perfect!',
            grammarNote: correction || (cfg.isSrUi
                ? 'Dodaj frazu sa table u Fleškartice jednim klikom na ⭐ ili nastavi razgovor!'
                : 'Tap ⭐ on the chalkboard to save any phrase to Flashcards, or keep talking!'),
            hints: cfg.targetIsEnglish
                ? ['Can we practice another scenario?', 'How do I say thank you politely?']
                : ['Možemo li da ponovimo?', 'Kako se kaže... na srpskom?', 'Hvala puno na času!'],
            nextTurnIdx: turns.length,
            completedRound: true
        };
    };

    // Online Gemini AI Query (with clean JSON parsing + cascade)
    const callGeminiTutor = async (userText, cfg) => {
        const apiKeyVal = getEffectiveApiKey();
        if (!apiKeyVal || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
            return null;
        }

        const persona = PERSONAS[loadPrefs().persona];
        const sc = _session.scenario;
        const classCtx = _session.classTopic ? ` Today's Učionica class topic is: "${_session.classTopic}".` : '';
        const historyMsgs = (_session.messages || []).slice(-6).map(m => ({
            role: m.role === 'teacher' ? 'model' : 'user',
            parts: [{ text: m.text }]
        }));

        const systemInstruction = `${persona.stylePrompt}
You are running a live Spoken Voice-to-Voice tutoring session with a student learning ${cfg.aiLang} (native language: ${cfg.nativeLang}).
Scenario: "${sc.nameEn}" (${sc.nameSr}).${classCtx}
You MUST write key things onto your interactive classroom CHALKBOARD while speaking aloud!
Respond ONLY with valid raw JSON (no markdown fences) matching this exact schema:
{
  "speak": "Your natural spoken reply ONLY in ${cfg.aiLang} (1-2 short, clear conversational sentences suitable to read aloud).",
  "speakSubtitle": "Natural translation of your spoken reply in ${cfg.nativeLang}.",
  "correction": "If the student made a grammar/word mistake, write a friendly ${cfg.nativeLang} tip (1 short sentence), else null.",
  "boardTitle": "Short chalkboard heading with 1 emoji (e.g. '☕ U kafiću — Akuzativ').",
  "boardPhrase": "The key 2-7 word ${cfg.aiLang} phrase you are teaching or reinforcing on the chalkboard right now.",
  "boardTranslation": "Exact ${cfg.nativeLang} meaning of boardPhrase.",
  "grammarNote": "Concise 1-sentence ${cfg.nativeLang} grammar or pronunciation tip for the chalkboard.",
  "hints": ["Short natural ${cfg.aiLang} reply idea 1", "Short natural ${cfg.aiLang} reply idea 2"]
}`;

        const payload = {
            system_instruction: { parts: [{ text: systemInstruction }] },
            contents: historyMsgs,
            generationConfig: { temperature: 0.65, maxOutputTokens: 450 }
        };

        const models = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
        for (const model of models) {
            try {
                const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
                const tid = controller ? setTimeout(() => controller.abort(), 9000) : null;
                const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKeyVal)}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload),
                    signal: controller ? controller.signal : undefined
                });
                if (tid) clearTimeout(tid);
                if (!res.ok) continue;

                const data = await res.json();
                const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
                if (!rawText) continue;

                // Clean potential markdown fences and parse structured teacher + chalkboard JSON
                const cleaned = rawText.replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/i, '').trim();
                try {
                    const parsed = JSON.parse(cleaned);
                    if (parsed && parsed.speak) {
                        return {
                            speak: String(parsed.speak).trim(),
                            speakSubtitle: parsed.speakSubtitle ? String(parsed.speakSubtitle).trim() : '',
                            correction: parsed.correction ? String(parsed.correction).trim() : null,
                            boardTitle: parsed.boardTitle ? String(parsed.boardTitle).trim() : `✍️ ${sc.nameSr}`,
                            boardPhrase: parsed.boardPhrase ? String(parsed.boardPhrase).trim() : String(parsed.speak).split(/[.!?]/)[0].trim(),
                            boardTranslation: parsed.boardTranslation ? String(parsed.boardTranslation).trim() : '',
                            grammarNote: parsed.grammarNote ? String(parsed.grammarNote).trim() : (parsed.correction || ''),
                            hints: Array.isArray(parsed.hints) ? parsed.hints.slice(0, 3).map(String) : []
                        };
                    }
                } catch (jsonErr) {
                    // Graceful plain-text extraction if LLM didn't emit strict JSON
                    return {
                        speak: cleaned,
                        speakSubtitle: '',
                        correction: null,
                        boardTitle: `✍️ ${sc.nameSr}`,
                        boardPhrase: cleaned.split(/[.!?]/)[0].trim().slice(0, 60),
                        boardTranslation: '',
                        grammarNote: cfg.isSrUi ? 'Odgovor profesora uživo.' : 'Live AI teacher note.',
                        hints: []
                    };
                }
            } catch (err) {
                // Cascade to next Gemini model
            }
        }
        return null;
    };

    // ─── TIMERS, AUDIO & MIC CONTROL ────────────────────────────────
    const clearTimers = () => {
        if (_chalkTimer) {
            clearTimeout(_chalkTimer);
            _chalkTimer = null;
        }
        if (_speechSafetyTimer) {
            clearTimeout(_speechSafetyTimer);
            _speechSafetyTimer = null;
        }
    };

    const stopSpeech = () => {
        if (_speechSafetyTimer) {
            clearTimeout(_speechSafetyTimer);
            _speechSafetyTimer = null;
        }
        try {
            if (typeof window !== 'undefined' && window.speechSynthesis) {
                window.speechSynthesis.cancel();
            }
            const st = getAppState();
            if (st && st.currentAudioSource) {
                try { st.currentAudioSource.stop(); } catch (e) {}
                st.currentAudioSource = null;
            }
            if (st && st.currentAudio) {
                st.currentAudio.onended = null;
                st.currentAudio.onerror = null;
                st.currentAudio.pause();
                st.currentAudio = null;
            }
        } catch (e) {}
    };

    const stopListening = () => {
        if (_recognition) {
            try { _recognition.onend = null; _recognition.onresult = null; _recognition.onerror = null; _recognition.stop(); } catch (e) {}
            _recognition = null;
        }
        if (_session && _session.phase === 'listening') {
            _session.phase = 'idle';
            _session.interim = '';
            updateStatusUI();
        }
    };

    const speakText = (text, opts = {}) => {
        const cfg = getLangConfig();
        const lang = opts.lang || cfg.aiTtsLang;
        const rate = opts.rate || (loadPrefs().slowSpeech ? 0.75 : null);
        const onComplete = typeof opts.onDone === 'function' ? opts.onDone : null;
        const myToken = opts.token !== undefined ? opts.token : _turnToken;

        stopSpeech();
        if (!text || !_session) {
            if (onComplete) onComplete();
            return;
        }

        let finished = false;
        const doneOnce = () => {
            if (finished) return;
            finished = true;
            if (_speechSafetyTimer) {
                clearTimeout(_speechSafetyTimer);
                _speechSafetyTimer = null;
            }
            if (!_session || myToken !== _turnToken) return;
            if (onComplete) onComplete();
        };

        // Safety timer guarantees walkie-talkie state machine can never freeze if browser drops audio onend
        const estMs = Math.min(14000, Math.max(3200, String(text).length * (rate === 0.75 ? 120 : 90)));
        _speechSafetyTimer = setTimeout(doneOnce, estMs);

        if (window.app && typeof window.app.speakPhrase === 'function') {
            window.app.speakPhrase(text, lang, rate, doneOnce);
        } else {
            doneOnce();
        }
    };

    const startListening = (_langOverride = null) => {
        if (!_session) return;
        const cfg = getLangConfig();
        const SpeechRec = (typeof window !== 'undefined') && (window.SpeechRecognition || window.webkitSpeechRecognition);
        if (!SpeechRec) {
            _showKeyboard = true;
            _session.phase = 'idle';
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    cfg.isSrUi ? '⌨️ Mikrofon nije podržan ovde — koristi tastaturu ispod!' : '⌨️ Speech mic not supported here — type or tap hints below!',
                    'info'
                );
            }
            renderModal();
            return;
        }

        stopSpeech();
        stopListening();

        const myToken = _turnToken;
        const micLang = _langOverride || cfg.micLang;
        _session.phase = 'listening';
        _session.interim = '';
        updateStatusUI();

        try {
            const rec = new SpeechRec();
            _recognition = rec;
            rec.lang = micLang;
            rec.continuous = false;
            rec.interimResults = true;
            rec.maxAlternatives = 1;

            let gotFinal = false;
            let retryingLang = false;

            rec.onresult = (event) => {
                if (!_session || myToken !== _turnToken) return;
                let interimText = '';
                let finalText = '';
                for (let i = 0; i < event.results.length; i++) {
                    const chunk = event.results[i][0] ? event.results[i][0].transcript : '';
                    if (event.results[i].isFinal) {
                        finalText += chunk + ' ';
                    } else {
                        interimText += chunk + ' ';
                    }
                }
                const live = (finalText || interimText).trim();
                _session.interim = live;
                const liveEl = document.getElementById('vt-interim-text');
                if (liveEl) liveEl.textContent = live ? `🎙️ "${live}"` : (cfg.isSrUi ? '🎙️ Slušam te...' : '🎙️ Listening...');

                if (finalText.trim() && !gotFinal) {
                    gotFinal = true;
                    const submitted = finalText.trim();
                    stopListening();
                    submitUserSpeech(submitted);
                }
            };

            rec.onerror = (ev) => {
                if (!_session || myToken !== _turnToken) return;
                const errCode = (ev && ev.error) ? ev.error : 'unknown';
                if (errCode === 'language-not-supported' && micLang === 'sr-RS' && !_langOverride) {
                    retryingLang = true;
                    _recognition = null;
                    startListening('sr');
                    return;
                }
                _recognition = null;
                _session.phase = 'idle';
                if (errCode === 'aborted') {
                    renderModal();
                    return;
                }
                let toastMsg = '';
                if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
                    _showKeyboard = true;
                    toastMsg = cfg.isSrUi
                        ? '🎤 Dozvola za mikrofon je blokirana — dozvoli mikrofon ili koristi tastaturu ispod.'
                        : '🎤 Mic permission blocked — allow microphone or use the keyboard below.';
                } else if (errCode === 'audio-capture') {
                    _showKeyboard = true;
                    toastMsg = cfg.isSrUi
                        ? '🎤 Mikrofon nije pronađen ili ga druga aplikacija koristi.'
                        : '🎤 No microphone found or another app is using it.';
                } else if (errCode === 'network') {
                    _showKeyboard = true;
                    toastMsg = cfg.isSrUi
                        ? '🎤 Govor traži internet ili ga pregledač blokira (probaj Chrome ili tastaturu).'
                        : '🎤 Speech mic needs internet or is blocked by this browser (try Chrome or keyboard).';
                } else if (errCode === 'no-speech') {
                    toastMsg = cfg.isSrUi
                        ? '🎤 Nisam čuo glas — pričaj malo glasnije i probaj ponovo.'
                        : '🎤 No voice heard — try speaking a bit louder.';
                } else if (errCode === 'language-not-supported') {
                    _showKeyboard = true;
                    toastMsg = cfg.isSrUi
                        ? '🎤 Pregledač ne podržava srpski govor — koristi tastaturu ispod.'
                        : '🎤 Browser does not support Serbian speech — use keyboard below.';
                }
                if (toastMsg && window.app && window.app.showToast) {
                    window.app.showToast(toastMsg, 'warning');
                }
                renderModal();
            };

            rec.onend = () => {
                if (retryingLang) return;
                if (_recognition === rec) _recognition = null;
                if (_session && myToken === _turnToken && _session.phase === 'listening') {
                    const residual = (_session.interim || '').trim();
                    _session.phase = 'idle';
                    _session.interim = '';
                    if (residual && !gotFinal) {
                        gotFinal = true;
                        submitUserSpeech(residual);
                    } else {
                        updateStatusUI();
                    }
                }
            };

            rec.start();
            if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('tap');
        } catch (err) {
            _recognition = null;
            _session.phase = 'idle';
            _showKeyboard = true;
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    cfg.isSrUi ? '🎤 Mikrofon nije mogao da se pokrene — probaj tastaturu ispod.' : '🎤 Could not start microphone — use keyboard below.',
                    'warning'
                );
            }
            renderModal();
        }
    };

    const toggleMic = () => {
        if (!_session) return;
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();
        if (_session.phase === 'listening') {
            const residual = (_session.interim || '').trim();
            stopListening();
            if (residual) {
                submitUserSpeech(residual);
            }
        } else {
            if (_session.phase === 'speaking') {
                _turnToken++;
                stopSpeech();
            }
            startListening();
        }
    };

    // ─── CHALKBOARD TYPEWRITER ENGINE ───────────────────────────────
    const renderBoardImmediate = (board) => {
        if (!board) return;
        const titleEl = document.getElementById('vt-board-title');
        const phraseEl = document.getElementById('vt-board-phrase');
        const transEl = document.getElementById('vt-board-trans');
        const noteEl = document.getElementById('vt-board-note');
        const chipsEl = document.getElementById('vt-board-chips');
        const statusEl = document.getElementById('vt-board-typing');

        if (titleEl) titleEl.textContent = board.title || '';
        if (phraseEl) phraseEl.textContent = board.phrase || '';
        if (transEl) transEl.textContent = board.translation || '';
        if (noteEl) {
            noteEl.textContent = board.note || '';
            noteEl.parentElement && (noteEl.parentElement.style.display = board.note ? 'block' : 'none');
        }
        if (chipsEl) chipsEl.innerHTML = buildWordChipsHtml(board.phrase || '');
        if (statusEl) statusEl.classList.add('hidden');
    };

    const buildWordChipsHtml = (phrase) => {
        const words = String(phrase || '')
            .split(/\s+/)
            .map(w => w.replace(/^[^\wčćžšđČĆŽŠĐ]+|[^\wčćžšđČĆŽŠĐ]+$/g, ''))
            .filter(Boolean);
        const seen = new Set();
        const unique = [];
        for (const w of words) {
            const k = w.toLowerCase();
            if (!seen.has(k) && unique.length < 7) {
                seen.add(k);
                unique.push(w);
            }
        }
        return unique.map(w => `
            <button type="button" onclick="VoiceTutor.speakBoardWord('${esc(w)}')" class="px-2 py-0.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-800/70 border border-emerald-500/40 text-emerald-100 text-[11px] font-bold active:scale-95 transition-transform cursor-pointer">
                🔊 ${esc(w)}
            </button>`).join('');
    };

    const animateChalkboard = (board, instant = false) => {
        if (_chalkTimer) {
            clearTimeout(_chalkTimer);
            _chalkTimer = null;
        }
        if (!_session || !board) return;

        _session.currentBoard = board;
        _session.boardHistory = _session.boardHistory || [];
        if (board.phrase && !_session.boardHistory.some(b => b.phrase === board.phrase)) {
            _session.boardHistory.push({ ...board });
        }

        const fullPhrase = String(board.phrase || '');
        if (instant || typeof setTimeout !== 'function' || fullPhrase.length === 0) {
            renderBoardImmediate(board);
            return;
        }

        const titleEl = document.getElementById('vt-board-title');
        const phraseEl = document.getElementById('vt-board-phrase');
        const transEl = document.getElementById('vt-board-trans');
        const noteEl = document.getElementById('vt-board-note');
        const chipsEl = document.getElementById('vt-board-chips');
        const statusEl = document.getElementById('vt-board-typing');

        if (!phraseEl) return;

        if (titleEl) titleEl.textContent = board.title || '';
        if (transEl) transEl.textContent = board.translation || '';
        if (noteEl) {
            noteEl.textContent = board.note || '';
            noteEl.parentElement && (noteEl.parentElement.style.display = board.note ? 'block' : 'none');
        }
        if (chipsEl) chipsEl.innerHTML = buildWordChipsHtml(fullPhrase);
        if (statusEl) statusEl.classList.remove('hidden');

        const chars = Array.from(fullPhrase);
        let idx = 0;
        const stepSize = Math.max(1, Math.ceil(chars.length / 26));
        const myToken = _turnToken;

        const tick = () => {
            if (!_session || myToken !== _turnToken) return;
            idx = Math.min(chars.length, idx + stepSize);
            const el = document.getElementById('vt-board-phrase');
            if (el) el.textContent = chars.slice(0, idx).join('') + (idx < chars.length ? ' ▏' : '');
            if (idx < chars.length) {
                _chalkTimer = setTimeout(tick, 30);
            } else {
                const stEl = document.getElementById('vt-board-typing');
                if (stEl) stEl.classList.add('hidden');
                _chalkTimer = null;
            }
        };
        phraseEl.textContent = '';
        _chalkTimer = setTimeout(tick, 40);
    };

    // ─── CORE CONVERSATION LIFECYCLE ────────────────────────────────
    const open = (opts = {}) => {
        if (!opts._internalSwitch && window.VipEngine && typeof window.VipEngine.checkAndConsumeDailyQuota === 'function') {
            if (!window.VipEngine.checkAndConsumeDailyQuota('voiceTutor', 'voice_tutor')) return;
        }
        const cfg = getLangConfig();
        const prefs = loadPrefs();
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();

        const scenarioId = opts.scenario || 'cafe';
        const scenario = SCENARIOS.find(s => s.id === scenarioId) || SCENARIOS[0];
        const classTopic = opts.classTopic || null;

        _turnToken++;
        clearTimers();
        stopSpeech();
        stopListening();
        _showBoardHistory = false;

        const firstTurn = scenario.turns[0];
        const persona = PERSONAS[prefs.persona];
        const introText = classTopic
            ? (cfg.targetIsEnglish
                ? `Welcome from Classroom! Let's speak out loud about: "${classTopic}". Say anything or tap a hint!`
                : `Dobrodošao/la iz Učionice! Hajde da pričamo naglas o temi: „${classTopic}“. Kaži nešto na srpskom!`)
            : (cfg.targetIsEnglish ? firstTurn.teacherEn : firstTurn.teacherSr);

        const introSub = classTopic
            ? (cfg.targetIsEnglish
                ? `Tema iz Učionice: ${classTopic}`
                : `Classroom Topic: ${classTopic}`)
            : (cfg.targetIsEnglish ? firstTurn.teacherSr : firstTurn.teacherEn);

        const initBoard = classTopic
            ? {
                title: `🏫 ${classTopic}`,
                phrase: cfg.targetIsEnglish ? 'How do you say this today?' : 'Danas vežbamo ovu lekciju naglas!',
                translation: cfg.targetIsEnglish ? 'Kako se ovo kaže danas?' : "Today we practice this lesson aloud!",
                note: cfg.isSrUi ? 'Govori naglas — profesor će pisati ključne fraze na tablu!' : 'Speak aloud — the teacher writes key phrases onto the chalkboard!'
            }
            : {
                title: firstTurn.boardTitle,
                phrase: firstTurn.boardPhrase,
                translation: firstTurn.boardTranslation,
                note: firstTurn.grammarNote
            };

        _session = {
            scenario,
            classTopic,
            turnIdx: 0,
            turnsDone: 0,
            xpEarned: 0,
            phase: 'speaking', // 'idle' | 'speaking' | 'listening' | 'thinking'
            interim: '',
            hints: cfg.targetIsEnglish ? (firstTurn.hintsEn || []) : (firstTurn.hintsSr || []),
            currentBoard: initBoard,
            boardHistory: [{ ...initBoard }],
            messages: [
                {
                    role: 'teacher',
                    persona: persona.id,
                    text: introText,
                    subtitle: introSub,
                    correction: null
                }
            ]
        };

        const overlay = document.getElementById('voice-tutor-modal');
        if (overlay) {
            overlay.classList.remove('hidden');
            overlay.classList.add('flex');
        }

        renderModal();
        animateChalkboard(initBoard, false);

        const myToken = _turnToken;
        speakText(introText, {
            token: myToken,
            onDone: () => {
                if (!_session || myToken !== _turnToken) return;
                if (loadPrefs().autoListen && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
                    startListening();
                } else {
                    _session.phase = 'idle';
                    updateStatusUI();
                }
            }
        });
    };

    const close = () => {
        _turnToken++;
        clearTimers();
        stopSpeech();
        stopListening();
        _session = null;
        const overlay = document.getElementById('voice-tutor-modal');
        if (overlay) {
            overlay.classList.add('hidden');
            overlay.classList.remove('flex');
        }
    };

    const submitUserSpeech = async (rawText) => {
        const text = String(rawText || '').trim();
        if (!text || !_session) return;

        const cfg = getLangConfig();
        const prefs = loadPrefs();
        const persona = PERSONAS[prefs.persona];
        const myToken = ++_turnToken;

        stopSpeech();
        stopListening();

        _session.messages.push({ role: 'student', text });
        _session.phase = 'thinking';
        _session.interim = '';
        _session.turnsDone++;

        // Award +5 XP atomically for active spoken/interactive turn
        _session.xpEarned += 5;
        const st = getAppState();
        if (st) {
            st.xp = (st.xp || 0) + 5;
            st.dailyXP = (st.dailyXP || 0) + 5;
            const today = new Date().toISOString().split('T')[0];
            if (!st.history) st.history = {};
            if (!st.history[today]) st.history[today] = { xp: 0, lessons: 0 };
            st.history[today].xp += 5;
            if (window.LeagueEngine && typeof window.LeagueEngine.recordUserXp === 'function') {
                window.LeagueEngine.recordUserXp(5);
            }
            if (window.app && window.app.saveStats) window.app.saveStats();
            if (window.app && window.app.updateStatsUI) window.app.updateStatsUI();
        }

        renderModal();

        let reply = await callGeminiTutor(text, cfg);
        if (!_session || myToken !== _turnToken) return;

        if (!reply) {
            reply = evaluateOfflineReply(text, _session.scenario, _session.turnIdx, cfg);
            _session.turnIdx = reply.nextTurnIdx;
        } else {
            _session.turnIdx++;
        }

        if (reply.completedRound && window.app && window.app.fireConfetti) {
            window.app.fireConfetti();
        }

        _session.hints = reply.hints || [];
        _session.messages.push({
            role: 'teacher',
            persona: persona.id,
            text: reply.speak,
            subtitle: reply.speakSubtitle || '',
            correction: reply.correction || null
        });

        const nextBoard = {
            title: reply.boardTitle || `✍️ ${cfg.isSrUi ? _session.scenario.nameSr : _session.scenario.nameEn}`,
            phrase: reply.boardPhrase || '',
            translation: reply.boardTranslation || '',
            note: reply.grammarNote || reply.correction || ''
        };
        _session.phase = 'speaking';
        renderModal();
        animateChalkboard(nextBoard, false);

        speakText(reply.speak, {
            token: myToken,
            onDone: () => {
                if (!_session || myToken !== _turnToken) return;
                if (loadPrefs().autoListen && (window.SpeechRecognition || window.webkitSpeechRecognition)) {
                    startListening();
                } else {
                    _session.phase = 'idle';
                    updateStatusUI();
                }
            }
        });
    };

    const submitInputText = () => {
        const input = document.getElementById('vt-text-input');
        if (!input) return;
        const val = input.value.trim();
        if (!val) return;
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();
        input.value = '';
        submitUserSpeech(val);
    };

    const useHintChip = (idx) => {
        if (!_session || !_session.hints || !_session.hints[idx]) return;
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();
        const phrase = _session.hints[idx];
        submitUserSpeech(phrase);
    };

    const previewHintChip = (idx, ev) => {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        if (!_session || !_session.hints || !_session.hints[idx]) return;
        const cfg = getLangConfig();
        speakText(_session.hints[idx], { lang: cfg.aiTtsLang, rate: 0.75 });
    };

    const speakBoardWord = (word) => {
        if (!word) return;
        const cfg = getLangConfig();
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();
        speakText(word, { lang: cfg.aiTtsLang, rate: 0.75 });
    };

    const speakBoardPhrase = () => {
        if (!_session || !_session.currentBoard || !_session.currentBoard.phrase) return;
        const cfg = getLangConfig();
        if (window.app && window.app.unlockAudioContext) window.app.unlockAudioContext();
        speakText(_session.currentBoard.phrase, { lang: cfg.aiTtsLang, rate: loadPrefs().slowSpeech ? 0.75 : 1.0 });
    };

    const saveBoardToFlashcards = () => {
        if (!_session || !_session.currentBoard || !_session.currentBoard.phrase) return;
        const cfg = getLangConfig();
        const b = _session.currentBoard;
        const st = getAppState();
        const entryId = 'vt_' + normalizeSr(b.phrase).replace(/\s+/g, '_').slice(0, 32);

        if (st) {
            if (!st.mistakeLog) st.mistakeLog = {};
            st.mistakeLog[entryId] = {
                id: entryId,
                sr_lat: cfg.targetIsEnglish ? (b.translation || b.phrase) : b.phrase,
                en: cfg.targetIsEnglish ? b.phrase : (b.translation || b.title),
                phonetic: '',
                emoji: '🏫',
                timestamp: Date.now()
            };
            if (window.SrsEngine && typeof window.SrsEngine.recordReview === 'function') {
                try { window.SrsEngine.recordReview(entryId, true, 3); } catch (e) {}
            }
            if (window.app && window.app.saveStats) window.app.saveStats();
        }
        if (typeof TouchHaptics !== 'undefined') TouchHaptics.vibrate('correct');
        if (window.app && window.app.showToast) {
            window.app.showToast(
                cfg.isSrUi ? `⭐ Sačuvano u Fleškartice: "${b.phrase}"` : `⭐ Saved to Flashcards: "${b.phrase}"`,
                'success'
            );
        }
    };

    const clearBoard = () => {
        if (!_session) return;
        const cfg = getLangConfig();
        _session.currentBoard = {
            title: cfg.isSrUi ? '🧹 Čista Tabla' : '🧹 Fresh Chalkboard',
            phrase: cfg.isSrUi ? 'Spreman sam za novo pitanje!' : 'Ready for your next sentence!',
            translation: '',
            note: ''
        };
        renderBoardImmediate(_session.currentBoard);
    };

    const toggleBoardHistory = () => {
        _showBoardHistory = !_showBoardHistory;
        renderModal();
    };

    // ─── TOGGLES & SWITCHERS ────────────────────────────────────────
    const setPersona = (id) => {
        if (!PERSONAS[id]) return;
        const prefs = loadPrefs();
        prefs.persona = id;
        savePrefs();
        if (_session) {
            open({ scenario: _session.scenario.id, classTopic: _session.classTopic, _internalSwitch: true });
        }
    };

    const setScenario = (id) => {
        if (!SCENARIOS.find(s => s.id === id)) return;
        open({ scenario: id, _internalSwitch: true });
    };

    const toggleAutoListen = () => {
        const prefs = loadPrefs();
        prefs.autoListen = !prefs.autoListen;
        savePrefs();
        renderModal();
    };

    const toggleSlowSpeech = () => {
        const prefs = loadPrefs();
        prefs.slowSpeech = !prefs.slowSpeech;
        savePrefs();
        renderModal();
    };

    const toggleKeyboard = () => {
        _showKeyboard = !_showKeyboard;
        renderModal();
    };

    const replayLastTeacher = () => {
        if (!_session || !_session.messages.length) return;
        const lastTeacher = [..._session.messages].reverse().find(m => m.role === 'teacher');
        if (!lastTeacher) return;
        const myToken = ++_turnToken;
        _session.phase = 'speaking';
        updateStatusUI();
        speakText(lastTeacher.text, {
            token: myToken,
            onDone: () => {
                if (!_session || myToken !== _turnToken) return;
                _session.phase = 'idle';
                updateStatusUI();
            }
        });
    };

    // ─── STATUS & MODAL RENDERERS ───────────────────────────────────
    const updateStatusUI = () => {
        if (!_session) return;
        const cfg = getLangConfig();
        const badgeEl = document.getElementById('vt-status-label');
        const waveEl = document.getElementById('vt-waveform');
        const micBtn = document.getElementById('vt-mic-btn');
        if (!badgeEl || !waveEl || !micBtn) return;

        const p = _session.phase;
        if (p === 'speaking') {
            badgeEl.textContent = cfg.isSrUi ? '🔊 Profesor govori & piše na tablu...' : '🔊 Teacher speaking & writing on board...';
            badgeEl.className = 'text-[11px] font-black text-blue-600 dark:text-blue-400';
            waveEl.className = 'flex items-center justify-center gap-1 h-5 text-blue-500 animate-pulse';
            micBtn.className = 'w-14 h-14 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white text-2xl shadow-lg flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0';
            micBtn.textContent = '🎙️';
        } else if (p === 'listening') {
            badgeEl.textContent = cfg.isSrUi ? '🎙️ Tvoj red! Govori sada...' : '🎙️ Your turn! Speak now...';
            badgeEl.className = 'text-[11px] font-black text-rose-600 dark:text-rose-400 animate-pulse';
            waveEl.className = 'flex items-center justify-center gap-1 h-5 text-rose-500 animate-bounce';
            micBtn.className = 'w-14 h-14 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-2xl shadow-lg ring-4 ring-rose-300 dark:ring-rose-800 animate-pulse flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0';
            micBtn.textContent = '⏹️';
        } else if (p === 'thinking') {
            badgeEl.textContent = cfg.isSrUi ? '💭 Profesor razmišlja...' : '💭 Teacher is thinking...';
            badgeEl.className = 'text-[11px] font-black text-amber-600 dark:text-amber-400';
            waveEl.className = 'flex items-center justify-center gap-1 h-5 text-amber-500 animate-pulse';
            micBtn.className = 'w-14 h-14 rounded-full bg-slate-400 text-white text-2xl shadow-md flex items-center justify-center opacity-70 cursor-wait shrink-0';
            micBtn.textContent = '⏳';
        } else {
            badgeEl.textContent = cfg.isSrUi ? '👆 Dodirni mikrofon da odgovoriš' : '👆 Tap mic to speak your reply';
            badgeEl.className = 'text-[11px] font-black text-emerald-600 dark:text-emerald-400';
            waveEl.className = 'flex items-center justify-center gap-1 h-5 text-slate-300 dark:text-slate-600';
            micBtn.className = 'w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 hover:brightness-105 text-white text-2xl shadow-lg flex items-center justify-center active:scale-95 transition-all cursor-pointer shrink-0';
            micBtn.textContent = '🎙️';
        }
    };

    const renderModal = () => {
        const container = document.getElementById('voice-tutor-body');
        if (!container || !_session) return;

        const cfg = getLangConfig();
        const prefs = loadPrefs();
        const persona = PERSONAS[prefs.persona];
        const hasKey = !!getEffectiveApiKey();
        const isOnline = typeof navigator === 'undefined' || navigator.onLine !== false;
        const aiOnline = hasKey && isOnline;
        const board = _session.currentBoard || {};
        const lastMsgs = (_session.messages || []).slice(-4);

        const scenarioPills = SCENARIOS.map(s => {
            const active = _session.scenario.id === s.id;
            return `<button type="button" onclick="VoiceTutor.setScenario('${s.id}')" class="px-2.5 py-1 rounded-full text-[11px] font-black shrink-0 border transition-all cursor-pointer ${active ? 'bg-indigo-600 border-indigo-500 text-white shadow-sm' : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-400'}">${s.emoji} ${esc(cfg.isSrUi ? s.nameSr : s.nameEn)}</button>`;
        }).join('');

        const hintsHtml = (_session.hints || []).length > 0 ? `
            <div class="flex flex-wrap gap-1.5 justify-center">
                ${_session.hints.map((h, i) => `
                    <div class="inline-flex items-center rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700/70 overflow-hidden shadow-xs max-w-full">
                        <button type="button" onclick="VoiceTutor.previewHintChip(${i}, event)" title="Listen" class="px-2 py-1 text-[11px] bg-amber-100/80 dark:bg-amber-900/60 hover:bg-amber-200 cursor-pointer">🔊</button>
                        <button type="button" onclick="VoiceTutor.useHintChip(${i})" class="px-2.5 py-1 text-[11px] font-bold text-amber-900 dark:text-amber-100 hover:bg-amber-100/60 dark:hover:bg-amber-900/40 truncate max-w-[220px] cursor-pointer">💡 ${esc(h)}</button>
                    </div>`).join('')}
            </div>` : '';

        const boardHistoryHtml = (_showBoardHistory && (_session.boardHistory || []).length > 0) ? `
            <div class="mt-2 pt-2 border-t border-emerald-700/50 space-y-1.5 max-h-28 overflow-y-auto">
                <p class="text-[9px] font-black text-emerald-300 uppercase tracking-wider">📜 ${cfg.isSrUi ? 'Ranije zapisano na tabli:' : 'Earlier Chalkboard Notes:'}</p>
                ${_session.boardHistory.map(bh => `
                    <div class="flex items-center justify-between gap-2 bg-emerald-950/50 rounded-lg px-2 py-1">
                        <span class="text-[11px] font-bold text-white truncate">${esc(bh.phrase)}</span>
                        <button type="button" onclick="VoiceTutor.speakBoardWord('${esc(bh.phrase)}')" class="text-[11px] text-emerald-200 shrink-0 cursor-pointer">🔊</button>
                    </div>`).join('')}
            </div>` : '';

        const hasVip = !!(window.VipEngine && typeof window.VipEngine.hasVipAccess === 'function' && window.VipEngine.hasVipAccess());
        const vtLeft = (window.VipEngine && typeof window.VipEngine.getRemainingQuota === 'function') ? window.VipEngine.getRemainingQuota('voiceTutor') : 2;
        const vipStatusChip = hasVip
            ? `<span class="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-400/25 text-amber-700 dark:text-amber-300 border border-amber-400/40">👑 VIP ∞</span>`
            : `<button type="button" onclick="VoiceTutor.close(); if(window.VipEngine) VipEngine.openPaywall('voice_tutor');" class="px-2 py-0.5 rounded-full text-[9px] font-black bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 cursor-pointer">🎙️ ${vtLeft}/2</button>`;

        container.innerHTML = `
            <!-- Scenario Selector & Mode Status -->
            <div class="flex items-center justify-between gap-2 mb-2">
                <div class="flex items-center gap-1">
                    ${Object.values(PERSONAS).map(p => `
                        <button type="button" onclick="VoiceTutor.setPersona('${p.id}')" class="px-2 py-1 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${prefs.persona === p.id ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-400 text-blue-700 dark:text-blue-200' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'}">${p.emoji} ${esc(p.name.split(' ')[1])}</button>`).join('')}
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    ${vipStatusChip}
                    <span class="px-2 py-0.5 rounded-full text-[9px] font-black ${aiOnline ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}">${aiOnline ? '🤖 Live AI' : '📚 Guided Offline'}</span>
                    ${!hasKey ? `<button type="button" onclick="VoiceTutor.close(); if(window.app&&window.app.openApiKeyModal) window.app.openApiKeyModal();" class="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-200 text-[9px] font-black cursor-pointer">🔑 AI</button>` : ''}
                </div>
            </div>

            <!-- Horizontal Scenario Pills -->
            <div class="flex gap-1.5 overflow-x-auto pb-2 mb-2 no-scrollbar">${scenarioPills}</div>

            <!-- LIVE INTERACTIVE TEACHER CHALKBOARD ("TABLA") -->
            <div class="rounded-2xl bg-gradient-to-b from-[#1a3a2c] to-[#11271e] border-4 border-[#8b5e34] dark:border-[#6b4423] p-3 shadow-lg mb-3 relative">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                    <div class="flex items-center gap-1.5 min-w-0">
                        <span class="text-xs">🟩</span>
                        <span id="vt-board-title" class="text-[10px] font-black text-emerald-200 uppercase tracking-wider truncate">${esc(board.title || '')}</span>
                        <span id="vt-board-typing" class="hidden text-[9px] font-bold text-amber-300 animate-pulse shrink-0">✍️...</span>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                        <button type="button" onclick="VoiceTutor.speakBoardPhrase()" title="Speak Phrase" class="w-6 h-6 rounded-md bg-emerald-900/70 hover:bg-emerald-800 text-white text-xs flex items-center justify-center cursor-pointer">🔊</button>
                        <button type="button" onclick="VoiceTutor.saveBoardToFlashcards()" title="Save to Flashcards" class="px-1.5 h-6 rounded-md bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/40 text-amber-200 text-[10px] font-black flex items-center justify-center cursor-pointer">⭐</button>
                        <button type="button" onclick="VoiceTutor.toggleBoardHistory()" title="Chalkboard History" class="w-6 h-6 rounded-md bg-emerald-900/70 hover:bg-emerald-800 text-emerald-200 text-xs flex items-center justify-center cursor-pointer">📜</button>
                        <button type="button" onclick="VoiceTutor.clearBoard()" title="Erase Board" class="w-6 h-6 rounded-md bg-emerald-900/70 hover:bg-emerald-800 text-emerald-200 text-xs flex items-center justify-center cursor-pointer">🧹</button>
                    </div>
                </div>

                <div onclick="VoiceTutor.speakBoardPhrase()" class="cursor-pointer py-1">
                    <p id="vt-board-phrase" class="text-lg sm:text-xl font-black text-white leading-snug tracking-wide drop-shadow-sm break-words">${esc(board.phrase || '')}</p>
                    <p id="vt-board-trans" class="text-xs font-semibold text-emerald-200/90 mt-0.5 break-words">${esc(board.translation || '')}</p>
                </div>

                <div id="vt-board-chips" class="flex flex-wrap gap-1 mt-2">${buildWordChipsHtml(board.phrase || '')}</div>

                <div class="mt-2 bg-amber-400/15 border border-amber-300/35 rounded-xl px-2.5 py-1.5" style="display:${board.note ? 'block' : 'none'}">
                    <p id="vt-board-note" class="text-[11px] font-bold text-amber-200 leading-snug">✍️ ${esc(board.note || '')}</p>
                </div>
                ${boardHistoryHtml}
            </div>

            <!-- Live Conversation Feed -->
            <div id="vt-chat-feed" class="flex-1 min-h-[120px] max-h-[210px] overflow-y-auto space-y-2 mb-3 pr-1">
                ${lastMsgs.map(m => m.role === 'teacher' ? `
                    <div class="flex flex-col items-start">
                        ${m.correction ? `<div class="mb-1 px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-900/50 border border-amber-300 dark:border-amber-700 text-[10px] font-bold text-amber-900 dark:text-amber-100">💡 ${esc(m.correction)}</div>` : ''}
                        <div class="flex items-start gap-2 max-w-[92%]">
                            <div class="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-sm shrink-0">${persona.emoji}</div>
                            <div class="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl rounded-tl-sm px-3 py-2 text-left">
                                <p class="text-xs font-black text-slate-800 dark:text-white leading-snug">${esc(m.text)}</p>
                                ${m.subtitle ? `<p class="text-[10px] font-medium text-slate-400 mt-0.5">${esc(m.subtitle)}</p>` : ''}
                            </div>
                        </div>
                    </div>` : `
                    <div class="flex justify-end">
                        <div class="max-w-[85%] bg-blue-500 text-white rounded-2xl rounded-tr-sm px-3 py-1.5 text-xs font-bold shadow-sm">${esc(m.text)}</div>
                    </div>`).join('')}
            </div>

            <!-- Hint Chips -->
            ${hintsHtml ? `<div class="mb-2.5">${hintsHtml}</div>` : ''}

            <!-- Live Waveform + Walkie-Talkie Controls -->
            <div class="bg-slate-50 dark:bg-slate-900/70 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-2.5 space-y-2">
                <div class="flex items-center justify-between gap-2 px-1">
                    <div class="min-w-0 flex-1">
                        <p id="vt-status-label" class="text-[11px] font-black text-blue-600"></p>
                        <p id="vt-interim-text" class="text-[10px] font-bold text-slate-400 truncate">${_session.interim ? `🎙️ "${esc(_session.interim)}"` : (cfg.isSrUi ? `Poeni sesije: +${_session.xpEarned} XP` : `Session reward: +${_session.xpEarned} XP`)}</p>
                    </div>
                    <div id="vt-waveform" class="flex items-center justify-center gap-1 h-5">
                        <span class="w-1 h-2.5 bg-current rounded-full"></span>
                        <span class="w-1 h-4 bg-current rounded-full"></span>
                        <span class="w-1 h-3 bg-current rounded-full"></span>
                        <span class="w-1 h-5 bg-current rounded-full"></span>
                        <span class="w-1 h-2.5 bg-current rounded-full"></span>
                    </div>
                </div>

                <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1">
                        <button type="button" onclick="VoiceTutor.toggleSlowSpeech()" class="px-2 py-1.5 rounded-xl text-[10px] font-black border cursor-pointer ${prefs.slowSpeech ? 'bg-amber-100 border-amber-400 text-amber-800 dark:bg-amber-900/50 dark:text-amber-200' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${prefs.slowSpeech ? '🐢 0.75x' : '🐇 1.0x'}</button>
                        <button type="button" onclick="VoiceTutor.toggleAutoListen()" class="px-2 py-1.5 rounded-xl text-[10px] font-black border cursor-pointer ${prefs.autoListen ? 'bg-emerald-100 border-emerald-400 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">${prefs.autoListen ? '🔁 Auto' : '👆 Manual'}</button>
                    </div>

                    <button id="vt-mic-btn" type="button" onclick="VoiceTutor.toggleMic()" aria-label="Voice Microphone" class="w-14 h-14 rounded-full bg-indigo-500 text-white text-2xl shadow-lg flex items-center justify-center shrink-0 cursor-pointer">🎙️</button>

                    <div class="flex items-center gap-1">
                        <button type="button" onclick="VoiceTutor.replayLastTeacher()" title="Replay Teacher" class="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm flex items-center justify-center cursor-pointer">🔊</button>
                        <button type="button" onclick="VoiceTutor.toggleKeyboard()" title="Type Reply" class="w-9 h-9 rounded-xl border text-sm flex items-center justify-center cursor-pointer ${_showKeyboard ? 'bg-blue-500 border-blue-500 text-white' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">⌨️</button>
                    </div>
                </div>

                ${_showKeyboard ? `
                <div class="flex gap-1.5 pt-1">
                    <input id="vt-text-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off"
                           onkeydown="if(event.key==='Enter') VoiceTutor.submitInputText()"
                           placeholder="${cfg.targetIsEnglish ? 'Type in English...' : 'Napiši odgovor na srpskom...'}"
                           class="flex-1 min-w-0 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 dark:text-white outline-none focus:border-blue-500">
                    <button type="button" onclick="VoiceTutor.submitInputText()" class="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs uppercase cursor-pointer">➤</button>
                </div>` : ''}
            </div>
        `;

        updateStatusUI();
        const feedEl = document.getElementById('vt-chat-feed');
        if (feedEl) feedEl.scrollTop = feedEl.scrollHeight;
    };

    window.VoiceTutor = {
        open,
        close,
        toggleMic,
        submitUserSpeech,
        submitInputText,
        useHintChip,
        previewHintChip,
        speakBoardWord,
        speakBoardPhrase,
        saveBoardToFlashcards,
        clearBoard,
        toggleBoardHistory,
        setPersona,
        setScenario,
        toggleAutoListen,
        toggleSlowSpeech,
        toggleKeyboard,
        replayLastTeacher,
        evaluateOfflineReply,
        PERSONAS,
        SCENARIOS,
        getSession: () => _session,
        getPrefs: loadPrefs
    };
})();
