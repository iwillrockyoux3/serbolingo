// [SHIELD_DAEMON: VALIDATED]
// Priority 20.4 & 56.2: SerboLingo VIP Membership, Pricing Paywall & Freemium Entitlement Engine
// Unifies Paid VIP plans (Monthly $5.99, Yearly $35.99 + 7-day trial, Lifetime $79.99)
// with the 3-Day Streak 30-Minute VIP "God Mode" All-Access Pass (StreakEngine).
// Includes daily free allowance quotas, churn-recovery pause preview, and Google Play Billing/RevenueCat seam.

(function () {
    'use strict';

    const STORAGE_KEY_MEMBERSHIP = 'serbolingo_vip_membership';
    const STORAGE_KEY_QUOTAS = 'serbolingo_vip_quotas';

    const FREE_DAILY_LIMITS = {
        voiceTutor: 2,
        smartStory: 1
    };

    const VIP_ARCADE_GAMES = [
        'startRecko',
        'startFreestyleRap',
        'startRapBattle',
        'startLockout',
        'startBombDefusal',
        'startSpaceInvaders',
        'startVoiceTranslator',
        'startVerbRacer',
        'startDuel',
        'startDetective'
    ];

    const PLANS = [
        {
            id: 'yearly',
            nameSr: 'Godišnji VIP',
            nameEn: 'Yearly VIP',
            priceUsd: '$35.99',
            periodSr: '/ god (~3.780 RSD)',
            periodEn: '/ yr (~$2.99/mo)',
            subSr: 'Samo ~315 RSD mesečno • 7 DANA BESPLATNO',
            subEn: 'Only $2.99/mo • 7-DAY FREE TRIAL',
            badgeSr: '🔥 NAJBOLJA PONUDA (-50%)',
            badgeEn: '🔥 BEST VALUE (-50%)',
            ctaSr: 'Započni 7 Dana Besplatno',
            ctaEn: 'Start 7-Day Free Trial',
            trialDays: 7
        },
        {
            id: 'monthly',
            nameSr: 'Mesečni VIP',
            nameEn: 'Monthly VIP',
            priceUsd: '$5.99',
            periodSr: '/ mes (~630 RSD)',
            periodEn: '/ month',
            subSr: 'Fleksibilno • Otkaži ili pauziraj bilo kad',
            subEn: 'Flexible • Cancel or pause anytime',
            badgeSr: 'Standardni Plan',
            badgeEn: 'Flexible Monthly',
            ctaSr: 'Izaberi Mesečni Plan',
            ctaEn: 'Choose Monthly VIP',
            trialDays: 0
        },
        {
            id: 'lifetime',
            nameSr: 'Doživotni VIP',
            nameEn: 'Lifetime VIP',
            priceUsd: '$79.99',
            periodSr: 'jednokratno (~8.400 RSD)',
            periodEn: 'one-time payment',
            subSr: 'Plati jednom • Sve buduće verzije i jezici uključeni',
            subEn: 'Pay once • Own forever with zero renewals',
            badgeSr: '💎 ZAUVEK TVOJ',
            badgeEn: '💎 PAY ONCE, OWN FOREVER',
            ctaSr: 'Otključaj Zauvek',
            ctaEn: 'Unlock Lifetime VIP',
            trialDays: 0
        }
    ];

    let _selectedPlan = 'yearly';
    let _currentReason = 'general';

    const esc = (s) => String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    const getTodayKey = () => new Date().toISOString().split('T')[0];

    const isSrUI = () => {
        const st = window.appState || window.state;
        if (!st || !st.settings) return true;
        if (st.settings.hardcoreImmersion) return true;
        return st.settings.learningDirection !== 'en_to_sr';
    };

    const isNativePlatform = () => {
        try {
            if (window.app && typeof window.app.isNativeApp === 'function') return window.app.isNativeApp();
            return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
        } catch (e) {
            return false;
        }
    };

    const VipEngine = {
        PLANS,
        FREE_DAILY_LIMITS,
        VIP_ARCADE_GAMES,

        // --- Persistence (Atomic Try/Catch) ---
        getMembership: function () {
            try {
                const raw = localStorage.getItem(STORAGE_KEY_MEMBERSHIP);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && typeof parsed === 'object') return parsed;
                }
            } catch (e) {}
            return {
                tier: 'free', // 'free' | 'monthly' | 'yearly' | 'lifetime'
                status: 'none', // 'none' | 'trial' | 'active' | 'paused'
                startedAt: null,
                expiresAt: null,
                pausedUntil: null,
                provider: null
            };
        },

        saveMembership: function (data) {
            try {
                localStorage.setItem(STORAGE_KEY_MEMBERSHIP, JSON.stringify(data));
            } catch (e) {}
        },

        getQuotas: function () {
            const today = getTodayKey();
            try {
                const raw = localStorage.getItem(STORAGE_KEY_QUOTAS);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && parsed.date === today) {
                        return {
                            date: today,
                            voiceTutor: Number(parsed.voiceTutor) || 0,
                            smartStory: Number(parsed.smartStory) || 0
                        };
                    }
                }
            } catch (e) {}
            return { date: today, voiceTutor: 0, smartStory: 0 };
        },

        saveQuotas: function (quotas) {
            try {
                localStorage.setItem(STORAGE_KEY_QUOTAS, JSON.stringify(quotas));
            } catch (e) {}
        },

        // --- Entitlement Evaluation ---
        isPaidVip: function () {
            const m = this.getMembership();
            if (!m || (m.status !== 'active' && m.status !== 'trial')) return false;
            if (m.tier === 'lifetime' || !m.expiresAt) return true;
            if (Date.now() < m.expiresAt) return true;
            return false;
        },

        isStreakVipActive: function () {
            return !!(window.StreakEngine && typeof window.StreakEngine.isVipActive === 'function' && window.StreakEngine.isVipActive());
        },

        hasVipAccess: function () {
            return this.isPaidVip() || this.isStreakVipActive();
        },

        getVipSource: function () {
            if (this.isPaidVip()) return 'paid';
            if (this.isStreakVipActive()) return 'streak_pass';
            return 'free';
        },

        getRemainingQuota: function (featureKey) {
            if (this.hasVipAccess()) return Infinity;
            const limit = FREE_DAILY_LIMITS[featureKey];
            if (limit === undefined) return Infinity;
            const q = this.getQuotas();
            return Math.max(0, limit - (q[featureKey] || 0));
        },

        checkAndConsumeDailyQuota: function (featureKey, reasonKey) {
            if (this.hasVipAccess()) return true;
            const limit = FREE_DAILY_LIMITS[featureKey];
            if (limit === undefined) return true;
            const q = this.getQuotas();
            const used = q[featureKey] || 0;
            if (used >= limit) {
                this.openPaywall(reasonKey || featureKey);
                return false;
            }
            q[featureKey] = used + 1;
            this.saveQuotas(q);
            this.syncVipUI();
            return true;
        },

        // --- Feature Gate Helpers ---
        canStartHeartLesson: function () {
            if (this.hasVipAccess()) return true;
            const st = window.appState || window.state;
            if (!st) return true;
            if ((st.hearts || 0) <= 0) {
                this.openPaywall('hearts');
                return false;
            }
            return true;
        },

        canOpenClassroomPeriod: function (semIdx, weekIdx) {
            if (this.hasVipAccess()) return true;
            // Weeks 1 & 2 of Semester 1 (30 Latin letters + First Reading + 0-1,000 Numbers) are 100% Free!
            if (Number(semIdx) === 0 && Number(weekIdx) < 2) return true;
            this.openPaywall('classroom');
            return false;
        },

        isClassroomWeekFree: function (semIdx, weekIdx) {
            return Number(semIdx) === 0 && Number(weekIdx) < 2;
        },

        isArcadeGameVip: function (fnName) {
            return VIP_ARCADE_GAMES.includes(fnName);
        },

        canLaunchArcade: function (fnName, mode) {
            if (this.hasVipAccess()) return true;
            if (this.isArcadeGameVip(fnName)) {
                this.openPaywall('arcade');
                return false;
            }
            if (mode === 'ghost') {
                this.openPaywall('ghost');
                return false;
            }
            return true;
        },

        canOpenGhostArena: function () {
            if (this.hasVipAccess()) return true;
            this.openPaywall('ghost');
            return false;
        },

        // Programmatic Entitlement Grant / Pause (Ready for RevenueCat / Play Billing Bridge)
        grantSubscription: function (tier = 'yearly', status = 'active', durationDays = null, provider = 'play_billing') {
            const now = Date.now();
            const defaultDays = tier === 'monthly' ? 30 : (tier === 'yearly' ? 365 : null);
            const days = durationDays !== null ? durationDays : defaultDays;
            const data = {
                tier,
                status,
                startedAt: now,
                expiresAt: (tier === 'lifetime' || days === null) ? null : now + (days * 24 * 60 * 60 * 1000),
                pausedUntil: null,
                provider
            };
            this.saveMembership(data);
            this.syncVipUI();
            if (window.StreakEngine && typeof window.StreakEngine.updateVipHeaderUI === 'function') {
                window.StreakEngine.updateVipHeaderUI();
            }
            if (window.app && typeof window.app.updateStatsUI === 'function') {
                window.app.updateStatsUI();
            }
            return data;
        },

        pauseSubscription: function (months = 1) {
            const m = this.getMembership();
            if (!this.isPaidVip() || m.tier === 'lifetime') return false;
            const safeMonths = Math.max(1, Math.min(3, Number(months) || 1));
            m.status = 'paused';
            m.pausedUntil = Date.now() + (safeMonths * 30 * 24 * 60 * 60 * 1000);
            this.saveMembership(m);
            this.syncVipUI();
            if (window.StreakEngine && typeof window.StreakEngine.updateVipHeaderUI === 'function') {
                window.StreakEngine.updateVipHeaderUI();
            }
            if (window.ClassroomEngine && typeof window.ClassroomEngine.renderHomeTrack === 'function') {
                window.ClassroomEngine.renderHomeTrack();
            }
            const isSr = isSrUI();
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    isSr ? `⏸️ Pretplata pauzirana na ${safeMonths} mes. Tvoj niz i reči su sačuvani!` : `⏸️ Subscription paused for ${safeMonths} mo. Progress preserved!`,
                    'info'
                );
            }
            this.renderPaywall();
            return true;
        },

        resumeSubscription: function () {
            const m = this.getMembership();
            if (!m || m.status !== 'paused') return false;
            m.status = 'active';
            m.pausedUntil = null;
            if (m.tier !== 'lifetime' && (!m.expiresAt || Date.now() >= m.expiresAt)) {
                const days = m.tier === 'monthly' ? 30 : 365;
                m.expiresAt = Date.now() + (days * 24 * 60 * 60 * 1000);
            }
            this.saveMembership(m);
            this.syncVipUI();
            if (window.StreakEngine && typeof window.StreakEngine.updateVipHeaderUI === 'function') {
                window.StreakEngine.updateVipHeaderUI();
            }
            if (window.ClassroomEngine && typeof window.ClassroomEngine.renderHomeTrack === 'function') {
                window.ClassroomEngine.renderHomeTrack();
            }
            const isSr = isSrUI();
            if (window.app && window.app.showToast) {
                window.app.showToast(isSr ? '👑 VIP Pretplata je ponovo aktivna!' : '👑 VIP Subscription resumed!', 'success');
            }
            this.renderPaywall();
            return true;
        },

        // --- UI Synchronization Across Views ---
        init: function () {
            this.syncVipUI();
        },

        syncVipUI: function () {
            this.syncArcadeBadges();
            this.syncShopBanner();
            this.renderProfileVipCard();
        },

        syncArcadeBadges: function () {
            if (typeof document === 'undefined') return;
            const vip = this.hasVipAccess();
            const isSr = isSrUI();
            document.querySelectorAll('[data-vip-tile]').forEach((tile) => {
                const badge = tile.querySelector('[data-vip-badge]');
                if (!badge) return;
                if (vip) {
                    badge.textContent = isSr ? '👑 OTKLJUČANO' : '👑 UNLOCKED';
                    badge.className = 'absolute top-2 right-2 px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide bg-emerald-500/20 border border-emerald-400/50 text-emerald-600 dark:text-emerald-300';
                } else {
                    badge.textContent = '👑 VIP';
                    badge.className = 'absolute top-2 right-2 px-1.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wide bg-amber-400/20 border border-amber-400/60 text-amber-700 dark:text-amber-300';
                }
            });

            const ghostBtn = document.getElementById('ghost-arena-vip-badge');
            if (ghostBtn) {
                ghostBtn.textContent = vip ? (isSr ? '👑 VIP OTKLJUČANO' : '👑 UNLOCKED') : '👑 VIP';
            }
        },

        syncShopBanner: function () {
            if (typeof document === 'undefined') return;
            const slot = document.getElementById('shop-vip-upgrade-banner');
            if (!slot) return;
            const isSr = isSrUI();
            const source = this.getVipSource();
            const remaining = window.StreakEngine ? window.StreakEngine.formatVipCountdown(window.StreakEngine.getVipRemainingMs()) : '30:00';

            if (source === 'paid') {
                slot.innerHTML = `
                    <div class="bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border-2 border-amber-400/60 rounded-2xl p-3 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="text-xl shrink-0">👑</span>
                            <div class="min-w-0">
                                <div class="text-xs font-black text-amber-300 truncate">${isSr ? 'SerboLingo VIP Aktivan' : 'SerboLingo VIP Active'}</div>
                                <div class="text-[10px] font-bold text-slate-300 truncate">${isSr ? '∞ Srca & sve funkcije otključane' : '∞ Hearts & all features unlocked'}</div>
                            </div>
                        </div>
                        <button type="button" onclick="ShopEngine.closeShop(); VipEngine.openPaywall('shop');" class="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px] uppercase shrink-0 cursor-pointer">${isSr ? 'Plan' : 'Manage'}</button>
                    </div>`;
            } else if (source === 'streak_pass') {
                slot.innerHTML = `
                    <div class="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-2 border-amber-400/60 rounded-2xl p-3 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <span class="text-xl shrink-0">⏳</span>
                            <div class="min-w-0">
                                <div class="text-xs font-black text-amber-300 truncate">${isSr ? `30-Min VIP Aktivan (${remaining})` : `30-Min VIP Active (${remaining})`}</div>
                                <div class="text-[10px] font-bold text-slate-300 truncate">${isSr ? 'Želiš stalni VIP bez tajmera?' : 'Keep VIP perks permanently?'}</div>
                            </div>
                        </div>
                        <button type="button" onclick="ShopEngine.closeShop(); VipEngine.openPaywall('shop');" class="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px] uppercase shrink-0 cursor-pointer">${isSr ? 'Zadrži' : 'Upgrade'}</button>
                    </div>`;
            } else {
                slot.innerHTML = `
                    <button type="button" onclick="ShopEngine.closeShop(); VipEngine.openPaywall('shop');"
                        class="w-full bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:brightness-105 text-slate-950 rounded-2xl p-3 flex items-center justify-between gap-2 shadow-md active:scale-[0.99] transition-all cursor-pointer text-left">
                        <div class="flex items-center gap-2.5 min-w-0">
                            <span class="text-2xl shrink-0">👑</span>
                            <div class="min-w-0">
                                <div class="text-xs font-black uppercase tracking-wide truncate">${isSr ? 'Postani SerboLingo VIP' : 'Upgrade to SerboLingo VIP'}</div>
                                <div class="text-[10px] font-bold text-slate-900/80 truncate">${isSr ? '∞ Srca, Voice AI Profesor & svih 80 časova' : '∞ Hearts, Voice AI Tutor & all 80 classes'}</div>
                            </div>
                        </div>
                        <span class="px-2.5 py-1 rounded-xl bg-slate-950 text-amber-300 text-[10px] font-black uppercase shrink-0">${isSr ? 'Planovi →' : 'Plans →'}</span>
                    </button>`;
            }
        },

        renderProfileVipCard: function () {
            if (typeof document === 'undefined') return;
            const slot = document.getElementById('profile-vip-card');
            if (!slot) return;
            const isSr = isSrUI();
            const source = this.getVipSource();
            const vtLeft = this.getRemainingQuota('voiceTutor');
            const storyLeft = this.getRemainingQuota('smartStory');
            const countdown = window.StreakEngine ? window.StreakEngine.formatVipCountdown(window.StreakEngine.getVipRemainingMs()) : '30:00';

            if (source === 'paid') {
                const m = this.getMembership();
                const planLabel = m.tier === 'lifetime' ? (isSr ? 'Doživotni VIP' : 'Lifetime VIP') : (m.tier === 'monthly' ? (isSr ? 'Mesečni VIP' : 'Monthly VIP') : (isSr ? 'Godišnji VIP' : 'Yearly VIP'));
                slot.innerHTML = `
                    <div class="bg-gradient-to-r from-amber-500/15 via-yellow-500/15 to-amber-500/15 border-2 border-amber-400 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <div class="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-2xl shrink-0 shadow-sm">👑</div>
                            <div class="min-w-0">
                                <div class="text-sm font-black text-slate-800 dark:text-amber-300 truncate">${planLabel} Aktivan</div>
                                <p class="text-[11px] font-bold text-slate-500 dark:text-slate-300 truncate">${isSr ? 'Sve funkcije i ∞ srca su otključani' : 'All VIP features & ∞ hearts unlocked'}</p>
                            </div>
                        </div>
                        <button type="button" onclick="VipEngine.openPaywall('profile')" class="px-3 py-2 rounded-xl bg-slate-900 dark:bg-amber-400 text-amber-300 dark:text-slate-950 font-black text-xs shrink-0 cursor-pointer active:scale-95 transition-transform">${isSr ? 'Upravljaj' : 'Manage'}</button>
                    </div>`;
            } else if (source === 'streak_pass') {
                slot.innerHTML = `
                    <div class="bg-gradient-to-r from-amber-500/15 to-orange-500/15 border-2 border-amber-400/80 rounded-2xl p-4 shadow-sm flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <div class="w-11 h-11 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center text-2xl shrink-0 shadow-sm">⏳</div>
                            <div class="min-w-0">
                                <div class="text-sm font-black text-slate-800 dark:text-amber-300 truncate">${isSr ? `30-Min VIP Proba • ${countdown}` : `30-Min VIP Trial • ${countdown}`}</div>
                                <p class="text-[11px] font-bold text-slate-500 dark:text-slate-300 truncate">${isSr ? 'Sve je otključano iz 3-dnevnog niza!' : 'Unlocked from your streak milestone!'}</p>
                            </div>
                        </div>
                        <button type="button" onclick="VipEngine.openPaywall('profile')" class="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shrink-0 cursor-pointer active:scale-95 transition-transform">${isSr ? 'Planovi' : 'Plans'}</button>
                    </div>`;
            } else {
                slot.innerHTML = `
                    <div class="bg-gradient-to-br from-slate-900 to-indigo-950 border-2 border-amber-400/60 rounded-2xl p-4 shadow-md text-white space-y-3">
                        <div class="flex items-center justify-between gap-3">
                            <div class="flex items-center gap-3 min-w-0">
                                <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 flex items-center justify-center text-2xl shrink-0 shadow-sm">👑</div>
                                <div class="min-w-0">
                                    <h4 class="text-sm font-black text-amber-300 truncate">SerboLingo VIP</h4>
                                    <p class="text-[11px] font-bold text-slate-300 leading-snug">${isSr ? 'Besplatan plan • Otključaj sve bez granica' : 'Free tier • Unlock everything without limits'}</p>
                                </div>
                            </div>
                            <button type="button" onclick="VipEngine.openPaywall('profile')" class="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 font-black text-xs uppercase shrink-0 cursor-pointer shadow-sm active:scale-95 transition-transform">
                                ${isSr ? 'Postani VIP' : 'Go VIP'}
                            </button>
                        </div>
                        <div class="flex flex-wrap items-center gap-2 text-[10px] font-bold text-slate-300 pt-1 border-t border-white/10">
                            <span class="px-2 py-0.5 rounded-full bg-white/10">🎙️ ${isSr ? `Glasovni AI: ${vtLeft}/${FREE_DAILY_LIMITS.voiceTutor} danas` : `Voice Tutor: ${vtLeft}/${FREE_DAILY_LIMITS.voiceTutor} today`}</span>
                            <span class="px-2 py-0.5 rounded-full bg-white/10">📖 ${isSr ? `Priče: ${storyLeft}/${FREE_DAILY_LIMITS.smartStory} danas` : `Stories: ${storyLeft}/${FREE_DAILY_LIMITS.smartStory} today`}</span>
                            <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200">🔥 ${isSr ? '3 dana niza = 30m VIP' : '3d streak = 30m VIP'}</span>
                        </div>
                    </div>`;
            }
        },

        // --- Paywall Modal & Interactions ---
        openPaywall: function (reason = 'general') {
            _currentReason = reason || 'general';
            const modal = document.getElementById('vip-paywall-modal');
            if (!modal) return;
            this.renderPaywall();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.classList.add('overflow-hidden');
            if (window.TouchHaptics) TouchHaptics.vibrate('tap');
        },

        closePaywall: function () {
            const modal = document.getElementById('vip-paywall-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
            document.body.classList.remove('overflow-hidden');
        },

        selectPlan: function (planId) {
            if (!PLANS.some(p => p.id === planId)) return;
            _selectedPlan = planId;
            if (window.TouchHaptics) TouchHaptics.vibrate('tap');
            this.renderPaywall();
        },

        handleCheckout: function (planId) {
            const plan = PLANS.find(p => p.id === (planId || _selectedPlan)) || PLANS[0];
            const isSr = isSrUI();

            // Future native Google Play Billing / RevenueCat / Stripe Web hook (Priority 20.2 & 20.3)
            if (window.SerboLingoBilling && typeof window.SerboLingoBilling.purchase === 'function') {
                return window.SerboLingoBilling.purchase(plan.id, { isNative: isNativePlatform() });
            }

            // Honest pre-launch notice: do not fake a real money transaction before Play Console/RevenueCat is connected
            const noticeEl = document.getElementById('vip-checkout-notice');
            if (noticeEl) {
                const platformName = isNativePlatform() ? 'Google Play Billing' : (isSr ? 'Google Play / Web naplata' : 'Google Play / Web Checkout');
                noticeEl.classList.remove('hidden');
                noticeEl.innerHTML = `
                    <div class="p-3 rounded-2xl bg-blue-950/90 border border-blue-400/50 text-left space-y-2">
                        <div class="flex items-start gap-2">
                            <span class="text-lg shrink-0">🛍️</span>
                            <div class="min-w-0">
                                <p class="text-xs font-black text-blue-200">${isSr ? `${esc(plan.nameSr)} (${plan.priceUsd}) — Uskoro na Google Play` : `${esc(plan.nameEn)} (${plan.priceUsd}) — Launching with Play Store`}</p>
                                <p class="text-[11px] font-medium text-slate-300 mt-0.5 leading-snug">
                                    ${isSr
                                        ? `${platformName} naplata se aktivira čim objavimo aplikaciju na Google Play. Za sada možeš besplatno testirati sve VIP funkcije tako što ćeš dostići 3 dana niza (30 min VIP)!`
                                        : `${platformName} activates as soon as the app goes live on Google Play. Until then, reach a 3-day streak anytime to unlock a free 30-min All-Access VIP pass!`}
                                </p>
                            </div>
                        </div>
                        <div class="flex flex-wrap gap-1.5 pt-1">
                            <button type="button" onclick="VipEngine.closePaywall(); if(window.StreakEngine) StreakEngine.openStreakModal();" class="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px] uppercase cursor-pointer">
                                🔥 ${isSr ? 'Vidi 3-Dnevni Niz' : 'View 3-Day Streak'}
                            </button>
                            ${_currentReason === 'hearts' ? `
                                <button type="button" onclick="VipEngine.closePaywall(); if(window.ShopEngine) ShopEngine.openShop();" class="px-2.5 py-1.5 rounded-xl bg-emerald-500 text-white font-black text-[10px] uppercase cursor-pointer">
                                    ❤️ ${isSr ? 'Dopuni Srca u Prodavnici' : 'Refill Hearts in Shop'}
                                </button>` : ''}
                        </div>
                    </div>`;
                noticeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            if (window.TouchHaptics) TouchHaptics.vibrate('tap');
        },

        restorePurchases: function () {
            const isSr = isSrUI();
            if (window.SerboLingoBilling && typeof window.SerboLingoBilling.restore === 'function') {
                return window.SerboLingoBilling.restore();
            }
            if (this.isPaidVip()) {
                this.syncVipUI();
                this.renderPaywall();
                if (window.app && window.app.showToast) {
                    window.app.showToast(isSr ? '👑 Tvoj VIP pristup je već aktivan!' : '👑 Your VIP membership is active!', 'success');
                }
                return true;
            }
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    isSr ? '🔄 Vraćanje kupovina biće povezano sa Google Play nalogom po objavi.' : '🔄 Restore Purchases connects to your Google Play account at launch.',
                    'info'
                );
            }
            return false;
        },

        renderPaywall: function () {
            const content = document.getElementById('vip-paywall-content');
            if (!content) return;

            const isSr = isSrUI();
            const source = this.getVipSource();
            const membership = this.getMembership();
            const streakRem = window.StreakEngine ? window.StreakEngine.formatVipCountdown(window.StreakEngine.getVipRemainingMs()) : '30:00';
            const currentPlan = PLANS.find(p => p.id === _selectedPlan) || PLANS[0];

            const reasonCopy = {
                hearts: {
                    icon: '💔',
                    srTitle: 'Nestalo ti je srca (0 ❤️)!',
                    srSub: 'Sa VIP članstvom dobijaš neograničena srca (∞) bez čekanja — ili vežbaj svoje greške besplatno!',
                    enTitle: 'Out of Hearts (0 ❤️)!',
                    enSub: 'VIP gives you Unlimited Hearts (∞) with zero penalties — or practice your Mistake Vault free anytime!'
                },
                voice_tutor: {
                    icon: '🎙️',
                    srTitle: 'Iskoristio/la si 2 besplatna glasa danas!',
                    srSub: 'Otključaj neograničen razgovor uživo sa Profesorom + Tablom u svakoj temi.',
                    enTitle: 'You used your 2 free Voice Tutor chats today!',
                    enSub: 'Go VIP for unlimited spoken Voice AI Teacher & Live Chalkboard sessions every day.'
                },
                classroom: {
                    icon: '🏫',
                    srTitle: 'Nedelje 3–16 Učionice (A1 → C2)',
                    srSub: 'Nedelje 1–2 (kompletna latinica & brojevi 0–1.000) su besplatne! Otključaj svih 80 časova sa VIP ili 3-dnevnim nizom.',
                    enTitle: 'Classroom Weeks 3–16 (A1 → C2)',
                    enSub: 'Weeks 1–2 (full alphabet & 0–1,000 numbers) are free forever! Unlock all 80 periods with VIP or a 3-day streak.'
                },
                arcade: {
                    icon: '🕹️',
                    srTitle: 'VIP Arkadne Igre',
                    srSub: 'Preko 25 igara je zauvek besplatno — VIP otključava svih 40 igara uključujući Rečko, Rep Bitku i Detektiva!',
                    enTitle: 'VIP Arcade Pro Games',
                    enSub: '25+ games stay free forever — VIP unlocks all 40 challenges including Rečko, Rap Battle & Case Detective!'
                },
                ghost: {
                    icon: '👻',
                    srTitle: 'Arena Duhova Prijatelja',
                    srSub: 'Izazovi kodove prijatelja u duelima u realnom tempu sa VIP pristupom ili 30-min nagradom za niz.',
                    enTitle: 'Ghost Arena Duels',
                    enSub: 'Challenge friends using Friend Codes in head-to-head races with VIP or your 30-min Streak Pass.'
                },
                smart_story: {
                    icon: '📖',
                    srTitle: 'Dnevna besplatna Pametna Priča iskorišćena!',
                    srSub: 'Svaki dan imaš 1 priču besplatno — VIP otključava neograničene priče iz tvojih slabih reči.',
                    enTitle: 'Daily free Smart Story used!',
                    enSub: 'You get 1 free story every day — VIP unlocks unlimited personalized cultural stories.'
                },
                expired: {
                    icon: '⏳',
                    srTitle: 'Tvoj 30-Min VIP je istekao!',
                    srSub: 'Svideo ti se osećaj bez granica? Zadrži ∞ srca, AI Profesora i celu Učionicu zauvek!',
                    enTitle: 'Your 30-Min VIP Run Ended!',
                    enSub: 'Loved unlimited access? Keep ∞ hearts, Voice Tutor & full Classroom unlocked permanently!'
                },
                general: {
                    icon: '👑',
                    srTitle: 'SerboLingo VIP — Sve Bez Granica',
                    srSub: 'Uči srpski i engleski brže uz neograničen govor, celu školu i zero-limits vežbanje.',
                    enTitle: 'SerboLingo VIP — Learn Without Limits',
                    enSub: 'Master Serbian & English faster with unlimited Voice AI, full A1–C2 school & pro games.'
                }
            };

            const copy = reasonCopy[_currentReason] || reasonCopy.general;
            const heroTitle = isSr ? copy.srTitle : copy.enTitle;
            const heroSub = isSr ? copy.srSub : copy.enSub;

            // Active VIP Status Strip (Paid, Paused or 30-Min Streak Pass)
            let activeBannerHtml = '';
            if (source === 'paid') {
                activeBannerHtml = `
                    <div class="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/50 text-left space-y-2">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-black text-emerald-300">✅ ${isSr ? 'VIP Članstvo Aktivno' : 'VIP Membership Active'} (${esc(membership.tier.toUpperCase())})</span>
                        </div>
                        ${membership.tier !== 'lifetime' ? `
                        <div class="flex items-center justify-between gap-2 pt-1 border-t border-emerald-400/20">
                            <span class="text-[10px] font-bold text-slate-300">${isSr ? 'Putuješ ili praviš pauzu?' : 'Need a break without losing progress?'}</span>
                            <button type="button" onclick="VipEngine.pauseSubscription(1)" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 font-black text-[10px] cursor-pointer">${isSr ? '⏸️ Pauziraj 1 Mes' : '⏸️ Pause 1 Mo'}</button>
                        </div>` : ''}
                    </div>`;
            } else if (membership && membership.status === 'paused') {
                activeBannerHtml = `
                    <div class="p-3 rounded-2xl bg-slate-800 border border-amber-400/50 flex items-center justify-between gap-2 text-left">
                        <div class="min-w-0">
                            <p class="text-xs font-black text-amber-300 truncate">⏸️ ${isSr ? 'Pretplata Pauzirana' : 'Subscription Paused'}</p>
                            <p class="text-[10px] font-bold text-slate-300 truncate">${isSr ? 'Tvoj niz i napredak su sačuvani.' : 'Your streak & progress are safe.'}</p>
                        </div>
                        <button type="button" onclick="VipEngine.resumeSubscription()" class="px-2.5 py-1.5 rounded-xl bg-amber-400 text-slate-950 font-black text-[10px] uppercase shrink-0 cursor-pointer">${isSr ? '▶️ Nastavi' : '▶️ Resume'}</button>
                    </div>`;
            } else if (source === 'streak_pass') {
                activeBannerHtml = `
                    <div class="p-3 rounded-2xl bg-amber-500/20 border border-amber-400/60 flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0 text-left">
                            <span class="text-xl shrink-0">⏳</span>
                            <div class="min-w-0">
                                <p class="text-xs font-black text-amber-300 truncate">${isSr ? `30-Min VIP Upravo Aktivan! (${streakRem})` : `30-Min VIP Active Right Now! (${streakRem})`}</p>
                                <p class="text-[10px] font-bold text-amber-100/90 truncate">${isSr ? 'Sve funkcije ispod su ti trenutno otključane.' : 'Everything below is currently unlocked for you.'}</p>
                            </div>
                        </div>
                    </div>`;
            } else {
                activeBannerHtml = `
                    <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-400/35 flex items-center gap-2 text-left">
                        <span class="text-base shrink-0">🔥</span>
                        <p class="text-[11px] font-bold text-amber-200 leading-snug">
                            ${isSr ? 'Besplatna opcija: Napravi niz od 3 dana (ili 7, 14, 30) i dobijaš 30 min VIP pristupa za 0 din!' : 'Free shortcut: Hit a 3-day streak (or day 7, 14, 30) for a free 30-min VIP pass!'}
                        </p>
                    </div>`;
            }

            const perksHtml = `
                <div class="grid grid-cols-1 gap-1.5 bg-slate-800/75 border border-slate-700/80 rounded-2xl p-3 text-left text-xs font-bold text-slate-200">
                    <div class="flex items-center gap-2"><span>❤️</span><span>${isSr ? 'Neograničena srca (∞) — uči bez zastoja' : 'Unlimited hearts (∞) — zero mistake timeouts'}</span></div>
                    <div class="flex items-center gap-2"><span>🎙️</span><span>${isSr ? 'Neograničen Voice AI Profesor + Tabla uživo' : 'Unlimited Spoken Voice AI Tutor & Live Chalkboard'}</span></div>
                    <div class="flex items-center gap-2"><span>🏫</span><span>${isSr ? 'Svih 80 časova Učionice (A1 → C2) & Preskoci' : 'All 80 Classroom Periods (A1 → C2) & Week Test-Outs'}</span></div>
                    <div class="flex items-center gap-2"><span>🕹️</span><span>${isSr ? 'Svih 40 Arkada, Arena Duhova & AI Priče' : 'All 40 Arcade Pro Games, Ghost Arena & AI Stories'}</span></div>
                </div>`;

            const plansHtml = PLANS.map(p => {
                const selected = _selectedPlan === p.id;
                return `
                    <button type="button" onclick="VipEngine.selectPlan('${p.id}')"
                        class="w-full p-3 rounded-2xl border-2 text-left transition-all relative cursor-pointer ${selected ? 'bg-amber-400/15 border-amber-400 shadow-lg shadow-amber-500/10' : 'bg-slate-800/70 border-slate-700 hover:border-slate-500'}">
                        <div class="flex items-center justify-between gap-2">
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="text-sm font-black ${selected ? 'text-amber-300' : 'text-white'}">${esc(isSr ? p.nameSr : p.nameEn)}</span>
                                    <span class="text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${selected ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-300'}">${esc(isSr ? p.badgeSr : p.badgeEn)}</span>
                                </div>
                                <p class="text-[10px] font-bold text-slate-300 mt-0.5">${esc(isSr ? p.subSr : p.subEn)}</p>
                            </div>
                            <div class="text-right shrink-0">
                                <div class="text-base font-black ${selected ? 'text-amber-300' : 'text-white'}">${p.priceUsd}</div>
                                <div class="text-[9px] font-bold text-slate-400">${esc(isSr ? p.periodSr : p.periodEn)}</div>
                            </div>
                        </div>
                    </button>`;
            }).join('');

            const extraActions = [];
            if (_currentReason === 'hearts' && window.ShopEngine) {
                extraActions.push(`<button type="button" onclick="VipEngine.closePaywall(); ShopEngine.openShop();" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-black text-[11px] cursor-pointer">🛒 ${isSr ? 'Dopuni Srca (100 XP)' : 'Refill Hearts (100 XP)'}</button>`);
                extraActions.push(`<button type="button" onclick="VipEngine.closePaywall(); if(window.app&&app.navigate) app.navigate('mistakes');" class="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-blue-300 font-black text-[11px] cursor-pointer">🧠 ${isSr ? 'Vežbaj Greške (Besplatno)' : 'Practice Mistakes (Free)'}</button>`);
            }

            content.innerHTML = `
                <div class="text-center space-y-3.5">
                    <div>
                        <div class="text-4xl mb-1">${copy.icon}</div>
                        <h3 class="text-lg sm:text-xl font-black text-white leading-snug">${esc(heroTitle)}</h3>
                        <p class="text-xs font-medium text-slate-300 mt-1 leading-relaxed">${esc(heroSub)}</p>
                    </div>

                    ${activeBannerHtml}
                    ${perksHtml}

                    <div class="space-y-2">${plansHtml}</div>

                    <div id="vip-checkout-notice" class="hidden"></div>

                    <div class="space-y-2 pt-1">
                        <button type="button" id="vip-checkout-cta" onclick="VipEngine.handleCheckout('${currentPlan.id}')"
                            class="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:brightness-105 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-transform cursor-pointer">
                            👑 ${esc(isSr ? currentPlan.ctaSr : currentPlan.ctaEn)} • ${currentPlan.priceUsd}
                        </button>
                        ${extraActions.length ? `<div class="flex flex-wrap justify-center gap-2">${extraActions.join('')}</div>` : ''}
                        <div class="flex items-center justify-between gap-2 pt-1 text-[10px] font-bold text-slate-400">
                            <button type="button" onclick="VipEngine.restorePurchases()" class="hover:text-white underline cursor-pointer">${isSr ? '🔄 Vrati Kupovinu' : '🔄 Restore Purchases'}</button>
                            <button type="button" onclick="VipEngine.closePaywall()" class="hover:text-white cursor-pointer">${isSr ? 'Možda Kasnije' : 'Maybe Later'}</button>
                        </div>
                    </div>
                </div>`;
        }
    };

    window.VipEngine = VipEngine;
})();
