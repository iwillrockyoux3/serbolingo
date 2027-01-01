# 📌 SerboLingo — Master Upcoming Tasks & Reminders

> [!IMPORTANT]
> This document tracks all agreed upcoming features, content expansions, and deployment steps ready to be built in our next sessions.
>
> ### 🗺️ The Strategic Roadmap & The 3 Big Finales:
> - **Current Milestone (Small Features & Culture)**: Live AI Visual Lens, Custom Decks, PWA Shortcuts, Accent Pitch Matcher, and Priority 50 (Serbian Customs, Etiquette & Gastronomy).
> - **The 3 Big Finales**:
>   - 🌐 **Big Finale 1**: Free Cloud Real-Time Multiplayer, WebRTC & Forum Sync (Priority 21 & 43).
>   - 📖 **Big Finale 2**: 15,000 Words & Sentences — Full CEFR C2 Complete Master Curriculum (Priority 1).
>   - 🌍 **Big Finale 3**: The Global Polyglot Ecosystem — "Svet Jezika" across all world languages (Priority 48).
> - **Deployment & Growth**: Capacitor Native Android APK / Google Play Store Release (Priority 20) & Zero-Dollar Organic Launch Playbook (Priority 51).

## 📊 🏆 Industry Benchmark & Curriculum Scale Goals
**Objective**: Match or surpass the world's leading language apps in vocabulary count, lesson depth, and real-world practical phrases specifically for the **Serbian ↔ English** pair.

**Competitor Curriculum Benchmarks:**
- **Duolingo**: 
  - *Scale*: 2,000 to 3,000 unique words per full language track.
  - *Depth*: Hundreds of bite-sized levels taking users up to CEFR A2 level.
- **Babbel**:
  - *Scale*: 3,000 to 6,300 words and phrases across 30 to 80 units.
  - *Depth*: Structured grammar lessons taking learners to solid B1/B2 intermediate fluency.
- **Rosetta Stone**:
  - *Scale*: 20 units with 4 core lessons + immersive audio companion and storytelling.
  - *Depth*: Heavy focus on intuitive sentence context rather than raw memorization.
- **Memrise**:
  - *Scale*: 70+ lessons with 8,000+ words/phrases (and expanded flashcard decks over 15,000+ entries).
- **LingoDeer & Busuu**:
  - *Scale*: Comprehensive grammar guidebooks, stroke order / script tracing, and native dialogue review.
- **FluentU & LingQ**:
  - *Scale*: Real-world internet media immersion (videos, news, blogs, and infographics).

## 🎯 SerboLingo Target Standards (Beginner to Professional):
- [ ] **Full Bidirectional Fluency**:
  - 🇷🇸 ➡️ 🇬🇧 **Serbian to English Track**: Complete course taking native Serbian speakers from zero English to fluent/professional business & technical English.
  - 🇬🇧 ➡️ 🇷🇸 **English to Serbian Track**: Complete course taking English speakers from zero Serbian to fluent/professional Serbian (mastering Cyrillic, Latin, and all 7 cases).
- [ ] **CEFR Spectrum Coverage (Beginner to Professional)**:
  - **A1/A2 (Beginner & Elementary)**: Basics, alphabet, numbers, everyday survival vocabulary, simple present tense.
  - **B1/B2 (Intermediate & Independent)**: Past & future tenses, all 7 cases (Padeži), travel, culture, social life, conversational fluency.
  - **C1/C2 (Advanced & Professional)**: Business terminology, professional writing, formal speech, idioms, legal & medical vocabulary, advanced nuance and debates.
- [ ] **Massive Vocabulary Database Pool**: 5,000 to 10,000+ rich bilingual entries with audio, gender, phonetic guides, and contextual sentences.
- [ ] **Comprehensive Lesson Path**: 60 to 100+ Skill Tree modules ensuring users have more than enough content to reach true mastery without hitting a wall.

---

## ✅ Completed Core Infrastructure (DONE)
- [x] Massive Dictionary Engine (IndexedDB / SQLite): IndexedDB implemented in db.js. Dictionary loads from seed-data.js.
- [x] ⭐ Add to Flashcards from Omni-Bar: Star button on search results saves words to SRS deck via state.mistakeLog.

---

## 📚 Priority 1: Massive Vocabulary Database Expansion
- [ ] **Thousands of Categorized Words (seed-data.js & IndexedDB)**:
  - Expand database to reach **15,000+ words and phrases** (massive scaling goal).
  - **Vocabulary Staged Milestones & Multi-Language Scaling Target**:
    - [x] **Milestone 1**: ~3,000 core words & 6,000+ bilingual sentences (A1-B1 foundations) — ✅ DONE.
    - [x] **Milestone 2**: 5,000 words & phrases threshold (B2 working fluency) — ✅ DONE (5,031 words & phrases cataloged with 100% Cyrillic/Latin script parity, phonetics, and bilingual sentences across 20 specialized topics).
    - [ ] **Milestone 3 (Ultimate Goal)**: 15,000+ words, idioms, and sentences per language pack (~5-6 MB IndexedDB per language) for full C2 Native Mastery grade across any supported language.
- [x] Comprehensive parts of speech: Nouns, Verbs, Adjectives, Adverbs, Common Phrases & Idioms. (DONE - seed-data.js has all POS)
- [x] Include phonetic pronunciation helpers, grammatical gender flags, and usage examples. (DONE - every entry has phonetic, pos, example_en, example_sr)
- [x] **Omni-Bar "Fuzzy Search" & Typo Tolerance (DONE)**:
  - [x] **Space-optimized Levenshtein Distance & Phonetic Normalization (DONE)**: Unified phonetic matching (y <-> j, w <-> v, bald Latin, diacritics) and 1-character typo tolerance across Omni-Bar search and lesson questions/fill-in-the-blank with gentle "Tačno sa greškom!" guidance.
  - [x] **Solid High-Contrast Suggestion Banner (DONE)**: Solid, non-transparent "💡 Da li ste mislili / Did you mean: [Predlog]?" interactive suggestion banner when typing errors are made (e.g. typing "yabuka" auto-matches and suggests "jabuka").
- [x] **Phase 2: Multi-Answer Grading, Context Hints & Polysemy Patch (DONE)**:
  - [x] **Unified `evaluateAcceptedAnswer` Pipeline**: 3 helper methods (`getContextHintHtml`, `getAcceptedAnswers`, `evaluateAcceptedAnswer`) in `app.js` handling exact → phonetic → fuzzy matching across all 12 question types.
  - [x] **Context Hint Rendering**: Amber 💡 pill displayed on polysemic words across speaking, fill_blank, word_order, hangman, picture_choice, listening, and MCQ question types.
  - [x] **Polysemy Data Patch**: 116 seed-data entries enriched with `accepted_en`/`accepted_sr` alternates and `context_hint` disambiguation (107 entries with accepted fields, 71 with context hints). 41 basics-data entries already had accepted fields (19 with context hints).
  - [x] **Cross-File Conflict Resolution**: 44 conflicts identified and resolved (e.g., `sto` = table/hundred, `težak` = difficult/heavy, `žena` = woman/wife, `da` = yes/that, `nedelja` = Sunday/week, `sat` = hour/watch/clock).
  - [x] **Question Engine `_buildAccepted` Helper**: Propagates accepted alternates from word data onto all generated question objects (MCQ, fill_blank, word_order, speaking, listening, picture_choice, hangman, spelling_voice).
  - [x] **Typo Feedback Upgrade**: Checks ALL accepted alternates before flagging a typo; shows matched alternate in feedback (e.g., `("heavy" · i "difficult")`).

## ✅ Priority 2: Giant Skill Tree Expansion
- [x] Sprawling Tree Structure (skill-tree.js): Expanded to 82 multi-unit nodes covering Beginner to Advanced mastery, including Travel, Business, Dating, Tenses, and all 7 Cases.
## ✅ Priority 3: Štampana i Pisana Slova (Printed vs. Cursive Script) (DONE)
- [x] **Dual Script & Cursive Support**: App features full 1-to-1 script parity (Latinica and Ćirilica) with cursive display overlays in the Alphabet Hub and lesson whiteboards.
- [x] **Dedicated Alphabet Lessons**: 30 Cyrillic and 30 Latin letters fully mapped with audio pronunciation, example words, and cursive comparisons.

## ✅ Priority 4: Cyrillic Script Handwriting & Finger Tracing (DONE)
- [x] **Interactive Canvas Whiteboard**: Built-in touch/mouse <canvas id="drawing-canvas"> with ruled guides, clear canvas, cursive stroke-matching preview, and self-grading feedback.

## ✅ Priority 5: Unit "Cheat Sheet" Grammar Notes (LingoDeer-Style)
- [x] Bite-Sized Grammar Guides: A quick "Guidebook / Tips" tab attached to each Skill Tree node via guideHtml. Visual charts breaking down grammatical shifts in simple explanations before lessons start.

## ✅ Priority 6: The Mistake Vault ("Moje Greške" / Smart Error Review) (DONE)
- [x] **1-Click Mistake Clearing**: Automatically captures any question or word answered incorrectly in lessons, skill tree, or minigames. Dedicated "Mistakes" review screen with SRS prioritization to clear weaknesses permanently.
- [x] **True SRS Algorithm (SuperMemo-2) (DONE)**:
  - [x] **Mathematical SM-2 Algorithm**: Implemented across all modules with repetition tracking, ease factors (EF 1.3 - 3.0), and interval spacing (1 day, 3 days, 7 days, 14 days, 30+ days).
  - [x] **Universal Review Hook**: Automatically updates both `state.srsData` and `state.mistakeLog` across standard lessons, practice, and Arcade Slang.
  - [x] **Due-Date Prioritization**: Mistake review lessons and Mistake Vault prioritize cards due today (`nextReview <= todayStr`) before memory decays.
  - [x] **Mistake Vault 2.0**: Live SRS metrics dashboard (Due Today, Average Retention %, Mastered Count), 4 filter tabs (Sve, 🔴 Za Danas, 🟡 U toku, 🟢 Savladano), dynamic retention progress bars (0-100%), and 1-tap audio pronunciation.

