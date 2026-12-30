// [SHIELD_DAEMON: VALIDATED]
// Priority 58: Player-Powered Viral Growth, Friend Invite Milestones, Daily Social Shares & Video Creator Bounties (v37)

(function () {
    'use strict';

    const FRIEND_WELCOME_GEMS = 25;
    const DAILY_SHARE_GEMS = 10;
    const CREATOR_FIRST_DRAFT_GEMS = 15;

    const FRIEND_MILESTONES = [
        { count: 1, gems: 25, rewardSr: '+25 💎', rewardEn: '+25 💎', labelSr: '1 Prijatelj', labelEn: '1 Friend' },
        { count: 3, gems: 60, rewardSr: '+60 💎', rewardEn: '+60 💎', labelSr: '3 Prijatelja', labelEn: '3 Friends' },
        { count: 5, gems: 100, rewardSr: '+100 💎 + 30m VIP', rewardEn: '+100 💎 + 30m VIP', labelSr: '5 Prijatelja', labelEn: '5 Friends' },
        { count: 10, gems: 250, rewardSr: '+250 💎 + 3 Dana VIP', rewardEn: '+250 💎 + 3-Day VIP', labelSr: '10 Prijatelja', labelEn: '10 Friends' }
    ];

    const getState = () => (typeof window !== 'undefined' ? (window.appState || window.state || null) : null);
    const getTodayKey = () => new Date().toISOString().split('T')[0];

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

    const generateCode = (seedName = '') => {
        const clean = String(seedName || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3) || 'SRB';
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let rand = '';
        for (let i = 0; i < 4; i++) {
            rand += chars[Math.floor(Math.random() * chars.length)];
        }
        return `SL-${clean}${rand}`;
    };

    const grantGemsSafe = (amount, reason) => {
        const st = getState();
        if (!st || amount <= 0) return;
        if (typeof window !== 'undefined' && window.LeagueEngine && typeof window.LeagueEngine.addGems === 'function') {
            window.LeagueEngine.addGems(amount, reason);
        } else {
            st.gems = (Number(st.gems) || 0) + amount;
            saveAppState();
            if (window.app && window.app.updateStatsUI) window.app.updateStatsUI();
        }
    };

    const PromoEngine = {
        FRIEND_MILESTONES,
        FRIEND_WELCOME_GEMS,
        DAILY_SHARE_GEMS,

        ensurePromoState: function (targetState = null) {
            const st = targetState || getState();
            if (!st) return null;
            if (!st.promo || typeof st.promo !== 'object') {
                st.promo = {};
            }
            if (!st.promo.myCode) {
                st.promo.myCode = generateCode(st.user ? st.user.name : 'SL');
            }
            if (typeof st.promo.invitedCount !== 'number') st.promo.invitedCount = 0;
            if (!Array.isArray(st.promo.claimedMilestones)) st.promo.claimedMilestones = [];
            if (st.promo.redeemedRefCode === undefined) st.promo.redeemedRefCode = null;
            if (st.promo.lastDailyShareDate === undefined) st.promo.lastDailyShareDate = null;
            if (!Array.isArray(st.promo.creatorSubmissions)) st.promo.creatorSubmissions = [];
            if (typeof st.promo.creatorStarterClaimed !== 'boolean') st.promo.creatorStarterClaimed = false;
            return st.promo;
        },

        init: function () {
            this.ensurePromoState();
            try {
                if (typeof window !== 'undefined' && window.location && window.location.search) {
                    const params = new URLSearchParams(window.location.search);
                    const ref = params.get('ref');
                    if (ref) {
                        this.captureIncomingReferral(ref);
                    }
                }
            } catch (e) { /* non-fatal */ }
        },

        getShareUrl: function () {
            const p = this.ensurePromoState();
            const code = p ? p.myCode : 'SL-SERBO';
            let base = 'https://serbolingo.app/';
            try {
                if (typeof window !== 'undefined' && window.location && window.location.origin && /^https?:/i.test(window.location.origin)) {
                    base = window.location.origin + window.location.pathname;
                }
            } catch (e) {}
            const sep = base.includes('?') ? '&' : '?';
            return `${base}${sep}ref=${encodeURIComponent(code)}`;
        },

        getInviteText: function () {
            const p = this.ensurePromoState();
            const code = p ? p.myCode : 'SL-SERBO';
            const link = this.getShareUrl();
            return isSrUI()
                ? `Učim srpski na SerboLingo uz igru, glasovnog AI profesora i RPG Health bar! Probaj besplatno i unesi moj kod ${code} za +${FRIEND_WELCOME_GEMS} 💎 bonusa: ${link} #SerboLingo`
                : `Learning Serbian on SerboLingo with a live Voice AI teacher & RPG health bar! Try it free and use my invite code ${code} for +${FRIEND_WELCOME_GEMS} 💎: ${link} #SerboLingo`;
        },

        captureIncomingReferral: function (rawCode) {
            const p = this.ensurePromoState();
            if (!p) return false;
            const code = String(rawCode || '').trim().toUpperCase();
            if (!/^SL-[A-Z0-9]{4,10}$/.test(code)) return false;
            if (code === p.myCode || p.redeemedRefCode) return false;

            const sr = isSrUI();
            p.redeemedRefCode = code;
            grantGemsSafe(FRIEND_WELCOME_GEMS, sr ? `Pozivnica (${code})` : `Referral (${code})`);
            saveAppState();
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? `🎁 Kod ${code} prihvaćen! Dobio si +${FRIEND_WELCOME_GEMS} 💎!` : `🎁 Invite code ${code} redeemed! +${FRIEND_WELCOME_GEMS} 💎!`,
                    'success'
                );
            }
            return true;
        },

        redeemFriendCodeFromInput: function () {
            const input = document.getElementById('promo-redeem-input');
            if (!input) return false;
            const sr = isSrUI();
            const p = this.ensurePromoState();
            const raw = String(input.value || '').trim().toUpperCase();

            if (!raw) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? 'Unesi kod prijatelja (npr. SL-ANA1234).' : 'Enter a friend code (e.g. SL-ANA1234).', 'warning');
                }
                return false;
            }
            if (p && p.redeemedRefCode) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? `Već si iskoristio kod (${p.redeemedRefCode}).` : `Already redeemed code (${p.redeemedRefCode}).`, 'info');
                }
                return false;
            }
            if (p && raw === p.myCode) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? 'Ne možeš uneti sopstveni kod!' : 'You cannot redeem your own code!', 'error');
                }
                return false;
            }
            if (!/^SL-[A-Z0-9]{4,10}$/.test(raw)) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? 'Format koda nije ispravan (treba SL-...).' : 'Invalid invite code format (must start with SL-).', 'error');
                }
                return false;
            }

            const ok = this.captureIncomingReferral(raw);
            if (ok) {
                input.value = '';
                this.renderModal();
            }
            return ok;
        },

        copyInviteLink: async function () {
            const p = this.ensurePromoState();
            const link = this.getShareUrl();
            const sr = isSrUI();
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(link);
                }
            } catch (e) {}
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? `📋 Link i kod (${p.myCode}) su kopirani!` : `📋 Invite link & code (${p.myCode}) copied!`,
                    'success'
                );
            }
            this._awardDailyShareBonus();
            return true;
        },

        sharePromo: async function (channel = 'native') {
            const text = this.getInviteText();
            const url = this.getShareUrl();
            const sr = isSrUI();

            try {
                if (channel === 'whatsapp') {
                    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
                } else if (channel === 'telegram') {
                    window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank', 'noopener');
                } else if (channel === 'viber') {
                    window.open(`viber://forward?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
                } else if (channel === 'x') {
                    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
                } else if (typeof navigator !== 'undefined' && navigator.share) {
                    await navigator.share({ title: 'SerboLingo', text, url });
                } else if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(text);
                }
            } catch (e) { /* user canceled share sheet or desktop popup blocked */ }

            const awarded = this._awardDailyShareBonus();
            if (!awarded && window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? '📤 Tekst spreman za deljenje! (Dnevni 💎 bonus je već preuzet danas)' : '📤 Ready to share! (Daily 💎 bonus already claimed today)',
                    'info'
                );
            }
            this.renderModal();
            return true;
        },

        _awardDailyShareBonus: function () {
            const p = this.ensurePromoState();
            if (!p) return false;
            const today = getTodayKey();
            if (p.lastDailyShareDate === today) return false;

            const sr = isSrUI();
            p.lastDailyShareDate = today;
            grantGemsSafe(DAILY_SHARE_GEMS, sr ? 'Dnevno deljenje aplikacije' : 'Daily App Share');
            saveAppState();
            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? `🎉 Hvala na deljenju! +${DAILY_SHARE_GEMS} 💎 dodato danas!` : `🎉 Thanks for sharing! +${DAILY_SHARE_GEMS} 💎 earned today!`,
                    'success'
                );
            }
            return true;
        },

        submitCreatorVideo: function () {
            const urlEl = document.getElementById('promo-video-url');
            const platEl = document.getElementById('promo-video-platform');
            const handleEl = document.getElementById('promo-video-handle');
            const sr = isSrUI();

            const url = String(urlEl ? urlEl.value : '').trim();
            const platform = String(platEl ? platEl.value : 'TikTok');
            const handle = String(handleEl ? handleEl.value : '').trim();

            if (!/^https?:\/\/.+\..+/i.test(url)) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? 'Unesi ispravan https:// link do videa.' : 'Please enter a valid https:// video URL.', 'error');
                }
                return false;
            }

            const p = this.ensurePromoState();
            const already = p.creatorSubmissions.some(s => s.url.toLowerCase() === url.toLowerCase());
            if (already) {
                if (window.app && window.app.showToast) {
                    window.app.showToast(sr ? 'Ovaj video link je već prijavljen!' : 'This video link was already submitted!', 'warning');
                }
                return false;
            }

            const entry = {
                id: 'vid_' + Date.now(),
                platform,
                url,
                handle: handle || '@creator',
                code: p.myCode,
                status: 'pending_review',
                date: getTodayKey()
            };
            p.creatorSubmissions.unshift(entry);
            if (p.creatorSubmissions.length > 10) p.creatorSubmissions.pop();

            if (!p.creatorStarterClaimed) {
                p.creatorStarterClaimed = true;
                grantGemsSafe(CREATOR_FIRST_DRAFT_GEMS, sr ? 'Prva Video Prijava' : 'First Creator Submission');
            }

            saveAppState();
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(`SerboLingo Creator Bounty | ${platform} | ${url} | Code: ${p.myCode} | ${entry.handle}`);
                }
            } catch (e) {}

            if (urlEl) urlEl.value = '';
            if (handleEl) handleEl.value = '';

            if (window.app && window.app.showToast) {
                window.app.showToast(
                    sr ? '🎬 Prijava sačuvana za proveru (150–500 💎 posle pregleda)!' : '🎬 Submission saved for review (150–500 💎 after verification)!',
                    'success'
                );
            }
            this.renderModal();
            return true;
        },

        openModal: function () {
            const modal = document.getElementById('promo-hub-modal');
            if (!modal) return;
            this.renderModal();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            if (typeof window !== 'undefined' && window.TouchHaptics) {
                window.TouchHaptics.vibrate('tap');
            }
        },

        closeModal: function () {
            const modal = document.getElementById('promo-hub-modal');
            if (modal) {
                modal.classList.add('hidden');
                modal.classList.remove('flex');
            }
        },

        renderModal: function () {
            const content = document.getElementById('promo-hub-content');
            if (!content) return;

            const st = getState();
            const p = this.ensurePromoState();
            const sr = isSrUI();
            const today = getTodayKey();
            const sharedToday = p && p.lastDailyShareDate === today;
            const gems = (typeof window !== 'undefined' && window.LeagueEngine && typeof window.LeagueEngine.getUserGems === 'function')
                ? window.LeagueEngine.getUserGems()
                : Number(st ? st.gems : 0);

            const invitedCount = p ? p.invitedCount : 0;
            const pct = Math.min(100, Math.round((invitedCount / 10) * 100));

            const milestonesHtml = FRIEND_MILESTONES.map(m => {
                const reached = invitedCount >= m.count;
                return `
                    <div class="p-2.5 rounded-xl border ${reached ? 'bg-emerald-500/15 border-emerald-400/60' : 'bg-slate-800/70 border-slate-700'} text-center">
                        <div class="text-[10px] font-black uppercase ${reached ? 'text-emerald-300' : 'text-slate-400'}">${escapeHtml(sr ? m.labelSr : m.labelEn)}</div>
                        <div class="text-xs font-black text-cyan-300 mt-0.5">${escapeHtml(sr ? m.rewardSr : m.rewardEn)}</div>
                    </div>
                `;
            }).join('');

            const subsHtml = (p && p.creatorSubmissions && p.creatorSubmissions.length)
                ? p.creatorSubmissions.slice(0, 3).map(s => `
                    <div class="px-2.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-2 text-[10px]">
                        <span class="font-bold text-slate-300 truncate">${escapeHtml(s.platform)} • ${escapeHtml(s.url)}</span>
                        <span class="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-black shrink-0">${sr ? 'Na proveri' : 'Pending'}</span>
                    </div>
                `).join('')
                : '';

            content.innerHTML = `
                <div class="space-y-4">
                    <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-2.5">
                            <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white flex items-center justify-center text-2xl shadow-lg">📢</div>
                            <div>
                                <h3 class="font-black text-base text-white leading-tight">${sr ? 'Promo & Besplatni Dijamanti' : 'Promote & Earn Diamonds'}</h3>
                                <p class="text-[11px] font-bold text-slate-400">${sr ? 'Pozovi prijatelje, podeli ili snimi video za 💎 i VIP!' : 'Invite friends, share or post a video for 💎 & VIP!'}</p>
                            </div>
                        </div>
                        <div class="px-2.5 py-1 rounded-xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 font-black text-xs shrink-0">💎 ${gems}</div>
                    </div>

                    <!-- 1. Personal Invite Code & Link -->
                    <div class="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-2.5">
                        <div class="flex items-center justify-between">
                            <span class="text-[11px] font-black uppercase tracking-wider text-slate-400">${sr ? 'Tvoj Invite Kod' : 'Your Invite Code'}</span>
                            <span class="px-2 py-0.5 rounded-lg bg-cyan-500/20 text-cyan-300 font-black text-xs tracking-wider">${escapeHtml(p ? p.myCode : 'SL-SERBO')}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2">
                            <button type="button" onclick="PromoEngine.copyInviteLink()"
                                class="py-2.5 px-3 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-black text-xs active:scale-95 transition-all cursor-pointer">
                                📋 ${sr ? 'Kopiraj Link' : 'Copy Link'}
                            </button>
                            <button type="button" onclick="PromoEngine.sharePromo('native')"
                                class="py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black text-xs active:scale-95 transition-all cursor-pointer">
                                📲 ${sr ? (sharedToday ? 'Podeli Opet' : `Podeli (+${DAILY_SHARE_GEMS}💎)`) : (sharedToday ? 'Share Again' : `Share (+${DAILY_SHARE_GEMS}💎)`)}
                            </button>
                        </div>
                        <div class="grid grid-cols-4 gap-1.5 pt-0.5">
                            <button type="button" onclick="PromoEngine.sharePromo('whatsapp')" class="py-1.5 rounded-lg bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 font-black text-[10px] cursor-pointer">WhatsApp</button>
                            <button type="button" onclick="PromoEngine.sharePromo('viber')" class="py-1.5 rounded-lg bg-purple-600/25 hover:bg-purple-600/40 text-purple-300 font-black text-[10px] cursor-pointer">Viber</button>
                            <button type="button" onclick="PromoEngine.sharePromo('telegram')" class="py-1.5 rounded-lg bg-sky-600/25 hover:bg-sky-600/40 text-sky-300 font-black text-[10px] cursor-pointer">Telegram</button>
                            <button type="button" onclick="PromoEngine.sharePromo('x')" class="py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-black text-[10px] cursor-pointer">X / Post</button>
                        </div>
                    </div>

                    <!-- 2. Friend Milestones (1, 3, 5, 10 Friends) -->
                    <div class="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-2.5">
                        <div class="flex items-center justify-between text-xs font-black">
                            <span class="text-white">👥 ${sr ? 'Pozvani Prijatelji' : 'Friend Milestones'}</span>
                            <span class="text-cyan-400">${invitedCount} / 10</span>
                        </div>
                        <div class="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden">
                            <div class="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all" style="width: ${pct}%"></div>
                        </div>
                        <div class="grid grid-cols-2 gap-2">${milestonesHtml}</div>
                        <p class="text-[10px] text-slate-400 leading-relaxed">
                            ${sr
                                ? `Prijatelj unosi tvoj kod i odmah dobija +${FRIEND_WELCOME_GEMS} 💎! Automatsko praćenje za 10 prijatelja sinhronizuje se čim povežemo cloud naloge.`
                                : `Friends get +${FRIEND_WELCOME_GEMS} 💎 when entering your code! Cross-device friend counters sync once cloud accounts go live.`}
                        </p>
                        ${!p || !p.redeemedRefCode ? `
                            <div class="flex gap-1.5 pt-1">
                                <input id="promo-redeem-input" type="text" placeholder="${sr ? 'Kod prijatelja (SL-...)' : 'Friend code (SL-...)'}"
                                    class="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold uppercase focus:outline-none focus:border-cyan-400" />
                                <button type="button" onclick="PromoEngine.redeemFriendCodeFromInput()"
                                    class="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs cursor-pointer active:scale-95 transition-all">
                                    +${FRIEND_WELCOME_GEMS}💎
                                </button>
                            </div>
                        ` : `
                            <div class="text-[10px] font-bold text-emerald-400">✅ ${sr ? `Iskorišćen pozivni kod: ${escapeHtml(p.redeemedRefCode)}` : `Invite redeemed: ${escapeHtml(p.redeemedRefCode)}`}</div>
                        `}
                    </div>

                    <!-- 3. Video Creator Bounties -->
                    <div class="p-3.5 rounded-2xl bg-gradient-to-br from-rose-950/50 to-purple-950/40 border border-rose-500/30 space-y-2.5">
                        <div class="flex items-center justify-between gap-2">
                            <span class="text-xs font-black text-white">🎬 ${sr ? 'Creator Video Nagrade' : 'Creator Video Bounties'}</span>
                            <span class="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[9px] font-black uppercase">150–500 💎 + VIP</span>
                        </div>
                        <p class="text-[10px] text-slate-300 leading-relaxed">
                            ${sr
                                ? 'Snimi TikTok, Reel ili YT Short o SerboLingo sa #SerboLingo i svojim kodom: 1.000+ pregleda = +150 💎, 10.000+ pregleda = +500 💎 + 1 Mesec VIP!'
                                : 'Post a TikTok, Reel or YT Short showing SerboLingo with #SerboLingo & your code: 1k+ views = +150 💎, 10k+ views = +500 💎 + 1-Month VIP!'}
                        </p>
                        <div class="grid grid-cols-3 gap-1.5">
                            <select id="promo-video-platform" class="px-2 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-[11px] font-bold">
                                <option value="TikTok">TikTok</option>
                                <option value="Instagram Reels">Reels</option>
                                <option value="YouTube Shorts">Shorts</option>
                            </select>
                            <input id="promo-video-handle" type="text" placeholder="@nalog"
                                class="col-span-2 px-2.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-[11px] font-bold focus:outline-none focus:border-rose-400" />
                        </div>
                        <div class="flex gap-1.5">
                            <input id="promo-video-url" type="url" placeholder="https://..."
                                class="flex-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold focus:outline-none focus:border-rose-400" />
                            <button type="button" onclick="PromoEngine.submitCreatorVideo()"
                                class="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs cursor-pointer active:scale-95 transition-all shrink-0">
                                ${sr ? 'Prijavi' : 'Submit'}
                            </button>
                        </div>
                        ${subsHtml ? `<div class="space-y-1.5 pt-1">${subsHtml}</div>` : ''}
                    </div>
                </div>
            `;
        }
    };

    if (typeof window !== 'undefined') {
        window.PromoEngine = PromoEngine;
    }
})();
