// [SHIELD_DAEMON: VALIDATED]
// RPG Health, Variable Damage, Vignette Heartbeat, Game Over & Diamond Skins Engine (v34)

(function () {
    'use strict';

    const MAX_HP = 100;
    const REVIVE_GEM_COST = 25;
    const REVIVE_HP = 50;
    const FULL_REFILL_XP_COST = 100;
    const LOW_HP_THRESHOLD = 35;
    const CRITICAL_HP_THRESHOLD = 15;

    const HP_SKINS_CATALOG = [
        {
            id: 'rpg_emerald',
            mode: 'bar',
            nameSr: 'RPG Štit (Podrazumevano)',
            nameEn: 'RPG Shield (Default)',
            descSr: 'Klasična zeleno-zlatno-crvena traka sa procentima.',
            descEn: 'Dynamic green-gold-crimson HP bar with %.',
            cost: 0,
            icon: '🛡️',
            headerIcon: '❤️',
            barClass: 'hp-skin-rpg'
        },
        {
            id: 'classic_hearts',
            mode: 'hearts',
            nameSr: 'Klasična Srca',
            nameEn: 'Classic Hearts',
            descSr: 'Prikazuje 5 klasičnih srca umesto procenta i trake.',
            descEn: 'Displays 5 classic hearts instead of a % bar.',
            cost: 25,
            icon: '❤️',
            headerIcon: '❤️',
            heartFull: '❤️',
            heartEmpty: '🖤',
            barClass: 'hp-skin-classic-hearts'
        },
        {
            id: 'serbian_tricolor',
            mode: 'bar',
            nameSr: 'Srpska Trobojka',
            nameEn: 'Serbian Tricolor',
            descSr: 'Crveno-plavo-beli štit sa kraljevskim sjajem.',
            descEn: 'Red-blue-white gradient shield bar.',
            cost: 60,
            icon: '🇷🇸',
            headerIcon: '🛡️',
            barClass: 'hp-skin-tricolor'
        },
        {
            id: 'neon_cyber',
            mode: 'bar',
            nameSr: 'Neon Cyber',
            nameEn: 'Neon Cyber',
            descSr: 'Električna cijan-ljubičasta futuristička traka.',
            descEn: 'Electric cyan-purple pulsing HUD bar.',
            cost: 90,
            icon: '⚡',
            headerIcon: '💠',
            barClass: 'hp-skin-cyber'
        },
        {
            id: 'crystal_hearts',
            mode: 'hearts',
            nameSr: 'Kristalna Srca',
            nameEn: 'Crystal Hearts',
            descSr: 'Svetlucava kristalna srca za čist stil.',
            descEn: 'Shimmering crystal heart charges.',
            cost: 100,
            icon: '💎',
            headerIcon: '💎',
            heartFull: '💎',
            heartEmpty: '🤍',
            barClass: 'hp-skin-crystal-hearts'
        },
        {
            id: 'molten_fire',
            mode: 'bar',
            nameSr: 'Vatreni Žar',
            nameEn: 'Molten Fire',
            descSr: 'Užarena narandžasto-zlatna traka energije.',
            descEn: 'Blazing magma energy bar.',
            cost: 120,
            icon: '🔥',
            headerIcon: '🔥',
            barClass: 'hp-skin-fire'
        },
        {
            id: 'golden_hearts',
            mode: 'hearts',
            nameSr: 'Zlatna Srca',
            nameEn: 'Golden Hearts',
            descSr: 'Kraljevska zlatna srca sa posebnim sjajem.',
            descEn: 'Royal golden heart charges.',
            cost: 150,
            icon: '💛',
            headerIcon: '💛',
            heartFull: '💛',
            heartEmpty: '🤍',
            barClass: 'hp-skin-golden-hearts'
        }
    ];

    let _heartbeatTimer = null;
    let _hitFlashTimer = null;
    let _winFlashTimer = null;
    let _comboPillTimer = null;
    let _gameOverTimer = null;
    let _beatSurgeTimer = null;
    let _lastDamageDealt = 15;
    let _lifecycleBound = false;

    const getState = () => (typeof window !== 'undefined' ? (window.appState || window.state || null) : null);

    const isSrUI = () => {
        const st = getState();
        if (!st || !st.settings) return true;
        return !!(st.settings.hardcoreImmersion || st.settings.appLanguage !== 'en' || st.settings.learningDirection !== 'en_to_sr');
    };

    const escapeHtml = (val) => String(val ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const saveAppState = () => {
        try {
            if (typeof window !== 'undefined' && window.app && typeof window.app.saveStats === 'function') {
                window.app.saveStats();
            }
        } catch (e) { /* non-fatal */ }
    };

    const HealthEngine = {
        MAX_HP,
        REVIVE_GEM_COST,
        REVIVE_HP,
        FULL_REFILL_XP_COST,
        LOW_HP_THRESHOLD,
        CRITICAL_HP_THRESHOLD,
        SKINS: HP_SKINS_CATALOG,

        init: function () {
            this.ensureStateMigration();
            if (!_lifecycleBound && typeof document !== 'undefined') {
                _lifecycleBound = true;
                document.addEventListener('visibilitychange', () => {
                    if (document.hidden) {
                        this.stopHeartbeat();
                    } else {
                        this.updateVignette();
                    }
                });
            }
            this.syncAllUI();
        },

        ensureStateMigration: function (targetState = null) {
            const st = targetState || getState();
            if (!st) return null;

            if (typeof st.hp !== 'number' || Number.isNaN(st.hp)) {
                const legacyHearts = (typeof st.hearts === 'number' && !Number.isNaN(st.hearts)) ? st.hearts : 5;
                st.hp = Math.max(0, Math.min(MAX_HP, Math.round(legacyHearts * 20)));
            } else {
                st.hp = Math.max(0, Math.min(MAX_HP, Math.round(st.hp)));
            }

            st.hearts = st.hp <= 0 ? 0 : Math.max(1, Math.min(5, Math.ceil(st.hp / 20)));

            if (!Array.isArray(st.unlockedHpSkins) || st.unlockedHpSkins.length === 0) {
                st.unlockedHpSkins = ['rpg_emerald'];
            } else if (!st.unlockedHpSkins.includes('rpg_emerald')) {
                st.unlockedHpSkins.unshift('rpg_emerald');
            }

            if (!st.equippedHpSkin || !st.unlockedHpSkins.includes(st.equippedHpSkin)) {
                st.equippedHpSkin = 'rpg_emerald';
            }

            return st;
        },

        getHp: function () {
            const st = this.ensureStateMigration();
            return st ? st.hp : MAX_HP;
        },

        getHeartsEquivalent: function (hpValue = null) {
            const hp = (typeof hpValue === 'number') ? hpValue : this.getHp();
            if (hp <= 0) return 0;
            return Math.max(1, Math.min(5, Math.ceil(hp / 20)));
        },

        setHp: function (newHp, opts = {}) {
            const st = this.ensureStateMigration();
            if (!st) return 0;

            const clamped = Math.max(0, Math.min(MAX_HP, Math.round(Number(newHp) || 0)));
            st.hp = clamped;
            st.hearts = clamped <= 0 ? 0 : Math.max(1, Math.min(5, Math.ceil(clamped / 20)));

            if (clamped <= 0) {
                this.stopHeartbeat();
            }

            if (!opts.skipSave) saveAppState();
            this.syncAllUI();
            this.updateVignette();
            return clamped;
        },

        hasVipImmunity: function () {
            const vipPaidOrTrial = !!(typeof window !== 'undefined' && window.VipEngine && typeof window.VipEngine.hasVipAccess === 'function' && window.VipEngine.hasVipAccess());
            const streakPass = !!(typeof window !== 'undefined' && window.StreakEngine && typeof window.StreakEngine.isVipActive === 'function' && window.StreakEngine.isVipActive());
            return vipPaidOrTrial || streakPass;
        },

        isDamageImmune: function (lessonModeOverride = null) {
            if (this.hasVipImmunity()) return true;
            const st = getState();
            if (!st) return false;
            const mode = lessonModeOverride || st.lessonMode || 'standard';
            if (st.currentLevelKey === 'PRACTICE' || st.currentSkillId === 'mistakes') return true;
            if (mode === 'classroom_exam' || mode === 'classroom_testout') return true;
            return false;
        },

        getQuestionDamage: function (question, lessonModeOverride = null) {
            if (this.isDamageImmune(lessonModeOverride)) return 0;
            const st = getState();
            const qType = (question && question.type) ? String(question.type) : 'multiple_choice';

            let baseDmg = 15;
            if (
                qType === 'alphabet_intro' ||
                qType === 'intro' ||
                qType === 'alphabet_choice' ||
                qType === 'alphabet_listen' ||
                qType === 'match_pairs' ||
                qType === 'picture_choice'
            ) {
                baseDmg = 10;
            } else if (
                qType === 'multiple_choice' ||
                qType === 'listening' ||
                qType === 'dialogue' ||
                qType === 'syllable_builder' ||
                qType === 'case_sorter' ||
                qType === 'hangman'
            ) {
                baseDmg = 15;
            } else if (
                qType === 'fill_blank' ||
                qType === 'grammar_cloze' ||
                qType === 'sentence_builder' ||
                qType === 'punctuation_fix' ||
                qType === 'roleplay_reply'
            ) {
                baseDmg = 20;
            } else if (
                qType === 'speaking' ||
                qType === 'spelling_voice' ||
                qType === 'whiteboard'
            ) {
                baseDmg = 25;
            }

            const mode = lessonModeOverride || (st && st.lessonMode) || 'standard';
            const isHardMode = Boolean(
                mode === 'hard' ||
                (question && question.isHard) ||
                (st && st.basicsWorkout && (st.basicsWorkout.mode === 'hard' || st.basicsWorkout.mode === 'mastery'))
            );
            if (isHardMode) {
                baseDmg = Math.min(30, baseDmg + 5);
            }

            return Math.max(10, Math.min(30, baseDmg));
        },

        getEquippedSkin: function () {
            const st = this.ensureStateMigration();
            const skinId = (st && st.equippedHpSkin) ? st.equippedHpSkin : 'rpg_emerald';
            return HP_SKINS_CATALOG.find(s => s.id === skinId) || HP_SKINS_CATALOG[0];
        },

        getDynamicBarClass: function (hp, skin) {
            if (skin && skin.id !== 'rpg_emerald') {
                return skin.barClass;
            }
            if (hp <= CRITICAL_HP_THRESHOLD) {
                return 'bg-gradient-to-r from-red-600 via-rose-500 to-red-500 animate-pulse';
            }
            if (hp <= LOW_HP_THRESHOLD) {
                return 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500';
            }
            return 'bg-gradient-to-r from-emerald-500 via-green-400 to-teal-400';
        },

        getSkinBadgeText: function (hp, skin, isVip) {
            if (isVip) return '∞';
            if (skin.mode === 'hearts') {
                const count = this.getHeartsEquivalent(hp);
                return `${count}/5`;
            }
            return `${hp}%`;
        },

        renderHeaderUI: function () {
            const st = this.ensureStateMigration();
            const displayEl = document.getElementById('hearts-display');
            const iconEl = document.getElementById('header-hp-icon');
            const btnEl = document.getElementById('header-hp-btn');
            if (!displayEl || !st) return;

            const isVip = this.hasVipImmunity();
            const skin = this.getEquippedSkin();
            const hp = this.getHp();

            if (iconEl) {
                iconEl.textContent = isVip ? '🛡️' : (skin.headerIcon || '❤️');
            }

            if (isVip) {
                displayEl.textContent = '∞';
                displayEl.classList.add('text-amber-500', 'font-black');
                if (btnEl) {
                    btnEl.classList.remove('border-red-500/50', 'bg-red-500/15', 'animate-pulse');
                }
                return;
            }

            displayEl.classList.remove('text-amber-500');
            displayEl.textContent = this.getSkinBadgeText(hp, skin, false);

            if (btnEl) {
                btnEl.classList.remove('border-red-500/50', 'bg-red-500/15', 'animate-pulse');
                if (hp <= LOW_HP_THRESHOLD) {
                    btnEl.classList.add('border-red-500/50', 'bg-red-500/15');
                    if (hp <= CRITICAL_HP_THRESHOLD && hp > 0) {
                        btnEl.classList.add('animate-pulse');
                    }
                }
            }
        },

        renderBarInnerHtml: function (hp, skin, isVip, compact = false) {
            const sr = isSrUI();
            if (isVip) {
                return `
                    <div class="flex items-center justify-between gap-2 text-xs font-black mb-1.5">
                        <span class="flex items-center gap-1.5 text-amber-500 dark:text-amber-400">
                            <span>👑</span>
                            <span>${sr ? 'VIP Beskonačna Energija' : 'VIP Unlimited Health'}</span>
                        </span>
                        <span class="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-500 dark:text-amber-300 text-[11px] font-black">∞ HP</span>
                    </div>
                    <div class="w-full ${compact ? 'h-3' : 'h-4'} rounded-full bg-slate-200 dark:bg-slate-900/90 p-0.5 border border-amber-400/50 overflow-hidden shadow-inner">
                        <div class="h-full w-full rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500"></div>
                    </div>
                `;
            }

            if (skin.mode === 'hearts') {
                const fullHearts = this.getHeartsEquivalent(hp);
                let heartsHtml = '';
                for (let i = 0; i < 5; i++) {
                    const filled = i < fullHearts;
                    heartsHtml += `<span class="inline-block transition-transform duration-200 ${filled ? (hp <= CRITICAL_HP_THRESHOLD ? 'scale-105 animate-pulse' : 'scale-100') : 'opacity-30 grayscale'}">${filled ? skin.heartFull : skin.heartEmpty}</span>`;
                }
                const pctColor = hp <= CRITICAL_HP_THRESHOLD
                    ? 'text-red-500 animate-pulse'
                    : (hp <= LOW_HP_THRESHOLD ? 'text-orange-500' : 'text-rose-500 dark:text-rose-400');

                return `
                    <div class="flex items-center justify-between gap-2 text-xs font-black mb-1.5">
                        <span class="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                            <span>${skin.icon}</span>
                            <span>${sr ? skin.nameSr : skin.nameEn}</span>
                        </span>
                        <span class="${pctColor} font-black">${fullHearts}/5 (${hp}%)</span>
                    </div>
                    <div class="w-full py-1.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 flex items-center justify-around ${compact ? 'text-base' : 'text-xl'} tracking-widest">
                        ${heartsHtml}
                    </div>
                `;
            }

            const barClass = this.getDynamicBarClass(hp, skin);
            const statusText = hp <= 0
                ? (sr ? '0% — Nema Energije!' : '0% — Depleted!')
                : (hp <= CRITICAL_HP_THRESHOLD
                    ? (sr ? `${hp}% • KRITIČNO!` : `${hp}% • CRITICAL!`)
                    : (hp <= LOW_HP_THRESHOLD ? (sr ? `${hp}% • Nizak HP` : `${hp}% • Low HP`) : `${hp}% / 100%`));
            const statusColor = hp <= CRITICAL_HP_THRESHOLD
                ? 'text-red-500'
                : (hp <= LOW_HP_THRESHOLD ? 'text-orange-500' : 'text-emerald-600 dark:text-emerald-400');

            return `
                <div class="flex items-center justify-between gap-2 text-xs font-black mb-1.5">
                    <span class="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                        <span>${skin.icon}</span>
                        <span>${sr ? 'Zdravlje (HP)' : 'Health (HP)'}</span>
                    </span>
                    <span class="${statusColor} font-black">${statusText}</span>
                </div>
                <div class="w-full ${compact ? 'h-3' : 'h-4'} rounded-full bg-slate-200 dark:bg-slate-900/90 p-0.5 border border-slate-300/60 dark:border-slate-700/80 overflow-hidden shadow-inner">
                    <div class="h-full rounded-full transition-all duration-500 ${barClass}" style="width: ${hp}%"></div>
                </div>
            `;
        },

        renderProfileBar: function () {
            const container = document.getElementById('profile-hp-container');
            if (!container) return;

            const st = this.ensureStateMigration();
            if (!st) return;
            const isVip = this.hasVipImmunity();
            const skin = this.getEquippedSkin();
            const hp = this.getHp();
            const sr = isSrUI();

            container.innerHTML = `
                <div class="w-full max-w-xs bg-white dark:bg-slate-800/90 border-2 ${hp <= LOW_HP_THRESHOLD && !isVip ? 'border-red-400/70 dark:border-red-500/60' : 'border-slate-200 dark:border-slate-700/80'} rounded-2xl p-3 shadow-sm">
                    ${this.renderBarInnerHtml(hp, skin, isVip, true)}
                    <div class="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-100 dark:border-slate-700/60 gap-2">
                        <button type="button" onclick="HealthEngine.openHealthModal()" class="text-[11px] font-black text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                            ${hp < MAX_HP && !isVip ? (sr ? '⚡ Dopuni HP' : '⚡ Refill HP') : (sr ? '🩺 Detalji' : '🩺 Details')}
                        </button>
                        <button type="button" onclick="HealthEngine.openHealthSkinsLocker()" class="text-[11px] font-black text-cyan-600 dark:text-cyan-400 hover:underline flex items-center gap-1 cursor-pointer">
                            <span>💎</span>
                            <span>${sr ? 'Promeni Izgled' : 'Change Style'}</span>
                        </button>
                    </div>
                </div>
            `;
        },

        syncAllUI: function () {
            this.renderHeaderUI();
            this.renderProfileBar();
            const modal = document.getElementById('hp-hub-modal');
            if (modal && !modal.classList.contains('hidden')) {
                this.renderHealthModal();
            }
            if (typeof window !== 'undefined' && window.LeagueEngine && typeof window.LeagueEngine.updateGemsHeaderUI === 'function') {
                window.LeagueEngine.updateGemsHeaderUI();
            }
        },

        onQuestionShown: function (question, lessonModeOverride = null) {
            this.renderDamagePill(question, lessonModeOverride);
            this.updateVignette();
        },

        renderDamagePill: function (question, lessonModeOverride = null) {
            const pill = document.getElementById('lesson-damage-pill');
            if (!pill) return;

            const sr = isSrUI();
            const dmg = this.getQuestionDamage(question, lessonModeOverride);
            const isVip = this.hasVipImmunity();

            pill.className = 'shrink-0 py-3 px-2.5 rounded-xl font-black text-[11px] border-2 flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer active:scale-95 transition-all';

            if (isVip) {
                pill.classList.add('bg-amber-50', 'dark:bg-amber-950/60', 'text-amber-600', 'dark:text-amber-300', 'border-amber-300/80', 'dark:border-amber-700/70');
                pill.innerHTML = '<span>👑</span><span>0%</span>';
                pill.title = sr ? 'VIP Aktivan: Nema štete pri grešci!' : 'VIP Active: Zero damage on mistakes!';
                return;
            }

            if (dmg <= 0) {
                pill.classList.add('bg-emerald-50', 'dark:bg-emerald-950/60', 'text-emerald-600', 'dark:text-emerald-300', 'border-emerald-300/80', 'dark:border-emerald-700/70');
                pill.innerHTML = '<span>🛡️</span><span>0%</span>';
                pill.title = sr ? 'Vežba bez gubitka HP-a' : 'Safe mode: 0% damage';
                return;
            }

            if (dmg >= 25) {
                pill.classList.add('bg-red-50', 'dark:bg-red-950/70', 'text-red-600', 'dark:text-red-300', 'border-red-300', 'dark:border-red-700/80', 'shadow-[0_0_12px_rgba(239,68,68,0.22)]');
                pill.innerHTML = `<span>💀</span><span>-${dmg}%</span>`;
            } else if (dmg >= 20) {
                pill.classList.add('bg-orange-50', 'dark:bg-orange-950/60', 'text-orange-600', 'dark:text-orange-300', 'border-orange-300/80', 'dark:border-orange-700/70');
                pill.innerHTML = `<span>🔥</span><span>-${dmg}%</span>`;
            } else if (dmg >= 15) {
                pill.classList.add('bg-rose-50', 'dark:bg-rose-950/50', 'text-rose-600', 'dark:text-rose-300', 'border-rose-200', 'dark:border-rose-800/70');
                pill.innerHTML = `<span>⚔️</span><span>-${dmg}%</span>`;
            } else {
                pill.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-600', 'dark:text-slate-300', 'border-slate-300', 'dark:border-slate-700');
                pill.innerHTML = `<span>💢</span><span>-${dmg}%</span>`;
            }
            pill.title = sr
                ? `Šteta ako pogrešiš na ovom pitanju: -${dmg}% HP`
                : `Damage if answered wrong: -${dmg}% HP`;
        },

        explainDamagePill: function () {
            const st = getState();
            const q = (typeof window !== 'undefined' && window.app && typeof window.app.getActiveQuestion === 'function')
                ? window.app.getActiveQuestion()
                : null;
            const dmg = this.getQuestionDamage(q);
            const sr = isSrUI();
            if (typeof window !== 'undefined' && window.app && typeof window.app.showToast === 'function') {
                if (this.hasVipImmunity()) {
                    window.app.showToast(sr ? '👑 VIP štit: 0% štete na greškama!' : '👑 VIP Shield: 0% mistake damage!', 'success');
                } else if (dmg <= 0) {
                    window.app.showToast(sr ? '🛡️ Slobodna vežba: nema štete!' : '🛡️ Safe practice: 0% damage!', 'info');
                } else {
                    const hp = st ? this.getHp() : 100;
                    window.app.showToast(sr ? `⚔️ Greška ovde skida -${dmg}% HP (Imaš ${hp}%)` : `⚔️ Wrong answer deals -${dmg}% HP (${hp}% left)`, 'warning');
                }
            }
        },

        applyWrongAnswerDamage: function (question, lessonModeOverride = null) {
            const st = this.ensureStateMigration();
            if (!st) return { damage: 0, newHp: 100, isGameOver: false };

            const dmg = this.getQuestionDamage(question, lessonModeOverride);
            if (dmg <= 0) {
                return { damage: 0, newHp: st.hp, isGameOver: false };
            }

            _lastDamageDealt = dmg;
            const prevHp = st.hp;
            const newHp = this.setHp(prevHp - dmg);

            this.triggerHitFlash(dmg, newHp <= 0);

            if (newHp <= 0) {
                this.stopHeartbeat();
                if (_gameOverTimer) clearTimeout(_gameOverTimer);
                _gameOverTimer = setTimeout(() => {
                    _gameOverTimer = null;
                    this.openGameOver(dmg);
                }, 420);
                return { damage: dmg, newHp: 0, isGameOver: true };
            }

            return { damage: dmg, newHp, isGameOver: false };
        },

        triggerHitFlash: function (dmg = 15, isLethal = false) {
            if (typeof document === 'undefined') return;
            this.clearWinFlash();
            const flashEl = document.getElementById('hp-hit-flash');
            if (flashEl) {
                flashEl.classList.remove('hp-hit-active', 'hp-hit-heavy');
                void flashEl.offsetWidth; // Force reflow so rapid consecutive hits replay animation cleanly
                flashEl.classList.add('hp-hit-active');
                if (dmg >= 25 || isLethal) flashEl.classList.add('hp-hit-heavy');
                if (_hitFlashTimer) clearTimeout(_hitFlashTimer);
                _hitFlashTimer = setTimeout(() => {
                    flashEl.classList.remove('hp-hit-active', 'hp-hit-heavy');
                    _hitFlashTimer = null;
                }, 520);
            }

            const lessonView = document.getElementById('view-lesson');
            if (lessonView && !lessonView.classList.contains('hidden')) {
                lessonView.classList.remove('hp-shake-anim');
                void lessonView.offsetWidth;
                lessonView.classList.add('hp-shake-anim');
                setTimeout(() => lessonView.classList.remove('hp-shake-anim'), 400);
            }
        },

        triggerWinFlash: function (comboOrMode = 1) {
            if (typeof document === 'undefined') return;
            const winEl = document.getElementById('hp-win-flash');
            const comboNum = (typeof comboOrMode === 'number') ? comboOrMode : 0;
            const isHeal = comboOrMode === 'heal';
            const isBoosted = isHeal || comboNum >= 3;

            if (winEl) {
                winEl.classList.remove('hp-win-active', 'hp-win-combo');
                void winEl.offsetWidth;
                winEl.classList.add(isBoosted ? 'hp-win-combo' : 'hp-win-active');
                if (_winFlashTimer) clearTimeout(_winFlashTimer);
                _winFlashTimer = setTimeout(() => {
                    winEl.classList.remove('hp-win-active', 'hp-win-combo');
                    _winFlashTimer = null;
                }, isBoosted ? 600 : 420);
            }

            const pillEl = document.getElementById('hp-combo-pill');
            if (pillEl && (isHeal || comboNum >= 3)) {
                const sr = isSrUI();
                const label = isHeal
                    ? (sr ? '💚 Zdravlje Dopunjeno!' : '💚 Health Restored!')
                    : (comboNum >= 5
                        ? `⚡ ${comboNum}x ${sr ? 'SERIJA!' : 'STREAK!'}`
                        : `🔥 ${comboNum}x ${sr ? 'Combo!' : 'Combo!'}`);
                pillEl.textContent = label;
                pillEl.classList.remove('hidden', 'hp-combo-pop');
                void pillEl.offsetWidth;
                pillEl.classList.add('hp-combo-pop');
                if (_comboPillTimer) clearTimeout(_comboPillTimer);
                _comboPillTimer = setTimeout(() => {
                    pillEl.classList.add('hidden');
                    pillEl.classList.remove('hp-combo-pop');
                    _comboPillTimer = null;
                }, 950);
            }
        },

        clearWinFlash: function () {
            if (_winFlashTimer) {
                clearTimeout(_winFlashTimer);
                _winFlashTimer = null;
            }
            if (_comboPillTimer) {
                clearTimeout(_comboPillTimer);
                _comboPillTimer = null;
            }
            if (typeof document !== 'undefined') {
                const winEl = document.getElementById('hp-win-flash');
                if (winEl) winEl.classList.remove('hp-win-active', 'hp-win-combo');
                const pillEl = document.getElementById('hp-combo-pill');
                if (pillEl) {
                    pillEl.classList.add('hidden');
                    pillEl.classList.remove('hp-combo-pop');
                }
            }
        },

        isLessonViewActive: function () {
            if (typeof document === 'undefined') return false;
            if (document.hidden) return false;
            const lessonView = document.getElementById('view-lesson');
            if (!lessonView || lessonView.classList.contains('hidden')) return false;
            const gameOverModal = document.getElementById('hp-game-over-modal');
            if (gameOverModal && !gameOverModal.classList.contains('hidden')) return false;
            return true;
        },

        updateVignette: function () {
            if (typeof document === 'undefined') return;
            const overlay = document.getElementById('hp-vignette-overlay');
            const hp = this.getHp();
            const shouldWarn = this.isLessonViewActive() && !this.isDamageImmune() && hp > 0 && hp <= LOW_HP_THRESHOLD;

            if (!shouldWarn) {
                if (overlay) {
                    overlay.classList.remove('hp-vignette-active', 'hp-vignette-critical', 'hp-beat-surge');
                    overlay.style.removeProperty('--hp-danger-alpha');
                }
                this.stopHeartbeat();
                return;
            }

            const isCritical = hp <= CRITICAL_HP_THRESHOLD;
            const severity = Math.max(0.28, Math.min(0.88, 0.28 + ((LOW_HP_THRESHOLD - hp) / LOW_HP_THRESHOLD) * 0.6));

            if (overlay) {
                overlay.style.setProperty('--hp-danger-alpha', severity.toFixed(2));
                overlay.classList.add('hp-vignette-active');
                overlay.classList.toggle('hp-vignette-critical', isCritical);
            }

            this.startHeartbeatLoop(hp);
        },

        startHeartbeatLoop: function (hpValue = null) {
            const hp = (typeof hpValue === 'number') ? hpValue : this.getHp();
            const desiredMs = hp <= 10 ? 780 : (hp <= 20 ? 980 : 1280);
            if (_heartbeatTimer && _heartbeatTimer._intervalMs === desiredMs) {
                return;
            }
            this.clearHeartbeatTimer();

            const tick = () => {
                const liveHp = this.getHp();
                if (!this.isLessonViewActive() || this.isDamageImmune() || liveHp <= 0 || liveHp > LOW_HP_THRESHOLD) {
                    this.stopHeartbeat();
                    return;
                }
                this.playHeartbeatPulse(liveHp);
            };

            const id = setInterval(tick, desiredMs);
            _heartbeatTimer = { id, _intervalMs: desiredMs };
        },

        clearHeartbeatTimer: function () {
            if (_heartbeatTimer) {
                clearInterval(_heartbeatTimer.id);
                _heartbeatTimer = null;
            }
            if (_beatSurgeTimer) {
                clearTimeout(_beatSurgeTimer);
                _beatSurgeTimer = null;
            }
        },

        stopHeartbeat: function () {
            this.clearHeartbeatTimer();
            if (typeof document !== 'undefined') {
                const overlay = document.getElementById('hp-vignette-overlay');
                if (overlay) {
                    overlay.classList.remove('hp-vignette-active', 'hp-vignette-critical', 'hp-beat-surge');
                    overlay.style.removeProperty('--hp-danger-alpha');
                }
            }
        },

        playHeartbeatPulse: function (hpOverride = null) {
            let liveHp = (typeof hpOverride === 'number')
                ? hpOverride
                : (hpOverride === true ? 10 : this.getHp());
            liveHp = Math.max(1, Math.min(LOW_HP_THRESHOLD, Math.round(liveHp)));
            const isCritical = liveHp <= CRITICAL_HP_THRESHOLD;
            // Smooth 0.0 -> 1.0 intensity scale as HP drops from 35% toward 1%
            const urgency = Math.max(0, Math.min(1, (LOW_HP_THRESHOLD - liveHp) / Math.max(1, LOW_HP_THRESHOLD - 1)));

            // 1. Visual edge lub-dub pulse
            if (typeof document !== 'undefined') {
                const overlay = document.getElementById('hp-vignette-overlay');
                if (overlay && overlay.classList.contains('hp-vignette-active')) {
                    overlay.classList.add('hp-beat-surge');
                    if (_beatSurgeTimer) clearTimeout(_beatSurgeTimer);
                    _beatSurgeTimer = setTimeout(() => {
                        overlay.classList.remove('hp-beat-surge');
                        _beatSurgeTimer = null;
                    }, 300);
                }
            }

            // 2. Heartbeat SFX coupled strictly to existing Profile Sound (sfx) slider, getting progressively louder as HP falls
            const st = getState();
            const sfxVol = (st && st.settings && st.settings.volume && typeof st.settings.volume.sfx === 'number')
                ? st.settings.volume.sfx
                : 1.0;

            if (sfxVol > 0) {
                try {
                    const AudioCtor = (typeof window !== 'undefined') && (window.AudioContext || window.webkitAudioContext);
                    if (AudioCtor) {
                        if (window.app && !window.app.audioCtx) {
                            window.app.audioCtx = new AudioCtor();
                        }
                        const ctx = (window.app && window.app.audioCtx) || new AudioCtor();
                        if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
                            ctx.resume().catch(() => {});
                        }
                        const now = ctx.currentTime;
                        // Scales loudly from 0.44 at 35% HP up to 0.98 near 1% HP, multiplied by user Sound slider
                        const basePeak = 0.44 + (urgency * 0.54);
                        const peakGain = Math.min(0.98, Math.max(0.05, sfxVol * basePeak));

                        const scheduleThump = (offsetSec, bodyFreqStart, bodyFreqEnd, punchFreqStart, gainMult) => {
                            const thumpGain = Math.min(0.98, peakGain * gainMult);

                            // Warm chest body (triangle adds low-mid overtones so mobile speakers hit audibly)
                            const bodyOsc = ctx.createOscillator();
                            const bodyGain = ctx.createGain();
                            bodyOsc.type = 'triangle';
                            bodyOsc.frequency.setValueAtTime(bodyFreqStart, now + offsetSec);
                            bodyOsc.frequency.exponentialRampToValueAtTime(bodyFreqEnd, now + offsetSec + 0.13);

                            bodyGain.gain.setValueAtTime(0.001, now + offsetSec);
                            bodyGain.gain.linearRampToValueAtTime(thumpGain * 0.72, now + offsetSec + 0.018);
                            bodyGain.gain.exponentialRampToValueAtTime(0.001, now + offsetSec + 0.16);

                            bodyOsc.connect(bodyGain);
                            bodyGain.connect(ctx.destination);
                            bodyOsc.start(now + offsetSec);
                            bodyOsc.stop(now + offsetSec + 0.17);

                            // Crisp valve punch layer for unmistakable lub-dub clarity
                            const punchOsc = ctx.createOscillator();
                            const punchGain = ctx.createGain();
                            punchOsc.type = 'sine';
                            punchOsc.frequency.setValueAtTime(punchFreqStart, now + offsetSec);
                            punchOsc.frequency.exponentialRampToValueAtTime(bodyFreqEnd + 18, now + offsetSec + 0.06);

                            punchGain.gain.setValueAtTime(0.001, now + offsetSec);
                            punchGain.gain.linearRampToValueAtTime(thumpGain * 0.46, now + offsetSec + 0.008);
                            punchGain.gain.exponentialRampToValueAtTime(0.001, now + offsetSec + 0.07);

                            punchOsc.connect(punchGain);
                            punchGain.connect(ctx.destination);
                            punchOsc.start(now + offsetSec);
                            punchOsc.stop(now + offsetSec + 0.08);
                        };

                        // Realistic progressive "lub-dub" double beat
                        const dubDelay = 0.175 - (urgency * 0.03);
                        scheduleThump(0, 86 + (urgency * 18), 44, 150 + (urgency * 28), 1.0);
                        scheduleThump(dubDelay, 76 + (urgency * 14), 38, 130 + (urgency * 22), 0.78);
                    }
                } catch (e) { /* AudioContext not unlocked yet */ }
            }

            // 3. Gentle haptic pulse coupled strictly to existing Profile Vibration toggle
            try {
                if (
                    typeof window !== 'undefined' &&
                    window.TouchHaptics &&
                    typeof window.TouchHaptics.isEnabled === 'function' &&
                    window.TouchHaptics.isEnabled() &&
                    typeof navigator !== 'undefined' &&
                    typeof navigator.vibrate === 'function'
                ) {
                    const pulseMs = Math.round(22 + (urgency * 20));
                    navigator.vibrate([pulseMs, isCritical ? 78 : 95, Math.round(pulseMs * 0.75)]);
                }
            } catch (e) { /* non-fatal */ }
        },

        // --- CLICKABLE HEADER HEALTH BAR MODAL ---
        openHealthModal: function () {
            const modal = document.getElementById('hp-hub-modal');
            if (!modal) return;
            this.renderHealthModal();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            if (typeof window !== 'undefined' && window.TouchHaptics) {
                window.TouchHaptics.vibrate('tap');
            }
        },

        closeHealthModal: function () {
            const modal = document.getElementById('hp-hub-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        },

        renderHealthModal: function () {
            const content = document.getElementById('hp-hub-modal-content');
            if (!content) return;

            const st = this.ensureStateMigration();
            const sr = isSrUI();
            const hp = this.getHp();
            const xp = Number(st ? st.xp : 0);
            const gems = (typeof window !== 'undefined' && window.LeagueEngine && typeof window.LeagueEngine.getUserGems === 'function')
                ? window.LeagueEngine.getUserGems()
                : Number(st ? st.gems : 0);
            const isVip = this.hasVipImmunity();
            const skin = this.getEquippedSkin();
            const canXpRefill = !isVip && hp < MAX_HP && xp >= FULL_REFILL_XP_COST;
            const isLessonOpen = this.isLessonViewActive();

            content.innerHTML = `
                <div class="space-y-4">
                    <div class="flex items-center gap-3">
                        <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-red-600 text-white flex items-center justify-center text-2xl shadow-lg shadow-red-500/30">
                            ${isVip ? '👑' : (skin.headerIcon || '❤️')}
                        </div>
                        <div class="min-w-0">
                            <h3 class="font-black text-base text-slate-900 dark:text-white leading-tight">${sr ? 'Tvoj Health Status' : 'Your Health Bar'}</h3>
                            <p class="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                ${isVip
                                    ? (sr ? 'VIP aktivan — beskonačna energija bez kazne.' : 'VIP active — zero mistake penalties.')
                                    : (sr ? 'Svako pitanje nosi različitu štetu (-10% do -30%).' : 'Questions deal -10% to -30% damage depending on difficulty.')}
                            </p>
                        </div>
                    </div>

                    <div class="bg-slate-50 dark:bg-slate-800/80 border-2 border-slate-200 dark:border-slate-700 rounded-2xl p-3.5">
                        ${this.renderBarInnerHtml(hp, skin, isVip, false)}
                        <div class="mt-2.5 flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                            <span>⚡ ${xp} XP</span>
                            <span>💎 ${gems} ${sr ? 'Dijamanata' : 'Diamonds'}</span>
                        </div>
                    </div>

                    <div class="space-y-2">
                        ${!isVip && hp < MAX_HP ? `
                            <button type="button" onclick="HealthEngine.fullRefillWithXp(false)"
                                ${canXpRefill ? '' : 'disabled'}
                                class="w-full py-3 px-4 rounded-2xl font-black text-xs flex items-center justify-between transition-all active:scale-95 ${canXpRefill ? 'bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md cursor-pointer' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed'}">
                                <span>🔋 ${sr ? 'Puna Dopuna (100% HP)' : 'Full Refill (100% HP)'}</span>
                                <span class="px-2 py-0.5 rounded-lg ${canXpRefill ? 'bg-black/20' : 'bg-slate-300 dark:bg-slate-700'}">100 XP</span>
                            </button>
                        ` : ''}

                        ${!isVip && isLessonOpen && hp < MAX_HP ? `
                            <button type="button" onclick="HealthEngine.clutchReviveWithGems()"
                                class="w-full py-3 px-4 rounded-2xl font-black text-xs flex items-center justify-between bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md active:scale-95 transition-all cursor-pointer">
                                <span>⚡ ${sr ? 'Hitni Oporavak (+50% HP)' : 'Quick Heal (+50% HP)'}</span>
                                <span class="px-2 py-0.5 rounded-lg bg-black/20">25 💎</span>
                            </button>
                        ` : ''}

                        <button type="button" onclick="HealthEngine.openHealthSkinsLocker()"
                            class="w-full py-2.5 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-black text-xs flex items-center justify-between border border-slate-200 dark:border-slate-700 active:scale-95 transition-all cursor-pointer">
                            <span>🎨 ${sr ? 'Izgled Health Bara / Srca' : 'Health Bar Skins & Hearts'}</span>
                            <span class="text-cyan-500">💎</span>
                        </button>

                        ${!isVip ? `
                            <button type="button" onclick="HealthEngine.closeHealthModal(); if(window.VipEngine) VipEngine.openPaywall('hearts');"
                                class="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg active:scale-95 transition-all cursor-pointer">
                                <span>👑 ${sr ? 'Otključaj ∞ Zdravlje (VIP)' : 'Unlock ∞ Health (VIP)'}</span>
                                <span>∞</span>
                            </button>
                        ` : ''}

                        ${hp <= 0 && !isVip ? `
                            <button type="button" onclick="HealthEngine.practiceMistakesFromModal()"
                                class="w-full py-2.5 px-4 rounded-2xl bg-orange-500/15 hover:bg-orange-500/25 text-orange-600 dark:text-orange-300 border border-orange-500/30 font-black text-xs active:scale-95 transition-all cursor-pointer">
                                🛡️ ${sr ? 'Vežbaj Trezor Grešaka Besplatno (0% štete)' : 'Practice Mistake Vault Free (0% dmg)'}
                            </button>
                        ` : ''}
                    </div>
                </div>
            `;
        },

        // --- 0% HP GAME OVER OVERLAY ---
        openGameOver: function (dmgDealt = null) {
            const modal = document.getElementById('hp-game-over-modal');
            const content = document.getElementById('hp-game-over-content');
            if (!modal || !content) return;

            this.stopHeartbeat();
            const st = this.ensureStateMigration();
            const sr = isSrUI();
            const hit = dmgDealt || _lastDamageDealt || 15;
            const xp = Number(st ? st.xp : 0);
            const gems = (typeof window !== 'undefined' && window.LeagueEngine && typeof window.LeagueEngine.getUserGems === 'function')
                ? window.LeagueEngine.getUserGems()
                : Number(st ? st.gems : 0);
            const canClutchRevive = gems >= REVIVE_GEM_COST;
            const canXpRefill = xp >= FULL_REFILL_XP_COST;

            content.innerHTML = `
                <div class="text-center space-y-4">
                    <div class="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-red-600 to-rose-700 text-white flex items-center justify-center text-3xl shadow-xl shadow-red-600/40 animate-bounce">
                        💔
                    </div>
                    <div>
                        <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-500/20 border border-red-500/40 text-red-400 text-[10px] font-black uppercase tracking-widest mb-1.5">
                            ${sr ? `GAME OVER • UDARAC -${hit}%` : `GAME OVER • HIT -${hit}%`}
                        </span>
                        <h3 class="text-xl font-black text-white">
                            ${sr ? 'Ostao/la si na 0% Health-a!' : '0% Health — Game Over!'}
                        </h3>
                        <p class="text-xs text-slate-300 font-medium mt-1 leading-relaxed">
                            ${sr
                                ? 'Nove lekcije su pauzirane do sutra, ali sav tvoj do sada zarađeni XP i napredak ostaju sačuvani!'
                                : 'New lessons are paused until tomorrow, and all XP and progress you earned so far is safely kept!'}
                        </p>
                    </div>

                    <div class="flex items-center justify-center gap-4 py-2 px-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-black">
                        <span class="text-blue-400">⚡ ${xp} XP</span>
                        <span class="text-cyan-400">💎 ${gems}</span>
                    </div>

                    <div class="space-y-2.5 text-left">
                        <button type="button" onclick="HealthEngine.clutchReviveWithGems()"
                            class="w-full py-3 px-4 rounded-2xl font-black text-xs flex items-center justify-between transition-all active:scale-95 cursor-pointer ${canClutchRevive ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg shadow-cyan-500/25' : 'bg-slate-800 text-slate-400 border border-slate-700'}">
                            <span>⚡ ${sr ? 'Nastavi Lekciju (+50% HP)' : 'Clutch Revive (+50% HP)'}</span>
                            <span class="px-2 py-0.5 rounded-lg bg-black/25">${REVIVE_GEM_COST} 💎</span>
                        </button>

                        <button type="button" onclick="HealthEngine.fullRefillWithXp(true)"
                            ${canXpRefill ? '' : 'disabled'}
                            class="w-full py-3 px-4 rounded-2xl font-black text-xs flex items-center justify-between transition-all active:scale-95 ${canXpRefill ? 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white shadow-md cursor-pointer' : 'bg-slate-800/70 text-slate-500 border border-slate-800 cursor-not-allowed'}">
                            <span>🔋 ${sr ? 'Puna Dopuna & Nastavi (100%)' : 'Full Refill & Continue (100%)'}</span>
                            <span class="px-2 py-0.5 rounded-lg bg-black/25">${FULL_REFILL_XP_COST} XP</span>
                        </button>

                        <button type="button" onclick="HealthEngine.closeGameOver(); if(window.VipEngine) VipEngine.openPaywall('hearts');"
                            class="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-slate-950 font-black text-xs flex items-center justify-between shadow-lg active:scale-95 transition-all cursor-pointer">
                            <span>👑 ${sr ? 'VIP Beskonačan HP (7 dana probno)' : 'Go VIP (∞ Health • 7-Day Trial)'}</span>
                            <span>∞</span>
                        </button>

                        <div class="grid grid-cols-2 gap-2 pt-1">
                            <button type="button" onclick="HealthEngine.practiceMistakesFromModal()"
                                class="py-2.5 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-orange-300 font-black text-[11px] border border-orange-500/30 active:scale-95 transition-all cursor-pointer">
                                🛡️ ${sr ? 'Vežbaj Greške' : 'Mistake Vault'}
                            </button>
                            <button type="button" onclick="HealthEngine.exitToHomeFromGameOver()"
                                class="py-2.5 px-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-black text-[11px] border border-slate-700 active:scale-95 transition-all cursor-pointer">
                                🏠 ${sr ? 'Nazad Kući' : 'Back Home'}
                            </button>
                        </div>
                    </div>
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        },

        closeGameOver: function () {
            if (_gameOverTimer) {
                clearTimeout(_gameOverTimer);
                _gameOverTimer = null;
            }
            const modal = document.getElementById('hp-game-over-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        },

        clutchReviveWithGems: function () {
            const st = this.ensureStateMigration();
            if (!st) return false;
            const sr = isSrUI();
            const currentGems = (window.LeagueEngine && typeof window.LeagueEngine.getUserGems === 'function')
                ? window.LeagueEngine.getUserGems()
                : Number(st.gems || 0);

            if (currentGems < REVIVE_GEM_COST) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(
                        sr ? `Nedostaje ti još ${REVIVE_GEM_COST - currentGems} 💎 za oporavak!` : `Need ${REVIVE_GEM_COST - currentGems} more 💎 to revive!`,
                        'error'
                    );
                }
                return false;
            }

            if (window.LeagueEngine && typeof window.LeagueEngine.spendGems === 'function') {
                if (!window.LeagueEngine.spendGems(REVIVE_GEM_COST, 'Hitni Oporavak (+50% HP)')) return false;
            } else {
                st.gems = Math.max(0, Number(st.gems || 0) - REVIVE_GEM_COST);
            }

            const revivedHp = Math.min(MAX_HP, Math.max(REVIVE_HP, this.getHp() + REVIVE_HP));
            this.setHp(revivedHp);
            this.triggerWinFlash('heal');
            this.closeGameOver();
            this.closeHealthModal();

            if (window.app) {
                if (window.app.playSound) window.app.playSound('correct');
                if (window.app.updateStatsUI) window.app.updateStatsUI();
                if (window.app.showToast) {
                    window.app.showToast(
                        sr ? `⚡ Oporavak! Vraćen si u borbu sa ${revivedHp}% HP!` : `⚡ Revived! Back in action with ${revivedHp}% HP!`,
                        'success'
                    );
                }
            }
            return true;
        },

        fullRefillWithXp: function (fromGameOver = false) {
            const st = this.ensureStateMigration();
            if (!st) return false;
            const sr = isSrUI();
            if ((st.xp || 0) < FULL_REFILL_XP_COST) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(
                        sr ? `Potrebno ti je ${FULL_REFILL_XP_COST} XP za punu dopunu!` : `Need ${FULL_REFILL_XP_COST} XP for a full refill!`,
                        'error'
                    );
                }
                return false;
            }

            st.xp -= FULL_REFILL_XP_COST;
            this.setHp(MAX_HP);
            this.triggerWinFlash('heal');
            this.closeGameOver();
            this.closeHealthModal();

            if (window.app) {
                if (window.app.playSound) window.app.playSound('correct');
                if (window.app.updateStatsUI) window.app.updateStatsUI();
                if (window.app.showToast) {
                    window.app.showToast(
                        sr ? '🔋 Health napunjen na 100%! Nastavi!' : '🔋 Health refilled to 100%! Let\'s go!',
                        'success'
                    );
                }
            }
            return true;
        },

        exitToHomeFromGameOver: function () {
            this.closeGameOver();
            this.closeHealthModal();
            this.stopHeartbeat();
            const st = getState();
            if (st) {
                st.tierWorkout = null;
                st.basicsWorkout = null;
                st._classroomBadge = null;
                const wasClassroom = st.lessonMode && st.lessonMode.startsWith('classroom_');
                st.lessonMode = 'standard';
                if (wasClassroom && window.ClassroomEngine && typeof window.ClassroomEngine.abortActiveLesson === 'function') {
                    window.ClassroomEngine.abortActiveLesson();
                }
            }
            if (window.app && typeof window.app.navigate === 'function') {
                window.app.navigate('home');
            }
        },

        practiceMistakesFromModal: function () {
            this.closeGameOver();
            this.closeHealthModal();
            this.stopHeartbeat();
            const st = getState();
            if (st) {
                st.tierWorkout = null;
                st.basicsWorkout = null;
                st._classroomBadge = null;
                st.lessonMode = 'standard';
            }
            if (window.app && typeof window.app.navigate === 'function') {
                window.app.navigate('mistakes');
            }
        },

        // --- DIAMOND HEALTH BAR SKINS & CLASSIC HEARTS SHOP ---
        openHealthSkinsLocker: function () {
            this.closeHealthModal();
            this.closeGameOver();
            if (window.LeagueEngine && typeof window.LeagueEngine.openLockerModal === 'function') {
                window.LeagueEngine.openLockerModal('health');
            }
        },

        buySkin: function (skinId) {
            const st = this.ensureStateMigration();
            const skin = HP_SKINS_CATALOG.find(s => s.id === skinId);
            if (!st || !skin) return false;
            const sr = isSrUI();

            if (st.unlockedHpSkins.includes(skinId)) {
                return this.equipSkin(skinId);
            }

            if (skin.cost > 0) {
                if (window.LeagueEngine && typeof window.LeagueEngine.spendGems === 'function') {
                    if (!window.LeagueEngine.spendGems(skin.cost, sr ? `Health Skin: ${skin.nameSr}` : `Health Skin: ${skin.nameEn}`)) {
                        return false;
                    }
                } else {
                    if ((st.gems || 0) < skin.cost) return false;
                    st.gems -= skin.cost;
                }
            }

            st.unlockedHpSkins.push(skinId);
            st.equippedHpSkin = skinId;
            saveAppState();
            this.syncAllUI();
            this.renderLockerSkinsTab();

            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? `🎨 Otključano i aktivirano: ${skin.nameSr}!` : `🎨 Unlocked & equipped: ${skin.nameEn}!`,
                    'success'
                );
            }
            if (window.TouchHaptics) window.TouchHaptics.vibrate('success');
            return true;
        },

        equipSkin: function (skinId) {
            const st = this.ensureStateMigration();
            const skin = HP_SKINS_CATALOG.find(s => s.id === skinId);
            if (!st || !skin) return false;
            if (!st.unlockedHpSkins.includes(skinId)) return false;

            st.equippedHpSkin = skinId;
            saveAppState();
            this.syncAllUI();
            this.renderLockerSkinsTab();

            const sr = isSrUI();
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? `✅ Aktiviran izgled: ${skin.nameSr}` : `✅ Equipped style: ${skin.nameEn}`,
                    'success'
                );
            }
            if (window.TouchHaptics) window.TouchHaptics.vibrate('tap');
            return true;
        },

        renderLockerSkinsTab: function () {
            const grid = document.getElementById('locker-health-skins-grid');
            if (!grid) return;

            const st = this.ensureStateMigration();
            const sr = isSrUI();
            const gems = (window.LeagueEngine && typeof window.LeagueEngine.getUserGems === 'function')
                ? window.LeagueEngine.getUserGems()
                : Number(st ? st.gems : 0);
            const unlocked = (st && st.unlockedHpSkins) || ['rpg_emerald'];
            const equipped = (st && st.equippedHpSkin) || 'rpg_emerald';

            grid.innerHTML = HP_SKINS_CATALOG.map(skin => {
                const isUnlocked = unlocked.includes(skin.id);
                const isEquipped = equipped === skin.id;
                const canAfford = gems >= skin.cost;

                let previewHtml = '';
                if (skin.mode === 'hearts') {
                    previewHtml = `<div class="w-full py-1 px-2 rounded-lg bg-slate-900/90 flex items-center justify-center gap-1 text-xs">${skin.heartFull}${skin.heartFull}${skin.heartFull}${skin.heartFull}${skin.heartEmpty}</div>`;
                } else {
                    previewHtml = `<div class="w-full h-2.5 rounded-full bg-slate-900/90 p-0.5 overflow-hidden"><div class="h-full w-4/5 rounded-full ${skin.barClass}"></div></div>`;
                }

                let btnHtml = '';
                if (isEquipped) {
                    btnHtml = `<span class="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase border border-emerald-500/30">${sr ? 'Aktivno' : 'Active'}</span>`;
                } else if (isUnlocked) {
                    btnHtml = `<button type="button" onclick="HealthEngine.equipSkin('${skin.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black uppercase cursor-pointer active:scale-95 transition-all">${sr ? 'Aktiviraj' : 'Equip'}</button>`;
                } else {
                    btnHtml = `<button type="button" onclick="HealthEngine.buySkin('${skin.id}')" ${canAfford ? '' : 'disabled'} class="px-3 py-1.5 rounded-xl ${canAfford ? 'bg-cyan-600 hover:bg-cyan-500 text-white cursor-pointer' : 'bg-slate-700 text-slate-500 cursor-not-allowed'} text-[10px] font-black active:scale-95 transition-all">💎 ${skin.cost}</button>`;
                }

                return `
                    <div class="p-3 rounded-2xl border-2 ${isEquipped ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-700/80 bg-slate-800/70'} space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <span class="text-2xl shrink-0">${skin.icon}</span>
                                <div class="min-w-0">
                                    <div class="font-black text-xs text-white truncate">${escapeHtml(sr ? skin.nameSr : skin.nameEn)}</div>
                                    <div class="text-[10px] font-semibold text-slate-400 leading-snug">${escapeHtml(sr ? skin.descSr : skin.descEn)}</div>
                                </div>
                            </div>
                            <div class="shrink-0">${btnHtml}</div>
                        </div>
                        ${previewHtml}
                    </div>
                `;
            }).join('');
        }
    };

    if (typeof window !== 'undefined') {
        window.HealthEngine = HealthEngine;
    }
})();
