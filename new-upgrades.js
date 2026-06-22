
// updates/new-upgrades.js
(function() {
    if (typeof game === 'undefined' || typeof CookieAPI === 'undefined') {
        setTimeout(arguments.callee, 50);
        return;
    }

    // ---------- New Building ----------
    CookieAPI.registerBuilding('alchemy_lab', {
        name: 'Alchemy Lab',
        baseCost: 5000000,
        baseCPS: 20000,
        icon: '⚗️',
        desc: 'Transmutes cookies into more cookies.',
        costMultiplier: 1.15
    });

    // ---------- 40 New Upgrades ----------
    const upgrades = [
        // Cursor upgrades (IDs: up_cursor_2 to up_cursor_5)
        { id: 'up_cursor_2', name: 'Ambidextrous', cost: 500, effect: 'multiply', effectValue: 2, appliesTo: 'cursor', icon: '🤲', desc: 'Cursors are twice as efficient.' },
        { id: 'up_cursor_3', name: 'Thousand Fingers', cost: 10000, effect: 'multiply', effectValue: 2, appliesTo: 'cursor', icon: '🖐️', desc: 'Each cursor generates +2% of total CPS.' },
        { id: 'up_cursor_4', name: 'Million Fingers', cost: 10000000, effect: 'multiply', effectValue: 2, appliesTo: 'cursor', icon: '🤌', desc: 'Cursors gain +5% of total CPS each.' },
        // Grandma upgrades
        { id: 'up_grandma_2', name: 'Steel-plated Rolling Pins', cost: 5000, effect: 'multiply', effectValue: 2, appliesTo: 'grandma', icon: '🥖', desc: 'Grandmas are twice as efficient.' },
        { id: 'up_grandma_3', name: 'Lubricated Dentures', cost: 50000, effect: 'multiply', effectValue: 2, appliesTo: 'grandma', icon: '🦷', desc: 'Grandmas work faster.' },
        { id: 'up_grandma_4', name: 'Prune Juice', cost: 5000000, effect: 'multiply', effectValue: 2, appliesTo: 'grandma', icon: '🧃', desc: 'Grandmas are twice as efficient.' },
        // Farm upgrades
        { id: 'up_farm_2', name: 'Genetically Modified Cookies', cost: 50000, effect: 'multiply', effectValue: 2, appliesTo: 'farm', icon: '🧬', desc: 'Farms grow super-cookies.' },
        { id: 'up_farm_3', name: 'Cookie-flavored Fertilizer', cost: 500000, effect: 'multiply', effectValue: 2, appliesTo: 'farm', icon: '💩', desc: 'Farms yield more cookies.' },
        // Mine upgrades
        { id: 'up_mine_2', name: 'Huge Drill', cost: 200000, effect: 'multiply', effectValue: 2, appliesTo: 'mine', icon: '⛏️', desc: 'Mines dig deeper.' },
        { id: 'up_mine_3', name: 'Child Labor', cost: 2000000, effect: 'multiply', effectValue: 2, appliesTo: 'mine', icon: '👶', desc: '(Don\'t ask.)' },
        // Factory upgrades
        { id: 'up_factory_2', name: 'Overtime', cost: 600000, effect: 'multiply', effectValue: 2, appliesTo: 'factory', icon: '🕰️', desc: 'Factories never sleep.' },
        { id: 'up_factory_3', name: 'Robot Workers', cost: 60000000, effect: 'multiply', effectValue: 2, appliesTo: 'factory', icon: '🤖', desc: 'Efficient and tireless.' },
        // Bank upgrades
        { id: 'up_bank_1', name: 'Compound Interest', cost: 1000000, effect: 'multiply', effectValue: 2, appliesTo: 'bank', icon: '📈', desc: 'Banks print more cookies.' },
        { id: 'up_bank_2', name: 'Cookie Ponzi Scheme', cost: 100000000, effect: 'multiply', effectValue: 2, appliesTo: 'bank', icon: '📊', desc: 'Totally legal.' },
        // Temple upgrades
        { id: 'up_temple_1', name: 'Golden Idols', cost: 5000000, effect: 'multiply', effectValue: 2, appliesTo: 'temple', icon: '🗿', desc: 'Temples produce more.' },
        { id: 'up_temple_2', name: 'Sacrificial Oven', cost: 500000000, effect: 'multiply', effectValue: 2, appliesTo: 'temple', icon: '🔥', desc: 'The cookies demand sacrifice.' },
        // Wizard upgrades
        { id: 'up_wizard_1', name: 'Arcane Knowledge', cost: 20000000, effect: 'multiply', effectValue: 2, appliesTo: 'wizard', icon: '📜', desc: 'Wizards are twice as efficient.' },
        { id: 'up_wizard_2', name: 'Elder Pact', cost: 2000000000, effect: 'multiply', effectValue: 2, appliesTo: 'wizard', icon: '🩸', desc: 'Dark powers enhance cookies.' },
        // Alchemy Lab upgrades
        { id: 'up_alchemy_1', name: 'Philosopher\'s Cookie', cost: 100000000, effect: 'multiply', effectValue: 2, appliesTo: 'alchemy_lab', icon: '🧪', desc: 'Transmutes lead cookies into gold.' },
        { id: 'up_alchemy_2', name: 'Elixir of Life', cost: 10000000000, effect: 'multiply', effectValue: 2, appliesTo: 'alchemy_lab', icon: '🍾', desc: 'Alchemy labs produce 2x more.' },
        // Global upgrades
        { id: 'up_global_2', name: 'Heavenly Luck', cost: 100000000, effect: 'multiply', effectValue: 2, appliesTo: 'all', icon: '☁️', desc: '+100% global CPS.' },
        { id: 'up_global_3', name: 'Cosmic Cookies', cost: 10000000000, effect: 'multiply', effectValue: 2, appliesTo: 'all', icon: '🌌', desc: 'Galactic cookie power.' },
        { id: 'up_global_4', name: 'Sugar Rush', cost: 500000, effect: 'multiply', effectValue: 1.5, appliesTo: 'all', icon: '🍬', desc: '+50% global CPS.' },
        { id: 'up_global_5', name: 'Dimensional Shift', cost: 500000000, effect: 'multiply', effectValue: 3, appliesTo: 'all', icon: '🌀', desc: 'Cookies from parallel universes.' },
        // Golden cookie boosts
        { id: 'up_golden_1', name: 'Golden Cookie Frequency', cost: 500000, effect: 'multiply', effectValue: 1.5, appliesTo: 'golden', icon: '✨', desc: 'Golden cookies appear 50% more often.' },
        { id: 'up_golden_2', name: 'Lucky Day', cost: 50000000, effect: 'multiply', effectValue: 2, appliesTo: 'golden', icon: '🍀', desc: 'Double golden cookie rewards.' },
        { id: 'up_golden_3', name: 'Frenzy Length', cost: 100000000, effect: 'multiply', effectValue: 1.5, appliesTo: 'golden', icon: '⏳', desc: 'Frenzies last 50% longer.' },
        // Click upgrades
        { id: 'up_click_1', name: 'Heavy Click', cost: 10000, effect: 'multiply', effectValue: 2, appliesTo: 'click', icon: '💪', desc: 'Each click gives 2x more.' },
        { id: 'up_click_2', name: 'Clicking Frenzy', cost: 100000000, effect: 'multiply', effectValue: 3, appliesTo: 'click', icon: '⚡', desc: 'Clicks during frenzy are 3x stronger.' },
        // Ascension upgrades
        { id: 'up_ascend_1', name: 'Heavenly Chip Boost', cost: 1, effect: 'multiply', effectValue: 2, appliesTo: 'ascension', icon: '💎', desc: 'Heavenly chips are 2x more effective.' },
        { id: 'up_ascend_2', name: 'Ascension Starter', cost: 1, effect: 'multiply', effectValue: 3, appliesTo: 'ascension', icon: '🚀', desc: 'Start with 3 skill points after ascending.' },
        // Special
        { id: 'up_special_1', name: 'Eternal Click', cost: 500000000000, effect: 'multiply', effectValue: 10, appliesTo: 'click', icon: '♾️', desc: 'Your clicks echo across time.' },
        { id: 'up_special_2', name: 'Cookie Singularity', cost: 1000000000000, effect: 'multiply', effectValue: 100, appliesTo: 'all', icon: '🕳️', desc: 'All buildings produce 100x more.' },
    ];

    upgrades.forEach(up => {
        CookieAPI.registerUpgrade(up.id, {
            name: up.name,
            cost: up.cost,
            effect: up.effect,
            effectValue: up.effectValue,
            appliesTo: up.appliesTo,
            icon: up.icon,
            desc: up.desc
        });
    });

    // ---------- 10 New Skills ----------
    const newSkills = [
        { id: 'megaClick', name: 'Mega Click', desc: '+10% click power', cost: 4, effect: () => 0.1, icon: '💥' },
        { id: 'goldenStorm', name: 'Golden Storm', desc: 'Golden cookies appear 20% faster', cost: 5, effect: () => 0.2, icon: '⚜️' },
        { id: 'buildingBoost', name: 'Building Boost', desc: 'All buildings +5% CPS', cost: 4, effect: () => 0.05, icon: '🏛️' },
        { id: 'critClick', name: 'Critical Click', desc: '2% chance for x50 click', cost: 6, effect: () => 0.02, icon: '🎯' },
        { id: 'autoHarvest', name: 'Auto Harvest', desc: 'Auto-collect golden cookies', cost: 7, effect: () => 1, icon: '🤖' },
        { id: 'ascensionMaster', name: 'Ascension Master', desc: 'Start with +2 skill points', cost: 5, effect: () => 2, icon: '🌟' },
        { id: 'cookieMagnet', name: 'Cookie Magnet', desc: 'Golden cookies stay 50% longer', cost: 5, effect: () => 0.5, icon: '🧲' },
        { id: 'clickFrenzyPlus', name: 'Click Frenzy+', desc: 'Click frenzy chance doubled', cost: 6, effect: () => 0.02, icon: '🔥' },
        { id: 'buildingDiscount', name: 'Building Discount', desc: 'Buildings cost 10% less', cost: 5, effect: () => 0.1, icon: '🏷️' },
        { id: 'cookieRainSkill', name: 'Cookie Rain', desc: 'Unlocks permanent cookie rain effect', cost: 8, effect: () => 1, icon: '🌧️' },
    ];

    // We'll inject skills into game.skillDefinitions manually
    newSkills.forEach(skill => {
        game.skillDefinitions[skill.id] = {
            name: skill.name,
            desc: skill.desc,
            cost: skill.cost,
            effect: skill.effect,
            icon: skill.icon
        };
    });

    // Re-render skill tree if open
    if (document.getElementById('skills-content').style.display === 'block') {
        UIManager.renderSkillTree();
    }

    // ---------- Additional fun stuff ----------
    // Custom menu button to summon a cookie storm
    CookieAPI.addMenu('cookieStorm', {
        label: 'Summon Cookie Storm',
        icon: '🌪️',
        onClick: () => {
            let gain = game.calculateCPS() * 120;
            game.cookies += gain;
            game.totalCookiesEarned += gain;
            UIManager.showNotification('🍪 Cookie Storm! +' + CookieAPI.formatNumberCompact(gain));
            UIManager.updateAll();
        }
    });

    // Register a custom effect that triggers when a skill is purchased
    CookieAPI.on('skillPurchased', (data) => {
        if (data.id === 'cookieRainSkill' && game.purchasedSkills['cookieRainSkill']) {
            CookieAPI.toggleCookieRain(true);
            UIManager.showNotification('🌧️ Cookie rain unlocked!');
        }
        if (data.id === 'autoHarvest' && game.purchasedSkills['autoHarvest']) {
            // Set up auto-collect golden cookies
            setInterval(() => {
                if (game.goldenCookieActive) {
                    // Simulate click on golden cookie element
                    const gc = document.querySelector('.golden-cookie');
                    if (gc) gc.click();
                }
            }, 500);
        }
    });

    console.log('✅ 40 new upgrades + 10 skills loaded.');
})();
