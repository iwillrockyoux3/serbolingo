# 📝 SerboLingo — Active Task Tracker

> [!IMPORTANT]
> This file tracks **what we're actively working on RIGHT NOW**.  
> For the full 56-priority roadmap, see [`reminders.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/reminders.md).  
> For the categorized file index, see [`manifest.md`](file:///c:/Users/iwillrockyouxD/Downloads/serbolingo%20app/manifest.md).

**Last Updated**: January 1, 2027 (v38 — Mic Reliability, Untouched Option Borders, Strict Exact MCQ Grading, Unicode Fill-Blank & Lesson Deduplication)

---

## 🏗️ Infrastructure Setup

- [x] Create `.antigravity/` directory with README
- [x] Create `manifest.md` — categorized source file index
- [x] Create `TASKLIST.md` — this file

---

## ✅ Completed Features (Verified on Disk)

### Core Architecture
- [x] Pure Vanilla SPA (`index.html` — 12 views toggled via classList)
- [x] Core engine (`app.js` — state, auth, nav, Omni-Bar, gamification)
- [x] IndexedDB dictionary (`db.js` + `seed-data.js` — 5,051 entries, `SEED_DATA_VERSION 5`, 137 categories)
- [x] Tailwind CSS + custom animations (`styles.css`)
- [x] Dark mode support (Tailwind `dark:` classes)

### Learning Modules
- [x] Skill Tree — 15 tiers, 5-crown system, prerequisite logic (`skill-tree.js`)
- [x] Question Engine — 12+ formats incl. speech, canvas, drag-drop (`question-engine.js`)
- [x] Alphabet data — 30-letter matrix, Latin + Cyrillic (`alphabet-data.js`)
- [x] Cloze fill-in-the-blank trainer (`cloze.js`)
- [x] Serbian slang module — Belgrade/Southern/Kafana (`slang.js`)
- [x] Pitch-accent trainer — 4 accents + Web Audio detection (`pitch-accent.js`)
- [x] Interactive branching stories (`stories.js`)

### Entertainment & Media
- [x] Arcade — 22+ minigames + Bot opponent mode (`arcade.js`)
- [x] AI Roleplay — 50+ scenarios, free chat, grammar correction (`roleplay.js`)
- [x] Explore Hub — 4-tab media browser + YouTube API (`explore-hub.js`)
- [x] Karaoke — bilingual reader + speech word-tracking (`karaoke.js`)
- [x] Rhythm — music lyrics + YouTube sync scoring (`rhythm.js`)

### AI & Audio
- [x] Gemini API integration — model cascading (2.5-flash → 1.5-flash)
- [x] Multi-tier TTS cascade (Cloud AI → Native → Google Translate) with resilient mobile native voice fallback
- [x] Speech recognition (pronunciation, karaoke, spelling)
- [x] Graceful degradation when offline / no API keys

### Mobile Hardening & Lesson Engine Fixes
- [x] Text-level distractor deduplication across MCQ, picture choice, listening, and matching pairs (`question-engine.js`)
- [x] Resilient mobile audio stream: switched to unauthenticated `tw-ob` client and set `no-referrer` meta policy in `index.html` to eliminate GitHub hotlink blocks
- [x] Pre-cached `window._cachedVoices` on load to fix async empty-voice list on mobile browsers (`app.js`)
- [x] Option B Rich Variety Curriculum: Standard lessons feature balanced distribution (20% fill-blank, 20% word-order, 14% speaking, 14% listening, 14% picture-choice, 12% hangman, MCQ) with 1-tap "Ne mogu sada da pričam (Preskoči)" / "Ne mogu da slušam (Prikaži tekst)" Quiet Mode safety valves (`question-engine.js`, `app.js`)
- [x] Dedicated Section Companion Workouts & Full-Tier Vocabulary Pooling: 🎧 Slušanje & 🎙️ Govor companion workout buttons per Skill Tree tier, pooling all 130–400+ words across each tier without alphabet modal collision (`app.js`)
- [x] Fresh 10 Batching & Pagination System: `⬅️ Prethodnih 10 lekcija`, `➡️ Sledećih 10 lekcija`, `🔁 Ponovi ovih 10`, and `🏠 Završi i vrati se na stablo` with live progress bars (`Deo X od Y • Reči A–B od N`) and persistent progress memory (`app.js`)
- [x] Hangman Punctuation Stripping Fix: Stripped punctuation marks (`?`, `!`, `.`, `,`) from target words so only valid spellable letters get blank slots, preventing impossible question-mark fails (`question-engine.js`, `app.js`)
- [x] Enhanced `_phoneticNormalize` with Cyrillic-to-Latin transliteration and `dž` digraph support (`app.js`)
- [x] Disabled auto-capitalization on fill-blank mobile input (`app.js`)
- [x] CORS Audio Blob Stream & Native Fallback Fix: Integrated `lingva.ml` CORS-enabled proxy with in-memory MP3 `Blob` playback to bypass mobile browser Referer hotlink blocks on GitHub Pages; eliminated premature `speechSynthesis` silence trap (`app.js`)
- [x] PWA Instant Auto-Update & Cache Purge (v18): Added `self.skipWaiting()` + `clients.claim()` + `reg.update()` and `controllerchange` auto-reload so regular tabs immediately update and purge stale cache without requiring Incognito mode or manual cache clears (`sw.js`, `app.js`, `index.html`)
- [x] Option 2 Dual-Action Audio Architecture (v19): Implemented automatic question audio playback paired with graceful `NotAllowedError` catch and animated tactile 🔊 speaker button fallback (`👆 Dodirni zvučnik da čuješ` / `🔊 Reprodukovanje...` / `🔄 Dodirni za ponovno slušanje`), ensuring 100% audio reliability on restricted PC/mobile browsers and offline Android APK (`app.js`, `sw.js`, `index.html`)
- [x] Version-Gated Code Cache Purge & Settings Refresh Button (v20): Added pre-flight automated CacheStorage purger in `index.html` that wipes only legacy code caches upon version bump while keeping 100% of user XP, streaks, and progress safe; added 1-click `app.purgeCodeCacheAndReload()` rescue button in Settings UI (`index.html`, `sw.js`, `app.js`)
- [x] Web Audio API AudioContext Decoder & In-Memory Rolling Cache (v21): Eliminated mobile browser user gesture expiry issues across async CORS fetch boundaries by pre-unlocking AudioContext on first touch/speaker tap and decoding raw MP3 byte buffers directly via `AudioContext.decodeAudioData()`; added 100-item in-memory LRU audio cache for instant 0ms replays (`app.js`, `sw.js`, `index.html`)
- [x] Automated Pre-Flight URL Cache-Buster & Hard Timestamped Rescue Reloader (v22): Completely bypassed aggressive Mobile Chrome V8 bytecode and HTTP disk cache locking. Pre-flight in `index.html` automatically detects version upgrades, purges stale caches, unregisters old SW, and executes a clean `?_v=22` URL replacement. Upgraded `app.purgeCodeCacheAndReload()` in Settings with `sessionStorage` wipe and `?_hard=` timestamped redirect that guarantees fresh code without manual browser menu navigation, while keeping 100% of user XP, streaks, and progress safe (`index.html`, `app.js`, `sw.js`)
- [x] 3-Stage Lesson Difficulty Ladder & Expanded Beginner Lexicon (Priority 53.1 — v23): Created 250-item master dataset across 25 levels × 10 items per level with 1-to-1 spotlight mapping (250 Core Words ➔ 250 Spotlight Phrases ➔ 250 Spotlight Sentences). Built 3-in-1 Stage Hub bottom sheet modal (`#basics-hub-modal`) inside the Osnove bubble with live level and item counters, dedicated `QuestionEngine.generateBasicsLesson` generator for Recognition, Assembly, and Production stages, and Fresh 10 completion screen navigation (`basics-data.js`, `index.html`, `question-engine.js`, `app.js`, `touch-haptics.js`, `sw.js`)
- [x] Picture Choice 4-Card 2×2 Grid & Scoped Word Inspector Tooltips (v24): Fixed stale `www/` sync and added global emoji distractor fallback in `QuestionEngine.generatePictureChoice` so every category/tier guarantees 4 emoji cards (2×2 grid) with clean quote rendering; restricted `GrammarEngine.wrapInteractiveWords` so only target vocabulary/phrases become clickable after answering while prompt prefixes (`Translate:`, `Prevedi:`, `Kako se kaže`, etc.) stay static (`question-engine.js`, `grammar-tooltips.js`, `app.js`, `index.html`, `sw.js`)
- [x] Full Option B Exercise Variety Across All 3 Basics Stages (v25): Restored 🎙️ Mic Speaking (`generateSpeaking` & `generateSpeakingSentence`), 🎯 Hangman (words & concise phrases ≤18 chars), 🎧 Listening across Stages 2–3, 🔗 Matching Pairs (4 pairs in Stages 1–2, compact 3 sentence pairs in Stage 3 with mobile-friendly button sizing), and 💬 Mini-Dialogues in `QuestionEngine.generateBasicsLesson`, plus Hard mode speaking recall (`question-engine.js`, `app.js`, `index.html`, `sw.js`)
- [x] Tactical Diamond Hint Engine (Priority 52 — v26): Added `💡 Pomoć (-5 💎)` footer lifeline (`hint-engine.js`) with atomic `LeagueEngine.spendGems(5)` deduction, 350ms double-tap debounce + single-use lock, zero XP/heart/streak penalty, 50/50 option elimination preserving 1 correct + ≥1 distractor across MCQ/picture/listening/dialogue/alphabet, Unicode-safe first-letter scaffolding (Latin diacritics + Cyrillic) for typing/speaking/cloze (`cloze.js`), sequential next-word highlight for `word_order`, and free-of-mistake letter reveal for `hangman` (`hint-engine.js`, `app.js`, `cloze.js`, `index.html`, `sw.js`)
- [x] "Učionica" Virtual School Syllabus & Homeroom Academy (Priority 54 — v27): Added Dual-Track Home switcher (`🌳 Stablo Veština` vs `🏫 Učionica`), 2-semester × 4-week × 5-day structured curriculum (40 periods), Profesorka Ana homeroom persona, 5-part daily period flow (Roll Call with yesterday recap ➔ Whiteboard cards with `1.0x`/`0.75x` audio speed toggle + grammar callout ➔ Guided Practice ➔ Hint-free Pop Quiz / Friday Cumulative Exam ➔ 3-card Evening Homework Pack), Dnevnik & Svedočanstvo report cards (5/A–1/F across Vocab, Grammar, Pronunciation), shareable/downloadable Semester Diploma certificates (offline PNG Canvas & Web Share), and automatic Dopunska Nastava (Office Hours) review gate on `<60%` Friday exams (`classroom.js`, `index.html`, `app.js`, `hint-engine.js`, `touch-haptics.js`, `sw.js`)
- [x] "Učionica 2.0" Complete A1–C2 Academy & Anti-Boredom Upgrade (Priority 54.2 — v28): Expanded syllabus to 4 Semesters × 16 Weeks × 80 Periods covering 137/137 `SEED_DATA` categories (A1 *Osnovna Škola* ➔ A2 *Gimnazija* ➔ B1–B2 *Fakultet* ➔ C1–C2 *Akademija*), fixed beginner sequencing (all 8 special letters `Č, Ć, Dž, Đ, Lj, Nj, Š, Ž` in W1D3, ordered digits `1–10` in W2D1, curated *BITI* cards in W4D1, and lecture-synced Practice/Pop Quiz drilling of Whiteboard items + yesterday recap), added `⚡ Preskok` Week Test-Out (`80%+`, hint-locked via `HintEngine`), interactive Chalkboard `Lat`/`Ћир` + `🙈` Blind Flip controls, 16 Thursday *Izlet / Field Trip* roleplay scenes, Wednesday 60s *Veliki Odmor* Recess Speed-Blitz (`+5 💎` for `80+` pts), and Homeroom Classmates Ranking (`Rang Lista Odeljenja` & `#1 Honor` / `Đak Gen.`) (`classroom.js`, `app.js`, `hint-engine.js`, `index.html`, `sw.js`)
- [x] "Učionica 2.1" Primary Foundation, Latin-Only Teaching & 0–1,000 Numbers (Priority 54.3 — v29): Switched Učionica teaching to 100% Latinica (removed board `Lat/Ћир` toggle & Cyrillic alphabet path); Week 1 teaches ALL 30 Latin letters across D1 (`A–K`), D2 (`L–Z`), and D3 (8 special letters) plus D4 *Prvo Čitanje* (10 first-reading words) before Field Trip; Week 2 delivers complete `0–1,000` numbers (`nula`–`deset`, `11–90`, `100–1000` + live interactive Number Builder widget `0–1,000` & `D4` Politeness/Time); Week 5 D2 shows all 7 days + 12 months (19-card compact 2-col board); added `GRAMMAR_MINI_TABLES` & dynamic Practice/Quiz question scaling (`classroom.js`, `seed-data.js`, `index.html`, `sw.js`, `app.js`)
- [x] Spoken Voice-to-Voice AI Language Tutor & Live Teacher Chalkboard (Priority 55 — v30): Built real-time hands-free Walkie-Talkie speaking tutor with animated Live Teacher Chalkboard (`Tabla`) writing phrases, translations, clickable word chips & grammar tips as the teacher speaks; wired directly inside Učionica Homeroom (with current lesson context) and Arcade `AI Razgovor` (`voice-tutor.js`, `classroom.js`, `app.js`, `touch-haptics.js`, `index.html`, `sw.js`)
- [x] 3-Day Streak → 30-Minute VIP "God Mode" Pass, Učionica Polish, Bug Fixes & Android Web Sync (Priority 56.1 — v31): Added persistent 30-minute VIP pass unlocked at 3/7/14/30/50/100-day streaks with live gold header countdown (`#header-vip-banner`), unlimited hearts (`∞`), celebration & expiration summary modals (`#vip-pass-modal`), session XP/word tracking, and Streak Hub status/teaser card; polished Učionica with typed `0–1000` Number Builder input, W2 D3 compound-number Practice/Pop Quiz MCQs, and 1-tap Thursday Field Trip → Live Voice Tutor launch; fixed broken `?action=streak` shortcut (`openStreakHub` → `openStreakModal`) and notification icon path (`icons/icon-192.png` → `./icon-192.png`); synced all top-level `www/` web assets into `android/app/src/main/assets/public/` (`streak-retention.js`, `classroom.js`, `app.js`, `touch-haptics.js`, `index.html`, `sw.js`)
- [x] VIP Upgrade Paywall, Pricing Tiers & Freemium Feature Gates (Priority 56.2 & 20.4 UI — v32/v33): Built `vip-paywall.js` (`VipEngine`) unifying recurring VIP plans ($35.99/yr + 7-day trial & $5.99/mo; Lifetime removed in v33 per owner request) with the 3-day Streak 30-min VIP pass; added `#vip-paywall-modal`, `#profile-vip-card`, `#shop-vip-upgrade-banner`, 10 VIP Arcade tiles + `#ghost-arena-vip-badge`, daily free quotas (`2/day` Voice Tutor, `1/day` Smart Story), Classroom W1–2 free vs W3–16 VIP gating (preserving completed summaries), Ghost Arena & 0-heart blockers, pause/resume churn recovery state, Play Billing bridge (`SerboLingoBilling`), honest pre-launch notice, swipe-dismiss hook (26 modals), PWA/SW bump to `v33`, and full `www/` + Android web asset parity (`vip-paywall.js`, `streak-retention.js`, `shop-engine.js`, `app.js`, `voice-tutor.js`, `classroom.js`, `arcade.js`, `ghost-arena.js`, `smart-story.js`, `touch-haptics.js`, `index.html`, `sw.js`)

### Gamification & Stats
- [x] XP / Streak / Hearts / Crowns system
- [x] Daily quests container
- [x] Stats view — Chart.js bar + 6-axis radar
- [x] Confetti celebrations + toast notifications
- [x] Badge/achievement system
- [x] Bidirectional learning toggle (SR ↔ EN)
- [x] Add-to-Flashcards from Omni-Bar (★ star button)

---

## 📋 Upcoming Work Queue

> [!NOTE]
> Items are ordered by priority from `reminders.md`.  
> Many "TODO" items below already have **engines built** — they need **content expansion**, not fresh code.  
> Items marked 🔧 = engine exists, needs content. Items marked 🆕 = needs new code.

### 🔴 High Priority — Content & Curriculum Expansion

| # | Task | Type | Target File(s) | Status |
|:--|:-----|:-----|:----------------|:-------|
| P1.1 | Expand vocabulary to 5,000+ words (Milestone 2: 5,031 words reached) | 🔧 Content | `seed-data.js` | ✅ DONE |
| P1.2 | Add phonetic helpers + gender flags to all entries | 🔧 Content | `seed-data.js` | ✅ DONE |
| P1.3 | Add bilingual example sentences to all entries | 🔧 Content | `seed-data.js` | ✅ DONE |
| P1.4 | Omni-Bar Levenshtein Fuzzy Search & Did You Mean (Solid Banner & Unified Lesson Typo Tolerance) | 🆕 New | `app.js` | ✅ DONE |
| P1.5 | Phase 2 Multi-Answer Grading, Context Hints & Polysemy Patch (116 seed-data entries + 41 basics-data entries with accepted alternates & context hints, unified evaluateAcceptedAnswer pipeline across all 12 question types) | 🆕 New | `app.js`, `question-engine.js`, `seed-data.js`, `basics-data.js` | ✅ DONE |
| P2.1 | Expand skill tree to 60+ nodes (verified: 83 nodes on disk) | 🔧 Content | `skill-tree.js` | ✅ DONE |
| P2.2 | Add Travel, Business, Dating, Tenses, Cases branches (verified on disk) | 🔧 Content | `skill-tree.js` | ✅ DONE |
| P5.1 | Add "Cheat Sheet" grammar guides to each skill node (verified: 83 `guideHtml` guides) | 🔧 Content | `skill-tree.js` | ✅ DONE |
| P13.1 | Expand cloze sentences to 4,400+ dynamic sentences (14 thematic channels, Latinica/Ćirilica script parity, SR ↔ EN direction toggle, stem matching, typo tolerance & endless mode) | 🔧 Content/Enhance | `cloze.js`, `question-engine.js`, `app.js` | ✅ DONE |
| P14.1 | Add dozens more AI roleplay scenarios (verified: 50 `RANDOM_TOPICS` scenarios on disk) | 🔧 Content | `roleplay.js` | ✅ DONE |

### 🟡 Medium Priority — New Features

| # | Task | Type | Target File(s) | Status |
|:--|:-----|:-----|:----------------|:-------|
| P3.1 | Štampana/Pisana script display toggle in Settings | 🆕 New | `app.js`, `index.html` | ✅ DONE |
| P3.2 | Dedicated printed vs. cursive letter lessons | 🆕 New | `skill-tree.js`, `question-engine.js` | ✅ DONE |
| P4.1 | Canvas finger-tracing engine for Cyrillic | 🆕 New | New file or `app.js` | ✅ DONE |
| P6.1 | True SuperMemo-2 SRS Algorithm, Smart Error Review & Mistake Vault 2.0 (merged duplicate `P6.1` rows) | 🔧 Enhance | `srs-engine.js`, `app.js`, `question-engine.js`, `index.html` | ✅ DONE |
| P7.1 | Streak Freeze (Štit za Niz) purchase/earn | 🆕 New | `shop-engine.js`, `app.js` | ✅ DONE |
| P7.2 | Daily Quests shop & Mystery Chests | 🆕 New | `shop-engine.js`, `index.html` | ✅ DONE |
| P17.1 | Hands-free commute audio mode (Pimsleur-style) | 🆕 New | `commute.js`, `index.html` | ✅ DONE |
| P30.1 | Authentic Cultural Idioms & Slang ("Untranslatable" Cultural Notes, Skill Tree "Ulični srpski" & Arcade Quiz + SRS Sync) | 🔧 Content/Enhance | `seed-data.js`, `slang.js`, `skill-tree.js`, `db.js`, `index.html` | ✅ DONE |
| P31.1 | Gentle Typo Warning for Bald Latin, Phonetic Typos & Mobile Auto-Caps | 🆕 New | `app.js` | ✅ DONE |

### 🟢 Lower Priority — Advanced & Deployment
| # | Task | Type | Target File(s) | Status |
|:--|:-----|:-----|:----------------|:-------|
| P18.1 | AI Visual Lens — camera snap & translate | 🆕 New | visual-lens.js, index.html | ✅ DONE |
| P19.1 | Create `manifest.json` (PWA) | 🆕 New | `manifest.json` | ✅ DONE |
| P19.2 | Create `sw.js` (Service Worker) | 🆕 New | `sw.js` | ✅ DONE |
| P19.3 | Enable "Add to Home Screen" & In-App Install Prompt | 🆕 New | `index.html`, `app.js` | ✅ DONE |
| P20.1 | Capacitor Android Packaging & Polite Google Play / PWA Download Hub | 🆕 New | `capacitor.config.json`, `sync_android.py`, `android/`, `app.js`, `index.html` | ✅ DONE |
| P20.2 | Google Play Store submission (AAB generation & store listing) | 🆕 New | — | ⬜ TODO |
| P24.1 | Local Save Data Export & Import (JSON) | 🆕 New | `app.js`, `index.html` | ✅ DONE |
| P28.1 | Adaptive 3-Minute Placement Test & Skill Tree Unlocks | 🆕 New | `placement-test.js`, `index.html` | ✅ DONE |
| P44.1 | Smart Grammar Tooltips & Word Inspector in Lessons | 🆕 New | `grammar-tooltips.js`, `app.js`, `index.html` | ✅ DONE |
| P25.1 | Native Touch Swipes & Pull-Down Modal Dismiss Physics | 🆕 New | `touch-haptics.js`, `index.html`, `styles.css` | ✅ DONE |
| P35.1 | Punchy Haptic Vibrations & Responsive Tablet Layout | 🆕 New | `touch-haptics.js`, `app.js`, `index.html`, `styles.css` | ✅ DONE |
| P27.1 | Tinder-Style Flashcard Swipes & Memory Retention Heatmap | 🆕 New | `srs-engine.js`, `app.js`, `index.html`, `styles.css` | ✅ DONE |
| P32.1 | Ranked Leagues Table Polish & Diamond Shop Expansion | 🆕 New | `league-system.js`, `index.html` | ✅ DONE |
| P34.1 | Hardcore Immersion Mode (100% Serbian UI) & Native Speaker Clips Hub | 🆕 New | `immersion-clips.js`, `app.js`, `index.html` | ✅ DONE |
| P37.1 | Ultimate Streak Retention & Duolingo Addiction Engine | 🆕 New | `streak-retention.js`, `app.js`, `index.html` | ✅ DONE |
| P45.1 | SerboReels — TikTok-Style Video Immersion (Zero-Clipping Responsive Subtitle Card, Cough-Aware Accurate Dialogue Timing, Natural Karaoke Sync, Middle-Centered Action Rail, 1-Tap Word Seek & Inspector, Profile Direction Sync, Bottom Scrubber & ⏪ -5s Rewind, Pure Latinica, Auto-Loop) | 🆕 New | `serbo-reels.js`, `index.html` | ✅ DONE |
| P36.1 | Database Migration Engine (Versioned Non-Destructive IndexedDB Upsert) | 🆕 New | `db.js`, `seed-data.js` | ✅ DONE |
| P38.1 | Smart Paced Story Mode (AI + Offline Procedural Weak Words Weaver) | 🆕 New | `smart-story.js`, `index.html`, `stories.js` | ✅ DONE |
| P12.1 | Local Trophy Cabinet & Achievement Medals ("Vitrina sa Trofejima") | 🆕 New | `trophy-cabinet.js`, `arcade.js`, `index.html` | ✅ DONE |
| P41.1 | Interactive Grammar Sandbox & 2-in-1 Sentence Builder Hub | 🆕 New | `grammar-sandbox.js`, `arcade.js`, `index.html` | ✅ DONE |
| P46.1 | In-App Bug & Feedback Reporting System ("Prijavi Problem") | 🆕 New | `bug-report.js`, `index.html`, `sw.js` | ✅ DONE |
| P47.1 | Global Community Forum & Discussion Hub ("Forum Zajednice") | 🆕 New | `community-forum.js`, `index.html`, `sw.js` | ✅ DONE |
| P43.1 | Omegle-Style Language Exchange Hub ("Slučajni Sagovornik") | 🆕 New | `language-exchange.js`, `index.html`, `sw.js` | ✅ DONE |
| P43.2 | Ultra-Safe Video/Voice Roulette & Match Filters (Phase 2 Upgrade) | 🆕 New | `language-exchange.js`, `index.html`, `sw.js` | ✅ DONE |
| P43.3 | Community Moderation Escalation, Dual-Button Safety & Appeals (Client-Side) | 🆕 New | `language-exchange.js`, `index.html`, `sw.js` | ✅ DONE |
| P39.1 | Optical Character Recognition & Live AI Visual Lens (Live camera, unified scanner, touch-scroll) | 🆕 New | `visual-lens.js`, `index.html` | ✅ DONE |
| P40.1 | Custom Community Decks & Personal Word Folders (Create decks, JSON export/import, swipe review) | 🆕 New | `srs-engine.js`, `index.html` | ✅ DONE |

### ⚪ Future / Moonshot

| # | Task | Type | Status |
|:--|:-----|:-----|:-------|
| P21.0 | Offline Ghost Bots & Friend Codes (Part 1) | 🆕 New | ✅ DONE |
| P21.1 | Global leaderboards (Cloud / Part 2) | 🆕 New | ⬜ FUTURE |
| P21.2 | Real-time PvP duels (Cloud / Part 2) | 🆕 New | ⬜ FUTURE |
| P22.1 | Smartwatch companion | 🆕 New | ⬜ FUTURE |
| P22.2 | AR object tagging | 🆕 New | ⬜ FUTURE |
| P22.3 | Home screen widgets & PWA Mobile App Shortcuts | 🆕 New | ✅ DONE |
| P24.2 | Cross-Device Cloud Save Sync (Account link) | 🆕 New | ⬜ FUTURE |
| P48.1 | The Global Polyglot Ecosystem — Multi-Language Engine ("Svet Jezika" & The 15 MB Audio Rule) | 🆕 New | ⬜ FUTURE |
| P49.1 | AI Accent Coach & Waveform Pitch Matcher | 🆕 New | ✅ DONE |
| P50.1 | Authentic Serbian Customs, Cultural Etiquette & Gastronomy | 🆕 New | ✅ DONE |
| P12.2 | "Monty Winner" Complete Victory Studio & Multimedia Flex (5s Video, Photo Editor, Bilingual Safety Shield, 7-Day Frequency Cap & Social Share Grid) | 🆕 New | `monty-winner.js`, `app.js`, `league-system.js`, `trophy-cabinet.js`, `index.html` | ✅ DONE |
| P20.3 | Mobile Analytics & Attribution Stack (Firebase + RevenueCat) | 🆕 New | ⬜ FUTURE |
| P20.4 | Pricing Architecture & Churn Recovery (Pause vs Cancel + 50% Win-Backs) | 🆕 New | ⬜ FUTURE |
| P21.3 | Self-Evolving Community Dictionary (Reddit-Style Voting Pipeline) | 🆕 New | ⬜ FUTURE |
| P21.4 | Built-In Viral Referral Engine (Give 1 Month, Get 1 Month) | 🆕 New | ⬜ FUTURE |
| P22.4 | Native Mobile Home Screen Widgets (Android Glance & iOS WidgetKit) | 🆕 New | ⬜ FUTURE |
| P32.2 | "Podeli Profil" Share Profile Bragging Card | 🆕 New | ✅ DONE |
| P32.3 | Time-Based Variable Dopamine Badges ("Night Owl" & "Accuracy Bonus") | 🆕 New | ✅ DONE |
| P40.2 | 1-Tap Messaging App Deck Sharing (WhatsApp/Viber) | 🆕 New | ✅ DONE |
| P51.1 | Zero-Dollar Organic Marketing, ASO & Community Launch Playbook | 🆕 New | ⬜ FUTURE |
| P52.1 | Tactical Diamond Hint Engine (Scaffolded Lifelines & Word Discovery) | 🆕 New | `hint-engine.js`, `app.js`, `cloze.js`, `index.html`, `sw.js` | ✅ DONE |
| P53.1 | 3-Stage Lesson Difficulty Ladder & Expanded Beginner Lexicon (250 Core Words, Phrases & Sentences Hub) | 🆕 New | `basics-data.js`, `index.html`, `question-engine.js`, `app.js` | ✅ DONE |
| P54.1 | "Učionica" Virtual School Syllabus & Homeroom Academy (Standalone Mode) | 🆕 New | `index.html`, `app.js`, `classroom.js`, `hint-engine.js`, `touch-haptics.js`, `sw.js` | ✅ DONE |
| P54.2 | "Učionica 2.0" Full A1–C2 Curriculum (4 Semesters / 16 Weeks / 80 Periods, 137/137 Categories), Interactive Chalkboard, 16 Field Trips, Recess Blitz, Week Test-Out & Classmates Ranking | 🔧 Upgrade | `classroom.js`, `app.js`, `hint-engine.js`, `index.html`, `sw.js` | ✅ DONE |
| P54.3 | "Učionica 2.1" Primary Foundation (100% Latinica, 30/30 Letters A–Ž, Prvo Čitanje Bridge, Complete 0–1,000 Numbers + Live Builder & Grammar Mini-Tables) | 🔧 Upgrade | `classroom.js`, `seed-data.js`, `index.html`, `sw.js`, `app.js` | ✅ DONE |
| P55.1 | Spoken Voice-to-Voice AI Language Tutor (Native Walkie-Talkie Loop + Live Teacher Chalkboard) | 🆕 New | `app.js`, `voice-tutor.js`, `classroom.js`, `touch-haptics.js`, `index.html`, `sw.js` | ✅ DONE |
| P56.1 | 3-Day Streak ➔ 30-Minute VIP "God Mode" All-Access Pass (v31) | 🆕 New | `app.js`, `index.html`, `touch-haptics.js`, `streak-retention.js`, `sw.js` | ✅ DONE |
| P56.2 | VIP Upgrade Paywall UI, Yearly/Monthly Pricing & Freemium Feature Gates (v33 — client UI/quotas done; Lifetime removed; live Play Billing/RevenueCat hooks await P20.2/P20.3) | 🆕 New | `vip-paywall.js`, `index.html`, `app.js`, `streak-retention.js`, `shop-engine.js`, `voice-tutor.js`, `classroom.js`, `arcade.js`, `ghost-arena.js`, `smart-story.js`, `touch-haptics.js`, `sw.js` | ✅ DONE |
| P57.1 | Dual-System RPG Health Bar (0%–100%), Variable Damage, Alive-Only Health Packs, Zero `0%` Revive, 25x Danger Zone + 3 Shield Stars, 40x Full Refill, Anti-Cheat, Red/Green Edge Flash, Escalating Heartbeat, Full-Red Cards & Diamond Skins (v37) | 🆕 New | `health-engine.js`, `styles.css`, `index.html`, `app.js`, `vip-paywall.js`, `streak-retention.js`, `shop-engine.js`, `league-system.js`, `touch-haptics.js`, `classroom.js`, `sw.js` | ✅ DONE |
| P58.1 | Player-Powered Viral Growth, Friend Invite Milestones (1/3/5/10 Friends), Daily Share Quests & Video Creator Bounties Hub (v37 — client hub done; cloud friend count sync awaits P20.3/P21.4) | 🆕 New | `promo-engine.js`, `index.html`, `app.js`, `touch-haptics.js`, `sw.js` | ✅ DONE |

---

## 📊 Progress Summary

| Category | Done | Remaining |
|:---------|-----:|----------:|
| Infrastructure | 3/3 | 0 |
| Core Architecture | 5/5 | 0 |
| Learning Modules | 7/7 | 0 |
| Entertainment & Media | 5/5 | 0 |
| AI & Audio | 4/4 | 0 |
| Mobile Hardening & Release Milestones (v14–v37) | 25/25 | 0 |
| Gamification & Stats | 7/7 | 0 |
| High Priority Roadmap (P1, P2, P5, P13, P14) | 10/10 | 0 |
| Medium Priority Roadmap (P3, P4, P6, P7, P17, P30, P31) | 9/9 | 0 |
| Lower Priority Roadmap (P12, P18–P20, P24–P28, P32–P47) | 26/27 | 1 |
| Future & Recent Upgrades (P12.2, P20.3–P22.4, P24.2, P32, P40.2, P48–P58) | 18/30 | 12 |
| **TOTAL (All Checklists & Unique Roadmap Rows)** | **119/132** | **13** |

> [!NOTE]
> **v38 Bug-Fix Pass (2027-01-01):**
> - **Untouched Answer Card Borders**: Preserved neutral slate borders on unchosen `.option-btn` cards in `app.js` `checkAnswer()` across all option question types and raised `.dark .option-btn` bottom lip color to `#334155` in `styles.css`.
> - **Voice Mic Reliability Across All Modes**: Hardened `app.startMicRecognition()` (with new `stopMicRecognition()` exit cleanup), `voice-tutor.js`, `immersion-clips.js`, `karaoke.js`, `rhythm.js`, `commute.js`, and `arcade.js` (`Parrot` / `Voice Translator`) to cancel active TTS before opening the mic, use live `interimResults` with residual commit, retry `'sr-RS' → 'sr'` on `language-not-supported`, and show plain-language error messages instead of failing silently.
> - **Strict Exact Clicked-Option Grading & Unicode Fill-Blank Fix**: Added `strictExact` mode in `app.evaluateAcceptedAnswer()` so clicked MCQ/picture/listening/dialogue buttons no longer cross-match wrong distractors via Levenshtein/diacritic stripping (`meat`≠`meal`, `rain`≠`pain`, `č`≠`ć`, `dečak`≠`dečaka`, `jao`≠`jao!`), and rewrote `QuestionEngine.generateFillBlank()` with `čćžšđČĆŽŠĐ`-aware boundaries + `____` safety gate (`4,416` seed / `229` basics OK, `0` blank-less).
> - **Duplicate Elimination & Snake Fix**: Added non-destructive `_dedupeWords()` in `question-engine.js` (`0` duplicate words inside lessons across all `137` categories), updated duplicate `basics-data.js` `b81` phrase to `centar grada` / `city center`, guaranteed 3 distinct Snake foods in `arcade.js`, and fixed stale `'33'` reset inside `app.purgeCodeCacheAndReload()`.
> - **Parity & Verification**: Bumped `index.html` + `sw.js` to **`v38`** (`41/41` scripts, `0` stale `v37`), synced `54/54` root ↔ `www/` ↔ `android/app/src/main/assets/public/` (SHA-256 matched, `0` BOM, `0` syntax failures), and passed full Node VM QA suite. No Gradle/AAB build was run.
>
> **v37 Dual-System RPG Health + 25x/40x Shield Loop, Monthly #1 VIP & Player Promo Hub (2026-12-30):**
> - Exact unique `P*` table rows: `76` (`63` `✅ DONE`, `1` `⬜ TODO` = **`P20.2`** Google Play Store submission, `12` `⬜ FUTURE` incl. server-side Billing/RevenueCat/Firebase verification). Static checklist items: `56/56`.
> - **Monthly-First Monetization (`vip-paywall.js` v37)**: Reordered paywall plans so **Monthly VIP (`$5.99/mo`)** renders #1 and is pre-selected by default, with **Yearly VIP (`$35.99/yr` w/ 7-day trial)** right below as #2.
> - **System 1 Strict Health (`health-engine.js` v37)**: Removed all `0%` diamond revives so `0%` is true Game Over; added alive-only (`1%–99%`) Emergency Health Packs inside `#hp-hub-modal` (**Undo Last Hit `10 💎`** & **Medkit `+50%` `20 💎`**).
> - **System 2 Cross-Lesson Combo & 3 Shield Stars**: Separated `comboStreak` across lessons with a 5-stage pull-and-push healing ramp (`0%` → trickle → climb → 1:1 mistake match → out-heal 2 mistakes → **`40x` full `100%` HP refill** + clean reset to `0x`), progressive `-3/-5/-8` drops `<25x`, dramatic Red Danger Zone warning at `25x` activating **3 Shield Stars** (`15 💎` Star repair, 3rd miss resets streak to `0x`), plus **Same-Day Per-Word Cooldown** and **Completed-Level / Replay / Free-Mode anti-cheat locks**.
> - **Player Promo Hub (`promo-engine.js` v37 — `P58.1`)**: Added `#promo-hub-modal` & Profile `🎁 Pozovi & 💎` button featuring `SL-*` personal invite codes (`+25 💎` friend welcome on `?ref=`, self-ref & repeat claim blocked), 1/3/5/10-friend milestone tracker, daily cooldown social share quest (`+10 💎/day`), and TikTok/Reels/Shorts Creator Video submission form (150–500 💎 + Monthly VIP tiers).
> - Three-way web asset parity verified byte-for-byte (`54/54` top-level `www/` files matched in `android/app/src/main/assets/public/`, `0` missing, `0` stale, `0` BOM; `v37`, 41 script tags). No Gradle/AAB build was run (Build Gating preserved until `"RUN FINAL BUILD"` + Android SDK setup).
> - Next pre-launch priority: **`P20.2` / Option 2** — Privacy Policy & Google Play Store listing text + real-device QA sweep, then RevenueCat/Google Play Billing + Google Sign-In (`Java 17+` & Android SDK required for final AAB build).

---

> [!TIP]
> **Session Start Checklist:**
> 1. Read this file to see where we left off
> 2. Check `manifest.md` to find the right file to edit
> 3. Follow the Constitution in `GEMINI.md` (scan before coding)
> 4. Update this file after completing tasks