## ✅ Priority 7: Streak Freeze & Daily Quests Shop (DONE)
- [x] **Gamification Expansion**:
  - [x] **Streak Freeze (Štit za Niz)**: Purchase shields with XP in Shop modal; automatically protects user streak if a day is missed.
  - [x] **Daily Quests (Dnevne Misije)**: 3 daily missions generated from dynamic quest pool with progress bars, rewards (+10-20 XP), and Mystery Chest all-complete celebration.
  - [x] **In-App XP Shop (#shop-modal)**: Spend earned XP on Streak Freezes (200 XP), Double XP 1h (150 XP), Heart Refills (100 XP), and Mystery Chest rolls (300 XP).

## ✅ Priority 8: Istraži / Web & Media Learning Hub (Pop Culture & 3-Tab Explorer) (DONE)
<div style="color:#888">

- [x] <span style="color:#888">Dedicated External Learning Search Engine: Search any Serbian/English topic. Categorized into 3 Interactive Tabs: 🎬 Video Tab (embedded YouTube lessons), 🖼️ Pictures / Infographics Tab (grammar charts, case tables), 📄 Text & Articles Tab (Serbian news, blog posts, reading passages with tap-to-translate).</span>
- [x] <span style="color:#888">**🍿 Pop Culture & Entertainment Immersion (DONE)**:</span>
  - <span style="color:#888">[x] 🎨 **Crtaći & Anime (Serbian Dubbed Cartoons & Anime)**: SpongeBob and Peppa Pig with clear Serbian cartoon voice acting in `explore-hub.js` and SerboReels.</span>
  - <span style="color:#888">[x] 🍿 **Kultne Scene (Iconic Yugoslav & Serbian Cinema)**: Scenes from "Ko to tamo peva", "Maratonci", "Munje", and "Južni vetar" with dual-language subtitles.</span>
  - <span style="color:#888">[x] 📖 **Stripovi & Comics**: Interactive Balkan comic panels (Alan Ford "Ko leti vredi", Zagor) with tap-to-translate dialogue bubbles in Articles.</span>
  - <span style="color:#888">[x] 🎬 **Serijske Drame (TV Show Clips)**: Real conversational drama and comedic dialogue clips ("Otvorena Vrata", "Bolji Život").</span>

</div>

## ✅ Priority 9: Bilingual Karaoke Reader (Karaoke Mode #1: Dual-Text & Audio)
- [x] LingQ & Beelinguapp Style Dual Reader: Serbian folk tales, short modern stories, and cultural news with synchronized side-by-side English translations. Karaoke text highlighting matching the spoken audio. Tap any individual word to see definition, case, gender, and save to flashcards.
## ✅ Priority 10: Muzika & Tekstovi (Karaoke Modes #2 & #3: Music & Live Singing)
- [x] Karaoke Mode #2 — Song Lyrics Rhythm Trainer: Learn language through classic Serbian rock (Bajaga, Riblja Čorba, Bijelo Dugme), pop (Zdravko Čolić), and traditional folk classics (Tamo Daleko). Interactive lyrics trainer: fill in missing lyric blocks in real-time as the song plays.
- [x] Karaoke Mode #3 — Live Sing-Along Microphone Scoring (Karaoke Bar Mode): Full sing-along mode with Web Speech API and Web Audio analyzer to grade Serbian pronunciation, pitch accuracy, and rhythm, awarding stars and XP!
- [x] **UI Wired**: 
rhythm.js script tag added to index.html. Launch tile added in Arcade grid ("Muzika & Tekstovi").

> [!NOTE] 🎵 **Industry Benchmark — MeloLingo Inspiration & Future Polish**:
> MeloLingo is a language-learning mobile app that teaches Spanish and French through short, original song-based lessons:
> - **Music & Rhythm**: Lessons pair vocabulary and phrases with catchy music tracks to help you remember words through rhythm.
> - **Interactive Lyrics**: Follow line-by-line highlighted text as the song plays, and tap any word for an instant English translation.
> - **Active Practice**: Features fill-in-the-blank lyric games, sentence rebuilding, and spoken pronunciation exercises.
> - **Progress Tracking**: Earn XP, level up, collect badges, maintain daily streaks, and save useful vocabulary into a personal phrasebook.
> *Takeaway for SerboLingo*: Our `rhythm.js` and `karaoke.js` engines already implement line-by-line synced lyrics, interactive word tapping, and sing-along scoring. Revisit this benchmark when polishing rhythm mini-lessons and when expanding into Spanish and French under Priority 48 ("Svet Jezika").
> 
> ---
> 
> 🎬 **SerboReels Bilingual Karaoke Timing & Full Dialogue Waveform Alignment (Future Polish & 100+ Videos Scaling)**:
> If SerboReels is going to be the flagship immersion feature of SerboLingo, **accuracy must be uncompromising**. Guessing or approximating timestamps on classic cinema dialogue will never feel right because the comedic genius is in the timing, the pauses, and the delivery.
> 
> **Option 1: Audio Waveform Extraction & Precision Timing Blueprint:**
> 1. **Extract Audio & Map Exact Milliseconds with Python:**
>    - Use Python right on your machine to pull the first 45 seconds of the video's audio.
>    - Map the exact millisecond start and end of every vocal burst, every word, and every dramatic pause (including the cough, the *"Pa da..."*, the bus silence, and the shouting).
> 2. **Complete the Full Scene Dialogue (0s – ~38s):**
>    - **Line 1:** *"Dobro je, samo kad izvukosmo živu glavu."*
>    - **Pause & Cough:** Accurately held without ghost lighting.
>    - **Line 2:** *"Pa da..."* followed by the dramatic glare pause.
>    - **Line 3:** *"I sad ćemo da se guramo i gazimo sve do Beograda, a ova strana slobodna!"*
>    - **Line 4:** *"Pa je l' tebi bre ne vredi govoriti da je prednja **leva** guma slaba i da će eksplodirati!?"*
>    - **Line 5:** *"A rezerve više nemamo!"*
>    - **Line 6:** *"E, to je vaš problem! Ja sam platio da sedim, izvolite nađite mi mesto!"*
> 3. **1:1 Word & Phrase Alignment:**
>    - Every Serbian phrase and its English translation will light up in exact lockstep with the actors' voices.
>    - All lines and translations will fit cleanly into the subtitle card with zero clipping and zero layout jumps.
> 
> *Context & Roadmap*: Paused so we can build the rest of the application without wasting time right now, as this feature is a big process that will eventually scale to 100+ swipable videos. Revisit and execute Option 1 once the remaining app features are completed.

## ✅ Priority 11: Interactive Stories Mode ("Serbian Stories / Priče")
- [x] Voiced Cultural Mini-Stories: Immersive dialogues and cultural tales (e.g., "A Night Out in Skadarlija", "Buying at Kalenić Pijaca", "The Lost Passport"). Native TTS audio narration with animated character bubbles. Interactive mid-story comprehension checkpoints (tap to continue, choose what happens next).
- [x] **UI Wired**: stories.js script tag added to index.html. Launch tile added in Arcade grid ("Priče").

## ✅ Priority 12: Arcade Expansion (40 Total Minigames & Modes + Solo/Bot Mode)
- [x] Solo vs. AI Bot Mode Selector: Solo Mode (Levels 1-10) and Vs. AI Bot Mode (Marko Bot, Ana Bot) with live race progress bars.
- [x] **40 Total Minigames & Interactive Modes built & wired in Arcade Grid**: Karaoke Reader, Milioner, Spojnice, Kucanje, Udari Reč, Vešala, Slagalica, Slepi Miš, Zmija, Papagaj, Prevodilac, Memorija, Graditelj Rečenica, Tačno/Netačno, Pogodi Sliku, Osmosmerka, Ukrštenica, Rečko, Baloni, Razvrstaj, Freestyle Rap, Rep Bitka, Padajuće Reči, Ruski Rulet (Lockout), Bomba, Svemirski Osvajači, Simon Kaže, Kolo Sreće, Blokovi, Iznenadna Smrt, Priče, Popuni Prazninu, Sleng & Žargon, Akcenat, Muzika & Tekstovi, Brza Trka, Dvoboj, Pijaca, Pikado, Detektiv.
- [x] **Local Trophy Cabinet ("Vitrina sa Trofejima") (DONE)**:
  - [x] **High Score & Personal Bests Tracker**: Automatically records and updates high scores across all 40 Arcade minigames (`trophy-cabinet.js`).
  - [x] **Bot Win Streak Counter**: Tracks active & all-time record win streaks against bot opponents (Marko_Bot, Ana_Bot, Ghost bots).
  - [x] **20 Tiered Achievement Medals**: Bronze 🥉, Silver 🥈, Gold 🥇, and Diamond 💎 trophies awarding +15 to +200 bonus XP upon unlock.
  - [x] **Enhanced Game Over Screen**: Instant high score badges (`🌟 NOVI LIČNI REKORD!`), trophy unlock celebration banners, bot streak counters, and 1-tap "Vitrina sa Trofejima" launcher.
  - [x] **3D Showcase Shelf Modal**: Glassmorphism room with 4 tier filter tabs, live progress bars on locked achievements, and real-time trophy counter banner in `#view-arcade`.
- [x] **"Monty Winner" Complete Victory Celebration Studio & Multimedia Flex (DONE)**:
  - [x] **Dynamic Pop-Up**: High-energy full-screen celebration modal (`#monty-winner-modal`) triggering on major Gold/Diamond trophy unlocks, League #1 podium wins, or manual studio launch ("ČESTITAMO! TI SI POBEDNIK! 🏆").
  - [x] **Multimedia Creator Studio**: Allows the winner to personalize their victory post with 4 media options (Mascot Avatar, 5-Second Selfie Video Loop with circular golden frame, Camera Selfie snapshot, or File Upload with 90° rotation and gold/retro/bw filters).
  - [x] **Audio Flex & Fanfares**: Web Audio celebratory brass trumpet fanfare, stadium cheers, TTS speech, or live microphone voice recording with instant playback.
  - [x] **Bilingual Safety Shield & Profanity Blacklist**: Real-time validation against Serbian and English profanity and hate slurs with inline UI warning, plus mandatory 18+ Community Safety Pledge before unlocking live camera/photo tools.
  - [x] **Expanded Quick-Share Social Grid Sheet**: 1-click sharing to WhatsApp, Viber, Telegram, X (Twitter), system share sheet (`navigator.share`), clipboard link copy, and 1080x1350 canvas bragging card export for Instagram Stories.
  - [x] **Month-Long Leaderboard #1 Spotlight**: Pinned #1 spot on the leaderboard for the monthly champion with an interactive `👑 MONTY #1` crown button.
  - [x] **7-Day Frequency-Capped Community Pop-Up**: Other learners see the champion's greeting once upon opening the app; closing it suppresses the pop-up for 7 days (`serbolingo_monty_popup_dismissed`), with 1-click `🚩 Prijavi` local report protection.
  - [x] **Anonymous Mode ("Anonimni Šampion 🎭")**: Optional privacy toggle masking user identity, name, avatar, and media for privacy-conscious learners.

## ✅ Priority 13: Cloze Mastery (Fill-in-the-Blank Context Engine) (DONE)
- [x] **Busuu / Clozemaster Context Trainer**: Expanded from 40 static items to 4,400+ dynamic conversational sentences directly extracted from `window.SEED_DATA` (5,031 words) with sub-millisecond memoized caching.
- [x] **14 Thematic Channels**: Dedicated study channels for Health & Medical, Business & Finance, Law & Justice, Tech, Travel & Transport, Food & Dining, Romance, Arts & Culture, Street Slang, Cases in Context, Verbs & Tenses, Nature & Science, Daily Life, and All Topics.
- [x] **100% Dual-Script Parity (Latinica & Ćirilica)**: Full Vuk Karadžić 1:1 transliteration engine with on-the-fly script toggling (`Lat / Ћир`) and cross-script answer acceptance.
- [x] **Bidirectional Learning (SR ↔ EN)**: Seamless toggle between Serbian fill-in-the-blank (`sr_to_en`) and English fill-in-the-blank (`en_to_sr`).
- [x] **Typo Tolerance & Grammatical Inflection Handling**: Stem matching recognizes case inflections (e.g. `jabuku`), accepting both inflected and base forms (`jabuka`), bald Latin, phonetic variants (`y<->j`, `w<->v`), and 1-char Levenshtein typos.
- [x] **Multi-Tier Audio TTS & Mobile Diacritic Keyboard**: 🔊 Native audio playback on demand, plus mobile diacritic touch bar (`č`, `ć`, `ž`, `š`, `đ`, `dž`, `lj`, `nj`) for easy typing on any smartphone.
- [x] **Gamification, SRS & Endless Practice**: 10, 25, 50 question sessions and Infinite Endless Mode, streak tracking with bonus XP, automatic Mistake Vault logging (`state.mistakeLog`), and 1-tap Flashcard bookmarking (★).
- [x] **Question Engine Integration**: Enhanced `generateFillBlank(word)` in `question-engine.js` so standard Skill Tree lessons automatically benefit from stem-aware blanking and inflection acceptance.
- [x] **UI Wired**: `cloze.js` script tag in `index.html`. Launch tile in Arcade grid ("Popuni Prazninu").

## ✅ Priority 14: Extended Roleplay & AI Chat Scenarios
- [x] Deep Scenario Library (roleplay.js): Dozens of specialized AI scenario prompts — 🏨 Hotel Check-in & Room Service · ✈️ Airport Security & Customs · 🩺 Doctor's Office & Pharmacy · 🏢 Job Interview in Belgrade · 🍽️ Ordering at a Traditional Kafana with wine pairings · 🚨 Emergency / Lost Passport Assistance
- [x] **UI Wired**: All 6 specialized scenario buttons added to the "AI Razgovor" banner in Arcade view (index.html).

## ✅ Priority 15: Authentic Serbian Slang & Žargon Module
- [x] Real Street Serbian & Dialects: Dedicated modules for Belgrade slang ("Brate", "Bleja", "Šta ima"), coffee culture expressions, and Balkan idioms. Dialect toggle notes: Belgrade (Šumadijsko-vojvođanski) vs. Niš / Southern Serbian vs. Western / Diaspora expressions.
- [x] **UI Wired**: slang.js script tag added to index.html. Launch tile added in Arcade grid ("Sleng & Žargon").

## ✅ Priority 16: Serbian Pitch-Accent & Melodic Pronunciation Guide
- [x] Visual Pitch Waveform & Intonation: Educational guide and audio trainer for the 4 Serbian vowel accents (Kratkosilazni, Dugo-silazni, Kratkouzlazni, Dugouzlazni). Visual intonation curves showing native speaker melody vs. flat robotic speech. Voice Pitch-Waveform Visualizer: visual sound-wave of user's voice layered on top of native speaker's sound-wave.
- [x] **UI Wired**: pitch-accent.js script tag added to index.html. Launch tile added in Arcade grid ("Akcenat").

## ✅ Priority 17: Hands-Free / Commute Audio Mode (DONE)
- [x] Screen-Locked Audio Trainer (Pimsleur-Style)
- [x] Audio-only lesson flow designed for driving, walking, or working out.
- [x] Prompts the user with English/Serbian audio cue, gives a thinking pause, plays native response audio.
- [x] Background audio playback support.
- [x] Bidirectional learning tied to profile language direction setting.

## ✅ Priority 18: AI Visual Lens ("Snap & Translate" / Camera Learning) (DONE)
<div style="color:#888">

- [x] <span style="color:#888">**Camera / Image Recognition (Gemini Vision API)**:</span>
  - <span style="color:#888">[x] Add a Camera icon button in the Omni-Bar / Home View (#omni-camera launches Visual Lens modal).</span>
  - <span style="color:#888">[x] Allows user to take a photo or upload an image using phone camera (capture="environment" for rear camera).</span>
  - <span style="color:#888">[x] **Object Mode**: Identifies objects in real life (e.g. Jabuka / Apple, gender [ž.r.], phonetic, pronunciation audio, example sentence).</span>
  - <span style="color:#888">[x] **Text / OCR Mode**: Reads real-world signs, restaurant menus, book pages, or labels and provides instant Serbian ↔ English translation.</span>
  - <span style="color:#888">[x] **1-Click Save**: Add any scanned object or translated text directly into user's Flashcards & Spaced Repetition deck.</span>
  - <span style="color:#888">[x] **Zero-Key Offline Demo**: Instant sample testing for Jabuka, Kafa, and Restoranski meni without needing an active API key.</span>
- [x] <span style="color:#888">**Camera Refinements & Viewfinder (DONE in Priority 39)**:</span>
  - <span style="color:#888">[x] **Live Camera Viewfinder / WebRTC Stream**: Real-time camera feed (`navigator.mediaDevices.getUserMedia`) with snap shutter button in `#visual-lens-modal`.</span>
  - <span style="color:#888">[x] **Scrollable OCR Output Container**: Touch overflow-y scrolling with `max-h-[60vh]`.</span>
  - <span style="color:#888">[x] **Auto-Reset on Modal Exit**: Automatically clears base64 cache, stops stream tracks, and resets viewfinder on close.</span>

</div>

## ✅ 📱 Priority 19: Progressive Web App (PWA) Offline Deployment (DONE)
<div style="color:#888">

- [x] <span style="color:#888">**PWA Offline Support (DONE)**:</span>
  - <span style="color:#888">[x] Create `manifest.json` with app icons, theme colors, and standalone display mode.</span>
  - <span style="color:#888">[x] Create `sw.js` (Service Worker v12) to cache all HTML, CSS, JS, audio, and database assets.</span>
  - <span style="color:#888">[x] Enables "Add to Home Screen" installation on iOS & Android phones, plus double-clickable `start_app.bat` desktop launcher.</span>
  - <span style="color:#888">[x] Dynamic bilingual floating install banner adapting to learning direction & script.</span>

</div>

## ✅🚀 Priority 20: Google Play Store & App Store Packaging (Capacitor Native Android) (PART 1 DONE)
- [x] **Native Mobile Hardware Wrappers & Capacitor Android Project (DONE)**:
  - [x] **Capacitor Integration**: Initialized Capacitor (`com.serbolingo.app`), configured `capacitor.config.json` with splash screen and Android schemes.
  - [x] **Native Android Platform**: Generated complete native Android Gradle project in `android/` with `MainActivity.java`, Gradle wrappers, and asset pipelines.
  - [x] **Automated Asset Sync Pipeline**: Built `sync_android.py` (and `npm run sync`) to automatically synchronize all 46+ web assets into `www/` and `android/app/src/main/assets/public/` in under 200ms.
  - [x] **Android Hardware Permissions**: Configured `AndroidManifest.xml` with `INTERNET`, `CAMERA` (Visual Lens), `RECORD_AUDIO` (Accent pitch & Karaoke), `MODIFY_AUDIO_SETTINGS`, and `VIBRATE` (Haptics).
  - [x] **Platform Auto-Detection (`Capacitor.isNativePlatform()`)**: `app.isNativeApp()` automatically detects when running inside the native APK — cleanly hides install banners and shows official native app status pill (`#native-installed-badge`).
  - [x] **Polite Welcome Banner & Profile Download Hub**: Floating welcome banner with direct Google Play Store link + PWA install button, auto-fading after 9 seconds with 7-day memory. Added permanent dual-option download card in Profile Settings.
- [ ] **Google Play Store Release & Store Assets ($25 one-time account fee)**:
  - Generate signed release Android App Bundle (AAB): `./gradlew bundleRelease`.
  - Create store listing, screenshots, feature graphics, and privacy policy.
  - Submit to Google Play Console.
- [ ] **Native Google Sign-In Plugin**:
  - Google Cloud Console OAuth setup.
  - Capacitor Google Auth plugin for 1-tap Google login on physical phones.
- [ ] **Dual-Platform Monetization & In-App Purchases (RevenueCat Architecture)**:
  - **Google Play App (In-App Purchases / IAP)**: Google strictly requires Google Play Billing for digital goods (diamonds, gems, streak revivals) inside the Play Store APK. Google takes a 15% fee and pays monthly directly to developer bank account (IBAN/SWIFT).
  - **Web / Cloudflare Browser Version**: Free from Google restrictions. Uses Stripe / PayPal Checkout on PC and mobile browsers (Chrome/Safari) with standard ~2.9% fee deposited directly to developer account.
  - **Platform Auto-Detection**: Uses `Capacitor.isNativePlatform()` to automatically serve Google Play Billing inside the installed Android app and Stripe/PayPal inside web browsers, preventing any Google Play anti-steering policy violations.
  - **Unified Inventory via RevenueCat**: Implement RevenueCat SDK (`purchases-capacitor` + RevenueCat Web Pay) so users keep their purchased diamonds and VIP streak status synced seamlessly whether they purchase on the web or in the Android app.
- [ ] **Mobile App Analytics & Attribution Stack (Tracking Visitors, Buyers & Revenue)**:
  - **Stage 1 (Launch & Organic Growth)**:
    - **Google Play Console**: Out-of-the-box tracking for total downloads, active installs, uninstalls, crash rates, and net store revenue.
    - **Google Analytics for Firebase (100% Free)**: Lightweight client event tracking for user funnels (`app_downloaded` → `onboarding_completed` → `lesson_completed` → `paywall_viewed`) to pinpoint where learners drop off.
  - **Stage 2 (Monetization & In-App Purchases via RevenueCat)**:
    - Free tier up to $2,500/month in tracked revenue.
    - Manages complex backend receipt validation for Google Play Billing, gem packs, streak freezes, and VIP subscriptions across Android and Web without writing custom payment server code.
- [ ] **Strategic Subscription Pricing & High-Margin Unit Economics**:
  - **Two-Tier Model**: **$5.99 / month** (~630 RSD) & **$35.99 / year** (~3,780 RSD, which averages ~$2.99 / month). Undercuts Duolingo ($13.99/mo) and Babbel ($14.99/mo) by >50%, breaking consumer resistance.
  - ~~**Lifetime Purchase Option**: **$79.99 one-time** (~8,400 RSD)~~ *(Retired in v33 per owner decision — keeping Yearly & Monthly recurring subscriptions only).*
  - **Purchasing Power Parity (PPP) Regional Pricing**:
    - *Tier 1 (US, UK, Western Europe, Australia)*: $9.99 / $7.99 monthly, $49.99 yearly.
    - *Tier 2/3 (Balkans, Eastern Europe, LATAM, Asia)*: Localized $3.99 / $2.99 monthly equivalent.
  - **In-App 7-Day Free Trial**: Included on annual plan to maximize subscriber opt-in conversion.
  - **100,000 RSD/mo (~$950/mo) Target Blueprint**: Reached with only **~275 active subscribers** (approx. 60 monthly @ $5.09 net + 215 yearly @ $30.59 net).
  - **85%+ Profit Margins**: Pure offline-first architecture requires zero cloud translation or recurring server bills, turning almost 100% of net payout into profit.
- [ ] **Smart Subscription Recovery & Churn Prevention (Dwin-Backs)** *(Client-side Pause/Resume UI implemented in `vip-paywall.js` v32; backend RevenueCat webhook & 14-day win-back campaign pending)*:
  - **"Pause Subscription for 1–3 Months"**: Offered instead of hard cancellation when users travel or take a break, preserving streak data, mistake logs, and lifetime stats while preventing churn.
  - **Automated Win-Back Discounts**: Automated re-engagement push/email sent 14 days post-cancellation offering a 50% discount on the annual plan to restore lost progress.

## 🎮 Priority 21: Online Arena & Multiplayer (AFTER Play Store Launch)
> [!IMPORTANT]
> Do NOT start this phase until the app is published on the Google Play Store and has real users.
> The app must remain 100% offline-functional. Multiplayer is an ADDITIVE layer, not a replacement.

- [x] **Offline "Ghost Bots" (Friend Codes) — (PART 1 COMPLETE)**:
  - [x] Generate a short "Friend Code" from a user's stats (correctAnswers, totalAnswers, speed).
  - [x] Users can input a code to download a friend's "Bot Profile" (GhostEngine.importCode).
  - [x] Play offline against your friend's ghost! The bot simulates their exact accuracy (e.g. 68%) and speed in Arcade races.
  - [x] Ghost Arena modal (#ghost-arena-modal) with 1-click Friend Code copying, starter ghosts (Luka, Milica), and Head-to-Head win/loss tracking.
- [ ] **Part 2: Cloud Backend & Online Multiplayer (AFTER Play Store Launch & All Priorities)**:
  - [ ] **Cloud-Powered Real-Time Multiplayer Sync (The Next Step for Priority 21)**:
    - **What it is**: Right now, your Multiplayer & Ghost Arena relies heavily on offline Friend Codes and simulated local bots. Once your app hits the Google Play Store and you have active users online, implementing a free backend layer (like Supabase or Firebase Realtime DB) will let players engage in real-time live head-to-head PvP vocabulary races and see live global leaderboards.
  - [ ] **Self-Evolving / Upvoting Community Dictionary (Reddit-Style 7-Day Consensus Pipeline)**:
    - **Community Voting Queue**: When users submit new slang, definition updates, or flag errors via the `Predlozi` forum channel, a 168-hour (7-day) community voting clock starts.
    - **Consensus Thresholds**:
      - **High Consensus (≥ 90% Upvoted)**: Auto-Approved! Backend API merges the word directly into the live dictionary.
      - **Moderate Consensus (60% – 89% Upvoted)**: Flagged for manual review on admin dashboard for final executive approval.
      - **Controversial / Low (< 60% Upvoted)**: Auto-Rejected and archived.
    - **Sybil Attack & Bot Defense**: Requires verified Google sign-in and a minimum quorum (e.g. at least 50 unique votes cast) to prevent friends or bots from forcing fake words.
    - **Automated Profanity Pre-Filter**: Client and server-side filtering blocks slurs/offensive submissions before they reach the voting feed.
  - [ ] **Global Leaderboards**: Display top scores for Milioner, Speed Typer, and other Arcade games synced to cloud.
  - [ ] **Real-Time PvP Duels**: Head-to-head live battles with matchmaking lobby.
  - [ ] **Friend Finder by Username / Display Name**:
    - Search for friends directly by typing their username or display name in the app (complementing the offline Friend Codes).
    - Send 1-tap friend requests and view friends' profiles, badges, and learning stats.
  - [ ] **Live Online Players List & Social Friend Hub**:
    - Real-time list of currently active/online players and friends.
    - Status indicators (in a match, studying, idle) and 1-click challenge invite buttons.
  - [ ] **Post-Match "Add Friend / Save Ghost" Prompt**:
    - Direct button on the Arcade Game Over screen after racing against another player/bot to add them as a friend or save their ghost profile to your roster with 1 tap.
  - [ ] **Built-in Viral Referral Engine ("Podeli Mesec / Give 1 Month, Get 1 Month Free")**:
    - **1-Tap Dynamic Referral Links**: Users generate a unique invite link (Firebase Dynamic Links / Supabase).
    - **Dual Incentive**: When an invited friend installs and starts learning, both the referrer and new user instantly unlock **30 days of VIP / Premium features** for free, turning early users into a self-funding organic marketing team.
  - [ ] **Social Proof & Challenge Invites**:
    - Allow users to challenge a friend to a 7-day vocabulary streak or PvP duel directly via messaging apps (WhatsApp, Viber, Telegram) with deep-linking back into the app.
  - [ ] **Backend Server Setup / Recommended Options (Free Tier)**:
    - **Firebase (Spark Plan)**: Free Firestore real-time DB. Best for async ghost data storage, leaderboards, and turn-based games. Handles auth and user storage for free.
    - **Supabase (Free Plan)**: Open-source Firebase alternative on Postgres. Built-in Supabase Realtime broadcasts player actions without needing a custom WebSocket server.
    - **Serv00**: Free permanent FreeBSD server (Polish hosting). Full SSH access, supports Node.js/Python, no forced sleep. Good for a custom WebSocket matchmaking server if doing live PvP.
    - **Koyeb (Free Tier)**: 512 MB RAM free web service. Good for lightweight socket servers without aggressive sleep.
    - **Apinator**: Free hosted WebSocket layer. Up to 500 concurrent connections and 500,000 messages/day. Frontend connects directly to their API.
  - [ ] **Implementation Notes**:
    - Use Firebase/Supabase JS SDK via <script> tag (no build step needed, stays Vanilla JS).
    - All multiplayer features must gracefully degrade when offline (show cached leaderboard, disable PvP button).
    - Anti-cheat: Server-side score validation required for leaderboard integrity.

## 🚀 Priority 22: V3.0 Moonshot Features
- [ ] **Smartwatch Companion (Wear OS / Apple Watch)**:
  - A micro-app for the wrist that gives users a 60-second flashcard session, a "Word of the Day" notification, or lets them practice speaking into their watch while walking.
- [ ] **AR (Augmented Reality) Object Tagging**:
  - Instead of just translating text, the user points their phone camera at a physical object in their room (like a table, dog, or window), and the app uses AI image recognition to make the Serbian word float in 3D space over the object. (Phase 1 Live Camera Vision built in Visual Lens; 3D WebXR rendering planned for Capacitor mobile release).
<div style="color:#888">

- [x] <span style="color:#888">**Home Screen Widgets & PWA Mobile App Shortcuts (DONE)**:</span>
  - <span style="color:#888">Added native PWA `shortcuts` to `manifest.json` for quick access from the phone's home screen icon long-press menu:</span>
    - <span style="color:#888">1. **Dnevni Niz (Streak)**: Direct jump to streak retention hub (`?action=streak`).</span>
    - <span style="color:#888">2. **AI Visual Lens**: Live camera object/text scanner (`?action=lens`).</span>
    - <span style="color:#888">3. **Fleškartice**: Direct launch into Flashcard Swipe review (`?action=flashcards`).</span>
    - <span style="color:#888">4. **Razmena Jezika**: Instant entry into conversational roulette (`?action=exchange`).</span>
  - <span style="color:#888">Added URL parameter routing in `app.js` to automatically open the respective modal/view on tap.</span>

</div>

- [ ] **Native Mobile Home Screen Widgets (Android Glance & iOS WidgetKit)**:
  - While web PWA shortcuts are complete, a native mobile widget displays a live **"Word of the Day"**, a quick-tap flashcard review, or a visual **Memory Decay gauge** directly on the phone's home screen. Every phone unlock subtly prompts users to practice in under 2 minutes.

## 🌍 Priority 23: The "Ultimate Learning App" Expansion (Multi-Language Ecosystem)
- [ ] **Universal Language Engine (Central Concept Schema)**:
  - Transition the database from a simple bilingual list to a "Master Concept ID" system. (e.g., Concept #0001 contains translations for English, Serbian, Spanish, Japanese, etc. in a single row).
  - Allow users to pair *any* two languages they want (e.g., learn Japanese from Spanish). Flashcards, Arcade games, and Skill Trees automatically adapt to the chosen pair.
- [ ] **Massive Offline Text Scaling (IndexedDB)**:
  - Safely scale to 10+ languages. 15,000 words per language is highly optimized text data (<100MB total), ensuring it runs lightning-fast on budget devices without crashing the active RAM.
- [ ] **Modular Audio Language Packs**:
  - To prevent app bloat from massive audio files, implement downloadable offline "Audio Packs" (e.g., "Download Spanish Voice Pack - 150MB").
  - Fall back to lightweight native device Text-to-Speech (TTS) for users who don't want to download large MP3 packs.


## 💾 Priority 24: Save Data Sync System (Data Backup & Restore) (Local DONE / Cloud Future)
<div style="color:#888">

- [x] <span style="color:#888">**Local Progress Export (DONE)**:</span>
  - <span style="color:#888">[x] Add a button in Settings that lets users export their profile, XP, streaks, settings, shop items, and ghost roster to a .json file (`app.exportSaveData`).</span>
  - <span style="color:#888">[x] Add an import function to allow users to move their progress to another device, protecting their local data from accidental cache clears (`app.importSaveData`).</span>
  - <span style="color:#888">[x] 100% offline client-side Blob generation and FileReader rehydration with schema validation and confirmation safety.</span>

</div>
- [ ] **Cross-Device Cloud Save Sync**:
  - **What it is**: Right now, you built a robust Local Save Data Export & Import (.json) system (Priority 24), which is brilliant for offline privacy and backups. Down the road, adding an optional cloud account sync (linking your local IndexedDB progress to a secure login) ensures users can switch seamlessly between their phone, tablet, and PC without manual file exports.

## ✅ Priority 25: Native Mobile Touch Gestures & Swipe Physics (DONE)
- [x] **Haptic Sensory Vibrations (DONE)**: Tactile mechanical feedback for button taps (40ms), correct answers ([70, 40, 120]ms), wrong answers double-buzz ([120, 60, 180]ms), swipe feedback (50ms), and celebration fanfare. User toggleable in Profile settings.
- [x] **Mobile Browser vs. Native Google Play Touch Refinement (DONE)**:
- [x] Revisit modal swipe-down-to-dismiss across all 20 modals with inner scroll detection (.overflow-y-auto) and edge swipe navigation.
- [x] Fix mobile browser event interception (distinguishing between mobile web on Cloudflare vs. standalone APK/Google Play wrapper via TouchHaptics.isNativeApp(), overscroll-behavior-y: none;, and modal containment).
- [x] Add smooth bi-directional horizontal swiping between bottom navigation tabs (Home ↔ Arcade ↔ Explore ↔ Mistakes ↔ Stats ↔ Profile) with hardware-accelerated 60 FPS CSS slide transitions and tactile swipe haptics.

> [!NOTE] 🔄 **QA REVISIT**: Come back once we finish building everything to thoroughly test and verify that all Priority 25 touch mechanics work correctly on real devices (20-modal swipe-down-to-dismiss with inner scroll detection, edge swipe navigation, bi-directional bottom nav horizontal swiping, and mobile browser gesture shield).

## ✅ Priority 26: Gamification & Economy (Duolingo Hooks) (DONE)
- [x] **Streak Freezes & Shop**: In-app "Prodavnica" modal where users spend XP to buy Streak Freezes, Heart Refills, and Double XP power-ups.
- [x] **Daily Quests & Mystery Chests**: 3 specific daily goals with progress bars. Completing all 3 unlocks a Mystery Chest with bonus XP and confetti celebration.

## ✅ Priority 27: Learning Science & SRS (Anki Power) (DONE)
- [x] **Memory Heatmap (Brain Health)**: Visual 48-tile retention matrix and Brain Health Vitality gauge in the Stats tab with interactive word inspection and instant review CTA.
- [x] **Tinder-Style Swipe Reviews**: High-performance card stack with realistic tilt physics, green/red swipe stamps, 3D flip for translations/examples, native audio pronunciation, and +20 XP celebration rewards.

## ✅ Priority 28: Adaptive UX & Flow (DONE)
- [x] **Adaptive Placement Test**: 10-question multi-tier CEFR diagnostic quiz (A1 to B2) covering vocabulary, present tense, plurals, cases, past tense, and conditionals with automated Skill Tree unlocks and XP bonuses.
- [x] **Direction-Aware & Bilingual**: Separate question tracks for learning Serbian (en_to_sr) vs. learning English (sr_to_en), with full Cyrillic script parity.
- [x] **Dedicated UI**: Progress bar, clean prompt cards (no spoilers), tactile feedback, celebration screen, and home screen launcher banner.

## ⚙️ Priority 29: Technical Power-Ups
- [ ] **Offline Audio Bundles (Part of Big Finale 3)**: Add "Download Offline Audio Pack" to save pre-generated MP3s for common words into IndexedDB for airplane mode.
<div style="color:#888">

- [x] <span style="color:#888">**Peer-to-Peer Friend Codes (DONE)**: Fully implemented in `ghost-arena.js` (`GhostEngine.exportCode` & `importCode`) letting users generate compact codes, download friend bots, and race against their accuracy and speed offline.</span>

</div>

## ✅🎭 Priority 30: "Untranslatable" Cultural Idioms & Slang (DONE)
- [x] **Idioms & Terms of Endearment (DONE)**: Expanded with 50+ authentic cultural idioms and expressions across 5 curated categories: Beograd urban slang, Narodne izreke ("ljubi te baka sine", "bogu iza nogu", "puna kapa", "mlatiti praznu slamu", "kad na vrbi rodi grožđe", "košta ko svetog Petra kajgana"), Nežnost & ljubav ("dušo moja", "srce moje", "zlato moje", "sunce moje"), Kafanski život, and Južni govor.
- [x] **Cultural Context Notes (DONE)**: Every idiom features a dedicated "Kada se koristi" note detailing the real cultural meaning, emotional nuance, and social etiquette, plus literal translations and authentic example sentences.
- [x] **Strict Two-Location Placement (DONE)**: Added strictly to (1) the Skill Tree under the "Ulični srpski" node (interactive cheat-sheet guide + 10-question practice lessons) and (2) the Arcade under "Street Slang & Idioms" (`SlangEngine`).
- [x] **Learning Engine, mistakeLog & SRS Flashcard Integration (DONE)**: All idioms feature unique word IDs (`idm1`-`idm25`, `sl11`-`sl20`, `end1`-`end10`, `kaf1`-`kaf7`, `juz1`-`juz6`). Any incorrect answers in lessons or the Arcade Slang Quiz automatically record to `state.mistakeLog`, show in the Mistakes tab, and schedule into the Tinder-style SRS Flashcard deck (`srs-engine.js`). Interactive Star (★) buttons allow instant manual saving into flashcards from both places.
- [ ] **Future Expansion & Revisit Note**: Come back to Priority 30 to add even more authentic Serbian slang, regional jargon (e.g., Vojvodina, Šumadija, Krajiški), and cultural idioms to the curriculum and Arcade quiz.

## ✅⌨️ Priority 31: Keyboard Tolerance & Diacritic Normalization (DONE)
- [x] **Bald Latin (Ošišana latinica) Support**: Native engine automatically normalizes š->s, č/ć->c, ž->z, and đ->dj during answer checking. (ALREADY IMPLEMENTED in app.js checkAnswer normalize())
- [x] **Gentle Typo Feedback (DONE)**: Pops up a gentle educational warning ("⚠️ Tačno sa greškom! Obrati pažnju: pravilno se piše [Tačno]") when the user relies on Bald Latin or makes a minor spelling discrepancy.

## ✅🏆 Priority 32: Advanced Gamification & Social (The League System) (DONE)
- [x] **Ranked Leagues (DONE)**: Bronze, Silver, Gold, Diamond, and Obsidian leagues. Users are grouped with 30 random people weekly. Top 10 advance, bottom 5 demote.
- [x] **Timed XP Boosts (DONE)**: "Early Bird" (practice before 9 AM) grants a 15-minute 2x XP boost to use later that evening, building a twice-a-day habit.
- [x] **Profile Avatars & Titles (DONE)**: Unlockable animated avatars and titles (e.g., "Kafana Legend", "Grammar Nerd") bought with in-app gems.
- [x] **Leaderboard Table Polish & Docked User Card (DONE)**: Fixed the leaderboard in "Statistika" -> "Prikaži celu tabelu" (`#league-modal`): eliminated sticky rank floating occlusion. Added persistent bottom user dock with rank status, zone indicator (`🟢 Napreduje` / `⚪ Ostaje` / `🔴 Ispada`), and 1-click "📍 Moj Rang" smooth scroll button.
- [x] **Diamond Shop Catalog Expansion (DONE)**: Added 7 new animated avatars (Lion of Kalemegdan, Balkan Bear, Golden Striker, Guča Trumpeter, Balkan Vampire, Cosmic Polyglot, Clever Fox) and 8 new profile titles (Kralj Sabora, Derbi Fanatik, Kafedžija, Balkanski Šef, Brzi Prsti, Hodajući Rečnik, Snajper za Padeže, SerboLingo Zvezda) to spend diamonds on.
<div style="color:#888">

- [x] <span style="color:#888">**"Podeli Profil" (Dedicated Profile Bragging Card & Native Share) (DONE & VERIFIED)**:</span>
  - <span style="color:#888">[x] Added prominent "📤 Podeli Profil" button on `#view-profile`.</span>
  - <span style="color:#888">[x] Generates sleek high-resolution 1080x1350 canvas bragging card (Avatar, Level ⭐, League Tier badge 🛡️, Day Streak flame & VIP Society tier 🔥, Total XP ⚡, Top Medals/Trophies 🏆, Mastered Words, and Skill Tree Crown progress 👑).</span>
  - <span style="color:#888">[x] **Quick-Share Social Grid Sheet (`#share-profile-modal`)**: 1-tap direct sharing to WhatsApp, Telegram, Instagram Stories, X (Twitter), Facebook, and native Web Share.</span>
  - <span style="color:#888">[x] **1-Tap Universal Copy & Download**: "Kopiraj Link" (spectator URL + formatted post), "Kopiraj Sliku" (`ClipboardItem` raw PNG for instant Ctrl+V pasting), and direct HD download.</span>
  - <span style="color:#888">[x] **Inbound Spectator Route Handler (`#spectator-profile-modal`)**: When visitors click a shared link (`?user=...`), opens a personalized learner card with instant call-to-action to join and start learning Serbian.</span>
  - <span style="color:#888">[x] 100% offline, zero-backend — triggers native `navigator.share` on mobile or downloads PNG on PC with +10 XP reward (`app.shareProfileCard`).</span>
  - <span style="color:#888">[x] **Bug Fix & Polish (Nov 14 2026)**: Replaced broken `getUserTier()` with safe `getLeagueData()+TIERS` lookup. Added cross-browser `drawRoundRect` polyfill for older WebViews. Shows equipped title and dynamic stats on bragging card. Eliminated stray double-comma syntax trap to ensure zero login screen freeze.</span>
- [x] <span style="color:#888">**Variable Reward Triggers & Time Badges ("Dopamine Boosts") (DONE)**:</span>
  - <span style="color:#888">[x] **Contextual Badges**: Real-time evaluation in `app.checkTimeBadges()` awarding *"Noćna Ptica / Night Owl"* 🦉 (studying between 22:00-04:00), *"Rani Starosedelac"* 🌅 (studying 05:00-08:00), and *"Perfekcionista"* 🎯 (100% accuracy on lesson completion).</span>
  - <span style="color:#888">[x] **Unpredictable Mystery Chest Drops**: Variable chest rolls awarding +10 to +50 bonus XP and diamond drops.</span>

</div>

## ✅🤖 Priority 33: "Explain My Mistake" AI Tutor (DONE)
<div style="color:#888">

- [x] <span style="color:#888">**Gemini Grammar Breakdown**: When a user gets a question wrong, an "Explain Why" button appears. The AI briefly explains the grammar rule (gender/case) based on the exact mistake made. (ALREADY BUILT in `app.js` lines 3260-3330, Gemini model cascade with offline fallback.)</span>
- [x] <span style="color:#888">**AI Accent Coach (DONE in Priority 49)**: Full real-time HTML5 canvas audio waveform pitch matcher (`pitch-accent.js`) giving 0-100% pronunciation score against native melodic contours.</span>

</div>

## ✅📺 Priority 34: Real-World Native Media & Hardcore Immersion Mode (DONE)
- [x] **Native Speaker Clips**: 16 curated acoustic immersion clips with looping playback, speed controls (1.0x / 0.75x), script switching (Latin / Cyrillic / Hidden), voice shadowing test, and 1-click SRS Flashcard deck synchronization (`immersion-clips.js`).
- [x] **Hardcore Immersion Mode**: Profile settings toggle that switches 100% of the UI into pure Serbian (`sr_lat`), stripping English labels and adding a header `100% RS` badge. Cyrillic script toggle dropped from general UI (kept only in Alphabet Hub for cultural study).

> [!NOTE] Future Multi-Language Immersion Architecture Note:
> When expanding to other languages (Spanish, German, Japanese, etc.), replicate the Hardcore Immersion Mode pattern for each:
> - `100% ES` badge for full Spanish UI, `100% DE` for German, `100% JP` for Japanese, etc.
> - Dynamic UI label switching per language using the same `sr_lat` architecture pattern with new locale keys.
> - Each language pack inherits the same profile toggle, header badge, and immersion clip infrastructure.

## ✅ Priority 35: Sensory Feedback & Responsive Layout (DONE)
- [x] **Punchy Haptic Feedback**: Noticeable, tactile navigator.vibrate pulses for button taps (40ms), firm double-pulse on correct answers ([70, 40, 120]ms), authoritative warning buzz on wrong answers ([120, 60, 180]ms), and celebration fanfare rhythm. User toggleable in Profile settings.
- [x] **Landscape & Tablet Optimization**: Centered 680px container layout on tablets for header, navigation, and views; compact scroll-safe lesson layout on landscape phones.
## ✅🏗️ Priority 36: Infrastructure & Code Architecture Upgrades (DONE)
- [x] **Database Migration Engine (DONE)**: Version-controlled automated migration and upsert system for `IndexedDB` (`db.js` v7 + `SEED_DATA_VERSION` governance). Non-destructive schema upgrades with indexes for category, pos, and difficulty. Chunked background batch upserts (250 words/batch) yielding execution for silky 60 FPS on low-end mobile hardware. Zero data loss guarantee: user flashcard decks, SRS intervals, and mistake logs are 100% preserved. Includes `getMigrationStatus()` diagnostics and `forceSync()` developer tooling.
- [x] **Data Chunking (Lazy Loading) (DONE)**: db.js already has processChunk() and loadChunk() methods for background dictionary injection via script tags.

## ✅🔔 Priority 37: Retention & Habit Building (The Ultimate Addiction Engine) (DONE)
- [x] **Web Notifications API & Custom Time/Note Picker (DONE)**: Opt-in evening habit reminder that fires a native push notification to device if the daily streak hasn't been saved yet. Features a custom time picker (HH:MM) in Profile Settings, personal study reminder note, and instant notification test button.
- [x] **Streak-at-Risk Visual Alarm (DONE)**: Top bar flame icon transforms into a pulsating urgent alert (`.streak-risk-alarm`) and home view risk banner countdown to midnight ("⚠️ Tvoj niz ističe za Xh Ym! Uradi lekciju odmah").
- [x] **Spasi Svoj Niz (Streak Repair Modal) (DONE)**: When a streak is broken without freeze shields, user gets a 24h recovery window to rescue it using 150 💎 Dijamanata or by beating a 5-Question Blitz Recovery Challenge for free.
- [x] **Društvo Niza (Streak Society VIP Tiers) (DONE)**: 4-tier milestone VIP progression (Bronzani 7d, Srebrni 14d, Zlatni 30d, Opsidijanski 50d) with auto-awarded free streak freezes, exclusive profile frames, and league glows.
- [x] **Deljive Milestone Kartice (DONE)**: High-res Instagram Story / WhatsApp shareable bragging cards generated at 3, 7, 14, 30, 50, 100 days with 1-click native share API or clipboard copy.
- [x] **Interactive Streak Hub Modal (DONE)**: Header flame button opens full streak analytics, current vs best record, freeze shield inventory, and society progression roadmap.
- [x] **PWA & Home Screen Widgets (DONE)**: Fully integrated with Service Worker (`sw.js`), `manifest.json`, and dynamic browser prompt for 1-tap installation directly to mobile/desktop home screen.
- [ ] **Pending Final Sweep & QA Note**: Once all priorities and full app development are completed, revisit Priority 37 to thoroughly test and verify all streak retention mechanics on real devices (Web Notifications at 19:00, midnight risk countdown, 150 💎 gem repair & 5-question recovery challenge, Streak Society tier perks, and Instagram/WhatsApp card sharing).

## ✅📚 Priority 38: Smart Paced Story Mode ("Pametne Priče") (DONE)
- [x] **Dynamic Contextual Bedtime & Cultural Stories (DONE)**:
  - [x] **Weakness-Targeted Story Weaver**: Dynamically extracts the user's due/weakest vocabulary from `state.mistakeLog` and `state.srsData` and weaves them into engaging cultural Serbian narratives (`smart-story.js`).
  - [x] **Dual AI & 100% Offline Generator**: Online Gemini model cascading (`gemini-2.5-flash` → `2.0-flash` → `1.5-flash`) paired with 3 rich offline cultural templates (Kafana "Znak Pitanja", Kalenić Pijaca, Knez Mihailova) for zero-latency airplane mode play.
  - [x] **Interactive Story Reader**: Full-screen mobile dialogue bubbles with dual-script parity (Latinica / Ćirilica), glowing target-word pills (`✨ [reč]`), 1-tap word inspector, and native audio pronunciation (`app.speakPhrase`).
  - [x] **Comprehension Checkpoint & SRS Progress Sync**: In-story comprehension quiz, +25 XP reward, and automated SuperMemo-2 SRS status updates (`SrsEngine.recordReview(wordId, true, 4)`) that immediately boost memory retention in the Mistake Vault!
  - [x] **Seamless Entry Points**: 1-tap launcher banner in `#view-mistakes` ("📖 Pametna Priča") and hero banner in the Stories menu (`stories.js`).

## ✅📷 Priority 39: Optical Character Recognition & Live AI Visual Lens (DONE)

<span style="color:#888">

- [x] **Live Camera Viewfinder with MediaDevices (`visual-lens.js`) (DONE)**:
  - Integrated `navigator.mediaDevices.getUserMedia` for a real-time mobile camera feed inside the `#visual-lens-modal`.
  - Tactile round shutter button (`📸`) captures the active video frame to an in-memory canvas with automatic mobile downsampling (&lt;1024px) to preserve budget device RAM.
  - Quick-action Camera Flip button (`🔄 Okreni`) toggles between environment (rear) and user (selfie) cameras.
  - Secondary `📁 Galerija` button and zero-permission fallback box (`#lens-fallback-box`) for devices without camera hardware.
- [x] **2-in-1 Unified AI Scanner (Merged Object + Text/OCR) (DONE)**:
  - Removed cumbersome manual mode toggling. A single universal Gemini Vision prompt automatically detects real-world objects, extracted text (restaurant menus, street signs, labels), or both in a single pass.
  - Dual-script parity (Latinica & Ćirilica) with 1-tap `ĆIR ➔ LAT` switcher.
  - Native Serbian TTS audio pronunciation for detected terms and full extracted text.
  - Touch-scrollable translation container (`max-h-[60vh] overflow-y-auto`) preventing layout overflow on narrow mobile screens.
  - 1-click star save to SuperMemo-2 Flashcards & Custom Decks (`⭐ Dodaj u Fleškartice (+10 XP)`).
  - Pre-cached offline zero-key demo samples (`🍎 Jabuka`, `☕ Kafa`, `📋 Meni`).
  - Auto-reset on modal close/open (cleans base64 data, stops camera stream tracks, resets viewfinder).
- [ ] **Pending Final Sweep & QA Note**: Once all priorities and full app development are completed, revisit Priority 39 to thoroughly test and verify live camera permissions and frame capture on physical iOS & Android devices.

</span>

## ✅🗂️ Priority 40: Custom Community Decks & Personal Word Folders (DONE)

<span style="color:#888">

- [x] **User-Created Vocab Lists & Folders (`srs-engine.js` & `#view-mistakes`) (DONE)**:
  - Users can build and name custom thematic flashcard folders (e.g., "🍽️ Hrana & Kafana", "✈️ Putovanja & Prevoz", "💼 Posao", "❤️ Ljubav").
  - Clean horizontal scrollable deck chip bar embedded directly inside the Mistake Vault view.
  - Dedicated "➕ Novi Špil" modal (`#custom-deck-modal`) with custom emoji picker and name validation.
  - Pre-seeded with 2 authentic Balkan starter decks (Food & Travel) for immediate value.
- [x] **Targeted Flashcard Swipe Review (DONE)**:
  - Tapping any custom deck chip launches Tinder-style Flashcard Swipe filtered exclusively to that deck's words.
- [x] **1-Click JSON Export & Import (Community Sharing & Backups) (DONE)**:
  - **📤 Izvezi**: Serializes any deck into a portable `.json` file (`serbolingo-deck-[name].json`) ready to share with friends, classmates, or backup locally.
  - **📥 Uvezi**: FileReader file input loads community-shared deck JSON files, validating structure and immediately appending them to the user's active decks.
- [x] **1-Tap Messaging App Deck Sharing (DONE)**:
  - Direct `💬 Podeli` button on custom deck cards in `#view-mistakes` invoking `SrsEngine.shareDeckMessaging()` with native `navigator.share` file attachment and WhatsApp/Viber web link fallbacks.
- [ ] **Pending Final Sweep & QA Note**: Once all priorities and full app development are completed, revisit Priority 40 to thoroughly test and verify custom deck creation, JSON file export/import, and swipe review sessions across browsers.

</span>

## ✅🧱 Priority 41: Interactive Grammar Sandbox & 2-in-1 Sentence Hub (DONE)
- [x] **2-in-1 Sentence Builder Hub & Lego Sandbox (DONE)**:
  - [x] **2-in-1 Hub Mode Selector**: Housed cleanly inside the existing "Graditelj Rečenica" Arcade tile, preserving the exact 40-game grid symmetry without dangling cards.
  - [x] **Polished Word-by-Word Trainer (Mode 1)**: Replaced random dictionary concatenation with a curated database of 50+ real conversational sentences (A1-B2), native audio pronunciation, lives system (❤️❤️❤️), and XP rewards.
  - [x] **Color-Coded Lego Grammar Blocks (Mode 2)**: Blue (Nouns / Imenice), Red (Verbs / Glagoli), Green (Adjectives / Pridevi), Purple (Prepositions / Predlozi), and Orange (Adverbs / Prilozi).
  - [x] **Puzzle Challenges & Free Laboratory**: 12 SVO progressive blueprint puzzles + Free Sandbox exploration with real-time syntactic structure analysis and TTS narration.
  - [x] **Dual-Script & Audio Parity**: Full support for Latinica & Ćirilica with instant word/phrase pronunciation and haptic feedback.

## 🌐 Priority 42: Cloudflare Free Plan for Online Services
- [ ] **Cloudflare Infrastructure**: Use Cloudflare's free plan for CDN, DNS, DDoS protection, and caching when the app goes live with online services (leaderboards, multiplayer, friend finder).

## ✅⚡ Priority 43: Omegle-Style Language Exchange Hub ("Slučajni Sagovornik") (Phase 1 DONE / Phase 2 Planned)

<span style="color:#888">

- [x] **1v1 Language Roulette Matchmaking (DONE)**: Instant pairing matching Serbian learners with native Serbian speakers learning English, and vice versa. Realistic radar search animation with haptic connection vibration (`language-exchange.js`).
- [x] **12 Diverse Simulated Personas + Gemini Online AI (DONE)**: Hybrid dual-tier conversational engine. 100% offline-ready with 12 authentic personas (Milica from Belgrade, Liam from London, Carlos from Madrid, Sakura from Tokyo, Dragan from Valjevo) with natural typing delays (`...`) and cultural personalities, plus online Gemini cascade for dynamic human-level chat.
- [x] **Private Friend Room Codes & Group Tables (DONE)**: Direct pairing with study buddies from the Forum via 6-digit room codes (e.g., `BG-4921`) and 4-person group study tables.
- [x] **In-Chat Pedagogical Power Tools (DONE)**: Tap-to-translate gloss on partner bubbles, 🪄 "Ispravi moju gramatiku" one-tap AI grammar assistant before sending, and 💡 Icebreaker prompt cards (Kafana talk, Travel, Food, Grammar challenges).
- [x] **Voice Audio TTS & Web Speech Input (DONE)**: Native TTS voice playback of partner messages and speech-to-text voice input.
- [x] **Safety & Moderation Shield (DONE)**: Instant skip (`⏭️ Sledeći`), block (`🚫 Blokiraj`), and report (`🚩 Prijavi`) controls with local blocklist persistence.
- [x] **XP Rewards & Profile Integration (DONE)**: Awards `+10 XP` for every 3 exchanges with progress celebration, accessible via Profile community card and dedicated `#exchange-modal`.

</span>

### ✅ Priority 43.2: Ultra-Safe Video/Voice Roulette & Match Filters (Phase 2 DONE)

<span style="color:#888">

- [x] **Unified All-in-One Room & Hardware Controls (DONE)**:
  - [x] Single matchmaking pool (no queue splitting) ensuring fast connections without dividing active users.
  - [x] Default privacy mode: Rooms start with text chat active while **Microphone and Camera are MUTED by default**.
  - [x] Live in-call tactile toggles: 💬 Tekstualni Čet (always available for notes & translation), 🎤 Mikrofon (tap to unmute and speak), 📹 Kamera (tap to turn on video when comfortable).
  - [x] Picture-in-Picture (PiP) video layout: Main viewport displays partner's video stream (or avatar if video is off), with a floating self-camera preview box in the bottom corner.
- [x] **Advanced Pre-Match Filters (Lobby Modal) (DONE)**:
  - [x] **Automatic Language Alignment (Default)**: Automatically pairs users based on their active Profile learning direction (`sr_to_en` vs `en_to_sr`).
  - [x] **Country / Region Selector**: Filter by specific regions (*Svejedno / Srbija / Bosna i Hercegovina / Crna Gora / Dijaspora*).
  - [x] **Gender Preference**: Optional filter (*Bilo ko / Samo Žene / Samo Muškarci*).
  - [x] **Medium Filter**: Optional preference (*Svejedno / Želim razgovor glasom / Samo kuckanje tekstom*).
- [x] **Safety, Anti-NSFW Moderation & Legal Protection Shield (DONE)**:
  - [x] **🔞 18+ Safety & Community Pledge**: Mandatory one-time confirmation modal before unlocking camera/video access for legal and app store compliance ("Nulta tolerancija na neprimereno ponašanje i golotinju. Trajni ban prekršiocima").
  - [x] **🛡️ 2-Second "Safe-Connect" Initial Frosted Blur**: New video streams start with a gentle frosted blur for 2 seconds to eliminate sudden jump-scares, lifting automatically once safe.
  - [x] **⚠️ NSFW Panic Shield (2-Button Choice)**: 1-click `🚨 Štit / Prijavi` button instantly blacks out / blurs the screen with an authoritative warning overlay, auto-mutes, and gives the user two explicit choices: `⏭️ Sledeći Sagovornik (Preporučeno & Trajni Ban)` or `✅ Sve je u redu / Ostani (Odblokiraj ekran)`.
  - [x] Quick-action `⏭️ Sledeći Sagovornik` (Skip) and `🚫 Blokiraj` buttons always accessible.
- [x] **⭐ "Dodaj u Prijatelje" (Save as Study Buddy) (DONE)**: 1-click button at the top of the chat or disconnect screen to save partner to `serbolingo_exchange_friends` with generated room code, with saved buddy list and 1-click invite in the lobby.

</span>

### 🛡️ Priority 43.3: Community Moderation, Dual-Button Safety & Appeals Architecture (Client-Side Done, Cloud Next)

<span style="color:#888">

- [x] **Dual-Button Architecture (Separation of Report vs. Block) (DONE)**:
  - [x] **🚩 Prijavi (Report - Community Strike) (DONE)**:
    - Adds +1 strike to the reported user's community record.
    - Requires **4 unique reports from 4 distinct users** before any global timeout/ban triggers (prevents trolling, accidental clicks, and griefing).
    - **Crucial Rule**: Reporting does **NOT** automatically block the user for the reporter. Unless the reporter also clicks "Blokiraj", they remain eligible to match in the future.
  - [x] **🚫 Blokiraj (Block - Personal Exclusion) (DONE)**:
    - 100% personal exclusion. Immediately excludes the user from the reporter's matchmaking pool forever.
    - Persisted in `serbolingo_exchange_blocked` and manageable in Lobby ("Upravljaj blokiranim korisnicima").
    - Users can view their blocked list and click `Odblokiraj` anytime to restore them.
- [x] **Progressive Escalation Ban Ladder (Escalating Timeouts) (DONE)**:
  - [x] **Strike 1** (4 unique reports): **1-Hour Timeout** (cooldown period).
  - [x] **Strike 2** (+4 unique reports): **4-Hour Suspension**.
  - [x] **Strike 3** (+4 unique reports): **24-Hour Suspension** (1 Full Day).
  - [x] **Strike 4** (+4 unique reports): **7-Day Lockout** (1 Full Week).
  - [x] **Strike 5** (+4 unique reports): **Permanent Ban (Permaban)**.
  - [x] **Active Suspension Display (DONE)**: Banned users see a locked matching button with live countdown timer (*"Privremeno ste suspendovani iz razgovora. Preostalo vreme: 38m 12s"*).
- [x] **"Warning First" Policy (No Sudden Instant Bans Even for Emergencies) (DONE)**:
  - [x] Even for emergency triggers or severe complaints, users receive a prominent **Formal Community Warning (`⚠️ Zvanična Opomena Zajednice`)** first rather than an instant ban.
  - [x] User must click *"Razumem i Prihvatam"* before joining further sessions. Progressive bans apply only if violations continue.
- [x] **Human Review & Appeals System (`📩 Podnesi Žalbu / Appeal`) (DONE)**:
  - [x] Suspended users receive an in-app `[Podnesi Žalbu]` button to explain their case (e.g., false report by a troll).
  - [x] Human moderator review logs & simulation hooks (`resolveAppeal`). If the report was false or malicious, the strike is revoked immediately, user is reinstated.

</span>

- [ ] **Real-People Cloud Backend & WebRTC P2P Signaling (Phase 3 Integration - Future)**:
  - [ ] Free Supabase / Firebase Realtime queue for real device-to-device matchmaking without expensive Node backends.
  - [ ] WebRTC Peer-to-Peer direct connection via free public Google STUN servers (`stun.l.google.com:19302`) for low-latency live microphone voice calls and video feeds.
  - [ ] **Hybrid Fallback Guarantee**: If the real human queue is empty (e.g. 3 AM scenario), automatically pairs with the 12 AI Personas so learners never experience dead waiting screens.

> [!NOTE] ðŸŒ **Multi-Language Scaling**: Persona definitions and matchmaking direction logic are modular (sr_en, es_en, de_en, etc.), ready to inherit new language pairs in Priority 48.

## ✅ Priority 44: Smart Grammar Tooltips & Interactive Word Inspector (DONE)
- [x] **Smart Grammar Tooltips**: Tapping any word in lessons or feedback prompts shows instant morphology, Serbian case tags (Akuzativ, Genitiv, Dativ/Lokativ, Instrumental, Množina), verb tenses, root lemma, translation, audio pronunciation, and 1-tap Flashcard saving.

## ✅📱🎬 Priority 45: SerboReels — Short-Form Video Immersion & Tap-to-Translate (DONE)
> **Status**: Completed (Benchmark from Kiku, Migaku & Lingopie)  
> **Concept**: Learn Serbian & English through a high-dopamine vertical swipeable feed of short, authentic cultural video clips (similar to TikTok, Reels, or Kiku) paired with interactive bilingual subtitles and automated SRS flashcard extraction.

<div style="color:#888">

- [x] <span style="color:#888">⚫ **1. Short-Form Immersion ("TikTok / Reels" Habit Loop) (DONE)**:</span>
  - <span style="color:#888">⚫ Vertical feed of 10–30 second real video clips turning language learning into passive entertainment with full mobile viewport ratio.</span>
  - <span style="color:#888">⚫ Zero lag on low-end mobile phones with clean play/pause tap overlay, audio pronunciation toggle, and clip switching.</span>
  - <span style="color:#888">⚫ Explore View placement positioned directly above "Izvorni Govor" for instant discovery.</span>
- [x] <span style="color:#888">⚫ **2. Authentic Balkan Pop Culture & Media Curation (DONE)**:</span>
  - <span style="color:#888">⚫ **Cult Serbian Cinema**: Iconic 15-second scenes from legendary movies (*"Ko to tamo peva"*, *"Maratonci trče počasni krug"*, *"Munje!"*, *"Lepa sela lepo gore"*).</span>
  - <span style="color:#888">⚫ **Dubbed Cartoons**: Nostalgic clips like *Sunđer Bob* (SpongeBob in Serbian), *Meda Padington*, and *Kralj Lavova*.</span>
  - <span style="color:#888">⚫ **Street Humor & Real-Life Dialogues**: Belgrade cafe ordering, taxi ride chats, market negotiations (*Kafić*, *Taksista*, *Kalenić pijaca*, *Guča trubači*, *Burek i jogurt*).</span>
- [x] <span style="color:#888">⚫ **3. Deep Learning Engine & Flashcard Integration (DONE)**:</span>
  - <span style="color:#888">⚫ **Tap-to-Translate Subtitles**: Built directly on our interactive word inspector. Clicking any subtitle word in the video instantly pauses the clip, reveals the translation + case/grammar breakdown, root lemma, and audio pronunciation.</span>
  - <span style="color:#888">⚫ **Auto-Save to SRS Flashcards**: One tap on the star (★) immediately adds the word into the Tinder-style SRS Flashcard deck in `srs-engine.js` with +10 XP bonus.</span>
  - <span style="color:#888">⚫ **Bilingual Karaoke Glow & Word Seek**: Real-time simultaneous word/phrase lighting matching the video audio rhythm across both languages, 1-tap word seek jumping playback directly to the spoken moment, profile direction sync, and interactive word inspector on all words.</span>
  - <span style="color:#888">⚫ **Habit Loop Gamification**: Watching 3 reels awards +15 XP and triggers fanfare/confetti celebration.</span>

</div>

> [!NOTE] 🔄 **QA REVISIT**: Come back once we finish building everything to:
> 1. Test all SerboReels features end-to-end on real devices (play/pause, timed line-by-line subtitles, word inspector, XP awards) — verified all 12 clips updated with active 200 OK YouTube videos, 1-on-1 exact transcribed spoken dialogue on Clip 1, zero-clipping generous subtitle card (100% text visible across all lines), cough-aware dialogue timing for Line 2, natural unskewed karaoke sync, middle-centered right action rail (no overlap), 1-tap word jump/seek to spoken timestamp, postMessage playback sync, direct YT link fallback, TikTok scrubber bar with ⏪ -5s rewind, auto-loop, clean header without swap button, and global profile direction sync.
> 2. Fix any bugs or UI overflow issues found during testing.
> 3. Upgrade SerboReels to work with **other languages** beyond Serbian ↔ English (multi-language clip support).

## ✅🐛 Priority 46: In-App Bug, Error & Feedback Reporting System ("Prijavi Problem") (DONE)
- [x] **In-App Report Modal (DONE)**: Accessible from Profile/Settings via a "Prijavi Problem" button. Clean 2-tab modal (Novi Izveštaj / Istorija). Users select a category (Bug, UI Greška, Pogrešan Prevod, Predlog, Ostalo) and describe the issue with tactile haptics.
- [x] **Automatic Diagnostic Snapshot (DONE)**: On submit, the engine silently captures device tier (FLAGSHIP / MID / BUDGET), cores, RAM, browser/OS, viewport and screen resolution, pixel ratio, current view, dark mode state, app version (v13), PWA standalone status, localStorage size, and buffer of the last 10 JavaScript errors and unhandled promise rejections.
- [x] **Webhook Delivery (DONE)**: Direct Discord webhook payload with color-coded embed, device diagnostic grid, error traces, and timestamp. Works with any custom webhook endpoint; configurable in-app via collapsible advanced settings.
- [x] **Bug Hunter XP Reward (DONE)**: Users earn +25 XP and a celebration toast for their first 3 submitted reports, with progress tracking towards "Bug Hunter Veteran" milestone.
- [x] **Report History & Local Persistence (DONE)**: 100% offline-resilient local persistence in `localStorage` (`serbolingo_bug_reports`). Users can review all past submissions, status badges (Poslato, Primljeno, U obradi, Rešeno), IDs, and timestamps, with an option to clear history.

> [!NOTE] 🌐 **Multi-Language Scaling**: This system is completely language-agnostic — it works identically for Spanish, German, Japanese, or any future language pack.
## ✅💬 Priority 47: Global Community Forum & Discussion Hub ("Forum Zajednice") (DONE)
- [x] **Grammar Q&A Board (DONE)**: Structured channel for grammar dilemmas (Dativ vs. Lokativ, reflexive pronouns, verb aspects). Supports rich formatting, tags (`#padezi`, `#glagoli`), accepted answer badges (`✓ Rešeno`), and instant "🤖 Pitaj AI Tutora" pedagogical generator (`community-forum.js`).
- [x] **Culture & Media Discussions (DONE)**: Curated threads for Balkan movies (*Ko to tamo peva*, *Maratonci*, *Munje*), kafana traditions, music recommendations, and travel tips.
- [x] **Study Buddy Finder (DONE)**: Language exchange hub for finding tandem partners (A1–B1) with timezone and practice goals.
- [x] **Upvote & Reputation System (DONE)**: Tactile haptic upvoting on threads and replies with live counters. Gamified rewards: `+5 XP` for new discussions, `+15 XP` for helpful answers, and `+25 XP` bonus for 3+ upvotes.
- [x] **10 Authentic Pre-Populated Seed Discussions (DONE)**: High-quality linguistic and cultural threads ready to explore on day one.
- [x] **Moderation & Safety (DONE)**: 1-click report flag (`🚩 Prijavi`) hides inappropriate content locally. Full author deletion controls for own posts.
- [x] **Seamless Profile & Community Hub Integration (DONE)**: High-visibility card in Profile view (`view-profile`) alongside bug reporting, and dedicated modal `#forum-modal`.

> [!NOTE] 🌐 **Multi-Language Scaling**: Forum category tags (`langPair`) auto-expand per language (e.g. Spanish Grammar, German Culture, Japanese Exchange) when new language packs are unlocked in Priority 48.
## 🌍 Priority 48: The Global Polyglot Ecosystem ("Svet Jezika")
> **Core Mandate**: Scale SerboLingo into a multi-language empire while keeping the initial Google Play app download size **ultra-lightweight (<15 MB)** across all languages.

- [ ] **1. Master Concept ID Schema & Universal Language Decoupling**:
  - [ ] Transition the database to a universal concept-based architecture where each entry (e.g., Concept #0001 = "water") contains translations for English, Serbian, Spanish, German, French, Japanese, etc.
  - [ ] Zero engine rewrites: Core algorithms (SuperMemo-2 SRS, Mistake Vault, Arcade, Reels, Stories, Trophy Cabinet, Leagues) inherit all language packs dynamically.
- [ ] **2. Language Pack Scaling**:
  - [ ] 3,000 words per pack for A1–B1 foundations.
  - [ ] 5,000 words per pack for B2 working fluency.
  - [ ] 15,000 words per pack for C2 native mastery.
  - [ ] Initial Target Languages: Spanish (ES), German (DE), French (FR), Japanese (JP), and English for native Serbian speakers (RS to EN).
- [ ] **3. The 15 MB Polyglot Audio & Dictionary Architecture (No Pre-bundled Bloat)**:
  - [ ] **Pure Text Storage (~2–3 MB Total)**: All 15,000 words, grammar rules, cases, and example sentences per language are stored strictly as compressed JSON text in IndexedDB. Text takes up virtually zero space.
  - [ ] **On-Demand Streaming (Duolingo Pattern)**: Never bundle hundreds of megabytes of pre-recorded MP3 files into the app download. Audio is fetched dynamically over HTTPS only when the user opens that specific lesson.
  - [ ] **Smart In-Memory Rolling Cache (~5 MB Cap)**: The app keeps a rolling memory cache (`window._serbolingoAudioCache`) capped at 100 items for instant 0ms replays and offline practice during active sessions, automatically evicting old clips to prevent mobile RAM or storage bloat.
  - [ ] **Zero-Byte Native Device TTS on Android & iOS (0 MB Footprint)**: Prioritize the phone's native built-in speech engine (Google Speech Services / iOS SpeechSynthesis). The app passes the text string to the OS hardware, which speaks it aloud natively with **zero audio bytes stored on the device**.
- [ ] **4. Full Engine & Gamification Inheritance**:
  - [ ] Every language pack automatically inherits all existing systems — SuperMemo-2 SRS, Mistake Vault, Tinder Swipe Reviews, Arcade with 40 minigames, Grammar Sandbox, SerboReels, Smart Stories, Trophy Cabinet, Streak Society, Leagues, and Hardcore Immersion Mode.
- [ ] **5. Dynamic Language Switcher**:
  - [ ] Profile setting to swap active language pair without losing progress. All XP, streaks, and SRS data tracked independently per language.

> [!NOTE] 🎯 **The 15 MB Rule**: By streaming audio on demand, caching temporarily in rolling memory, and leveraging native OS speech synthesizers, the initial app download on the Play Store will always remain between 10–15 MB, regardless of whether SerboLingo has 1 language or 10 languages.

## ✅🎯 Priority 49: AI Accent Coach & Waveform Pitch Matcher (DONE)

<span style="color:#888">

- [x] **Real-Time Voice Pitch Overlay (DONE)**: Uses Web Audio API (`AudioContext` & `AnalyserNode`) to capture the user's spoken Serbian and plots their real-time pitch waveform on an HTML5 `<canvas id="pitch-canvas">` against native melodic contours (`pitch-accent.js`).
- [x] **4 Melodic Pitch Accents (DONE)**: Fully maps Kratkosilazni, Dugosilazni, Kratkouzlazni, and Dugouzlazni with visual SVG curves, audio pronunciation samples, and phonetic guides.
- [x] **0-100% Pronunciation Score (DONE)**: Real-time algorithmic comparison of user pitch frequency against target contours with visual percentage match display (`#match-score`).
- [x] **Arcade Integration (DONE)**: Dedicated Arcade tile ("Pitch Accent") launching interactive visualizer and recording suite.

</span>

> [!NOTE] 🔍 **QA REVISIT**: Come back once we finish building everything to thoroughly test real microphone input, canvas waveform rendering, and match accuracy percentages across physical mobile (iOS Safari / Android Chrome) and desktop devices.

## ✅🏺🍽️ Priority 50: Authentic Serbian Customs, Cultural Etiquette & Kafana Food/Dialects ("Balkanski Običaji & Gastronomija") (DONE)
<div style="color:#888">

- [x] <span style="color:#888">**1. Cultural Etiquette & Unspoken Social Rules ("Balkanski Bonton") (DONE)**:</span>
  - <span style="color:#888">[x] **The Sacred Toast ("Živeli!")**: Direct eye contact rule with 7-year superstition note, audio pronunciation, and cultural context.</span>
  - <span style="color:#888">[x] **Krsna Slava Customs**: Full ritual walkthrough — Slavski kolač, Koljivo/Žito, sveća, vino, patron saint traditions, and greeting the host (*"Srećna slava, domaćine!"*).</span>
  - <span style="color:#888">[x] **Guest Etiquette in Balkan Homes**: Taking off shoes, domestic coffee & slatko / homemade juice, gift bags (coffee 200g, ratluk, wine).</span>
  - <span style="color:#888">[x] **Hospitality & Taboo Breakers**: Fighting over the bill ("otimanje za račun") and respectful forms of address (*Čika, Teta, Brate, Kume*).</span>

- [x] <span style="color:#888">**2. Gastronomy & Kafana Culture ("Kafanski Rečnik & Trpeza") (DONE)**:</span>
  - <span style="color:#888">[x] **Iconic Balkan Dishes Database**: 30 new words added to `seed-data.js` (v3.0) and IndexedDB for Kajmak, Ajvar, Prebranac, Sarma, Karađorđeva šnicla, Domaća pogača, Pečenje, Burek sa sirom/mesom, Meze, Šljivovica, Ćevapi.</span>
  - <span style="color:#888">[x] **Kafana Ordering Dialogues**: Authentic ordering by the 10-piece (*"deset upola sa lukom"*), waiter communication, and live song requests from tamburaši.</span>

- [x] <span style="color:#888">**3. Regional Dialects & Accent Variations ("Kako Priča Balkan") (DONE)**:</span>
  - <span style="color:#888">[x] **Niš & Southern Serbian**: Dropping cases playfully, signature terms (*"kude si", "nemoj se jediš", "ću dođem", "merak", "lele", "ću te izejem"*).</span>
  - <span style="color:#888">[x] **Vojvodina & Novi Sad**: Melodic cadence, phrases (*"ta nemoj kasti", "gari", "polako samo"*).</span>
  - <span style="color:#888">[x] **Montenegrin Coast & Primorje**: Mediterranean rhythm, loanwords (*"pomalo", "fešta", "gušt"*).</span>

- [x] <span style="color:#888">**4. Multi-Touchpoint Integration Architecture (DONE)**:</span>
  - <span style="color:#888">[x] Expanded into [`slang.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/slang.js) with 3 new interactive tabs: 🥂 Bonton, 🍖 Trpeza, and 🗺️ Dijalekti.</span>
  - <span style="color:#888">[x] Injected two dedicated cultural skill nodes (`balkanski_bonton` & `kafanska_trpeza`) in [`skill-tree.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/skill-tree.js) with rich visual guidebooks.</span>
  - <span style="color:#888">[x] Enriched Explore Hub ([`explore-hub.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/explore-hub.js)) with Slava Bonton and Alan Ford comic dialogue culture guides.</span>

</div>

## 📢🚀 Priority 51: Zero-Dollar Organic Marketing, ASO & Community Launch Playbook ("Organski Rast & Lansiranje")
> **Status**: Planned (Zero Ad-Spend Customer Acquisition)  
> **Concept**: A proven organic go-to-market strategy to acquire the first 100–300+ paying subscribers without spending a single dinar on paid advertising, leveraging targeted diaspora hubs, expat groups, viral short-form media, and App Store Optimization.

- [ ] **1. App Store Optimization (ASO) Engine**:
  - [ ] **Optimized Title & Subtitle Formula**:
    - Primary Title: *"SerboLingo: Learn Serbian Fast"*
    - Subtitle / Tagline: *"English to Serbian Dictionary & Grammar (Offline)"*
  - [ ] **High-Volume Search Keywords**:
    - Target phrases: *learn Serbian, Serbian vocabulary, Serbian Cyrillic, Serbian audio lessons, Serbian English translation offline, Serbian cases padeži*.
    - High-conversion screenshot cards demonstrating Cyrillic tracing, SerboReels video immersion, and 100% offline functionality.

- [ ] **2. Free Community Outreach & Niche Channel Infiltration**:
  - [ ] **Reddit Communities**:
    - Active participation in `r/serbian`, `r/serbia`, `r/languagelearning`, and `r/eupack`.
    - Provide genuine value (answering grammar questions, clarifying case declensions, Cyrillic vs. Latin guides) and share natural links to the app.
  - [ ] **Foreigner & Expat Facebook Groups**:
    - Target: *"Expats in Belgrade"*, *"Living in Serbia"*, *"Foreigners in Novi Sad"*.
    - Serve digital nomads, foreign spouses, and professionals needing conversational survival Serbian.
  - [ ] **Serbian Diaspora Communities (The Secret Monopoly Weapon)**:
    - Target: Millions of Serbians in the US, Australia, Canada, Germany, Austria, and Switzerland.
    - Heritage language angle: Serbian parents who want their children to learn Cyrillic and speak with grandparents back home.

- [ ] **3. High-Dopamine Short-Form Media (TikTok & Instagram Reels)**:
  - [ ] **High-CTR Video Concepts**:
    - *"3 Serbian words that don't exist in English"* (e.g., *Inat*, *Merak*, *Doček*).
    - *"How to order coffee in Belgrade (Latin vs. Cyrillic)"*.
    - *"The 7 Serbian cases made easy in 30 seconds"*.
  - [ ] Direct link-in-bio leading to Play Store / PWA download.

- [ ] **4. The 3-Phase Zero-Dollar Launch Roadmap**:
  - [ ] **Phase 1 (Closed Beta & Review Seeding)**: Share 20–30 free Monthly VIP promo codes on `r/serbian` in exchange for honest initial reviews, priming the store algorithm.
  - [ ] **Phase 2 (Indie Developer Story Public Launch)**: Share the authentic creator journey (*"I built a fast, 100% offline Serbian learning app to fix X"*).
  - [ ] **Phase 3 (Consistent Content Rhythm)**: Publish 2–3 short videos or community guides weekly to maintain compounding organic installs.

---

## ✅ 💎 Priority 52: Tactical Diamond Hint Engine (Scaffolded Lifelines & Word Discovery) (DONE)
<div style="color:#888">

> <span style="color:#888">**Status**: Completed (In-Lesson Assistance & Gem Sink — v26)</span>  
> <span style="color:#888">**Concept**: A non-punitive assistance mechanism allowing learners to spend consumable Diamonds/Gems (never XP) to overcome recall blocks ("tip-of-the-tongue" phenomenon) through first-letter hints or 50/50 option elimination.</span>

- [x] <span style="color:#888">**1. Consumable Gem Economy & Safe Pricing (`hint-engine.js`)**:</span>
  - [x] <span style="color:#888">Deducts 5 💎 atomically via `LeagueEngine.spendGems` / `state.gems` upon hint activation.</span>
  - [x] <span style="color:#888">Keeps user XP, leaderboard rank, hearts, and streak 100% protected (zero penalty).</span>
  - [x] <span style="color:#888">Integrated 350ms debounce & single-use lock per question to prevent accidental double-tap gem deductions.</span>
- [x] <span style="color:#888">**2. Scaffolded First-Letter Retrieval (Typing, Fill-in-the-Blank, Cloze, Speaking, Word Order & Hangman)**:</span>
  - [x] <span style="color:#888">Reveals the first letter + underscores (`p _ _ _ _`) across typing (`fill_blank`), speaking, and `cloze.js`, plus next-word tile highlight in `word_order` and free letter reveal in `hangman`.</span>
  - [x] <span style="color:#888">Full Unicode parity: preserves Serbian Latin diacritics (č, ć, ž, š, đ) and Cyrillic script.</span>
- [x] <span style="color:#888">**3. 50/50 Multiple-Choice Distractor Elimination**:</span>
  - [x] <span style="color:#888">Eliminates `min(2, wrong - 1)` incorrect options (strikes out 2 wrong choices on 4-option picture/listening/alphabet questions, or 1 wrong choice on 3-option MCQ/dialogue questions).</span>
  - [x] <span style="color:#888">Always preserves 1 correct answer (including polysemy alternates) and ≥1 plausible distractor.</span>
- [x] <span style="color:#888">**4. Tactile UI & Feedback**:</span>
  - [x] <span style="color:#888">`💡 Pomoć -5💎` button positioned unobtrusively in `#lesson-action-row` and Cloze submit bar.</span>
  - [x] <span style="color:#888">Subtle gold glow, micro-haptic pulse (`TouchHaptics.vibrate('tap')`), and live remaining diamond balance badge.</span>

</div>

---

## ✅ 🪜 Priority 53: 3-Stage Lesson Difficulty Ladder & Expanded Beginner Lexicon (250 Core Words, Phrases & Sentences Hub) (DONE)
<div style="color:#888">

> <span style="color:#888">**Status**: Completed (Curriculum Progression & Anti-Boredom Architecture — v23)</span>  
> <span style="color:#888">**Concept**: Overhaul the introductory learning loop to eliminate repetitive 10-word cycling by expanding the beginner lexicon to 250 high-frequency words structured in an intra-lesson 3-stage progressive difficulty ladder (Recognition ➔ Assembly ➔ Production).</span>

- [x] <span style="color:#888">**1. Expanded 250 Beginner Lexicon Pool (basics-data.js)**:</span>
  - [x] <span style="color:#888">Broadens the introductory tier to 250 high-frequency words across 25 levels × 10 items per level covering Greetings, Pronouns, Verbs, Food, Home, City, Nature, Emotions, and Socializing with 100% Cyrillic/Latin script parity and phonetics (`window.BASICS_CATALOG`).</span>
- [x] <span style="color:#888">**2. 1-to-1 Spotlight System for Phrases & Sentences**:</span>
  - [x] <span style="color:#888">Every single word has exactly 1 dedicated phrase (250 Spotlight Phrases) and 1 dedicated sentence (250 Spotlight Sentences) built from that exact vocabulary word.</span>
- [x] <span style="color:#888">**3. 3-in-1 Stage Hub Bottom Sheet Modal (#basics-hub-modal)**:</span>
  - [x] <span style="color:#888">Intercepts taps on the "Osnove (Basics)" bubble in the Skill Tree.</span>
  - [x] <span style="color:#888">Allows learners to freely choose between:</span>
    - <span style="color:#888">🔤 **Faza 1: Reči (Core Words)**: Word recognition with MCQ, picture choice, and native audio.</span>
    - <span style="color:#888">💬 **Faza 2: Fraze (Phrase Assembly)**: Assembling learned words into 2-3 word blocks with word ordering, phrase MCQ, and listening.</span>
    - <span style="color:#888">📝 **Faza 3: Rečenice (Full Sentences)**: Producing complete thoughts with fill-in-the-blank (anchor word missing), sentence unscramble, and listening.</span>
  - [x] <span style="color:#888">Live progress tracking per stage (`Nivo X/25 • Y/250 naučeno`) with animated gradient progress bars.</span>
- [x] <span style="color:#888">**4. Fresh 10 Pagination & Lesson Flow**:</span>
  - [x] <span style="color:#888">Dedicated `QuestionEngine.generateBasicsLesson` engine generating 10 balanced questions per level.</span>
  - [x] <span style="color:#888">Seamless Fresh 10 completion screen (`➡️ Sledećih 10 lekcija`, `⬅️ Prethodnih 10`, `🔁 Ponovi ovih 10`, `🏠 Završi i vrati se na stablo`).</span>
  - [x] <span style="color:#888">Integrated with Skill Tree crown progression, XP rewards, haptics, and swipe-to-dismiss physics.</span>

</div>

---

## 🏫 Priority 54: "Učionica" Virtual School Syllabus & Homeroom Academy (Standalone Mode)
> **Status**: ✅ COMPLETED (v27 + Učionica 2.0 v28 Full A1→C2 Academy Upgrade)  
> **Concept**: A dedicated, standalone school classroom experience alongside the casual Skill Tree. Mimics a real academic semester with daily 15–20 minute structured periods (Warm-up, Whiteboard lecture, Guided practice, Pop quiz, Homework), weekly Friday exams, and A/B/C report cards.

- [x] **1. Dual-Track Mode Switcher (Skill Tree vs. Učionica)**:
  - [x] Top-level switcher on the home screen: 🌳 *Stablo Veština* (Casual, gamified) vs. 🏫 *Učionica* (Structured, academic) in `index.html` + `classroom.js`.
  - [x] 100% synchronized state: XP, Diamonds, streaks, daily history, leagues, and learned vocabulary sync between both modes (`app.js`, `classroom.js`).
- [x] **2. Academic Syllabus Architecture (Semesters & Weeks)**:
  - [x] Structured into Semesters (*Semestar 1: Osnovna Škola* & *Semestar 2: Srednja Škola*), 4-week thematic blocks, and 5 daily periods per week (40 total periods).
  - [x] Week 1: Sounds & Cyrillic/Latin Alphabet; Week 2: Numbers & Politeness; Week 3: Essential Nouns; Week 4: Sentences & Verb "To Be" (+ Semestar 2 Weeks 5–8).
- [x] **3. The 5-Part Daily Period (15–20 Mins)**:
  - [x] **1. Roll Call & Warm-Up (2 min)**: Profesorka Ana greets student by name and recalls yesterday's core concept + audio sample.
  - [x] **2. The Whiteboard / Lecture (4 min)**: Interactive chalkboard with visual vocabulary/alphabet cards, grammar callouts, `1.0x` / `0.75x` speed toggle, and TTS `app.speakPhrase` audio explanations.
  - [x] **3. Guided Practice (5 min)**: 5 interactive exercises via `QuestionEngine` with teacher guidance and hints enabled.
  - [x] **4. Pop Quiz (5 min)**: Independent verification of the day's lesson without hints (`HintEngine` disabled during `classroom_quiz` & `classroom_exam`).
  - [x] **5. Homework & Dismissal (2 min)**: Grade calculation + 3-card evening review pack saved per day and accessible in the week drawer.
- [x] **4. Friday Exams, Report Cards & Office Hours (Dopunska Nastava)**:
  - [x] **Friday Cumulative Exam**: 10-question comprehensive test of the week's material (60% passing threshold).
  - [x] **Dnevnik & Svedočanstvo (Report Cards)**: Letter/numeric grades (**5/A, 4/B, 3/C, 2/D, 1/F**) evaluating real per-domain Pronunciation, Vocabulary, and Grammar accuracy.
  - [x] **Office Hours (Dopunska Nastava)**: Friendly 5-minute remedial review triggered automatically if a Friday exam scores `<60%` before unlocking next Monday.
  - [x] **Semester Graduation Diplomas & Slow Audio (v27 Plus-One)**: Celebratory bilingual **Semester Diploma Certificates** on passing Semester Finals (viewable in Dnevnik & Semester header, offline PNG canvas export + Web Share/Clipboard copy) and persisted **`1.0x` / `0.75x` audio speed toggle** across Whiteboard lecture & Roll Call cards (`app.speakPhrase` rate support).
- [x] **5. "Učionica 2.0" Complete A1 → C2 Academy & Anti-Boredom Upgrade (Priority 54.2 — v28)**:
  - [x] **Full 4-Semester A1 → C2 Curriculum**: Expanded from 2 to **4 Semesters × 16 Weeks × 80 Periods** (*Semestar 1 Osnovna Škola A1* ➔ *Semestar 2 Gimnazija A2* ➔ *Semestar 3 Fakultet B1–B2* ➔ *Semestar 4 Akademija C1–C2*), covering **100% of all 137 `SEED_DATA` categories** across all 7 grammatical cases, verb tenses/aspects, conditional/imperative moods, slang, dialects, culture, law/business/science, and C2 mastery.
  - [x] **Pedagogical Alignment & Lecture-Synced Drills**: Week 1 Day 3 renders & quizzes all **8** special Serbian letters (`Č, Ć, Dž, Đ, Lj, Nj, Š, Ž`); Week 2 Day 1 orders digits `1–10` sequentially while Day 2 focuses on `11–1000` & time; Week 4 Day 1 teaches curated *BITI* cards; Guided Practice & Pop Quizzes prioritize today's exact Whiteboard items + 1 yesterday recap item.
  - [x] **Interactive Chalkboard Controls**: Live persisted `Lat` / `Ћир` board script toggle, `🙈` Blind Self-Test Flip mode with per-card tap-to-peek, and `1.0x` / `0.75x` speed toggle.
  - [x] **Fun Anti-Boredom Modes & Test-Out**: 16 Thursday *"Izlet / Field Trip"* multi-turn interactive scenes with Profesorka Ana coaching, Wednesday *"Veliki Odmor"* 60s Recess Speed-Blitz (`+5 💎` on beating Marko's `80+` pts), **`⚡ Preskok` Week Test-Out** (`80%+` unlock threshold with `HintEngine` hints locked during `classroom_testout`), and Homeroom Classmates Leaderboard (*Rang Lista Odeljenja* & `🌟 Đak Gen.` / `#1 Honor`).
- [x] **6. "Učionica 2.1" Primary Foundation, Latin-Only Teaching & 0–1,000 Numbers (Priority 54.3 — v29)**:
  - [x] **100% Latinica School Track**: Removed Cyrillic from Učionica lectures and board controls; Week 1 systematically teaches all **30/30** Latin letters across Day 1 (`A–K`, 11), Day 2 (`L–Z`, 11), Day 3 (`Č, Ć, Dž, Đ, Lj, Nj, Š, Ž`, 8), followed by Day 4 **Prvo Čitanje** (10 decodable starter words bridging letters into real reading before the park Field Trip) and Day 5 Cumulative Latin Exam.
  - [x] **Complete 0–1,000 Numbers & Live Builder**: Added 20 missing number entries (`nula`, `trinaest`–`devetnaest`, `šezdeset`–`devedeset`, `dvesta`–`devetsto`, bumping `SEED_DATA_VERSION` to `5`) to [`seed-data.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/seed-data.js); Week 2 progresses Day 1 (`0–10`) ➔ Day 2 (`11–19` & tens `20–90`) ➔ Day 3 (`100–1000` + interactive **Number Builder** widget `numberToSerbian` with ±1/±10/±100 controls, breakdown & TTS audio) ➔ Day 4 Politeness (`molim/hvala/izvinite/koliko košta?`).
  - [x] **Grammar Mini-Tables, Full Calendar Board & Dynamic Question Scaling**: Added `GRAMMAR_MINI_TABLES` compact 2-column reference charts inside Whiteboard tips, compact 2-column grid for 9+ card boards (including all **7 days + 12 months** in Week 5 Day 2), seed-data duplicate suppression, and dynamic Practice/Quiz question scaling (`getPracticeQuestionCount` / `getQuizQuestionCount`).
- [x] **Učionica Polish (v31)**: Added interactive compound-number MCQs in W2 D3 Guided Practice & Pop Quiz (`buildCompoundNumberQuestions`), an optional typed `0–1,000` input box inside the Number Builder (`#classroom-num-builder-input`), and 1-tap Thursday Field Trip → Live Voice Tutor & Chalkboard launches (`#field-trip-voice-tutor-btn`).
- [ ] **Pending Real-Device QA Sweep**: Test end-to-end across all 80 periods on physical Android/iOS devices alongside Priorities 25, 37, 39, 40, 45, and 49 before Play Store launch.

---

## 🎙️ Priority 55: Spoken Voice-to-Voice AI Language Tutor (Native Walkie-Talkie Loop + Live Teacher Chalkboard)
> **Status**: ✅ COMPLETED (v30 — Zero-Anxiety Conversational AI + Real-Time Chalkboard)  
> **Concept**: A real-time spoken audio conversation partner inside both Učionica and the AI Chat hub that speaks and listens natively like a real teacher at the board, writing phrases, translations, and grammar tips live on a chalkboard as they speak.

- [x] **1. Hands-Free Walkie-Talkie Voice Loop**:
  - [x] No keyboard required (with optional typing fallback for quiet rooms). Continuous back-and-forth speech flow.
  - [x] AI teacher speaks via Web Audio API TTS (`1.0x` / `0.75x`) ➔ Screen displays pulsing audio waveform and unlocks listening mic ➔ Speech recognition transcribes utterance ➔ AI (or offline guided teacher fallback) responds cleanly with instant chalkboard + audio feedback.
- [x] **2. Live Interactive Teacher Chalkboard (`Tabla`) & Feedback**:
  - [x] Animated chalkboard where the teacher writes what is being taught line-by-line in chalk as they speak (key Serbian phrase, meaning, pronunciation cue, and grammar notes/corrections like *"💡 'Želim kafu' umesto 'Želim kafa'"*).
  - [x] Tap any phrase/word on the chalkboard to hear slow audio or save straight to SRS Flashcards (`+⭐`), plus chalk eraser/history review toggle.
- [x] **3. Scenario-Based Guided Conversations & Učionica Integration**:
  - [x] Accessible directly from **Učionica Homeroom** (talk 1-on-1 with your teacher using today's class context) AND the **AI Razgovor** launcher.
  - [x] Contextual roleplay missions: *U kafiću (Coffee order)*, *Na kiosku (Belgrade Kiosk)*, *Vožnja taksijem (Taxi navigation)*, *Upoznavanje prijatelja (Meeting friends)*, plus *Slobodan Čas (Free Teacher Chat)*.
  - [x] Clickable "Hint Ideas" chips (with audio preview) for learners who freeze and don't know what to say.
- [x] **4. Teacher Personas & Dual Online/Offline Resilience**:
  - [x] Choose your instructor: *Profesorka Ana* (warm, encouraging, patient) or *Profesor Milan* (structured, detail-oriented).
  - [x] Full Gemini API cascade online + 100% functional built-in offline multi-turn dialogue & chalkboard curriculum when offline or without an API key.

---

## ✅⚡ Priority 56: 3-Day Streak ➔ 30-Minute VIP "God Mode" All-Access Pass (DONE)
> **Status**: ✅ COMPLETED (v31 — Retention Gamification & Freemium Conversion)  
> **Concept**: A high-dopamine milestone reward granting 30 minutes of unrestricted VIP access upon achieving a 3-day continuous streak (and recurring at key milestones), allowing users to experience full premium features before hitting a paywall.

- [x] **1. Milestone Detection & Celebration Modal**:
  - [x] Automatically awarded when streak counter reaches 3 days (plus recurring milestones `[3, 7, 14, 30, 50, 100]` and one-time claim for returning day-3 learners who studied today).
  - [x] Confetti + celebration modal (`#vip-pass-modal`): *"🎉 Čestitamo! Otključao si 30 Minuta Neograničenog VIP Pristupa!"* with streak card share option.
- [x] **2. Unrestricted VIP Feature Unlocking**:
  - [x] Spoken Voice AI Tutor unlocked.
  - [x] Unlimited hearts (`∞`, zero wrong-answer heart loss in `app.js` while VIP is active).
  - [x] Full audio immersion lessons & Učionica classroom archives open.
  - [x] All Arcade and Ghost Arena modes open.
- [x] **3. Floating Header Countdown Timer**:
  - [x] Sleek gold glowing banner (`#header-vip-banner` / `#header-vip-timer`) in top app header showing remaining `MM:SS` time, plus live status/teaser card inside the Streak Hub.
  - [x] State saved in `localStorage` with `activeUntil` timestamp so the 1-second timer persists across reloads.
- [x] **4. Graceful Expiration & Soft-Sell Upgrade Hook**:
  - [x] When timer reaches `00:00`, clears VIP state cleanly and restores numeric hearts with zero progress/data loss.
  - [x] Displays session summary modal (*XP earned & words practiced*) with soft-sell next-milestone / upcoming Google Play VIP prompt.

---

## ✅ ❤️🔥 Priority 57: Dual-System RPG Health Bar, Variable Damage, Heartbeat Vignette, Alive-Only Packs & 25x/40x Combo Shield Loop (DONE)
> **Status**: ✅ COMPLETED (v34–v37 — Core Gameplay, Survival Tension & Monthly Subscription / Diamond Sink Synergy)
> **Concept**: Replaces flat 5-heart counters with two balanced systems pushing skill, survival excitement, Monthly VIP conversions (#1), Yearly VIP (#2), and Diamond spending (#3).

- [x] **1. System 1 — Survival Health Bar (`0%–100%`) & Alive-Only Health Packs (`health-engine.js`, `vip-paywall.js`)**:
  - [x] Header percentage pill (`#header-hp-btn`) + clickable `#hp-hub-modal`, Profile Health Bar (`#profile-hp-container`), variable question damage (`-10%` easy to `-30%` hard/speaking; `0%` VIP/Mistake Vault/Exams) shown symmetrically beside `Proveri` (`#lesson-damage-pill`), full-red wrong option cards (`.option-wrong`), red hit flash/shake, progressive crimson edge vignette (`<=35%`) with louder/faster speaker-friendly heartbeat strictly obeying Profile Sounds & Vibration settings, and 7 Diamond-unlockable skins (including Classic Hearts `♥♥♥♥♥`).
  - [x] **Strict `0%` Game Over (No Diamond Revives)**: Dropping to `0%` ends the lesson run cleanly (earned XP preserved), pauses new regular lessons until tomorrow's `100%` reset, and highlights **Monthly VIP (`$5.99/mo`) #1** first (with Yearly `$35.99/yr` #2, free Mistake Vault, or outside-run `100 XP` Shop refill).
  - [x] **Alive-Only Health Packs (`1%–99%`)**: Spend Diamonds while still alive via `#hp-hub-modal` for **Undo Last Hit (`10 💎`)** restoring exact last damage or **Medkit Pack (`20 💎`, `+50% HP`)**.

- [x] **2. System 2 — Cross-Lesson Combo Streak & 3 Shield Stars (`25x` Danger Zone / `40x` Full Refill)**:
  - [x] **5-Stage Pull-and-Push Healing Curve**: `0–2x` (`0%`) ➔ `3–7x` (`+1–3%` trickle) ➔ `8–15x` (`+3–11%` climb) ➔ `16–24x` (`~1x` mistake match) ➔ `25–39x` (out-heals `1.6x–1.8x` mistakes!) ➔ **`40x` Champion Free `100%` Health Refill** (cleanly cycles back to `0x`).
  - [x] **Two-Phase Risk Escalation**: Below `25x`, mistakes drop streak progressively (`-3` / `-5` / `-8`) while 3 Shield Stars sit standby. Crossing `25x` flashes a **Red Danger Warning** and arms the **3 Shield Stars**—misses break Stars (`3 ➔ 2 ➔ 1`), losing the 3rd wipes the whole streak to `0x`, and players can repair broken Stars for **`15 💎`**.
  - [x] **Anti-Farming Rules**: Same-day per-word healing cooldown (`state.comboHealedWordsToday`) + `0%` heal/streak-charging on mastered skills (`Crown >= 5`), beaten Basics/Alphabet/Classroom replays, and `0%`-damage modes.

---

## ⚡ 📢 Priority 58: Player-Powered Viral Growth, Friend Invite Milestones & Video Creator Bounties ("Organski Ambasadori")
> **Status**: Client Promo Hub Built (`promo-engine.js`, v37) · Cloud Verification Pending (`Firebase / Supabase` with `P20.3` / `P21.4`)
> **Concept**: Turns every active student into an unpaid micro-promoter earning Diamonds and VIP rewards for inviting up to `10+` friends, sharing daily, and publishing TikTok/Reels/Shorts videos.

- [x] **1. Personal Invite Hub & Referral Capture (`promo-engine.js`, `#promo-hub-modal`)**:
  - [x] Unique `SL-*` personal invite codes + `?ref=` URL auto-capture awarding `+25 💎` friend welcome bonus (1-per-device lock, self-referral blocked).
  - [x] **Tiered Friend Milestones (`0/10`)**: `1 Friend` (`+25 💎`), `3 Friends` (`+60 💎`), `5 Friends` (`+100 💎 + 30m VIP`), `10 Friends` (`+250 💎 + 3-Day VIP`), synced with cloud user accounts at launch.
- [x] **2. Daily Social Share Quests**: One-tap sharing to WhatsApp, Viber, Telegram, X, and native share sheet paying `+10 💎` once per 24h day.
- [x] **3. Video Creator Bounties (TikTok / Instagram Reels / YouTube Shorts)**: Submit video links w/ `#SerboLingo` + personal code for pending review rewards (`1,000+` views = `+150 💎`, `10,000+` views = `+500 💎` + 1-Month Free VIP!).
- [ ] **4. Backend Invite & Video Payout Verification (Pre-Launch `P20.3`/`P21.4`)**: Wire Firebase/Supabase cloud functions to verify unique friend sign-ups (preventing multi-account phone farming) and issue signed verified creator payout codes / VIP grants.

---

## 🛠️ Mobile Hardening & QA Audit Log
- **2026-11-22**:
  - **Duplicate Options Elimination**: Implemented text-level distractor deduplication in `question-engine.js` across multiple choice, picture choice, listening, and matching pairs. Prevents duplicate options (e.g., double "please" or double "molim") caused by duplicate dictionary entries across categories.
  - **Resilient Mobile Audio TTS**: Upgraded `app.js` Serbian audio cascade with immediate native device `SpeechSynthesis` fallback on Google TTS network error/403 block. Added `window._cachedVoices` pre-caching via `speechSynthesis.onvoiceschanged` to avoid empty voice lists on mobile browsers.
  - **Digraph & Cross-Script Acceptance**: Enhanced `_phoneticNormalize` with Cyrillic-to-Latin transliteration mapping and `dž` digraph normalization.
  - **Service Worker & Asset Bump**: Incremented Service Worker cache to `v14` and synchronized all 33 script tag queries in `index.html`.
  - **Speaker Stream Unblock & Referrer Policy**: Switched `index.html` to `<meta name="referrer" content="no-referrer">` and migrated audio endpoints to `client=tw-ob`, bypassing Google's GitHub hotlink block on mobile browsers.
  - **Skill Tree Audio/Mic Separation**: Standard lessons are now 100% quiet/text-safe. Added dedicated 🎧 Slušanje and 🎙️ Govor companion workout buttons to every tier in the Skill Tree.
  - **In-Lesson Safety Valves**: Added "Ne mogu sada da pričam (Preskoči)" / "Ne mogu da slušam (Prikaži tekst)" buttons during active lessons so users never fail a lesson when unable to speak or listen.
  - **Service Worker Bump to v15**: Updated `sw.js` and `index.html` asset tags to `v15`.
  - **Option B Rich Variety Curriculum**: Standard lessons restored to full rich variety (sentence fill-in-the-blank, word ordering, listening, speaking, hangman, picture choice, MCQ) paired with 1-tap "Ne mogu sada da pričam" / "Ne mogu da slušam" safety skip valves.
  - **Section Companion Workout Pooling & Bypassed Alphabet Modal**: 🎧 Slušanje & 🎙️ Govor companion workout buttons now pool vocabulary across all categories in each tier (130 to 400+ words per tier) without triggering the alphabet modal.
  - **Fresh 10 Pagination & Batching System**: Added completion screen pagination controls (`⬅️ Prethodnih 10 lekcija`, `➡️ Sledećih 10 lekcija`, `🔁 Ponovi ovih 10`, `🏠 Završi i vrati se na stablo`) with progress bars and persistent state memory.
  - **Hangman Punctuation Stripping**: Stripped non-letter punctuation marks (`?`, `!`, `.`, `,`) from target phrases in both `question-engine.js` and `app.js` so only valid spellable letters get blank slots, eliminating impossible question-mark fails.
  - **Service Worker Bump to v16**: Updated `sw.js` and all 34 script tags in `index.html` to `v16`.
  - **CORS Audio Blob Streaming & Mobile Speaker Fix (v17)**: Resolved mobile GitHub Pages audio silence. Rewrote Serbian TTS pipeline to stream audio bytes via `lingva.ml` CORS-enabled proxy into an in-memory `Blob` and `URL.createObjectURL()`, completely bypassing mobile browser `Referer` hotlink blocks. Removed premature `speechSynthesis` silence trap so native voice is only used when explicitly requested or offline, with cascade to direct `tw-ob` HTML5 audio stream.
  - **Service Worker Bump to v17**: Updated `sw.js` cache to `serbolingo-app-v17` and all 34 script tags in `index.html` to `v17`.
  - **PWA Instant Auto-Update & Lingva Bypass (v18)**: Configured `sw.js` with immediate `self.skipWaiting()` on install and message event, explicit `clients.claim()` on activate, and bypassed Service Worker caching for `lingva` audio requests. Configured `app.js` with `reg.update()`, `waiting.postMessage('SKIP_WAITING')`, and `controllerchange` auto-refresh so normal mobile browser tabs instantly switch to newest code without requiring Incognito mode or manual cache resets.
  - **Service Worker Bump to v18**: Updated `sw.js` cache to `serbolingo-app-v18` and all 34 script tags in `index.html` to `v18`.
  - **Option 2 Dual-Action Audio Architecture (v19)**: Implemented resilient automatic audio playback on listening questions backed by a graceful `NotAllowedError` catch and animated tactile 🔊 speaker button with dynamic state hints (`👆 Dodirni zvučnik da čuješ` / `🔊 Reprodukovanje...` / `🔄 Dodirni za ponovno slušanje`), ensuring flawless playback regardless of strict browser autoplay policies or mobile platform restrictions.
  - **Service Worker Bump to v19**: Updated `sw.js` cache to `serbolingo-app-v19` and all 34 script tags in `index.html` to `v19`.
  - **Version-Gated Code Cache Purge & Settings Refresh Button (v20)**: Implemented an automated pre-flight CacheStorage purge protocol in `index.html` that wipes only legacy code caches upon version bump while keeping 100% of user progress, streak, XP, and login state safe; added 1-click `app.purgeCodeCacheAndReload()` rescue button in Settings UI.
  - **Service Worker Bump to v20**: Updated `sw.js` cache to `serbolingo-app-v20` and all 34 script tags in `index.html` to `v20`.
  - **Web Audio API AudioContext Decoder & In-Memory Rolling Cache (v21)**: Solved mobile browser user gesture expiry issues across asynchronous `fetch()` operations. When tapping the speaker button or first touching the screen, `AudioContext` is pre-unlocked synchronously. When the CORS audio byte stream arrives from `lingva.ml`, the raw MP3 array buffer is fed directly into `AudioContext.decodeAudioData()` and played through a `BufferSourceNode`, rendering audio playback immune to mobile browser gesture token expiration. Added a 100-item in-memory LRU audio cache (`window._serbolingoAudioCache`) that provides instant 0ms replays without network re-fetching.
  - **Service Worker Bump to v21**: Updated `sw.js` cache to `serbolingo-app-v21` and all 34 script tags in `index.html` to `v21`.
  - **Automated Pre-Flight URL Cache-Buster & Hard Timestamped Rescue Reloader (v22)**: Completely resolved aggressive Mobile Chrome V8 bytecode and HTTP disk cache locking. Upgraded pre-flight script in `<head>` of `index.html` to automatically wipe stale caches, unregister outdated service workers, and trigger a clean `?_v=22` URL navigation on version bump, guaranteeing mobile users pull fresh HTML and JS without manual browser settings manipulation. Upgraded `app.purgeCodeCacheAndReload()` in Settings with `sessionStorage` clearance and a `?_hard=` timestamped redirect while keeping 100% of user XP, streaks, and progress safe.
  - **Service Worker Bump to v22**: Updated `sw.js` cache to `serbolingo-app-v22` and all 34 script tags in `index.html` to `v22`.
  - **3-Stage Basics Hub & 250 Core Lexicon (v23)**: Implemented Priority 53 with 250 Core Words, 250 Spotlight Phrases, and 250 Spotlight Sentences mapped 1-to-1 (`basics-data.js`). Added 3-in-1 Stage Hub modal (`#basics-hub-modal`) inside the Osnove skill tree bubble, dedicated `QuestionEngine.generateBasicsLesson` for Recognition (words), Assembly (phrases), and Production (sentences) stages, Fresh 10 pagination controls, unified question workout badges, and bump to v23 across PWA Service Worker, pre-flight cache buster, and Android Capacitor sync.
  - **Service Worker Bump to v23**: Updated `sw.js` cache to `serbolingo-app-v23` and all 36 script tags in `index.html` to `v23`.
- **2026-11-26**:
  - **4-Card Picture Choice Guarantee & Clean Prompt Rendering (v24)**: Added global `SEED_DATA` / `BASICS_CATALOG` emoji distractor fallback in `QuestionEngine.generatePictureChoice` (1 target + 3 unique distractors = 4 cards for 2×2 grid across all 5,031 seed and 250 basics items), stripped legacy nested `"What is \"...\"?"` wrappers in `app.js`, enabled post-answer grammar inspection on `picture_choice` and `hangman` target words, and resynced `www/` web assets.
  - **Scoped Post-Answer Grammar Tooltips (v24)**: Updated `GrammarEngine.wrapInteractiveWords` in `grammar-tooltips.js` so prompt instruction prefixes (`Translate:`, `Prevedi:`, `Kako se kaže`, `Arrange:`, `Spell:`, etc.) remain plain static text while only the tested target words/phrases inside quotes (or after colon prefixes) turn clickable after submitting an answer.
  - **Service Worker Bump to v24**: Updated `CURRENT_APP_VERSION`, `sw.js` cache (`serbolingo-app-v24`), all `<script src="...?v=24">` tags in `index.html`, and Settings rescue button (`app.purgeCodeCacheAndReload`).
- **2026-11-27**:
  - **Restored Full Exercise Variety Across All 3 Basics Stages (v25)**: Upgraded `QuestionEngine.generateBasicsLesson` so Stage 1 (`Reči`), Stage 2 (`Fraze`), and Stage 3 (`Rečenice`) all include 🎙️ Mic Speaking (`generateSpeaking` / `generateSpeakingSentence`), 🎯 Hangman (words & concise phrases ≤18 chars with swap guarantee), 🎧 Listening (including phrase & full-sentence audio), 🔗 Matching Pairs (4 pairs in Stages 1–2; compact 3 sentence pairs in Stage 3 via `maxPairs` parameter & adaptive `app.js` button sizing), and 💬 Mini-Dialogues, plus speaking recall in Hard mode.
  - **Service Worker Bump to v25**: Updated `CURRENT_APP_VERSION`, `sw.js` cache (`serbolingo-app-v25`), `#basics-hub-modal` subtitles, all `<script src="...?v=25">` tags in `index.html`, Settings rescue button, and `www/` sync.
  - **Tactical Diamond Hint Engine (Priority 52 — v26)**: Built standalone `hint-engine.js` (`HintEngine`) + `💡 Pomoć -5💎` footer controls in `#lesson-footer` (`index.html`), `app.js`, and Cloze (`cloze.js`). Supports atomic 5-gem spend, 350ms double-tap debounce + single-use lock, 50/50 distractor elimination across option questions, Unicode-safe first-letter scaffolding (`č, ć, ž, š, đ`, Cyrillic), `word_order` next-word highlight, free-of-mistake `hangman` reveal, and Service Worker/cache bump to `v26` synced across all 49 `www/` assets.
  - **"Učionica" Virtual School Syllabus & Homeroom Academy (Priority 54 — v27)**: Created standalone `classroom.js` (`ClassroomEngine`) + Dual-Track Home switcher (`🌳 Stablo Veština` vs `🏫 Učionica`) in `index.html`, integrated into `app.js` (`startClassroomLesson`, `checkAnswer`, `finishLesson`, `endLesson`, `navigate`, `setLearningDirection`, plus `speakPhrase` `rateOverride`), disabled hints during `classroom_quiz` & `classroom_exam` in `hint-engine.js`, guarded modal swipe conflicts in `touch-haptics.js`, and bumped Service Worker/cache/URL cache-buster to `v27` synced across all 50 `www/` assets. Feature delivers 2 Semesters × 4 Weeks × 5 Daily Periods (40 periods), 5-part period flow (Roll Call w/ yesterday recall, Whiteboard w/ TTS, `1.0x`/`0.75x` audio speed toggle & grammar callouts, Guided Practice, Pop Quiz / Friday Cumulative Exam, 3-card Evening Homework Pack), Dnevnik & Svedočanstvo report cards (Vocabulary/Grammar/Pronunciation), downloadable/shareable Semester Diploma certificates (PNG canvas + Web Share), and Dopunska Nastava (Office Hours) remedial gate on `<60%` Friday exams.
- **2026-11-29**:
  - **"Učionica 2.0" Full A1–C2 Academy, Field Trips, Recess Blitz & Week Test-Out (Priority 54.2 — v28)**: Rebuilt [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js) (2,748 lines) into a complete 4-Semester × 16-Week × 80-Period curriculum (*A1 Osnovna Škola ➔ A2 Gimnazija ➔ B1–B2 Fakultet ➔ C1–C2 Akademija*) covering **137/137 `SEED_DATA` categories**; fixed beginner pedagogy (all 8 special letters `Č, Ć, Dž, Đ, Lj, Nj, Š, Ž` shown & quizzed in W1D3, ordered digits `1–10` in W2D1 vs `11–1000 & time` in W2D2, curated *BITI* conjugation cards in W4D1, and lecture-synced Practice/Pop Quiz prioritization of today's Whiteboard cards/letters + yesterday recap); added **`⚡ Preskok` Week Test-Out** (`80%+` jump-ahead exam, locked in [`hint-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/hint-engine.js) via `classroom_testout`), interactive Chalkboard `Lat`/`Ћир` & `🙈` Blind Self-Test Flip modes, 16 Thursday *Izlet / Field Trip* roleplays, Wednesday 60s *Veliki Odmor* Recess Speed-Blitz (`+5 💎` for `80+` pts), and Homeroom Classmates Ranking (*Rang Lista Odeljenja* & `#1 Honor` / `Đak Gen.`). Synced [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) (`state.classroom` defaults + Hardcore Immersion UI refresh), bumped `v28` across [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) & [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), synced `www/`, and passed full 80-period (720-question, 16-field-trip, 4-diploma) Node VM verification.
- **2026-11-30**:
  - **"Učionica 2.1" Primary Foundation, Latin-First Alphabet & Complete 0–1,000 Numbers (Priority 54.3 — v29)**: Added 20 missing number entries (`nula`, `13–19`, `60–90`, `200–900`; 5,051 total entries, `SEED_DATA_VERSION = 5`) to [`seed-data.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/seed-data.js); upgraded [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js) (2,934 lines) to 100% Latinica instruction (`useCyrillicOnBoard() => false`, removed board Cyrillic toggle & Cyrillic quiz paths), taught all 30/30 Latin letters in Week 1 (`D1 A–K`, `D2 L–Z`, `D3` 8 specials) + `D4` *Prvo Čitanje* reading bridge (10 words), sequenced full `0–1,000` numbers across Week 2 + live interactive **Number Builder** widget (`numberToSerbian`, `setBuilderNumber`, `stepBuilderNumber`, `speakBuilderNumber`), added `GRAMMAR_MINI_TABLES` chart callouts & full 19-card Days+Months board (`W5 D2`) with duplicate suppression and dynamic Practice/Quiz question scaling; bumped `v29` across [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html), [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), & [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js), synced all 5 modified files to `www/`, and passed full 80-period (866-question, 16-field-trip, 4-diploma, 137/137-category) Node VM verification.
- **2026-12-16**:
  - **Spoken Voice-to-Voice AI Language Tutor & Live Teacher Chalkboard (Priority 55 — v30)**: Created [`voice-tutor.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/voice-tutor.js) (1,287 lines) implementing an interactive hands-free Walkie-Talkie conversation tutor (`Auto` & `Manual` mic, pulsing waveform, `1.0x`/`0.75x` speech speed, quiet keyboard fallback, Hint Idea audio chips, *Profesorka Ana* & *Profesor Milan* personas, Gemini `2.5-flash` ➔ `2.0-flash` ➔ `1.5-flash` cascade + full built-in offline multi-turn dialogues & grammar tips) paired with an animated **Live Teacher Chalkboard (`Tabla`)** that writes key phrases, translations, clickable word chips, and corrections in real time while speaking, complete with board history, eraser, and 1-tap `⭐` SRS Flashcard sync. Added optional `onDone` TTS completion callback in [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js), context-aware Homeroom button in [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js), swipe-dismiss registration in [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js), `#voice-tutor-modal` & `Voice Tutor & Tabla` launcher in [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html), bumped PWA/precache to `v30` in [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), synced all 6 files to `www/`, and verified full VM QA suite (online/offline flows, chalkboard, SRS, XSS & cleanup). Added Učionica polish revisit note under Priority 54.
- **2026-12-20 (Pre-UAF Checkpoint — Base Commit `4e4cc82`)**:
  - **Paused cleanly for Ultimate AI Foundation integration.** Verified app version `v30` (`package.json` `1.0.0`, `sw.js` `serbolingo-app-v30`, `SerboLingoDB` v7, `SEED_DATA_VERSION = 5`, `5,051` entries across `137` categories, `250` basics items).
  - **Asset & Toolchain Audit:** `www/` matches root (`0` diffs). `android/app/src/main/assets/public/` is stale (`14` files stale/missing vs `www/`; `classroom.js`, `hint-engine.js`, and `voice-tutor.js` missing). `package-lock.json` is gitignored (preserved in local snapshots). No hardcoded secrets/webhooks found (`bug-report.js` only holds an input placeholder). Host has Java `1.8.0_471` only and no Android SDK/`adb`/`android` CLI at standard paths; `npm.ps1` is blocked by default PowerShell execution policy (`npm.cmd 11.20.0` works).
  - **Backup & Resume Point:** Pre-UAF local backup snapshot and recovery rehearsal verified outside the repository (`238/238` files + `git bundle` verified; exact snapshot IDs and continuation record kept privately outside Git). Note: remote GitHub Pages / Cloudflare auto-deploy settings cannot be verified locally (`no gh-pages` branch, `no .github/workflows/`), while `app.js` and historical logs reference GitHub Pages. Next feature task when resumed: **Priority 56.1** (3-Day Streak → 30-Minute VIP "God Mode" Pass), plus syncing Android assets when authorized and checking Učionica polish items.
- **2026-12-20 (v31 — VIP Pass, Učionica Polish, Bug Fixes, Checklist Reconciliation & Android Asset Sync)**:
  - **What was built (Priority 56.1)**: Implemented the 3-day streak → 30-minute VIP "God Mode" all-access pass across [`streak-retention.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/streak-retention.js), [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js), [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js), [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html), and [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js) — recurring milestones (`[3, 7, 14, 30, 50, 100]`, day-7 freeze preserved), persistent `localStorage` countdown with 1s gold header banner (`#header-vip-banner`), unlimited hearts (`∞`), session XP/word tracking, celebration & expiration summary modals (`#vip-pass-modal`), Streak Hub card/teaser, and swipe-to-dismiss registration (25 modals).
  - **Učionica Polish & Bug Fixes**: Added typed `0–1,000` input (`#classroom-num-builder-input`) in Number Builder, 2 compound-number MCQs (`num_cmp_*`) in W2 D3 Guided Practice & Pop Quiz, and 1-tap Thursday Field Trip → Live Voice Tutor launch (`#field-trip-voice-tutor-btn`) in [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js). Fixed broken `?action=streak` PWA shortcut (`openStreakHub()` → `openStreakModal()`) in [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) and broken notification icons (`icons/icon-192.png` → `./icon-192.png`) in [`streak-retention.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/streak-retention.js).
  - **Housekeeping, Parity & QA**: Reconciled `TASKLIST.md` (`P2.1`, `P2.2`, `P5.1`, `P14.1`, `P56.1` marked done; duplicate `P6.1` merged; exact totals `91/104` overall, `60/73` unique roadmap rows). Bumped PWA/precache/rescue/script tags to `v31` (38 `?v=31` refs in `index.html` & `sw.js`, zero `?v=30`, zero UTF-8 BOM). Synced top-level web assets byte-for-byte root ↔ `www/` ↔ `android/app/src/main/assets/public/` (`0` missing, `0` stale; no Gradle build run). Passed automated VM QA checks for full VIP lifecycle (activation, ∞ hearts, persistence, expiration summary, day-7 freeze, returning day-3 claim), W2 D3 typed Number Builder clamping & compound-number MCQs (Practice + Pop Quiz), and W1/W2 Field Trip → VoiceTutor links.
  - **Exact Next Step**: Play Store readiness (`P20.2`) — real-phone end-to-end sweep (touch, notifications, camera, mic, all 80 periods), store screenshots + privacy policy, Google Sign-In / Google Play Billing (RevenueCat), and signed AAB release build once Java 17+ & Android SDK are installed and user explicitly approves `"RUN FINAL BUILD"`.
- **2026-12-26 (v32 — VIP Upgrade Screen, Pricing UI & Freemium Feature Gates)**:
  - **What was built (Priority 56.2 & Client Pricing UI)**: Created [`vip-paywall.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/vip-paywall.js) (`VipEngine`, 747 lines) unifying paid VIP plans (**Yearly `$35.99` w/ 7-day trial**, **Monthly `$5.99`**, **Lifetime `$79.99`**) with the 3-day Streak 30-minute VIP pass (`StreakEngine`). Added `#vip-paywall-modal`, `#profile-vip-card`, `#shop-vip-upgrade-banner`, 10 `data-vip-tile` Arcade VIP badges, and `#ghost-arena-vip-badge` in [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) (`3,083` lines).
  - **Real Freemium Gates & Generous Free Track**: Implemented daily free allowances (`2/day` Voice Tutor in [`voice-tutor.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/voice-tutor.js), `1/day` Smart Story in [`smart-story.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/smart-story.js)), free access for Weeks 1–2 of [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js) (full 30-letter Latinica, *Prvo Čitanje*, `0–1,000` numbers) while gating Weeks 3–16 (leaving already-completed day summaries free), 0-heart blockers on lesson starts (`startSkillLesson`, `startTierWorkout`, `startBasicsLesson` in [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js)), VIP gates on [`ghost-arena.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/ghost-arena.js) and 10 pro minigames in [`arcade.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/arcade.js), [`shop-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/shop-engine.js) banner refresh, `vip-paywall-modal` swipe dismiss in [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js) (26 modals), and Pause/Resume churn-recovery + `SerboLingoBilling` bridge + honest pre-launch notice (never fakes real payments).
  - **VIP Synergy, Parity & QA**: Updated [`streak-retention.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/streak-retention.js) so earning the 3-day Streak 30-min pass unlocks every gated feature in real time and links expired summaries straight to `VipEngine.openPaywall('expired')`. Bumped PWA/SW/cache-buster/scripts to `v32` (`39` scripts in `index.html` & [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), `0` stale `v31`, `0` UTF-8 BOM), synced all `52/52` top-level web files root ↔ `www/` ↔ `android/app/src/main/assets/public/` (no Gradle build run), and passed full Node syntax + VM QA checks across every gate, quota, 3-day unlock, expiration restore, and pause/resume flow.
  - **Exact Next Step**: Draft Privacy Policy + Google Play Store listing text (Option 2), then connect Google Sign-In & RevenueCat/Google Play Billing (`SerboLingoBilling`), run real-phone QA sweep, and install Java 17+ / Android SDK before `"RUN FINAL BUILD"`.
- **2026-12-26 (v33 — Yearly & Monthly VIP Plans Only; Lifetime Removed)**:
  - **What changed**: Removed the `$79.99` Lifetime plan from [`vip-paywall.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/vip-paywall.js) (`730` lines, `41 KB`) so [`#vip-paywall-modal`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) offers **Yearly (`$35.99/yr` w/ 7-day trial)** and **Monthly (`$5.99/mo`)** recurring plans only, and simplified timestamp checks to cleanly require `expiresAt`.
  - **Verification & Sync**: Bumped cache/scripts to `v33` across [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html), [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), and [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js); copied updated assets to `www/` and `android/app/src/main/assets/public/` (`52/52` files in sync, zero BOM, no Gradle build); passed Node syntax + VM QA confirming only Yearly & Monthly appear and `selectPlan('lifetime')` is ignored.
  - **Exact Next Step**: Draft Privacy Policy + Play Store listing text (Option 2), or adjust Yearly/Monthly pricing/free limits before connecting Google Play Billing & Sign-In.
- **2026-12-27 (v34 — RPG Health Bar 0%–100%, Variable Damage, Low-HP Heartbeat Vignette, Game Over & Diamond Skins)**:
  - **What changed (`Priority 57.1`)**: Created [`health-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/health-engine.js) (`1,152` lines, `55 KB`) replacing the flat 5-heart counter with a `0%–100%` RPG health system while preserving backward `hearts` compatibility and the `0%` daily lesson lockout (VIP `∞` / Mistake Vault free / `100 XP` Shop refill).
  - **UI & Gameplay**: Made the header HP pill clickable (`#header-hp-btn` → `#hp-hub-modal`), placed a synced Health Bar directly under the Profile picture (`#profile-hp-container`), added a right-side variable damage chip (`#lesson-damage-pill`, `-10%` light → `-30%` hard speaking/boss, `0%` in VIP/Practice/Exams) balanced opposite `#hint-btn` (`Pomoć`) around `Proveri`, added crimson hit flashes + screen shake on mistakes (`#hp-hit-flash`), progressive red low-HP screen borders (`<=35%` danger, `<=15%` critical) + rhythmic `lub-dub` heartbeat sound/vibration obeying Profile Sound (`sfx`) and Haptics settings (`0%` volume = completely silent), a `0%` Game Over KO modal (`#hp-game-over-modal` with `25 💎` Clutch Revive to `50% HP` and `100 XP` refill), and 7 Diamond health skins (including `Classic Hearts` ♥♥♥♥♥ toggle) in the 3-tab Wardrobe Locker (`#locker-modal` / `switchLockerTab`).
  - **Verification & Sync**: Bumped PWA/precache/scripts to `v34` across [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html), [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js), [`styles.css`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/styles.css), [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js), [`vip-paywall.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/vip-paywall.js), [`streak-retention.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/streak-retention.js), [`shop-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/shop-engine.js), [`league-system.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/league-system.js), [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js), and [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js); copied all changed files + `health-engine.js` to `www/` and `android/app/src/main/assets/public/` (`53/53` top-level files matched, zero BOM, no Gradle build); passed Node `node -c` and full VM QA across migration, damage tiers, vignette + sound/vibration mute coupling, KO/revive/refill, Diamond skins, VIP `∞`, and script/SW parity.
  - **Exact Next Step**: Draft Privacy Policy & Google Play Store listing text + real-device touch/audio/heartbeat QA sweep (`P20.2`), then connect Google Sign-In & Play Billing/RevenueCat before installing Java 17+ / Android SDK for `"RUN FINAL BUILD"`.
- **2026-12-27 (v35 — Full-Red Wrong Answer Highlight & Escalating Low-HP Heartbeat Loudness)**:
  - **What changed**: Fixed wrong-answer `.option-btn` cards lighting up only as a thin bottom border instead of filling red like the green correct card across [`styles.css`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/styles.css) (`.option-wrong`/`.option-correct` full background, border & child label inheritance) and [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) (cleared stale `selected`/`bg-white`/`dark:bg-slate-800`/`bg-blue-50`/`dark:bg-blue-900` classes across Picture Choice, Listening, Dialogue, MCQ & Alphabet cards, fixed dark feedback box `dark:bg-red-900/40`, and hid `#lesson-action-row` when showing `Nastavi`). Boosted [`health-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/health-engine.js) `playHeartbeatPulse()` with dual triangle+sine oscillators that smoothly increase gain and tempo as HP drops from `35%` toward `1%` (`0.317` at `35%` ➔ `0.488` at `20%` ➔ `0.660` at `5%`) while still obeying Profile Sound (`sfx = 0` mutes completely).
  - **Verification & Sync**: Bumped cache/scripts to `v35` in [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) and [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js); synced all modified files to `www/` and `android/app/src/main/assets/public/` (`53/53` parity match, `0` BOM, no Gradle build); passed Node `node -c` and post-edit VM QA checks.
  - **Exact Next Step**: Test on real phone to confirm red wrong cards and low-HP heartbeat loudness feel right, then draft Privacy Policy & Play Store listing text (`P20.2`).
- **2026-12-28 (v36 — Soft Green Right-Answer Edge Glow & Combo Streak Border Pulse)**:
  - **What changed**: Added [`#hp-win-flash`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) and non-blocking floating [`#hp-combo-pill`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) with [`hp-win-soft-kf` / `hp-win-combo-kf`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/styles.css) + [`HealthEngine.triggerWinFlash()`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/health-engine.js), wired into [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) (`state.lessonCombo` reset on lesson entry / wrong answer / completion) and [`shop-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/shop-engine.js) (`heart_refill`): soft quick outer-edge green glow on normal right answers (`1–2`), stronger emerald border shimmer + floating badge (`3x Combo!`, `5x+ SERIJA!`, or `Zdravlje Dopunjeno!`) on streaks and heals. Wrong answers and leaving a lesson immediately clear any lingering win glow.
  - **Verification & Sync**: Bumped cache/scripts to `v36` in [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) and [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js); synced all 6 modified files to `www/` and `android/app/src/main/assets/public/` (`53/53` parity match, `0` BOM, no Gradle build); passed Node `node -c` and full post-edit VM QA checks.
  - **Exact Next Step**: Try right answers, streaks, and wrong answers live on phone—keep, tone down, or disable the green glow based on eye comfort, then move to Privacy Policy & Play Store listing text (`P20.2`).
- **2026-12-30 (v37 — Dual-System RPG Health + 25x/40x Shield Loop, Alive-Only Health Packs, Monthly-First VIP & Player Promo Hub)**:
  - **What changed (`Priority 57` completion & `Priority 58`)**:
    - Flipped [`vip-paywall.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/vip-paywall.js) to make **Monthly VIP (`$5.99/mo`)** #1 and pre-selected by default ahead of **Yearly VIP (`$35.99/yr` w/ 7-day trial)**.
    - Upgraded [`health-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/health-engine.js) (`1,783` lines) + [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) + [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js) into two distinct systems: **System 1** removes `0%` diamond revives (strict Game Over, pushing Monthly VIP first + outside-run XP Shop refill / free Mistake Vault) while adding alive-only Diamond Health Packs (`Undo Last Hit 10 💎`, `Medkit +50% 20 💎`); **System 2** carries `comboStreak` across lessons with the 5-stage pull-and-push heal curve (`0%` ➔ `+1–3%` ➔ `+3–11%` ➔ `~1x` mistake ➔ out-heal `1.6x–1.8x` at `25–39x` ➔ **`40x` full `100%` HP refill** + reset to `0x`), progressive `-3/-5/-8` drops `<25x`, Red Danger Zone warning + 3 Shield Stars (`15 💎` Star repair, 3rd miss resets to `0x`) from `25x`, Same-Day Per-Word cooldown & mastered/replay/free-mode anti-cheat, and `#lesson-combo-hud`.
    - Built [`promo-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/promo-engine.js) (`472` lines, **Priority 58**) + `#promo-hub-modal` & Profile `🎁 Pozovi & 💎` button (`SL-*` invite codes w/ `?ref=` `+25 💎` friend welcome bonus, 1/3/5/10-friend milestone ladder, daily `+10 💎` social share quest, and TikTok/Reels/Shorts creator bounty submission queue), and registered `#promo-hub-modal` swipe-dismiss in [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js).
    - Cleaned legacy `"lifetime access codes"` note in `reminders.md` Priority 51 to `"Monthly VIP promo codes"` and added dedicated `Priority 57` & `Priority 58` sections.
  - **Verification & Sync**: Bumped cache/scripts to `v37` (`41` scripts in [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) & [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js)); synced all files byte-for-byte to `www/` and `android/app/src/main/assets/public/` (`54/54` parity match, `0` BOM, no Gradle build); passed Node `node -c` and full post-edit VM QA across Monthly #1 VIP order, Promo Hub anti-abuse locks, alive Health Packs vs `0%` strict KO, and full `0x→25x→3 Stars→40x` + anti-cheat tests.
  - **Exact Next Step**: Play-test the full flow (Health Packs, `25x` Danger Zone warning, `0%` KO → Monthly VIP paywall, and Promo Hub) on your phone, then proceed to Privacy Policy & Google Play Store listing (`P20.2`) and Firebase/Billing hookup (`P20.3`/`P21.4`) before installing Java 17+ / Android SDK for `"RUN FINAL BUILD"`.
- **2027-01-01 (v38 — Mic Reliability Across All Modes, Untouched Option Borders, Strict Exact MCQ Grading, Unicode Fill-Blank & Duplicate Fixes)**:
  - **What changed**: Fixed disappearing borders on unchosen answer cards (`app.js` `checkAnswer` + `styles.css` `#334155`); hardened voice mic handling across `app.js` (`stopMicRecognition` + `startMicRecognition` canceling TTS, live `interimResults`, `'sr-RS'→'sr'` retry, explicit error codes), `voice-tutor.js`, `immersion-clips.js`, `karaoke.js`, `rhythm.js`, `commute.js`, and `arcade.js` (`Parrot`/`Voice Translator`); added `strictExact` grading for clicked option buttons (eliminating fuzzy/diacritic cross-matches across `4,440` MCQ sets); rewrote `QuestionEngine.generateFillBlank()` with `čćžšđČĆŽŠĐ`-aware boundaries and `____` safety gate (`0` missing blanks across `5,051` seed & `250` basics entries); added non-destructive `_dedupeWords()` (`0` duplicate words per lesson across `137` categories); changed duplicate `basics-data.js` `b81` phrase to `centar grada` / `city center`; fixed Snake 3-food pool in `arcade.js`; and updated stale `'33'` inside `purgeCodeCacheAndReload()` to `'38'`.
  - **Why**: Resolved all reported post-v37 regressions/data bugs without touching working VIP/Health/Promo features (and confirmed Monthly-first pay window has nothing missing—Lifetime was already removed in v33).
  - **Verification & Sync**: Bumped `index.html` + `sw.js` to `v38` (`41/41` scripts, `0` stale `v37`), synced `54/54` root ↔ `www/` ↔ `android/app/src/main/assets/public/` (exact SHA-256 parity, `0` BOM, `0` JS syntax errors), passed full Node VM QA suite + `HealthEngine`/`VipEngine`/`PromoEngine` smoke checks. No Gradle/AAB build was run.
  - **Exact Next Step**: Hard-refresh live site (`?_v=38`), test mic on Chrome PC & phone (and report the exact on-screen mic error message if browser/device still blocks speech!), then move to Privacy Policy & Google Play Store listing (`P20.2`).




