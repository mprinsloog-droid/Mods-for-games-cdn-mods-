

// updates/modmenu.js - Mayo Mod Menu Enhanced
(function() {
    if (typeof game === 'undefined' || typeof CookieAPI === 'undefined') {
        setTimeout(arguments.callee, 50);
        return;
    }

    // ---------- Styles ----------
    const style = document.createElement('style');
    style.textContent = `
        #mayo-overlay {
            position: fixed; inset: 0; z-index: 200;
            background: rgba(0,0,0,0.65);
            display: none; align-items: center; justify-content: center;
            font-family: 'Segoe UI', system-ui, sans-serif;
        }
        #mayo-overlay.open { display: flex; }
        #mayo-container {
            width: 740px; max-width: 92vw; height: 540px; max-height: 85vh;
            background: #0a0a14; border-radius: 12px; display: flex;
            box-shadow: 0 0 40px rgba(0,180,255,0.25);
            overflow: hidden; color: #ccc;
            border: 1px solid #1a3a5c;
            position: relative;
        }
        #mayo-sidebar {
            width: 68px; background: #0d0d1f;
            display: flex; flex-direction: column; align-items: center;
            padding: 12px 0; border-right: 1px solid #1a3a5c;
        }
        .mayo-tab {
            width: 46px; height: 46px; margin: 5px 0;
            background: #111128; border-radius: 10px;
            display: flex; align-items: center; justify-content: center;
            font-size: 1.4rem; cursor: pointer; color: #5577aa;
            transition: all 0.2s; border: 1px solid transparent;
        }
        .mayo-tab:hover { color: #88bbff; background: #1a1a38; }
        .mayo-tab.active { color: #00d4ff; background: #1a3050; border-color: #00a6d6; }
        #mayo-main {
            flex: 1; display: flex; flex-direction: column;
            padding: 15px 20px; overflow-y: auto;
        }
        #mayo-title {
            font-size: 1.2rem; font-weight: 700;
            color: #00d4ff; margin-bottom: 15px;
            border-bottom: 1px solid #1a3a5c; padding-bottom: 8px;
            text-shadow: 0 0 8px rgba(0,180,255,0.5);
        }
        .mayo-option {
            background: #111128; border-radius: 8px; padding: 10px 14px;
            margin: 6px 0; display: flex; align-items: center;
            justify-content: space-between; transition: background 0.2s;
        }
        .mayo-option:hover { background: #1a1a38; }
        .mayo-option .label { font-weight: 600; color: #ddd; margin-right:12px; flex-shrink:0; }
        .mayo-btn {
            background: #1a3050; border: none; color: #00d4ff;
            padding: 6px 14px; border-radius: 6px; cursor: pointer;
            font-weight: 600; transition: all 0.2s; font-size: 0.8rem;
        }
        .mayo-btn:hover { background: #2a5070; color: #fff; }
        .mayo-toggle {
            width: 46px; height: 24px; background: #333;
            border-radius: 12px; position: relative;
            cursor: pointer; transition: background 0.3s;
            flex-shrink: 0;
        }
        .mayo-toggle.active { background: #00a6d6; }
        .mayo-toggle::after {
            content: ''; position: absolute; top: 3px; left: 3px;
            width: 18px; height: 18px; background: #fff;
            border-radius: 50%; transition: left 0.3s;
        }
        .mayo-toggle.active::after { left: 25px; }
        .mayo-input {
            background: #0a0a14; border: 1px solid #1a3a5c;
            color: #00d4ff; padding: 6px 10px; border-radius: 6px;
            width: 120px; text-align: right; font-weight: 700;
        }
        .mayo-slider {
            -webkit-appearance: none; width: 120px; height: 6px;
            background: #333; border-radius: 3px; outline: none;
        }
        .mayo-slider::-webkit-slider-thumb {
            -webkit-appearance: none; width: 16px; height: 16px;
            background: #00d4ff; border-radius: 50%; cursor: pointer;
        }
        #mayo-close {
            position: absolute; top: 10px; right: 10px;
            background: #c0392b; color: white; border: none;
            border-radius: 50%; width: 28px; height: 28px;
            font-size: 1rem; cursor: pointer; z-index: 10;
        }
    `;
    document.head.appendChild(style);

    // ---------- HTML ----------
    const overlay = document.createElement('div');
    overlay.id = 'mayo-overlay';
    overlay.innerHTML = `
        <div id="mayo-container">
            <button id="mayo-close">✕</button>
            <div id="mayo-sidebar">
                <div class="mayo-tab active" data-tab="self">👤</div>
                <div class="mayo-tab" data-tab="world">🌍</div>
                <div class="mayo-tab" data-tab="recovery">💎</div>
                <div class="mayo-tab" data-tab="spawn">✨</div>
                <div class="mayo-tab" data-tab="visual">🌈</div>
                <div class="mayo-tab" data-tab="settings">⚙️</div>
            </div>
            <div id="mayo-main">
                <div id="mayo-title">Mayo Menu</div>
                <div id="mayo-options"></div>
            </div>
        </div>
    `;
    document.body.appendChild(overlay);

    const mainArea = document.getElementById('mayo-options');
    const titleEl = document.getElementById('mayo-title');
    const tabs = document.querySelectorAll('.mayo-tab');
    const closeBtn = document.getElementById('mayo-close');
    let currentTab = 'self';

    // ---------- Persistent settings ----------
    if (!window._mayoModSettings) {
        window._mayoModSettings = {
            autoClicker: false, autoClickInterval: 200,
            autoBuy: false, autoBuyInterval: 500,
            clickMultiplier: 1,
            autoGolden: false, goldenInterval: 20000,
            autoFrenzy: false, frenzyDuration: 77000,
            freePurchases: false,
            cookieRain: false,
            cursorTrail: false,
            screenShake: true,
            autoAscend: false,
        };
    }
    const mod = window._mayoModSettings;
    let timers = {};

    function clearTimers() { Object.values(timers).forEach(t => clearInterval(t)); timers = {}; }

    function startAutoClicker() {
        if (timers.clicker) clearInterval(timers.clicker);
        if (mod.autoClicker) timers.clicker = setInterval(() => { game.clickCookie(mod.clickMultiplier); UIManager.updateAll(); }, mod.autoClickInterval);
    }
    function startAutoBuy() {
        if (timers.buy) clearInterval(timers.buy);
        if (mod.autoBuy) timers.buy = setInterval(() => {
            let cheapestId = null, cheapestCost = Infinity;
            for (const [id, def] of Object.entries(game.buildingDefinitions)) {
                const cost = game.getBuildingCost(id);
                if (game.cookies >= cost && cost < cheapestCost) { cheapestId = id; cheapestCost = cost; }
            }
            if (cheapestId) { game.buyBuilding(cheapestId); UIManager.updateAll(); }
        }, mod.autoBuyInterval);
    }
    function startAutoGolden() {
        if (timers.golden) clearInterval(timers.golden);
        if (mod.autoGolden) timers.golden = setInterval(() => { if (!game.goldenCookieActive) game.spawnGoldenCookie(); }, mod.goldenInterval);
    }
    function startAutoFrenzy() {
        if (timers.frenzy) clearInterval(timers.frenzy);
        if (mod.autoFrenzy) timers.frenzy = setInterval(() => { if (game.frenzyEndTime <= Date.now()) game.addFrenzy(7, mod.frenzyDuration); }, 5000);
    }
    function startAutoAscend() {
        if (timers.ascend) clearInterval(timers.ascend);
        if (mod.autoAscend) timers.ascend = setInterval(() => {
            const chips = Math.floor(Math.sqrt(game.totalCookiesEarned / 1e12));
            if (chips > 0) game.ascend();
        }, 60000);
    }

    // ---------- Categories ----------
    const categories = {
        self: {
            title: 'Self',
            options: [
                { type: 'input', label: 'Set Cookies', action: (v) => { game.cookies = parseFloat(v) || 0; UIManager.updateAll(); } },
                { type: 'input', label: 'Add Cookies', action: (v) => { game.cookies += parseFloat(v) || 0; } },
                { type: 'toggle', label: 'Infinite Cookies', get: () => !!timers.infCookies, set: (v) => {
                    if (v) timers.infCookies = setInterval(() => { game.cookies = Math.max(game.cookies, 1e12); UIManager.updateAll(); }, 100);
                    else { clearInterval(timers.infCookies); delete timers.infCookies; }
                }},
                { type: 'slider', label: 'Click Multiplier', min: 1, max: 1000, step: 1, get: () => mod.clickMultiplier, set: (v) => { mod.clickMultiplier = v; } },
                { type: 'toggle', label: 'Auto Clicker', get: () => mod.autoClicker, set: (v) => { mod.autoClicker = v; v ? startAutoClicker() : clearInterval(timers.clicker); } },
                { type: 'input', label: 'Click Interval (ms)', action: (v) => { mod.autoClickInterval = Math.max(50, parseInt(v)||200); if(mod.autoClicker) startAutoClicker(); } },
                { type: 'toggle', label: 'Free Purchases', get: () => mod.freePurchases, set: (v) => { mod.freePurchases = v; } },
            ]
        },
        world: {
            title: 'World',
            options: [
                { type: 'toggle', label: 'Auto Buy Cheapest', get: () => mod.autoBuy, set: (v) => { mod.autoBuy = v; v ? startAutoBuy() : clearInterval(timers.buy); } },
                { type: 'input', label: 'Buy Interval (ms)', action: (v) => { mod.autoBuyInterval = Math.max(100, parseInt(v)||500); if(mod.autoBuy) startAutoBuy(); } },
                { type: 'slider', label: 'Global CPS Multiplier', min: 0.1, max: 100, step: 0.1, get: () => game.frenzyMultiplier, set: (v) => { game.frenzyMultiplier = v; } },
                { type: 'toggle', label: 'Auto Golden Cookie', get: () => mod.autoGolden, set: (v) => { mod.autoGolden = v; v ? startAutoGolden() : clearInterval(timers.golden); } },
                { type: 'toggle', label: 'Auto Frenzy', get: () => mod.autoFrenzy, set: (v) => { mod.autoFrenzy = v; v ? startAutoFrenzy() : clearInterval(timers.frenzy); } },
                { type: 'input', label: 'Frenzy Duration (ms)', action: (v) => { mod.frenzyDuration = Math.max(1000, parseInt(v)||77000); } },
                { type: 'toggle', label: 'Auto Ascend', get: () => mod.autoAscend, set: (v) => { mod.autoAscend = v; v ? startAutoAscend() : clearInterval(timers.ascend); } },
            ]
        },
        recovery: {
            title: 'Recovery',
            options: [
                { type: 'button', label: 'Unlock All Upgrades', action: () => { Object.keys(game.upgradeDefinitions).forEach(id => game.upgrades[id] = { owned: true }); UIManager.updateAll(); } },
                { type: 'button', label: 'Max All Buildings (x100)', action: () => { Object.keys(game.buildingDefinitions).forEach(id => game.buildings[id] = 100); } },
                { type: 'input', label: 'Set Heavenly Chips', action: (v) => { game.heavenlyChips = Math.max(0, parseInt(v)||0); } },
                { type: 'input', label: 'Add Heavenly Chips', action: (v) => { game.heavenlyChips += parseInt(v)||0; } },
                { type: 'button', label: 'Ascend Now', action: () => { game.ascend(); UIManager.updateAll(); } },
            ]
        },
        spawn: {
            title: 'Spawn',
            options: [
                { type: 'button', label: 'Spawn Golden Cookie', action: () => { game.spawnGoldenCookie(); } },
                { type: 'button', label: 'Cookie Storm (+1min CPS)', action: () => { let g = game.calculateCPS()*60; game.cookies+=g; game.totalCookiesEarned+=g; UIManager.showNotification('🍪 +'+CookieAPI.formatNumberCompact(g)); } },
                { type: 'button', label: 'Frenzy (7x, 77s)', action: () => { CookieAPI.addFrenzy(7, 77000); } },
                { type: 'button', label: 'Building (Cursor +10)', action: () => { game.buildings['cursor'] = (game.buildings['cursor']||0)+10; } },
            ]
        },
        visual: {
            title: 'Visual Effects',
            options: [
                { type: 'toggle', label: 'Cookie Rain', get: () => mod.cookieRain, set: (v) => { mod.cookieRain = v; CookieAPI.toggleCookieRain(v); } },
                { type: 'toggle', label: 'Rainbow Cursor Trail', get: () => mod.cursorTrail, set: (v) => { mod.cursorTrail = v; CookieAPI.toggleCursorTrail(v); } },
                { type: 'toggle', label: 'Screen Shake', get: () => mod.screenShake, set: (v) => { mod.screenShake = v; } },
                { type: 'button', label: 'Spawn Rainbow Particles', action: () => { CookieAPI.spawnRainbowParticles(window.innerWidth/2, window.innerHeight/2, 50); } },
                { type: 'button', label: 'Spawn Sparkles', action: () => { CookieAPI.spawnSparkles(window.innerWidth/2, window.innerHeight/2, 30); } },
                { type: 'button', label: 'Cookie Glow On', action: () => { CookieAPI.setCookieGlowIntensity(1); } },
                { type: 'button', label: 'Cookie Glow Off', action: () => { CookieAPI.setCookieGlowIntensity(0); } },
            ]
        },
        settings: {
            title: 'Settings',
            options: [
                { type: 'toggle', label: 'Particles', get: () => game.settings.particles, set: (v) => { game.settings.particles = v; game.saveGame(); } },
                { type: 'toggle', label: 'Notifications', get: () => game.settings.notifications, set: (v) => { game.settings.notifications = v; game.saveGame(); } },
                { type: 'toggle', label: 'Auto-Save', get: () => game.settings.autosave, set: (v) => { game.settings.autosave = v; game.saveGame(); } },
                { type: 'slider', label: 'Volume', min: 0, max: 1, step: 0.1, get: () => game.volume || 1, set: (v) => { game.volume = v; } },
                { type: 'button', label: 'Mute / Unmute', action: () => CookieAPI.toggleMute() },
            ]
        }
    };

    function renderOptions(cat) {
        mainArea.innerHTML = '';
        const catData = categories[cat];
        if (!catData) return;
        titleEl.textContent = catData.title;
        catData.options.forEach(opt => {
            const row = document.createElement('div');
            row.className = 'mayo-option';
            const label = document.createElement('span');
            label.className = 'label'; label.textContent = opt.label;
            row.appendChild(label);
            const right = document.createElement('div');
            right.style.display = 'flex'; right.style.alignItems = 'center'; right.style.gap = '8px';
            if (opt.type === 'button') {
                const btn = document.createElement('button');
                btn.className = 'mayo-btn'; btn.textContent = 'Execute';
                btn.addEventListener('click', () => opt.action());
                right.appendChild(btn);
            } else if (opt.type === 'toggle') {
                const toggle = document.createElement('div');
                toggle.className = 'mayo-toggle';
                if (opt.get()) toggle.classList.add('active');
                toggle.addEventListener('click', () => {
                    const state = !toggle.classList.contains('active');
                    toggle.classList.toggle('active', state);
                    opt.set(state);
                });
                right.appendChild(toggle);
            } else if (opt.type === 'input') {
                const input = document.createElement('input');
                input.type = 'number'; input.className = 'mayo-input';
                input.placeholder = 'Value';
                const applyBtn = document.createElement('button');
                applyBtn.className = 'mayo-btn'; applyBtn.textContent = 'Apply';
                applyBtn.addEventListener('click', () => opt.action(input.value));
                right.appendChild(input); right.appendChild(applyBtn);
            } else if (opt.type === 'slider') {
                const slider = document.createElement('input');
                slider.type = 'range'; slider.className = 'mayo-slider';
                slider.min = opt.min; slider.max = opt.max; slider.step = opt.step;
                slider.value = opt.get();
                const valSpan = document.createElement('span');
                valSpan.style.color = '#00d4ff'; valSpan.style.minWidth = '45px';
                valSpan.textContent = slider.value;
                slider.addEventListener('input', () => {
                    valSpan.textContent = slider.value;
                    opt.set(parseFloat(slider.value));
                });
                right.appendChild(slider); right.appendChild(valSpan);
            }
            row.appendChild(right);
            mainArea.appendChild(row);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentTab = tab.dataset.tab;
            renderOptions(currentTab);
        });
    });

    function openMenu() { overlay.classList.add('open'); renderOptions(currentTab); }
    function closeMenu() { overlay.classList.remove('open'); }
    closeBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeMenu(); });

    CookieAPI.addMenu('mayo-mod', { label: 'Mayo Mod Menu', icon: '🔧', onClick: openMenu });

    // Click multiplier hook & free purchases
    CookieAPI.on('click', (data) => {
        if (mod.clickMultiplier > 1) {
            const extra = data.gain * (mod.clickMultiplier - 1);
            game.cookies += extra; game.totalCookiesEarned += extra;
        }
    });
    const origBuyBuilding = game.buyBuilding;
    const origBuyUpgrade = game.buyUpgrade;
    game.buyBuilding = function(id) {
        if (mod.freePurchases) { const old = game.cookies; game.cookies = Infinity; const res = origBuyBuilding.call(this, id); game.cookies = old; return res; }
        return origBuyBuilding.call(this, id);
    };
    game.buyUpgrade = function(id) {
        if (mod.freePurchases) { const old = game.cookies; game.cookies = Infinity; const res = origBuyUpgrade.call(this, id); game.cookies = old; return res; }
        return origBuyUpgrade.call(this, id);
    };

    // Screen shake on golden cookie collect
    CookieAPI.on('goldenCookieCollected', () => { if (mod.screenShake) CookieAPI.triggerScreenShake(300, 5); });

    console.log('✅ Mayo Mod Menu Enhanced loaded.');
})();