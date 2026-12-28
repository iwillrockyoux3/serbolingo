# 📋 SerboLingo — Categorized Source Manifest

> [!IMPORTANT]
> This manifest is the **ANTI-DUPLICATION SHIELD** (Constitution Section 3).  
> Before creating ANY new file or feature, scan this index first.  
> **FILE-AS-TRUTH**: If this manifest seems incomplete, scan the actual source code on disk.

**Last Updated**: December 28, 2026 (v36 — Soft Green Edge Glow & Combo Streak Border Pulse)  
**Total Indexed Files**: 58+ (incl. 43 root `.js` modules; full count grows with `data/` & meta files) · **Repository Tracked Files**: 130

---

## [01_CORE_ENGINE] — Application Core, Database & Config

| File | Lines | Size | Description |
|:-----|------:|-----:|:------------|
| [`index.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/index.html) | 3,122 | 244 KB | Main SPA shell — all 12 views, modals (`#hp-hub-modal`, `#hp-game-over-modal`, `#vip-paywall-modal`, `#vip-pass-modal`, `#voice-tutor-modal`, `#classroom-lesson-overlay`, `#basics-hub-modal`), clickable header HP badge (`#header-hp-btn`), `#lesson-damage-pill` symmetric lesson footer chip, `#profile-hp-container`, 3-tab Locker w/ `#locker-health-skins-view`, `#hp-vignette-overlay`, `#hp-win-flash`, `#hp-hit-flash` & `#hp-combo-pill` overlays, floating gold `#header-vip-banner` countdown pill, `#profile-vip-card`, `#shop-vip-upgrade-banner`, 10 `data-vip-tile` Arcade VIP badges + `#ghost-arena-vip-badge`, nav, SVG icons, CDN imports, script asset tags versioned to v36 (`health-engine.js?v=36` + 39 other scripts), automated URL cache-busting pre-flight script in head, 1-click hard timestamp rescue button in Settings (v36), `#hint-btn` in lesson action footer, Dual-Track `🌳 Stablo Veština` / `🏫 Učionica` switcher, `Voice Tutor & Tabla` pill in `AI Razgovor`, no-referrer meta policy for unblocked mobile audio |
| [`app.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/app.js) | 6,247 | 329 KB | Core controller — state management (`hp: 100`, `unlockedHpSkins`, `equippedHpSkin`, `state.lessonCombo`, `state.classroom`), auth, navigation (resets `lessonCombo` on lesson start & stops heartbeat/win flash on exit), Omni-Bar search, daily reset (`hp = 100`), XP/streak/HP (with Priority 57 `HealthEngine` variable damage, soft green edge glow + `3+` streak combo pulse, `0%` KO guard, Priority 56 & `VipEngine` unlimited-health guard, `canStartHeartLesson` entry gates & `recordVipActivity` tracking), full-card `.option-wrong`/`.option-correct` highlight & dark feedback card contrast (`dark:bg-red-900/40`), `#lesson-action-row` post-check toggle, Chart.js stats, Skill Tree with Option 2 dual-action audio, Web Audio API AudioContext decoder, `playbackRate` speed override & `onDone` callback, 100-item audio cache, Fresh 10 pagination, hard timestamp purgeCodeCacheAndReload rescue method (v36), Quiet Mode safety valves, Phase 2 multi-answer grading helpers, `HintEngine` & `ClassroomEngine` hooks, clean target-word rendering & mobile-compact matching tile sizing |
| [`db.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/db.js) | 431 | 17 KB | IndexedDB engine & migration manager (`SerboLingoDB` v7) — non-destructive schema upgrades, versioned background upserts, 60 FPS chunked batches, dictionary search/indexing |
| [`styles.css`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/styles.css) | 890 | 21 KB | Tailwind extensions — custom animations (confetti, arcade-fall/flip/pulse, RPG red hit flash, soft green edge glow, combo streak pulse & floating badge pop, screen shake, pulsing low-HP edge vignette, gradient skin bars, and full-surface `.option-wrong`/`.option-correct` light/dark highlight rules), 3D squishy buttons, progress ring, radar chart, dark mode theme |
| [`sw.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sw.js) | 185 | 6.3 KB | PWA Service Worker (v36) — Pre-caches app shell with all 40 v36 assets (including `health-engine.js?v=36`, `vip-paywall.js?v=36`, `voice-tutor.js?v=36`, `hint-engine.js?v=36`, `classroom.js?v=36` & `streak-retention.js?v=36`), instant skipWaiting + clients.claim, Lingva API bypass, legacy cache deletion, 100% offline fallback |
| [`manifest.json`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/manifest.json) | 80 | 2.1 KB | Web App Manifest — Standalone display mode, theme colors, responsive app icons, PWA quick action shortcuts array |
| [`icon.svg`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/icon.svg) | 66 | 3.6 KB | SerboLingo master vector brand icon — Serbian flag tricolor squircle, SL monogram & gold XP lightning badge |
| [`capacitor.config.json`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/capacitor.config.json) | 18 | 0.4 KB | Capacitor mobile runtime config (`com.serbolingo.app`, splash screen, Android scheme & webDir: www) |
| [`sync_android.py`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/sync_android.py) | 47 | 1.8 KB | Fast automated web-to-Android synchronization utility — copies assets into www/ and executes Capacitor sync in <200ms (note: `android/app/src/main/assets/public/` top-level web files are synced byte-for-byte with `www/` as of 2026-12-28, v36; full Gradle/AAB build awaits `"RUN FINAL BUILD"` + Android SDK) |
| [`package.json`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/package.json) | 19 | 0.5 KB | Capacitor tooling manifest & build scripts (`sync`, `cap:sync`, `cap:open`, `cap:build`); `package-lock.json` exists locally (gitignored) |

## [02_VOCAB_SRS] — Vocabulary Database & Spaced Repetition

| File | Lines | Size | Description |
|:-----|------:|-----:|:------------|
| [`seed-data.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/seed-data.js) | 5,061 | 1.5 MB | Master offline dictionary (v4.0 — Milestone 2) — 5,051 entries with 100% Cyrillic & Latin script parity, complete `0–1,000` numbers (`num_ext_0`..`num_ext_900`), gender flags, part of speech, phonetics, difficulty tiers (A1-B2), bilingual example sentences across 20+ specialized topics, 107 entries with `accepted_en`/`accepted_sr` polysemy alternates, 71 entries with `context_hint` disambiguation, `SEED_DATA_VERSION 5` governance |
| [`basics-data.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/basics-data.js) | 4,978 | 152 KB | 3-Stage Basics Master Catalog (Priority 53) — 250 Core Words ➔ 250 Spotlight Phrases ➔ 250 Spotlight Sentences across 25 levels × 10 items per level with 1-to-1 spotlight mapping and dual-script + phonetic parity (`window.BASICS_CATALOG`) |
| [`seed-data.json`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/seed-data.json) | — | 1.7 MB | Backup/alternate JSON format of the 5,031-entry dictionary |

> **SRS Logic Lives In**: `app.js` (mistake tracking via `state.mistakeLog`, star/favorites system, review lesson generation)

## [03_GRAMMAR] — Grammar Engine, Skill Tree & Question Generation

| File | Lines | Size | Description |
|:-----|------:|-----:|:------------|
| [`skill-tree.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/skill-tree.js) | 1,014 | 94 KB | 15-tier curriculum (Foundation → C1/C2 Nuances), 5-crown progression (3 lessons/crown), prerequisite logic, bilingual grammar guides per node |
| [`question-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/question-engine.js) | 1,353 | 62 KB | 12+ question type generator with Option B rich variety distribution in standard mode and across all 3 Basics stages (`speaking`, `hangman`, `listening`, 4-card `picture_choice`, 3/4-pair `matching_pairs`, `dialogue`, `fill_blank`, `word_order`, `mcq`), Phase 2 `_buildAccepted` helper, global fallback guaranteeing 4-card 2×2 grids, dedicated ear training (`listening`) and voice lab (`speaking`), punctuation-stripped Hangman generator, distractor deduplication, and `generateQuestionsFromWords` tier batcher |
| [`alphabet-data.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/alphabet-data.js) | 73 | 7 KB | Complete 30-letter Serbian alphabet matrix — Latin + Cyrillic with anchor words, emojis, phonetics |
| [`grammar-tooltips.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/grammar-tooltips.js) | 1,321 | 71 KB | Smart Grammar Tooltips & Interactive Word Inspector — Deep linguistic engine (SR_CORE_GRAMMAR, EN_CORE_GRAMMAR, SEED_DATA indexing), scoped post-answer target-word wrapping (`wrapInteractiveWords` excludes prompt prefixes like `Translate:`), gender/tense/case badges, collocations, syntax notes, bilingual audio & examples |
| [`hint-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/hint-engine.js) | 438 | 20 KB | Tactical Diamond Hint Engine (Priority 52) — Atomic 5 💎 hint spending via `LeagueEngine`, 350ms debounce & single-use lock, auto-disabled in Classroom Pop Quizzes, Friday Exams & Week Test-Outs (`classroom_testout`), 50/50 option elimination across MCQ/picture/listening/dialogue/alphabet, Unicode-safe first-letter scaffolding (Latin diacritics + Cyrillic) for typing/speaking/cloze, `word_order` word hint, and free-of-mistake `hangman` letter reveal |
| [`grammar-sandbox.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/grammar-sandbox.js) | 806 | 41 KB | Interactive Grammar Sandbox & 2-in-1 Sentence Hub (Priority 41) — Word-by-word sentence trainer (50+ curated sentences) + Color-coded Lego SVO grammar blocks (blue/red/green/purple) |

## [04_AUDIO] — TTS, Speech Recognition & Pitch Analysis

| File | Lines | Size | Description |
|:-----|------:|-----:|:------------|
| [`pitch-accent.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/pitch-accent.js) | 414 | 18 KB | Serbian 4-accent pitch guide — Web Audio autocorrelation pitch detection, visual pitch curve matching, intonation trainer |

> **TTS Pipeline Lives In**: `app.js` (multi-tier cascade: Gemini Audio → OpenAI TTS → Google Cloud TTS → Native SpeechSynthesis → Google Translate `client=gtx`)  
> **Speech Recognition Lives In**: `app.js`, `karaoke.js`, `rhythm.js` (webkitSpeechRecognition for pronunciation validation, word tracking, spelling)

## [05_UI_VIEWS] — Screens, Modals & Interactive Modules

| File | Lines | Size | Description |
|:-----|------:|-----:|:------------|
| [`arcade.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/arcade.js) | 3,635 | 184 KB | 22+ minigames engine — Milioner, Spojnice, Kucanje, Udari Reč, Vešala, Slagalica, Slepi Miš, Memorija, Zmijica, Sudden Death, Rečko, Baloni, Gender Sorter, Bot mode (Marko_Bot), `VipEngine.canLaunchArcade` gating on 10 VIP pro games & Ghost duel mode |
| [`roleplay.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/roleplay.js) | 291 | 13 KB | AI roleplay chatbot — 50+ real-world scenario prompts, free chat, auto grammar correction in brackets, model cascading, voice output |
| [`voice-tutor.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/voice-tutor.js) | 1,298 | 66 KB | Spoken Voice-to-Voice AI Language Tutor & Live Teacher Chalkboard (`Priority 55 — v30`) — Walkie-Talkie spoken conversation loop (Web Speech mic + `app.speakPhrase` `1.0x`/`0.75x`), pulsing audio waveform, animated **Live Teacher Chalkboard (`Tabla`)** writing phrases/translations/grammar tips word-by-word while speaking with clickable word audio, board history/eraser & 1-tap `+⭐` SRS Flashcard sync, Profesorka Ana & Profesor Milan personas, 5 guided scenarios + Učionica topic launch, 2 free daily sessions + unlimited VIP access (`VipEngine`), Gemini cascade + 100% offline multi-turn dialogue fallback |
| [`explore-hub.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/explore-hub.js) | 470 | 39 KB | Media hub — curated video/article/infographic feeds, YouTube Data API v3 live search, AI-generated custom lessons, 4 tabs (Video/Pictures/Articles/Extra) |
| [`commute.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/commute.js) | 567 | 21 KB | Hands-Free / Commute Audio Mode — Screen-locked Pimsleur-style audio loop |
| [`visual-lens.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/visual-lens.js) | 726 | 32 KB | AI Visual Lens (Priority 39 Upgrade) — Live camera viewfinder via getUserMedia with flip front/back & round shutter button, unified universal Object+Text multimodal scanner, touch-scrollable output card, auto-reset & camera stop on close/reopen, gallery upload fallback, 1-click Flashcard save |
| [`ghost-arena.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/ghost-arena.js) | 339 | 15 KB | Ghost Arena — offline multiplayer ghost bot engine, Friend Code generator/importer, dynamic duel simulation, `VipEngine.canOpenGhostArena` gate |
| [`health-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/health-engine.js) | 1,248 | 60 KB | RPG Health Bar, Variable Question Damage & Heartbeat Vignette Engine (`Priority 57 — v36`) — `0%–100%` HP with legacy 5-heart migration, clickable `#header-hp-btn` modal (`#hp-hub-modal`), Profile health bar (`#profile-hp-container`), variable question damage (`-10%` to `-30%`, `0%` VIP/Mistake Vault/Exam) shown via `#lesson-damage-pill`, red hit flash & screen shake, soft green edge glow on normal right answers + boosted emerald border pulse & floating combo badge (`#hp-combo-pill`) on `3+` streaks and heals (`triggerWinFlash`), progressive low-HP edge vignette & dual-layer mobile-audible `lub-dub` heartbeat escalating in loudness and tempo from `35% -> 1%` HP while obeying Profile Sound (`sfx`) and Haptics settings, `0%` Game Over screen (`#hp-game-over-modal` w/ 25 💎 Clutch Revive & 100 XP Refill), and 7 Diamond-unlockable skins (incl. Classic Hearts) in Wardrobe |
| [`vip-paywall.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/vip-paywall.js) | 736 | 41 KB | VIP Upgrade, Pricing & Entitlement Engine (`Priority 20.4 & 56.2 — v34`) — Unified recurring plans (`$35.99/yr` w/ 7-day trial, `$5.99/mo`) + 30-min Streak VIP synergy, daily free quotas (`2/day` Voice Tutor, `1/day` Smart Story), Classroom W1–2 free vs W3–16 VIP gate, 10 Arcade Pro & Ghost Arena gates, `0% HP` blocker (`canStartHeartLesson`), pause/resume churn recovery, Profile/Shop upgrade cards & Play Billing bridge (`SerboLingoBilling`) |
| [`shop-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/shop-engine.js) | 401 | 18 KB | Gamification Economy & Shop — Streak Freeze protection, XP shop (`heart_refill` restores `100% HP` & triggers green heal flash), Mystery Chest rolls, daily quest pool & VIP Upgrade banner hook |
| [`placement-test.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/placement-test.js) | 585 | 26 KB | Adaptive Placement Test — 10-question CEFR diagnostic quiz (A1-B2), auto-unlocks skill tree tiers with XP bonus |
| [`touch-haptics.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/touch-haptics.js) | 522 | 27 KB | Native Touch Gestures & Haptics (Priority 25 & 35) — 27-modal swipe-to-dismiss with spring physics (including `#hp-hub-modal`, `#vip-paywall-modal`, `#vip-pass-modal`, `#voice-tutor-modal` & `#basics-hub-modal`), modal scroll-lock guard incl. `#classroom-lesson-overlay`, bi-directional horizontal swipe between bottom nav tabs with 60 FPS slide transitions, mobile gesture shield (Cloudflare web vs. Google Play wrapper), tactile button vibrations |
| [`classroom.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/classroom.js) | 3,028 | 211 KB | "Učionica 2.1" Complete Latin-First A1–C2 Virtual School Syllabus & Homeroom Academy (Priority 54, 54.2 & 54.3 — v34) — Dual-Track Home mode switcher (`🌳 Stablo Veština` vs `🏫 Učionica`), Weeks 1–2 free vs Weeks 3–16 VIP badges & `VipEngine` gating (incl. `0% HP` lesson pause; completed day summaries remain free), context-aware 1-on-1 Live `VoiceTutor` launcher in Homeroom Header & Thursday Field Trips (`#field-trip-voice-tutor-btn`), 4 Semesters × 16 Weeks × 80 Periods covering 137/137 `SEED_DATA` categories (A1 ➔ C2), 100% Latinica curriculum (all 30 Latin letters across W1 D1–D3 + W1 D4 *Prvo Čitanje* bridge), complete `0–1,000` Numbers across W2 with interactive live **Number Builder** (`0–1,000`) & W2 D3 compound-number Practice/Pop Quiz MCQs, all 7 days + 12 months full-set board in W5 D2, curated *BITI* cards in W4 D1, `GRAMMAR_MINI_TABLES` callout charts, lecture-synced Practice & Pop Quizzes, Interactive Chalkboard, 16 Thursday *Izlet / Field Trip* scenes, Wednesday 60s *Veliki Odmor* Speed-Blitz, `⚡ Preskok` Week Test-Out, Friday Cumulative Exams, Dnevnik & Svedočanstvo report cards, Semester Diplomas, Dopunska Nastava gate, and Homeroom Classmates Ranking |
| [`srs-engine.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/srs-engine.js) | 1,074 | 51 KB | Universal SuperMemo-2 Spaced Repetition engine & Flashcards (Priority 40 Upgrade) — mathematical SM-2 interval scheduling, Tinder-style card swipe reviews, 3D flip physics, dynamic retention decay, due date queue, Stats tab Brain Health Heatmap, Custom Community Decks & Folders (create, emoji picker, pre-seeded Balkan decks, per-deck swipe review, JSON export/import) |
| [`league-system.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/league-system.js) | 1,401 | 64 KB | Ranked Leagues (Bronze to Obsidian), Timed Early Bird Boosts, 3-Tab Wardrobe Locker (Animated Avatars, Profile Titles & Health Bar Skins via `switchLockerTab`), and Month-long Pinned #1 Crowned Monty Winner Spotlight Integration |
| [`streak-retention.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/streak-retention.js) | 1,379 | 68 KB | Streak Retention, Addiction & VIP Pass Engine (Priority 37 & 56 — v34) — **3-Day Streak → 30-Minute VIP "God Mode" All-Access Pass** (milestones `[3, 7, 14, 30, 50, 100]`, persistent `localStorage` timer, 1s floating gold header countdown `#header-vip-banner`, `∞` health synced with `HealthEngine` & `VipEngine.hasVipAccess()`, session XP/word tracker, celebration & expiration summary modals `#vip-pass-modal` linking to `#vip-paywall-modal`, live Streak Hub status/teaser card w/ VIP Plans CTA), Streak-at-risk pulsating alarm & countdown, Spasi Svoj Niz, Društvo Niza, shareable milestone bragging cards, and Web Notifications API |
| [`immersion-clips.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/immersion-clips.js) | 771 | 35 KB | Native Speaker Immersion & Audio Loops (Priority 34) — 16 curated native speech clips (Č/Ć, Dž/Đ, R, street slang, culture), 2.5s continuous loop mode, speed toggle (1.0x / 0.75x), script modes (Latinica / Ćirilica / Hidden blind ear test), voice shadowing, and 1-click SRS Flashcard synchronization |
| [`serbo-reels.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/serbo-reels.js) | 1,631 | 89 KB | SerboReels Video Immersion (Priority 45) — TikTok/Reels/Kiku-style vertical short video player with real-time simultaneous bilingual karaoke word glow, 1-tap word jump/seek to spoken timestamp, deep grammar/case inspector on every word, global profile direction sync, TikTok scrubber bar with ⏪ -5s rewind, direct YT link, and 1-tap Tinder-style SRS Flashcard deck export |
| [`smart-story.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/smart-story.js) | 746 | 40 KB | Smart Paced Story Mode (Priority 38) — Dynamic cultural stories woven from learner's weakest/due words, 1/day free quota + unlimited VIP (`VipEngine`), dual AI (Gemini cascade) + 100% offline procedural weaver, highlighted golden pills, comprehension checkpoint, and SuperMemo-2 SRS progress synchronizer |
| [`trophy-cabinet.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/trophy-cabinet.js) | 641 | 30 KB | Local Trophy Cabinet & Achievements (Priority 12) — High score tracking across 40 minigames, Bot win streaks, 20 tiered medals (Bronze to Diamond), automated game-over evaluation, and 3D showcase shelf |
| [`monty-winner.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/monty-winner.js) | 1,096 | 57 KB | Complete "Monty Winner" Celebration Studio & Multimedia Flex (Priority 12.2) — 5s Selfie Video Loop, Photo Camera & File Upload Editor (rotation 90°, gold/retro/bw filters), Bilingual Profanity & Slur Blacklist Shield, 18+ Community Safety Pledge modal, Expanded Quick-Share Social Grid (WhatsApp, Viber, Telegram, X, Instagram Story PNG, System Share), Pinned #1 Monthly Leaderboard Spotlight, 7-Day Frequency-Capped Community Greeting Popup with Local Report Flag, and Anonymous Mode ("Anonimni Šampion 🎭") |
| [`bug-report.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/bug-report.js) | 543 | 29 KB | In-App Bug & Feedback Reporting System (Priority 46) — In-app report modal, category selector, automatic diagnostic snapshot (device tier, screen, view, errors), user-supplied Discord webhook delivery (no hardcoded webhook), Bug Hunter XP rewards, and local report history |
| [`community-forum.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/community-forum.js) | 1,037 | 57 KB | Global Community Forum & Discussion Hub (Priority 47) — 4 discussion channels (Gramatika, Kultura, Partner, Predlozi), 10 pre-populated seed discussions, thread/reply CRUD, upvoting with tactile haptics, reputation & XP rewards, AI Tutor instant analysis, and moderation |
| [`language-exchange.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/language-exchange.js) | 2314 | 131 KB | Ultra-Safe Video/Voice Roulette, Match Filters, Moderation Escalation & Dual-Button Safety (Priority 43, 43.2 & 43.3) — Unified 1v1 & group rooms, live mic/camera toggles with PiP self-view, 2s safe-connect frosted blur, 18+ safety pledge, NSFW panic shield, pre-match filters (country, gender, medium), study buddy saving, 12 authentic personas, separate 🚩 Report (4-report strike ladder) vs 🚫 Block (permanent exclusion) buttons, blocked users management modal, "Warning First" formal community warning modal, progressive ban ladder (1h, 4h, 24h, 7d, permaban) with locked lobby & live countdown, and in-app appeals system (Podnesi Žalbu) |

| [`karaoke.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/karaoke.js) | 572 | 28 KB | Bilingual speech-recognition reader — levels A1-B2, live word tracking, word translations, TTS replay |
| [`rhythm.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/rhythm.js) | 567 | 26 KB | Music lyrics synchronizer — YouTube IFrame API playback + SpeechRecognition singing/recitation scoring |
| [`cloze.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/cloze.js) | 876 | 51 KB | Fill-in-the-blank context trainer (Priority 13 & 52) — 4,400+ dynamic sentences from seed-data.js, 14 thematic study channels, 100% Cyrillic/Latin script parity, SR ↔ EN direction toggle, stem-aware blank extraction, typo tolerance (bald Latin, phonetics, Levenshtein), mobile diacritic bar, `💡 -5 💎` first-letter scaffold button, TTS audio & infinite mode |
| [`slang.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/slang.js) | 432 | 44 KB | Authentic Cultural Idioms & Slang (Priority 30) — Belgrade/Izreke/Nežnost/Kafana/Južni database, cultural context notes, quiz engine, mistakeLog & SRS Flashcards sync |
| [`stories.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/stories.js) | 362 | 19 KB | Branching RPG-style interactive dialogue stories — multiple conversation paths |

## [06_UTILITIES] — Scripts, Tests & Dev Tools

| File | Lines | Description |
|:-----|------:|:------------|
| [`start.bat`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/start.bat) | — | Launch script |
| [`start_app.bat`](./start_app.bat) | — | Desktop launcher script |
| [`serve-phone.ps1`](./serve-phone.ps1) | — | Local LAN server helper for mobile testing |
| `node.exe` *(absent on disk)* | — | Legacy entry; no local `node.exe` exists in workspace root (system Node.js used) |
| [`check.ps1`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/check.ps1) | — | PowerShell utility script |
| [`convert.ps1`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/convert.ps1) | — | PowerShell data conversion script |
| [`convert2.ps1`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/convert2.ps1) | — | PowerShell data conversion script (v2) |
| [`check_seed.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/check_seed.js) | — | Seed data validation script |
| [`add_stories.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/add_stories.js) | — | Story content injection script |
| [`data/chunk-test.js`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/data/chunk-test.js) | — | DB chunking test script |
| [`data/pack1.py`](./data/pack1.py) – `pack4.py` | — | Dictionary pack generator modules (tracked in Git) |
| [`data/merge_milestone2.py`](./data/merge_milestone2.py) | — | Milestone 2 dictionary merge script (tracked in Git) |
| [`test.html`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/test.html) | 904 | Earlier test/staging HTML page |

## [07_PROJECT_META] — Documentation & Governance

| File | Lines | Description |
|:-----|------:|:------------|
| [`GEMINI.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/GEMINI.md) | 196 | Technical Constitution v5.0 — Shield Daemon Protocol, 12 governance sections |
| [`reminders.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/reminders.md) | 930 | Master roadmap — 56 priorities, competitor benchmarks, CEFR goals |
| [`manifest.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/manifest.md) | 135 | This file — categorized source index |
| [`TASKLIST.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/TASKLIST.md) | 225 | Active work tracker |
| [`.antigravity/README.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/.antigravity/README.md) | 26 | Infrastructure directory readme |
| `serbolingo app.code-workspace` | — | VS Code workspace metadata (tracked in Git) |
| `.vscode/launch.json` | — | Local editor launch config (tracked in Git) |
| `.cursor/mcp.json` | — | Empty MCP placeholder config (`0` servers, tracked in Git) |
| `package-lock.json` *(gitignored)* | 1,232 | npm lockfile present locally; excluded by `.gitignore` (preserved in local snapshots) |

---

> [!TIP]
> **Quick Lookup Guide:**
> - Need to add a word? → `seed-data.js` [02_VOCAB_SRS]
> - Need a new question type? → `question-engine.js` [03_GRAMMAR]
> - Need a new minigame? → `arcade.js` [05_UI_VIEWS]
> - Need a new view/screen? → `index.html` + `app.js` [01_CORE_ENGINE]
> - Need a new AI scenario? → `roleplay.js` [05_UI_VIEWS]
> - Need a new skill tree node? → `skill-tree.js` [03_GRAMMAR]
> - Need to change styling? → `styles.css` [01_CORE_ENGINE]
