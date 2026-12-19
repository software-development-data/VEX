(() => {
  // js/progressionBalance102.js
  var STAT_LIMITS102 = Object.freeze({ hp: 999999, mp: 999999, attack: 999, def: 99, crit: 0.09, potential: 99 });
  var RACE_TARGETS102 = Object.freeze({ dragon: { hp: 12e3, mp: 1e4, attack: 420, def: 32, crit: 0.02 }, slime: { hp: 1e4, mp: 14e3, attack: 390, def: 27, crit: 0.01 }, demon: { hp: 11e3, mp: 11e3, attack: 450, def: 35, crit: 0.04 } });
  function baseHeroStats102(level, race = "dragon") {
    const lv = Math.max(1, Math.min(120, Math.floor(Number(level) || 1))), p = (lv - 1) / 119, t = RACE_TARGETS102[race] || RACE_TARGETS102.dragon, def0 = race === "slime" ? 0.3 : race === "demon" ? 0.7 : 1;
    return { hp: 50 + (t.hp - 50) * p ** 1.65, mp: 50 + (t.mp - 50) * p ** 1.65, attack: 5 + (t.attack - 5) * p ** 1.35, def: def0 + (t.def - def0) * p ** 1.2, crit: t.crit };
  }
  function gearLevelPower102(level) {
    return 1 + 98 * (Math.max(0, Math.min(119, (Number(level) || 1) - 1)) / 119) ** 1.35;
  }
  function mitigatedDamage102(raw, def = 0) {
    return Math.max(1, Math.floor(Math.max(0, raw) * 100 / (100 + Math.max(0, Math.min(99, Number(def) || 0)))));
  }

  // js/balance.js
  var BALANCE = Object.freeze({ phase: "QUEST_FRIENDLY", xpRate: 1, recruitChance: 0.25, recruitCooldown: 45 });
  var heroXpCurve = (level) => Math.floor(80 * Math.pow(Math.max(1, level), 2.1) * Math.pow(1 + Math.max(1, level) / 100, 0.6));
  var companionXpCurve = (level) => Math.floor(heroXpCurve(level) * 4 + 120);
  function killXpAward(base, owner = "hero") {
    const xp = Math.max(0, Math.floor((base || 0) * BALANCE.xpRate));
    return owner === "ifrit" || owner === "zegion" ? { hero: Math.floor(xp * 0.3), companion: xp, owner } : { hero: xp, companion: 0, owner: "hero" };
  }

  // js/bossBalance.js
  var MONSTER_SPECIES = Object.freeze({
    wolf: { hp: 1, atk: 1, exp: 1 },
    frog: { hp: 1.25, atk: 1.1, exp: 1.15 },
    jellyfish: { hp: 1.1, atk: 1.2, exp: 1.2 },
    bat: { hp: 1, atk: 1.15, exp: 1.1 },
    eyeball: { hp: 1.2, atk: 1.3, exp: 1.3 },
    wisp: { hp: 1.05, atk: 1.35, exp: 1.25 },
    slime: { hp: 1.4, atk: 1.05, exp: 1.18 },
    "flying-skull": { hp: 1.35, atk: 1.45, exp: 1.5 },
    ghost: { hp: 1.3, atk: 1.4, exp: 1.4 },
    snake: { hp: 1.15, atk: 1.25, exp: 1.22 },
    butterfly: { hp: 1, atk: 1.1, exp: 1.05 }
  });
  function mapMonsterProfile(province = {}, template = {}, level = province.minLevel || 1) {
    const lv = Math.max(1, Math.min(120, Math.floor(Number(level) || 1))), n = lv - 1, base = baseHeroStats102(lv), species = MONSTER_SPECIES[template.fx] || MONSTER_SPECIES.wolf;
    return { level: lv, hp: Math.ceil(Math.max(100 + 50 * n, base.hp * 2) * species.hp), atk: Math.ceil(Math.max(10 + 3 * n, base.attack * 1.4) * species.atk), exp: Math.ceil(heroXpCurve(lv) / (6 + 6 * n / 119) * species.exp), gold: Math.max(1, Math.floor(8 + lv * 1.2)) };
  }
  function mapBossProfile(province = {}) {
    const normal = mapMonsterProfile(province, province.boss || {}), lv = normal.level;
    return { level: lv, hp: normal.hp * 5, mp: Math.ceil(50 * 1.05 ** (lv - 1)), atk: Math.ceil(normal.atk * 1.8), exp: normal.exp * 7, gold: normal.gold * 8 };
  }
  function relativeMonsterXp(enemyLevel, attackerLevel) {
    const gap = Math.floor(enemyLevel) - Math.floor(attackerLevel);
    return gap >= 0 ? Math.min(3, 1 + gap * 0.15) : Math.max(0.01, 0.85 ** -gap);
  }

  // js/data/provinceVisuals.js
  var PROVINCE_VISUALS = {
    hanoi: ["H\xE0 N\u1ED9i", "city", "Th\xE1p R\xF9a  -  H\u1ED3 Ho\xE0n Ki\u1EBFm", 21.03, 105.85],
    haiphong: ["H\u1EA3i Ph\xF2ng", "coast", "H\u1EA3i c\u1EA3ng  -  \u0110\u1EA3o C\xE1t B\xE0", 20.86, 106.68],
    bacninh: ["B\u1EAFc Ninh", "temple", "Ch\xF9a D\xE2u  -  Mi\u1EC1n Quan H\u1ECD", 21.18, 106.07],
    hungyen: ["H\u01B0ng Y\xEAn", "village", "Ph\u1ED1 Hi\u1EBFn  -  \u0110\u1ED3ng l\xFAa", 20.65, 106.06],
    quangninh: ["Qu\u1EA3ng Ninh", "bay", "V\u1ECBnh H\u1EA1 Long  -  N\xFAi \u0111\xE1 v\xF4i", 20.95, 107.08],
    ninhbinh: ["Ninh B\xECnh", "karst", "Tr\xE0ng An  -  Tam C\u1ED1c", 20.25, 105.97],
    phutho: ["Ph\xFA Th\u1ECD", "temple", "\u0110\u1EC1n H\xF9ng  -  \u0110\u1ED3i c\u1ECD", 21.32, 105.4],
    thainguyen: ["Th\xE1i Nguy\xEAn", "hills", "\u0110\u1ED3i ch\xE8  -  H\u1ED3 Ba B\u1EC3", 21.59, 105.85],
    tuyenquang: ["Tuy\xEAn Quang", "karst", "\u0110\u1ED3ng V\u0103n  -  C\u1ED5ng Tr\u1EDDi", 22.15, 105.22],
    langson: ["L\u1EA1ng S\u01A1n", "gate", "\u1EA2i Chi L\u0103ng  -  Th\xE0nh c\u1ED5", 21.85, 106.76],
    caobang: ["Cao B\u1EB1ng", "waterfall", "Th\xE1c B\u1EA3n Gi\u1ED1c", 22.67, 106.26],
    laocai: ["L\xE0o Cai", "terraces", "Sa Pa  -  Ru\u1ED9ng b\u1EADc thang", 22.34, 104],
    sonla: ["S\u01A1n La", "hills", "M\u1ED9c Ch\xE2u  -  \u0110\u1ED3i ch\xE8", 21.32, 103.91],
    dienbien: ["\u0110i\u1EC7n Bi\xEAn", "terraces", "Thung l\u0169ng M\u01B0\u1EDDng Thanh", 21.38, 103.02],
    laichau: ["Lai Ch\xE2u", "mountain", "\u0110\u1EC9nh Putaleng  -  M\xE2y n\xFAi", 22.39, 103.47],
    thanhhoa: ["Thanh H\xF3a", "gate", "Th\xE0nh Nh\xE0 H\u1ED3", 19.81, 105.78],
    nghean: ["Ngh\u1EC7 An", "village", "L\xE0ng Sen  -  D\xF2ng Lam", 18.68, 105.68],
    hatinh: ["H\xE0 T\u0129nh", "mountain", "N\xFAi H\u1ED3ng  -  S\xF4ng La", 18.34, 105.9],
    quangtri: ["Qu\u1EA3ng Tr\u1ECB", "cave", "Phong Nha  -  S\xF4ng B\u1EBFn H\u1EA3i", 16.75, 107.18],
    hue: ["Hu\u1EBF", "citadel", "\u0110\u1EA1i N\u1ED9i  -  S\xF4ng H\u01B0\u01A1ng", 16.46, 107.59],
    danang: ["\u0110\xE0 N\u1EB5ng", "bridge", "C\u1EA7u R\u1ED3ng  -  Ph\u1ED1 c\u1ED5 H\u1ED9i An", 16.05, 108.2],
    quangngai: ["Qu\u1EA3ng Ng\xE3i", "coast", "\u0110\u1EA3o L\xFD S\u01A1n  -  N\xFAi Ng\u1ECDc Linh", 15.12, 108.8],
    gialai: ["Gia Lai", "volcanic", "Ch\u01B0 \u0110\u0103ng Ya  -  Th\xE1p Ch\u0103m", 13.98, 108],
    daklak: ["\u0110\u1EAFk L\u1EAFk", "waterfall", "Th\xE1c Dray Nur  -  Nh\xE0 d\xE0i", 12.67, 108.04],
    khanhhoa: ["Kh\xE1nh H\xF2a", "cham", "Th\xE1p B\xE0  -  Bi\u1EC3n Nha Trang", 12.24, 109.19],
    lamdong: ["L\xE2m \u0110\u1ED3ng", "pine", "\u0110\xE0 L\u1EA1t  -  R\u1EEBng th\xF4ng", 11.94, 108.44],
    dongnai: ["\u0110\u1ED3ng Nai", "forest", "R\u1EEBng C\xE1t Ti\xEAn  -  S\xF4ng \u0110\u1ED3ng Nai", 10.95, 106.82],
    tayninh: ["T\xE2y Ninh", "mountain", "N\xFAi B\xE0 \u0110en  -  Th\xE1nh th\u1EA5t", 11.31, 106.1],
    hcm: ["Th\xE0nh ph\u1ED1 H\u1ED3 Ch\xED Minh", "city", "B\u1EBFn Nh\xE0 R\u1ED3ng  -  \u0110\xF4 th\u1ECB", 10.78, 106.7],
    dongthap: ["\u0110\u1ED3ng Th\xE1p", "lotus", "Tr\xE0m Chim  -  \u0110\u1ED3ng sen", 10.46, 105.63],
    vinhlong: ["V\u0129nh Long", "coconut", "C\xF9 lao  -  V\u01B0\u1EDDn d\u1EEBa", 10.25, 105.97],
    cantho: ["C\u1EA7n Th\u01A1", "market", "Ch\u1EE3 n\u1ED5i C\xE1i R\u0103ng", 10.03, 105.78],
    angiang: ["An Giang", "island", "Th\u1EA5t S\u01A1n  -  Ph\xFA Qu\u1ED1c", 10.39, 105.44],
    camau: ["C\xE0 Mau", "mangrove", "\u0110\u1EA5t M\u0169i  -  R\u1EEBng U Minh", 9.18, 105.15]
  };
  var PALETTES = {
    coast: ["#163b61", "#28759b", "#a0d7d9"],
    bay: ["#123545", "#387886", "#8dc5b8"],
    karst: ["#213c4a", "#4d737a", "#a6c4ad"],
    city: ["#19213d", "#343954", "#7d6e69"],
    village: ["#233d3a", "#52795b", "#c9c27a"],
    temple: ["#29243d", "#5a4d65", "#b48a76"],
    hills: ["#173b3d", "#407663", "#a6c79a"],
    gate: ["#25313c", "#58696b", "#bcad8e"],
    waterfall: ["#153a4d", "#427e86", "#9ed4ce"],
    terraces: ["#234747", "#5d8c73", "#ccce88"],
    mountain: ["#293f58", "#667f91", "#b5c9c8"],
    cave: ["#121c30", "#263a50", "#5e938a"],
    citadel: ["#362b44", "#765d73", "#d19d8a"],
    bridge: ["#223855", "#4f7994", "#e4b28a"],
    volcanic: ["#332539", "#794b4c", "#cd9b69"],
    cham: ["#342b43", "#996d62", "#e7c493"],
    pine: ["#183843", "#456d70", "#a2bbac"],
    forest: ["#153b34", "#32614e", "#88b68d"],
    lotus: ["#283d49", "#5e8b7a", "#b7b99b"],
    coconut: ["#214440", "#4a8d7e", "#c2d1a2"],
    market: ["#1d3f4c", "#4e818c", "#d7ba8c"],
    island: ["#143951", "#388b9a", "#acdcca"],
    mangrove: ["#182f35", "#3c6c5d", "#a1ad8b"]
  };
  function provinceVisual(id) {
    const [name, biome, landmark, lat, lon] = PROVINCE_VISUALS[id] || PROVINCE_VISUALS.hanoi;
    const sky = PALETTES[biome];
    return { provinceId: id, name, biome, landmark, lat, lon, sky, night: ["temple", "cave", "lotus", "mangrove"].includes(biome), ground: [sky[0], sky[1], sky[2], sky[0]] };
  }
  function destinationPoint(id) {
    const v = provinceVisual(id);
    return { x: 12 + (v.lon - 102) * 10, y: 6 + (23.5 - v.lat) * 5.9 };
  }

  // js/data/provinces.js
  var REGIONS = [
    { id: 1, name: "1. B\u1EAFc B\u1ED9 T\u1ED5 \u0110\xECnh", levelRange: "Lv 1\u201320", color: "#4ade80", ground: ["#1f3a24", "#2b5230", "#3a6b3b", "#142618"], sky: ["#0c1026", "#161d40", "#222c5c"] },
    { id: 2, name: "2. Vi\u1EC7t B\u1EAFc - T\xE2y B\u1EAFc", levelRange: "Lv 21\u201340", color: "#38bdf8", ground: ["#1e323b", "#284552", "#355d6e", "#122026"], sky: ["#0a1224", "#152542", "#203960"] },
    { id: 3, name: "3. B\u1EAFc Trung B\u1ED9", levelRange: "Lv 41\u201355", color: "#fbbf24", ground: ["#382b24", "#4d3a2f", "#664d3e", "#221a16"], sky: ["#160e20", "#281938", "#3d2552"] },
    { id: 4, name: "4. Duy\xEAn H\u1EA3i & T\xE2y Nguy\xEAn", levelRange: "Lv 56\u201375", color: "#fb7185", ground: ["#3d211f", "#542d29", "#703c36", "#241312"], sky: ["#1e0d18", "#361628", "#52213b"] },
    { id: 5, name: "5. \u0110\xF4ng Nam B\u1ED9 Ma Ph\xE1p", levelRange: "Lv 76\u201395", color: "#c084fc", ground: ["#231d3b", "#312854", "#443873", "#151124"], sky: ["#0b091c", "#181338", "#261f54"] },
    { id: 6, name: "6. T\xE2y Nam B\u1ED9 S\xF4ng N\u01B0\u1EDBc", levelRange: "Lv 96\u2013120", color: "#2dd4bf", ground: ["#173330", "#204742", "#2c615a", "#0d1f1d"], sky: ["#071821", "#0f2d3b", "#194557"] }
  ];
  var PROVINCES = [
    // === 1. BẮC BỘ TỔ ĐÌNH (6) ===
    {
      id: "hanoi",
      name: "H\xE0 N\u1ED9i (L\xE0ng Ph\xF9 Th\u1EE7y)",
      regionId: 1,
      minLevel: 1,
      x: 46,
      y: 20,
      landmark: "L\xE0ng H\u01B0\u01A1ng T\xEDch  -  H\u1ED3 Ho\xE0n Ki\u1EBFm Linh M\u1EA1ch",
      neighbors: ["bacninh", "haiphong", "hungyen", "phutho", "ninhbinh"],
      monsters: [{ name: "S\xF3i X\xE1m R\u1EEBng L\xE0ng", fx: "wolf", hp: 70, atk: 7, exp: 28, gold: 18 }, { name: "\u1EBEch \u0110\u1EA7m Sen", fx: "frog", hp: 110, atk: 11, exp: 42, gold: 28 }],
      boss: { name: "C\xF3c Tinh \u0110\u1EA7m Sen", fx: "slime", hp: 520, atk: 24, exp: 260, gold: 220, jewel: 0 }
    },
    {
      id: "haiphong",
      name: "H\u1EA3i Ph\xF2ng - H\u1EA3i D\u01B0\u01A1ng",
      regionId: 1,
      minLevel: 1,
      x: 56,
      y: 21,
      landmark: "\u0110\u1EA1i C\u1EA3ng Ph\xE1p Thu\u1EADt  -  \u0110\u1EA3o C\xE1t B\xE0",
      neighbors: ["hanoi", "bacninh", "hungyen", "quangninh"],
      monsters: [{ name: "Th\u1EE7y Qu\u1EF7 C\u1EA3ng C\u1ED5", fx: "jellyfish", hp: 145, atk: 14, exp: 55, gold: 36 }, { name: "D\u01A1i \u0110\xEAm B\u1EBFn C\u1EA3ng", fx: "bat", hp: 130, atk: 16, exp: 50, gold: 34 }],
      boss: { name: "Thuy\u1EC1n Tr\u01B0\u1EDFng H\u1ED3n Ma", fx: "flying-skull", hp: 850, atk: 34, exp: 420, gold: 340 }
    },
    {
      id: "bacninh",
      name: "B\u1EAFc Ninh - B\u1EAFc Giang",
      regionId: 1,
      minLevel: 8,
      x: 51,
      y: 17,
      landmark: "Kinh B\u1EAFc C\u1ED5 T\u1EF1  -  R\u1EEBng Tr\xFAc B\xF9a Ch\xFA",
      neighbors: ["hanoi", "haiphong", "quangninh", "thainguyen", "langson"],
      monsters: [{ name: "Y\xEAu Nh\u1EC7n R\u1EEBng Tr\xFAc", fx: "eyeball", hp: 200, atk: 19, exp: 75, gold: 48 }, { name: "\u0110om \u0110\xF3m Ma Tr\u01A1i", fx: "wisp", hp: 180, atk: 21, exp: 70, gold: 45 }],
      boss: { name: "H\u1ED3 Ly Kinh B\u1EAFc", fx: "ghost", hp: 1200, atk: 44, exp: 600, gold: 480 }
    },
    {
      id: "hungyen",
      name: "H\u01B0ng Y\xEAn - Th\xE1i B\xECnh",
      regionId: 1,
      minLevel: 12,
      x: 53,
      y: 24,
      landmark: "Ph\u1ED1 Hi\u1EBFn \u0110\xE8n L\u1ED3ng  -  C\xE1nh \u0110\u1ED3ng Linh Th\u1EA3o",
      neighbors: ["hanoi", "haiphong", "ninhbinh"],
      monsters: [{ name: "B\u1ECD L\u1EEDa \u0110\u1ED3ng Chi\xEAm", fx: "wisp", hp: 260, atk: 24, exp: 105, gold: 65 }, { name: "Ma R\u01A1m Cu\u1ED3ng N\u1ED9", fx: "slime", hp: 290, atk: 26, exp: 115, gold: 70 }],
      boss: { name: "Tr\xE2u S\u1EAFt Ph\u1ED1 Hi\u1EBFn", fx: "flying-skull", hp: 1750, atk: 55, exp: 900, gold: 650 }
    },
    {
      id: "quangninh",
      name: "Qu\u1EA3ng Ninh",
      regionId: 1,
      minLevel: 15,
      x: 64,
      y: 18,
      landmark: "V\u1ECBnh H\u1EA1 Long Huy\u1EC1n \u1EA2o  -  \u0110\u1EC9nh Y\xEAn T\u1EED",
      neighbors: ["haiphong", "bacninh", "langson"],
      monsters: [{ name: "R\u1ED3ng \u0110\xE1 V\u1ECBnh C\u1ED5", fx: "flying-skull", hp: 360, atk: 32, exp: 145, gold: 88 }, { name: "H\u1ED3n Ma Th\u1EE7y Tri\u1EC1u", fx: "ghost", hp: 330, atk: 30, exp: 135, gold: 82 }],
      boss: { name: "Giao Long H\u1EA1 Long", fx: "flying-skull", hp: 2400, atk: 68, exp: 1350, gold: 950, jewel: 1 }
    },
    {
      id: "ninhbinh",
      name: "Ninh B\xECnh - H\xE0 Nam - Nam \u0110\u1ECBnh",
      regionId: 1,
      minLevel: 18,
      x: 47,
      y: 27,
      landmark: "Tr\xE0ng An Th\u1EA1ch \u0110\u1ED9ng  -  R\u1EEBng C\xFAc Ph\u01B0\u01A1ng",
      neighbors: ["hanoi", "hungyen", "phutho", "thanhhoa"],
      monsters: [{ name: "\u0110\u1ED9c N\u1EA5m Tinh", fx: "slime", hp: 450, atk: 38, exp: 190, gold: 110 }, { name: "D\u01A1i Hang \u0110\u1ED9ng", fx: "bat", hp: 410, atk: 40, exp: 180, gold: 105 }],
      boss: { name: "Tr\u01B0\u1EDFng L\xE3o N\u1EA5m \u0110\u1ED9c", fx: "eyeball", hp: 3200, atk: 82, exp: 1800, gold: 1200 }
    },
    // === 2. VIỆT BẮC - TÂY BẮC (9) ===
    {
      id: "phutho",
      name: "Ph\xFA Th\u1ECD - V\u0129nh Ph\xFAc - H\xF2a B\xECnh",
      regionId: 2,
      minLevel: 21,
      x: 39,
      y: 19,
      landmark: "\u0110\u1EC1n H\xF9ng T\u1ED5 M\u1EA1ch  -  H\u1ED3 H\xF2a B\xECnh",
      neighbors: ["hanoi", "ninhbinh", "thainguyen", "tuyenquang", "sonla", "thanhhoa"],
      monsters: [{ name: "S\u01A1n Tinh H\u1EAFc \xC1m", fx: "ghost", hp: 580, atk: 46, exp: 250, gold: 140 }, { name: "R\u1EAFn \u0110\xE1 R\u1EEBng Gi\xE0", fx: "snake", hp: 540, atk: 48, exp: 240, gold: 135 }],
      boss: { name: "Ch\u1EB1n Tinh \u0110\u1ED3i T\u1ED5", fx: "flying-skull", hp: 4400, atk: 98, exp: 2600, gold: 1650 }
    },
    {
      id: "thainguyen",
      name: "Th\xE1i Nguy\xEAn - B\u1EAFc K\u1EA1n",
      regionId: 2,
      minLevel: 24,
      x: 48,
      y: 12,
      landmark: "H\u1ED3 Ba B\u1EC3 Linh Tuy\u1EC1n  -  R\u1EEBng Ch\xE8 C\u1ED5",
      neighbors: ["bacninh", "phutho", "tuyenquang", "caobang", "langson"],
      monsters: [{ name: "Linh H\u1ED3n H\u1ED3 Ba B\u1EC3", fx: "wisp", hp: 720, atk: 54, exp: 310, gold: 170 }, { name: "Ma Nh\xE3n R\u1EEBng S\xE2u", fx: "eyeball", hp: 690, atk: 56, exp: 300, gold: 165 }],
      boss: { name: "Th\u1EE7y Qu\xE1i Ba B\u1EC3", fx: "jellyfish", hp: 5800, atk: 115, exp: 3400, gold: 2100 }
    },
    {
      id: "tuyenquang",
      name: "Tuy\xEAn Quang - H\xE0 Giang",
      regionId: 2,
      minLevel: 27,
      x: 40,
      y: 8,
      landmark: "Cao Nguy\xEAn \u0110\xE1 \u0110\u1ED3ng V\u0103n  -  C\u1ED5ng Tr\u1EDDi",
      neighbors: ["phutho", "thainguyen", "caobang", "laocai"],
      monsters: [{ name: "Kh\u1EC9 \u0110\xE1 \u0110\u1EC9nh M\xE2y", fx: "flying-skull", hp: 880, atk: 64, exp: 390, gold: 210 }, { name: "B\u01B0\u1EDBm \u0110\u1ED9c Thung L\u0169ng", fx: "butterfly", hp: 820, atk: 62, exp: 365, gold: 195 }],
      boss: { name: "Th\u1EA1ch Qu\u1EF7 \u0110\u1ED3ng V\u0103n", fx: "eyeball", hp: 7500, atk: 135, exp: 4500, gold: 2600 }
    },
    {
      id: "langson",
      name: "L\u1EA1ng S\u01A1n",
      regionId: 2,
      minLevel: 30,
      x: 58,
      y: 12,
      landmark: "\u1EA2i Chi L\u0103ng  -  \u0110\u1ED9ng Tam Thanh",
      neighbors: ["bacninh", "quangninh", "thainguyen", "caobang"],
      monsters: [{ name: "Qu\u1EF7 Bi\xEAn \u1EA2i", fx: "ghost", hp: 1050, atk: 74, exp: 480, gold: 250 }, { name: "D\u01A1i Huy\u1EBFt \u0110\u1ED9ng", fx: "bat", hp: 980, atk: 76, exp: 460, gold: 240 }],
      boss: { name: "Ma T\u01B0\u1EDBng Chi L\u0103ng", fx: "flying-skull", hp: 9400, atk: 155, exp: 5800, gold: 3200 }
    },
    {
      id: "caobang",
      name: "Cao B\u1EB1ng",
      regionId: 2,
      minLevel: 32,
      x: 50,
      y: 6,
      landmark: "Th\xE1c B\u1EA3n Gi\u1ED1c  -  Hang P\xE1c B\xF3",
      neighbors: ["thainguyen", "tuyenquang", "langson"],
      monsters: [{ name: "Tinh Linh Th\xE1c B\u1EA1c", fx: "jellyfish", hp: 1250, atk: 84, exp: 570, gold: 290 }, { name: "Ng\u1EA1 Qu\u1EF7 V\xE1ch \u0110\xE1", fx: "flying-skull", hp: 1320, atk: 88, exp: 600, gold: 310 }],
      boss: { name: "B\u1EA1ch Long B\u1EA3n Gi\u1ED1c", fx: "wisp", hp: 11500, atk: 175, exp: 7e3, gold: 3800, jewel: 2 }
    },
    {
      id: "laocai",
      name: "L\xE0o Cai - Y\xEAn B\xE1i",
      regionId: 2,
      minLevel: 34,
      x: 31,
      y: 9,
      landmark: "\u0110\u1EC9nh Fansipan  -  Ru\u1ED9ng B\u1EADc Thang M\xF9 Cang Ch\u1EA3i",
      neighbors: ["tuyenquang", "laichau", "sonla"],
      monsters: [{ name: "B\u0103ng Tinh \u0110\u1EC9nh M\xE2y", fx: "wisp", hp: 1520, atk: 96, exp: 700, gold: 340 }, { name: "\xC1c Linh Tuy\u1EBFt S\u01A1n", fx: "ghost", hp: 1600, atk: 102, exp: 740, gold: 360 }],
      boss: { name: "\u0110\u1EA1i Ma Th\u1EA7n Fansipan", fx: "flying-skull", hp: 14500, atk: 200, exp: 8800, gold: 4500 }
    },
    {
      id: "sonla",
      name: "S\u01A1n La",
      regionId: 2,
      minLevel: 36,
      x: 28,
      y: 18,
      landmark: "Cao Nguy\xEAn M\u1ED9c Ch\xE2u  -  R\u1EEBng M\u01A1 Tuy\u1EBFt",
      neighbors: ["phutho", "laocai", "dienbien", "thanhhoa"],
      monsters: [{ name: "M\u1ED9c Tinh M\u1ED9c Ch\xE2u", fx: "slime", hp: 1800, atk: 112, exp: 840, gold: 400 }, { name: "D\u1EA1 Xoa S\u01B0\u01A1ng M\xF9", fx: "bat", hp: 1750, atk: 115, exp: 820, gold: 390 }],
      boss: { name: "B\u1EA1ch H\u1ED5 Cao Nguy\xEAn", fx: "eyeball", hp: 17500, atk: 225, exp: 10500, gold: 5200 }
    },
    {
      id: "dienbien",
      name: "\u0110i\u1EC7n Bi\xEAn",
      regionId: 2,
      minLevel: 38,
      x: 20,
      y: 14,
      landmark: "C\xE1nh \u0110\u1ED3ng M\u01B0\u1EDDng Thanh  -  \u0110\xE8o Pha \u0110in",
      neighbors: ["sonla", "laichau"],
      monsters: [{ name: "Chi\u1EBFn H\u1ED3n Pha \u0110in", fx: "ghost", hp: 2100, atk: 128, exp: 990, gold: 460 }, { name: "H\u1ECFa Di\u1EC7m Qu\xE1i", fx: "wisp", hp: 2050, atk: 132, exp: 970, gold: 450 }],
      boss: { name: "T\u01B0\u1EDBng Qu\xE2n B\u1EA5t T\u1EED", fx: "flying-skull", hp: 21e3, atk: 255, exp: 12800, gold: 6e3 }
    },
    {
      id: "laichau",
      name: "Lai Ch\xE2u",
      regionId: 2,
      minLevel: 40,
      x: 23,
      y: 7,
      landmark: "\u0110\u1EC9nh Pu Si Lung  -  \u0110\xE8o \xD4 Quy H\u1ED3",
      neighbors: ["laocai", "dienbien"],
      monsters: [{ name: "Phong Linh \xD4 Quy H\u1ED3", fx: "wisp", hp: 2450, atk: 145, exp: 1180, gold: 520 }, { name: "X\xE0 V\u01B0\u01A1ng \u0110\u1EC9nh N\xFAi", fx: "snake", hp: 2500, atk: 150, exp: 1220, gold: 540 }],
      boss: { name: "Phong Ma V\u01B0\u01A1ng", fx: "eyeball", hp: 25e3, atk: 285, exp: 15500, gold: 7e3 }
    },
    // === 3. BẮC TRUNG BỘ (5) ===
    {
      id: "thanhhoa",
      name: "Thanh H\xF3a",
      regionId: 3,
      minLevel: 41,
      x: 43,
      y: 31,
      landmark: "Th\xE0nh Nh\xE0 H\u1ED3  -  Su\u1ED1i C\xE1 Th\u1EA7n C\u1EA9m L\u01B0\u01A1ng",
      neighbors: ["ninhbinh", "phutho", "sonla", "nghean"],
      monsters: [{ name: "Binh \u0110o\xE0n \u0110\u1EA5t Nung", fx: "slime", hp: 2800, atk: 160, exp: 1350, gold: 590 }, { name: "H\u1ED3n \u0110\xE1 Th\xE0nh C\u1ED5", fx: "eyeball", hp: 2950, atk: 165, exp: 1420, gold: 620 }],
      boss: { name: "Th\u1EA1ch T\u01B0\u1EDBng Lam Kinh", fx: "flying-skull", hp: 29e3, atk: 315, exp: 18500, gold: 8e3 }
    },
    {
      id: "nghean",
      name: "Ngh\u1EC7 An",
      regionId: 3,
      minLevel: 44,
      x: 40,
      y: 38,
      landmark: "\u0110\u1EC9nh P\xF9 M\xE1t  -  \u0110\u1ED3i Ch\xE8 Thanh Ch\u01B0\u01A1ng",
      neighbors: ["thanhhoa", "hatinh"],
      monsters: [{ name: "Y\xEAu Lang P\xF9 M\xE1t", fx: "bat", hp: 3400, atk: 188, exp: 1680, gold: 700 }, { name: "Ma Tr\u01A1i \u0110\u1ED3i Gi\xF3", fx: "wisp", hp: 3300, atk: 182, exp: 1620, gold: 680 }],
      boss: { name: "H\u1EAFc B\xE1o \u0110\u1EA1i Ng\xE0n", fx: "ghost", hp: 35e3, atk: 360, exp: 23e3, gold: 9500 }
    },
    {
      id: "hatinh",
      name: "H\xE0 T\u0129nh",
      regionId: 3,
      minLevel: 47,
      x: 46,
      y: 43,
      landmark: "N\xFAi H\u1ED3ng L\u0129nh  -  H\u1ED3 K\u1EBB G\u1ED7",
      neighbors: ["nghean", "quangtri"],
      monsters: [{ name: "H\u1ECFa H\u1ED3 H\u1ED3ng L\u0129nh", fx: "wisp", hp: 4100, atk: 215, exp: 2050, gold: 820 }, { name: "L\u1EC7 Qu\u1EF7 K\u1EBB G\u1ED7", fx: "ghost", hp: 4200, atk: 220, exp: 2100, gold: 850 }],
      boss: { name: "Ph\u01B0\u1EE3ng Ho\xE0ng H\u1EAFc \xC1m", fx: "flying-skull", hp: 43e3, atk: 410, exp: 28500, gold: 11e3, jewel: 3 }
    },
    {
      id: "quangtri",
      name: "Qu\u1EA3ng Tr\u1ECB - Qu\u1EA3ng B\xECnh",
      regionId: 3,
      minLevel: 50,
      x: 52,
      y: 49,
      landmark: "Hang S\u01A1n \u0110o\xF2ng  -  Th\xE0nh C\u1ED5 Qu\u1EA3ng Tr\u1ECB",
      neighbors: ["hatinh", "hue"],
      monsters: [{ name: "D\u01A1i Kh\u1ED5ng L\u1ED3 S\u01A1n \u0110o\xF2ng", fx: "bat", hp: 5e3, atk: 250, exp: 2550, gold: 980 }, { name: "Nh\u0169 Th\u1EA1ch Tinh", fx: "eyeball", hp: 5200, atk: 258, exp: 2650, gold: 1020 }],
      boss: { name: "H\u1EAFc Long S\u01A1n \u0110o\xF2ng", fx: "flying-skull", hp: 54e3, atk: 470, exp: 36e3, gold: 13500 }
    },
    {
      id: "hue",
      name: "TP. Hu\u1EBF",
      regionId: 3,
      minLevel: 53,
      x: 59,
      y: 54,
      landmark: "C\u1ED1 \u0110\xF4 Ho\xE0ng Th\xE0nh  -  S\xF4ng H\u01B0\u01A1ng Huy\u1EC1n B\xED",
      neighbors: ["quangtri", "danang"],
      monsters: [{ name: "Ma Tr\u01A1i Ho\xE0ng Th\xE0nh", fx: "wisp", hp: 6e3, atk: 290, exp: 3100, gold: 1150 }, { name: "C\u1EA5m V\u1EC7 H\u1ED3n Ma", fx: "ghost", hp: 6300, atk: 300, exp: 3250, gold: 1200 }],
      boss: { name: "Ho\xE0ng \u0110\u1EBF B\xF3ng \u0110\xEAm", fx: "flying-skull", hp: 66e3, atk: 540, exp: 45e3, gold: 16500 }
    },
    // === 4. DUYÊN HẢI & TÂY NGUYÊN (6) ===
    {
      id: "danang",
      name: "\u0110\xE0 N\u1EB5ng - Qu\u1EA3ng Nam",
      regionId: 4,
      minLevel: 56,
      x: 66,
      y: 59,
      landmark: "Th\u01B0 Vi\u1EC7n Ng\u0169 H\xE0nh S\u01A1n  -  Ph\u1ED1 C\u1ED5 H\u1ED9i An",
      neighbors: ["hue", "quangngai"],
      monsters: [{ name: "Th\u1EA1ch H\u1EA7u Ng\u0169 H\xE0nh", fx: "slime", hp: 7400, atk: 340, exp: 3900, gold: 1400 }, { name: "\u0110\xE8n L\u1ED3ng Y\xEAu Qu\xE1i", fx: "wisp", hp: 7200, atk: 335, exp: 3800, gold: 1360 }],
      boss: { name: "K\u1EF3 L\xE2n Ng\u0169 H\xE0nh", fx: "eyeball", hp: 82e3, atk: 620, exp: 56e3, gold: 2e4 }
    },
    {
      id: "quangngai",
      name: "Qu\u1EA3ng Ng\xE3i - Kon Tum",
      regionId: 4,
      minLevel: 60,
      x: 64,
      y: 65,
      landmark: "\u0110\u1EC9nh Ng\u1ECDc Linh  -  \u0110\u1EA3o L\xFD S\u01A1n",
      neighbors: ["danang", "gialai"],
      monsters: [{ name: "S\xE2m Tinh Ng\u1ECDc Linh", fx: "slime", hp: 9200, atk: 400, exp: 4900, gold: 1700 }, { name: "H\u1EA3i Y\xEAu L\xFD S\u01A1n", fx: "jellyfish", hp: 9500, atk: 410, exp: 5100, gold: 1760 }],
      boss: { name: "Th\u1EA7n R\u1EEBng Ng\u1ECDc Linh", fx: "ghost", hp: 105e3, atk: 730, exp: 72e3, gold: 25e3 }
    },
    {
      id: "gialai",
      name: "Gia Lai - B\xECnh \u0110\u1ECBnh",
      regionId: 4,
      minLevel: 64,
      x: 67,
      y: 71,
      landmark: "N\xFAi L\u1EEDa Ch\u01B0 \u0110\u0103ng Ya  -  Th\xE1p Ch\u0103m \u0110\u1ED3 B\xE0n",
      neighbors: ["quangngai", "daklak"],
      monsters: [{ name: "Ng\u01B0\u1EDDi \u0110\xE1 Bazan", fx: "eyeball", hp: 11500, atk: 475, exp: 6200, gold: 2100 }, { name: "H\u1ECFa H\u1ED3 Ch\xEDn \u0110u\xF4i", fx: "wisp", hp: 12e3, atk: 495, exp: 6500, gold: 2200 }],
      boss: { name: "Th\u1EA7n L\u1EEDa Ch\u01B0 \u0110\u0103ng Ya", fx: "flying-skull", hp: 135e3, atk: 860, exp: 92e3, gold: 32e3, jewel: 4 }
    },
    {
      id: "daklak",
      name: "\u0110\u1EAFk L\u1EAFk - Ph\xFA Y\xEAn",
      regionId: 4,
      minLevel: 68,
      x: 62,
      y: 76,
      landmark: "Th\xE1c Dray Nur  -  G\xE0nh \u0110\xE1 \u0110\u0129a",
      neighbors: ["gialai", "khanhhoa", "lamdong"],
      monsters: [{ name: "Voi Ma Ph\xE1p B\u1EA3n \u0110\xF4n", fx: "slime", hp: 14500, atk: 570, exp: 7900, gold: 2600 }, { name: "H\u1EAFc \u0110i\u1EC7p Dray Nur", fx: "butterfly", hp: 14e3, atk: 560, exp: 7700, gold: 2500 }],
      boss: { name: "T\xF9 Tr\u01B0\u1EDDng B\xF3ng T\u1ED1i", fx: "ghost", hp: 17e4, atk: 1020, exp: 118e3, gold: 4e4 }
    },
    {
      id: "khanhhoa",
      name: "Kh\xE1nh H\xF2a - Ninh Thu\u1EADn",
      regionId: 4,
      minLevel: 71,
      x: 71,
      y: 80,
      landmark: "Th\xE1p P\xF4 Klong Garai  -  V\u1ECBnh Nha Trang",
      neighbors: ["daklak", "lamdong"],
      monsters: [{ name: "X\xE1c \u01AF\u1EDBp Th\xE1p Ch\xE0m", fx: "ghost", hp: 17500, atk: 670, exp: 9600, gold: 3100 }, { name: "Th\u1EE7y T\u1ED9c Nha Trang", fx: "jellyfish", hp: 18e3, atk: 690, exp: 9900, gold: 3200 }],
      boss: { name: "Long V\u01B0\u01A1ng Bi\u1EC3n \u0110\xF4ng", fx: "flying-skull", hp: 21e4, atk: 1200, exp: 148e3, gold: 48e3 }
    },
    {
      id: "lamdong",
      name: "L\xE2m \u0110\u1ED3ng - \u0110\u1EAFk N\xF4ng - B\xECnh Thu\u1EADn",
      regionId: 4,
      minLevel: 74,
      x: 61,
      y: 83,
      landmark: "\u0110\u1EC9nh Langbiang  -  \u0110\u1ED3i C\xE1t Bay M\u0169i N\xE9",
      neighbors: ["daklak", "khanhhoa", "dongnai"],
      monsters: [{ name: "Ma S\u01B0\u01A1ng Langbiang", fx: "ghost", hp: 21500, atk: 780, exp: 12e3, gold: 3700 }, { name: "Sa M\u1EA1c Th\u1EA7n Th\xFA", fx: "snake", hp: 22e3, atk: 800, exp: 12400, gold: 3850 }],
      boss: { name: "N\u1EEF Ho\xE0ng S\u01B0\u01A1ng M\xF9", fx: "wisp", hp: 26e4, atk: 1420, exp: 185e3, gold: 58e3 }
    },
    // === 5. ĐÔNG NAM BỘ MA PHÁP (3) ===
    {
      id: "dongnai",
      name: "\u0110\u1ED3ng Nai - B\xECnh Ph\u01B0\u1EDBc",
      regionId: 5,
      minLevel: 76,
      x: 54,
      y: 84,
      landmark: "V\u01B0\u1EDDn Qu\u1ED1c Gia C\xE1t Ti\xEAn  -  N\xFAi Ch\u1EE9a Chan",
      neighbors: ["lamdong", "tayninh", "hcm"],
      monsters: [{ name: "C\u01A1 Gi\u1EDBi Ma Ph\xE1p", fx: "eyeball", hp: 26e3, atk: 910, exp: 14800, gold: 4500 }, { name: "Qu\u1EF7 R\u1EEBng C\xE1t Ti\xEAn", fx: "bat", hp: 25500, atk: 890, exp: 14400, gold: 4400 }],
      boss: { name: "Golem Ma L\u1EF1c", fx: "flying-skull", hp: 32e4, atk: 1680, exp: 23e4, gold: 7e4 }
    },
    {
      id: "tayninh",
      name: "T\xE2y Ninh - Long An",
      regionId: 5,
      minLevel: 82,
      x: 43,
      y: 84,
      landmark: "N\xFAi B\xE0 \u0110en  -  \u0110\u1ED3ng Th\xE1p M\u01B0\u1EDDi B\u1EAFc",
      neighbors: ["dongnai", "hcm", "dongthap"],
      monsters: [{ name: "Qu\u1EF7 H\xFAt H\u1ED3n", fx: "ghost", hp: 35e3, atk: 1180, exp: 20500, gold: 5800 }, { name: "H\u1EAFc Linh \u0110\u1EC9nh V\xE2n S\u01A1n", fx: "wisp", hp: 36e3, atk: 1220, exp: 21200, gold: 6e3 }],
      boss: { name: "H\u1EAFc \u0110\u1EBF B\xE0 \u0110en", fx: "eyeball", hp: 44e4, atk: 2150, exp: 32e4, gold: 95e3, jewel: 5 }
    },
    {
      id: "hcm",
      name: "TP. HCM - B\xECnh D\u01B0\u01A1ng - BRVT",
      regionId: 5,
      minLevel: 88,
      x: 50,
      y: 88,
      landmark: "\u0110\u1EA1i \u0110\xF4 Th\u1ECB Ph\xF9 Th\u1EE7y S\xE0i G\xF2n  -  B\u1EBFn B\u1EA1ch \u0110\u1EB1ng",
      neighbors: ["dongnai", "tayninh", "dongthap", "vinhlong"],
      monsters: [{ name: "Ph\xF9 Th\u1EE7y H\u1EAFc \xC1m \u0110\xF4 Th\u1ECB", fx: "ghost", hp: 48e3, atk: 1550, exp: 29e3, gold: 7800 }, { name: "H\u1ED3n M\xE1y H\u01A1i N\u01B0\u1EDBc", fx: "eyeball", hp: 5e4, atk: 1620, exp: 30500, gold: 8200 }],
      boss: { name: "\u0110\u1EA1i Ph\xE1p S\u01B0 Ph\u1EA3n \u0110\u1ED3", fx: "flying-skull", hp: 62e4, atk: 2800, exp: 46e4, gold: 13e4 }
    },
    // === 6. TÂY NAM BỘ SÔNG NƯỚC (5) ===
    {
      id: "dongthap",
      name: "\u0110\u1ED3ng Th\xE1p - Ti\u1EC1n Giang",
      regionId: 6,
      minLevel: 96,
      x: 42,
      y: 90,
      landmark: "\u0110\u1EA7m L\u1EA7y Tr\xE0m Chim  -  V\u01B0\u1EDDn Sen H\u1ED3ng",
      neighbors: ["tayninh", "hcm", "vinhlong", "cantho", "angiang"],
      monsters: [{ name: "H\u1EA1c Tinh \u0110\u1EA7m L\u1EA7y", fx: "bat", hp: 68e3, atk: 2100, exp: 42e3, gold: 10500 }, { name: "\u0110\u1ED9c X\xE0 \u0110\u1ED3ng Th\xE1p", fx: "snake", hp: 71e3, atk: 2200, exp: 44e3, gold: 11e3 }],
      boss: { name: "Ch\xFAa \u0110\u1EA7m Tr\xE0m Chim", fx: "jellyfish", hp: 9e5, atk: 3800, exp: 68e4, gold: 185e3 }
    },
    {
      id: "vinhlong",
      name: "V\u0129nh Long - B\u1EBFn Tre - Tr\xE0 Vinh",
      regionId: 6,
      minLevel: 102,
      x: 49,
      y: 93,
      landmark: "X\u1EE9 D\u1EEBa C\u1ED5 T\u1EF1  -  C\xF9 Lao An B\xECnh",
      neighbors: ["hcm", "dongthap", "cantho"],
      monsters: [{ name: "M\u1ED9c Qu\u1EF7 D\u1EEBa Xanh", fx: "slime", hp: 88e3, atk: 2650, exp: 56e3, gold: 13500 }, { name: "Th\u1EE7y Linh C\u1EEDu Long", fx: "jellyfish", hp: 92e3, atk: 2780, exp: 59e3, gold: 14200 }],
      boss: { name: "C\u1EEDu \u0110\u1EA7u X\xE0", fx: "snake", hp: 125e4, atk: 4900, exp: 92e4, gold: 24e4 }
    },
    {
      id: "cantho",
      name: "C\u1EA7n Th\u01A1 - S\xF3c Tr\u0103ng - H\u1EADu Giang",
      regionId: 6,
      minLevel: 108,
      x: 41,
      y: 94,
      landmark: "Ch\u1EE3 N\u1ED5i \u0110\xE8n L\u1ED3ng C\xE1i R\u0103ng  -  Ch\xF9a D\u01A1i",
      neighbors: ["dongthap", "vinhlong", "angiang", "camau"],
      monsters: [{ name: "Ma \u0110\xE8n Ch\u1EE3 N\u1ED5i", fx: "wisp", hp: 115e3, atk: 3400, exp: 75e3, gold: 17500 }, { name: "Huy\u1EBFt B\u1EE9c Ch\xF9a D\u01A1i", fx: "bat", hp: 12e4, atk: 3550, exp: 78e3, gold: 18200 }],
      boss: { name: "Thu\u1ED3ng Lu\u1ED3ng S\xF4ng H\u1EADu", fx: "jellyfish", hp: 17e5, atk: 6200, exp: 128e4, gold: 32e4, jewel: 6 }
    },
    {
      id: "angiang",
      name: "An Giang - Ki\xEAn Giang",
      regionId: 6,
      minLevel: 114,
      x: 32,
      y: 91,
      landmark: "Th\u1EA5t S\u01A1n Huy\u1EC1n B\xED  -  \u0110\u1EA3o Ng\u1ECDc Ph\xFA Qu\u1ED1c",
      neighbors: ["dongthap", "cantho", "camau"],
      monsters: [{ name: "Th\u1EA5t S\u01A1n Y\xEAu T\u0103ng", fx: "ghost", hp: 15e4, atk: 4300, exp: 98e3, gold: 22500 }, { name: "H\u1EA3i Long Ph\xFA Qu\u1ED1c", fx: "flying-skull", hp: 158e3, atk: 4500, exp: 104e3, gold: 24e3 }],
      boss: { name: "Thi\xEAn H\u1ED5 Th\u1EA5t S\u01A1n", fx: "eyeball", hp: 23e5, atk: 7800, exp: 175e4, gold: 42e4 }
    },
    {
      id: "camau",
      name: "C\xE0 Mau - B\u1EA1c Li\xEAu",
      regionId: 6,
      minLevel: 120,
      x: 37,
      y: 98,
      landmark: "\u0110\u1EA5t M\u0169i T\u1EADn C\xF9ng  -  R\u1EEBng Tr\xE0m U Minh",
      neighbors: ["cantho", "angiang"],
      monsters: [{ name: "Thu\u1ED3ng Lu\u1ED3ng \u0110en", fx: "snake", hp: 2e5, atk: 5600, exp: 135e3, gold: 3e4 }, { name: "\xC1c Ma U Minh", fx: "flying-skull", hp: 215e3, atk: 5900, exp: 145e3, gold: 32e3 }],
      boss: { name: "Ma V\u01B0\u01A1ng H\u1EAFc \xC1m Th\xF4n Thi\xEAn", fx: "flying-skull", hp: 35e5, atk: 10500, exp: 3e6, gold: 75e4 }
    }
  ];
  for (const province of PROVINCES) {
    const visual = provinceVisual(province.id);
    province.previousName = province.name;
    province.name = visual.name;
    province.landmark = visual.landmark;
    Object.assign(province, destinationPoint(province.id));
  }
  var FARM_MAP = { id: "trangtrai", name: "Trang Tr\u1EA1i Linh Th\u1EA3o", regionId: 1, minLevel: 1, landmark: "V\u01B0\u1EDDn ri\xEAng \xB7 khu v\u1EF1c an to\xE0n", neighbors: ["hanoi"], isFarm: true, monsters: [], boss: {} };
  var WORLD_MAPS = Object.freeze([...PROVINCES, FARM_MAP]);
  function getProvince(id) {
    if (id === FARM_MAP.id) return FARM_MAP;
    return PROVINCES.find((p) => p.id === id) || PROVINCES[0];
  }
  function getRegion(regionId) {
    return REGIONS.find((r) => r.id === regionId) || REGIONS[0];
  }

  // js/villageNPCs.js
  var VILLAGERS = [{ name: "M\u1ED9c An", role: "Th\u01B0\u01A1ng nh\xE2n", menu: "shop" }, { name: "H\u1EA3i Du", role: "D\u1EABn \u0111\u01B0\u1EDDng", menu: "map" }, { name: "R\xEAu Nh\u1ECF", role: "L\xE0m v\u01B0\u1EDDn", menu: "farm" }, { name: "Minh Th\u01B0", role: "B\u1EA3n \u0111\u1ED3", menu: "map" }, { name: "B\xE0 Di\u1EC7p", role: "D\u01B0\u1EE3c s\u01B0", menu: "shop" }, { name: "H\u1ED3ng Luy\u1EC7n", role: "Th\u1EE3 r\xE8n", menu: "forge" }, { name: "T\u1EED V\xE2n", role: "Th\u1EA7y luy\u1EC7n", menu: "disciple" }, { name: "Lam Chi", role: "Ng\u01B0\u1EDDi h\u01B0\u1EDBng d\u1EABn", menu: "stats" }];
  var HUB_MAPS = Object.freeze(["hanoi", "danang", "hcm", "quangtri"]);
  var NPC_PLACEMENTS = { hanoi: [0, 1, 2], danang: [5, 7], hcm: [0, 4, 6], quangtri: [3, 5, 6], trangtrai: [2] };
  function villagersFor(world2) {
    const id = world2.province?.id, ids = NPC_PLACEMENTS[id] || [], list = ids.map((index, i) => ({ ...VILLAGERS[index], index, x: 445 + i * 180, y: 232 }));
    if (HUB_MAPS.includes(id)) list.push({ name: { hanoi: "An B\xECnh", danang: "H\u1EA3i An", hcm: "Gia An", quangtri: "Th\xE0nh An" }[id], role: "Tr\u01B0\u1EDFng l\xE0ng \xB7 Nhi\u1EC7m v\u1EE5 & h\u1ED3i sinh", menu: "residence", index: 7, x: 220, y: 232 });
    return list;
  }

  // js/provinceQuests96.js
  function recordProvinceKill96(state2, provinceId, boss = false) {
    if (!PROVINCES.some((p) => p.id === provinceId)) return;
    state2.provinceKills96 ??= {};
    state2.provinceBossKills96 ??= {};
    state2.provinceKills96[provinceId] = (state2.provinceKills96[provinceId] || 0) + 1;
    if (boss) state2.provinceBossKills96[provinceId] = (state2.provinceBossKills96[provinceId] || 0) + 1;
  }
  var PROVINCE_QUESTS96 = [...PROVINCES].sort((a, b) => a.minLevel - b.minLevel).flatMap((p) => {
    const base = { provinceId: p.id, minLevel: p.minLevel, landmark: p.landmark };
    const survey = { ...base, id: `province-${p.id}-survey`, name: `Kh\xE1m ph\xE1 ${p.landmark.split("  -  ")[0]}`, kind: "survey", goal: 1, metric: (s) => Number((s.visitedProvinces || []).includes(p.id)), hint: `\u0110\u1EBFn ${p.name}: ${p.landmark}. Y\xEAu c\u1EA7u Lv.${p.minLevel}.`, gold: 300 + p.minLevel * 25, xp: 300 };
    if (HUB_MAPS.includes(p.id)) return [survey];
    return [
      survey,
      { ...base, id: `province-${p.id}-hunt`, name: `B\u1EA3o v\u1EC7 ${p.landmark.split("  -  ")[0]}`, kind: "hunt", goal: 8, metric: (s) => s.provinceKills96?.[p.id] || 0, hint: `H\u1EA1 8 qu\xE1i t\u1EA1i ${p.name} sau khi nh\u1EADn nhi\u1EC7m v\u1EE5: ${p.monsters.map((m) => m.name).join(", ")}.`, gold: 600 + p.minLevel * 45, xp: 600 },
      { ...base, id: `province-${p.id}-boss`, name: `Th\u1EE7 l\u0129nh ${p.name}`, kind: "boss", goal: 1, metric: (s) => s.provinceBossKills96?.[p.id] || 0, hint: `\u0110\xE1nh b\u1EA1i ${p.boss.name} t\u1EA1i ${p.landmark} sau khi nh\u1EADn nhi\u1EC7m v\u1EE5.`, gold: 1200 + p.minLevel * 80, xp: 1200 }
    ];
  });

  // js/quests.js
  var STARTER_QUESTS = [
    { id: "explore", name: "B\u01B0\u1EDBc ch\xE2n \u0111\u1EA7u ti\xEAn", goal: 2, metric: (s) => new Set(s.visitedProvinces || []).size, hint: "B\u1EA5m \u0111\xE1 d\u1ECBch chuy\u1EC3n, ch\u1ECDn m\u1ED9t map \u0111\u1EE7 c\u1EA5p r\u1ED3i d\u1ECBch chuy\u1EC3n \u0111\u1EC3 kh\xE1m ph\xE1.", gold: 300, xp: 100 },
    { id: "hunt", name: "R\xE8n luy\u1EC7n linh l\u1EF1c", goal: 10, metric: (s) => s.kills || 0, hint: "R\u1EDDi map ch\xEDnh, \u0111\xE1nh b\u1EA1i 10 qu\xE1i v\u1EADt.", gold: 700, xp: 300 },
    { id: "boss", name: "Th\u1EED th\xE1ch th\u1EE7 l\u0129nh", goal: 1, metric: (s) => s.bossKills || 0, hint: "T\xECm v\xE0 \u0111\xE1nh b\u1EA1i m\u1ED9t boss ngo\xE0i map ch\xEDnh.", gold: 1200, xp: 800 },
    { id: "farm-harvest", name: "Qu\u1EA3 qu\u1EF7 \u0111\u1EA7u m\xF9a", goal: 1, metric: (s) => s.farm?.devilTree?.totalHarvests || 0, hint: "\u0110\u1EBFn Trang Tr\u1EA1i, thu ho\u1EA1ch c\xE2y qu\u1EF7 khi c\xF3 qu\u1EA3.", gold: 150, xp: 150 },
    { id: "farm-fruit", name: "H\u1ED3i ph\u1EE5c linh l\u1EF1c", goal: 1, metric: (s) => s.devilFruitUsed || 0, hint: "M\u1EDF Trang b\u1ECB \u2192 H\xE0nh trang, d\xF9ng m\u1ED9t qu\u1EA3 qu\u1EF7 \u0111\u1EC3 h\u1ED3i HP/MP.", gold: 150, xp: 200 },
    { id: "equipment", name: "Trang b\u1ECB chi\u1EBFn l\u1EE3i ph\u1EA9m", goal: 1, metric: (s) => Object.values(s.wornGear || {}).filter(Boolean).length, hint: "Nh\u1EB7t trang b\u1ECB t\u1EEB qu\xE1i v\xE0 m\u1EB7c trong H\xE0nh trang.", gold: 200, xp: 250 }
  ];
  function questXp94(q, level) {
    const lv = Math.max(1, Math.min(120, Math.floor(Number(q.minLevel || level) || 1))), normal = mapMonsterProfile({}, { fx: "flying-skull" }, lv).exp;
    if (q.id === "hunt" || q.kind === "hunt") return Math.max(q.xp, normal * q.goal * 2);
    if (q.id === "boss" || q.kind === "boss") return Math.max(q.xp, mapBossProfile({ minLevel: lv, boss: { fx: "flying-skull" } }).exp * 2);
    const share = { explore: 0.75, "farm-harvest": 0.6, "farm-fruit": 0.5, equipment: 0.75 }[q.id] || 0.5;
    return Math.max(q.xp, Math.ceil(heroXpCurve(lv) * share));
  }
  function currentQuest(state2) {
    state2.questClaims ??= [];
    const all = [...STARTER_QUESTS, ...PROVINCE_QUESTS96], remaining = all.filter((q2) => !state2.questClaims.includes(q2.id));
    const q = remaining.find((q2) => q2.id === state2.acceptedQuestId) || remaining[0];
    if (!q) return null;
    const accepted = state2.acceptedQuestId === q.id;
    if (accepted && state2.questReward94?.id !== q.id) state2.questReward94 = { id: q.id, level: state2.level, xp: questXp94(q, state2.level), baseline: q.kind && q.kind !== "survey" ? q.metric(state2) : 0 };
    const progress = Math.max(0, Math.min(q.goal, q.metric(state2) - (accepted ? state2.questReward94.baseline || 0 : q.kind && q.kind !== "survey" ? q.metric(state2) : 0)));
    return { ...q, xp: accepted ? state2.questReward94.xp : questXp94(q, Math.max(state2.level, q.minLevel || 1)), progress, ready: progress >= q.goal, locked: state2.level < (q.minLevel || 1) };
  }
  function acceptQuest(state2) {
    const q = currentQuest(state2);
    if (!q || q.locked) return null;
    if (state2.acceptedQuestId !== q.id) {
      state2.acceptedQuestId = q.id;
      state2.questReward94 = { id: q.id, level: state2.level, xp: q.xp, baseline: q.kind && q.kind !== "survey" ? q.metric(state2) : 0 };
    }
    return currentQuest(state2);
  }
  function claimQuest(state2) {
    const q = currentQuest(state2);
    if (!q?.ready || state2.acceptedQuestId !== q.id) return null;
    state2.acceptedQuestId = null;
    state2.questReward94 = null;
    state2.inventory.potionsHp = (state2.inventory.potionsHp || 0) + 2;
    state2.inventory.potionsMp = (state2.inventory.potionsMp || 0) + 2;
    state2.questClaims.push(q.id);
    state2.gold += q.gold;
    return q;
  }

  // js/questNavigation89.js
  function questRoute89(s, province) {
    const q = currentQuest(s);
    if (!q) return null;
    const base = { questId: q.id };
    if (q.locked) return { ...base, kind: "blocked" };
    if (s.acceptedQuestId !== q.id) return { ...base, kind: "accept", map: HUB_MAPS.includes(province.id) ? province.id : "hanoi", x: 220 };
    if (q.ready) return { ...base, kind: "reward" };
    if (q.provinceId) return { ...base, kind: q.kind === "survey" ? "travel" : q.kind, map: q.provinceId, x: q.kind === "boss" ? 1560 : 520 };
    if (q.id === "farm-fruit") return { ...base, kind: "inventory", filter: "recovery" };
    if (q.id === "equipment" && s.gearBag?.length) return { ...base, kind: "inventory", filter: "gear" };
    if (q.id === "farm-harvest") return { ...base, kind: "harvest", map: "trangtrai", x: 1e3 };
    if (q.id === "explore") {
      const target2 = [FARM_MAP, ...PROVINCES].find((p) => p.minLevel <= s.level && !s.visitedProvinces.includes(p.id));
      return target2 ? { ...base, kind: "travel", map: target2.id, x: 840 } : null;
    }
    const candidates = PROVINCES.filter((p) => !HUB_MAPS.includes(p.id) && p.minLevel <= s.level && (q.id !== "boss" || s.level <= p.minLevel + 5));
    const target = candidates.find((p) => p.id === province.id) || candidates.sort((a, b) => Math.abs(a.minLevel - s.level) - Math.abs(b.minLevel - s.level))[0];
    return target ? { ...base, kind: q.id === "boss" ? "boss" : "hunt", map: target.id, x: q.id === "boss" ? 1560 : 520 } : { ...base, kind: "blocked" };
  }

  // js/questAuto105.js
  function questAutoPlan105(s, province) {
    let q = currentQuest(s);
    if (!q || q.locked) return { quest: q, route: null, mode: 0 };
    if (s.acceptedQuestId !== q.id) q = acceptQuest(s);
    const route = questRoute89(s, province);
    if (route?.kind === "blocked") return { quest: q, route, mode: 0 };
    return { quest: q, route, mode: route?.kind === "boss" ? 2 : 1 };
  }

  // js/featureDock103.js
  var HUD_FEATURES103 = [["btn-open-inventory", "Nh\xE2n v\u1EADt"], ["btn-community", "H\xF2m th\u01B0"], ["btn-attendance69", "\u0110i\u1EC3m danh"], ["btn-open-quest-journal", "Nhi\u1EC7m v\u1EE5"], ["btn-rank69", "X\u1EBFp h\u1EA1ng"], ["btn-open-farm", "Trang tr\u1EA1i"], ["btn-item-shop", "C\u1EEDa h\xE0ng"], ["btn-open-settings90", "C\xE0i \u0111\u1EB7t"]];
  function installFeatureDock103() {
    const parent = document.querySelector(".hud-right-col"), menu = document.querySelector(".quick-menu");
    if (!parent || !menu) return;
    const dock = document.createElement("nav");
    dock.className = "feature103-dock";
    dock.setAttribute("aria-label", "Ch\u1EE9c n\u0103ng nhanh");
    parent.append(dock);
    const entries = HUD_FEATURES103.map(([id, label]) => {
      const button = document.getElementById(id);
      if (!button) return null;
      const home = document.createComment("home:" + id);
      button.before(home);
      button.classList.remove("hud-attendance102");
      const span = button.querySelector(":scope>span");
      const full = span?.textContent || label;
      button.title = full;
      button.setAttribute("aria-label", full);
      return { button, home, span, label, full };
    }).filter(Boolean);
    const layout = () => {
      const portrait = innerWidth < 601, limit = portrait ? 4 : innerWidth < 760 && innerHeight < 481 ? 2 : innerWidth >= 1100 && innerHeight >= 650 ? 8 : 4;
      for (const [i, e] of entries.entries()) {
        const visible = i < limit;
        if (visible) dock.append(e.button);
        else e.home.after(e.button);
        e.button.classList.toggle("feature103-action", visible);
        e.button.classList.toggle("q-btn", !visible);
        if (e.span) e.span.textContent = visible ? e.label : e.full;
      }
      for (const group of menu.querySelectorAll(".menu98-group")) group.hidden = !group.querySelector("button");
      const anchor = portrait ? document.querySelector(".vex-world-feed") : document.getElementById("btn-menu-tray"), r = anchor.getBoundingClientRect(), p = parent.getBoundingClientRect();
      dock.style.top = Math.round(r.bottom - p.top + 10) + "px";
      dock.dataset.visible = String(limit);
    };
    let frame;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(layout);
    };
    window.addEventListener("resize", schedule);
    new ResizeObserver(schedule).observe(document.getElementById("viewport-stage"));
    layout();
  }

  // js/teleport88.js
  var teleportStoneX88 = (province) => province?.isFarm || province?.id === "trangtrai" ? 840 : 960;
  function teleportDestination88(s, id) {
    const p = [...PROVINCES, FARM_MAP].find((p2) => p2.id === id);
    return p && s.level >= p.minLevel ? p : null;
  }
  function stoneScreenRect88(view, camX, province) {
    const scale = Math.max(view.width / 640, view.height / 360), ox = (view.width - 640 * scale) / 2, oy = (view.height - 360 * scale) / 2;
    return { x: view.left + ox + (teleportStoneX88(province) - camX - 21) * scale, y: view.top + oy + (308 - 52 * 372 / 384) * scale, width: 42 * scale, height: 52 * scale };
  }
  var disposeStone88;
  function installTeleportStone88(s, world2, ui2, renderer2) {
    disposeStone88?.();
    const canvas = document.getElementById("game-canvas"), hit = document.createElement("button");
    let view = canvas.getBoundingClientRect();
    const observer = new ResizeObserver(() => view = canvas.getBoundingClientRect());
    observer.observe(canvas);
    hit.id = "teleport-stone-hit";
    hit.type = "button";
    hit.setAttribute("aria-label", "\u0110\xE1 d\u1ECBch chuy\u1EC3n: ch\u1ECDn v\xE0 l\u01B0u b\u1EA3n \u0111\u1ED3");
    hit.title = "\u0110\xE1 d\u1ECBch chuy\u1EC3n \xB7 Ch\u1ECDn map & l\u01B0u \u0111i\u1EC3m h\u1ED3i sinh";
    hit.onclick = () => {
      ui2.selectedMap88 = world2.province.id;
      ui2.openModal("map", s, world2);
    };
    document.getElementById("viewport-stage").append(hit);
    function update() {
      const r = stoneScreenRect88(view, renderer2.camX || 0, world2.province);
      hit.hidden = !!ui2.activeModal || r.x + r.width < view.left || r.x > view.right || r.y > view.bottom;
      hit.style.transform = `translate3d(${r.x}px,${r.y}px,0)`;
      hit.style.width = r.width + "px";
      hit.style.height = r.height + "px";
    }
    disposeStone88 = () => {
      observer.disconnect();
      hit.remove();
    };
    update();
    return { update };
  }

  // js/respawn.js
  function respawnPoint(state2) {
    const p = state2.respawnPoint;
    if (p?.kind === "stone") {
      const map = teleportDestination88(state2, p.provinceId);
      if (map) return { provinceId: map.id, x: teleportStoneX88(map), y: 232 };
    }
    return p && HUB_MAPS.includes(p.provinceId) ? { provinceId: p.provinceId, x: 220, y: 232 } : { provinceId: "hanoi", x: 220, y: 232 };
  }
  function saveRespawnPoint(state2, provinceId) {
    if (!HUB_MAPS.includes(provinceId)) return false;
    state2.respawnPoint = { provinceId, x: 220, y: 232 };
    return true;
  }
  function saveStoneRespawn88(state2, id) {
    const map = teleportDestination88(state2, id);
    if (!map || state2.provinceId !== id) return false;
    state2.respawnPoint = { provinceId: id, kind: "stone" };
    return true;
  }

  // js/heroProgression.js
  function migrateHeroPotential(s) {
    if (s.potentialVersion === 62) return;
    s.statPoints ??= 0;
    if (s.potentialVersion === 55) {
      for (const key2 of ["STR", "AGI", "VIT", "INT", "SPI"]) {
        const old = Math.max(0, s.stats[key2] || 0);
        s.stats[key2] = Math.min(99, old);
        s.statPoints += old - s.stats[key2];
      }
    } else {
      s.stats = { STR: 0, AGI: 0, VIT: 0, INT: 0, SPI: 0 };
      s.statPoints = Math.max(0, (s.level - 1) * 3);
    }
    s.potentialVersion = 62;
  }
  function racialBase(s) {
    return baseHeroStats102(s.level, s.heroRace);
  }

  // js/petProgression.js
  var PET_MAX_LEVEL = 9;
  var petXpForNext = (level) => Math.ceil(6e3 * Math.pow(level, 3));
  var REWARDS = ["exp", "hp", "mp", "damage", "crit", "gold"];
  function ensurePet(p) {
    if (p.id === "meo_den" && p.name === "M\xE8o \u0110en Ti\xEAn Tri") p.name = "\u0110\u1ED1m L\u1EEDa Ti\xEAn Tri";
    if (p.id === "linh_cau" && p.name === "Linh C\u1EA9u Canh Tr\u01B0\u1EDDn") p.name = "H\u1ED9 V\u1EC7 T\xED Hon";
    p.level = Math.max(1, Math.min(9, Math.floor(p.level || 1)));
    p.exp = Math.max(0, Number(p.exp) || 0);
    p.bonusRolls ??= [];
    return p;
  }
  function petPickupRadius(p) {
    return p ? 80 + (ensurePet(p).level - 1) * 22 : 0;
  }
  function grantPetXP(p, amount, rng = Math.random) {
    if (!p) return 0;
    ensurePet(p);
    if (p.level === 9) {
      p.exp = 0;
      return 0;
    }
    p.exp += Math.max(0, Math.floor(amount));
    let levels = 0;
    while (p.level < 9 && p.exp >= petXpForNext(p.level)) {
      p.exp -= petXpForNext(p.level);
      p.level++;
      levels++;
      p.bonusRolls.push({ level: p.level, stat: REWARDS[Math.min(5, Math.floor(rng() * 6))], value: 0.02 });
    }
    if (p.level === 9) p.exp = 0;
    return levels;
  }
  function petBonuses(p) {
    const b = { exp: 0, hp: 0, mp: 0, damage: 0, crit: 0, gold: 0 };
    if (p) {
      for (const r of ensurePet(p).bonusRolls) if (r.stat in b) b[r.stat] += r.value;
    }
    return b;
  }
  function magnetLoot(dt, state2, world2, player2, companions, collect) {
    const pet = state2.pets?.find((p) => p.uid === state2.activePetUid);
    const radius = petPickupRadius(pet);
    for (const drop of [...world2.drops]) {
      const closePet = pet && Math.hypot(drop.x - player2.x, drop.y - player2.y) < radius;
      const closeDisc = companions.some((a) => a.enabled && Math.hypot(drop.x - a.x, drop.y - a.y) < 145);
      if (closePet || closeDisc) drop.magnetized = true;
      if (!drop.magnetized) continue;
      const dx = player2.x - drop.x, dy = player2.y - 12 - drop.y, d = Math.hypot(dx, dy), step = Math.min(d, dt * (260 + d * 3));
      if (d < 15) {
        collect(drop);
        continue;
      }
      drop.x += dx / d * step;
      drop.y += dy / d * step;
      drop.vx = 0;
      drop.vy = 0;
    }
  }

  // js/farmSystems.js
  var TREE_HARVEST_REQUIREMENTS = [99, 999, 999, 9999, 99999, 999999, 9999999, 99999999];
  var BLUEPRINT_PRICES = { 2: 1e3, 3: 1e4, 4: 1e5, 5: 1e6, 6: 1e7, 7: 1e8, 8: 1e9, 9: 1e10 };
  function ensureFarmSystems(s, now = Date.now()) {
    s.farm ??= {};
    const f = s.farm;
    if (s.market?.listings) s.market.listings = s.market.listings.filter((i) => i.isPlayer || i.type !== "petEgg");
    f.pasturePetUids = [...new Set(f.pasturePetUids || [])].filter((id) => s.pets.some((p) => p.uid === id)).slice(0, 2);
    f.chest ??= { stacks: {}, gear: [], gold: 0 };
    f.chest.stacks ??= {};
    f.chest.gear ??= [];
    f.chest.gold ??= 0;
    f.devilTree ??= { level: 1, unlockedLevel: 1, harvestXP: 0, totalHarvests: 0, readyAt: now + 3e4 };
    f.pastureTickAt ??= now;
    s.inventory.devilFruit ??= {};
    s.inventory.xpScrolls ??= 0;
    s.gearBag ??= [];
    s.wornGear ??= {};
    if (f.pasturePetUids.includes(s.activePetUid)) s.activePetUid = null;
    return f;
  }
  function advanceTree(t) {
    while (t.level < 9 && t.level < t.unlockedLevel && t.harvestXP >= TREE_HARVEST_REQUIREMENTS[t.level - 1]) {
      t.harvestXP -= TREE_HARVEST_REQUIREMENTS[t.level - 1];
      t.level++;
    }
    if (t.level === 9) t.harvestXP = 0;
  }
  function harvestDevilTree(s, now = Date.now()) {
    const t = ensureFarmSystems(s, now).devilTree;
    if (s.provinceId !== "trangtrai" || now < t.readyAt) return false;
    const level = t.level;
    s.inventory.devilFruit[level] = (s.inventory.devilFruit[level] || 0) + level;
    t.harvestXP++;
    t.totalHarvests++;
    t.readyAt = now + 3e4;
    advanceTree(t);
    return { fruitLevel: level, fruitCount: level, treeLevel: t.level };
  }
  function buyTreeBlueprint(s, requestedLevel = null) {
    const t = ensureFarmSystems(s).devilTree, next = t.unlockedLevel + 1, cost = BLUEPRINT_PRICES[next];
    if (requestedLevel !== null && requestedLevel !== next || !cost || s.gold < cost) return false;
    s.gold -= cost;
    t.unlockedLevel = next;
    advanceTree(t);
    return true;
  }
  function setPasturePet(s, uid) {
    const f = ensureFarmSystems(s);
    tickPasture(s);
    if (s.provinceId !== "trangtrai" || !s.pets.some((p) => p.uid === uid)) return false;
    const i = f.pasturePetUids.indexOf(uid);
    if (i >= 0) {
      f.pasturePetUids.splice(i, 1);
      return true;
    }
    if (f.pasturePetUids.length >= 2) return false;
    f.pasturePetUids.push(uid);
    if (s.activePetUid === uid) s.activePetUid = null;
    return true;
  }
  function tickPasture(s, now = Date.now()) {
    const f = ensureFarmSystems(s, now), seconds = Math.max(0, Math.min(8 * 3600, (now - f.pastureTickAt) / 1e3));
    if (now < f.pastureTickAt) return;
    f.pastureTickAt = now;
    for (const uid of f.pasturePetUids) {
      const pet = s.pets.find((p) => p.uid === uid);
      pet.farmXPBuffer = (pet.farmXPBuffer || 0) + seconds * 0.1;
      const xp = Math.floor(pet.farmXPBuffer);
      pet.farmXPBuffer -= xp;
      if (xp) grantPetXP(pet, xp);
    }
  }
  function pastureGuardChance(s) {
    const f = ensureFarmSystems(s);
    return Math.min(0.95, f.pasturePetUids.reduce((n, id) => {
      const p = s.pets.find((p2) => p2.uid === id);
      return n + 0.2 + ((p.level || 1) - 1) * 0.025 + (p.farmGuard ? 0.15 : 0);
    }, 0));
  }
  function moveChestStack(s, key2, toChest, amount = 1) {
    const f = ensureFarmSystems(s);
    if (s.provinceId !== "trangtrai" || !Number.isSafeInteger(amount) || amount <= 0) return false;
    const parts = key2.split(".");
    if (["__proto__", "constructor", "prototype"].includes(parts.at(-1))) return false;
    if (!(["stones", "potionsHp", "potionsMp", "xpScrolls"].includes(key2) || parts.length === 2 && ["herbs", "seeds", "devilFruit", "stoneTiers"].includes(parts[0]))) return false;
    const bag = parts.length === 2 ? s.inventory[parts[0]] ??= {} : s.inventory, k = parts.at(-1), from = toChest ? bag : f.chest.stacks, to = toChest ? f.chest.stacks : bag, sourceKey = toChest ? k : key2, targetKey = toChest ? key2 : k;
    if ((from[sourceKey] || 0) < amount) return false;
    from[sourceKey] -= amount;
    to[targetKey] = (to[targetKey] || 0) + amount;
    return true;
  }
  function moveChestGold(s, toChest, amount) {
    const f = ensureFarmSystems(s);
    if (s.provinceId !== "trangtrai" || !Number.isSafeInteger(amount) || amount <= 0) return false;
    const from = toChest ? s : f.chest, to = toChest ? f.chest : s;
    if (from.gold < amount) return false;
    from.gold -= amount;
    to.gold += amount;
    return true;
  }
  function moveChestGear(s, uid, toChest) {
    const f = ensureFarmSystems(s);
    if (s.provinceId !== "trangtrai") return false;
    const from = toChest ? s.gearBag : f.chest.gear, to = toChest ? f.chest.gear : s.gearBag, i = from.findIndex((g) => g.uid === uid);
    if (i < 0) return false;
    to.push(from.splice(i, 1)[0]);
    return true;
  }
  function upgradeDevilTree(s) {
    const t = ensureFarmSystems(s).devilTree;
    if (s.provinceId !== "trangtrai" || t.level >= 9 || t.harvestXP < TREE_HARVEST_REQUIREMENTS[t.level - 1]) return false;
    const before = t.level;
    if (t.level >= t.unlockedLevel) {
      if (!buyTreeBlueprint(s, t.unlockedLevel + 1)) return false;
    } else advanceTree(t);
    return t.level > before;
  }

  // js/equipmentSystem.js
  var GEAR_RARITIES = ["Tr\u1EAFng", "L\u1EE5c", "Lam", "T\xEDm", "Cam", "\u0110\u1ECF"];
  var GEAR_COLORS = ["#eee7da", "#86cf7b", "#80bfff", "#c59bff", "#ffbe65", "#ff7974"];
  var GEAR_SLOTS = ["staff", "robe", "hat", "boots", "ring", "amulet"];
  var GEAR_SLOT_NAMES = { staff: "V\u0169 kh\xED", robe: "\xC1o", hat: "N\xF3n", boots: "Gi\xE0y", ring: "Trang s\u1EE9c 1", amulet: "Trang s\u1EE9c 2" };
  var slotNames = GEAR_SLOT_NAMES;
  function normalizeGear(g) {
    g.rarity = Math.max(0, Math.min(5, Math.floor(g.rarity ?? (g.quality || 1) - 1)));
    g.enhance = Math.max(0, Math.min(9, Math.floor(g.enhance || 0)));
    g.level = Math.max(1, Math.min(120, Math.floor(Number(g.level) || 1)));
    g.amount = Math.max(1, Number(g.amount) || 1);
    return g;
  }
  function gearName(g) {
    normalizeGear(g);
    return `${GEAR_RARITIES[g.rarity]} \xB7 ${slotNames[g.slot] || "Trang b\u1ECB"} Lv.${g.level} +${g.enhance}`;
  }
  function ensureEquipment(s) {
    s.inventory ??= { stones: 0 };
    s.equip ??= { staff: 0, robe: 0, hat: 0, ring: 0 };
    s.gearBag ??= [];
    s.wornGear ??= {};
    s.inventory.stoneTiers ??= {};
    if (s.equipmentVersion !== 62) {
      for (const slot of GEAR_SLOTS) {
        const old = s.equip[slot] || 0;
        s.equip[slot] = Math.min(9, old);
        if (old > 9) s.inventory.stones += (old - 9) * 3;
      }
      s.equipmentVersion = 62;
    }
    for (const slot of GEAR_SLOTS) s.equip[slot] = Math.max(0, Math.min(9, s.equip[slot] || 0));
    for (const g of [...s.gearBag, ...Object.values(s.wornGear)].filter(Boolean)) normalizeGear(g);
    return s;
  }
  function gearStats(g) {
    normalizeGear(g);
    const rarity = [1, 1.12, 1.27, 1.45, 1.68, 1.95][g.rarity], enhance = 1 + g.enhance * 0.1 + g.enhance * g.enhance * 4e-3, p = gearLevelPower102(g.level) * rarity * enhance;
    const w = { staff: [1, 1.1, 2, 4, 2e-3], robe: [0.02, 0.03, 18, 5, 0.035], hat: [0, 0.02, 12, 6, 0.015], boots: [0.04, 0.02, 10, 3, 0.025], ring: [0.15, 0.15, 4, 12, 3e-3], amulet: [0.12, 0.15, 5, 10, 8e-3] }[g.slot] || [0, 0, 0, 0, 0];
    return { attack: p * w[0], spell: p * w[1], hp: p * w[2], mp: p * w[3], def: p * w[4], crit: Math.min(2e-3, (g.rarity + 1) * 8e-5 * enhance), xp: ["ring", "amulet"].includes(g.slot) ? Math.min(0.08, ((g.rarity + 1) * 2e-3 + g.level * 2e-4) * enhance) : 0 };
  }
  function allGear(s) {
    ensureEquipment(s);
    return [...s.gearBag, ...Object.values(s.wornGear)].filter(Boolean);
  }
  function gearScore(g) {
    const b = gearStats(g);
    return b.attack * 10 + b.spell * 6 + b.hp * 0.1 + b.mp * 0.08 + b.def * 4 + b.crit * 200;
  }
  function equipBestGear(s) {
    ensureEquipment(s);
    let count = 0;
    for (const slot of GEAR_SLOTS) {
      const current = s.wornGear[slot], best = s.gearBag.filter((g) => g.slot === slot && g.level <= (s.level || 1)).sort((a, b) => gearScore(b) - gearScore(a))[0];
      if (best && (!current || gearScore(best) > gearScore(current))) {
        s.gearBag = s.gearBag.filter((g) => g.uid !== best.uid);
        if (current) s.gearBag.push(current);
        s.wornGear[slot] = best;
        count++;
      }
    }
    return count;
  }
  function stoneCount(s, tier) {
    ensureEquipment(s);
    return tier === 1 ? s.inventory.stones || 0 : s.inventory.stoneTiers[tier] || 0;
  }
  function enhanceChance(level, tier = 1) {
    return Math.min(0.98, [1, 0.95, 0.9, 0.82, 0.72, 0.6, 0.48, 0.36, 0.25][Math.max(0, Math.min(8, level))] + (Math.max(1, Math.min(9, tier)) - 1) * 0.06);
  }
  function enhancementQuote(s, id, tier = 1) {
    ensureEquipment(s);
    const base = id.startsWith("base:"), g = base ? null : allGear(s).find((g2) => g2.uid === id), slot = id.slice(5), level = base ? s.equip[slot] : g?.enhance;
    if (!Number.isInteger(tier) || tier < 1 || tier > 9 || base && !GEAR_SLOTS.includes(slot) || level == null) return null;
    return { g, base, slot, level, stones: 1 + Math.floor(level / 3), gold: Math.ceil((100 + level * 100) * (1 + (g?.rarity || 0) * 0.3) * (g ? 1 + (g.level - 1) / 20 : 1)), chance: level >= 9 ? 0 : enhanceChance(level, tier) };
  }
  function enhanceGear(s, id, tier = 1, rng = Math.random) {
    const q = enhancementQuote(s, id, tier);
    if (!q || q.level >= 9) return { ok: false, message: "Trang b\u1ECB kh\xF4ng h\u1EE3p l\u1EC7 ho\u1EB7c \u0111\xE3 +9." };
    if (stoneCount(s, tier) < q.stones || s.gold < q.gold) return { ok: false, message: "Kh\xF4ng \u0111\u1EE7 \u0111\xE1 ho\u1EB7c v\xE0ng." };
    if (tier === 1) s.inventory.stones -= q.stones;
    else s.inventory.stoneTiers[tier] -= q.stones;
    s.gold -= q.gold;
    const success = rng() < q.chance, next = success ? q.level + 1 : q.level >= 4 ? q.level - 1 : q.level;
    if (q.base) s.equip[q.slot] = next;
    else {
      q.g.enhance = next;
      q.g.name = gearName(q.g);
    }
    return { ok: true, success, level: next, message: success ? "C\u01B0\u1EDDng h\xF3a th\xE0nh c\xF4ng +" + next : next < q.level ? "Th\u1EA5t b\u1EA1i, gi\u1EA3m v\u1EC1 +" + next : "Th\u1EA5t b\u1EA1i, gi\u1EEF +" + next };
  }
  function quickEnhance(s, id, tier = 1, rng = Math.random, limit = 20) {
    let attempts = 0, result;
    while (attempts < Math.min(20, limit)) {
      result = enhanceGear(s, id, tier, rng);
      if (!result.ok) break;
      attempts++;
      if (result.level === 9) break;
    }
    return { attempts, level: enhancementQuote(s, id, tier)?.level, message: attempts ? `\u0110\xE3 c\u01B0\u1EDDng h\xF3a ${attempts} l\u01B0\u1EE3t \xB7 +${enhancementQuote(s, id, tier)?.level}` : result?.message };
  }
  function fuseGear(s, mainUid, materialUids, rng = Math.random) {
    ensureEquipment(s);
    const main = allGear(s).find((g) => g.uid === mainUid), mats = materialUids.map((id) => s.gearBag.find((g) => g.uid === id));
    if (!main || main.rarity === 5 || materialUids.length !== 2 || (/* @__PURE__ */ new Set([mainUid, ...materialUids])).size !== 3 || mats.some((g) => !g || g.slot !== main.slot || g.rarity !== main.rarity || g.enhance > 0)) return { ok: false, message: "Ch\u1ECDn \u0111\u1ED3 ch\xEDnh v\xE0 2 nguy\xEAn li\u1EC7u c\xF9ng lo\u1EA1i/m\xE0u, ch\u01B0a c\u01B0\u1EDDng h\xF3a. \u0110\u1ED3 \u0111\xE3 c\u01B0\u1EDDng h\xF3a \u0111\u01B0\u1EE3c b\u1EA3o v\u1EC7." };
    s.gearBag = s.gearBag.filter((g) => !materialUids.includes(g.uid));
    const success = rng() < [0.85, 0.75, 0.65, 0.55, 0.4][main.rarity];
    if (success) {
      main.rarity++;
      main.quality = main.rarity + 1;
      main.level = Math.max(main.level, ...mats.map((g) => g.level));
      main.amount = Math.max(main.amount, ...mats.map((g) => g.amount));
      main.name = gearName(main);
    }
    return { ok: true, success, main, message: success ? "Dung h\u1EE3p th\xE0nh c\xF4ng: " + gearName(main) : "Dung h\u1EE3p th\u1EA5t b\u1EA1i: gi\u1EEF \u0111\u1ED3 ch\xEDnh v\xE0 c\u1EA5p c\u01B0\u1EDDng h\xF3a; m\u1EA5t 2 nguy\xEAn li\u1EC7u." };
  }
  function quickFuseGear(s, rng = Math.random) {
    for (const main of allGear(s).sort((a, b) => a.rarity - b.rarity || b.enhance - a.enhance)) {
      if (main.rarity >= 5) continue;
      const mats = s.gearBag.filter((g) => g.uid !== main.uid && g.rarity === main.rarity && g.slot === main.slot && g.enhance === 0).slice(0, 2);
      if (mats.length === 2) return fuseGear(s, main.uid, mats.map((g) => g.uid), rng);
    }
    return { ok: false, message: "Ch\u01B0a c\xF3 \u0111\u1EE7 3 m\xF3n c\xF9ng lo\u1EA1i/m\xE0u; kh\xF4ng d\xF9ng \u0111\u1ED3 \u0111\xE3 c\u01B0\u1EDDng h\xF3a l\xE0m nguy\xEAn li\u1EC7u." };
  }
  function mergeStones(s, tier) {
    if (!Number.isInteger(tier) || tier < 1 || tier >= 9 || stoneCount(s, tier) < 3) return false;
    if (tier === 1) s.inventory.stones -= 3;
    else s.inventory.stoneTiers[tier] -= 3;
    s.inventory.stoneTiers[tier + 1] = (s.inventory.stoneTiers[tier + 1] || 0) + 1;
    return true;
  }

  // js/lootEconomy.js
  var DROP_RATES = { gold: 1, bossGold: 1, stone: 0.08, bossStone: 0.65, diamond: 2e-3, bossDiamond: 0.05, gear: 0.08, bossGear: 0.5, xpScroll: 5e-3, bossXpScroll: 0.03, jewel: 0.01 };
  function rollGear(province = {}, rng = Math.random) {
    const slots = GEAR_SLOTS, slot = slots[Math.min(slots.length - 1, Math.floor(rng() * slots.length))], level = Math.max(1, province.minLevel || 1), r = rng(), quality = r < 5e-4 ? 6 : r < 3e-3 ? 5 : r < 0.015 ? 4 : r < 0.06 ? 3 : r < 0.25 ? 2 : 1;
    return { slot, level, quality, rarity: quality - 1, enhance: 0, name: GEAR_SLOT_NAMES[slot] + ` Lv.${level} +${quality}`, amount: Math.ceil((2 + level * 0.4) * quality) };
  }
  function gearBonuses(s) {
    ensureEquipment(s);
    const b = { attack: 0, spell: 0, def: 0, hp: 0, mp: 0, crit: 0, xp: 0 };
    for (const g of Object.values(s.wornGear)) {
      if (!g) continue;
      const stats = gearStats({ ...g, level: Math.min(g.level, s.level || 1) });
      for (const k of Object.keys(b)) b[k] += stats[k] || 0;
    }
    for (const slot of GEAR_SLOTS) if (!s.wornGear[slot] && s.equip[slot] > 0) {
      const stats = gearStats({ slot, level: s.level || 1, rarity: 0, enhance: s.equip[slot], amount: 1 });
      for (const k of Object.keys(b)) b[k] += stats[k] || 0;
    }
    return b;
  }
  function equipHeroGear(s, uid) {
    s.gearBag ??= [];
    s.wornGear ??= {};
    const i = s.gearBag.findIndex((g2) => g2.uid === uid);
    if (i < 0 || s.gearBag[i].level > (s.level || 1)) return false;
    const g = s.gearBag.splice(i, 1)[0];
    if (s.wornGear[g.slot]) s.gearBag.push(s.wornGear[g.slot]);
    s.wornGear[g.slot] = g;
    return true;
  }
  function unequipHeroGear(s, slot) {
    s.gearBag ??= [];
    s.wornGear ??= {};
    if (!s.wornGear[slot]) return false;
    s.gearBag.push(s.wornGear[slot]);
    delete s.wornGear[slot];
    return true;
  }
  function consumeXpScroll(s, now = Date.now()) {
    if (!(s.inventory.xpScrolls > 0) || s.hp <= 0) return false;
    s.inventory.xpScrolls--;
    s.xpBoostUntil = Math.max(now, s.xpBoostUntil || 0) + 15 * 6e4;
    return true;
  }

  // js/heroRaces.js
  var HERO_RACES = Object.freeze({
    dragon: { id: "dragon", name: "T\u1ED9c R\u1ED3ng", title: "Long du\u1EC7", description: "Chi\u1EBFn binh t\xF3c v\xE0ng \xB7 th\u1EE9c t\u1EC9nh th\xE0nh r\u1ED3ng.", form: "dragon", awakening: "H\xF3a R\u1ED3ng", portrait: "portrait.png" },
    slime: { id: "slime", name: "T\u1ED9c Slime", title: "Linh d\u1ECBch", description: "D\xE1ng ng\u01B0\u1EDDi xanh ng\u1ECDc \xB7 th\u1EE9c t\u1EC9nh th\xE0nh slime.", form: "slime-awakened", awakening: "Ch\xE2n Th\u1EC3 Slime", portrait: "hero-slime-portrait.png" },
    demon: { id: "demon", name: "T\u1ED9c \xC1c Qu\u1EF7", title: "Ma du\u1EC7", description: "Gi\xE1p tay v\xE0 s\u1EEBng \u0111en \xB7 th\u1EE9c t\u1EC9nh ma l\u1EF1c.", form: "demon-awakened", awakening: "Th\u1EE9c T\u1EC9nh \xC1c Qu\u1EF7", portrait: "hero-demon-portrait.png" }
  });
  function heroRace(value) {
    return HERO_RACES[typeof value === "string" ? value : value?.heroRace] || HERO_RACES.dragon;
  }

  // js/data/items.js
  var ACADEMIES = {
    hoa: {
      id: "hoa",
      name: "H\u1ECFa Ph\xF9 L\u1EE5c",
      desc: "Tinh th\xF4ng h\u1ECFa thu\u1EADt & b\xF9a n\u1ED5, s\xE1t th\u01B0\u01A1ng ph\xE9p b\xF9ng n\u1ED5 m\u1EA1nh m\u1EBD.",
      bonus: { INT: 4, STR: 2 },
      palette: {
        robe: ["#ffb088", "#e63b2e", "#9e1c20", "#540c14"],
        trim: ["#fff0a6", "#f0b424", "#a86c10", "#593408"],
        hair: ["#3a221c", "#261412", "#14090a", "#090406"],
        hat: ["#c42b2b", "#8a1820", "#4d0b14", "#29050a"],
        crystal: ["#ffffff", "#ffd866", "#ff6a2b", "#c41e1e"]
      }
    },
    thuy: {
      id: "thuy",
      name: "Th\u1EE7y \u1EA4n S\u01B0",
      desc: "Kh\u1ED1ng ch\u1EBF b\u0103ng th\u1EE7y & h\u1ED3i ph\u1EE5c linh l\u1EF1c, b\u1EC1n b\u1EC9 giao tranh d\xE0i h\u01A1i.",
      bonus: { SPI: 4, VIT: 2 },
      palette: {
        robe: ["#9ce8ff", "#2e8ce6", "#18509e", "#0b2654"],
        trim: ["#ffffff", "#a8dcff", "#5c92c4", "#2e5278"],
        hair: ["#283b66", "#1a2647", "#10162b", "#080b17"],
        hat: ["#256bc4", "#174285", "#0c2452", "#06122b"],
        crystal: ["#ffffff", "#b4f4ff", "#38b6ff", "#1560bd"]
      }
    },
    loi: {
      id: "loi",
      name: "L\xF4i Ph\xE1p Gi\u1EA3",
      desc: "T\u1ED1c \u0111\u1ED9 thi tri\u1EC3n & ch\xED m\u1EA1ng c\u1EF1c cao, tri\u1EC7u h\u1ED3i thi\xEAn l\xF4i li\xEAn ho\xE0n.",
      bonus: { AGI: 4, INT: 2 },
      palette: {
        robe: ["#e4a8ff", "#9b42e6", "#5c1e9e", "#2d0b54"],
        trim: ["#fff8b8", "#ffd447", "#b58112", "#5e3e08"],
        hair: ["#dad4eb", "#a49bc2", "#6c638c", "#3b3552"],
        hat: ["#7430b8", "#4c1a82", "#2b0c52", "#150529"],
        crystal: ["#ffffff", "#f5b8ff", "#b84aff", "#6818b8"]
      }
    }
  };
  var HERBS = {
    huyet_nguyet: {
      id: "huyet_nguyet",
      name: "Linh Th\u1EA3o Huy\u1EBFt Nguy\u1EC7t",
      seedCost: 250,
      growSec: 36,
      sellGold: 1150,
      sellDiamond: 2,
      hpRestore: 600,
      color: ["#ff4d6d", "#c9184a", "#800f2f"],
      desc: "Th\u1EA3o d\u01B0\u1EE3c \xE1nh tr\u0103ng \u0111\u1ECF, b\xE1n gi\xE1 cao ho\u1EB7c luy\u1EC7n \u0111an t\u0103ng c\xF4ng k\xEDch."
    },
    nam_tim: {
      id: "nam_tim",
      name: "N\u1EA5m T\xEDm C\u1ED5 Ng\u1EEF",
      seedCost: 420,
      growSec: 52,
      sellGold: 1950,
      sellDiamond: 4,
      mpRestore: 450,
      color: ["#e0aaff", "#9d4edd", "#5a189a"],
      desc: "H\u1EA5p th\u1EE5 linh kh\xED c\u1ED5 ng\u1EEF, h\u1ED3i ph\u1EE5c MP d\u1ED3i d\xE0o v\xE0 r\u1EA5t \u0111\u01B0\u1EE3c s\u0103n \u0111\xF3n \u1EDF Ch\u1EE3."
    },
    hoa_bang: {
      id: "hoa_bang",
      name: "Hoa B\u0103ng Tinh Th\u1EC3",
      seedCost: 680,
      growSec: 72,
      sellGold: 3200,
      sellDiamond: 7,
      expBonus: 180,
      color: ["#caf0f8", "#48cae4", "#0077b6"],
      desc: "B\xF4ng hoa k\u1EBFt tinh t\u1EEB s\u01B0\u01A1ng l\u1EA1nh v\xF9ng cao, d\xF9ng ch\u1EBF b\xF9a & b\xE1n sinh l\u1EDDi l\u1EDBn."
    }
  };
  var FARM_STEP_NAMES = [
    "0. \u0110\u1EA5t Hoang",
    "1. \u0110\xE3 X\u1EDBi \u0110\u1EA5t Ph\xE9p",
    "2. \u0110\xE3 Gieo H\u1EA1t",
    "3. \u0110ang T\u01B0\u1EDBi & B\xF3n Ph\xE2n",
    "4. Ph\xE1t Sinh S\xE2u B\u1ECD / B\u1ECD L\u1EEDa!",
    "5. \u0110ang Sinh Tr\u01B0\u1EDFng S\u1EA1ch S\xE2u",
    "6. Ch\xEDn M\u1ECDng \u2014 S\u1EB5n S\xE0ng Thu Ho\u1EA1ch!",
    "7. H\xE9o \xDAa (Qu\xE1 H\u1EA1n 24h)"
  ];
  var PETS_CATALOG = [
    // Tier A
    { id: "meo_den", name: "\u0110\u1ED1m L\u1EEDa Ti\xEAn Tri", tier: "A", fx: "wisp", color: "#a855f7", goldBonus: 0.15, mpRegen: 4, atkPct: 0.18, desc: "+15% V\xE0ng r\u01A1i & h\u1ED3i MP." },
    { id: "coc_vang", name: "C\xF3c V\xE0ng Ng\u1EADm Ti\u1EC1n", tier: "A", fx: "slime", color: "#facc15", defBonus: 0.18, goldBonus: 0.2, atkPct: 0.15, desc: "+18% Ph\xF2ng Th\u1EE7 & +20% V\xE0ng." },
    { id: "doi_tinh", name: "D\u01A1i Tinh Th\u1EC3", tier: "A", fx: "bat", color: "#38bdf8", critBonus: 0.08, atkPct: 0.22, desc: "+8% Ch\xED M\u1EA1ng & h\u1ED7 tr\u1EE3 \u0111\xE1nh t\u1EA7m xa." },
    { id: "linh_cau", name: "H\u1ED9 V\u1EC7 T\xED Hon", tier: "A", fx: "ghost", color: "#fb923c", farmGuard: true, atkPct: 0.24, desc: "Canh gi\u1EEF V\u01B0\u1EDDn Linh Th\u1EA3o & \u0111\u1EA5m h\u1ED7 tr\u1EE3." },
    // Tier S
    { id: "tieu_long", name: "Ti\u1EC3u Long Tinh Th\u1EC3", tier: "S", fx: "wisp", color: "#22d3ee", critBonus: 0.15, atkBonus: 0.22, atkPct: 0.42, desc: "Phun c\u1EA7u n\u0103ng l\u01B0\u1EE3ng, +15% Ch\xED M\u1EA1ng, +22% S\xE1t Th\u01B0\u01A1ng." },
    { id: "ho_ly_tinh", name: "H\u1ED3 Ly Ch\xEDn \u0110u\xF4i", tier: "S", fx: "ghost", color: "#f472b6", mpRegen: 12, spellBonus: 0.25, atkPct: 0.45, desc: "+25% S\xE1t Th\u01B0\u01A1ng Ph\xE9p & h\u1ED3i MP li\xEAn t\u1EE5c." },
    // Tier SSR
    { id: "phuong_hoang", name: "Ph\u01B0\u1EE3ng Ho\xE0ng L\u1EEDa", tier: "SSR", fx: "spirit-flame", color: "#ff6b2b", atkBonus: 0.4, reviveOnce: true, farmGuard: true, atkPct: 0.78, desc: "H\u1ED3i sinh 1 l\u1EA7n m\u1ED7i b\u1EA3n \u0111\u1ED3, +40% C\xF4ng & b\u1EA3o v\u1EC7 n\xF4ng tr\u1EA1i!" },
    { id: "co_long", name: "C\u1ED5 Long Th\u1EA7n Tho\u1EA1i", tier: "SSR", fx: "arcane-orb", color: "#ffd84a", atkBonus: 0.45, allStatsPct: 0.25, farmGuard: true, atkPct: 0.85, desc: "H\xE0o quang C\u1ED5 Long: +45% C\xF4ng, +25% to\xE0n ch\u1EC9 s\u1ED1 & t\u1EF1 \u0111\xE1nh + gi\u1EEF v\u01B0\u1EDDn!" }
  ];
  var MOUNTS = [
    { id: "none", name: "\u0110i B\u1ED9", domain: "T\u1EF1 do", speedBonus: 0, costGold: 0, desc: "Di chuy\u1EC3n b\u1EB1ng hai ch\xE2n." },
    { id: "su_tu", name: "S\u01B0 T\u1EED L\u1EEDa Ho\xE0ng Kim", domain: "M\u1EB7t \u0110\u1EA5t", speedBonus: 0.45, costGold: 2500, desc: "[M\u1EB7t \u0110\u1EA5t] +45% T\u1ED1c \u0110\u1ED9, b\u1EDDm l\u1EEDa uy m\xE3nh c\xE0n qu\xE9t \u0111\u1ECBa h\xECnh." },
    { id: "dai_bang", name: "\u0110\u1EA1i B\xE0ng B\xE3o T\u1ED1", domain: "Tr\xEAn Kh\xF4ng", speedBonus: 0.65, costGold: 12e3, desc: "[Tr\xEAn Kh\xF4ng] +65% T\u1ED1c \u0110\u1ED9 bay l\u01B0\u1EE3n, s\u1EA3i c\xE1nh th\u1ED1ng l\u0129nh b\u1EA7u tr\u1EDDi." },
    { id: "ca_map", name: "C\xE1 M\u1EADp S\xF3ng Th\u1EA7n", domain: "\u0110\u1EA1i D\u01B0\u01A1ng", speedBonus: 0.8, costGold: 28e3, desc: "[\u0110\u1EA1i D\u01B0\u01A1ng] +80% T\u1ED1c \u0110\u1ED9 l\u01B0\u1EDBt tr\xEAn ng\u1ECDn s\xF3ng xanh hung m\xE3nh." },
    { id: "ca_voi", name: "C\xE1 Voi Lam Huy\u1EC1n Tho\u1EA1i", domain: "\u0110\u1EA1i D\u01B0\u01A1ng", speedBonus: 0.95, costGold: 65e3, desc: "[\u0110\u1EA1i D\u01B0\u01A1ng] +95% T\u1ED1c \u0110\u1ED9, linh th\xFA bi\u1EC3n kh\u01A1i phun tr\xE0o linh th\u1EE7y." },
    { id: "rong_xanh", name: "R\u1ED3ng Thi\xEAng \u0110\u1EA1i Vi\u1EC7t", domain: "Th\u1EA7n Tho\u1EA1i", speedBonus: 1.25, costGold: 13e4, desc: "[Th\u1EA7n Tho\u1EA1i] +125% T\u1ED1c \u0110\u1ED9 & h\xE0o quang r\u1ED3ng thi\xEAng r\u1EF1c s\xE1ng." }
  ];
  var EQUIP_SLOTS = [
    { id: "staff", name: "V\u0169 kh\xED", stat: "atk", base: 1 },
    { id: "robe", name: "\xC1o", stat: "def", base: 1 },
    { id: "hat", name: "N\xF3n", stat: "maxHp", base: 1 },
    { id: "boots", name: "Gi\xE0y", stat: "maxHp", base: 1 },
    { id: "ring", name: "Trang s\u1EE9c 1", stat: "maxMp", base: 1 },
    { id: "amulet", name: "Trang s\u1EE9c 2", stat: "maxMp", base: 1 }
  ];
  var DRAGON_JEWELS = [
    "Ng\u1ECDc Linh 1 (Th\u0103ng Long)",
    "Ng\u1ECDc Linh 2 (H\u1EA1 Long)",
    "Ng\u1ECDc Linh 3 (B\u1EA3n Gi\u1ED1c)",
    "Ng\u1ECDc Linh 4 (H\u1ED3ng L\u0129nh)",
    "Ng\u1ECDc Linh 5 (Ch\u01B0 \u0110\u0103ng Ya)",
    "Ng\u1ECDc Linh 6 (B\xE0 \u0110en)",
    "Ng\u1ECDc Linh 7 (S\xF4ng H\u1EADu)"
  ];
  var MARKET_TAX = {
    gold: 0.05,
    // Thuế 5% trên giao dịch Vàng
    diamond: 0.02
    // Thuế 2% trên giao dịch Kim Cương / Linh Thạch
  };
  var MARKET_ITEMS_BASE = [
    { id: "stone_1", name: "\u0110\xE1 C\u01B0\u1EDDng H\xF3a Linh Th\u1EA1ch", currency: "gold", basePrice: 650, type: "stone", amount: 1, desc: "Nguy\xEAn li\u1EC7u \u0111\u1EADp \u0111\u1ED3 L\xF2 R\xE8n +0  th\xE0nh  +15." },
    { id: "egg_pet_a", name: "Tr\u1EE9ng Pet Huy\u1EC1n B\xED (Tier A)", currency: "gold", basePrice: 4800, type: "petEgg", amount: 1, desc: "N\u1EDF ng\u1EABu nhi\xEAn 1 Pet Tier A \u0111\u1EC3 luy\u1EC7n ho\u1EB7c Tr\xF9ng \xD4n." },
    { id: "seed_hy", name: "H\u1EA1t Linh Th\u1EA3o Huy\u1EBFt Nguy\u1EC7t", currency: "gold", basePrice: 240, type: "seed", seedId: "huyet_nguyet", amount: 1, desc: "Gieo tr\u1ED3ng trong V\u01B0\u1EDDn Linh Th\u1EA3o 8 b\u01B0\u1EDBc." },
    { id: "seed_nt", name: "H\u1EA1t N\u1EA5m T\xEDm C\u1ED5 Ng\u1EEF", currency: "gold", basePrice: 410, type: "seed", seedId: "nam_tim", amount: 1, desc: "N\u1EA5m qu\xFD gi\xE1 tr\u1ECB kinh t\u1EBF cao." },
    { id: "seed_hb", name: "H\u1EA1t Hoa B\u0103ng Tinh Th\u1EC3", currency: "diamond", basePrice: 3, type: "seed", seedId: "hoa_bang", amount: 1, desc: "Hoa b\u0103ng hi\u1EBFm, giao d\u1ECBch b\u1EB1ng Kim C\u01B0\u01A1ng (thu\u1EBF 2%)." },
    { id: "stone_pack", name: "T\xFAi 10 \u0110\xE1 Linh Th\u1EA1ch Cao C\u1EA5p", currency: "diamond", basePrice: 8, type: "stone", amount: 10, desc: "\u0110\u1EADp Ph\xE1p Kh\xED m\u1ED1c +9 tr\u1EDF l\xEAn." },
    { id: "jewel_chest", name: "M\u1EA3nh Ng\u1ECDc Linh C\u1ED5 Ng\u1EEF", currency: "diamond", basePrice: 25, type: "jewel", amount: 1, desc: "Nh\u1EADn ngay 1 vi\xEAn Ng\u1ECDc Linh Vi\u1EC7t c\xF2n thi\u1EBFu." }
  ];

  // js/mountProgression.js
  var CARE_COOLDOWN = 3e4;
  var mountXpForNext = (level) => Math.ceil(1500 * Math.pow(level, 2.2));
  var EXP = { su_tu: 0.02, dai_bang: 0.035, ca_map: 0.04, ca_voi: 0.05, rong_xanh: 0.07 };
  function ensureMountProgression(state2) {
    state2.mountProgression ??= {};
    for (const id of state2.ownedMounts || []) if (id !== "none" && MOUNTS.some((m) => m.id === id)) {
      const r = state2.mountProgression[id] ??= { level: 1, exp: 0 };
      r.level = Math.max(1, Math.min(9, Math.floor(r.level || 1)));
      r.exp = Math.max(0, Number(r.exp) || 0);
      if (r.level === 9) r.exp = 0;
    }
    return state2.mountProgression;
  }
  function grantMountXP(state2, id, amount) {
    const r = ensureMountProgression(state2)[id];
    if (!r || r.level === 9) return 0;
    r.exp += Math.max(0, Math.floor(amount));
    let count = 0;
    while (r.level < 9 && r.exp >= mountXpForNext(r.level)) {
      r.exp -= mountXpForNext(r.level);
      r.level++;
      count++;
    }
    if (r.level === 9) r.exp = 0;
    return count;
  }
  function mountStats(state2, id) {
    const r = ensureMountProgression(state2)[id], spec = MOUNTS.find((m) => m.id === id);
    if (!r || !spec) return { speed: 0, exp: 0, level: 0 };
    return { speed: spec.speedBonus + (r.level - 1) * 0.03, exp: (EXP[id] || 0) + (r.level - 1) * 5e-3, level: r.level };
  }
  function activeMountBonuses(state2) {
    return state2.awakenedTimer > 0 ? { speed: 0, exp: 0, level: 0 } : mountStats(state2, state2.activeMount);
  }
  function nurtureAnimal(state2, kind, id, now = Date.now(), rng = Math.random) {
    if (state2.provinceId !== "trangtrai") return { ok: false, message: "Ch\u1EC9 ch\u0103m s\xF3c t\u1EA1i Trang Tr\u1EA1i." };
    const animal = kind === "pet" ? state2.pets?.find((p) => p.uid === id) : kind === "mount" ? ensureMountProgression(state2)[id] : null;
    if (!animal) return { ok: false, message: "B\u1EA1n ch\u01B0a s\u1EDF h\u1EEFu linh th\xFA n\xE0y." };
    if (kind === "pet") ensurePet(animal);
    if (animal.level >= 9) return { ok: false, message: "\u0110\xE3 \u0111\u1EA1t c\u1EA5p t\u1ED1i \u0111a." };
    const wait = CARE_COOLDOWN - (now - (animal.lastCareAt || 0));
    if (wait > 0) return { ok: false, message: "Linh th\xFA \u0111ang ngh\u1EC9 \xB7 c\xF2n " + Math.ceil(wait / 1e3) + " gi\xE2y." };
    const herb = Object.keys(state2.inventory.herbs).find((k) => state2.inventory.herbs[k] > 0);
    if (state2.gold < 100 || !herb) return { ok: false, message: "C\u1EA7n 100 v\xE0ng v\xE0 1 linh th\u1EA3o \u0111\xE3 thu ho\u1EA1ch." };
    state2.gold -= 100;
    state2.inventory.herbs[herb]--;
    animal.lastCareAt = now;
    const levels = kind === "pet" ? grantPetXP(animal, 750, rng) : grantMountXP(state2, id, 250);
    return { ok: true, levels, message: "\u0110\xE3 ch\u0103m s\xF3c \xB7 +" + (kind === "pet" ? 750 : 250) + " XP" + (levels ? " \xB7 L\xEAn " + levels + " c\u1EA5p!" : ".") };
  }

  // js/levelGrowth.js
  var GROWTH_KEYS = ["STR", "AGI", "VIT", "INT", "SPI"];
  function companionAutoStats(d, profile = "ifrit") {
    d.autoStats ??= { STR: 0, AGI: 0, VIT: 0, INT: 0, SPI: 0 };
    for (const k of GROWTH_KEYS) d.autoStats[k] ??= 0;
    d.autoAllocatedLevel ??= 1;
    for (const k of GROWTH_KEYS) d.autoStats[k] = Math.min(99, d.autoStats[k]);
    const order = profile === "zegion" ? ["STR", "STR", "VIT", "AGI", "SPI"] : ["INT", "INT", "SPI", "VIT", "AGI"];
    while (d.autoAllocatedLevel < d.level) {
      for (const k of order) {
        const target = d.autoStats[k] < 99 ? k : GROWTH_KEYS.find((key2) => d.autoStats[key2] < 99);
        if (target) d.autoStats[target]++;
        else d.autoReserve = (d.autoReserve || 0) + 1;
      }
      d.autoAllocatedLevel++;
    }
    return d.autoStats;
  }

  // js/companionEquipment.js
  var COMPANION_GEAR = Object.freeze({
    hat: { id: "hat", name: "B\u0103ng tr\xE1n h\u1ED9 v\u1EC7", slot: "hat", stat: "SPI", amount: 3 },
    robe: { id: "robe", name: "\xC1o cho\xE0ng h\u1ED9 v\u1EC7", slot: "robe", stat: "VIT", amount: 5 },
    staff: { id: "staff", name: "Gi\xE1p tay chi\u1EBFn \u0111\u1EA5u", slot: "staff", stat: "STR", amount: 5 },
    ring: { id: "ring", name: "Nh\u1EABn linh l\u1EF1c", slot: "ring", stat: "INT", amount: 5 }
  });
  function ensureCompanionEquipment(d) {
    d.equipment ??= { hat: null, robe: null, staff: null, ring: null };
    d.bag ??= [];
    if (d.unlocked && !d.gearInitialized) {
      for (const item of Object.values(COMPANION_GEAR)) d.bag.push({ uid: (d.characterId || "companion") + "-" + item.id, itemId: item.id });
      d.gearInitialized = true;
    }
    return d;
  }
  function companionGearStats(d) {
    ensureCompanionEquipment(d);
    const stats = { STR: 0, AGI: 0, VIT: 0, INT: 0, SPI: 0 };
    for (const item of Object.values(d.equipment)) {
      const spec = COMPANION_GEAR[item?.itemId];
      if (spec) stats[spec.stat] += spec.amount;
    }
    return stats;
  }
  function equipCompanionItem(d, uid) {
    ensureCompanionEquipment(d);
    if (!d.unlocked) return false;
    const i = d.bag.findIndex((item2) => item2.uid === uid), item = d.bag[i], spec = COMPANION_GEAR[item?.itemId];
    if (!spec) return false;
    d.bag.splice(i, 1);
    if (d.equipment[spec.slot]) d.bag.push(d.equipment[spec.slot]);
    d.equipment[spec.slot] = item;
    return true;
  }
  function unequipCompanionItem(d, slot) {
    ensureCompanionEquipment(d);
    if (!d.unlocked || !d.equipment[slot]) return false;
    d.bag.push(d.equipment[slot]);
    d.equipment[slot] = null;
    return true;
  }

  // js/companionCatalog.js
  var COMPANION_CATALOG = Object.freeze({ ifrit: { id: "ifrit", name: "Ifrit", profile: "ifrit", skin: "disciple-female", transform: "ifrit-dragon" }, zegion: { id: "zegion", name: "Zegion", profile: "zegion", skin: "zegion", transform: "zegion-beetle" }, lam_diem: { id: "lam_diem", name: "Lumier", profile: "ifrit", skin: "lumier", transform: "lumier-form" }, hai_lam: { id: "hai_lam", name: "Azur", profile: "zegion", skin: "azur", transform: "azur-form" } });
  function ensureCollection(state2) {
    state2.companionRoster ??= {};
    const legacyNames = { lam_diem: "L\xE2m Di\u1EC7m", hai_lam: "H\u1EA3i Lam" };
    for (const [id, oldName] of Object.entries(legacyNames)) {
      const entry = COMPANION_CATALOG[id], record = state2.companionRoster[id];
      if (record?.name === oldName) record.name = entry.name;
      for (const slot of [state2.disciple, state2.secondDisciple]) if (slot?.characterId === id && slot.name === oldName) slot.name = entry.name;
    }
    for (const [id, entry] of Object.entries(COMPANION_CATALOG)) state2.companionRoster[id] ??= { id, name: entry.name, owned: false, level: 1, exp: 0 };
    for (const [slot, fallback] of [[state2.disciple, "ifrit"], [state2.secondDisciple, "zegion"]]) {
      if (!slot) continue;
      slot.characterId ??= fallback;
      const record = state2.companionRoster[slot.characterId];
      if (record && slot.unlocked) {
        record.owned = true;
        record.level = slot.level;
        record.exp = slot.exp || 0;
        record.skillMastery = slot.skillMastery || {};
        record.rangedSkill = slot.rangedSkill;
        record.autoStats = { ...slot.autoStats };
        record.autoAllocatedLevel = slot.autoAllocatedLevel;
        record.equipment = slot.equipment;
        record.bag = slot.bag;
        record.gearInitialized = slot.gearInitialized;
      }
    }
    return state2;
  }
  function selectedCompanion(state2, kind) {
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    return COMPANION_CATALOG[d?.characterId || (kind === "ifrit" ? "ifrit" : "zegion")];
  }
  function equipCompanion(state2, id, kind) {
    ensureCollection(state2);
    const entry = COMPANION_CATALOG[id], record = state2.companionRoster[id], slot = kind === "ifrit" ? state2.disciple : state2.secondDisciple, other = kind === "ifrit" ? state2.secondDisciple : state2.disciple;
    if (!entry || !record?.owned || other?.unlocked && other.characterId === id) return false;
    Object.assign(slot, { characterId: id, name: entry.name, unlocked: true, level: record.level, exp: record.exp || 0, autoStats: record.autoStats ? { ...record.autoStats } : void 0, autoAllocatedLevel: record.autoAllocatedLevel, equipment: record.equipment, bag: record.bag, gearInitialized: record.gearInitialized, rangedSkill: record.rangedSkill, skillMastery: record.skillMastery || {} });
    return true;
  }
  function companionVisual(state2, kind, actor) {
    const entry = selectedCompanion(state2, kind);
    if (actor?.formTimer > 0) return entry.transform;
    if (entry.id === "ifrit") return state2.disciple.rageTimer > 0 ? "disciple-rage" : "disciple-female";
    return entry.skin;
  }

  // js/companionProgression.js
  var COMPANION_SKILLS = Object.freeze({
    ifrit: [{ id: "basic", name: "H\u1ECFa quy\u1EC1n", level: 1, mult: 0.7, cd: 0.9 }, { id: "fireball", name: "Ch\u01B0\u1EDFng l\u1EEDa", level: 6, mult: 1.1, cd: 2 }, { id: "lightning", name: "S\u1EA5m l\u1EEDa", level: 15, mult: 1.45, cd: 4 }, { id: "clones", name: "Ph\xE2n th\xE2n", level: 30, mult: 0.35, cd: 18 }, { id: "transform", name: "H\xF3a r\u1ED3ng l\u1EEDa", level: 40, mult: 1.5, cd: 30 }],
    zegion: [{ id: "basic", name: "\u0110\u1EA5m xuy\xEAn gi\xE1p", level: 1, mult: 0.85, cd: 0.9 }, { id: "icelance", name: "Ch\u01B0\u1EDFng gi\xE1p", level: 6, mult: 0.9, cd: 2.5 }, { id: "mist", name: "S\u01B0\u01A1ng m\xF9", level: 10, mult: 0, cd: 11 }, { id: "lightning", name: "S\u1EA5m s\xE9t", level: 20, mult: 1.35, cd: 4.5 }, { id: "clones", name: "Ph\xE2n th\xE2n", level: 30, mult: 0.35, cd: 18 }, { id: "transform", name: "H\xF3a b\u1ECD", level: 40, mult: 1.5, cd: 30 }]
  });
  var companionXpForNext = companionXpCurve;
  function ensureCompanionProgression(state2) {
    if (!state2.secondDisciple) state2.secondDisciple = { name: "Zegion", unlocked: false, level: 1, mode: "attack" };
    for (const d of [state2.disciple, state2.secondDisciple]) {
      if (!["attack", "defend", "follow", "rest"].includes(d.mode)) d.mode = "attack";
      ensureCompanionEquipment(d);
      d.level = Math.max(1, Math.min(120, Math.floor(d.level || 1)));
      if (!Number.isFinite(d.exp) || d.exp < 0) d.exp = 0;
    }
    for (const kind of ["ifrit", "zegion"]) {
      const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
      companionAutoStats(d, selectedCompanion(state2, kind).profile);
    }
    ensureCollection(state2);
    return state2;
  }
  function companionSkillCatalog(state2, kind) {
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple, entry = selectedCompanion(state2, kind);
    return COMPANION_SKILLS[entry.profile].map((original) => {
      let spec = original;
      if (entry.id === "lam_diem") spec = { ...spec, id: spec.id === "fireball" ? "icelance" : spec.id, name: { basic: "Th\u1EE7y quy\u1EC1n", fireball: "Th\u1EE7y li\xEAn \u0111\u1EA1n", lightning: "Th\u1EE7y l\xF4i", transform: "Ch\xE2n th\u1EC3 Slime" }[spec.id] || spec.name };
      if (entry.id === "hai_lam") spec = { ...spec, name: { basic: "H\u1EA3i quy\u1EC1n", icelance: "H\u1EA3i l\u01B0u", mist: "S\u01B0\u01A1ng bi\u1EC3n", lightning: "S\u1EA5m bi\u1EC3n", transform: "H\xF3a c\xE1 m\u1EADp" }[spec.id] || spec.name };
      return spec.level === 6 && ["fireball", "icelance", "lightning"].includes(d.rangedSkill) ? { ...spec, id: d.rangedSkill, name: { fireball: "Ch\u01B0\u1EDFng l\u1EEDa", icelance: "B\u0103ng ti\u1EC5n", lightning: "Ch\u01B0\u1EDFng s\u1EA5m" }[d.rangedSkill] } : spec;
    });
  }
  function unlockedCompanionSkills(state2, kind) {
    ensureCompanionProgression(state2);
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    return d.unlocked ? companionSkillCatalog(state2, kind).filter((s) => d.level >= s.level && (d.level > 5 || s.id === "basic")) : [];
  }
  function grantCompanionXP(state2, enemyXp, kind = null) {
    ensureCompanionProgression(state2);
    const amount = Math.max(0, Math.floor((enemyXp || 0) * (kind ? 1 : 0.6) * (1 + Math.min(0.99, (petBonuses(state2.pets?.find((p) => p.uid === state2.activePetUid)).exp || 0) + ((state2.xpBoostUntil || 0) > Date.now() ? 0.25 : 0)))));
    for (const [slot, d] of [["ifrit", state2.disciple], ["zegion", state2.secondDisciple]]) if (d.unlocked && (!kind || kind === slot)) {
      d.exp += amount;
      while (d.level < 120 && d.exp >= companionXpForNext(d.level)) {
        d.exp -= companionXpForNext(d.level);
        d.level++;
      }
      if (d.level === 120) d.exp = 0;
    }
    ensureCompanionProgression(state2);
  }
  function companionPower(state2, kind) {
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    const auto = companionAutoStats(d, selectedCompanion(state2, kind).profile), gear = companionGearStats(d), stats = Object.fromEntries(Object.keys(auto).map((k) => [k, auto[k] + gear[k]]));
    const pet = state2.pets?.find((p) => p.uid === state2.activePetUid) || state2.pets?.find((p) => p.id === state2.activePet), bonus = petBonuses(pet);
    return Math.min(999, (1 * 1.11 ** (d.level - 1) + stats.STR * 0.09 + stats.INT * 0.11 + stats.VIT * 0.02) * (1 + (bonus.damage || 0) + Math.max(pet?.atkBonus || 0, pet?.spellBonus || 0)));
  }

  // assets/painted/actions71-geometry.js
  var actions71_geometry_default = { "flight71-slime-takeoff": { "pivot": [238, 408], "hand": [356, 167.5], "body": [82, 132, 357, 408], "unitHeight": 364 }, "flight71-slime-flight": { "pivot": [237.5, 370], "hand": [422, 172], "body": [41, 115, 423, 370], "unitHeight": 364 }, "flight71-slime-cast": { "pivot": [237.5, 371], "hand": [432, 164.5], "body": [45, 115, 433, 371], "unitHeight": 364 }, "flight71-slime-descend": { "pivot": [238, 419], "hand": [360, 217], "body": [79, 55, 361, 419], "unitHeight": 364 }, "flight71-demon-takeoff": { "pivot": [238, 409], "hand": [358, 147.5], "body": [58, 98, 359, 409], "unitHeight": 389 }, "flight71-demon-flight": { "pivot": [237.5, 369], "hand": [427, 159], "body": [39, 79, 428, 369], "unitHeight": 389 }, "flight71-demon-cast": { "pivot": [237.5, 369], "hand": [433, 151.5], "body": [42, 79, 434, 369], "unitHeight": 389 }, "flight71-demon-descend": { "pivot": [238, 420], "hand": [361, 213], "body": [77, 31, 362, 420], "unitHeight": 389 }, "companion71-baby-ifrit-takeoff": { "pivot": [156, 288], "hand": [287, 145.5], "body": [70, 50, 288, 288], "unitHeight": 244 }, "companion71-baby-ifrit-flight": { "pivot": [156.5, 249], "hand": [296, 136], "body": [57, 45, 297, 249], "unitHeight": 244 }, "companion71-baby-ifrit-cast": { "pivot": [156, 286], "hand": [271, 162.5], "body": [78, 42, 272, 286], "unitHeight": 244 }, "companion71-baby-ifrit-hurt": { "pivot": [156.5, 286], "hand": [247, 169], "body": [39, 44, 253, 286], "unitHeight": 244 }, "companion71-baby-ifrit-land": { "pivot": [156, 287], "hand": [259, 177], "body": [42, 79, 260, 287], "unitHeight": 244 }, "companion71-baby-zegion-takeoff": { "pivot": [156, 281], "hand": [273, 135.5], "body": [66, 34, 274, 281], "unitHeight": 260 }, "companion71-baby-zegion-flight": { "pivot": [156.5, 250], "hand": [296, 165], "body": [51, 27, 297, 250], "unitHeight": 260 }, "companion71-baby-zegion-cast": { "pivot": [156, 282], "hand": [267, 153], "body": [73, 22, 268, 282], "unitHeight": 260 }, "companion71-baby-zegion-hurt": { "pivot": [156.5, 281], "hand": [245, 156.5], "body": [33, 25, 267, 281], "unitHeight": 260 }, "companion71-baby-zegion-land": { "pivot": [156, 282], "hand": [248, 137], "body": [43, 50, 249, 282], "unitHeight": 260 }, "companion71-baby-lumier-takeoff": { "pivot": [156, 271], "hand": [277, 116], "body": [67, 24, 278, 271], "unitHeight": 256 }, "companion71-baby-lumier-flight": { "pivot": [156.5, 234], "hand": [296, 152], "body": [64, 24, 297, 234], "unitHeight": 256 }, "companion71-baby-lumier-cast": { "pivot": [156, 272], "hand": [266, 141.5], "body": [57, 16, 267, 272], "unitHeight": 256 }, "companion71-baby-lumier-hurt": { "pivot": [156.5, 272], "hand": [242, 136], "body": [20, 16, 267, 272], "unitHeight": 256 }, "companion71-baby-lumier-land": { "pivot": [156, 273], "hand": [264, 146], "body": [46, 48, 265, 273], "unitHeight": 256 }, "companion71-baby-azur-takeoff": { "pivot": [156, 281], "hand": [267, 120], "body": [81, 25, 268, 281], "unitHeight": 265 }, "companion71-baby-azur-flight": { "pivot": [156.5, 244], "hand": [293, 161], "body": [72, 16, 294, 244], "unitHeight": 265 }, "companion71-baby-azur-cast": { "pivot": [156, 281], "hand": [266, 149], "body": [66, 16, 267, 281], "unitHeight": 265 }, "companion71-baby-azur-hurt": { "pivot": [156.5, 281], "hand": [246, 144], "body": [31, 16, 263, 281], "unitHeight": 265 }, "companion71-baby-azur-land": { "pivot": [156, 282], "hand": [255, 142], "body": [45, 50, 256, 282], "unitHeight": 265 }, "companion71-child-ifrit-takeoff": { "pivot": [156, 271], "hand": [246, 132], "body": [79, 75, 247, 271], "unitHeight": 206 }, "companion71-child-ifrit-flight": { "pivot": [156.5, 236], "hand": [281, 148.5], "body": [72, 80, 282, 236], "unitHeight": 206 }, "companion71-child-ifrit-cast": { "pivot": [156, 271], "hand": [242, 135], "body": [94, 65, 243, 271], "unitHeight": 206 }, "companion71-child-ifrit-hurt": { "pivot": [156.5, 271], "hand": [203, 170], "body": [91, 65, 211, 271], "unitHeight": 206 }, "companion71-child-ifrit-land": { "pivot": [156, 269], "hand": [223, 173], "body": [79, 118, 224, 269], "unitHeight": 206 }, "companion71-child-zegion-takeoff": { "pivot": [156, 260], "hand": [239, 110], "body": [80, 59, 240, 260], "unitHeight": 220 }, "companion71-child-zegion-flight": { "pivot": [156.5, 221], "hand": [280, 144], "body": [68, 48, 281, 221], "unitHeight": 220 }, "companion71-child-zegion-cast": { "pivot": [156, 263], "hand": [240, 121.5], "body": [93, 43, 241, 263], "unitHeight": 220 }, "companion71-child-zegion-hurt": { "pivot": [156.5, 264], "hand": [212, 151], "body": [75, 44, 215, 264], "unitHeight": 220 }, "companion71-child-zegion-land": { "pivot": [156, 267], "hand": [218, 145], "body": [67, 90, 227, 267], "unitHeight": 220 }, "companion71-child-lumier-takeoff": { "pivot": [156, 257], "hand": [241, 120], "body": [78, 56, 242, 257], "unitHeight": 223 }, "companion71-child-lumier-flight": { "pivot": [156.5, 218], "hand": [276, 130], "body": [64, 43, 277, 218], "unitHeight": 223 }, "companion71-child-lumier-cast": { "pivot": [156, 258], "hand": [238, 109], "body": [82, 35, 239, 258], "unitHeight": 223 }, "companion71-child-lumier-hurt": { "pivot": [156.5, 257], "hand": [230, 179], "body": [73, 41, 231, 257], "unitHeight": 223 }, "companion71-child-lumier-land": { "pivot": [156, 257], "hand": [222, 160], "body": [62, 91, 223, 257], "unitHeight": 223 }, "companion71-child-azur-takeoff": { "pivot": [156, 250], "hand": [239, 111], "body": [93, 62, 240, 250], "unitHeight": 210 }, "companion71-child-azur-flight": { "pivot": [156.5, 217], "hand": [275, 127], "body": [68, 46, 276, 217], "unitHeight": 210 }, "companion71-child-azur-cast": { "pivot": [156, 248], "hand": [236, 116], "body": [93, 38, 237, 248], "unitHeight": 210 }, "companion71-child-azur-hurt": { "pivot": [156.5, 249], "hand": [200, 151], "body": [99, 46, 203, 249], "unitHeight": 210 }, "companion71-child-azur-land": { "pivot": [156, 248], "hand": [223, 147], "body": [72, 82, 224, 248], "unitHeight": 210 }, "companion71-adult-ifrit-takeoff": { "pivot": [214.5, 354], "hand": [311, 152], "body": [94, 109, 312, 354], "unitHeight": 280 }, "companion71-adult-ifrit-flight": { "pivot": [214, 317], "hand": [374, 173], "body": [67, 112, 375, 317], "unitHeight": 280 }, "companion71-adult-ifrit-cast": { "pivot": [214.5, 316], "hand": [394, 166], "body": [75, 112, 395, 316], "unitHeight": 280 }, "companion71-adult-ifrit-hurt": { "pivot": [214, 355], "hand": [337, 203], "body": [139, 75, 338, 355], "unitHeight": 280 }, "companion71-adult-ifrit-land": { "pivot": [214.5, 357], "hand": [299, 201], "body": [88, 148, 331, 357], "unitHeight": 280 }, "companion71-adult-zegion-takeoff": { "pivot": [214.5, 331], "hand": [295, 131], "body": [108, 85, 296, 331], "unitHeight": 267 }, "companion71-adult-zegion-flight": { "pivot": [214, 285], "hand": [376, 157.5], "body": [63, 77, 377, 285], "unitHeight": 267 }, "companion71-adult-zegion-cast": { "pivot": [214.5, 285], "hand": [388, 149], "body": [78, 81, 389, 285], "unitHeight": 267 }, "companion71-adult-zegion-hurt": { "pivot": [214, 332], "hand": [333, 189], "body": [157, 65, 334, 332], "unitHeight": 267 }, "companion71-adult-zegion-land": { "pivot": [214.5, 336], "hand": [310, 177], "body": [110, 126, 325, 336], "unitHeight": 267 }, "companion71-baby-ifrit-aircast": { "pivot": [238, 382], "hand": [418, 257], "body": [65, 79, 419, 382], "unitHeight": 359.9 }, "companion71-baby-zegion-aircast": { "pivot": [237.5, 376], "hand": [422, 260], "body": [56, 71, 423, 376], "unitHeight": 387.8861788617886 }, "companion71-baby-lumier-aircast": { "pivot": [237.5, 381], "hand": [423, 261], "body": [79, 89, 424, 381], "unitHeight": 379.0557939914163 }, "companion71-baby-azur-aircast": { "pivot": [238, 376], "hand": [423, 262.5], "body": [81, 89, 424, 376], "unitHeight": 409.43693693693695 }, "companion71-child-ifrit-aircast": { "pivot": [238, 406], "hand": [437, 203], "body": [63, 57, 438, 406], "unitHeight": 367.85714285714283 }, "companion71-child-zegion-aircast": { "pivot": [237.5, 380], "hand": [434, 196], "body": [65, 44, 435, 380], "unitHeight": 382.15962441314554 }, "companion71-child-lumier-aircast": { "pivot": [237.5, 392], "hand": [435, 199], "body": [72, 60, 436, 392], "unitHeight": 381.0892018779343 }, "companion71-child-azur-aircast": { "pivot": [238, 394], "hand": [434, 200], "body": [73, 61, 435, 394], "unitHeight": 365.4807692307692 } };

  // js/visualScale70.js
  var HUMAN_HEIGHT = 64;
  function companionHeight70(level) {
    const lv = Math.max(1, Number(level) || 1);
    return lv < 10 ? 18 + Math.min(8, lv - 1) : lv < 20 ? 36 + (lv - 10) * 1.2 : HUMAN_HEIGHT;
  }
  function adultCompanionScale70(key2) {
    const native = { "disciple-female": 289 / 4.5, "disciple-rage": 289 / 4.5, zegion: 288 / 4.5, lumier: 216 / 4, azur: 216 / 4 };
    return native[key2] ? HUMAN_HEIGHT / native[key2] : 1;
  }

  // js/flightPose71.js
  function flightPose71(actor, animState) {
    if (animState === "cast") return "cast";
    if (actor.flightLandingTimer > 0 || actor.landingTimer > 0) return "descend";
    if (!actor.isFlying) return (actor.vy || 0) > 0 ? "descend" : "takeoff";
    return (actor.flightArtTime ?? actor.flightPoseTime ?? 1) < 0.14 ? "takeoff" : "flight";
  }

  // js/companionAction71.js
  var COMPANION_ACTION_FILES = Object.keys(actions71_geometry_default).filter((k) => k.startsWith("companion71-")).map((k) => k + ".png");
  var names = { "disciple-female": "ifrit", "disciple-rage": "ifrit", zegion: "zegion", lumier: "lumier", azur: "azur" };
  function companionActionKey71(key2, o) {
    const name = names[key2], level = o.level || o.actor?.level || 1;
    if (!name || o.formTimer > 0 || o.actor?.formTimer > 0) return null;
    const stage = level >= 20 ? "adult" : level >= 10 ? "child" : "baby";
    if (stage === "adult" && ["lumier", "azur"].includes(name)) return null;
    const a = o.actor || o, air = a.isFlying || ["fly", "jump"].includes(o.animState);
    let pose;
    if (o.hitFlash > 0 || a.hitFlash > 0) pose = "hurt";
    else if (a.landingTimer > 0) pose = "land";
    else if (air) {
      if (o.animState === "attack") {
        const phase = (o.actionTime ?? a.actionTime ?? 0) / (o.actionDuration || a.actionDuration || 0.42);
        pose = phase < 0.28 ? "takeoff" : "flight";
      } else if (o.animState === "cast") pose = stage === "adult" ? "cast" : "aircast";
      else {
        const travel = flightPose71(a, o.animState);
        pose = travel === "descend" ? "land" : travel;
      }
    } else if (o.animState === "cast" && stage !== "adult") pose = "cast";
    else return null;
    const id = `companion71-${stage}-${name}-${pose}`;
    return actions71_geometry_default[id] ? id : null;
  }
  function drawCompanionAction71(c, assets2, x, y, key2, o) {
    const id = companionActionKey71(key2, o), im = id && assets2[id + ".png"];
    if (!im) return false;
    const g = actions71_geometry_default[id], level = o.level || o.actor?.level || 1, scale = g.unitHeight / companionHeight70(level);
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    if (o.hitFlash > 0) c.filter = "brightness(1.4)";
    c.drawImage(im, -g.pivot[0] / scale, -g.pivot[1] / scale, im.width / scale, im.height / scale);
    c.restore();
    return true;
  }
  function companionActionOrigin71(a, kind) {
    if (kind === "hero" || a.formTimer > 0) return null;
    const name = a.companionId === "lam_diem" ? "lumier" : a.companionId === "hai_lam" ? "azur" : a.companionId || kind, key2 = name === "ifrit" ? "disciple-female" : name, id = companionActionKey71(key2, { ...a, animState: "cast", actor: a, level: a.level });
    if (!id) return null;
    const g = actions71_geometry_default[id], scale = g.unitHeight / companionHeight70(a.level), dir = a.flip ? -1 : 1;
    return { x: a.x + dir * (g.hand[0] - g.pivot[0]) / scale, y: a.y + (g.hand[1] - g.pivot[1]) / scale };
  }

  // js/bossEligibility.js
  function bossEligible(level, province, enemy = null) {
    return Number(level) <= Math.max(1, enemy?.level || province?.minLevel || 1) + 5;
  }

  // js/heroSkillUnlocks.js
  var HERO_SKILL_LEVELS = Object.freeze({ basic: 1, fireball: 3, dash: 5, icelance: 8, lightning: 12, clones: 18, meteor: 25, blackhole: 35, awaken: 40 });
  function heroSkillLevel(id) {
    return HERO_SKILL_LEVELS[id] ?? Infinity;
  }
  function heroSkillUnlocked(state2, id) {
    return Number(state2.level) >= heroSkillLevel(id);
  }

  // js/raceSkills.js
  var kits = {
    dragon: { clones: { name: "Long B\u1EA1o Ch\u1EA5n", mp: 40, cd: 12, power: 1.5, desc: "B\u1ED9c ph\xE1t long l\u1EF1c quanh ng\u01B0\u1EDDi, s\xE1t th\u01B0\u01A1ng lan v\xE0 \u0111\u1EA9y l\xF9i qu\xE1i; kh\xF4ng t\u1EA1o ph\xE2n th\xE2n." } },
    slime: {
      basic: { name: "D\u1ECBch quy\u1EC1n", mp: 0, cd: 0.36, power: 0.92, desc: "\u0110\u1EA5m b\u1EB1ng linh d\u1ECBch; \u0111\xF2n th\u1EE9 ba h\u1ED3i MP." },
      fireball: { name: "Ch\u01B0\u1EDFng Linh D\u1ECBch", mp: 12, cd: 1.1, power: 0.9, aoe: 46, desc: "Ph\xF3ng c\u1EA7u d\u1ECBch xanh n\u1ED5 lan trong v\xF9ng r\u1ED9ng." },
      icelance: { name: "Th\u1EE7y li\xEAn \u0111\u1EA1n", mp: 16, cd: 2.2, power: 0.65, shots: 5, slow: 4, desc: "N\u0103m tia n\u01B0\u1EDBc xuy\xEAn m\u1EE5c ti\xEAu, l\xE0m ch\u1EADm trong 4 gi\xE2y." },
      lightning: { name: "D\u1ECBch \u0102n M\xF2n", mp: 26, cd: 3.8, power: 0.8, desc: "B\u1EADt/t\u1EAFt d\u1ECBch \u0103n m\xF2n quanh ng\u01B0\u1EDDi; qu\xE1i nhi\u1EC5m ch\u1ECBu s\xE1t th\u01B0\u01A1ng th\xEAm 3 gi\xE2y. Duy tr\xEC 6 MP/s." },
      clones: { name: "T\xE1ch th\u1EC3", mp: 38, cd: 13, desc: "T\xE1ch hai b\u1EA3n sao trong 5,5 gi\xE2y, d\xF9ng k\u1EF9 n\u0103ng \u0111\xE3 m\u1EDF." },
      dash: { name: "Tr\u01B0\u1EE3t d\u1ECBch", mp: 8, cd: 1.6, distance: 118, invuln: 0.4, desc: "L\u01B0\u1EDBt xa b\u1EB1ng linh d\u1ECBch, mi\u1EC5n nhi\u1EC5m 0,4 gi\xE2y." },
      meteor: { name: "M\u01B0a axit", mp: 50, cd: 9, power: 0.8, count: 8, desc: "T\xE1m \u0111\u1EE3t d\u1ECBch r\u01A1i c\xE0n qu\xE9t ph\xEDa tr\u01B0\u1EDBc." },
      blackhole: { name: "Nu\u1ED1t ch\u1EEDng", mp: 58, cd: 12, power: 0.85, pull: 1.2, mpGain: 2, desc: "Xo\xE1y n\u01B0\u1EDBc h\xFAt qu\xE1i; m\u1ED7i nh\u1ECBp tr\xFAng m\u1EE5c ti\xEAu h\u1ED3i 2 MP." },
      awaken: { name: "Ch\xE2n th\u1EC3 Slime", mp: 0, cd: 28, desc: "Th\u1EE9c t\u1EC9nh d\u1EA1ng Slime trong 20 gi\xE2y v\xE0 h\u1ED3i \u0111\u1EA7y MP." }
    },
    demon: {
      basic: { name: "Ma quy\u1EC1n", mp: 0, cd: 0.36, power: 1.2, desc: "Quy\u1EC1n c\u1EADn chi\u1EBFn m\u1EA1nh; \u0111\xF2n th\u1EE9 ba h\u1ED3i MP." },
      fireball: { name: "Ch\u01B0\u1EDFng H\u1ECFa Ng\u1EE5c", mp: 18, cd: 1.6, power: 1.18, aoe: 30, desc: "\u0110\u1EA1n h\u1ECFa ng\u1EE5c m\u1EA1nh, v\xF9ng n\u1ED5 g\u1ECDn." },
      icelance: { name: "Ma tr\u1EA3o", mp: 20, cd: 2.3, power: 2.2, shots: 1, slow: 0, desc: "M\u1ED9t ma tr\u1EA3o l\u1EDBn xuy\xEAn m\u1EE5c ti\xEAu, s\xE1t th\u01B0\u01A1ng t\u1EADp trung." },
      lightning: { name: "Huy\u1EBFt V\u1EF1c", mp: 30, cd: 4.2, power: 1.12, desc: "B\u1EADt/t\u1EAFt huy\u1EBFt v\u1EF1c quanh ng\u01B0\u1EDDi, g\xE2y s\xE1t th\u01B0\u01A1ng v\xE0 h\xFAt 25% m\xE1u th\u1EF1c g\xE2y ra. Duy tr\xEC 7 MP/s." },
      clones: { name: "Huy\u1EBFt Li\xEAn", mp: 44, cd: 14, power: 1.1, desc: "Li\xEAn k\u1EBFt t\u1ED1i \u0111a ba k\u1EBB \u0111\u1ECBch, g\xE2y s\xE1t th\u01B0\u01A1ng v\xE0 h\xFAt 30% m\xE1u th\u1EF1c g\xE2y ra." },
      dash: { name: "\u1EA2nh b\u1ED9", mp: 12, cd: 2.1, distance: 106, invuln: 0.65, desc: "D\u1ECBch chuy\u1EC3n b\u1EB1ng b\xF3ng t\u1ED1i, mi\u1EC5n nhi\u1EC5m 0,65 gi\xE2y." },
      meteor: { name: "Tr\u1EE5 h\u1ECFa ng\u1EE5c", mp: 60, cd: 10, power: 1.45, count: 3, desc: "Ba tr\u1EE5 h\u1ECFa ng\u1EE5c g\xE2y s\xE1t th\u01B0\u01A1ng l\u1EDBn ph\xEDa tr\u01B0\u1EDBc." },
      blackhole: { name: "\u1EA4n h\u1EAFc ng\u1EE5c", mp: 65, cd: 12, power: 1.3, pull: 0, duration: 3.2, desc: "Ph\xE1p \u1EA5n g\xE2y s\xE1t th\u01B0\u01A1ng theo nh\u1ECBp, kh\xF4ng h\xFAt m\u1EE5c ti\xEAu." },
      awaken: { name: "Th\u1EE9c t\u1EC9nh \xC1c Qu\u1EF7", mp: 0, cd: 28, desc: "Th\u1EE9c t\u1EC9nh d\u1EA1ng \xC1c Qu\u1EF7 trong 20 gi\xE2y v\xE0 h\u1ED3i \u0111\u1EA7y MP." }
    }
  };
  function heroSkill(base, race = "dragon") {
    return base && kits[race]?.[base.id] ? { ...base, ...kits[race][base.id] } : base;
  }
  function heroSkillArt(id, race = "dragon") {
    if (id === "lightning" || id === "clones" && race !== "slime") return "racial-" + race + "-" + id;
    return race === "dragon" ? id : kits[race] ? race + "-" + id : id;
  }

  // assets/painted/companion-animation-geometry.js
  var companion_animation_geometry_default = { "lumier": { "cell": 384, "pivot": [192, 352], "worldScale": 4, "releaseHand": [288, 181] }, "azur": { "cell": 384, "pivot": [192, 352], "worldScale": 4, "releaseHand": [274, 182] } };

  // js/companionMotion.js
  function settleCompanionFeet(a, dt, platforms, owner = null) {
    const ground = 232, gravity = 560, previous = a.y, wasGrounded = a.isGrounded, wasFlying = a.isFlying;
    a.landingTimer = Math.max(0, (a.landingTimer || 0) - dt);
    const flying = owner?.isFlying && !owner?.isGrounded;
    if (flying) {
      a.flightPoseTime = wasFlying ? (a.flightPoseTime || 0) + dt : 0;
      a.isFlying = true;
      a.isGrounded = false;
      a.vy = 0;
      a.y += (owner.y - a.y) * (1 - Math.exp(-dt * 8));
      if (a.actionTimer <= 0) a.animState = "fly";
      return;
    }
    a.isFlying = false;
    a.vy = Number.isFinite(a.vy) ? a.vy : 0;
    if (a.isGrounded && a.desiredY < a.y - 6) {
      const step = platforms.find((p) => p.y < a.y - 5 && p.y >= a.y - 44 && a.x >= p.x - 20 && a.x <= p.x + p.w + 20);
      if (step) {
        a.vy = -220;
        a.isGrounded = false;
      }
    }
    a.vy += gravity * dt;
    a.y += a.vy * dt;
    a.isGrounded = false;
    if (a.vy >= 0) {
      const support = platforms.filter((p) => a.x >= p.x - 2 && a.x <= p.x + p.w + 2 && previous <= p.y + 1 && a.y >= p.y).sort((p, q) => p.y - q.y)[0];
      if (support) {
        a.y = support.y;
        a.vy = 0;
        a.isGrounded = true;
      }
    }
    if (a.y >= ground) {
      a.y = ground;
      a.vy = 0;
      a.isGrounded = true;
    }
    if (a.isGrounded && !wasGrounded) a.landingTimer = 0.16;
    if (!a.isGrounded && a.actionTimer <= 0) a.animState = "jump";
  }

  // js/recovery.js
  function recoverEnemy(e, dt, now = Date.now()) {
    e.lastCombatAt ??= now;
    if (e.hp > 0 && now - e.lastCombatAt >= 6e4) e.hp = Math.min(e.maxHp, e.hp + e.maxHp * 0.05 * dt);
  }
  function companionVitals88(s, d, profile = "ifrit") {
    const auto = companionAutoStats(d, profile), gear = companionGearStats(d), pet = s.pets?.find((p) => p.uid === s.activePetUid), bonus = petBonuses(pet), vit = auto.VIT + gear.VIT, intel = auto.INT + gear.INT, spi = auto.SPI + gear.SPI, all = 1 + (pet?.allStatsPct || 0);
    return { maxHp: Math.min(999999, 50 * 1.06 ** (d.level - 1) * (1 + vit * 0.01) * (1 + bonus.hp) * all), maxMp: Math.min(999999, 50 * 1.05 ** (d.level - 1) * (1 + (intel + spi) * 0.01) * (1 + bonus.mp) * all), def: Math.min(99, vit * 0.05), regen: 1 + spi * 0.01 };
  }
  function recoverParty(s, dt, player2, now = Date.now()) {
    const regen = 1 + (s.derived.spi || 0) * 0.01;
    if (s.hp > 0 && now - (s.combatAt || 0) >= 1e4) {
      s.hp = Math.min(s.derived.maxHp, s.hp + s.derived.maxHp * 0.01 * regen * dt);
      if (!player2.isFlying && !s.auraMaintained) s.mp = Math.min(s.derived.maxMp, s.mp + s.derived.maxMp * 0.02 * regen * dt);
    }
    for (const [kind, d] of [["ifrit", s.disciple], ["zegion", s.secondDisciple]]) {
      if (!d?.unlocked) continue;
      const v = companionVitals88(s, d, selectedCompanion(s, kind).profile);
      d.maxHp = v.maxHp;
      d.maxMp = v.maxMp;
      d.def = v.def;
      d.hp = Math.max(0, Math.min(v.maxHp, d.hp ?? v.maxHp));
      d.mp = Math.max(0, Math.min(v.maxMp, d.mp ?? v.maxMp));
      if (d.deadUntil && now >= d.deadUntil) {
        d.deadUntil = 0;
        d.hp = d.maxHp * 0.5;
      }
      if (d.hp > 0 && now - (d.combatAt || 0) >= 1e4) {
        d.hp = Math.min(d.maxHp, d.hp + d.maxHp * 0.01 * v.regen * dt);
        d.mp = Math.min(d.maxMp, d.mp + d.maxMp * 0.02 * v.regen * dt);
      }
    }
  }
  function hurtCompanion(d, damage, now = Date.now()) {
    if (!d?.unlocked || d.deadUntil > now) return false;
    d.maxHp ??= 50 * 1.06 ** (d.level - 1);
    d.hp = Math.max(0, (d.hp ?? d.maxHp) - mitigatedDamage102(damage, d.def || 0));
    d.combatAt = now;
    if (d.hp <= 0) d.deadUntil = now + 3e4;
    return true;
  }

  // assets/painted/terrain-geometry.js
  var terrain_geometry_default = { "cave": { "width": 433, "height": 343, "padding": 16, "surface": 0.65 }, "wood": { "width": 433, "height": 231, "padding": 16, "surface": 0.41 }, "karst": { "width": 433, "height": 323, "padding": 16, "surface": 0.58 }, "citadel": { "width": 437, "height": 213, "padding": 16, "surface": 0.46 }, "volcano": { "width": 433, "height": 249, "padding": 16, "surface": 0.34 }, "roof": { "width": 434, "height": 275, "padding": 16, "surface": 0.55 }, "dock": { "width": 432, "height": 289, "padding": 16, "surface": 0.56 }, "coast": { "width": 436, "height": 313, "padding": 16, "surface": 0.54 }, "stone": { "width": 2061, "height": 281, "padding": 16, "surface": 0.12 }, "bridge": { "width": 2133, "height": 344, "padding": 16, "surface": 0.62, "profile": [68, 44, 40.5, 37, 37, 45, 45, 43.5, 40.5, 36, 29, 22, 16.5, 14, 14, 15, 15, 13, 9, 5, 25, 23.5, 19.5, 13, 41.5, 36.5, 28.5, 25, 25, 200, 195, 160.5, 159, 162, 145, 130.5, 120, 130.5, 117.5, 107, 99.5, 95.5, 103.5, 96, 91, 87, 85, 96.5, 93.5, 92, 91, 91, 106, 106, 108, 111, 130, 133.5, 138.5, 145.5, 165, 172.5, 178, 161, 159, 208, 209, 208, 205.5, 164, 159, 179.5, 171.5, 154, 134.5, 117.5, 104, 111, 103, 88.5, 74.5, 63, 53.5, 49, 59.5, 49.5, 39.5, 32.5, 26.5, 22, 18, 33.5, 29, 24, 21, 18, 16, 16, 30.5, 29, 28, 28, 28.5, 30, 48, 49, 51, 53, 57, 78, 81, 85.5, 90.5, 106, 119, 125, 132, 156, 163, 170.5, 184.5, 161.5, 159.5, 210, 211, 211, 209, 164, 159, 185, 176.5, 160.5, 144.5, 132.5, 138.5, 128.5, 117, 108.5, 101.5, 110, 103.5, 96.5, 91, 87, 86, 98.5, 95, 93, 93, 94, 108, 109, 111, 115, 135, 139, 145, 152.5, 173.5, 181.5, 176.5, 160, 160, 209, 207.5, 202.5, 193.5, 180.5, 162, 144, 132.5, 126.5, 131.5, 121.5, 116, 114, 114, 112, 108, 102], "worldX": 1080, "worldWidth": 720 } };

  // js/vexWorld.js
  var VEX_RULES = Object.freeze({ initialCount: 3, respawnMs: 15 * 60 * 1e3, normalHp: 12e3, superHp: 36e3 });
  function vexStats(mapId, stage, level) {
    const lv = Math.min(99, Math.max(30, level || PROVINCES.find((p) => p.id === mapId)?.minLevel || 30)), superForm = stage === "super", base = mapBossProfile({ minLevel: lv });
    return { hp: base.hp * (superForm ? 4 : 2), atk: Math.ceil(base.atk * (superForm ? 2.2 : 1.5)), exp: base.exp * (superForm ? 8 : 4), gold: base.gold * (superForm ? 4 : 2) };
  }
  var IDS = Object.keys(COMPANION_CATALOG);
  var pick = (items, rng) => items[Math.min(items.length - 1, Math.floor(rng() * items.length))];
  function vexName(e) {
    return `${e.stage === "super" ? "Super Vex" : "Vex"} ${e.serial}`;
  }
  function announce(w, e, now) {
    const map = PROVINCES.find((p) => p.id === e.mapId);
    w.messages.unshift({ id: ++w.messageSerial, author: "VEX", at: now, text: `${vexName(e)} hi\u1EC7n \u0111ang xu\u1EA5t hi\u1EC7n \u1EDF ${map?.name || e.mapId}. H\xE3y t\xECm ki\u1EBFm v\xE0 \u0111\xE1nh b\u1EA1i n\xF3 \u0111\u1EC3 r\u01B0\u1EDBc \u0111\u1EC7 t\u1EED nh\xE9!` });
    w.messages = w.messages.slice(0, 100);
  }
  function spawnVexEncounter(w, now = Date.now(), rng = Math.random) {
    const occupied = new Set(w.encounters.filter((e2) => e2.stage !== "cooldown").map((e2) => e2.mapId));
    const eligible = PROVINCES.filter((p) => !HUB_MAPS.includes(p.id)), free = eligible.filter((p) => !occupied.has(p.id));
    const map = pick(free.length ? free : eligible, rng), serial = w.nextSerial++;
    const e = { id: `vex_${serial}`, serial, mapId: map.id, stage: "normal", companionId: pick(IDS, rng), level: Math.min(99, Math.max(30, map.minLevel || 30)), hp: vexStats(map.id, "normal").hp, maxHp: vexStats(map.id, "normal").hp, balanceVersion: 6, x: 1080 + rng() * 550, spawnedAt: now, readyAt: 0, revision: 0 };
    w.encounters.push(e);
    announce(w, e, now);
    return e;
  }
  function createVexWorld(now = Date.now(), rng = Math.random, count = VEX_RULES.initialCount) {
    const w = { respawnMs: VEX_RULES.respawnMs, version: 2, nextSerial: 1, messageSerial: 0, messages: [], encounters: [] };
    for (let i = 0; i < count; i++) spawnVexEncounter(w, now, rng);
    return w;
  }
  function tickVexWorld(w, now = Date.now(), rng = Math.random) {
    if ((w.version || 1) < 2) {
      w.version = 2;
      w.encounters.sort((a, b) => (b.stage === "super") - (a.stage === "super"));
      w.encounters = w.encounters.slice(0, VEX_RULES.initialCount);
      w.messages = [];
      for (const e of w.encounters) if (e.stage !== "cooldown") announce(w, e, now);
    }
    for (const e of w.encounters) if (HUB_MAPS.includes(e.mapId) || e.mapId === "trangtrai") {
      const occupied = new Set(w.encounters.map((r) => r.mapId)), eligible = PROVINCES.filter((p) => !HUB_MAPS.includes(p.id)), free = eligible.filter((p) => !occupied.has(p.id));
      e.mapId = pick(free.length ? free : eligible, rng).id;
      e.x = 1080 + rng() * 550;
      if (e.stage !== "cooldown") announce(w, e, now);
    }
    for (const e of w.encounters) if ((e.balanceVersion || 0) < 6 && e.stage !== "cooldown") {
      const hp = vexStats(e.mapId, e.stage, e.level).hp;
      e.hp = Math.max(1, Math.ceil(hp * e.hp / e.maxHp));
      e.maxHp = hp;
      e.balanceVersion = 6;
    }
    for (const e of w.encounters) if (e.stage !== "cooldown" && now - Math.max(e.spawnedAt ?? now, e.lastCombatAt || 0) >= 18e5) {
      e.stage = "cooldown";
      e.hp = 0;
      e.readyAt = now + VEX_RULES.respawnMs;
      e.revision++;
    }
    for (const e of [...w.encounters]) if (e.stage === "cooldown" && now >= e.readyAt) {
      w.encounters = w.encounters.filter((v) => v !== e);
      spawnVexEncounter(w, now, rng);
    }
    return w;
  }
  function defeatVexEncounter(w, id, stage, now = Date.now()) {
    const e = w.encounters.find((e2) => e2.id === id);
    if (!e || e.stage !== stage || stage === "cooldown") return { ok: false };
    e.revision++;
    if (stage === "normal") {
      e.stage = "super";
      e.spawnedAt = now;
      e.hp = e.maxHp = vexStats(e.mapId, "super", e.level).hp;
      announce(w, e, now);
      return { ok: true, transformed: true, id, companionId: e.companionId };
    }
    e.stage = "cooldown";
    e.hp = 0;
    e.readyAt = now + ([9e5, 18e5].includes(w.respawnMs) ? w.respawnMs : VEX_RULES.respawnMs);
    return { ok: true, completed: true, id, companionId: e.companionId };
  }
  function awardVexCompanion(state2, id) {
    ensureCollection(state2);
    const record = state2.companionRoster[id];
    if (!record) return { success: false };
    if (record.owned) {
      state2.companionTickets ??= {};
      state2.companionTickets.exchange = (state2.companionTickets.exchange || 0) + 1;
      return { success: true, id, name: COMPANION_CATALOG[id].name, duplicate: true };
    }
    record.owned = true;
    let slot = null;
    if (!state2.disciple.unlocked) slot = "ifrit";
    else if (!state2.secondDisciple.unlocked) slot = "zegion";
    if (slot) equipCompanion(state2, id, slot);
    return { success: true, id, name: COMPANION_CATALOG[id].name, slot };
  }
  function vexEnemy(record) {
    return { uid: `${record.id}_${record.stage}`, encounterId: record.id, vexStage: record.stage, escortId: record.companionId, name: vexName(record), fx: record.stage === "super" ? "super-vex" : "vex", isBoss: true, isRecruitBoss: true, level: record.level || Math.min(99, Math.max(30, PROVINCES.find((p) => p.id === record.mapId)?.minLevel || 30)), isFlying: false, jewel: null, x: record.x, y: 232, homeX: record.x, vy: 0, hp: record.hp, maxHp: record.maxHp, atk: vexStats(record.mapId, record.stage, record.level).atk, exp: vexStats(record.mapId, record.stage, record.level).exp, gold: vexStats(record.mapId, record.stage, record.level).gold, flip: true, hitFlash: 0, slowTimer: 0, attackCd: 2, seed: record.serial, animTime: 0, animState: "idle", telegraph: 0, pulseCd: 4, escort: { x: record.x + 60, y: 232, attackCd: 2, animTime: 0, animState: "idle" } };
  }
  function syncVexMap(state2, world2, now = Date.now()) {
    state2.vexWorld ??= createVexWorld(now);
    if (!state2.vexShared) tickVexWorld(state2.vexWorld, now);
    const records = state2.vexWorld.encounters.filter((e) => !HUB_MAPS.includes(world2.province.id) && !world2.province.isFarm && e.mapId === world2.province.id && e.stage !== "cooldown" && !state2.vexPending?.includes(e.id));
    for (const e of world2.enemies.filter((e2) => e2.encounterId)) {
      const record = records.find((r) => r.id === e.encounterId && r.stage === e.vexStage);
      if (record) {
        record.hp = Math.max(1, e.hp);
        record.x = e.x;
      }
    }
    world2.enemies = world2.enemies.filter((e) => !e.encounterId || records.some((r) => r.id === e.encounterId && r.stage === e.vexStage));
    for (const record of records) if (!world2.enemies.some((e) => e.encounterId === record.id && e.vexStage === record.stage)) world2.enemies.push(vexEnemy(record));
  }

  // js/recruitment.js
  function updateRecruitBoss(e, dt, player2, onHit) {
    e.animTime += dt;
    e.actionTime = e.animState === e.lastAnimState ? (e.actionTime || 0) + dt : 0;
    e.lastAnimState = e.animState;
    const near = Math.hypot(player2.x - e.x, player2.y - e.y) < 80;
    if (!e.engaged && !near) {
      e.animState = "idle";
      return;
    }
    const escort = e.escort;
    if (escort) {
      escort.animTime += dt;
      escort.castTimer = Math.max(0, (escort.castTimer || 0) - dt);
      const targetX = e.x + (e.flip ? 60 : -60), dx = targetX - escort.x;
      escort.x += dx * (1 - Math.exp(-dt * 4));
      escort.flip = e.flip;
      escort.animState = escort.castTimer > 0 ? "attack" : Math.abs(dx) > 5 ? "walk" : "idle";
      escort.attackCd -= dt;
      if (escort.attackCd <= 0 && Math.hypot(player2.x - escort.x, player2.y - escort.y) < 45) {
        escort.attackCd = e.vexStage === "super" ? 1.6 : 2.5;
        escort.animState = "attack";
        escort.castTimer = 0.35;
        escort.targetX = player2.x;
        escort.targetY = player2.y - 25;
        onHit({ ...e, atk: e.atk * 0.22 });
      }
    }
    for (const k of ["attackCd", "hitFlash", "slowTimer", "pulseCd"]) e[k] = Math.max(0, e[k] - dt);
    const distance = Math.hypot(player2.x - e.x, player2.y - e.y);
    e.flip = player2.x < e.x;
    if (e.telegraph > 0) {
      e.telegraph = Math.max(0, e.telegraph - dt);
      e.animState = "cast";
      if (e.telegraph === 0 && (e.vexStage === "super" ? Math.abs(player2.x - e.x) < 300 && Math.abs(player2.y - e.y) < 60 : Math.hypot(player2.x - e.pulseX, player2.y - e.pulseY) < 65)) onHit({ ...e, atk: e.atk * 1.45 });
    } else if (distance < 550 && e.pulseCd <= 0) {
      e.telegraph = 1.05;
      e.pulseX = player2.x;
      e.pulseY = player2.y;
      e.pulseCd = e.vexStage === "super" ? 2.8 : e.hp / e.maxHp < 0.5 ? 3.5 : 5;
      e.animState = "cast";
    } else if (e.engaged && distance > 30 && distance < 650) {
      e.x += Math.sign(player2.x - e.x) * (e.slowTimer > 0 ? 40 : 68) * dt;
      e.animState = "walk";
    } else if (distance <= 38 && e.attackCd <= 0) {
      e.animState = "attack";
      e.attackCd = 1.15;
      onHit({ ...e, atk: e.atk * (e.hp / e.maxHp < 0.5 ? 1.3 : 1) });
    } else e.animState = e.attackCd > 0.8 ? "attack" : "idle";
    e.x = Math.max(430, Math.min(1850, e.x));
    e.y = 232;
  }

  // js/world.js
  var WORLD_W = 1920;
  var WORLD_H = 270;
  var GROUND_Y = 232;
  var GRAVITY = 560;
  var MONOLITH_Y = GROUND_Y;
  var PLATFORMS = [];
  function provincePlatforms(id) {
    if (id === "trangtrai") return [];
    const groups = { cave: ["ninhbinh", "tuyenquang", "langson", "thanhhoa"], wood: ["bacninh", "hungyen", "thainguyen", "laocai", "dienbien", "lamdong"], karst: ["quangninh", "phutho", "caobang", "sonla", "laichau", "tayninh", "angiang"], citadel: ["hue"], volcano: ["gialai", "daklak", "quangngai"], roof: ["dongnai"], dock: ["dongthap", "vinhlong", "cantho", "camau"], coast: ["haiphong", "nghean", "hatinh", "khanhhoa"] };
    const style = HUB_MAPS.includes(id) ? "stone" : Object.keys(groups).find((k) => groups[k].includes(id)) || "stone", g = terrain_geometry_default[style];
    const positions = HUB_MAPS.includes(id) ? [[1120, 160], [1500, 140]] : [[600, 125], [1120, 150], [1510, 130]];
    const layout = positions.map(([x, w]) => ({ x, w, style, y: GROUND_Y - w * g.height / g.width * (1 - g.surface), baseY: GROUND_Y }));
    if (id === "danang") {
      const b = terrain_geometry_default.bridge, h = b.worldWidth * b.height / b.width, road = { x: b.worldX, y: GROUND_Y - h * (1 - b.surface), w: b.worldWidth, style: "bridge", visual: true, baseY: GROUND_Y };
      return [road, ...b.profile.map((y, i) => ({ x: b.worldX + i * b.worldWidth / b.profile.length, w: b.worldWidth / b.profile.length, y: GROUND_Y - h + y * b.worldWidth / b.width, style: "bridge", visual: false, baseY: GROUND_Y }))].sort((a, b2) => a.y - b2.y);
    }
    return layout;
  }
  var FARM_PLOT_POSITIONS = [
    { id: 0, x: 245, y: GROUND_Y },
    { id: 1, x: 277, y: GROUND_Y },
    { id: 2, x: 309, y: GROUND_Y },
    { id: 3, x: 341, y: GROUND_Y },
    { id: 4, x: 373, y: GROUND_Y },
    { id: 5, x: 405, y: GROUND_Y }
  ];
  var FLYING_TYPES = /* @__PURE__ */ new Set(["flying-skull", "bat", "wisp", "ghost", "butterfly", "jellyfish"]);
  var WorldManager = class {
    constructor() {
      this.province = getProvince("hanoi");
      this.region = getRegion(1);
      this.enemies = [];
      this.drops = [];
      this.bossSpawnTimer = 6;
      this.nextUid = 1;
    }
    loadProvince(provinceId) {
      this.province = getProvince(provinceId);
      PLATFORMS.splice(0, PLATFORMS.length, ...provincePlatforms(this.province.id));
      this.region = getRegion(this.province.regionId);
      this.enemies = [];
      this.drops = [];
      this.bossSpawnTimer = 7;
      if (this.province.isFarm || HUB_MAPS.includes(this.province.id)) return;
      for (let i = 0; i < 7; i++) {
        this.spawnMonster(500 + i * 165 + (Math.random() * 30 - 15));
      }
    }
    spawnMonster(xOverride = null, isBoss = false) {
      const prov = this.province;
      if (prov.isFarm || HUB_MAPS.includes(prov.id)) return;
      if (isBoss) {
        const b = { ...prov.boss, ...mapBossProfile(prov) };
        this.enemies.push({
          uid: "e_" + this.nextUid++,
          name: b.name,
          fx: b.fx,
          isBoss: true,
          level: Math.max(1, prov.minLevel || 1),
          mp: b.mp,
          maxMp: b.mp,
          isFlying: FLYING_TYPES.has(b.fx),
          jewel: b.jewel !== void 0 ? b.jewel : null,
          x: 1680,
          y: FLYING_TYPES.has(b.fx) ? 168 : GROUND_Y,
          vy: 0,
          hp: b.hp,
          maxHp: b.hp,
          atk: b.atk,
          exp: b.exp,
          gold: b.gold,
          flip: true,
          hitFlash: 0,
          slowTimer: 0,
          attackCd: 1.5,
          seed: this.nextUid * 17 % 97 + 1,
          fxInst: null
        });
        return;
      }
      const list = prov.monsters;
      const source = list[Math.floor(Math.random() * list.length)], level = Math.max(1, (prov.minLevel || 1) + Math.floor(Math.random() * Math.min(3, Math.max(1, (prov.maxLevel || Math.min(120, (prov.minLevel || 1) + 2)) - (prov.minLevel || 1) + 1)))), tmpl = { ...source, ...mapMonsterProfile(prov, source, level) };
      const isFlying = FLYING_TYPES.has(tmpl.fx);
      const x = xOverride ?? 490 + Math.random() * 1160;
      const y = isFlying ? 105 + Math.random() * 75 : GROUND_Y;
      this.enemies.push({
        uid: "e_" + this.nextUid++,
        name: tmpl.name,
        fx: tmpl.fx,
        isBoss: false,
        level: tmpl.level,
        isFlying,
        x,
        y,
        homeX: x,
        homeY: y,
        vy: 0,
        hp: tmpl.hp,
        maxHp: tmpl.hp,
        atk: tmpl.atk,
        exp: tmpl.exp,
        gold: tmpl.gold,
        flip: Math.random() < 0.5,
        hitFlash: 0,
        slowTimer: 0,
        attackCd: 1.2 + Math.random(),
        seed: this.nextUid * 31 % 97 + 1,
        fxInst: null
      });
    }
    spawnDrop(x, y, type, value = 1, label = "") {
      this.drops.push({
        uid: "d_" + this.nextUid++,
        x: Math.max(40, Math.min(WORLD_W - 40, x + (Math.random() * 20 - 10))),
        y: Math.min(GROUND_Y, y),
        vy: -95,
        type,
        value,
        label,
        age: 0
      });
    }
    update(dt, player2, onEnemyAttackPlayer2) {
      if (this.province.isFarm || HUB_MAPS.includes(this.province.id)) return;
      const normals = this.enemies.filter((e) => !e.isBoss);
      if (normals.length < 7) {
        this.spawnMonster();
      }
      const hasBoss = this.enemies.some((e) => e.isBoss && !e.isRecruitBoss);
      if (!hasBoss) {
        this.bossSpawnTimer -= dt;
        if (this.bossSpawnTimer <= 0) {
          this.spawnMonster(1680, true);
          this.bossSpawnTimer = 20;
        }
      }
      for (const e of this.enemies) {
        recoverEnemy(e, dt);
        if (e.fearTimer > 0) {
          e.fearTimer = Math.max(0, e.fearTimer - dt);
          continue;
        }
        if (e.isRecruitBoss) {
          updateRecruitBoss(e, dt, player2, onEnemyAttackPlayer2);
          continue;
        }
        if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt);
        if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
        if (e.attackCd > 0) e.attackCd = Math.max(0, e.attackCd - dt);
        const speedMul = e.slowTimer > 0 ? 0.6 : 1;
        const dx = player2.x - e.x;
        const dy = player2.y - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist < (e.isBoss ? 250 : 175) && player2.x > 420) {
          if (Math.abs(dx) > 4) e.flip = dx < 0;
          if (dist > 24) {
            const spd = (e.isBoss ? 44 : 34) * speedMul;
            if (Math.abs(dx) > 8) e.x += Math.sign(dx) * Math.min(Math.abs(dx) - 8, spd * dt);
            if (e.isFlying) {
              if (Math.abs(dy) > 8) e.y += Math.sign(dy) * Math.min(Math.abs(dy) - 8, spd * 0.75 * dt);
            } else if (player2.y < e.y - 24 && e.y >= GROUND_Y - 1) {
              e.vy = -175;
            }
          } else if (e.attackCd <= 0) {
            e.attackCd = e.isBoss ? 1.3 : 1.7;
            onEnemyAttackPlayer2(e);
          }
        } else {
          const hdx = (e.homeX || 800) - e.x;
          if (Math.abs(hdx) > 48) {
            e.x += Math.sign(hdx) * 18 * speedMul * dt;
            e.flip = hdx < 0;
          }
          if (e.isFlying && e.homeY) {
            e.y += (e.homeY - e.y) * dt * 1.5;
          }
        }
        if (!e.isFlying) {
          e.vy += GRAVITY * dt;
          e.y += e.vy * dt;
          if (e.y >= GROUND_Y) {
            e.y = GROUND_Y;
            e.vy = 0;
          }
        } else {
          e.y = Math.max(52, Math.min(GROUND_Y - 12, e.y));
        }
        e.x = Math.max(430, Math.min(WORLD_W - 50, e.x));
      }
      for (const d of this.drops) {
        d.age += dt;
        if (d.magnetized) continue;
        if (d.y < GROUND_Y) {
          d.vy += GRAVITY * 0.65 * dt;
          d.y += d.vy * dt;
          for (const p of PLATFORMS) {
            if (d.vy > 0 && d.x >= p.x && d.x <= p.x + p.w && d.y >= p.y && d.y <= p.y + 8) {
              d.y = p.y;
              d.vy = 0;
            }
          }
          if (d.y >= GROUND_Y) {
            d.y = GROUND_Y;
            d.vy = 0;
          }
        }
      }
      this.drops = this.drops.filter((d) => d.age < 35);
    }
  };

  // js/skillMastery.js
  var skillXpForNext = (level) => 30 * level * level;
  function masteryRecord(state2, kind, id) {
    const owner = kind === "ifrit" ? state2.disciple : kind === "zegion" ? state2.secondDisciple : state2;
    owner.skillMastery ??= {};
    return owner.skillMastery[id] ??= { level: 1, exp: 0 };
  }
  function trainSkill(state2, kind, id, amount = 1) {
    const r = masteryRecord(state2, kind, id);
    if (r.level >= 9) {
      r.exp = 0;
      return r;
    }
    const before = r.level;
    r.exp += Math.max(0, amount);
    while (r.level < 9 && r.exp >= skillXpForNext(r.level)) {
      r.exp -= skillXpForNext(r.level);
      r.level++;
    }
    if (r.level === 9) r.exp = 0;
    if (kind === "hero" && r.level !== before) state2.statsDirty = true;
    return r;
  }
  function skillPower(state2, kind, id) {
    return 1 + (masteryRecord(state2, kind, id).level - 1) * 0.08;
  }
  function skillCooldown(state2, kind, id, base) {
    const minimum = { basic: 0.32, fireball: 1, dash: 2, icelance: 4, mist: 6, lightning: 8, clones: 14, meteor: 20, blackhole: 26, awaken: 40, transform: 40 };
    return Math.max(base, minimum[id] || base) * (1 - (masteryRecord(state2, kind, id).level - 1) * 0.04);
  }

  // js/actorAbilities.js
  var HERO_KIT = [{ id: "awaken", cd: 30 }, { id: "fireball", cd: 1.3 }, { id: "lightning", cd: 3.5 }, { id: "icelance", cd: 2 }, { id: "meteor", cd: 9 }, { id: "blackhole", cd: 11 }, { id: "dash", cd: 1.8 }, { id: "clones", cd: 18 }, { id: "basic", cd: 0.6 }];
  function initAbilityActor(a) {
    a.cooldowns ??= {};
    a.clones ??= [];
    a.formTimer ??= 0;
    a.actionTimer ??= 0;
    a.actionTime ??= 0;
    a.animTime ??= 0;
    a.ghosts ??= [];
    a.skillCursor ??= 0;
    return a;
  }
  function actorKit(state2, kind) {
    if (kind !== "hero") return unlockedCompanionSkills(state2, kind);
    const kit = HERO_KIT.filter((s) => heroSkillUnlocked(state2, s.id));
    return state2.heroRace && state2.heroRace !== "dragon" ? kit.map((s) => heroSkill(s, state2.heroRace)) : kit;
  }
  function move(a, x, y, dt) {
    a.desiredY = y;
    const dx = x - a.x;
    if (Math.abs(dx) < 8) return false;
    const step = Math.min(Math.abs(dx), (a.moveSpeed || 115) * dt);
    a.x += Math.sign(dx) * step;
    a.moveDistance = (a.moveDistance || 0) + step;
    a.flip = dx < 0;
    return true;
  }
  function abilityOrigin(a, kind) {
    const poseOrigin = companionActionOrigin71(a, kind);
    if (poseOrigin) return poseOrigin;
    const dir = a.flip ? -1 : 1;
    if (kind !== "hero" && a.level < 20 && !(a.formTimer > 0)) {
      const h = companionHeight70(a.level);
      return { x: a.x + dir * h * 0.28, y: a.y - h * 0.6 };
    }
    const g = companion_animation_geometry_default[a.companionId === "lam_diem" ? "lumier" : a.companionId === "hai_lam" ? "azur" : ""];
    if (g && !(a.formTimer > 0)) {
      const scale = adultCompanionScale70(a.companionId === "lam_diem" ? "lumier" : "azur");
      return { x: a.x + dir * (g.releaseHand[0] - g.pivot[0]) / g.worldScale * scale, y: a.y + (g.releaseHand[1] - g.pivot[1]) / g.worldScale * scale };
    }
    if (a.formTimer > 0 && ["lam_diem", "hai_lam"].includes(a.companionId)) return { x: a.x + dir * (a.companionId === "lam_diem" ? 20 : 36), y: a.y - (a.companionId === "lam_diem" ? 18 : 16) };
    return { x: a.x + dir * (a.formTimer > 0 ? kind === "hero" ? a.race === "slime" ? 18 : a.race === "demon" ? 24 : 38 : 30 : kind === "hero" ? 15 : 15 / 0.82), y: a.y - (a.formTimer > 0 ? kind === "zegion" ? 32 : kind === "hero" ? a.race === "slime" ? 22 : a.race === "demon" ? 48 : 66 : 49 : kind === "hero" ? 35 : 35 / 0.82) };
  }
  function castActorAbility(id, a, kind, state2, world2, combat2, target, { echo = false, scale = 1 } = {}) {
    a.level = kind === "hero" ? state2.level : (kind === "ifrit" ? state2.disciple : state2.secondDisciple).level;
    if (kind === "hero") a.race = state2.heroRace || "dragon";
    else a.companionId = selectedCompanion(state2, kind).id;
    a.ownerKind = kind;
    const kit = actorKit(state2, kind), spec = kit.find((s) => s.id === id);
    if (!spec) return false;
    if (kind !== "hero" && !echo) {
      const config = kind === "ifrit" ? state2.disciple : state2.secondDisciple, cost = id === "basic" ? 0 : 6;
      config.maxMp ??= 50 * 1.05 ** (config.level - 1);
      config.mp ??= config.maxMp;
      if (config.deadUntil > Date.now() || config.mp < cost) return false;
      config.mp -= cost;
      config.combatAt = Date.now();
    }
    if (!echo) trainSkill(state2, kind, id);
    const base = kind === "hero" ? state2.derived.spellAtk : companionPower(state2, kind), power = base * (spec.mult ?? 1) * (echo ? 0.35 : scale) * (a.formTimer > 0 ? 1.3 : 1) * (kind === "ifrit" && state2.disciple.rageTimer > 0 ? 1.2 : 1);
    if (id === "transform" || id === "awaken") {
      a.formTimer = echo ? 3.5 : 10;
      a.formFlash = 0.6;
      return true;
    }
    if (id === "clones") {
      if (echo) return true;
      if (a.clones.length >= 2) return false;
      a.clones = [-22, 22].map((dx) => initAbilityActor({ x: a.x + dx, y: a.y, flip: a.flip, life: 5.5, timer: 5.5, animState: "idle", animTime: 0, level: a.level, companionId: a.companionId, race: a.race, isFlying: !!a.isFlying, isGrounded: !!a.isGrounded, ownerKind: kind, skillCursor: a.skillCursor, castCount: 0 }));
      return true;
    }
    if (id === "mist") {
      a.mistTimer = 4;
      return true;
    }
    if (id === "basic") {
      if (target && target.hp > 0 && Math.hypot(target.x - a.x, target.y - a.y) < 45) {
        combat2.damageEnemy(target, power * (kind === "hero" ? spec.power || 1 : 1) * skillPower(state2, kind, "basic"), state2, world2, a);
        a.attackVfx = 0.18;
      }
      return true;
    }
    if (id === "dash") {
      const dir = a.flip ? -1 : 1;
      a.ghosts = [{ x: a.x, y: a.y, flip: a.flip, alpha: 0.6 }];
      a.x = Math.max(20, Math.min(1900, a.x + dir * Math.min(70, target ? Math.max(0, Math.abs(target.x - a.x) - 18) : 70)));
      return true;
    }
    const d = { ...state2.derived, spellAtk: power, physAtk: power };
    combat2.releaseSkill(id, a, state2, world2, d, { origin: abilityOrigin(a, kind), owner: kind, echo });
    return true;
  }
  function stepActor(dt, a, kind, state2, world2, combat2, target, echo = false) {
    initAbilityActor(a);
    a.hitFlash = Math.max(0, (a.hitFlash || 0) - dt);
    a.attackVfx = Math.max(0, (a.attackVfx || 0) - dt);
    a.animTime += dt;
    a.animT = a.animTime;
    a.actionTime += dt;
    a.actionTimer = Math.max(0, a.actionTimer - dt);
    const wasForm = a.formTimer > 0;
    a.formTimer = Math.max(0, a.formTimer - dt);
    if (wasForm && a.formTimer === 0) a.formFlash = 0.4;
    a.formFlash = Math.max(0, (a.formFlash || 0) - dt);
    a.mistTimer = Math.max(0, (a.mistTimer || 0) - dt);
    for (const k of Object.keys(a.cooldowns)) a.cooldowns[k] = Math.max(0, a.cooldowns[k] - dt);
    if (a.pendingAbility) {
      a.pendingAbility.remaining -= dt;
      if (a.pendingAbility.remaining <= 0) {
        const pending4 = a.pendingAbility;
        a.pendingAbility = null;
        if (world2.enemies.includes(pending4.target) && pending4.target.hp > 0) {
          castActorAbility(pending4.id, a, kind, state2, world2, combat2, pending4.target, { echo });
          a.castCount = (a.castCount || 0) + 1;
          a.castHistory ??= [];
          a.castHistory.push(pending4.id);
          if (a.castHistory.length > 12) a.castHistory.shift();
        }
      }
    }
    if (a.mistTimer > 0) {
      for (const e of world2.enemies) if (e.hp > 0 && Math.hypot(e.x - a.x, e.y - a.y) < 90) e.slowTimer = Math.max(e.slowTimer || 0, 0.65);
    }
    if (!target) {
      if (a.actionTimer <= 0) a.animState = "idle";
      return;
    }
    if (a.actionTimer <= 0) a.flip = target.x < a.x;
    const distance = Math.hypot(target.x - a.x, target.y - a.y), kit = actorKit(state2, kind);
    if (a.actionTimer <= 0) {
      a.animState = "idle";
      let chosen;
      for (let i = 0; i < kit.length; i++) {
        const index = (a.skillCursor + i) % kit.length, s = kit[index];
        if ((a.cooldowns[s.id] || 0) > 0) continue;
        if (kind !== "hero" && !echo && s.id !== "basic" && ((kind === "ifrit" ? state2.disciple : state2.secondDisciple).mp ?? 50) < 6) continue;
        if (s.id === "basic" && distance > 42 || s.id === "mist" && distance > 120 || s.id === "lightning" && distance > 210) continue;
        if (echo && s.id === "clones" && (a.cooldowns.clones || 0) > 0) continue;
        chosen = s;
        a.skillCursor = (index + 1) % kit.length;
        break;
      }
      if (chosen && distance <= 310) {
        a.cooldowns[chosen.id] = skillCooldown(state2, kind, chosen.id, chosen.cd) / (1 + (kind === "hero" ? 0 : ((kind === "ifrit" ? state2.disciple : state2.secondDisciple).autoStats?.SPI || 0) + companionGearStats(kind === "ifrit" ? state2.disciple : state2.secondDisciple).SPI) * 2e-3);
        a.animState = chosen.id === "basic" ? "attack" : "cast";
        a.skillId = ["fireball", "icelance", "lightning"].includes(chosen.id) ? chosen.id : "fireball";
        a.actionTime = 0;
        a.actionDuration = 0.42;
        a.actionTimer = 0.55;
        a.pendingAbility = { id: chosen.id, target, remaining: 0.16 };
      } else if (distance > 32 && move(a, target.x + (target.x > a.x ? -26 : 26), target.y, dt)) a.animState = "walk";
    }
  }
  function updateEchoes(dt, clones, kind, state2, world2, combat2, owner = null) {
    for (const c of clones) {
      c.life = (c.life ?? c.timer) - dt;
      c.timer = c.life;
      if (c.life <= 0) {
        c.pendingAbility = null;
        continue;
      }
      const target = world2.enemies.filter((e) => e.hp > 0).sort((a, b) => Math.hypot(a.x - c.x, a.y - c.y) - Math.hypot(b.x - c.x, b.y - c.y))[0];
      stepActor(dt, c, kind, state2, world2, combat2, target, true);
      settleCompanionFeet(c, dt, world2.platforms || PLATFORMS, owner);
    }
    return clones.filter((c) => c.life > 0);
  }
  function updateAbilityCompanion(dt, a, kind, player2, state2, world2, combat2) {
    initAbilityActor(a);
    a.ownerKind = kind;
    const config = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    if (!config.unlocked || config.deadUntil > Date.now()) {
      a.clones = [];
      a.pendingAbility = null;
      return;
    }
    a.level = config.level;
    a.companionId = selectedCompanion(state2, kind).id;
    a.moveSpeed = 115 + ((config.autoStats?.AGI || 0) + companionGearStats(config).AGI) * 0.15;
    const mode = config.mode, gap = state2.awakenedTimer > 0 ? 125 : state2.activeMount !== "none" ? 90 : 54, sign = (player2.flip ? -1 : 1) * (kind === "ifrit" ? -1 : 1), tx = Math.max(20, Math.min(1900, player2.x + gap * sign));
    if (["defend", "follow"].includes(mode) && Math.hypot(a.x - player2.x, a.y - player2.y) > 360) {
      a.x = tx;
      a.y = player2.y;
      a.vy = 0;
      a.isGrounded = false;
      a.pendingAbility = null;
    }
    const range = mode === "attack" ? Infinity : mode === "defend" ? 160 : mode === "follow" ? 330 : 0;
    const target = world2.enemies.filter((e) => e.hp > 0 && (!e.isBoss || bossEligible(Math.max(state2.level, config.level), world2.province, e)) && Math.hypot(e.x - player2.x, e.y - player2.y) < range).sort((x, y) => Math.hypot(x.x - a.x, x.y - a.y) - Math.hypot(y.x - a.x, y.y - a.y))[0];
    if (mode === "rest") {
      if (!a.pendingAbility?.manual) a.pendingAbility = null;
      stepActor(dt, a, kind, state2, world2, combat2, null);
      if (a.actionTimer <= 0) a.animState = "idle";
    } else {
      stepActor(dt, a, kind, state2, world2, combat2, target);
      if (!target && a.actionTimer <= 0) a.animState = mode === "attack" ? "idle" : move(a, tx, player2.y, dt) ? "walk" : "idle";
    }
    if (mode === "rest" || mode === "attack" && !target) a.desiredY = a.y;
    const guide = mode === "attack" ? target?.isFlying ? { isFlying: true, isGrounded: false, y: target.y } : null : mode !== "rest" ? player2 : null;
    settleCompanionFeet(a, dt, world2.platforms || PLATFORMS, guide);
    a.clones = updateEchoes(dt, a.clones, kind, state2, world2, combat2, a);
  }

  // js/zegion.js
  var ZEGION_SKILLS = COMPANION_SKILLS.zegion;
  function ensureZegion(state2) {
    return ensureCompanionProgression(state2);
  }
  function createZegionActor() {
    return { x: 210, y: 232, vy: 0, isGrounded: true, isFlying: false, desiredY: 232, flip: false, animState: "idle", animTime: 0, actionTime: 0, actionTimer: 0, attackCd: 0, mistCd: 0, cloneCd: 0, mistTimer: 0, clones: [], pendingStrike: null };
  }
  function resetZegion(actor, player2) {
    Object.assign(actor, createZegionActor(), { x: player2.x + 54, y: player2.y });
  }
  function updateZegion(dt, actor, player2, state2, world2, combat2) {
    ensureCompanionProgression(state2);
    updateAbilityCompanion(dt, actor, "zegion", player2, state2, world2, combat2);
  }

  // assets/painted/transform-geometry.js
  var transform_geometry_default = { "dragon": { "cell": 768, "columns": 4, "count": 12, "pivot": [384, 700], "worldScale": 4.5, "source": "exec-0a328d65-b84d-41a1-86f0-b7989f5c7e3d.png", "sha256": "67f18813c8025bde0e1c5100fb9674aaff0ed814f906d26c349e69de00391cf4", "mouth": [556, 403] }, "disciple-female": { "cell": 480, "columns": 4, "count": 12, "pivot": [224, 392], "worldScale": 4.5, "source": "exec-3cdf1a53-0545-4c78-b0a9-d1edb483c784.png", "sha256": "4ed918aac3c4c1b4a51ceb892e118ce959d109677ec2ba7b0d9b7ed1e7354832" }, "disciple-rage": { "cell": 480, "columns": 4, "count": 12, "pivot": [224, 392], "worldScale": 4.5, "source": "exec-1930279a-309d-4d46-b1ed-e7fbb0ac27fe.png", "sha256": "38c5171d079e785ea3bba362a2989b2aa83911942dcd607ddb7d171bf4180d8a" }, "zegion": { "cell": 480, "columns": 4, "count": 16, "pivot": [224, 392], "worldScale": 4.5, "source": "exec-7a8d49a5-c4d6-4d8b-8484-9f4968964cc1.png" }, "ifrit-dragon": { "cell": 640, "columns": 4, "count": 12, "pivot": [320, 590], "worldScale": 4.5, "source": "exec-31dc5a2d-c5e3-466e-ac1a-ba8076ca86ff.png" }, "zegion-beetle": { "cell": 640, "columns": 4, "count": 12, "pivot": [320, 590], "worldScale": 4.5, "source": "exec-f1f25e56-8297-43d5-b5a5-beff1251d763.png" } };

  // js/transformations.js
  var RAGE_DURATION = 12;
  var RAGE_COOLDOWN = 45;
  function ensureTransformations(state2) {
    state2.heroRace = heroRace(state2).id;
    const d = state2.disciple;
    for (const key2 of ["rageTimer", "rageCooldown", "formFlash"]) if (!Number.isFinite(d[key2]) || d[key2] < 0) d[key2] = 0;
    if (d.name === "Ti\u1EC3u \u0110\u1ED3ng Linh \u1EA4n") d.name = "Ifrit";
    if (!Number.isFinite(state2.heroTransformFlash)) state2.heroTransformFlash = 0;
    return state2;
  }
  function heroForm(state2) {
    return state2.awakenedTimer > 0 ? heroRace(state2).form : "human";
  }
  function discipleForm(state2) {
    return state2.disciple.rageTimer > 0 ? "rage" : "female";
  }
  function activateDiscipleRage(state2) {
    ensureTransformations(state2);
    const d = state2.disciple;
    if (!d.unlocked || d.rageTimer > 0 || d.rageCooldown > 0) return false;
    d.rageTimer = RAGE_DURATION;
    d.rageCooldown = RAGE_COOLDOWN;
    d.formFlash = 0.65;
    return true;
  }
  function tickTransformations(state2, dt) {
    ensureTransformations(state2);
    const d = state2.disciple, wasRage = d.rageTimer > 0;
    d.rageTimer = Math.max(0, d.rageTimer - dt);
    d.rageCooldown = Math.max(0, d.rageCooldown - dt);
    d.formFlash = Math.max(0, d.formFlash - dt);
    state2.heroTransformFlash = Math.max(0, state2.heroTransformFlash - dt);
    if (wasRage && d.rageTimer === 0) d.formFlash = 0.5;
    if (d.mode !== "rest" && d.rageCooldown <= 0 && (state2.awakenedTimer > 0 || state2.hp > 0 && state2.hp / state2.derived.maxHp < 0.35)) activateDiscipleRage(state2);
  }
  function dragonSkillOrigin(player2) {
    const dir = player2.flip ? -1 : 1;
    const g = transform_geometry_default.dragon;
    return { x: player2.x + dir * (g.mouth[0] - g.pivot[0]) / g.worldScale, y: player2.y + (g.mouth[1] - g.pivot[1]) / g.worldScale };
  }
  function tickHeroAwakening(state2, dt) {
    const before = state2.awakenedTimer || 0;
    state2.awakenedTimer = Math.max(0, before - Math.max(0, dt));
    return before > 0 && state2.awakenedTimer === 0;
  }

  // js/evolution.js
  var EVOLUTIONS = [
    { species: "human", id: "novice", level: 1, name: "Ph\xE1p S\u01B0 T\u1EADp S\u1EF1", description: "Nh\xE2n v\u1EADt ng\u01B0\u1EDDi, r\xE8n luy\u1EC7n v\xF5 thu\u1EADt v\xE0 ph\xE9p thu\u1EADt \u0111\u1EA7u ti\xEAn." },
    { species: "human", id: "adept", level: 10, name: "Chi\u1EBFn Ph\xE1p S\u01B0", description: "M\u1EDF v\xF5 ph\u1EE5c chi\u1EBFn \u0111\u1EA5u, gi\xE1p vai v\xE0 ma ph\xE1p m\u1EA1nh h\u01A1n." },
    { species: "human", id: "mage", level: 30, name: "Ph\xE1p S\u01B0 Tinh Anh", description: "\xC1o cho\xE0ng kh\u1EAFc \u1EA5n, b\u1EA3o th\u1EA1ch v\xE0 kh\u1EA3 n\u0103ng l\xE0m ch\u1EE7 nguy\xEAn t\u1ED1." },
    { species: "human", id: "archmage", level: 60, name: "\u0110\u1EA1i Ph\xE1p S\u01B0", description: "B\u1EADc th\u1EA7y ma ph\xE1p v\u1EDBi linh ph\u1EE5c v\xE0 h\xE0o quang nguy\xEAn t\u1ED1." }
  ];
  function getEvolution(level = 1) {
    return [...EVOLUTIONS].reverse().find((e) => level >= e.level) || EVOLUTIONS[0];
  }
  function nextEvolution(level = 1) {
    return EVOLUTIONS.find((e) => e.level > level) || null;
  }

  // js/state.js
  var roundStat = (n) => Math.round(n * 100) / 100;
  var STAT_CAP = 99;
  var SAVE_KEY = "lang_phu_thuy_pixelfx_v1";
  var SECRET_SALT = "LPT_34_LINH_TINH_ANTI_F12_SALT_2026";
  function expForNextLevel(level) {
    return heroXpCurve(level);
  }
  function signValue(payloadStr) {
    let h = 2166136261;
    const full = payloadStr + "|" + SECRET_SALT;
    for (let i = 0; i < full.length; i++) {
      h ^= full.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }
  function createInitialState(config = {}) {
    const academyId = config.academy || "hoa";
    const acad = ACADEMIES[academyId] || ACADEMIES.hoa;
    const nowSec = Math.floor(Date.now() / 1e3);
    const stats = { STR: 0, AGI: 0, VIT: 0, INT: 0, SPI: 0 };
    const plots = Array.from({ length: 6 }, (_, idx) => ({
      id: idx,
      step: 0,
      // 0..7 (8 bước)
      herbId: null,
      plantedAt: 0,
      lastActionAt: nowSec,
      watered: false,
      fertilized: false,
      bugged: false,
      trapType: idx === 0 ? "bua_cam" : null,
      // Mặc định ô 0 có Bẫy Bùa Cạm mẫu
      sig: ""
    }));
    plots.forEach((p) => {
      p.sig = computePlotSig(p);
    });
    const state2 = {
      server: config.server || "V\u0169 Tr\u1EE5 1: Th\u0103ng Long",
      playerName: config.name || "Ti\u1EC3u Ph\xF9 Th\u1EE7y",
      academy: academyId,
      heroRace: heroRace(config.heroRace).id,
      hat: config.hat || "witch",
      level: 1,
      exp: 0,
      potentialVersion: 55,
      statPoints: 0,
      stats,
      gold: 8500,
      diamonds: 35,
      provinceId: "hanoi",
      visitedProvinces: ["hanoi"],
      // Chạm Cột Đá Linh Mạch để mở khóa Xanh
      hp: 320,
      mp: 180,
      awakenedTimer: 0,
      // Hành trang & nguyên liệu
      inventory: {
        stones: 12,
        herbs: { huyet_nguyet: 1, nam_tim: 0, hoa_bang: 0 },
        seeds: { huyet_nguyet: 3, nam_tim: 2, hoa_bang: 1 },
        traps: { bua_cam: 2, linh_cau_bua: 1 },
        jewels: [false, false, false, false, false, false, false],
        potionsHp: 8,
        potionsMp: 8
      },
      // Trang bị & Cường hóa (+0 .. +9)
      equip: {
        staff: 0,
        robe: 0,
        hat: 0,
        ring: 0
      },
      // Thú cưỡi (Mặt Đất / Trên Không / Đại Dương / Thần Thoại)
      ownedMounts: ["none"],
      activeMount: "none",
      // Pet & Trùng Ôn
      pets: [],
      activePetUid: null,
      luck: 0,
      questClaims: [],
      // Đệ tử AI 4 chế độ + Hợp thể
      disciple: {
        name: "Ifrit",
        unlocked: false,
        characterId: "ifrit",
        level: 1,
        mode: "attack",
        // attack | defend | follow | rest
        autoLoot: true,
        autoHealHpPct: 45,
        autoHealMpPct: 35,
        intimacy: 40,
        fusionTimer: 0,
        fusionCooldown: 0,
        rageTimer: 0,
        rageCooldown: 0,
        formFlash: 0
      },
      secondDisciple: { name: "Zegion", characterId: "zegion", unlocked: false, level: 1, mode: "attack" },
      // Vườn Linh Thảo 8 Bước & Anti-Cheat Clock
      farm: {
        plots,
        lastServerTick: nowSec,
        thiefCatches: 0,
        finesCollected: 0,
        guardPetEnabled: true
      },
      // Chợ Phù Thủy (Sạp Hàng Tự Do)
      market: {
        listings: generateNpcMarketListings(),
        myListings: [],
        totalTaxPaidGold: 0,
        totalTaxPaidDiamond: 0
      },
      // Thống kê chiến đấu & nhật ký
      kills: 0,
      bossKills: 0,
      revivedUsedInMap: false,
      antiCheatWarnings: 0,
      logs: [
        "Ch\xE0o m\u1EEBng \u0111\u1EBFn v\u1EDBi L\xE0ng Ph\xF9 Th\u1EE7y \u2014 Huy\u1EC1n T\xEDch 34 Linh T\u1EC9nh!",
        "M\u1EB9o: Ch\u1EA1y t\u1EDBi C\u1ED9t \u0110\xE1 Linh M\u1EA1ch \u1EDF m\u1ED7i t\u1EC9nh \u0111\u1EC3 chuy\u1EC3n Waypoint t\u1EEB V\xE0ng sang Xanh."
      ]
    };
    ensureFarmSystems(state2);
    recalcVitality(state2, true);
    return state2;
  }
  function computePlotSig(plot) {
    return signValue(`${plot.id}:${plot.step}:${plot.herbId || ""}:${plot.plantedAt}:${plot.lastActionAt}:${plot.watered ? 1 : 0}:${plot.bugged ? 1 : 0}`);
  }
  function verifyPlotSig(plot) {
    return plot.sig === computePlotSig(plot);
  }
  function generateNpcMarketListings() {
    return MARKET_ITEMS_BASE.filter((item) => item.type !== "petEgg").map((item, idx) => ({
      uid: "mkt_npc_" + idx,
      seller: idx % 2 === 0 ? "L\xE3o Ph\xE1p S\u01B0 Ch\u1EE3 B\u01B0\u1EDFi" : "Th\u01B0\u01A1ng Nh\xE2n C\u1ED1 \u0110\xF4",
      isPlayer: false,
      ...item,
      price: item.basePrice,
      taxRate: MARKET_TAX[item.currency]
    }));
  }
  function getActivePet(state2) {
    return state2.pets.find((p) => p.uid === state2.activePetUid) || null;
  }
  function computeDerivedStats(state2) {
    migrateHeroPotential(state2);
    const s = state2.stats;
    for (const k of ["STR", "AGI", "VIT", "INT", "SPI"]) s[k] = Math.max(0, Math.min(99, Math.floor(s[k] || 0)));
    const bonuses = petBonuses(getActivePet(state2));
    const pet = getActivePet(state2);
    const allMul = 1 + (pet?.allStatsPct || 0) + (state2.disciple.fusionTimer > 0 ? 0.35 : 0);
    const gear = gearBonuses(state2);
    const maxEquipLv = Math.min(9, Math.max(...Object.values(state2.equip), ...Object.values(state2.wornGear || {}).filter(Boolean).map((g) => g.enhance || 0)));
    const training = Math.min(0.18, Object.values(state2.skillMastery || {}).reduce((n, r) => n + Math.max(0, (r.level || 1) - 1) * 25e-4, 0));
    const growth = 0, base = racialBase(state2);
    const str = Math.floor(s.STR + growth);
    const agi = Math.floor(s.AGI + growth);
    const vit = Math.floor(s.VIT + growth);
    const intel = Math.floor(s.INT + growth);
    const spi = Math.floor(s.SPI + growth);
    const maxHp = roundStat((base.hp + gear.hp) * (1 + vit * 0.01) * (1 + bonuses.hp) * allMul);
    const maxMp = roundStat((base.mp + gear.mp) * (1 + (intel + spi) * 0.01) * (1 + bonuses.mp) * allMul);
    const physAtk = roundStat((base.attack + gear.attack) * (1 + str * 0.01));
    const spellAtk = roundStat((base.attack + gear.spell) * (1 + (intel + spi * 0.25) * 0.01));
    const dragonAwakened = state2.awakenedTimer > 0 && heroRace(state2).id === "dragon";
    const def = roundStat((base.def + gear.def) * (1 + vit * 0.01) * (1 + (pet?.defBonus || 0)) * allMul) * (dragonAwakened ? 2 : 1);
    const critRate = Math.min(0.09, base.crit + agi * 5e-4 + (pet?.critBonus || 0) + bonuses.crit + gear.crit);
    const dodgeRate = Math.min(0.09, 0.03 + agi * 5e-4);
    const moveSpeed = 76 + agi * 0.28 + (state2.awakenedTimer > 0 ? 22 : 0);
    const castSpeedMul = 1 + agi * 25e-4 + (state2.awakenedTimer > 0 ? 0.3 : 0);
    const awakenMul = state2.awakenedTimer > 0 && !dragonAwakened ? 1.65 : 1;
    const petAtkMul = 1 + (pet?.atkBonus || 0) + (pet?.spellBonus || 0);
    const finalSpellAtk = roundStat(spellAtk * (1 + training) * awakenMul * petAtkMul * (1 + bonuses.damage) * allMul) * (dragonAwakened ? 2 : 1);
    const finalPhysAtk = roundStat(physAtk * (1 + training) * awakenMul * (1 + (pet?.atkBonus || 0)) * (1 + bonuses.damage) * allMul) * (dragonAwakened ? 2 : 1);
    return {
      str,
      agi,
      vit,
      intel,
      spi,
      maxHp: Math.min(999999, maxHp),
      maxMp: Math.min(999999, maxMp),
      physAtk: Math.min(999, finalPhysAtk),
      spellAtk: Math.min(999, finalSpellAtk),
      def: Math.min(99, def),
      critRate,
      dodgeRate,
      moveSpeed: Math.min(76 * 1.99, moveSpeed),
      castSpeedMul: Math.min(1.99, castSpeedMul),
      maxEquipLv
    };
  }
  function recalcVitality(state2, fillFull = false) {
    const d = computeDerivedStats(state2);
    state2.derived = d;
    if (fillFull) {
      state2.hp = d.maxHp;
      state2.mp = d.maxMp;
    } else {
      state2.hp = Math.min(Math.max(0, Number.isFinite(state2.hp) ? state2.hp : d.maxHp), d.maxHp);
      state2.mp = Math.min(Math.max(0, Number.isFinite(state2.mp) ? state2.mp : d.maxMp), d.maxMp);
    }
    return d;
  }
  function allocateStat(state2, key2, amount = 1) {
    if (!Number.isSafeInteger(amount) || amount <= 0) return { ok: false, msg: "S\u1ED1 \u0111i\u1EC3m kh\xF4ng h\u1EE3p l\u1EC7." };
    if (!(key2 in state2.stats)) return { ok: false, msg: "Ch\u1EC9 s\u1ED1 kh\xF4ng h\u1EE3p l\u1EC7." };
    if (state2.statPoints < amount) return { ok: false, msg: "Kh\xF4ng \u0111\u1EE7 \u0111i\u1EC3m ti\u1EC1m n\u0103ng." };
    if (state2.stats[key2] >= STAT_CAP) return { ok: false, msg: `${key2} \u0111\xE3 \u0111\u1EA1t tr\u1EA7n ${STAT_CAP} \u0111i\u1EC3m!` };
    const addAmt = Math.min(amount, state2.statPoints, STAT_CAP - state2.stats[key2]);
    state2.stats[key2] += addAmt;
    state2.statPoints -= addAmt;
    recalcVitality(state2, false);
    return { ok: true, msg: `\u0110\xE3 t\u0103ng +${addAmt} ${key2} (${state2.stats[key2]}/${STAT_CAP}).` };
  }
  function grantExp(state2, amount) {
    const before102 = { level: state2.level, ...state2.derived || computeDerivedStats(state2) };
    const oldForm = getEvolution(state2.level);
    const expBonus = Math.min(0.99, Math.max(0, petBonuses(getActivePet(state2)).exp + activeMountBonuses(state2).exp + gearBonuses(state2).xp + ((state2.xpBoostUntil || 0) > Date.now() ? 0.25 : 0)));
    state2.exp += Math.max(0, Math.floor(amount * (1 + expBonus)));
    let leveled = 0;
    while (state2.level < 120) {
      const need = expForNextLevel(state2.level);
      if (state2.exp >= need) {
        state2.exp -= need;
        state2.level += 1;
        state2.statPoints += 3;
        leveled++;
      } else {
        break;
      }
    }
    if (leveled > 0) {
      const after102 = recalcVitality(state2, true);
      state2.lastLevelGrowth102 = { from: before102.level, to: state2.level, hp: roundStat(after102.maxHp - before102.maxHp), mp: roundStat(after102.maxMp - before102.maxMp), attack: roundStat(after102.physAtk - before102.physAtk), spell: roundStat(after102.spellAtk - before102.spellAtk) };
      addLog(state2, `T\u1EF1 t\u0103ng ch\u1EC9 s\u1ED1: HP +${state2.lastLevelGrowth102.hp} \xB7 MP +${state2.lastLevelGrowth102.mp} \xB7 C\xF4ng +${state2.lastLevelGrowth102.attack} \xB7 Ph\xE9p +${state2.lastLevelGrowth102.spell}`);
      addLog(state2, `Th\u0103ng c\u1EA5p Lv.${state2.level}! Nh\u1EADn +${leveled * 3} \u0111i\u1EC3m Ti\u1EC1m N\u0103ng; ch\u1EC9 s\u1ED1 t\u0103ng theo t\u1EC9 l\u1EC7 ri\xEAng c\u1EE7a t\u1ED9c.`);
    }
    const newForm = getEvolution(state2.level);
    if (newForm.id !== oldForm.id) addLog(state2, ` TI\u1EBEN H\xD3A: ${oldForm.name}  th\xE0nh  ${newForm.name}!`);
    return leveled;
  }
  function getWaypointStatus(state2, province) {
    const prov = typeof province === "string" ? getProvince(province) : province;
    const levelOk = state2.level >= prov.minLevel;
    const visited = state2.visitedProvinces.includes(prov.id);
    if (levelOk && visited) return "green";
    if (levelOk && !visited) return "yellow";
    return "gray";
  }
  function addLog(state2, text) {
    state2.logs.unshift(`[${(/* @__PURE__ */ new Date()).toLocaleTimeString("vi-VN", { hour12: false })}] ${text}`);
    if (state2.logs.length > 40) state2.logs.length = 40;
  }
  function saveState(state2) {
    try {
      const payload = JSON.stringify(state2);
      const envelope = { payload, sig: signValue(payload), savedAt: Math.floor(Date.now() / 1e3) };
      localStorage.setItem(SAVE_KEY, JSON.stringify(envelope));
      globalThis.vexAccountSync?.(state2);
    } catch {
    }
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const env = JSON.parse(raw);
      if (!env || !env.payload || signValue(env.payload) !== env.sig) {
        return { tampered: true };
      }
      const parsed = JSON.parse(env.payload);
      ensureFarmSystems(parsed);
      ensureTransformations(parsed);
      ensureZegion(parsed);
      ensureCompanionProgression(parsed);
      recalcVitality(parsed, false);
      return { state: parsed, tampered: false };
    } catch {
      return null;
    }
  }
  function clearSavedState() {
    localStorage.removeItem(SAVE_KEY);
  }

  // js/npcInteraction102.js
  function closeNpc102(ui2) {
    document.getElementById("npc102-popover")?.remove();
    ui2.npcMenu102 = null;
  }
  function showNpc102(ui2, s, world2, npc) {
    closeNpc102(ui2);
    ui2.cb.onModalOpen?.();
    ui2.npcMenu102 = npc;
    const panel = document.createElement("section");
    panel.id = "npc102-popover";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", npc.name);
    const title = document.createElement("b");
    title.textContent = npc.name + " \xB7 " + npc.role;
    panel.append(title);
    const note = document.createElement("p");
    panel.append(note);
    const action = (id, label, fn, disabled = false) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.npcAction102 = id;
      b.textContent = label;
      b.disabled = disabled;
      b.onclick = fn;
      panel.append(b);
      return b;
    };
    if (npc.menu === "residence") {
      const q = currentQuest(s);
      note.textContent = q ? q.name + " \xB7 " + q.progress + "/" + q.goal : "\u0110\xE3 ho\xE0n th\xE0nh to\xE0n b\u1ED9 nhi\u1EC7m v\u1EE5.";
      action("accept", q && s.acceptedQuestId === q.id ? "\u0110ang th\u1EF1c hi\u1EC7n nhi\u1EC7m v\u1EE5" : "Nh\u1EADn nhi\u1EC7m v\u1EE5", () => {
        const accepted = acceptQuest(s);
        if (accepted) {
          addLog(s, "\u0110\xE3 nh\u1EADn nhi\u1EC7m v\u1EE5: " + accepted.name);
          saveState(s);
          closeNpc102(ui2);
        }
      }, !q || q.locked || s.acceptedQuestId === q.id);
      action("save", "L\u01B0u t\u1ECDa \u0111\u1ED9", () => {
        if (saveRespawnPoint(s, world2.province.id)) {
          saveState(s);
          addLog(s, "\u0110\xE3 l\u01B0u t\u1ECDa \u0111\u1ED9 t\u1EA1i " + world2.province.name);
          note.textContent = "\u0110\xE3 l\u01B0u t\u1ECDa \u0111\u1ED9 h\u1ED3i sinh.";
        }
      });
      action("journal", "T\u1EA5t c\u1EA3 nhi\u1EC7m v\u1EE5", () => {
        closeNpc102(ui2);
        ui2.openModal("quests", s, world2);
      });
    } else {
      note.textContent = "B\u1EA1n c\u1EA7n gi\xFAp g\xEC?";
      const label = { shop: npc.role.includes("D\u01B0\u1EE3c") ? "Mua v\u1EADt ph\u1EA9m h\u1ED3i ph\u1EE5c" : "Mua b\xE1n v\u1EADt ph\u1EA9m", map: "M\u1EDF b\u1EA3n \u0111\u1ED3", farm: world2.province.isFarm ? "T\u1EF1 tr\u1ED3ng & ch\u0103m s\xF3c v\u01B0\u1EDDn" : "\u0110\u1EBFn trang tr\u1EA1i", forge: "C\u01B0\u1EDDng h\xF3a & dung h\u1EE3p", disciple: "Hu\u1EA5n luy\u1EC7n \u0111\u1EC7 t\u1EED", stats: "Ti\u1EC1m n\u0103ng nh\xE2n v\u1EADt" }[npc.menu] || npc.role;
      action("service", label, () => {
        closeNpc102(ui2);
        if (npc.menu === "farm") ui2.farmTab = "gardener";
        ui2.openModal(npc.menu, s, world2);
      });
    }
    action("close", "\u0110\xF3ng", () => closeNpc102(ui2));
    document.getElementById("viewport-stage").append(panel);
    panel.querySelector("button:not(:disabled)")?.focus();
  }
  function installNpc102(getState, world2, ui2, renderer2) {
    const stage = document.getElementById("viewport-stage"), canvas = document.getElementById("game-canvas"), layer = document.createElement("div");
    layer.id = "npc102-hit-layer";
    stage.append(layer);
    let map = null, buttons = [], view = canvas.getBoundingClientRect();
    new ResizeObserver(() => view = canvas.getBoundingClientRect()).observe(canvas);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeNpc102(ui2);
    });
    return { update() {
      if (map !== world2.province.id) {
        map = world2.province.id;
        closeNpc102(ui2);
        layer.replaceChildren();
        buttons = villagersFor(world2).map((npc) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "npc102-hit";
          b.setAttribute("aria-label", "N\xF3i chuy\u1EC7n v\u1EDBi " + npc.name);
          b.dataset.npc102 = npc.menu;
          b.onclick = () => showNpc102(ui2, getState(), world2, npc);
          layer.append(b);
          return { npc, b };
        });
      }
      const scale = Math.max(view.width / 640, view.height / 360), ox = (view.width - 640 * scale) / 2, oy = (view.height - 360 * scale) / 2;
      for (const { npc, b } of buttons) {
        const x = ox + (npc.x - (renderer2.camX || 0) - 16) * scale, y = oy + (npc.y + 76 - 62) * scale;
        b.hidden = !!ui2.activeModal || x + 32 * scale < 0 || x > view.width || y > view.height;
        b.style.transform = `translate(${x}px,${y}px)`;
        b.style.width = 32 * scale + "px";
        b.style.height = 62 * scale + "px";
      }
    } };
  }

  // js/hudAssetMetrics101.js
  var HUD_ASSET_METRICS101 = Object.freeze({ status: [2042, 717], bar: [2158, 170], level: [1774, 887] });
  function hudAssetSizes101(width = 328) {
    const compact = width === 260, barWidth = compact ? 176 : 228, levelWidth = compact ? 48 : 56;
    return { fillWidth: barWidth - (compact ? 24 : 32), height: width * 717 / 2042, barWidth, barHeight: barWidth * 170 / 2158, levelWidth, levelHeight: levelWidth * 887 / 1774 };
  }
  function installHudAssetMetrics101() {
    const root = document.documentElement;
    for (const [width, suffix] of [[328, ""], [260, "-compact"]]) {
      const g = hudAssetSizes101(width);
      for (const [key2, value] of Object.entries(g)) root.style.setProperty("--hud101-" + key2 + suffix, value + "px");
    }
  }

  // js/panelLayout98.js
  function installEquipmentLayout98(ui2, body) {
    delete body.dataset.equipmentPane98;
    if (ui2.activeModal !== "equipment") return;
    const profile = body.querySelector(":scope > .equipment-layout"), bag = body.querySelector(":scope > .inventory68");
    if (!profile || !bag) return;
    const nav = document.createElement("nav");
    nav.className = "equipment98-switch";
    nav.setAttribute("aria-label", "V\xF9ng nh\xE2n v\u1EADt v\xE0 h\xE0nh trang");
    const selected = ui2.equipmentPane98 === "profile" ? "profile" : "bag";
    body.dataset.equipmentPane98 = selected;
    for (const [id, label] of [["profile", "Nh\xE2n v\u1EADt"], ["bag", "H\xE0nh trang"]]) {
      const b = document.createElement("button");
      b.className = "btn-sm";
      b.type = "button";
      b.dataset.equipmentPane98 = id;
      b.textContent = label;
      b.setAttribute("aria-pressed", String(selected === id));
      b.onclick = () => {
        ui2.equipmentPane98 = id;
        body.dataset.equipmentPane98 = id;
        nav.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        body.scrollTop = 0;
      };
      nav.append(b);
    }
    const top = body.querySelector(":scope > .character97-navigation");
    if (top) top.after(nav);
    else body.prepend(nav);
  }
  function installGroupedMenu98() {
    const menu = document.querySelector(".quick-menu");
    if (!menu || menu.dataset.grouped98) return;
    menu.dataset.grouped98 = "true";
    menu.setAttribute("aria-label", "Ch\u1EE9c n\u0103ng game");
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "menu98-dismiss";
    dismiss.setAttribute("aria-label", "\u0110\xF3ng menu");
    const close = () => {
      document.querySelector(".hud-right-col")?.classList.remove("menu-open");
      document.getElementById("btn-menu-tray")?.setAttribute("aria-expanded", "false");
    };
    dismiss.onclick = close;
    menu.before(dismiss);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    const groups = [["Nh\xE2n v\u1EADt & \u0111\u1ED3ng h\xE0nh", ["btn-open-inventory", "btn-open-skill-loadout", "btn-open-disciple", "btn-open-pets", "btn-open-jewels", "btn-open-mount-hud"]], ["Th\u1EBF gi\u1EDBi & ho\u1EA1t \u0111\u1ED9ng", ["btn-open-map", "btn-open-quest-journal", "btn-open-farm", "btn-open-vex-world", "btn-community", "btn-rank69", "btn-attendance69"]], ["Ch\u1EBF t\u1EA1o & c\u1EEDa h\xE0ng", ["btn-open-forge", "btn-item-shop", "btn-open-market", "btn-open-disciple-shop"]], ["H\u1EC7 th\u1ED1ng", ["btn-open-settings90", "btn-reset-save"]]];
    const assigned = /* @__PURE__ */ new Set();
    for (const [label, ids] of groups) {
      const section = document.createElement("section");
      section.className = "menu98-group";
      const heading = document.createElement("h4");
      heading.textContent = label;
      section.append(heading);
      const grid = document.createElement("div");
      grid.className = "menu98-grid";
      for (const id of ids) {
        const b = menu.querySelector("#" + id);
        if (!b) continue;
        grid.append(b);
        assigned.add(b);
      }
      section.append(grid);
      if (grid.children.length) menu.append(section);
    }
    const rest2 = [...menu.querySelectorAll(":scope > button")].filter((b) => !assigned.has(b) && !["btn-open-stats", "btn-titles"].includes(b.id));
    if (rest2.length) {
      const section = document.createElement("section");
      section.className = "menu98-group";
      const title = document.createElement("h4");
      title.textContent = "Ti\u1EC7n \xEDch kh\xE1c";
      const grid = document.createElement("div");
      grid.className = "menu98-grid";
      rest2.forEach((b) => grid.append(b));
      section.append(title, grid);
      menu.append(section);
    }
  }

  // js/autoPolicy105.js
  function autoRecoveryEnabled105(s, type) {
    return s.gameSettings?.["autoRecovery" + type] === true || (s.autoFightMode > 0 || !!s.questAutoId105) && s.gameSettings?.autoRecoveryInAuto !== false;
  }

  // js/cropUse103.js
  var CROP_USES103 = Object.freeze({ huyet_nguyet: { hp: 0.2, mp: 0, petXp: 250 }, nam_tim: { hp: 0, mp: 0.2, petXp: 400 }, hoa_bang: { hp: 0.15, mp: 0.15, petXp: 600 } });
  function useCrop103(s, id, petUid = null, now = Date.now()) {
    const fruit = /^fruit:[1-9]$/.test(id || ""), field = fruit ? id.slice(6) : id, spec = fruit ? { hp: Number(field) * 0.1, mp: Number(field) * 0.1, petXp: Number(field) * 300 } : Object.hasOwn(CROP_USES103, id) ? CROP_USES103[id] : null, stock = fruit ? s.inventory?.devilFruit : s.inventory?.herbs;
    if (!spec || !Number.isSafeInteger(stock?.[field]) || stock[field] < 1) return false;
    if (petUid) {
      const pet = s.pets?.find((p) => p.uid === petUid);
      if (!pet || ensurePet(pet).level >= PET_MAX_LEVEL) return false;
      stock[field]--;
      grantPetXP(pet, spec.petXp);
      pet.lastCropFed103 = now;
      s.statsDirty = true;
      return { pet: true, xp: spec.petXp };
    }
    if (!(s.hp > 0) || !s.derived) return false;
    const maxHp = s.derived.maxHp, maxMp = s.derived.maxMp, hp = spec.hp ? maxHp * spec.hp : 0, mp = spec.mp ? maxMp * spec.mp : 0;
    if ((!hp || s.hp >= maxHp) && (!mp || s.mp >= maxMp)) return false;
    stock[field]--;
    if (fruit) s.devilFruitUsed = (s.devilFruitUsed || 0) + 1;
    s.hp = Math.min(maxHp, s.hp + hp);
    s.mp = Math.min(maxMp, s.mp + mp);
    return { pet: false };
  }
  function feedFarmPets103(s, now = Date.now()) {
    if (!s.farm?.gardenerFeedPets) return false;
    let changed = false;
    const ids = [.../* @__PURE__ */ new Set([...s.farm.pasturePetUids || [], ...(s.pets || []).filter((p) => p.uid !== s.activePetUid).map((p) => p.uid)])];
    for (const uid of ids) {
      const pet = s.pets.find((p) => p.uid === uid);
      if (!pet || ensurePet(pet).level >= PET_MAX_LEVEL || now - (pet.lastCropFed103 || 0) < 3e4) continue;
      const food = Object.keys(CROP_USES103).find((id) => s.inventory.herbs[id] > 0) || (s.farm.gardenerFeedFruit ? Array.from({ length: 9 }, (_, i) => "fruit:" + (i + 1)).find((key2) => s.inventory.devilFruit?.[key2.slice(6)] > 0) : null);
      if (food && useCrop103(s, food, uid, now)) changed = true;
    }
    return changed;
  }

  // js/materialArtwork86.js
  function stoneArtwork86(level = 1) {
    const n = Number(level);
    return `material86-stone-${Number.isInteger(n) && n >= 1 && n <= 9 ? n : 1}.png`;
  }
  var herbs86 = /* @__PURE__ */ new Set(["huyet_nguyet", "nam_tim", "hoa_bang"]);
  function herbArtwork86(id, seed = false) {
    return herbs86.has(id) ? `material86-${seed ? "seed" : "herb"}-${id}.png` : seed ? "item-seeds.png" : "item-herbs.png";
  }
  function stackArtwork86(key2) {
    const [group, id] = String(key2).split(".");
    if (group === "stones") return stoneArtwork86(1);
    if (group === "stoneTiers") return stoneArtwork86(id);
    if (group === "herbs" || group === "seeds") return herbArtwork86(id, group === "seeds");
    if (group === "devilFruit") return "devil-fruit.png";
    return { potionsHp: "loot-hp.png", potionsMp: "loot-mp.png", xpScrolls: "item-xp-scroll.png" }[key2] || "feature93-inventory.png";
  }

  // js/recoveryItems104.js
  function recoverySpec104(key2) {
    if (key2 === "potionsHp") return { hp: 0.5, mp: 0 };
    if (key2 === "potionsMp") return { hp: 0, mp: 0.5 };
    if (/^fruit:[1-9]$/.test(key2 || "")) {
      const rate = Number(key2.slice(6)) * 0.1;
      return { hp: rate, mp: rate };
    }
    if (typeof key2 === "string" && key2.startsWith("crop:") && Object.hasOwn(CROP_USES103, key2.slice(5))) return CROP_USES103[key2.slice(5)];
    return null;
  }
  function recoveryStock104(s, key2) {
    if (!recoverySpec104(key2)) return 0;
    const n = key2.startsWith("fruit:") ? s.inventory?.devilFruit?.[key2.slice(6)] : key2.startsWith("crop:") ? s.inventory?.herbs?.[key2.slice(5)] : s.inventory?.[key2];
    return Number.isSafeInteger(n) && n > 0 ? n : 0;
  }
  function recoveryLabel104(key2) {
    return key2 === "potionsHp" ? "B\xECnh HP" : key2 === "potionsMp" ? "B\xECnh MP" : key2?.startsWith("crop:") ? HERBS[key2.slice(5)]?.name || "N\xF4ng s\u1EA3n" : "Qu\u1EA3 qu\u1EF7 Lv." + key2?.slice(6);
  }
  function recoveryArt104(key2) {
    return key2 === "potionsHp" ? "loot-hp.png" : key2 === "potionsMp" ? "loot-mp.png" : key2?.startsWith("crop:") ? herbArtwork86(key2.slice(5)) : "devil-fruit.png";
  }
  function availableRecovery104(s) {
    return ["potionsHp", "potionsMp", ...Array.from({ length: 9 }, (_, i) => "fruit:" + (i + 1)), ...Object.keys(CROP_USES103).map((id) => "crop:" + id)].filter((key2) => recoveryStock104(s, key2) > 0);
  }

  // js/itemActions.js
  var recoveryKey85 = (key2) => !!recoverySpec104(key2);
  function ensureRecoverySlots85(s) {
    const slots = Array.isArray(s.itemSlots) ? s.itemSlots : [];
    s.itemSlots = [0, 1].map((i) => recoveryKey85(slots[i]) ? slots[i] : i === 0 ? "potionsHp" : "potionsMp");
    return s.itemSlots;
  }
  function useRecoveryItem(s, key2, kind = "hero", persist = true) {
    if (!recoveryKey85(key2) || !["hero", "ifrit", "zegion"].includes(kind)) return false;
    const d = kind === "hero" ? s : kind === "ifrit" ? s.disciple : s.secondDisciple;
    if (!d || kind !== "hero" && !d.unlocked || !Number.isFinite(d.hp) || d.hp <= 0 || d.deadUntil > Date.now()) return false;
    const spec = recoverySpec104(key2), fruit = key2.startsWith("fruit:"), crop = key2.startsWith("crop:"), stock = fruit ? s.inventory?.devilFruit : crop ? s.inventory?.herbs : s.inventory, field = fruit ? key2.slice(6) : crop ? key2.slice(5) : key2;
    if (!recoveryStock104(s, key2)) return false;
    const maxHp = kind === "hero" ? s.derived?.maxHp : d.maxHp || 50, maxMp = kind === "hero" ? s.derived?.maxMp : d.maxMp || 50, hp = spec.hp > 0, mp = spec.mp > 0;
    if (hp && (!Number.isFinite(maxHp) || maxHp <= 0) || mp && (!Number.isFinite(maxMp) || maxMp <= 0)) return false;
    if ((!hp || d.hp >= maxHp) && (!mp || (d.mp ?? maxMp) >= maxMp)) return false;
    stock[field]--;
    if (fruit) s.devilFruitUsed = (s.devilFruitUsed || 0) + 1;
    if (hp) d.hp = Math.min(maxHp, Math.round((d.hp + maxHp * spec.hp) * 1e6) / 1e6);
    if (mp) d.mp = Math.min(maxMp, Math.round(((d.mp ?? maxMp) + maxMp * spec.mp) * 1e6) / 1e6);
    if (persist) saveState(s);
    return true;
  }
  var itemRefreshTimer;
  function installCombatUtilities(s, world2, player2, ui2) {
    const dock = document.querySelector(".dock-top-actions");
    if (!dock) return;
    const target = document.createElement("button");
    target.className = "act-btn";
    target.id = "btn-change-target";
    target.innerHTML = '<img src="assets/painted/target-v59.png?v=3" alt=""><small>\u0110\u1ED5i m\u1EE5c ti\xEAu</small>';
    target.setAttribute("aria-label", "\u0110\u1ED5i m\u1EE5c ti\xEAu");
    target.title = "\u0110\u1ED5i m\u1EE5c ti\xEAu: ch\u1ECDn qu\xE1i ti\u1EBFp theo";
    target.onclick = () => {
      const list = world2.enemies.filter((e) => e.hp > 0);
      if (!list.length) {
        s.lastAttacker = null;
        return;
      }
      const chosen = list[(list.findIndex((e) => e.uid === s.lastAttacker) + 1) % list.length];
      s.lastAttacker = chosen.uid;
      target.dataset.target = chosen.uid;
      target.setAttribute("aria-label", "\u0110\u1ED5i m\u1EE5c ti\xEAu: " + chosen.name);
      target.title = "M\u1EE5c ti\xEAu: " + chosen.name;
    };
    document.querySelector(".skill-row").append(target);
    ensureRecoverySlots85(s);
    const bar = document.createElement("div");
    bar.className = "custom-item-slots";
    dock.after(bar);
    const refresh = () => {
      bar.querySelectorAll("[data-item-slot]").forEach((b) => {
        const key2 = s.itemSlots[Number(b.dataset.itemSlot)], stock = recoveryStock104(s, key2), image = b.querySelector("img"), src = "assets/painted/" + recoveryArt104(key2), label = recoveryLabel104(key2);
        if (image.getAttribute("src") !== src) image.src = src;
        b.dataset.recoveryKey = key2;
        b.setAttribute("aria-label", "D\xF9ng " + label.charAt(0).toLocaleLowerCase("vi") + label.slice(1));
        b.dataset.stock = stock;
        b.querySelector(".item-stock").textContent = stock;
        b.classList.toggle("empty", stock === 0);
        b.title = label + " \xB7 C\xF2n " + stock + " \xB7 B\u1EA5m \u0111\u1EC3 d\xF9ng";
      });
    };
    const paint2 = () => {
      bar.replaceChildren();
      s.itemSlots.forEach((key2, i) => {
        const b = document.createElement("button");
        b.dataset.itemSlot = i;
        b.innerHTML = '<img alt=""><span class="item-stock"></span>';
        b.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          const current = s.itemSlots[i], ok = useRecoveryItem(s, current);
          if (ok) {
            b.classList.remove("item-used");
            void b.offsetWidth;
            b.classList.add("item-used");
            setTimeout(() => b.classList.remove("item-used"), 280);
            addLog(s, "\u0110\xE3 d\xF9ng " + recoveryLabel104(current) + ".");
          } else addLog(s, recoveryStock104(s, current) <= 0 ? "\u0110\xE3 h\u1EBFt v\u1EADt ph\u1EA9m h\u1ED3i ph\u1EE5c." : s.hp <= 0 ? "Kh\xF4ng th\u1EC3 d\xF9ng khi \u0111\xE3 ch\u1EBFt." : "HP/MP t\u01B0\u01A1ng \u1EE9ng \u0111\xE3 \u0111\u1EA7y.");
          refresh();
        };
        b.oncontextmenu = (e) => {
          e.preventDefault();
          const choices = [.../* @__PURE__ */ new Set(["potionsHp", "potionsMp", ...availableRecovery104(s)])];
          s.itemSlots[i] = choices[(choices.indexOf(s.itemSlots[i]) + 1) % choices.length];
          saveState(s);
          paint2();
        };
        b.ondragover = (e) => e.preventDefault();
        b.ondrop = (e) => {
          e.preventDefault();
          const key3 = e.dataTransfer.getData("vex-item");
          if (recoveryKey85(key3)) {
            s.itemSlots[i] = key3;
            saveState(s);
            paint2();
          }
        };
        bar.append(b);
      });
      refresh();
    };
    paint2();
    clearInterval(itemRefreshTimer);
    itemRefreshTimer = setInterval(refresh, 300);
    const body = document.querySelector(".modal-body");
    body.addEventListener("click", (e) => {
      const b = e.target.closest("[data-use-potion],[data-fruit],[data-equip-hero]");
      if (!b) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      document.querySelector(".item-action-menu")?.remove();
      const menu = document.createElement("div");
      menu.className = "item-action-menu";
      menu.style.left = Math.max(8, Math.min(innerWidth - 180, e.clientX)) + "px";
      menu.style.top = Math.max(8, Math.min(innerHeight - 180, e.clientY)) + "px";
      const key2 = b.dataset.fruit ? "fruit:" + b.dataset.fruit : b.dataset.usePotion ? "potions" + b.dataset.usePotion : null;
      const action = (label, fn) => {
        const btn = document.createElement("button");
        btn.textContent = label;
        btn.onclick = () => {
          menu.remove();
          fn();
        };
        menu.append(btn);
      };
      action(b.dataset.equipHero ? "M\u1EB7c trang b\u1ECB" : "S\u1EED d\u1EE5ng", () => {
        if (key2) {
          useRecoveryItem(s, key2);
          refresh();
          ui2.renderModal(s, world2);
        } else b.onclick?.call(b, new Event("click"));
      });
      if (key2) for (let i = 0; i < 2; i++) action("G\xE1n \xF4 " + (i + 1), () => {
        s.itemSlots[i] = key2;
        saveState(s);
        paint2();
      });
      if (key2?.startsWith("fruit:")) {
        const pets = (s.pets || []).filter((p) => (p.level || 1) < 9);
        if (pets.length) {
          const select = document.createElement("select");
          select.setAttribute("aria-label", "Pet nh\u1EADn qu\u1EA3");
          pets.forEach((p) => {
            const option = document.createElement("option");
            option.value = p.uid;
            option.textContent = p.name + " \xB7 Lv." + (p.level || 1);
            select.append(option);
          });
          menu.append(select);
          action("Cho pet \u0103n qu\u1EA3", () => {
            if (useCrop103(s, key2, select.value)) {
              recalcVitality(s, false);
              saveState(s);
              ui2.renderModal(s, world2);
            }
          });
        }
      }
      action("V\u1EE9t b\u1ECF 1", () => {
        if (b.dataset.equipHero) s.gearBag = s.gearBag.filter((g) => g.uid !== b.dataset.equipHero);
        else if (key2?.startsWith("fruit:")) s.inventory.devilFruit[key2.split(":")[1]] = Math.max(0, (s.inventory.devilFruit[key2.split(":")[1]] || 0) - 1);
        else if (key2) s.inventory[key2] = Math.max(0, (s.inventory[key2] || 0) - 1);
        saveState(s);
        ui2.renderModal(s, world2);
      });
      action("\u0110\xF3ng", () => {
      });
      document.body.append(menu);
      const bounds = menu.getBoundingClientRect();
      menu.style.top = Math.max(8, Math.min(innerHeight - bounds.height - 8, e.clientY)) + "px";
    }, true);
    const game = document.getElementById("game-canvas");
    game.ondragover = (e) => e.preventDefault();
    game.ondrop = (e) => {
      e.preventDefault();
      const uid = e.dataTransfer.getData("vex-gear");
      if (uid && equipHeroGear(s, uid)) {
        recalcVitality(s, false);
        saveState(s);
        ui2.renderModal(s, world2);
      }
    };
    body.addEventListener("dragover", (e) => {
      if (e.target.closest("#equipment-hero,.equipment-surface,.companion-stage")) e.preventDefault();
    });
    body.addEventListener("drop", (e) => {
      const target2 = e.target.closest("#equipment-hero,.equipment-surface,.companion-stage");
      if (!target2) return;
      e.preventDefault();
      const kind = target2.classList.contains("companion-stage") ? ui2.companionSlot : "hero", uid = e.dataTransfer.getData("vex-gear"), cuid = e.dataTransfer.getData("vex-companion-gear"), key2 = e.dataTransfer.getData("vex-item");
      if (kind === "hero" && uid) equipHeroGear(s, uid);
      else if (kind !== "hero" && cuid) equipCompanionItem(kind === "ifrit" ? s.disciple : s.secondDisciple, cuid);
      else if (key2) useRecoveryItem(s, key2, kind);
      recalcVitality(s, false);
      saveState(s);
      ui2.renderModal(s, world2);
    });
    new MutationObserver(() => {
      body.querySelectorAll("[data-cequip]").forEach((b) => {
        b.draggable = true;
        b.ondragstart = (e) => e.dataTransfer.setData("vex-companion-gear", b.dataset.cequip);
      });
      body.querySelectorAll("[data-use-potion],[data-fruit],[data-equip-hero],[data-crop103]").forEach((b) => {
        b.draggable = true;
        b.ondragstart = (e) => {
          if (b.dataset.equipHero) e.dataTransfer.setData("vex-gear", b.dataset.equipHero);
          else e.dataTransfer.setData("vex-item", b.dataset.fruit ? "fruit:" + b.dataset.fruit : b.dataset.crop103 ? "crop:" + b.dataset.crop103 : "potions" + b.dataset.usePotion);
        };
      });
    }).observe(body, { childList: true, subtree: true });
  }

  // js/itemShop.js
  var SHOP_ITEMS = [{ id: "potionsHp", name: "B\xECnh HP", image: "loot-hp.png", price: 80, desc: "H\u1ED3i 50% HP cho nh\xE2n v\u1EADt ho\u1EB7c \u0111\u1EC7 t\u1EED c\xF2n s\u1ED1ng." }, { id: "potionsMp", name: "B\xECnh MP", image: "loot-mp.png", price: 80, desc: "H\u1ED3i 50% MP cho nh\xE2n v\u1EADt ho\u1EB7c \u0111\u1EC7 t\u1EED." }, { id: "xpScrolls", name: "Cu\u1ED9n EXP", image: "item-xp-scroll.png", price: 5e3, desc: "+25% EXP trong 15 ph\xFAt; \u0111\u1EC7 t\u1EED \u0111ang chi\u1EBFn \u0111\u1EA5u c\u0169ng \u0111\u01B0\u1EE3c h\u01B0\u1EDFng." }, { id: "stones", name: "\u0110\xE1 c\u01B0\u1EDDng h\xF3a", image: stoneArtwork86(1), price: 1200, desc: "Nguy\xEAn li\u1EC7u c\u01B0\u1EDDng h\xF3a trang b\u1ECB." }, ...Array.from({ length: 8 }, (_, i) => ({ id: "stone:" + String(i + 2), name: "\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv." + (i + 2), image: stoneArtwork86(i + 2), price: 1200 * 3 ** (i + 1), desc: "\u0110\xE1 c\u1EA5p cao t\u0103ng t\u1EC9 l\u1EC7 c\u01B0\u1EDDng h\xF3a; c\u0169ng c\xF3 th\u1EC3 gh\xE9p 3 \u0111\xE1 c\u1EA5p tr\u01B0\u1EDBc t\u1EA1i l\xF2 r\xE8n." })), ...Object.entries(HERBS).map(([id, h]) => ({ id: "seed:" + id, name: "H\u1EA1t " + h.name, image: herbArtwork86(id, true), price: h.seedCost, desc: h.desc })), ...Object.entries(BLUEPRINT_PRICES).map(([level, price]) => ({ id: "blueprint:" + level, name: "B\u1EA3n v\u1EBD c\xE2y qu\u1EF7 Lv." + level, image: "devil-tree-blueprint.png", price, desc: "Ch\u1EC9 m\u1EDF tr\u1EA7n c\u1EA5p c\xE2y. C\xE2y v\u1EABn c\u1EA7n \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3t thu ho\u1EA1ch \u0111\u1EC3 t\u1EF1 l\xEAn c\u1EA5p." }))];
  function buyShopItem(s, id) {
    const item = SHOP_ITEMS.find((i) => i.id === id);
    if (!item || s.gold < item.price) return false;
    if (id.startsWith("blueprint:")) return buyTreeBlueprint(s, Number(id.split(":")[1]));
    s.gold -= item.price;
    if (id.startsWith("stone:")) {
      s.inventory.stoneTiers ??= {};
      const tier = Number(id.split(":")[1]);
      s.inventory.stoneTiers[tier] = (s.inventory.stoneTiers[tier] || 0) + 1;
    } else if (id.startsWith("seed:")) {
      s.inventory.seeds ??= {};
      const key2 = id.split(":")[1];
      s.inventory.seeds[key2] = (s.inventory.seeds[key2] || 0) + 1;
    } else s.inventory[id] = (s.inventory[id] || 0) + 1;
    return true;
  }
  function renderItemShop(ui2, body, s, world2) {
    body.innerHTML = `<p>V\xE0ng: ${s.gold.toLocaleString()} \xB7 Tr\u1ECF v\xE0o v\u1EADt ph\u1EA9m \u0111\u1EC3 xem th\xF4ng tin. Ch\u1EA1m \u0111\u1EC3 ch\u1ECDn tr\xEAn \u0111i\u1EC7n tho\u1EA1i.</p><div class="item-shop-grid">${SHOP_ITEMS.map((i) => `<article class="shop-item" tabindex="0"><img src="assets/painted/${i.image}" alt="${i.name}"><b>${i.price.toLocaleString()} V</b><aside role="tooltip"><strong>${i.name}</strong><p>${i.desc}</p></aside><button class="btn-sm" data-shop-buy="${i.id}" ${s.gold < i.price ? "disabled" : ""}>Mua 1</button></article>`).join("")}</div><button class="btn-sm" id="open-player-market">Ch\u1EE3 giao d\u1ECBch ng\u01B0\u1EDDi ch\u01A1i</button>`;
    body.querySelectorAll(".shop-item").forEach((card) => {
      const place = () => {
        const tip = card.querySelector("aside"), r = card.getBoundingClientRect(), width = Math.min(210, innerWidth - 24);
        tip.style.width = width + "px";
        tip.style.left = Math.max(8, Math.min(innerWidth - width - 8, r.left)) + "px";
        tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + "px";
      };
      card.addEventListener("mouseenter", place);
      card.addEventListener("focusin", place);
    });
    body.querySelectorAll("[data-shop-buy]").forEach((b) => b.onclick = () => {
      addLog(s, buyShopItem(s, b.dataset.shopBuy) ? "\u0110\xE3 mua v\u1EADt ph\u1EA9m v\xE0o h\xE0nh trang." : "Kh\xF4ng \u0111\u1EE7 v\xE0ng ho\u1EB7c ch\u01B0a m\u1EDF c\u1EA5p b\u1EA3n v\u1EBD tr\u01B0\u1EDBc.");
      saveState(s);
      ui2.renderModal(s, world2);
    });
    body.querySelector("#open-player-market").onclick = () => ui2.openModal("market", s, world2);
  }

  // js/rewardPersistence91.js
  var pending = /* @__PURE__ */ new WeakSet();
  function saveRewards91(s) {
    if (pending.has(s)) return;
    pending.add(s);
    queueMicrotask(() => {
      pending.delete(s);
      saveState(s);
      if (typeof window !== "undefined") window.dispatchEvent(new Event("loot-updated91"));
    });
  }

  // js/autoRecovery95.js
  var clocks = /* @__PURE__ */ new WeakMap();
  function recoveryChoice95(s, type, ratio, threshold) {
    const assigned = s.itemSlots?.[type === "Hp" ? 0 : 1], potion = "potions" + type, stat = type.toLowerCase();
    if (recoverySpec104(assigned)?.[stat] > 0 && recoveryStock104(s, assigned) > 0) return assigned;
    if (recoveryStock104(s, potion) > 0) return potion;
    const fruit = Array.from({ length: 9 }, (_, i) => i + 1).filter((lv) => recoveryStock104(s, "fruit:" + lv) > 0);
    if (fruit.length) {
      const need = Math.min(0.9, Math.max(0.1, threshold - ratio + 0.15));
      return "fruit:" + (fruit.find((lv) => lv / 10 >= need) || fruit.at(-1));
    }
    return availableRecovery104(s).filter((key2) => key2.startsWith("crop:") && recoverySpec104(key2)[stat] > 0).sort((a, b) => Number(recoverySpec104(a)[stat === "hp" ? "mp" : "hp"] > 0) - Number(recoverySpec104(b)[stat === "hp" ? "mp" : "hp"] > 0))[0] || null;
  }
  function tickAutoRecovery95(s, dt) {
    if (!(s.hp > 0) || !Number.isFinite(dt) || dt <= 0) return [];
    let c = clocks.get(s);
    if (!c) {
      c = { time: 0, started: Date.now(), Hp: 0, Mp: 0, notice: -20, emptyHp: -20, emptyMp: -20 };
      clocks.set(s, c);
    }
    c.time = Math.max(c.time + Math.min(dt, 1), (Date.now() - c.started) / 1e3);
    const out = [];
    for (const type of ["Hp", "Mp"]) {
      if (!autoRecoveryEnabled105(s, type) || c.time < c[type]) continue;
      const max = s.derived?.["max" + type], value = s[type.toLowerCase()], threshold = Math.max(10, Math.min(90, Number(s.disciple?.["autoHeal" + type + "Pct"]) || (type === "Hp" ? 45 : 35))) / 100;
      if (!(max > 0) || !Number.isFinite(value) || value / max >= threshold) continue;
      c[type] = c.time + 0.8;
      let key2 = recoveryChoice95(s, type, value / max, threshold), bought = false;
      if (!key2 && s.gameSettings?.autoBuyRecovery === true) {
        key2 = "potions" + type;
        bought = buyShopItem(s, key2);
        if (!bought) {
          if (c.time - c.notice >= 15) {
            addLog(s, "T\u1EF1 mua b\xECnh: ch\u01B0a \u0111\u1EE7 v\xE0ng.");
            c.notice = c.time;
          }
          continue;
        }
      }
      if (!key2) {
        if (c.time - c["empty" + type] >= 15) {
          addLog(s, "Auto " + type.toUpperCase() + ": kh\xF4ng c\xF2n v\u1EADt ph\u1EA9m ph\xF9 h\u1EE3p; b\u1ED5 sung v\xE0o t\xFAi ho\u1EB7c b\u1EADt T\u1EF1 mua trong C\xE0i \u0111\u1EB7t.");
          c["empty" + type] = c.time;
        }
        continue;
      }
      if (!useRecoveryItem(s, key2, "hero", false)) continue;
      ensureRecoverySlots85(s);
      s.itemSlots[type === "Hp" ? 0 : 1] = key2;
      addLog(s, (bought ? "T\u1EF1 mua v\xE0 d\xF9ng " : "T\u1EF1 d\xF9ng ") + recoveryLabel104(key2));
      out.push({ type, key: key2, bought });
      saveRewards91(s);
    }
    return out;
  }

  // js/gameSettings90.js
  var recoveryOptions = [["autoRecoveryHp", "Lu\xF4n t\u1EF1 h\u1ED3i HP", "B\u1EADt ri\xEAng \u0111\u1EC3 d\xF9ng c\u1EA3 khi Auto \u0111ang t\u1EAFt. Kh\xF4ng c\u1EA7n \u0111\u1EC7 t\u1EED."], ["autoRecoveryMp", "Lu\xF4n t\u1EF1 h\u1ED3i MP", "B\u1EADt ri\xEAng \u0111\u1EC3 d\xF9ng c\u1EA3 khi Auto t\u1EAFt; t\u1EF1 \u0111\u1ED5i sang v\u1EADt ph\u1EA9m ph\xF9 h\u1EE3p c\xF2n trong t\xFAi."], ["autoBuyRecovery", "T\u1EF1 mua b\xECnh khi kh\xF4ng c\xF2n v\u1EADt ph\u1EA9m", "Mua 1 b\xECnh HP/MP gi\xE1 80 v\xE0ng r\u1ED3i d\xF9ng ngay; ch\u1EC9 \xE1p d\u1EE5ng cho m\u1EE5c t\u1EF1 d\xF9ng \u0111\xE3 b\u1EADt."]];
  var options = [["autoRecoveryInAuto", "T\u1EF1 h\u1ED3i ph\u1EE5c khi b\u1EADt Auto", "M\u1EB7c \u0111\u1ECBnh b\u1EADt: Auto \u0111\xE1nh ho\u1EB7c l\xE0m nhi\u1EC7m v\u1EE5 s\u1EBD d\xF9ng HP/MP theo ng\u01B0\u1EE1ng; kh\xF4ng t\u1EF1 mua n\u1EBFu ch\u01B0a cho ph\xE9p."], ["compactEffects", "G\u1ECDn hi\u1EC7u \u1EE9ng chi\u1EBFn \u0111\u1EA5u", "G\u1ED9p s\u1ED1 s\xE1t th\u01B0\u01A1ng g\u1EA7n nhau \u0111\u1EC3 gi\u1EEF r\xF5 nh\xE2n v\u1EADt v\xE0 m\u1EE5c ti\xEAu."], ["companionLoot", "\u0110\u1EC7 t\u1EED t\u1EF1 nh\u1EB7t v\u1EADt ph\u1EA9m", "\u0110\u1EC7 t\u1EED \u0111ang ho\u1EA1t \u0111\u1ED9ng s\u1EBD h\xFAt v\u1EADt ph\u1EA9m g\u1EA7n \u0111\u01B0\u1EDDng \u0111i."], ["edgeTravel", "T\u1EF1 sang map khi \u0111i s\xE1t m\xE9p", "T\u1EAFt \u0111\u1EC3 \u1EDF l\u1EA1i map hi\u1EC7n t\u1EA1i. \u0110\xE1 d\u1ECBch chuy\u1EC3n v\u1EABn s\u1EED d\u1EE5ng b\xECnh th\u01B0\u1EDDng."], ["damageNumbers", "Hi\u1EC7n s\u1ED1 s\xE1t th\u01B0\u01A1ng", "Ch\u1EC9 thay \u0111\u1ED5i c\xE1ch hi\u1EC3n th\u1ECB, kh\xF4ng thay \u0111\u1ED5i s\xE1t th\u01B0\u01A1ng."], ["supportHp", "\u0110\u1EC7 t\u1EED t\u1EF1 d\xF9ng b\xECnh HP cho s\u01B0 ph\u1EE5", "C\u1EA7n \u0111\u1EC7 t\u1EED \u0111ang ho\u1EA1t \u0111\u1ED9ng v\xE0 c\xF3 b\xECnh trong h\xE0nh trang."], ["supportMp", "\u0110\u1EC7 t\u1EED t\u1EF1 d\xF9ng b\xECnh MP cho s\u01B0 ph\u1EE5", "Kh\xF4ng d\xF9ng b\xECnh khi \u0111\u1EC7 t\u1EED \u0111ang ngh\u1EC9, h\u1EE3p th\u1EC3 ho\u1EB7c ch\u1EDD h\u1ED3i sinh."]];
  function gameOption90(s, key2) {
    if (recoveryOptions.some(([id]) => id === key2)) return s.gameSettings?.[key2] === true;
    if (key2 === "companionLoot" && s.gameSettings?.[key2] === void 0) return s.disciple?.autoLoot !== false;
    return s.gameSettings?.[key2] !== false;
  }
  function supportReady90(s) {
    const d = s.disciple;
    return !!d?.unlocked && d.mode !== "rest" && !(d.deadUntil > Date.now()) && !(d.fusionTimer > 0);
  }
  function renderGameSettings90(ui2, body, s, world2) {
    body.innerHTML = `<section class="settings90"><h3>V\u1EADt ph\u1EA9m t\u1EF1 \u0111\u1ED9ng</h3>${recoveryOptions.map(([id, label, hint]) => `<label class="settings90-row"><input type="checkbox" data-option90="${id}" ${gameOption90(s, id) ? "checked" : ""}><span><b>${label}</b><small>${hint}</small></span></label>`).join("")}<h3>Ng\u01B0\u1EE1ng d\xF9ng b\xECnh t\u1EF1 \u0111\u1ED9ng</h3>${[["autoHealHpPct", "HP", 45], ["autoHealMpPct", "MP", 35]].map(([key2, label, base]) => `<label class="settings90-row"><span>${label} d\u01B0\u1EDBi (%)</span><input data-threshold90="${key2}" type="number" min="10" max="90" step="5" value="${s.disciple[key2] ?? base}"></label>`).join("")}<h3>\u0110i\u1EC1u khi\u1EC3n & h\u1ED7 tr\u1EE3</h3>${options.map(([id, label, hint]) => `<label class="settings90-row"><input type="checkbox" data-option90="${id}" ${gameOption90(s, id) ? "checked" : ""}><span><b>${label}</b><small>${hint}</small></span></label>`).join("")}<p role="status" id="settings90-saved">Thay \u0111\u1ED5i \u0111\u01B0\u1EE3c l\u01B0u t\u1EF1 \u0111\u1ED9ng.</p><button class="btn-sm" id="settings90-keys">K\u1EF9 n\u0103ng & ph\xEDm t\u1EAFt</button></section>`;
    body.querySelectorAll("[data-option90]").forEach((el) => el.onchange = () => {
      s.gameSettings ??= {};
      s.gameSettings[el.dataset.option90] = el.checked;
      saveState(s);
      body.querySelector("#settings90-saved").textContent = "\u0110\xE3 l\u01B0u c\xE0i \u0111\u1EB7t.";
    });
    body.querySelectorAll("[data-threshold90]").forEach((el) => el.onchange = () => {
      const value = Math.round(Math.max(10, Math.min(90, Number(el.value) || 35)));
      s.disciple[el.dataset.threshold90] = value;
      el.value = value;
      saveState(s);
      body.querySelector("#settings90-saved").textContent = "\u0110\xE3 l\u01B0u ng\u01B0\u1EE1ng d\xF9ng b\xECnh.";
    });
    body.querySelector("#settings90-keys").onclick = () => ui2.openModal("skills", s, world2);
  }

  // assets/painted/devil-tree-levels.js
  var devil_tree_levels_default = { "1": { "floor": 0.868421052631579, "top": 0.15550239234449761, "height": 72, "source": "dffab97a-35e1-4fef-807b-8e31be5151a3", "ripe": { "floor": 0.8755980861244019, "top": 0.13875598086124402, "source": "exec-54cb7469-ed0f-4134-acfd-27b4d611b393.png" } }, "2": { "floor": 0.8851674641148325, "top": 0.1339712918660287, "height": 82, "source": "b7b2ebae-2991-420c-b9ff-c2749bbf2677", "ripe": { "floor": 0.8923444976076556, "top": 0.11881977671451356, "source": "exec-c54f0154-c617-4c7c-a7bc-a55605605e09.png" } }, "3": { "floor": 0.9003189792663477, "top": 0.15629984051036683, "height": 92, "source": "89e39aa7-f6a6-451c-bc64-43c665b0e5ff", "ripe": { "floor": 0.9082934609250398, "top": 0.10925039872408293, "source": "exec-22862467-e9ef-4977-9d96-8e907bc8cba4.png" } }, "4": { "floor": 0.9043062200956937, "top": 0.10207336523125997, "height": 102, "source": "f0c5ac33-84a6-4672-ae54-fc8320dd62a2", "ripe": { "floor": 0.9090909090909091, "top": 0.09888357256778309, "source": "exec-b554f36a-54b5-4eae-b761-829013fb99b1.png" } }, "5": { "floor": 0.9130781499202552, "top": 0.10366826156299841, "height": 112, "source": "fcdb10c7-94ef-4754-bec9-22fd83627301", "ripe": { "floor": 0.9170653907496013, "top": 0.09888357256778309, "source": "exec-49df5e1b-25cc-4d6a-9efc-81e2408b9b86.png" } }, "6": { "floor": 0.9019138755980861, "top": 0.10685805422647528, "height": 122, "source": "3af26091-2674-4e69-ad75-80ebb857d4c2", "ripe": { "floor": 0.9066985645933014, "top": 0.10366826156299841, "source": "exec-f2c11b13-5316-4455-814e-203ad56ec1eb.png" } }, "7": { "floor": 0.905103668261563, "top": 0.094896331738437, "height": 132, "source": "d4f80665-294a-4cc3-8ac2-fee66fceabd3", "ripe": { "floor": 0.9090909090909091, "top": 0.07894736842105263, "source": "exec-1802f6e6-6972-443a-b2c0-6aaa11aea747.png" } }, "8": { "floor": 0.9066985645933014, "top": 0.10685805422647528, "height": 142, "source": "c9121c88-42ef-4b49-bf5e-e6d0f5b0f000", "ripe": { "floor": 0.9122807017543859, "top": 0.10366826156299841, "source": "exec-5bdeab0b-2770-403e-8b79-5da01979418a.png" } }, "9": { "floor": 0.9106858054226475, "top": 0.10446570972886762, "height": 152, "source": "bba8046f-3ccc-4828-ad8c-d114fee8e939", "ripe": { "floor": 0.9138755980861244, "top": 0.09888357256778309, "source": "exec-265c96bd-0732-4dea-bb52-848b1e11971f.png" } } };

  // js/treeInteraction83.js
  var disposePrevious;
  function treeScreenRect83(view, camX, height) {
    const scale = Math.max(view.width / 640, view.height / 360), ox = (view.width - 640 * scale) / 2, oy = (view.height - 360 * scale) / 2;
    return { x: view.left + ox + (1e3 - camX - height * 0.5) * scale, y: view.top + oy + (308 - height) * scale, width: height * scale, height: height * scale };
  }
  function installDevilTreeInteraction83(s, world2, ui2, renderer2) {
    disposePrevious?.();
    const canvas = document.getElementById("game-canvas"), hit = document.createElement("button"), pop = document.createElement("section");
    let view = canvas.getBoundingClientRect(), open = false;
    const resize = new ResizeObserver(() => {
      view = canvas.getBoundingClientRect();
    });
    resize.observe(canvas);
    hit.id = "devil-tree-hit";
    hit.type = "button";
    hit.setAttribute("aria-label", "C\xE2y Qu\u1EF7: thu ho\u1EA1ch v\xE0 n\xE2ng c\u1EA5p");
    pop.className = "tree83-popover";
    pop.hidden = true;
    pop.innerHTML = '<button class="tree83-close" aria-label="\u0110\xF3ng">\xD7</button><b class="tree83-title"></b><p class="tree83-status"></p><small class="tree83-xp"></small><button id="tree83-upgrade" type="button">N\xE2ng c\u1EA5p c\xE2y</button>';
    document.getElementById("viewport-stage").append(hit, pop);
    const title = pop.querySelector(".tree83-title"), status = pop.querySelector(".tree83-status"), xp = pop.querySelector(".tree83-xp"), upgrade = pop.querySelector("#tree83-upgrade");
    const text = (el, v) => {
      if (el.textContent !== v) el.textContent = v;
    };
    const activate = () => {
      if (!world2.province.isFarm || ui2.activeModal) return;
      const result = harvestDevilTree(s);
      if (result) {
        addLog(s, `\u0110\xE3 thu ho\u1EA1ch ${result.fruitCount} qu\u1EA3 qu\u1EF7 Lv.${result.fruitLevel}; v\u1EADt ph\u1EA9m \u0111\xE3 v\xE0o h\xE0nh trang.`);
        saveState(s);
      }
      open = true;
      update();
    };
    hit.onclick = activate;
    pop.querySelector(".tree83-close").onclick = () => {
      open = false;
      pop.hidden = true;
    };
    upgrade.onclick = () => {
      if (upgradeDevilTree(s)) {
        addLog(s, `\u0110\xE3 n\xE2ng C\xE2y Qu\u1EF7 l\xEAn Lv.${s.farm.devilTree.level}.`);
        saveState(s);
      }
      update();
    };
    function update() {
      if (!world2.province.isFarm || ui2.activeModal) {
        hit.hidden = true;
        pop.hidden = true;
        return;
      }
      const t = s.farm?.devilTree || ensureFarmSystems(s).devilTree, g = devil_tree_levels_default[t.level], r = treeScreenRect83(view, renderer2.camX || 0, g.height), visible = r.x + r.width > view.left && r.x < view.right && r.y < view.bottom;
      hit.hidden = !visible;
      pop.hidden = !open || !visible;
      if (!visible) return;
      hit.style.transform = `translate3d(${r.x}px,${r.y}px,0)`;
      hit.style.width = r.width + "px";
      hit.style.height = r.height + "px";
      const wait = Math.max(0, Math.ceil((t.readyAt - Date.now()) / 1e3)), need = TREE_HARVEST_REQUIREMENTS[t.level - 1] || 0, next = t.level + 1, cost = t.level < t.unlockedLevel ? 0 : BLUEPRINT_PRICES[next] || 0;
      text(title, `C\xE2y Qu\u1EF7 \xB7 Lv.${t.level}/9`);
      text(status, wait ? `C\xE2y \u0111ang m\u1ECDc l\u1EA1i \xB7 ${wait}s. B\u1EA5m c\xE2y khi ch\xEDn \u0111\u1EC3 t\u1EF1 thu ho\u1EA1ch.` : `\u0110\xE3 ch\xEDn \xB7 B\u1EA5m c\xE2y \u0111\u1EC3 nh\u1EADn ${t.level} qu\u1EA3 v\xE0o h\xE0nh trang.`);
      text(xp, `XP thu ho\u1EA1ch: ${t.harvestXP}/${t.level === 9 ? "MAX" : need}${next <= 9 ? " \xB7 C\u1EA7n " + cost.toLocaleString("vi-VN") + " v\xE0ng" : ""}`);
      text(upgrade, next <= 9 ? `N\xE2ng c\u1EA5p Lv.${next}` : "\u0110\xE3 \u0111\u1EA1t c\u1EA5p t\u1ED1i \u0111a");
      upgrade.disabled = t.level >= 9 || t.harvestXP < need || s.gold < cost;
      upgrade.title = t.level >= 9 ? "C\xE2y \u0111\xE3 \u0111\u1EA1t Lv.9" : t.harvestXP < need ? "C\u1EA7n \u0111\u1EE7 XP thu ho\u1EA1ch \u0111\u1EC3 n\xE2ng c\u1EA5p" : s.gold < cost ? "Ch\u01B0a \u0111\u1EE7 v\xE0ng" : "N\xE2ng c\u1EA5p c\xE2y";
      hit.title = wait ? `C\xE2y Qu\u1EF7 Lv.${t.level} \xB7 ${wait}s n\u1EEFa ch\xEDn` : "B\u1EA5m \u0111\u1EC3 thu ho\u1EA1ch qu\u1EA3 qu\u1EF7";
      if (open) {
        pop.style.left = Math.max(8, Math.min(view.right - 286, r.x + r.width + 8)) + "px";
        pop.style.top = Math.max(8, Math.min(view.bottom - 174, r.y - 8)) + "px";
      }
    }
    disposePrevious = () => {
      resize.disconnect();
      hit.remove();
      pop.remove();
    };
    update();
    return { update, activate };
  }

  // assets/painted/hud82-geometry.js
  var hud82_geometry_default = { "map82": { "source": [1249, 358], "window": [89, 74, 1071, 207] }, "quest82": { "source": [1249, 360], "safe": [0.22, 0.22, 0.71, 0.59] } };

  // js/skillLoadout82.js
  var ASSIGNABLE_SKILLS82 = Object.freeze(["fireball", "dash", "icelance", "lightning", "clones", "meteor", "blackhole", "awaken"]);
  var defaults = { fireball: "z", dash: "f", icelance: "x", lightning: "k", clones: "v", meteor: "b", blackhole: "n", awaken: "c" };
  var reserved = /* @__PURE__ */ new Set(["w", "a", "s", "d", "j", "e", "r", "h", "m"]);
  function ensureSkillLoadout82(s) {
    const input = Array.isArray(s.skillLoadout) ? s.skillLoadout : [], slots = [...new Set(input.filter((k) => ASSIGNABLE_SKILLS82.includes(k)))].slice(0, 5);
    for (const k of ASSIGNABLE_SKILLS82) if (slots.length < 5 && !slots.includes(k)) slots.push(k);
    s.skillLoadout = slots;
    const used = /* @__PURE__ */ new Set(), raw = { ...defaults, ...s.skillHotkeys };
    s.skillHotkeys = {};
    for (const id of ASSIGNABLE_SKILLS82) {
      let k = String(raw[id] || "").toLowerCase();
      if (!/^[a-z0-9]$/.test(k) || reserved.has(k) || used.has(k)) k = [defaults[id], ..."qtypuilg1234567890zxfkvbnc"].find((v) => !reserved.has(v) && !used.has(v));
      s.skillHotkeys[id] = k;
      used.add(k);
    }
    return slots;
  }
  function saveSkillLoadout82(s, slots, hotkeys) {
    if (slots.length !== 5 || new Set(slots).size !== 5 || slots.some((k) => !ASSIGNABLE_SKILLS82.includes(k))) return "Ch\u1ECDn 5 k\u1EF9 n\u0103ng kh\xE1c nhau.";
    const used = /* @__PURE__ */ new Set();
    for (const id of ASSIGNABLE_SKILLS82) {
      const key2 = String(hotkeys[id] || "").trim().toLowerCase();
      if (!/^[a-z0-9]$/.test(key2) || reserved.has(key2)) return "Ph\xEDm t\u1EAFt d\xF9ng 1 ch\u1EEF/s\u1ED1; tr\xE1nh W A S D J E R H M v\xE0 ph\xEDm di chuy\u1EC3n.";
      if (used.has(key2)) return "M\u1ED7i k\u1EF9 n\u0103ng c\u1EA7n m\u1ED9t ph\xEDm t\u1EAFt ri\xEAng.";
      used.add(key2);
    }
    s.skillLoadout = [...slots];
    s.skillHotkeys = Object.fromEntries(ASSIGNABLE_SKILLS82.map((id) => [id, hotkeys[id].trim().toLowerCase()]));
    return null;
  }
  function skillForKey82(s, key2) {
    ensureSkillLoadout82(s);
    const k = key2.toLowerCase();
    if (k === "j" || k === " ") return "basic";
    const exact = ASSIGNABLE_SKILLS82.find((id) => s.skillHotkeys[id] === k);
    if (exact) return exact;
    const old = { 1: "fireball", 2: "icelance", 3: "lightning" }[k];
    return old && s.skillHotkeys[old] === defaults[old] ? old : null;
  }
  function slotsGeometry82() {
    return [-95, -60, -25, 10, 45].map((deg, i) => {
      const a = deg * Math.PI / 180;
      return { slot: i + 1, x: 298 - 116 * Math.cos(a) - 31, y: 208 + 116 * Math.sin(a) - 31, size: 62 };
    });
  }
  function updateSkillLoadoutHUD82(s) {
    const root = document.documentElement;
    for (const [k, v] of Object.entries({ "--map82-height": 238 * hud82_geometry_default.map82.source[1] / hud82_geometry_default.map82.source[0] + "px", "--map82-left": 238 * hud82_geometry_default.map82.window[0] / hud82_geometry_default.map82.source[0] + "px", "--map82-top": 24 + 238 * hud82_geometry_default.map82.window[1] / hud82_geometry_default.map82.source[0] + "px", "--map82-width": 238 * hud82_geometry_default.map82.window[2] / hud82_geometry_default.map82.source[0] + "px", "--map82-inner-height": 238 * hud82_geometry_default.map82.window[3] / hud82_geometry_default.map82.source[0] + "px" })) if (root.style.getPropertyValue(k) !== v) root.style.setProperty(k, v);
    const slots = ensureSkillLoadout82(s), layout = slotsGeometry82();
    for (const id of ASSIGNABLE_SKILLS82) {
      const el = document.getElementById("skill-btn-" + id);
      if (!el) continue;
      const i = slots.indexOf(id);
      el.dataset.loadoutHidden = String(i < 0);
      delete el.dataset.skillLayer;
      if (i >= 0) {
        el.dataset.skillSlot = i + 1;
        for (const [k, v] of Object.entries({ "--skill-x": layout[i].x.toFixed(2) + "px", "--skill-y": layout[i].y.toFixed(2) + "px", "--skill-size": "62px" })) if (el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v);
      } else delete el.dataset.skillSlot;
      const badge = el.querySelector(".sk-key");
      if (badge && badge.textContent !== s.skillHotkeys[id].toUpperCase()) badge.textContent = s.skillHotkeys[id].toUpperCase();
    }
  }
  function swapSkillSlot84(slots, index, id) {
    if (!Array.isArray(slots) || !Number.isInteger(index) || index < 0 || index >= 5 || !ASSIGNABLE_SKILLS82.includes(id)) return [...slots || []];
    const next = [...slots], other = next.indexOf(id), previous = next[index];
    next[index] = id;
    if (other >= 0 && other !== index) next[other] = previous;
    return next;
  }
  function defaultSkillDraft84() {
    return { slots: ASSIGNABLE_SKILLS82.slice(0, 5), keys: { ...defaults } };
  }
  function renderSkillLoadout82(body, s, skills, onSave) {
    ensureSkillLoadout82(s);
    const labels = Object.fromEntries(skills.map((k) => [k.id, k.name]));
    let draft = { slots: [...s.skillLoadout], keys: { ...s.skillHotkeys } };
    body.innerHTML = `<div class="loadout82 loadout84"><p>G\u1EAFn 5 k\u1EF9 n\u0103ng v\xE0o v\xF2ng chi\u1EBFn \u0111\u1EA5u. Ch\u1ECDn k\u1EF9 n\u0103ng \u0111\xE3 g\u1EAFn s\u1EBD \u0111\u1ED5i ch\u1ED7 hai \xF4. \u0110\u1EA5m th\u01B0\u1EDDng: J / Space.</p>
 <h3><img class="ui83-heading-icon" src="assets/painted/ui83-skills.png" alt="">5 \xF4 s\u1EED d\u1EE5ng</h3>
 <div class="loadout82-slots">${draft.slots.map((id, i) => `<label class="loadout84-slot"><span class="loadout84-slot-number">\xD4 ${i + 1}</span><span class="loadout84-art" data-slot-art="${i}"></span><select data-loadout-slot="${i}" aria-label="K\u1EF9 n\u0103ng \xF4 ${i + 1}">${ASSIGNABLE_SKILLS82.map((k) => `<option value="${k}" ${k === id ? "selected" : ""}>${labels[k]} \xB7 Lv.${heroSkillLevel(k)}</option>`).join("")}</select><small data-slot-status="${i}"></small></label>`).join("")}</div>
 <h3><img class="ui83-heading-icon" src="assets/painted/ui83-settings.png" alt="">Ph\xEDm t\u1EAFt t\u1EEBng k\u1EF9 n\u0103ng</h3><p class="loadout84-hint">K\u1EF9 n\u0103ng ngo\xE0i 5 \xF4 v\u1EABn d\xF9ng \u0111\u01B0\u1EE3c b\u1EB1ng ph\xEDm t\u1EAFt khi \u0111\u1EE7 c\u1EA5p. M\u1ED7i k\u1EF9 n\u0103ng d\xF9ng m\u1ED9t ph\xEDm ch\u1EEF ho\u1EB7c s\u1ED1 ri\xEAng.</p>
 <div class="loadout82-keys">${ASSIGNABLE_SKILLS82.map((id) => `<label><span class="loadout84-key-art" data-key-art="${id}"></span><span>${labels[id]} <small data-key-status="${id}"></small></span><input data-loadout-key="${id}" maxlength="1" value="${draft.keys[id]}" autocomplete="off" spellcheck="false" aria-label="Ph\xEDm ${labels[id]}"></label>`).join("")}</div>
 <div class="loadout84-footer"><p role="status" aria-live="polite" id="loadout82-message">\u0110\xE3 l\u01B0u \xB7 5 \xF4 k\u1EF9 n\u0103ng</p><div class="loadout84-actions"><button class="btn-sm" id="reset-loadout84" type="button">Kh\xF4i ph\u1EE5c m\u1EB7c \u0111\u1ECBnh</button><button class="btn-sm primary" id="save-loadout82" type="button">L\u01B0u b\u1ED1 tr\xED & ph\xEDm t\u1EAFt</button></div></div></div>`;
    const message = body.querySelector("#loadout82-message");
    const artwork2 = (id, target) => {
      const original = document.querySelector("#skill-btn-" + id + " .sk-ico");
      target.replaceChildren();
      if (original) {
        const im = original.cloneNode(true);
        im.removeAttribute("id");
        im.classList.remove("sk-ico");
        im.classList.add("loadout84-icon");
        target.append(im);
      }
    };
    const refresh = () => {
      for (const select of body.querySelectorAll("[data-loadout-slot]")) {
        const i = Number(select.dataset.loadoutSlot), id = draft.slots[i], locked = s.level < heroSkillLevel(id);
        select.value = id;
        artwork2(id, body.querySelector(`[data-slot-art="${i}"]`));
        const status = body.querySelector(`[data-slot-status="${i}"]`);
        status.textContent = `${draft.keys[id].toUpperCase() || "\u2014"} \xB7 ${locked ? "M\u1EDF \u1EDF Lv." + heroSkillLevel(id) : "S\u1EB5n s\xE0ng"}`;
        select.closest("label").dataset.locked = String(locked);
      }
      for (const id of ASSIGNABLE_SKILLS82) {
        const input = body.querySelector(`[data-loadout-key="${id}"]`);
        input.value = draft.keys[id];
        const slot = draft.slots.indexOf(id);
        body.querySelector(`[data-key-status="${id}"]`).textContent = `${slot < 0 ? "Ch\u1EC9 ph\xEDm t\u1EAFt" : "\xD4 " + (slot + 1)} \xB7 ${s.level < heroSkillLevel(id) ? "M\u1EDF \u1EDF Lv." + heroSkillLevel(id) : "\u0110\xE3 m\u1EDF"}`;
      }
    };
    const validate = () => saveSkillLoadout82({}, draft.slots, draft.keys);
    const markChanged = () => {
      const error = validate();
      message.textContent = error || "Ch\u01B0a l\u01B0u \xB7 B\u1EA5m L\u01B0u \u0111\u1EC3 \xE1p d\u1EE5ng.";
      message.dataset.error = String(Boolean(error));
    };
    for (const id of ASSIGNABLE_SKILLS82) artwork2(id, body.querySelector(`[data-key-art="${id}"]`));
    for (const select of body.querySelectorAll("[data-loadout-slot]")) select.onchange = () => {
      draft.slots = swapSkillSlot84(draft.slots, Number(select.dataset.loadoutSlot), select.value);
      refresh();
      markChanged();
    };
    for (const input of body.querySelectorAll("[data-loadout-key]")) input.oninput = () => {
      draft.keys[input.dataset.loadoutKey] = input.value.trim().toLowerCase();
      refresh();
      markChanged();
    };
    body.querySelector("#reset-loadout84").onclick = () => {
      draft = defaultSkillDraft84();
      refresh();
      markChanged();
    };
    body.querySelector("#save-loadout82").onclick = () => {
      const error = saveSkillLoadout82(s, draft.slots, draft.keys);
      message.textContent = error || "\u0110\xE3 l\u01B0u 5 \xF4 k\u1EF9 n\u0103ng v\xE0 ph\xEDm t\u1EAFt.";
      message.dataset.error = String(Boolean(error));
      if (!error) {
        updateSkillLoadoutHUD82(s);
        onSave();
      }
    };
    refresh();
    body.scrollTop = 0;
  }

  // js/paintedEffectTypes.js
  var fireballFx = Object.freeze({ id: "fireballFx" });
  var smallExplFx = Object.freeze({ id: "smallExplFx" });
  var iceLanceFx = Object.freeze({ id: "iceLanceFx" });
  var freezeFx = Object.freeze({ id: "freezeFx" });
  var chainLightFx = Object.freeze({ id: "chainLightFx" });
  var blackHoleFx = Object.freeze({ id: "blackHoleFx" });
  var meteorFx = Object.freeze({ id: "meteorFx" });
  var magicCircleFx = Object.freeze({ id: "magicCircleFx" });
  var blinkOutFx = Object.freeze({ id: "blinkOutFx" });
  var blinkInFx = Object.freeze({ id: "blinkInFx" });
  var healAoeFx = Object.freeze({ id: "healAoeFx" });
  var blessingFx = Object.freeze({ id: "blessingFx" });
  var poofFx = Object.freeze({ id: "poofFx" });
  var hitSparkFx = Object.freeze({ id: "hitSparkFx" });
  var damageNumFx = Object.freeze({ id: "damageNumFx" });
  var critNumFx = Object.freeze({ id: "critNumFx" });
  var levelUpFx = Object.freeze({ id: "levelUpFx" });

  // js/farming.js
  var WILT_OVERDUE_SEC = 86400;
  var THIEF_FINE_GOLD = 40;
  function tickFarm(state2, nowSec = Math.floor(Date.now() / 1e3)) {
    ensureFarmSystems(state2);
    tickPasture(state2, nowSec * 1e3);
    const farm = state2.farm;
    if (nowSec < farm.lastServerTick - 5) {
      state2.antiCheatWarnings += 1;
      addLog(state2, " C\u1EA3nh b\xE1o Anti-Cheat: Ph\xE1t hi\u1EC7n l\u1EC7ch \u0111\u1ED3ng h\u1ED3 h\u1EC7 th\u1ED1ng! M\u1ED1c sinh tr\u01B0\u1EDFng b\u1ECB kh\xF3a theo timestamp m\xE1y ch\u1EE7.");
      return;
    }
    farm.lastServerTick = nowSec;
    for (const plot of farm.plots) {
      if (!verifyPlotSig(plot)) {
        state2.antiCheatWarnings += 1;
        plot.step = 0;
        plot.herbId = null;
        plot.plantedAt = 0;
        plot.bugged = false;
        plot.sig = computePlotSig(plot);
        addLog(state2, ` Anti-Cheat: \xD4 \u0111\u1EA5t #${plot.id + 1} c\xF3 d\u1EA5u hi\u1EC7u s\u1EEDa localStorage! \u0110\xE3 reset v\u1EC1 \u0110\u1EA5t Hoang.`);
        continue;
      }
      if (!plot.herbId) continue;
      const herb = HERBS[plot.herbId];
      if (!herb) continue;
      const elapsed = Math.max(0, nowSec - plot.plantedAt);
      if (plot.step >= 2 && plot.step <= 6 && elapsed >= herb.growSec + WILT_OVERDUE_SEC) {
        plot.step = 7;
        plot.sig = computePlotSig(plot);
        addLog(state2, ` \xD4 \u0111\u1EA5t #${plot.id + 1} (${herb.name}) \u0111\xE3 h\xE9o \xFAa do qu\xE1 h\u1EA1n 24h kh\xF4ng thu ho\u1EA1ch!`);
        continue;
      }
      if (plot.step === 3 && !plot.bugged && elapsed >= herb.growSec * 0.35) {
        const guarded = Math.random() < pastureGuardChance(state2);
        plot.step = guarded ? 5 : 4;
        plot.bugged = !guarded;
        plot.sig = computePlotSig(plot);
        addLog(state2, guarded ? "Pet gi\u1EEF v\u01B0\u1EDDn \u0111\xE3 \u0111u\u1ED5i s\xE2u b\u1ECD kh\u1ECFi \xF4 #" + (plot.id + 1) : ` \xD4 \u0111\u1EA5t #${plot.id + 1} xu\u1EA5t hi\u1EC7n S\xE2u B\u1ECD / B\u1ECD L\u1EEDa! H\xE3y b\u1EAFt s\xE2u tr\u1EEB t\xE0.`);
      }
      if (plot.step === 5 && elapsed >= herb.growSec) {
        plot.step = 6;
        plot.sig = computePlotSig(plot);
        addLog(state2, ` \xD4 \u0111\u1EA5t #${plot.id + 1} (${herb.name}) \u0111\xE3 ch\xEDn! C\xF3 th\u1EC3 thu ho\u1EA1ch ngay.`);
      }
    }
  }
  function interactFarmPlot(state2, plotId, action, param = null) {
    const nowSec = Math.floor(Date.now() / 1e3);
    tickFarm(state2, nowSec);
    const plot = state2.farm.plots.find((p) => p.id === plotId);
    if (!plot) return { ok: false, msg: "Kh\xF4ng t\xECm th\u1EA5y \xF4 \u0111\u1EA5t." };
    if (action === "setTrap") {
      const trapType = param || "bua_cam";
      if ((state2.inventory.traps[trapType] || 0) <= 0) {
        return { ok: false, msg: "H\u1EBFt b\u1EABy trong t\xFAi! C\xF3 th\u1EC3 mua th\xEAm t\u1EA1i Ch\u1EE3 Ph\xF9 Th\u1EE7y." };
      }
      state2.inventory.traps[trapType] -= 1;
      plot.trapType = trapType;
      plot.sig = computePlotSig(plot);
      addLog(state2, ` \u0110\xE3 \u0111\u1EB7t ${trapType === "linh_cau_bua" ? "Linh C\u1EA9u Canh Tr\u01B0\u1EDDn" : "B\u1EABy B\xF9a C\u1EA1m"} t\u1EA1i \xF4 #${plot.id + 1}.`);
      return { ok: true, msg: "\u0110\u1EB7t b\u1EABy ch\u1ED1ng tr\u1ED9m th\xE0nh c\xF4ng!" };
    }
    if (plot.step === 0) {
      plot.step = 1;
      plot.lastActionAt = nowSec;
      plot.sig = computePlotSig(plot);
      return { ok: true, msg: `\u0110\xE3 x\u1EDBi \u0111\u1EA5t ph\xE9p \xF4 #${plot.id + 1}. Ti\u1EBFp theo: Gieo h\u1EA1t linh th\u1EA3o.` };
    }
    if (plot.step === 1) {
      const herbId = param || "huyet_nguyet";
      if ((state2.inventory.seeds[herbId] || 0) <= 0) {
        return { ok: false, msg: `Kh\xF4ng \u0111\u1EE7 h\u1EA1t ${HERBS[herbId]?.name || herbId}.` };
      }
      state2.inventory.seeds[herbId] -= 1;
      state2.farm.manualPlants = (state2.farm.manualPlants || 0) + 1;
      plot.step = 2;
      plot.herbId = herbId;
      plot.plantedAt = nowSec;
      plot.lastActionAt = nowSec;
      plot.watered = false;
      plot.fertilized = false;
      plot.bugged = false;
      plot.sig = computePlotSig(plot);
      return { ok: true, msg: `\u0110\xE3 gieo h\u1EA1t ${HERBS[herbId].name} v\xE0o \xF4 #${plot.id + 1}.` };
    }
    if (plot.step === 2) {
      plot.step = 3;
      plot.watered = true;
      plot.fertilized = true;
      plot.lastActionAt = nowSec;
      plot.sig = computePlotSig(plot);
      return { ok: true, msg: `\u0110\xE3 t\u01B0\u1EDBi n\u01B0\u1EDBc su\u1ED1i ngu\u1ED3n & b\xF3n ph\xE2n ma thu\u1EADt cho \xF4 #${plot.id + 1}!` };
    }
    if (plot.step === 4) {
      plot.step = 5;
      plot.bugged = false;
      plot.lastActionAt = nowSec;
      plot.sig = computePlotSig(plot);
      grantExp(state2, 35);
      return { ok: true, msg: `\u0110\xE3 b\u1EAFt s\xE2u b\u1ECD & tr\u1EEB t\xE0 \xF4 #${plot.id + 1}! (+35 EXP)` };
    }
    if (plot.step === 6) {
      const herb2 = HERBS[plot.herbId];
      state2.inventory.herbs[plot.herbId] = (state2.inventory.herbs[plot.herbId] || 0) + 1;
      const bonusGold = Math.floor(herb2.sellGold * 0.4);
      state2.gold += bonusGold;
      grantExp(state2, herb2.expBonus || 90);
      addLog(state2, ` Thu ho\u1EA1ch ${herb2.name} t\u1EA1i \xF4 #${plot.id + 1}! Nh\u1EADn +1 ${herb2.name} & +${bonusGold} V\xE0ng.`);
      plot.step = 0;
      plot.herbId = null;
      plot.plantedAt = 0;
      plot.watered = false;
      plot.fertilized = false;
      plot.bugged = false;
      plot.sig = computePlotSig(plot);
      return { ok: true, msg: `Thu ho\u1EA1ch th\xE0nh c\xF4ng +1 ${herb2.name} (+${bonusGold} V\xE0ng)!`, harvested: true };
    }
    if (plot.step === 7) {
      plot.step = 0;
      plot.herbId = null;
      plot.plantedAt = 0;
      plot.sig = computePlotSig(plot);
      return { ok: true, msg: `\u0110\xE3 d\u1ECDn s\u1EA1ch linh th\u1EA3o h\xE9o \xFAa \u1EDF \xF4 #${plot.id + 1}.` };
    }
    const herb = HERBS[plot.herbId];
    const remain = herb ? Math.max(0, herb.growSec - (nowSec - plot.plantedAt)) : 0;
    return { ok: false, msg: `Linh th\u1EA3o \u0111ang l\u1EDBn, c\xF2n ${remain} gi\xE2y...` };
  }
  function simulateFarmThiefRaid(state2, rng = Math.random, now = Date.now()) {
    ensureFarmSystems(state2);
    if (state2.farm.lastRaidAt && now - state2.farm.lastRaidAt < 3e5) return { caught: false, msg: "V\u01B0\u1EDDn \u0111ang an to\xE0n. Ki\u1EC3m tra l\u1EA1i sau 5 ph\xFAt." };
    state2.farm.lastRaidAt = now;
    const farm = state2.farm;
    const target = farm.plots.find((p) => p.step >= 3 && p.step <= 6) || farm.plots[0];
    const activePet = getActivePet(state2);
    const pastureDefense = pastureGuardChance(state2) > rng();
    const hasSsrOrGuard = farm.guardPetEnabled && (pastureDefense || activePet && (activePet.tier === "SSR" || activePet.farmGuard));
    const hasTrap = !!target.trapType;
    if (hasSsrOrGuard || hasTrap) {
      state2.gold += THIEF_FINE_GOLD;
      farm.thiefCatches += 1;
      farm.finesCollected += THIEF_FINE_GOLD;
      const defender = hasSsrOrGuard ? pastureDefense ? "Pet th\u1EA3 trong n\xF4ng tr\u1EA1i" : `Pet ${activePet.name} (${activePet.tier})` : target.trapType === "linh_cau_bua" ? "Linh C\u1EA9u Canh Tr\u01B0\u1EDDn" : "B\u1EABy B\xF9a C\u1EA1m";
      if (!hasSsrOrGuard && hasTrap) {
        target.trapType = null;
        target.sig = computePlotSig(target);
      }
      const msg2 = ` B\u1EAET QU\u1EA2 TANG K\u1EBA TR\u1ED8M! ${defender} \u0111\xE3 ph\u1EA3n c\xF4ng t\xF3m g\u1ECDn t\xEAn tr\u1ED9m t\u1EA1i \xF4 #${target.id + 1}, thu ph\u1EA1t +${THIEF_FINE_GOLD.toLocaleString("vi-VN")} V\xE0ng!`;
      addLog(state2, msg2);
      return { caught: true, defender, fine: THIEF_FINE_GOLD, msg: msg2 };
    }
    const stolen = Math.min(state2.gold, 800);
    state2.gold -= stolen;
    if (target.step === 6) {
      target.step = 5;
      target.plantedAt = Math.floor(Date.now() / 1e3) - 10;
      target.sig = computePlotSig(target);
    }
    const msg = ` K\u1EBB tr\u1ED9m \u0111\u1ED9t nh\u1EADp V\u01B0\u1EDDn Linh Th\u1EA3o (kh\xF4ng c\xF3 b\u1EABy/Pet gi\u1EEF v\u01B0\u1EDDn), cu\u1ED7m m\u1EA5t ${stolen} V\xE0ng! H\xE3y \u0111\u1EB7t B\u1EABy B\xF9a C\u1EA1m ho\u1EB7c b\u1EADt Pet SSR!`;
    addLog(state2, msg);
    return { caught: false, stolen, msg };
  }

  // js/gardener.js
  function gardenerStatus(s) {
    const f = ensureFarmSystems(s);
    if ((f.manualPlants || 0) >= 1 && f.devilTree.totalHarvests >= 1) f.gardenerUnlocked = true;
    return { unlocked: !!f.gardenerUnlocked, planted: (f.manualPlants || 0) >= 1, tree: f.devilTree.totalHarvests >= 1, enabled: !!f.gardenerEnabled };
  }
  function gardenerSeed103(s) {
    const choice = s.farm?.gardenerSeed || "auto", stock = s.inventory.seeds || {};
    return choice === "auto" ? Object.keys(HERBS).find((k) => stock[k] > 0) : HERBS[choice] && stock[choice] > 0 ? choice : null;
  }
  function tickGardener(s) {
    const g = gardenerStatus(s);
    if (!g.unlocked || !g.enabled) return false;
    const previous = s.provinceId;
    s.provinceId = "trangtrai";
    let changed = false;
    try {
      if (harvestDevilTree(s)) changed = true;
      for (const p of s.farm.plots) {
        for (let action = 0; action < 3; action++) {
          const seed = p.step === 1 ? gardenerSeed103(s) : null;
          if (p.step === 1 && !seed || ![0, 1, 2, 4, 6, 7].includes(p.step)) break;
          const result = interactFarmPlot(s, p.id, "next", seed);
          if (!result.ok) break;
          changed = true;
        }
      }
      if (feedFarmPets103(s)) changed = true;
    } finally {
      s.provinceId = previous;
    }
    return changed;
  }
  function harvestFarm103(s) {
    if (s.provinceId !== "trangtrai") return { plots: 0, fruits: 0 };
    tickFarm(s);
    let plots = 0;
    for (const p of s.farm.plots) if (p.step === 6 && interactFarmPlot(s, p.id, "next").ok) plots++;
    const tree = harvestDevilTree(s);
    return { plots, fruits: tree ? tree.fruitCount : 0 };
  }

  // js/rankVisual69.js
  var RANK_KINDS = { level: { name: "C\u1EA5p \u0111\u1ED9", color: "#ce9bff", unit: "Lv." }, disciple: { name: "\u0110\u1EC7 t\u1EED", color: "#78dfda", unit: "Lv." }, gold: { name: "V\xE0ng", color: "#ffd15d", unit: "v\xE0ng" } };
  function rankIdentity(t = {}) {
    const kind = t.kind || (/gold|Vàng/.test(t.id + " " + t.name) ? "gold" : /disciple|Đệ tử/.test(t.id + " " + t.name) ? "disciple" : "level"), rank = Number(t.rank || t.name?.match(/Top (\d+)/)?.[1] || 50);
    return { kind, rank, color: RANK_KINDS[kind].color, image: `rank69-${kind}-${rank <= 3 ? rank : 3}.png`, metal: rank === 1 ? "gold" : rank === 2 ? "silver" : rank === 3 ? "bronze" : "regular" };
  }
  function displayTitle69(s) {
    const titles = (s.serverProgress?.titles || []).filter((t) => !t.expires || t.expires > Date.now());
    return titles.find((t) => t.id === s.selectedTitleId) || titles.filter((t) => t.aura).sort((a, b) => rankIdentity(a).rank - rankIdentity(b).rank)[0] || titles.at(-1);
  }

  // js/community.js
  var esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  async function requestCommunity(s, action = "view", id) {
    try {
      const r = await fetch("api/progression", action === "view" ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, id, ...action === "claim" ? { character: s } : {} }) }), data = await r.json();
      if (!r.ok || data.error) throw Error(data.error || "Ch\u01B0a k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7");
      if (data.character) {
        Object.assign(s, data.character);
        recalcVitality(s, false);
      }
      delete data.character;
      s.serverProgress = data;
      if (action === "claim") saveState(s);
      return data;
    } catch (e) {
      if (action !== "heartbeat") addLog(s, e.message);
      return { error: e.message };
    }
  }
  var communityQueue = /* @__PURE__ */ new WeakMap();
  function refreshCommunity(s, action = "view", id) {
    const previous = communityQueue.get(s) || Promise.resolve();
    const task = previous.catch(() => {
    }).then(async () => {
      let data = await requestCommunity(s, action, id);
      if (!data.error && ["view", "heartbeat"].includes(action)) {
        const pending4 = (data.mail || []).filter((m) => !m.claimed && m.id.startsWith("offline-"));
        let xp = 0, gold = 0, count = 0;
        for (const m of pending4) {
          const result = await requestCommunity(s, "claim", m.id);
          if (result.error) break;
          data = result;
          if (result.reward) {
            xp += result.reward.xp || 0;
            gold += result.reward.gold || 0;
            count++;
          }
        }
        if (count) {
          addLog(s, `T\u1EF1 nh\u1EADn th\u01B0\u1EDFng offline: +${xp.toLocaleString("vi-VN")} EXP, +${gold.toLocaleString("vi-VN")} v\xE0ng (t\u1ED1i \u0111a 12 gi\u1EDD).`);
          saveState(s);
        }
      }
      return data;
    });
    communityQueue.set(s, task);
    return task;
  }
  async function renderCommunity(ui2, body, s, world2) {
    const tab = ["mail", "rank", "attendance", "titles"].includes(ui2.activeModal) ? ui2.activeModal : ui2.communityTab || "mail", data = s.serverProgress;
    if (!data) {
      body.textContent = "\u0110ang t\u1EA3i\u2026";
      const result = await refreshCommunity(s);
      if (result.error) {
        body.textContent = result.error;
        return;
      }
      if (["mail", "rank", "attendance", "titles", "community"].includes(ui2.activeModal)) ui2.renderModal(s, world2);
      return;
    }
    const labels = { mail: "H\xF2m th\u01B0", rank: "B\u1EA3ng x\u1EBFp h\u1EA1ng tu\u1EA7n", attendance: "\u0110i\u1EC3m danh 7 ng\xE0y", titles: "Danh hi\u1EC7u nh\xE2n v\u1EADt" }, icon2 = tab === "mail" ? "feature93-mail" : tab === "rank" ? "feature93-rank" : tab === "attendance" ? "feature93-attendance" : "feature93-titles";
    body.innerHTML = `<section class="community-panel"><header><img src="assets/painted/${icon2}.png" alt=""><div><h3>${labels[tab]}</h3><p>Ch\u1ED1t tu\u1EA7n: ${new Date(data.endsAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })}</p></div></header><div id="community-content"></div></section>`;
    document.getElementById("game-modal").dataset.communityTab = tab;
    const content = body.querySelector("#community-content");
    if (tab === "mail") content.innerHTML = "<p>Th\u01B0\u1EDFng offline t\u1ED1i \u0111a 12 gi\u1EDD \u0111\u01B0\u1EE3c t\u1EF1 nh\u1EADn khi v\xE0o game. Qu\xE0 x\u1EBFp h\u1EA1ng nh\u1EADn ri\xEAng qua th\u01B0.</p>" + [...data.mail || []].reverse().map((m) => `<article class="reward-card"><img src="assets/painted/ui83-mail.png" alt=""><div><b>${esc(m.title.replace(" \xB7 gold \xB7", " \xB7 V\xE0ng \xB7").replace(" \xB7 level \xB7", " \xB7 C\u1EA5p \u0111\u1ED9 \xB7").replace(" \xB7 disciple \xB7", " \xB7 \u0110\u1EC7 t\u1EED \xB7"))}</b><p>${Object.entries(m.reward).map(([k, v]) => `<span class="reward-item"><img src="assets/painted/${{ xp: "loot-xp.png", gold: "ui83-gold.png", diamonds: "ui83-diamond.png", xpScrolls: "item-xp-scroll.png", petTier: "pet-portrait-tieu_long.png" }[k] || "loot-xp.png"}" alt="">${esc(({ xp: "EXP", gold: "V\xE0ng", diamonds: "Kim c\u01B0\u01A1ng", xpScrolls: "Cu\u1ED9n EXP", petTier: "Pet c\u1EA5p" }[k] || k) + ": " + v)}</span>`).join(" ")}</p></div><button class="btn-sm" data-claim-mail="${esc(m.id)}" ${m.claimed ? "disabled" : ""}>${m.claimed ? "\u0110\xE3 nh\u1EADn" : "Nh\u1EADn qu\xE0"}</button></article>`).join("");
    else if (tab === "attendance") content.innerHTML = `<div class="attendance-week">${Array.from({ length: 7 }, (_, i) => `<article class="attendance-day"><b>Ng\xE0y ${i + 1}</b><img src="assets/painted/${i === 6 ? "pet-portrait-tieu_long.png" : "ui83-diamond.png"}" alt=""><small>${data.weekAttendance?.[i]?.claimed ? "\u0110\xE3 nh\u1EADn" : i === 6 ? "Pet S \xB7 \u0111\u1EE7 7 ng\xE0y" : "2 kim c\u01B0\u01A1ng"}</small></article>`).join("")}</div><p>H\xF4m nay: ${Math.floor(data.day.seconds / 60)}/20 ph\xFAt \xB7 ${data.day.kills}/5 qu\xE1i</p><button class="btn-sm" id="claim-attendance" ${data.day.claimed ? "disabled" : ""}>${data.day.claimed ? "\u0110\xE3 \u0111i\u1EC3m danh" : "\u0110i\u1EC3m danh"}</button>`;
    else if (tab === "titles") content.innerHTML = `<p>Ch\u1ECDn danh hi\u1EC7u hi\u1EC3n th\u1ECB tr\xEAn nh\xE2n v\u1EADt. Danh hi\u1EC7u x\u1EBFp h\u1EA1ng h\u1EBFt h\u1EA1n sau tu\u1EA7n.</p><div class="titles69">${data.titles.filter((t) => !t.expires || t.expires > Date.now()).map((t) => {
      const v = rankIdentity(t);
      return `<article class="title69 ${t.aura ? v.metal : ""}"><img src="assets/painted/${t.aura ? v.image : "attendance-gold.png"}" alt=""><div><b style="color:${t.aura ? v.color : "#ffe1a6"}">${esc(t.name)}</b><p>${t.expires ? "H\u1EBFt h\u1EA1n " + new Date(t.expires).toLocaleDateString("vi-VN") : "V\u0129nh vi\u1EC5n"}</p></div><button class="btn-sm" data-select-title="${esc(t.id)}">${s.selectedTitleId === t.id ? "\u0110ang d\xF9ng" : "Hi\u1EC3n th\u1ECB"}</button></article>`;
    }).join("")}</div>`;
    else {
      const kind = ui2.rankKind || "level", rank = data.ranks[kind], spec = RANK_KINDS[kind];
      content.innerHTML = `<nav>${Object.entries(RANK_KINDS).map(([k, v]) => `<button class="btn-sm ${kind === k ? "primary" : ""}" data-rank-kind="${k}">${v.name}</button>`).join("")}</nav><p>H\u1EA1ng ${spec.name} c\u1EE7a b\u1EA1n: <b>${rank.self || "Ch\u01B0a x\u1EBFp h\u1EA1ng"}</b> \xB7 Top 50 \xB7 th\u01B0\u1EDFng g\u1EEDi qua th\u01B0.</p><div class="rank-table rank69" data-kind="${kind}">${rank.top.map((r) => {
        const v = rankIdentity({ kind, rank: r.rank });
        return `<article class="${v.metal}"><img src="assets/painted/${v.image}" alt=""><b>#${r.rank}</b><span>${esc(r.name)}</span><strong>${kind === "gold" ? "" : spec.unit + " "}${r.value.toLocaleString()} ${kind === "gold" ? "v\xE0ng" : ""}</strong></article>`;
      }).join("")}</div>`;
    }
    const refresh = async (action, id) => {
      const result = await refreshCommunity(s, action, id);
      if (!result.error) ui2.renderModal(s, world2);
      else {
        const p = document.createElement("p");
        p.textContent = result.error;
        body.append(p);
      }
    };
    body.querySelectorAll("[data-rank-kind]").forEach((b) => b.onclick = () => {
      ui2.rankKind = b.dataset.rankKind;
      ui2.renderModal(s, world2);
    });
    body.querySelectorAll("[data-claim-mail]").forEach((b) => b.onclick = () => refresh("claim", b.dataset.claimMail));
    body.querySelector("#claim-attendance")?.addEventListener("click", () => refresh("attendance"));
    body.querySelectorAll("[data-select-title]").forEach((b) => b.onclick = () => {
      s.selectedTitleId = b.dataset.selectTitle;
      saveState(s);
      ui2.renderModal(s, world2);
    });
  }

  // js/accountUI.js
  var controls = document.querySelector("#account-controls");
  var user = null;
  var syncTimer;
  async function api(route, data) {
    const r = await fetch("/api/" + route, { method: data ? "POST" : "GET", headers: { "Content-Type": "application/json" }, body: data ? JSON.stringify(data) : void 0 });
    let result;
    try {
      result = await r.json();
    } catch {
      throw Error("M\xE1y ch\u1EE7 t\xE0i kho\u1EA3n ch\u01B0a k\u1EBFt n\u1ED1i.");
    }
    if (!r.ok) {
      const error = Error(result.error || "Kh\xF4ng k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7");
      error.status = r.status;
      throw error;
    }
    return result;
  }
  var shell = document.createElement("div");
  shell.className = "vex-auth";
  shell.hidden = true;
  document.body.append(shell);
  function backupGuest() {
    if (!localStorage.getItem("vex_last_account") && !localStorage.getItem("vex_guest_backup")) localStorage.setItem("vex_guest_backup", localStorage.getItem("lang_phu_thuy_pixelfx_v1") || "");
  }
  async function loadAccount() {
    const remote = await api("character");
    backupGuest();
    localStorage.setItem("vex_last_account", user.username);
    if (remote.character) saveState(remote.character);
    else clearSavedState();
  }
  function addDemoButtons(container) {
    const area = document.createElement("div");
    area.className = "demo-accounts";
    for (const [race, name] of Object.entries({ dragon: "R\u1ED3ng", slime: "Slime", demon: "\xC1c Qu\u1EF7" })) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.demoRace = race;
      b.textContent = "Ch\u01A1i th\u1EED " + name;
      b.onclick = async () => {
        const buttons = document.querySelectorAll("[data-demo-race]");
        buttons.forEach((x) => x.disabled = true);
        clearTimeout(syncTimer);
        try {
          user = (await api("demo-login", { race })).user;
          await loadAccount();
          sessionStorage.setItem("vex_demo_enter", race);
          location.reload();
        } catch (err) {
          let out = container.querySelector("output");
          if (!out) {
            out = document.createElement("output");
            container.append(out);
          }
          out.textContent = err.message;
          buttons.forEach((x) => x.disabled = false);
        }
      };
      area.append(b);
    }
    container.append(area);
  }
  function displayAccount(mode = "login") {
    if (!user) document.documentElement.dataset.entryStage = mode;
    shell.dataset.authMode = mode;
    shell.hidden = false;
    shell.innerHTML = `<form><img class="auth-logo" src="assets/painted/vex-logo.png" alt="VEX FIGHT"><h2>${{ login: "\u0110\u0103ng nh\u1EADp", register: "\u0110\u0103ng k\xFD", reset: "Kh\xF4i ph\u1EE5c m\u1EADt kh\u1EA9u" }[mode]}</h2><label>T\xE0i kho\u1EA3n<input name="username" required minlength="3" maxlength="24" autocomplete="username"></label>${mode === "reset" ? '<label>M\xE3 kh\xF4i ph\u1EE5c<input name="recovery" required autocomplete="off"></label>' : ""}<label>${mode === "reset" ? "M\u1EADt kh\u1EA9u m\u1EDBi" : "M\u1EADt kh\u1EA9u"}<input name="password" type="password" required minlength="8" maxlength="128" autocomplete="${mode === "login" ? "current-password" : "new-password"}"></label>${mode === "register" ? '<label>Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u<input name="passwordConfirm" type="password" required minlength="8" maxlength="128" autocomplete="new-password"></label>' : ""}<small>${mode === "reset" ? "D\xF9ng m\xE3 ri\xEAng nh\u1EADn khi \u0111\u0103ng k\xFD." : "\u0110\u0103ng nh\u1EADp ho\u1EB7c \u0111\u0103ng k\xFD \u0111\u1EC3 ch\u01A1i. M\u1ED7i t\xE0i kho\u1EA3n c\xF3 nh\xE2n v\u1EADt ri\xEAng."}</small><output aria-live="polite"></output><button type="submit">${{ login: "\u0110\u0103ng nh\u1EADp", register: "T\u1EA1o t\xE0i kho\u1EA3n", reset: "\u0110\u1ED5i m\u1EADt kh\u1EA9u" }[mode]}</button><button type="button" data-auth-switch="${mode === "login" ? "register" : "login"}">${mode === "login" ? "\u0110\u0103ng k\xFD" : "\u0110\u0103ng nh\u1EADp"}</button>${mode === "login" ? '<button type="button" data-auth-reset95>Qu\xEAn m\u1EADt kh\u1EA9u?</button>' : ""}<button type="button" id="auth-close">\u0110\xF3ng</button></form>`;
    if (mode === "login") addDemoButtons(shell.querySelector("form"));
    shell.querySelector("[data-auth-reset95]")?.addEventListener("click", () => displayAccount("reset"));
    const close = shell.querySelector("#auth-close");
    close.hidden = !user && mode === "login";
    close.textContent = !user ? "V\u1EC1 \u0111\u0103ng nh\u1EADp" : "\u0110\xF3ng";
    close.onclick = () => {
      if (!user) displayAccount("login");
      else shell.hidden = true;
    };
    shell.querySelector("[data-auth-switch]").onclick = () => displayAccount(mode === "login" ? "register" : "login");
    shell.querySelector("form").onsubmit = async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target)), out = shell.querySelector("output"), button = e.target.querySelector("[type=submit]");
      button.disabled = true;
      try {
        if (mode === "register" && data.password !== data.passwordConfirm) throw Error("M\u1EADt kh\u1EA9u nh\u1EADp l\u1EA1i ch\u01B0a kh\u1EDBp.");
        delete data.passwordConfirm;
        const result = await api(mode, data);
        if (result.recovery && mode === "register") {
          displayAccount("login");
          shell.querySelector("output").textContent = "\u0110\u0103ng k\xFD th\xE0nh c\xF4ng. H\xE3y \u0111\u0103ng nh\u1EADp. M\xE3 kh\xF4i ph\u1EE5c: " + result.recovery;
        } else if (result.recovery) {
          out.textContent = result.message + "\nM\xE3 kh\xF4i ph\u1EE5c: " + result.recovery + "\nCh\u1ECDn \u0110\u0103ng nh\u1EADp \u0111\u1EC3 v\xE0o game.";
          out.style.userSelect = "all";
        } else {
          user = result.user;
          await loadAccount();
          sessionStorage.setItem("vex_account_enter", "1");
          location.reload();
        }
      } catch (err) {
        out.textContent = err.message;
      } finally {
        button.disabled = false;
      }
    };
  }
  function paint() {
    controls.replaceChildren();
    if (user) {
      const label = document.createElement("span");
      label.textContent = "T\xE0i kho\u1EA3n: " + user.username;
      controls.append(label);
      const b = document.createElement("button");
      b.textContent = "\u0110\u0103ng xu\u1EA5t";
      b.onclick = async () => {
        clearTimeout(syncTimer);
        await api("logout", {});
        user = null;
        clearSavedState();
        localStorage.removeItem("vex_last_account");
        location.reload();
      };
      controls.append(b);
    } else for (const [mode, name] of Object.entries({ login: "\u0110\u0103ng nh\u1EADp", register: "\u0110\u0103ng k\xFD", reset: "Qu\xEAn m\u1EADt kh\u1EA9u" })) {
      const b = document.createElement("button");
      b.textContent = name;
      b.onclick = () => displayAccount(mode);
      controls.append(b);
    }
    if (!user) addDemoButtons(controls);
  }
  window.vexAccountSync = (state2) => {
    if (!user) return;
    clearTimeout(syncTimer);
    const snapshot = JSON.parse(JSON.stringify(state2));
    syncTimer = setTimeout(() => api("character", { character: snapshot }).catch((error) => {
      if (error.status === 401) {
        user = null;
        paint();
        displayAccount();
        window.dispatchEvent(new Event("vex-auth-required"));
      }
    }), 300);
  };
  var accountReady = (async () => {
    try {
      user = (await api("me")).user;
      if (user) await loadAccount();
      else {
        backupGuest();
        clearSavedState();
      }
      paint();
      if (!user) displayAccount();
      else document.documentElement.dataset.entryStage = "character";
      return !!user;
    } catch {
      user = null;
      paint();
      displayAccount();
      const text = document.createElement("small");
      text.textContent = "C\u1EA7n k\u1EBFt n\u1ED1i m\xE1y ch\u1EE7 t\xE0i kho\u1EA3n \u0111\u1EC3 ch\u01A1i.";
      controls.append(text);
      return false;
    }
  })();
  async function requireAccount() {
    try {
      user = (await api("me")).user;
      if (user) return true;
    } catch {
    }
    user = null;
    paint();
    displayAccount();
    window.dispatchEvent(new Event("vex-auth-required"));
    return false;
  }

  // js/mountAvailability.js
  var MOUNTS_LOCKED = true;
  function suspendRiding(state2) {
    if (MOUNTS_LOCKED && state2.activeMount !== "none") {
      state2.parkedMountId = state2.activeMount;
      state2.activeMount = "none";
    }
    return state2;
  }

  // js/mapTraversal.js
  function edgeDestination(provinceId, direction) {
    if (provinceId === "trangtrai") return PROVINCES.find((p) => p.id === "hanoi");
    const index = PROVINCES.findIndex((p) => p.id === provinceId);
    if (index < 0 || !direction) return null;
    return PROVINCES[(index + (direction > 0 ? 1 : -1) + PROVINCES.length) % PROVINCES.length];
  }
  function crossedMapExit(x, movement, left, right) {
    if (movement > 0 && x >= right - 16) return 1;
    if (movement < 0 && x <= left + 16) return -1;
    return 0;
  }

  // js/mountedFlight.js
  function flightManaRate88(maxMp) {
    return Math.min(5, 0.75 + Math.max(0, Number(maxMp) || 0) * 5e-3);
  }
  function canLift(player2, state2) {
    return !player2.flightExhausted && !player2.flightNeedsRelease && state2.mp > 0;
  }
  function updateMountedFlight(player2, upHeld, downHeld) {
    if (upHeld) {
      player2.isFlying = true;
      player2.isGrounded = false;
    }
    if (player2.isFlying) {
      if (!upHeld || downHeld) {
        player2.isFlying = false;
        player2.vy = downHeld ? 135 : 35;
      } else player2.vy = -135;
    }
  }
  function consumeFlightMP(dt, player2, state2, upHeld, downHeld, hover = false) {
    if (!upHeld) player2.flightNeedsRelease = false;
    if (!player2.isFlying) return false;
    if (!upHeld || downHeld) {
      player2.isFlying = false;
      player2.vy = downHeld ? 135 : 35;
      return false;
    }
    if (!canLift(player2, state2)) {
      if (state2.mp <= 0) {
        player2.flightExhausted = true;
        player2.flightNeedsRelease = true;
      }
      player2.isFlying = false;
      player2.vy = Math.max(40, player2.vy);
      return false;
    }
    const cost = flightManaRate88(state2.derived.maxMp) * dt;
    if (state2.mp <= cost) {
      state2.mp = 0;
      player2.flightExhausted = true;
      player2.flightNeedsRelease = true;
      player2.isFlying = false;
      player2.vy = Math.max(40, player2.vy);
      return false;
    }
    state2.mp -= cost;
    const attacking = ["attack", "cast"].includes(player2.animState) && player2.animTimer > 0;
    player2.vy = hover || attacking ? 0 : -135;
    return true;
  }

  // js/paintedAssetLoader.js
  function loadPaintedImage(url, onReady, { timeoutMs = 45e3, priority = "auto", ImageCtor = globalThis.Image } = {}) {
    if (!ImageCtor) return Promise.resolve(false);
    return new Promise((resolve) => {
      const im = new ImageCtor();
      let settled = false;
      const settle = (ok) => {
        if (!settled) {
          settled = true;
          resolve(ok);
        }
      };
      const timer = setTimeout(() => settle(false), timeoutMs);
      im.decoding = "async";
      im.fetchPriority = priority;
      im.onload = () => {
        clearTimeout(timer);
        onReady(im);
        settle(true);
        im.onload = im.onerror = null;
      };
      im.onerror = () => {
        clearTimeout(timer);
        settle(false);
        im.onload = im.onerror = null;
      };
      im.src = url;
    });
  }

  // assets/painted/quest94-geometry.js
  var quest94_geometry_default = { "source": [2172, 724], "safe": [0.08, 0.18, 0.84, 0.66] };

  // js/hudGeometry81.js
  var RADAR_ART81 = Object.freeze({ source: [1e3, 500], display: [238, 119], window: [105, 126, 791, 248], offsetY: 24, raster: [376, 118] });
  var SKILL_RINGS81 = Object.freeze({ center: [298, 208], size: 62, rings: [{ radius: 108, angles: [-95, -60, -25, 10], keys: ["fireball", "dash", "icelance", "lightning"] }, { radius: 172, angles: [-55, -30, -1, 24], keys: ["clones", "meteor", "blackhole", "awaken"] }] });
  function skillSlots81() {
    const { center: [cx, cy], size, rings } = SKILL_RINGS81;
    return rings.flatMap((ring, layer) => ring.keys.map((key2, i) => {
      const a = ring.angles[i] * Math.PI / 180;
      return { key: key2, layer: layer + 1, size, radius: ring.radius, x: cx - ring.radius * Math.cos(a) - size / 2, y: cy + ring.radius * Math.sin(a) - size / 2 };
    }));
  }
  var QUEST_ART81 = Object.freeze({ source: quest94_geometry_default.source, width: 328, compactWidth: 260, safe: [quest94_geometry_default.source[0] * 0.08, quest94_geometry_default.source[1] * 0.18, quest94_geometry_default.source[0] * 0.84, quest94_geometry_default.source[1] * 0.66] });
  function installHudGeometry81() {
    const q = document.querySelector(".journey-panel");
    if (q?.style?.setProperty) {
      const g = QUEST_ART81;
      for (const [key2, value] of Object.entries({ "--quest-width": g.width + "px", "--quest-height": g.width * g.source[1] / g.source[0] + "px", "--quest-compact-width": g.compactWidth + "px", "--quest-compact-height": g.compactWidth * g.source[1] / g.source[0] + "px" })) q.style.setProperty(key2, value);
    }
    for (const p of skillSlots81()) {
      const el = document.getElementById("skill-btn-" + p.key);
      if (!el?.style?.setProperty) continue;
      el.style.setProperty("--skill-x", p.x.toFixed(2) + "px");
      el.style.setProperty("--skill-y", p.y.toFixed(2) + "px");
      el.style.setProperty("--skill-size", p.size + "px");
      el.dataset.skillLayer = p.layer;
    }
  }

  // js/skillArtwork.js
  var SKILL_ART_KEYS = Object.freeze(["basic", "fireball", "icelance", "lightning", "clones", "dash", "meteor", "blackhole", "awaken"]);
  function installSkillArtwork() {
    installHudGeometry81();
    const chosen = document.getElementById("hud-overlay")?.dataset.heroRace, active = ["slime", "demon"].includes(chosen) ? chosen : "dragon";
    for (const name of SKILL_ART_KEYS) {
      const race = document.getElementById("skill-btn-awaken")?.dataset.race;
      if (!chosen && name === "awaken" && race && race !== "dragon") continue;
      const old = document.querySelector("#skill-btn-" + name + " .sk-ico");
      if (!old) continue;
      const custom = name === "lightning" || name === "clones" && active !== "slime", nativeFrame = custom || active === "dragon" || name === "basic", im = document.createElement("img");
      im.className = "sk-ico skill-art" + (nativeFrame ? "" : " race-skill-art");
      im.alt = "";
      im.src = custom ? "assets/painted/skill-racial-" + active + "-" + name + ".png" : name === "basic" ? "assets/painted/control-attack.png?v=55" : "assets/painted/skill-" + (nativeFrame ? "" : active + "-") + name + ".png";
      if (["fireball", "icelance", "lightning", "clones", "dash"].includes(name)) {
        im.src = "assets/painted/hud68-" + active + "-" + name + ".png";
        im.className = "sk-ico skill-art round-skill-art hud-skill-art66";
      }
      if (["meteor", "blackhole", "awaken"].includes(name)) {
        im.className = "sk-ico skill-art advanced-round-art";
      }
      old.replaceWith(im);
    }
  }

  // js/paintedEnvironment.js
  var art = {};
  var ready = false;
  var pending2;
  function loadPaintedEnvironment() {
    if (pending2) return pending2;
    const script = [...document.scripts].find((s) => s.src.includes("/js/bundle.js")), root = script ? new URL("../assets/painted/", script.src) : new URL("../assets/painted/", document.baseURI);
    const files = ["devil-tree.png", "devil-fruit.png", ...Array.from({ length: 9 }, (_, i) => "devil-tree-lv" + (i + 1) + ".png"), ...Array.from({ length: 9 }, (_, i) => "devil-tree-ripe-lv" + (i + 1) + ".png"), ...["basic", "fireball", "icelance", "lightning", "clones", "dash", "meteor", "blackhole", "awaken"].map((n) => "vfx-" + n + ".png"), "landmark-dragon-bridge.png", ...["stone", "cave", "wood", "karst", "citadel", "volcano", "roof", "dock", "coast"].map((n) => "platform-" + n + ".png"), "rock-platform.png", ...["hanoi", "bacbo", "karst", "hue", "mekong", "highlands", "northwest", "coast", "southcity"].map((n) => "vietnam-" + n + ".jpg"), ...["townhouse", "rural-house", "bang-tree", "bamboo", "market-stall", "courtyard", "lotus-wall", "treasure"].map((n) => "vn-" + n + ".png")];
    files.sort((a, b) => Number(!a.startsWith("vietnam-")) - Number(!b.startsWith("vietnam-")));
    const report = () => {
      document.documentElement.dataset.paintedEnvironment = files.every((file) => art[file]) ? "ready" : "partial";
    };
    pending2 = Promise.all(files.map((file) => loadPaintedImage(new URL(file + "?v=dragon-style-41", root).href, (im) => {
      art[file] = im;
      report();
      if (typeof window !== "undefined") window.dispatchEvent(new Event("painted-environment-update"));
    }, { priority: file.startsWith("vietnam-") ? "high" : "low" }))).then(() => {
      ready = true;
      report();
      return true;
    });
    return pending2;
  }
  var VIETNAM_SCENES = Object.freeze({ trangtrai: "bacbo", haiphong: "coast", phutho: "northwest", thainguyen: "northwest", tuyenquang: "northwest", langson: "northwest", caobang: "northwest", laocai: "northwest", sonla: "northwest", dienbien: "northwest", laichau: "northwest", thanhhoa: "bacbo", hatinh: "coast", quangtri: "coast", danang: "coast", quangngai: "coast", khanhhoa: "coast", lamdong: "highlands", dongnai: "southcity", tayninh: "southcity", hochiminh: "southcity", hcm: "southcity", angiang: "mekong", camau: "mekong", hanoi: "hanoi", bacninh: "bacbo", hungyen: "bacbo", nghean: "bacbo", ninhbinh: "karst", quangninh: "karst", hue: "hue", dongthap: "mekong", vinhlong: "mekong", cantho: "mekong", daklak: "highlands", gialai: "highlands" });
  function drawPaintedBackdrop(c, reg) {
    const key2 = VIETNAM_SCENES[reg.provinceId], im = art["vietnam-" + key2 + ".jpg"];
    if (!im) return false;
    c.drawImage(im, 0, 0, 640, 360);
    return true;
  }
  function drawPaintedTree(c, x, y, size, theme) {
    if (!["green", "pink"].includes(theme)) return false;
    const im = art[theme === "pink" ? "vn-bamboo.png" : "vn-bang-tree.png"];
    if (!im) return false;
    const w = 140 * size, h = w * im.height / im.width;
    c.drawImage(im, x - w / 2, y - h, w, h);
    return true;
  }
  function drawPaintedHouse(c, y, provinceId = "hanoi") {
    const im = art[provinceId === "hanoi" ? "vn-townhouse.png" : "vn-rural-house.png"];
    if (!im) return false;
    const w = provinceId === "hanoi" ? 112 : 150, h = w * im.height / im.width;
    c.drawImage(im, 153 - w / 2, y - h, w, h);
    for (const [file, x, width] of [["vn-market-stall.png", 470, 65], ["vn-lotus-wall.png", 90, 38]]) {
      const prop = art[file];
      if (prop) c.drawImage(prop, x, y - width * prop.height / prop.width, width, width * prop.height / prop.width);
    }
    return true;
  }
  function drawPaintedPlatform(c, p) {
    if (!art["rock-platform.png"]) return false;
    const im = art["rock-platform.png"], w = p.w + 8, h = w * im.height / im.width;
    c.drawImage(im, p.x - 4, p.y - h * 0.095, w, h);
    return true;
  }
  function drawPaintedGround(c, x, y, w, h) {
    if (!art["rock-platform.png"]) return false;
    const im = art["rock-platform.png"], iw = im.width - 32, ih = im.height - 32;
    c.drawImage(im, 16 + iw * 0.3, 16 + ih * 0.32, iw * 0.4, ih * 0.37, x, y, w, h);
    c.drawImage(im, 16, 16, iw, ih * 0.25, x, y - 3, w, 18);
    return true;
  }
  function installPaintedUI() {
    installSkillArtwork();
    const base = document.getElementById("joystick-base");
    if (base) {
      base.style.backgroundImage = "url('assets/painted/control-movement-ring.png?v=55')";
      base.style.backgroundSize = "100% 100%";
    }
  }
  function drawThemedPlatform(c, p) {
    const g = terrain_geometry_default[p.style];
    if (!g) return false;
    const im = art[p.style === "bridge" ? "landmark-dragon-bridge.png" : "platform-" + p.style + ".png"];
    if (!im) return false;
    if (p.style === "bridge" && !p.visual) return true;
    const w = p.style === "bridge" ? g.worldWidth : p.w, x = p.style === "bridge" ? g.worldX : p.x, scale = w / g.width, h = g.height * scale, pad = g.padding * scale, base = p.baseY ?? 232;
    c.drawImage(im, x - pad, base - h - pad, im.width * scale, im.height * scale);
    return true;
  }
  function drawFarmChest(c, x, y) {
    const im = art["vn-treasure.png"];
    if (!im) return false;
    const w = 32, h = w * im.height / im.width;
    c.drawImage(im, x - w / 2, y - h, w, h);
    return true;
  }
  function drawDevilTree(c, x, y, tree, now = Date.now()) {
    const level = Math.max(1, Math.min(9, tree?.level || 1)), g = devil_tree_levels_default[level], ripe = now >= (tree?.readyAt ?? Infinity), im = art["devil-tree-" + (ripe ? "ripe-" : "") + "lv" + level + ".png"];
    if (!im) return false;
    const bounds = ripe ? g.ripe : g, h = g.height / (bounds.floor - bounds.top), w = h * im.width / im.height;
    c.drawImage(im, x - w / 2, y - h * bounds.floor, w, h);
    return true;
  }

  // js/farmGeometry103.js
  var FARM_ART103 = Object.freeze({ cell: 384, width: 30, pivotX: 192, soilY: 296 });
  function farmDrawBox103(x, y) {
    const g = FARM_ART103, scale = g.width / g.cell;
    return { x: x - g.pivotX * scale, y: y - g.soilY * scale, w: g.width, h: g.width };
  }

  // assets/painted/run95-geometry.js
  var run95_geometry_default = { "height": 64.66666666666667, "frames": [{ "pivot": [221.72, 393], "scale": 4.515464 }, { "pivot": [224.208, 393], "scale": 4.515464 }, { "pivot": [223.578, 390], "scale": 4.469072 }, { "pivot": [223.279, 392], "scale": 4.5 }, { "pivot": [223.215, 394], "scale": 4.546392 }, { "pivot": [223.13, 389], "scale": 4.469072 }, { "pivot": [223.646, 385], "scale": 4.453608 }, { "pivot": [223.878, 389], "scale": 4.469072 }, { "pivot": [223.928, 391], "scale": 4.5 }, { "pivot": [223.465, 391], "scale": 4.5 }, { "pivot": [223.243, 391], "scale": 4.530928 }, { "pivot": [224.076, 390], "scale": 4.530928 }, { "pivot": [224.341, 391], "scale": 4.5 }, { "pivot": [223.947, 391], "scale": 4.5 }, { "pivot": [224.053, 391], "scale": 4.5 }, { "pivot": [223.146, 392], "scale": 4.5 }, { "pivot": [224.095, 392], "scale": 4.5 }, { "pivot": [224.163, 392], "scale": 4.5 }, { "pivot": [224.631, 391], "scale": 4.5 }, { "pivot": [225.231, 391], "scale": 4.530928 }, { "pivot": [224.738, 391], "scale": 4.515464 }, { "pivot": [224.679, 392], "scale": 4.515464 }, { "pivot": [224.111, 392], "scale": 4.515464 }, { "pivot": [225.261, 390], "scale": 4.484536 }], "races": { "slime": [{ "pivot": [178.851, 354], "scale": 3.40625 }, { "pivot": [236.315, 354], "scale": 3.4375 }, { "pivot": [258.657, 353], "scale": 3.34375 }, { "pivot": [145.493, 354], "scale": 3.34375 }, { "pivot": [191.586, 354], "scale": 3.390625 }, { "pivot": [219.173, 354], "scale": 3.421875 }, { "pivot": [238.103, 354], "scale": 3.53125 }, { "pivot": [126.921, 354], "scale": 3.421875 }], "demon": [{ "pivot": [249.686, 353], "scale": 3.171875 }, { "pivot": [275.295, 354], "scale": 3.1875 }, { "pivot": [162.397, 353], "scale": 3.046875 }, { "pivot": [220.327, 353], "scale": 3.171875 }, { "pivot": [246.165, 353], "scale": 3.171875 }, { "pivot": [268.345, 353], "scale": 3.171875 }, { "pivot": [145.119, 353], "scale": 2.828125 }, { "pivot": [250.536, 353], "scale": 3.203125 }] }, "actions": { "slime": { "12": { "pivot": [227.42, 354], "scale": 3.647798742138365 }, "13": { "pivot": [230.227, 354], "scale": 3.647798742138365 }, "14": { "pivot": [232.797, 354], "scale": 3.647798742138365 }, "15": { "pivot": [229.088, 354], "scale": 3.647798742138365 }, "16": { "pivot": [202.291, 353], "scale": 3.647798742138365 }, "17": { "pivot": [194.858, 353], "scale": 3.647798742138365 }, "18": { "pivot": [195.181, 353], "scale": 3.647798742138365 }, "19": { "pivot": [196.556, 353], "scale": 3.647798742138365 } }, "demon": { "12": { "pivot": [244.443, 353], "scale": 3.36734693877551 }, "13": { "pivot": [238.524, 353], "scale": 3.36734693877551 }, "14": { "pivot": [203.647, 353], "scale": 3.36734693877551 }, "15": { "pivot": [231.431, 353], "scale": 3.36734693877551 }, "16": { "pivot": [180.418, 354], "scale": 3.36734693877551 }, "17": { "pivot": [178.809, 354], "scale": 3.36734693877551 }, "18": { "pivot": [164.856, 354], "scale": 3.36734693877551 }, "19": { "pivot": [178.244, 354], "scale": 3.36734693877551 } } } };

  // js/uprightCombat87.js
  function uprightCombatPose87(o = {}) {
    const a = o.actor || o, form = o.form || o.raceForm;
    if (!["attack", "cast"].includes(o.animState) || o.mounted || form && form !== "human" || o.formTimer > 0 || a.formTimer > 0) return o;
    if (!(o.inAir || a.isFlying || a.flightArtActive || a.isGrounded === false || a.flightLandingTimer > 0 || a.landingTimer > 0)) return o;
    const grounded = { isFlying: false, isGrounded: true, flightArtActive: false, flightLandingTimer: 0, landingTimer: 0, vy: 0 };
    return { ...o, ...grounded, inAir: false, actor: { ...a, ...grounded } };
  }

  // assets/painted/hero83-geometry.js
  var hero83_geometry_default = { "hero83-dragon-run-ready": { "pivot": [140, 355], "unitHeight": 312, "body": [46, 50, 235, 355] }, "hero83-dragon-run-push": { "pivot": [140, 353], "unitHeight": 312, "body": [36, 61, 246, 353] }, "hero83-dragon-punch-prepare": { "pivot": [140, 355], "unitHeight": 312, "body": [40, 75, 260, 355] }, "hero83-dragon-punch-recover": { "pivot": [140, 355], "unitHeight": 312, "body": [46, 43, 204, 355] }, "hero83-dragon-land-impact": { "pivot": [140, 355], "unitHeight": 312, "body": [15, 127, 222, 355] }, "hero83-dragon-land-recover": { "pivot": [140, 354], "unitHeight": 312, "body": [17, 85, 211, 354] }, "hero83-slime-run-ready": { "pivot": [140, 322], "unitHeight": 295, "body": [57, 37, 218, 322] }, "hero83-slime-run-push": { "pivot": [140, 322], "unitHeight": 295, "body": [31, 47, 223, 322] }, "hero83-slime-punch-prepare": { "pivot": [140, 322], "unitHeight": 295, "body": [21, 68, 248, 322] }, "hero83-slime-punch-recover": { "pivot": [140, 323], "unitHeight": 295, "body": [62, 28, 203, 323] }, "hero83-slime-land-impact": { "pivot": [140, 324], "unitHeight": 295, "body": [19, 117, 214, 324] }, "hero83-slime-land-recover": { "pivot": [140, 322], "unitHeight": 295, "body": [22, 72, 202, 322] }, "hero83-demon-run-ready": { "pivot": [140, 333], "unitHeight": 321, "body": [48, 14, 225, 333] }, "hero83-demon-run-push": { "pivot": [140, 332], "unitHeight": 321, "body": [22, 24, 234, 332] }, "hero83-demon-punch-prepare": { "pivot": [140, 333], "unitHeight": 321, "body": [29, 46, 259, 333] }, "hero83-demon-punch-recover": { "pivot": [140, 333], "unitHeight": 321, "body": [53, 12, 204, 333] }, "hero83-demon-land-impact": { "pivot": [140, 335], "unitHeight": 321, "body": [12, 112, 220, 335] }, "hero83-demon-land-recover": { "pivot": [140, 333], "unitHeight": 321, "body": [19, 49, 207, 333] } };

  // js/locomotionClock.js
  var actors = /* @__PURE__ */ new WeakMap();
  var RUN_STRIDE = 48;
  var RUN_FRAMES = 24;
  function locomotionPhase(actor, x, time = 0) {
    if (!actor) return Math.max(0, time) * 24 % RUN_FRAMES;
    const last = actors.get(actor);
    if (!last) {
      actors.set(actor, { x, distance: 0 });
      return 0;
    }
    const delta = Math.abs(x - last.x);
    last.x = x;
    if (delta > 80) last.distance = 0;
    else last.distance = (last.distance + delta) % RUN_STRIDE;
    return last.distance / RUN_STRIDE * RUN_FRAMES % RUN_FRAMES;
  }
  function locomotionFrame(actor, x, time = 0) {
    return Math.floor(locomotionPhase(actor, x, time));
  }

  // js/heroTransition83.js
  var HERO_TRANSITION83_FILES = Object.keys(hero83_geometry_default).map((k) => k + ".png");

  // assets/painted/actions72-geometry.js
  var actions72_geometry_default = { "companion72-baby-ifrit-run1": { "pivot": [134.5, 246], "hand": [234, 104], "body": [41, 26, 235, 246], "unitHeight": 215 }, "companion72-baby-ifrit-run2": { "pivot": [134.5, 245], "hand": [251, 104], "body": [51, 25, 252, 245], "unitHeight": 215 }, "companion72-baby-ifrit-run3": { "pivot": [134.5, 246], "hand": [252, 110], "body": [67, 28, 253, 246], "unitHeight": 215 }, "companion72-baby-ifrit-run4": { "pivot": [134.5, 245], "hand": [241, 106], "body": [65, 25, 242, 245], "unitHeight": 215 }, "companion72-baby-ifrit-punch-prepare": { "pivot": [134.5, 246], "hand": [241, 116], "body": [60, 24, 242, 246], "unitHeight": 215 }, "companion72-baby-ifrit-punch-contact": { "pivot": [134.5, 244], "hand": [240, 110], "body": [53, 28, 241, 244], "unitHeight": 215 }, "companion72-baby-ifrit-punch-recover": { "pivot": [134.5, 242], "hand": [226, 118], "body": [46, 27, 227, 242], "unitHeight": 215 }, "companion72-baby-zegion-run1": { "pivot": [134.5, 237], "hand": [217, 96.5], "body": [42, 24, 218, 237], "unitHeight": 211 }, "companion72-baby-zegion-run2": { "pivot": [134.5, 235], "hand": [224, 88], "body": [49, 22, 225, 235], "unitHeight": 211 }, "companion72-baby-zegion-run3": { "pivot": [134.5, 237], "hand": [221, 88.5], "body": [54, 25, 222, 237], "unitHeight": 211 }, "companion72-baby-zegion-run4": { "pivot": [134.5, 236], "hand": [222, 83], "body": [65, 22, 223, 236], "unitHeight": 211 }, "companion72-baby-zegion-punch-prepare": { "pivot": [134.5, 235], "hand": [222, 86], "body": [50, 20, 223, 235], "unitHeight": 211 }, "companion72-baby-zegion-punch-contact": { "pivot": [134.5, 239], "hand": [234, 145], "body": [45, 25, 235, 239], "unitHeight": 211 }, "companion72-baby-zegion-punch-recover": { "pivot": [134.5, 236], "hand": [208, 95], "body": [45, 25, 209, 236], "unitHeight": 211 }, "companion72-baby-lumier-run1": { "pivot": [134.5, 234], "hand": [231, 87], "body": [45, 16, 232, 234], "unitHeight": 209 }, "companion72-baby-lumier-run2": { "pivot": [134.5, 229], "hand": [232, 83.5], "body": [50, 16, 233, 229], "unitHeight": 209 }, "companion72-baby-lumier-run3": { "pivot": [134.5, 235], "hand": [241, 91], "body": [57, 20, 242, 235], "unitHeight": 209 }, "companion72-baby-lumier-run4": { "pivot": [134.5, 234], "hand": [232, 84.5], "body": [56, 16, 233, 234], "unitHeight": 209 }, "companion72-baby-lumier-punch-prepare": { "pivot": [134.5, 232], "hand": [230, 96], "body": [51, 21, 231, 232], "unitHeight": 209 }, "companion72-baby-lumier-punch-contact": { "pivot": [134.5, 233], "hand": [233, 143], "body": [48, 21, 234, 233], "unitHeight": 209 }, "companion72-baby-lumier-punch-recover": { "pivot": [134.5, 232], "hand": [221, 96], "body": [51, 23, 222, 232], "unitHeight": 209 }, "companion72-baby-azur-run1": { "pivot": [134.5, 238], "hand": [220, 85.5], "body": [66, 16, 221, 238], "unitHeight": 219 }, "companion72-baby-azur-run2": { "pivot": [134.5, 236], "hand": [221, 81], "body": [67, 16, 222, 236], "unitHeight": 219 }, "companion72-baby-azur-run3": { "pivot": [134.5, 238], "hand": [223, 90], "body": [62, 18, 224, 238], "unitHeight": 219 }, "companion72-baby-azur-run4": { "pivot": [134.5, 237], "hand": [218, 85.5], "body": [62, 16, 219, 237], "unitHeight": 219 }, "companion72-baby-azur-punch-prepare": { "pivot": [134.5, 237], "hand": [226, 96], "body": [71, 18, 227, 237], "unitHeight": 219 }, "companion72-baby-azur-punch-contact": { "pivot": [134.5, 237], "hand": [227, 153], "body": [61, 19, 228, 237], "unitHeight": 219 }, "companion72-baby-azur-punch-recover": { "pivot": [134.5, 237], "hand": [214, 92], "body": [52, 18, 215, 237], "unitHeight": 219 }, "companion72-child-ifrit-run1": { "pivot": [134.5, 253], "hand": [218, 97], "body": [50, 41, 220, 253], "unitHeight": 209 }, "companion72-child-ifrit-run2": { "pivot": [134.5, 253], "hand": [217, 89], "body": [75, 40, 218, 253], "unitHeight": 209 }, "companion72-child-ifrit-run3": { "pivot": [134.5, 253], "hand": [219, 99], "body": [48, 46, 220, 253], "unitHeight": 209 }, "companion72-child-ifrit-run4": { "pivot": [134.5, 253], "hand": [200, 92], "body": [59, 39, 201, 253], "unitHeight": 209 }, "companion72-child-ifrit-punch-prepare": { "pivot": [134.5, 253], "hand": [191, 101], "body": [44, 44, 214, 253], "unitHeight": 209 }, "companion72-child-ifrit-punch-contact": { "pivot": [134.5, 253], "hand": [235, 130], "body": [44, 43, 236, 253], "unitHeight": 209 }, "companion72-child-ifrit-punch-recover": { "pivot": [134.5, 253], "hand": [200, 101], "body": [59, 44, 205, 253], "unitHeight": 209 }, "companion72-child-zegion-run1": { "pivot": [134.5, 247], "hand": [212, 139], "body": [46, 36, 219, 247], "unitHeight": 205 }, "companion72-child-zegion-run2": { "pivot": [134.5, 246], "hand": [195, 88], "body": [70, 34, 196, 246], "unitHeight": 205 }, "companion72-child-zegion-run3": { "pivot": [134.5, 248], "hand": [200, 153], "body": [44, 45, 211, 248], "unitHeight": 205 }, "companion72-child-zegion-run4": { "pivot": [134.5, 246], "hand": [190, 137], "body": [50, 35, 191, 246], "unitHeight": 205 }, "companion72-child-zegion-punch-prepare": { "pivot": [134.5, 246], "hand": [183, 152], "body": [44, 42, 215, 246], "unitHeight": 205 }, "companion72-child-zegion-punch-contact": { "pivot": [134.5, 246], "hand": [236, 127], "body": [27, 35, 237, 246], "unitHeight": 205 }, "companion72-child-zegion-punch-recover": { "pivot": [134.5, 245], "hand": [196, 147], "body": [53, 40, 206, 245], "unitHeight": 205 }, "companion72-child-lumier-run1": { "pivot": [134.5, 245], "hand": [214, 127], "body": [57, 26, 219, 245], "unitHeight": 217 }, "companion72-child-lumier-run2": { "pivot": [134.5, 243], "hand": [210, 76.5], "body": [67, 22, 211, 243], "unitHeight": 217 }, "companion72-child-lumier-run3": { "pivot": [134.5, 246], "hand": [209, 89], "body": [49, 30, 213, 246], "unitHeight": 217 }, "companion72-child-lumier-run4": { "pivot": [134.5, 243], "hand": [190, 124], "body": [55, 24, 191, 243], "unitHeight": 217 }, "companion72-child-lumier-punch-prepare": { "pivot": [134.5, 244], "hand": [182, 138.5], "body": [42, 28, 212, 244], "unitHeight": 217 }, "companion72-child-lumier-punch-contact": { "pivot": [134.5, 244], "hand": [235, 117], "body": [40, 26, 236, 244], "unitHeight": 217 }, "companion72-child-lumier-punch-recover": { "pivot": [134.5, 244], "hand": [188, 88], "body": [54, 27, 207, 244], "unitHeight": 217 }, "companion72-child-azur-run1": { "pivot": [134.5, 240], "hand": [215, 132], "body": [62, 33, 221, 240], "unitHeight": 205 }, "companion72-child-azur-run2": { "pivot": [134.5, 239], "hand": [203, 70], "body": [73, 29, 204, 239], "unitHeight": 205 }, "companion72-child-azur-run3": { "pivot": [134.5, 240], "hand": [208, 84], "body": [40, 35, 214, 240], "unitHeight": 205 }, "companion72-child-azur-run4": { "pivot": [134.5, 240], "hand": [191, 72], "body": [53, 30, 192, 240], "unitHeight": 205 }, "companion72-child-azur-punch-prepare": { "pivot": [134.5, 240], "hand": [183, 84.5], "body": [38, 36, 208, 240], "unitHeight": 205 }, "companion72-child-azur-punch-contact": { "pivot": [134.5, 240], "hand": [234, 118.5], "body": [41, 36, 235, 240], "unitHeight": 205 }, "companion72-child-azur-punch-recover": { "pivot": [134.5, 240], "hand": [195, 86], "body": [60, 35, 208, 240], "unitHeight": 205 }, "companion72-adult-ifrit-run1": { "pivot": [171, 359], "hand": [285, 185], "body": [44, 64, 286, 359], "unitHeight": 291 }, "companion72-adult-ifrit-run2": { "pivot": [171.5, 358], "hand": [281, 159], "body": [44, 59, 282, 358], "unitHeight": 291 }, "companion72-adult-ifrit-run3": { "pivot": [171, 358], "hand": [294, 195], "body": [34, 70, 296, 358], "unitHeight": 291 }, "companion72-adult-ifrit-run4": { "pivot": [171, 357], "hand": [282, 158.5], "body": [45, 59, 283, 357], "unitHeight": 291 }, "companion72-adult-ifrit-punch-prepare": { "pivot": [171, 359], "hand": [232, 176], "body": [22, 67, 265, 359], "unitHeight": 291 }, "companion72-adult-ifrit-punch-contact": { "pivot": [171.5, 359], "hand": [287, 152], "body": [16, 69, 288, 359], "unitHeight": 291 }, "companion72-adult-ifrit-punch-recover": { "pivot": [171, 359], "hand": [223, 256], "body": [16, 68, 254, 359], "unitHeight": 291 }, "companion72-adult-zegion-run1": { "pivot": [171, 349], "hand": [283, 189.5], "body": [45, 60, 284, 349], "unitHeight": 294 }, "companion72-adult-zegion-run2": { "pivot": [171.5, 346], "hand": [278, 162], "body": [69, 44, 279, 346], "unitHeight": 294 }, "companion72-adult-zegion-run3": { "pivot": [171, 349], "hand": [291, 196], "body": [43, 61, 292, 349], "unitHeight": 294 }, "companion72-adult-zegion-run4": { "pivot": [171, 347], "hand": [289, 165], "body": [64, 55, 290, 347], "unitHeight": 294 }, "companion72-adult-zegion-punch-prepare": { "pivot": [171, 349], "hand": [245, 157], "body": [41, 49, 269, 349], "unitHeight": 294 }, "companion72-adult-zegion-punch-contact": { "pivot": [171.5, 348], "hand": [293, 142], "body": [25, 55, 294, 348], "unitHeight": 294 }, "companion72-adult-zegion-punch-recover": { "pivot": [171, 349], "hand": [232, 242], "body": [42, 55, 266, 349], "unitHeight": 294 } };

  // js/companionAction72.js
  var COMPANION_ACTION72_FILES = Object.keys(actions72_geometry_default).map((k) => k + ".png");
  var names2 = { "disciple-female": "ifrit", "disciple-rage": "ifrit", zegion: "zegion", lumier: "lumier", azur: "azur" };
  function companionActionKey72(key2, o = {}) {
    const a = o.actor || o, name = names2[key2], level = o.level || a.level || 1;
    if (!name || o.formTimer > 0 || a.formTimer > 0 || o.hitFlash > 0 || a.hitFlash > 0 || a.landingTimer > 0 || a.isFlying || ["jump", "fly"].includes(o.animState)) return null;
    const stage = level >= 20 ? "adult" : level >= 10 ? "child" : "baby";
    let pose;
    if (o.animState === "attack") {
      const phase = (o.actionTime ?? a.actionTime ?? 0) / (o.actionDuration || a.actionDuration || 0.42);
      pose = phase < 0.28 ? "punch-prepare" : phase < 0.62 ? "punch-contact" : "punch-recover";
    } else if (["walk", "dash"].includes(o.animState)) {
      const phase = Number.isFinite(a.moveDistance) ? a.moveDistance / 8 : (o.animTime || 0) * 10;
      pose = "run" + (Math.floor(phase) % 4 + 1);
    } else if (o.animState === "idle" || !o.animState) pose = "punch-recover";
    else return null;
    const id = `companion72-${stage}-${name}-${pose}`;
    return actions72_geometry_default[id] ? id : null;
  }
  function drawCompanionAction72(c, assets2, x, y, key2, o) {
    const id = companionActionKey72(key2, o), im = id && assets2[id + ".png"];
    if (!im) return false;
    const g = actions72_geometry_default[id], scale = g.unitHeight / companionHeight70(o.level || o.actor?.level || 1);
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    c.drawImage(im, -g.pivot[0] / scale, -g.pivot[1] / scale, im.width / scale, im.height / scale);
    c.restore();
    return true;
  }

  // js/raceFlight69.js
  var RACE_FLIGHT_FILES = ["slime", "demon"].flatMap((r) => ["takeoff", "flight", "cast", "descend"].map((p) => `flight71-${r}-${p}.png`));
  function drawRaceFlight69(c, assets2, x, y, o) {
    const a = o.actor || o;
    if (!["slime", "demon"].includes(o.race) || o.disciple || o.mounted || o.form && o.form !== "human" || !(a.isFlying || a.flightArtActive || a.flightLandingTimer > 0) || o.animState === "attack") return false;
    const key2 = `flight71-${o.race}-${flightPose71(a, o.animState)}`, im = assets2[key2 + ".png"];
    if (!im) return false;
    const g = actions71_geometry_default[key2], scale = g.unitHeight / HUMAN_HEIGHT;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    if (o.hitFlash > 0) c.filter = "brightness(1.4)";
    c.drawImage(im, -g.pivot[0] / scale, -g.pivot[1] / scale, im.width / scale, im.height / scale);
    c.restore();
    return true;
  }
  function raceFlightOrigin69(a) {
    const g = actions71_geometry_default[`flight71-${a.race || "slime"}-cast`], scale = g.unitHeight / HUMAN_HEIGHT;
    return { x: a.x + (a.flip ? -1 : 1) * (g.hand[0] - g.pivot[0]) / scale, y: a.y + (g.hand[1] - g.pivot[1]) / scale };
  }

  // assets/painted/size70-geometry.js
  var size70_geometry_default = { "baby69-ifrit-run2": { "pivot": [192, 384], "height": 269 }, "baby69-zegion-run2": { "pivot": [192, 384], "height": 286 }, "baby69-ifrit-punch": { "pivot": [192, 384], "height": 273 }, "baby69-azur-idle": { "pivot": [192, 384], "height": 301 }, "baby69-lumier-punch": { "pivot": [192, 383], "height": 289 }, "baby69-lumier-idle": { "pivot": [192, 384], "height": 294 }, "baby69-zegion-run1": { "pivot": [192, 384], "height": 290 }, "baby69-lumier-run1": { "pivot": [192, 384], "height": 284 }, "baby69-zegion-idle": { "pivot": [192, 368], "height": 295 }, "baby69-azur-run1": { "pivot": [192, 384], "height": 291 }, "baby69-zegion-punch": { "pivot": [192, 384], "height": 289 }, "baby69-azur-punch": { "pivot": [192, 384], "height": 298 }, "baby69-azur-run2": { "pivot": [192, 384], "height": 292 }, "baby69-ifrit-run1": { "pivot": [192, 384], "height": 273 }, "baby69-lumier-run2": { "pivot": [192, 384], "height": 281 }, "baby69-ifrit-idle": { "pivot": [192, 384], "height": 281 } };

  // assets/painted/growth69-geometry.js
  var growth69_geometry_default = { "baby69-ifrit-idle": { "pivot": [192, 384], "height": 281 }, "baby69-ifrit-run1": { "pivot": [192, 384], "height": 273 }, "baby69-ifrit-run2": { "pivot": [192, 384], "height": 269 }, "baby69-ifrit-punch": { "pivot": [192, 384], "height": 273 }, "baby69-zegion-idle": { "pivot": [192, 384], "height": 311 }, "baby69-zegion-run1": { "pivot": [192, 384], "height": 290 }, "baby69-zegion-run2": { "pivot": [192, 384], "height": 286 }, "baby69-zegion-punch": { "pivot": [192, 384], "height": 290 }, "baby69-lumier-idle": { "pivot": [192, 384], "height": 294 }, "baby69-lumier-run1": { "pivot": [192, 384], "height": 285 }, "baby69-lumier-run2": { "pivot": [192, 384], "height": 282 }, "baby69-lumier-punch": { "pivot": [192, 384], "height": 290 }, "baby69-azur-idle": { "pivot": [192, 384], "height": 301 }, "baby69-azur-run1": { "pivot": [192, 384], "height": 291 }, "baby69-azur-run2": { "pivot": [192, 384], "height": 292 }, "baby69-azur-punch": { "pivot": [192, 384], "height": 298 }, "rank69-level-1": { "pivot": [192, 384], "height": 315 }, "rank69-level-2": { "pivot": [192, 384], "height": 282 }, "rank69-level-3": { "pivot": [192, 384], "height": 287 }, "rank69-disciple-1": { "pivot": [192, 384], "height": 322 }, "rank69-disciple-2": { "pivot": [192, 384], "height": 280 }, "rank69-disciple-3": { "pivot": [192, 384], "height": 286 }, "rank69-gold-1": { "pivot": [192, 384], "height": 283 }, "rank69-gold-2": { "pivot": [192, 384], "height": 283 }, "rank69-gold-3": { "pivot": [192, 384], "height": 284 }, "flight69-slime-takeoff": { "pivot": [192, 384], "height": 284 }, "flight69-slime-flight": { "pivot": [192, 384], "height": 360 }, "flight69-slime-cast": { "pivot": [192, 384], "height": 351 }, "flight69-slime-descend": { "pivot": [192, 384], "height": 341 }, "flight69-demon-takeoff": { "pivot": [192, 384], "height": 278 }, "flight69-demon-flight": { "pivot": [192, 384], "height": 360 }, "flight69-demon-cast": { "pivot": [192, 384], "height": 360 }, "flight69-demon-descend": { "pivot": [192, 384], "height": 347 } };

  // assets/painted/child-geometry.js
  var child_geometry_default = { "ifrit-idle": { "pivot": [182, 349], "scale": 6.521739130434782 }, "ifrit-run1": { "pivot": [186, 330], "scale": 5.695652173913044 }, "ifrit-run2": { "pivot": [189, 332], "scale": 5.804347826086956 }, "ifrit-punch": { "pivot": [192.5, 328], "scale": 5.565217391304348 }, "zegion-idle": { "pivot": [180, 347], "scale": 6.630434782608695 }, "zegion-run1": { "pivot": [181, 324], "scale": 5.804347826086956 }, "zegion-run2": { "pivot": [184.5, 333], "scale": 6.130434782608695 }, "zegion-punch": { "pivot": [197.5, 326], "scale": 5.869565217391305 }, "lumier-idle": { "pivot": [195.5, 352], "scale": 6.760869565217392 }, "lumier-run1": { "pivot": [187.5, 327], "scale": 5.6521739130434785 }, "lumier-run2": { "pivot": [181, 331], "scale": 5.5 }, "lumier-punch": { "pivot": [192.5, 332], "scale": 5.8478260869565215 }, "azur-idle": { "pivot": [194.5, 341], "scale": 5.913043478260869 }, "azur-run1": { "pivot": [186.5, 333], "scale": 6 }, "azur-run2": { "pivot": [184, 336], "scale": 5.8478260869565215 }, "azur-punch": { "pivot": [198.5, 331], "scale": 5.760869565217392 } };

  // js/childCompanionArt.js
  var CHILD_ART_FILES = [...Object.keys(child_geometry_default).map((key2) => "child-" + key2 + ".png"), ...Object.keys(growth69_geometry_default).filter((k) => k.startsWith("baby69-")).map((k) => k + ".png")];
  function drawChildCompanion(c, assets2, x, y, key2, o = {}) {
    if (o.formTimer > 0 || o.actor?.formTimer > 0) return false;
    if (!(o.level >= 1 && o.level < 20)) return false;
    const name = key2 === "disciple-female" || key2 === "disciple-rage" ? "ifrit" : key2 === "zegion" ? "zegion" : key2 === "lumier" ? "lumier" : key2 === "azur" ? "azur" : null;
    if (!name) return false;
    const pose = ["attack", "cast"].includes(o.animState) ? "punch" : ["walk", "dash"].includes(o.animState) ? Math.floor((o.animTime || 0) * 7) % 2 ? "run2" : "run1" : "idle", id = name + "-" + pose, baby = o.level < 10, g = baby ? size70_geometry_default["baby69-" + id] : child_geometry_default[id], im = assets2[(baby ? "baby69-" : "child-") + id + ".png"];
    if (!im || !g) return false;
    const height = companionHeight70(o.level);
    const scale = baby ? size70_geometry_default["baby69-" + name + "-idle"].height / height : child_geometry_default[name + "-idle"].scale * 46 / height;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    if (o.hitFlash > 0) c.filter = "brightness(1.4)";
    c.drawImage(im, -g.pivot[0] / scale, -g.pivot[1] / scale, im.width / scale, im.height / scale);
    c.restore();
    return true;
  }

  // assets/painted/racial-skill-art-geometry.js
  var racial_skill_art_geometry_default = { "racial-dragon-lightning": [64, 65, 440, 419], "racial-demon-lightning": [43, 132, 468, 403], "racial-slime-lightning": [62, 95, 443, 399], "racial-dragon-clones": [52, 76, 462, 436], "racial-demon-clones": [49, 57, 461, 414] };

  // assets/painted/vex-frame-geometry.js
  var vex_frame_geometry_default = { "vex-01": { "pivot": [485.98156726544016, 645.5112781954887], "worldScale": 7.443609022556391, "source": "exec-8673da78-ecde-46da-bff9-4ec24f403dd8.png" }, "vex-02": { "pivot": [499.4129110084344, 705.4125], "worldScale": 7.9375, "source": "exec-0ae402e4-268d-4b81-ba2b-90c8ef49964c.png" }, "vex-03": { "pivot": [471.9475031696889, 637.5639097744361], "worldScale": 7.180451127819549, "source": "exec-5d274843-c964-418b-9656-cc37fb70e9f4.png" }, "vex-04": { "pivot": [480.52590775443235, 630.5588972431078], "worldScale": 7.205513784461153, "source": "exec-ed092364-a65d-40ce-9ef0-7c98cbec1e2f.png" }, "vex-05": { "pivot": [471.947445915687, 651], "worldScale": 7.5376884422110555, "source": "exec-e512cf23-eea5-42f0-bb42-9251a5f1495d.png" }, "vex-06": { "pivot": [453.15973193277955, 637.55], "worldScale": 7.25, "source": "exec-4349a1f5-d74d-4652-8e5e-d75e913e80fd.png" }, "vex-07": { "pivot": [481.2661954240484, 623.6256281407035], "worldScale": 6.871859296482413, "source": "exec-df498a5f-0731-4f8a-acbd-3a7d35d62b40.png" }, "vex-08": { "pivot": [491.7383808140233, 635.5563909774436], "worldScale": 7.2180451127819545, "source": "exec-5259e2da-0ecf-4e85-91a4-2d472aed5fd6.png" }, "vex-09": { "pivot": [498.12861166007906, 628.33], "worldScale": 6.675, "source": "exec-3b033019-e484-417e-bfd1-2c43f5eacc75.png" }, "vex-10": { "pivot": [487.11689800858693, 637.561403508772], "worldScale": 7.192982456140351, "source": "exec-5ff9f4cc-6bdc-41b9-878f-bb9c1182f229.png" }, "vex-11": { "pivot": [459.85621463740506, 640.5628140703518], "worldScale": 7.185929648241206, "source": "exec-9bc94939-38d1-44f1-b769-65921c2b75a2.png" }, "vex-12": { "pivot": [467.29280039352113, 644.984693877551], "worldScale": 7.538265306122449, "source": "exec-603a34a0-2aaf-4a1d-81d2-c4759fc51320.png" }, "super-vex-move-01": { "pivot": [418.2986635186505, 647.516], "worldScale": 6.21, "source": "exec-50c92c55-e4e5-448d-8a21-8a30bd20ccfb.png" }, "super-vex-move-02": { "pivot": [419.88591742872717, 649.7815631262525], "worldScale": 6.092184368737476, "source": "exec-fe2a894c-7bd0-4c4d-9e76-bc7e31058d46.png" }, "super-vex-move-03": { "pivot": [433.44391035771866, 627], "worldScale": 5.771543086172345, "source": "exec-3b93d245-c91a-4139-aa34-29c6d650ec4b.png" }, "super-vex-move-04": { "pivot": [437.0388557837275, 629.8376753507014], "worldScale": 5.811623246492986, "source": "exec-c0957e61-4fec-4300-9a71-094cded8ed17.png" }, "super-vex-move-05": { "pivot": [420.13926538577107, 633.866935483871], "worldScale": 5.665322580645161, "source": "exec-c4d4ed7a-74a7-418b-a043-3526e7363035.png" }, "super-vex-move-06": { "pivot": [454.28422276589106, 656.754], "worldScale": 6.23, "source": "exec-22872cbc-db77-4050-a6c2-0e36d8b23f00.png" }, "super-vex-move-07": { "pivot": [508.80051500971814, 630], "worldScale": 5.863453815261044, "source": "exec-1a96429d-cd86-4bc6-b252-14cd0092151e.png" }, "super-vex-move-08": { "pivot": [541.1924139992446, 650.7935871743487], "worldScale": 6.032064128256513, "source": "exec-7e1bb6f5-d40d-4e46-bc22-8ed1768b8863.png" }, "super-vex-attack-01": { "pivot": [216.91599008259956, 376], "worldScale": 2.895791583166333, "source": "exec-32a327f3-dfec-4145-8156-a241e223a499.png" }, "super-vex-attack-02": { "pivot": [246.70634287828008, 386.30861723446895], "worldScale": 3.4569138276553106, "source": "exec-797eb542-d050-465a-9a1f-0b3ee576e0da.png" }, "super-vex-attack-03": { "pivot": [214.77943171595996, 382], "worldScale": 2.951807228915663, "source": "exec-2a817090-d5a4-4d2b-bdb9-07be507729c4.png" }, "super-vex-attack-04": { "pivot": [217.62535561953004, 373.8937875751503], "worldScale": 2.7655310621242486, "source": "exec-f454cb38-dbce-4dcd-855a-b87771234d8a.png" } };

  // assets/painted/dragon-flight-geometry.js
  var dragon_flight_geometry_default = { "cell": [640, 448], "pivot": [288, 400], "worldScale": 4.5, "releaseHand": [528, 218] };

  // js/dragonFlightArt.js
  var DRAGON_FLIGHT_FILES = ["takeoff", "flight", "descend", "cast-prepare", "cast-release", "cast-recover"].map((p) => "dragon-flight/runtime/" + p + ".png");
  function dragonFlightActive(a) {
    return !!(a?.flightArtActive || a?.isFlying);
  }
  function dragonFlightOrigin(a) {
    const d = a.flip ? -1 : 1, g = dragon_flight_geometry_default;
    return { x: a.x + d * (g.releaseHand[0] - g.pivot[0]) / g.worldScale, y: a.y + (g.releaseHand[1] - g.pivot[1]) / g.worldScale };
  }
  function drawDragonFlightFrame(c, assets2, x, y, o = {}) {
    const a = o.actor || o, action = o.animState === "cast" || o.animState === "attack";
    if ((o.race || "dragon") !== "dragon" || o.disciple || o.mounted || o.form && o.form !== "human" || !dragonFlightActive(a) && !(a.flightLandingTimer > 0)) return false;
    if (o.animState === "attack") return false;
    const phase = (o.actionTime || 0) / (o.actionDuration || 0.42);
    let pose;
    pose = flightPose71(a, o.animState);
    if (pose === "cast") pose = phase < 0.28 ? "cast-prepare" : phase < 0.72 ? "cast-release" : "cast-recover";
    const im = assets2["dragon-flight/runtime/" + pose + ".png"];
    if (!im) return false;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    if (o.hitFlash > 0) c.filter = "brightness(1.4)";
    c.drawImage(im, -dragon_flight_geometry_default.pivot[0] / dragon_flight_geometry_default.worldScale, -dragon_flight_geometry_default.pivot[1] / dragon_flight_geometry_default.worldScale, im.width / dragon_flight_geometry_default.worldScale, im.height / dragon_flight_geometry_default.worldScale);
    c.restore();
    return true;
  }

  // js/companionAnimation.js
  var COMPANION_POSES = Object.freeze(["idle", "run-contact", "run-pass", "run-opposite", "punch", "cast-prepare", "palm-cast", "cast-recover", "jump", "fly", "hurt", "land"]);
  var COMPANION_FORM_POSES = Object.freeze(["idle", "move", "cast-prepare", "cast-release"]);
  var COMPANION_ART_FILES = ["lumier", "azur"].flatMap((name) => [...COMPANION_POSES.map((p) => `companions/${name}/runtime/${p}.png`), ...COMPANION_FORM_POSES.map((p) => `companions/${name}/runtime/form-${p}.png`)]);
  function companionAnimationPose(o = {}, transformed = false) {
    const action = o.animState === "cast" || o.animState === "attack", phase = (o.actionTime || 0) / (o.actionDuration || 0.42);
    if (transformed) return action ? phase < 0.35 ? "cast-prepare" : "cast-release" : o.animState === "walk" ? "move" : "idle";
    if (o.hitFlash > 0 || o.actor?.hitFlash > 0) return "hurt";
    if ((o.actor || o).landingTimer > 0) return "land";
    if ((o.actor?.isFlying || ["fly", "jump"].includes(o.animState)) && action) return o.animState === "attack" ? "fly" : "palm-cast";
    if (action) return phase < 0.28 ? "cast-prepare" : phase < 0.72 ? o.animState === "attack" ? "punch" : "palm-cast" : "cast-recover";
    if (o.animState === "walk") return ["run-contact", "run-pass", "run-opposite", "run-pass"][Math.floor(Number.isFinite(o.actor?.moveDistance) ? o.actor.moveDistance / 8 : (o.animTime || 0) * 9) % 4];
    if (["jump", "fly"].includes(o.animState)) return (o.vy ?? o.actor?.vy) > 30 ? "land" : (o.vy ?? o.actor?.vy) < -30 ? "jump" : "fly";
    return "idle";
  }
  function drawCompanionFrame(c, assets2, x, y, key2, o = {}) {
    const name = String(key2 || "").split("-")[0];
    if (!["lumier", "azur"].includes(name)) return false;
    const transformed = key2.endsWith("-form"), pose = companionAnimationPose(o, transformed), im = assets2[`companions/${name}/runtime/${transformed ? "form-" : ""}${pose}.png`];
    if (!im) return false;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    if (o.hitFlash > 0) c.filter = "brightness(1.4)";
    const scale = transformed ? 1 : adultCompanionScale70(name);
    c.drawImage(im, -48 * scale, -88 * scale, 96 * scale, 96 * scale);
    c.restore();
    return true;
  }

  // assets/painted/hero-races-geometry.js
  var hero_races_geometry_default = { "slime": { "human": { "cell": 384, "columns": 4, "count": 24, "pivot": [192, 352], "worldScale": 3.647798742138365, "releaseHand": [317, 173] }, "riding": { "cell": 384, "columns": 4, "count": 8, "pivot": [192, 352], "worldScale": 3.647798742138365, "releaseHand": [264, 233] }, "form": { "cell": 384, "columns": 4, "count": 8, "pivot": [192, 352], "worldScale": 3.647798742138365, "releaseHand": [325, 244] } }, "demon": { "human": { "cell": 384, "columns": 4, "count": 24, "pivot": [192, 352], "worldScale": 3.36734693877551, "releaseHand": [263, 188] }, "riding": { "cell": 384, "columns": 4, "count": 8, "pivot": [192, 352], "worldScale": 3.36734693877551, "releaseHand": [265, 232] }, "form": { "cell": 384, "columns": 4, "count": 8, "pivot": [192, 352], "worldScale": 3.36734693877551, "releaseHand": [350, 192] } } };

  // assets/painted/vfx-geometry.js
  var vfx_geometry_default = { "basic": [64, 64, 320, 320], "fireball": [64, 64, 320, 320], "icelance": [64, 64, 320, 320], "lightning": [64, 64, 320, 320], "clones": [64, 64, 320, 320], "dash": [64, 64, 320, 320], "meteor": [64, 64, 320, 320], "blackhole": [64, 64, 320, 320], "awaken": [64, 64, 320, 320], "slime-basic": [64, 134, 448, 378], "slime-fireball": [64, 180, 448, 332], "slime-icelance": [64, 163, 448, 349], "slime-lightning": [64, 162, 448, 350], "slime-clones": [64, 82, 448, 429], "slime-dash": [64, 199, 448, 312], "slime-meteor": [64, 67, 448, 445], "slime-blackhole": [64, 68, 448, 443], "slime-awaken": [64, 65, 448, 446], "demon-basic": [64, 147, 448, 364], "demon-fireball": [64, 205, 448, 306], "demon-icelance": [64, 163, 448, 349], "demon-lightning": [64, 177, 448, 334], "demon-clones": [72, 64, 439, 448], "demon-dash": [64, 206, 448, 305], "demon-meteor": [166, 64, 345, 448], "demon-blackhole": [64, 66, 448, 445], "demon-awaken": [64, 105, 448, 406] };

  // assets/painted/vex-geometry.js
  var vex_geometry_default = { "vex": { "columns": 4, "count": 12, "cell": [640, 512], "pivot": [300, 470], "worldScale": 5 }, "super-vex-move": { "columns": 4, "count": 8, "cell": [768, 768], "pivot": [400, 700], "worldScale": 5 }, "super-vex-attack": { "columns": 2, "count": 4, "cell": [1920, 768], "pivot": [400, 700], "worldScale": 5 } };

  // js/characterGeometry.js
  var CHARACTER_GEOMETRY = Object.freeze({ torsoLift: 6, hipY: -21 });

  // js/skillChoreography.js
  var idle = { nearHand: [10, -18], farHand: [-10, -18], nearElbow: [11, -24], farElbow: [-11, -24], lean: 0, energy: 0 };
  var key = (t, nearHand, farHand, nearElbow, farElbow, lean = 0, energy = 0) => ({ t, nearHand, farHand, nearElbow, farElbow, lean, energy });
  var rest = (t) => ({ t, ...idle });
  var SKILL_CLIPS = Object.freeze({
    fireball: { duration: 0.46, release: 0.17, color: "#ffb66f", bothHands: true, frames: [rest(0), key(0.09, [3, -23], [-2, -23], [7, -26], [-5, -26], -1, 0.7), key(0.17, [24, -23], [14, -24], [18, -26], [5, -26], 3, 1), key(0.25, [26, -23], [12, -23], [19, -25], [3, -25], 2, 0.3), key(0.35, [16, -21], [-3, -20], [13, -24], [-6, -24], 1, 0.05), rest(0.46)] },
    icelance: { duration: 0.5, release: 0.2, color: "#a3edff", frames: [rest(0), key(0.1, [-3, -29], [-10, -21], [5, -29], [-10, -25], -2, 0.65), key(0.2, [24, -27], [-6, -23], [17, -29], [-9, -27], 2, 1), key(0.29, [27, -22], [-4, -21], [18, -25], [-8, -25], 3, 0.25), key(0.39, [17, -20], [-8, -19], [13, -24], [-10, -24], 1, 0.03), rest(0.5)] },
    lightning: { duration: 0.58, release: 0.24, color: "#ffe5a2", frames: [rest(0), key(0.12, [9, -35], [-12, -23], [12, -29], [-12, -27], -1, 0.7), key(0.24, [5, -44], [-13, -29], [10, -34], [-13, -30], -1, 1), key(0.34, [17, -32], [-10, -26], [15, -29], [-12, -28], 1, 0.5), key(0.46, [14, -24], [-10, -21], [13, -26], [-11, -25], 0, 0.08), rest(0.58)] },
    clones: { duration: 0.64, release: 0.3, color: "#c6b6ff", bothHands: true, frames: [rest(0), key(0.13, [3, -26], [-3, -26], [9, -25], [-9, -25], 0, 0.5), key(0.3, [1, -31], [-1, -31], [9, -27], [-9, -27], 0, 1), key(0.42, [4, -30], [-4, -30], [10, -27], [-10, -27], 0, 0.65), key(0.53, [8, -23], [-8, -23], [11, -25], [-11, -25], 0, 0.08), rest(0.64)] },
    meteor: { duration: 0.72, release: 0.32, color: "#ffad78", bothHands: true, frames: [rest(0), key(0.16, [13, -32], [-13, -32], [14, -27], [-14, -27], -1, 0.65), key(0.32, [12, -44], [-12, -44], [15, -34], [-15, -34], -2, 1), key(0.46, [17, -39], [-17, -39], [16, -32], [-16, -32], -1, 0.6), key(0.59, [14, -27], [-14, -27], [13, -26], [-13, -26], 0, 0.1), rest(0.72)] },
    blackhole: { duration: 0.64, release: 0.26, color: "#bb9dff", frames: [rest(0), key(0.13, [5, -25], [-5, -23], [9, -27], [-8, -26], -1, 0.7), key(0.26, [25, -29], [3, -25], [18, -29], [-2, -27], 2, 1), key(0.38, [26, -27], [1, -25], [18, -28], [-3, -27], 2, 0.65), key(0.52, [16, -22], [-6, -21], [13, -25], [-9, -25], 1, 0.1), rest(0.64)] },
    awaken: { duration: 0.84, release: 0.36, color: "#e6eeb4", bothHands: true, frames: [rest(0), key(0.16, [3, -28], [-3, -28], [8, -28], [-8, -28], 0, 0.5), key(0.36, [23, -31], [-23, -31], [14, -29], [-14, -29], 0, 1), key(0.54, [25, -28], [-25, -28], [16, -27], [-16, -27], 0, 0.9), key(0.7, [17, -23], [-17, -23], [13, -25], [-13, -25], 0, 0.2), rest(0.84)] }
  });
  function sampleSkillClip(id, seconds, duration) {
    const clip = SKILL_CLIPS[id];
    if (!clip) return null;
    const t = Math.max(0, Math.min(clip.duration, seconds * clip.duration / (duration || clip.duration)));
    let i = clip.frames.findIndex((f) => f.t >= t);
    if (i < 0) i = clip.frames.length - 1;
    const a = clip.frames[Math.max(0, i - 1)], b = clip.frames[i], u = a === b ? 1 : (t - a.t) / (b.t - a.t), mix = u * u * (3 - 2 * u), out = {};
    for (const name of ["nearHand", "farHand", "nearElbow", "farElbow", "lean", "energy"]) out[name] = Array.isArray(a[name]) ? a[name].map((v, j) => v + (b[name][j] - v) * mix) : a[name] + (b[name] - a[name]) * mix;
    return { ...out, phase: t < clip.release ? "windup" : t < clip.release + 0.09 ? "release" : "recovery", color: clip.color, bothHands: !!clip.bothHands };
  }
  function skillReleaseOrigin(id, player2, mountOffset = 0) {
    const clip = SKILL_CLIPS[id];
    if (!clip) return { x: player2.x, y: player2.y - 18 + mountOffset };
    const pose = sampleSkillClip(id, clip.release, clip.duration), dir = player2.flip ? -1 : 1;
    return { x: player2.x + dir * (pose.nearHand[0] * 0.87 + pose.lean * 0.65), y: player2.y + mountOffset + pose.nearHand[1] * 0.84 - 4 - CHARACTER_GEOMETRY.torsoLift };
  }

  // js/paintedCastTiming.js
  function paintedCastFrame(o = {}) {
    const clip = SKILL_CLIPS[o.skillId] || SKILL_CLIPS.fireball, t = Math.max(0, o.actionTime || 0) * clip.duration / (o.actionDuration || clip.duration);
    if (t < clip.release - 1e-8) return Math.min(2, Math.floor(t / clip.release * 3));
    return Math.min(5, 3 + Math.floor(Math.max(0, t - clip.release) / Math.max(1e-3, clip.duration - clip.release) * 3));
  }

  // assets/painted/mount-geometry.js
  var mount_geometry_default = { "su_tu": { "seat": [225, 181], "floor": 459 }, "dai_bang": { "seat": [323, 186], "floor": 439 }, "ca_map": { "seat": [297, 184], "floor": 395 }, "ca_voi": { "seat": [235, 203], "floor": 444 }, "rong_xanh": { "seat": [308, 195], "floor": 488 } };

  // js/mountRig.js
  var MOUNT_SCALE = 1.7;
  var MOUNT_RIGS = Object.freeze({
    su_tu: { seatX: -3, seatY: -25 },
    dai_bang: { seatX: -2, seatY: -25 },
    ca_map: { seatX: -3, seatY: -28 },
    ca_voi: { seatX: -4, seatY: -30 },
    rong_xanh: { seatX: -3, seatY: -28 }
  });
  function getMountRig(id, time = 0, flip = false, animState = "idle") {
    const r = MOUNT_RIGS[id];
    if (!r) return { mounted: false, bob: 0, saddle: { x: 0, y: 0 }, rider: { x: 0, y: 0 } };
    const bob = animState === "walk" ? Math.sin(time * 12) * 0.7 : 0, dir = flip ? -1 : 1;
    return { mounted: true, bob, saddle: { x: r.seatX * dir * MOUNT_SCALE, y: r.seatY * MOUNT_SCALE + bob }, rider: { x: r.seatX * dir * MOUNT_SCALE, y: r.seatY * MOUNT_SCALE + bob - CHARACTER_GEOMETRY.hipY } };
  }

  // assets/painted/geometry.js
  var geometry_default = { "worldScale": 4.5, "hero": { "cell": 480, "pivot": [224, 392], "releaseHand": [322, 159] }, "riding": { "pivot": [256, 440], "releaseHand": [340, 272] }, "cast": { "cell": 480, "columns": 6, "pivot": [224, 392], "releaseHands": { "fireball": [321, 157], "icelance": [322, 157], "lightning": [320, 157] } } };

  // js/animationTiming.js
  var ANIMATION_TIMING = Object.freeze({
    punch: Object.freeze({ duration: 0.32, impact: 0.13, keys: [0, 0.035, 0.075, 0.105, 0.13, 0.17, 0.24, 0.32] }),
    idle: Object.freeze({ duration: 2.1 }),
    landing: Object.freeze({ duration: 0.16 }),
    hit: Object.freeze({ duration: 0.2 })
  });

  // js/fighterPose.js
  var TAU_IDLE = Math.PI * 2 / ANIMATION_TIMING.idle.duration;

  // js/spriteFrames.js
  var SPRITE_PIVOT = Object.freeze({ x: 64, y: 128 });
  var SPRITE_CLIPS = Object.freeze({
    idle: { start: 0, count: 6, times: [0, 0.24, 0.52, 0.84, 1.16, 1.48], duration: 1.8, loop: true },
    walk: { start: 6, count: 12, times: Array.from({ length: 12 }, (_, i) => i / 18), duration: 12 / 18, loop: true },
    jump: { start: 18, count: 6, times: [0, 0.1, 0.22, 0.38, 0.52, 0.64], duration: 0.76, loop: false },
    attack: { start: 24, count: 6, times: [0, 0.075, 0.13, 0.17, 0.24, 0.28], duration: 0.32, loop: false },
    cast: { start: 30, count: 6, times: [0, 0.09, 0.17, 0.25, 0.35, 0.46], duration: 0.46, loop: false }
  });
  function stepIndex(times, t) {
    let i = 0;
    while (i + 1 < times.length && t >= times[i + 1] - 1e-8) i++;
    return i;
  }
  function spriteFrame(o = {}) {
    let state2 = o.animState || "idle";
    if (state2 === "fly" || state2 === "dash") state2 = "jump";
    if (!SPRITE_CLIPS[state2]) state2 = "idle";
    const clip = SPRITE_CLIPS[state2];
    let i;
    if (state2 === "jump") i = Math.max(0, Math.min(5, Math.round(((o.vy || 0) + 225) / 450 * 5)));
    else if (state2 === "cast") {
      const skill = SKILL_CLIPS[o.skillId] || SKILL_CLIPS.fireball, t = Math.max(0, o.actionTime || 0) * skill.duration / (o.actionDuration || skill.duration);
      i = stepIndex(skill.frames.map((f) => f.t), t);
    } else if (state2 === "attack") i = stepIndex(clip.times, Math.max(0, o.actionTime || 0) * clip.duration / (o.actionDuration || clip.duration));
    else {
      const t = ((o.animTime || 0) % clip.duration + clip.duration) % clip.duration;
      i = stepIndex(clip.times, t);
    }
    return clip.start + i;
  }

  // js/paintedSprites.js
  var heroFrameCache = /* @__PURE__ */ new Map();
  function drawOpaqueHeroFrame(c, sheet, frame, columns, cell, pivot, worldScale = 4.5) {
    const density = Math.max(1, Math.abs(c.getTransform?.().a || 1)), pixels = Math.ceil(cell / worldScale * density), key2 = sheet.src + "|" + frame + "|" + cell + "|" + pixels;
    let im = heroFrameCache.get(key2);
    if (!im) {
      im = document.createElement("canvas");
      im.width = im.height = pixels;
      const b = im.getContext("2d");
      b.imageSmoothingEnabled = true;
      b.imageSmoothingQuality = "high";
      b.drawImage(sheet, frame % columns * cell, Math.floor(frame / columns) * cell, cell, cell, 0, 0, pixels, pixels);
      heroFrameCache.set(key2, im);
      if (heroFrameCache.size > 160) heroFrameCache.delete(heroFrameCache.keys().next().value);
    }
    c.drawImage(im, -pivot[0] / worldScale, -pivot[1] / worldScale, cell / worldScale, cell / worldScale);
  }
  var auraFrames = [];
  function warmSprites() {
    const im = assets["world-effects-atlas.png"];
    if (im) for (let i = 0; i < 4; i++) {
      const cv = document.createElement("canvas");
      cv.width = cv.height = 192;
      const c = cv.getContext("2d");
      c.filter = "brightness(1.8) drop-shadow(0px 0px 2px #8ceeff)";
      c.drawImage(im, i % 4 * 384, Math.floor(i / 4) * 384, 384, 384, 0, 0, 192, 192);
      auraFrames.push(cv);
    }
    return Promise.resolve();
  }
  var assets = {};
  var ready2 = false;
  var pending3;
  function paintedAssetsReady() {
    return ready2;
  }
  function paintedRaceReady95(race = "dragon") {
    return !!assets[race === "dragon" ? "hero-atlas.png" : "hero-" + race + "-atlas.png"];
  }
  function loadPaintedAssets() {
    if (pending3) return pending3;
    if (typeof Image === "undefined") return Promise.resolve(false);
    const script = [...document.scripts].find((s) => s.src.includes("/js/bundle.js"));
    const root = script ? new URL("../assets/painted/", script.src) : new URL("../assets/painted/", document.baseURI);
    const files = [...HERO_TRANSITION83_FILES, ...COMPANION_ACTION72_FILES, ...COMPANION_ACTION_FILES, ...RACE_FLIGHT_FILES, ...["level", "disciple", "gold"].flatMap((k) => [1, 2, 3].map((r) => "rank69-" + k + "-" + r + ".png")), ...CHILD_ART_FILES, "vfx-impact.png", "rank-gold.png", "attendance-gold.png", ...Object.keys(racial_skill_art_geometry_default).map((key2) => "vfx-" + key2 + ".png"), ...DRAGON_FLIGHT_FILES, ...["slime", "demon"].flatMap((r) => ["basic", "fireball", "icelance", "lightning", "clones", "dash", "meteor", "blackhole", "awaken"].map((k) => "vfx-" + r + "-" + k + ".png")), ...COMPANION_ART_FILES, ...["slime", "demon"].flatMap((r) => ["hero-" + r + "-atlas.png", "hero-" + r + "-riding-atlas.png", "hero-" + r + "-form-atlas.png", "hero-" + r + "-portrait.png", "hero-" + r + "-awaken-icon.png"]), ...Array.from({ length: 12 }, (_, i) => "vex-" + String(i + 1).padStart(2, "0") + ".png"), ...Array.from({ length: 8 }, (_, i) => "super-vex-move-" + String(i + 1).padStart(2, "0") + ".png"), ...Array.from({ length: 4 }, (_, i) => "super-vex-attack-" + String(i + 1).padStart(2, "0") + ".png"), "equip-staff.png", "equip-robe.png", "equip-hat.png", "equip-ring.png", "farm-atlas.png", "npcs-atlas.png", "waterfall-atlas.png", "monsters-v29-atlas.png", "world-effects-atlas.png", "pets-atlas.png", "mount-flight-atlas.png", "recruit-boss-atlas.png", "hero-atlas.png", "run-atlas.png", "riding-atlas.png", "creatures-atlas.png", "portrait.png", "cat.png", "mount-su_tu.png", "mount-dai_bang.png", "mount-ca_map.png", "mount-ca_voi.png", "mount-rong_xanh.png", "lion-run-atlas.png", "dragon-atlas.png", "disciple-female-atlas.png", "disciple-rage-atlas.png", "cast-atlas.png", "zegion-atlas.png", "ifrit-dragon-atlas.png", "zegion-beetle-atlas.png", ...["gold", "diamond", "hp", "mp", "xp"].map((n) => "loot-" + n + ".png"), ...["basic", "fireball", "icelance", "lightning", "clones", "dash", "meteor", "blackhole", "awaken"].map((n) => "vfx-" + n + ".png")];
    const priority = (file) => ["hero-atlas.png", "riding-atlas.png", "portrait.png"].includes(file) ? 0 : ["run-atlas.png", "cast-atlas.png"].includes(file) || file.startsWith("hero-slime") || file.startsWith("hero-demon") ? 1 : file.startsWith("vfx-") || file.startsWith("dragon-flight/") || file.startsWith("flight71-") || file.startsWith("companion71-") || file.startsWith("companion72-") ? 2 : 4;
    files.sort((a, b) => priority(a) - priority(b));
    const report = () => {
      ready2 = !!assets["hero-atlas.png"] && !!assets["riding-atlas.png"];
      document.documentElement.dataset.paintedAssets = ready2 ? "ready" : "loading";
      document.documentElement.dataset.paintedMissing = files.filter((file) => !assets[file]).join(",");
    };
    pending3 = Promise.all(files.map((file) => loadPaintedImage(new URL(file + "?v=community-balance-55", root).href, (im) => {
      assets[file] = im;
      report();
      if (priority(file) < 2) window.dispatchEvent(new Event("painted-character-update95"));
    }, { priority: priority(file) < 2 ? "high" : "low" }))).then(async () => {
      report();
      if (!ready2) document.documentElement.dataset.paintedAssets = "fallback";
      await warmSprites();
      return ready2;
    });
    return pending3;
  }
  function drawPaintedPortrait(c, race = "dragon") {
    if (race !== "dragon" && assets["hero-" + race + "-portrait.png"]) {
      c.drawImage(assets["hero-" + race + "-portrait.png"], 0, 0, c.canvas.width, c.canvas.height);
      return true;
    }
    if (race !== "dragon") {
      c.clearRect(0, 0, c.canvas.width, c.canvas.height);
      return true;
    }
    if (!assets["portrait.png"]) return false;
    c.drawImage(assets["portrait.png"], 0, 0, c.canvas.width, c.canvas.height);
    return true;
  }
  function drawPaintedFighter(c, x, y, o = {}) {
    o = uprightCombatPose87(o);
    if (o.naturalColor) o = { ...o, hitFlash: 0, formFlash: 0 };
    if (o.skin && drawCompanionAction72(c, assets, x, y, o.skin, o)) return true;
    if (o.skin && drawCompanionAction71(c, assets, x, y, o.skin, o)) return true;
    if (o.disciple && drawChildCompanion(c, assets, x, y, o.skin || "disciple-female", o)) return true;
    if (drawDragonFlightFrame(c, assets, x, y, o) || drawRaceFlight69(c, assets, x, y, o)) return true;
    if (o.race && o.race !== "dragon" && !o.disciple) {
      if (drawRaceFighter(c, x, y, o)) return true;
      c.save();
      c.fillStyle = "#eadca7";
      c.font = "6px sans-serif";
      c.textAlign = "center";
      c.fillText("\u0110ang t\u1EA3i nh\xE2n v\u1EADt\u2026", x, y - 28);
      c.restore();
      return true;
    }
    if (o.skin && (drawCatalogSprite(c, x, y, o.skin, o) || drawTransformedSprite(c, x, y, o.skin, o))) return true;
    if (["dragon", "ifrit-dragon", "zegion-beetle"].includes(o.form) || o.disciple) {
      const key2 = ["dragon", "ifrit-dragon", "zegion-beetle"].includes(o.form) ? o.form : o.discipleForm === "rage" ? "disciple-rage" : "disciple-female";
      if (drawTransformedSprite(c, x, y, key2, o)) return true;
    }
    if (!assets["hero-atlas.png"]) return false;
    let frame = spriteFrame(o), cell = 480, columns = 6, pivot = [224, 392], sheet = assets["hero-atlas.png"], phase = null, worldScale = 4.5;
    if ((!o.animState || o.animState === "idle") && !o.mounted) frame = 0;
    if (o.animState === "walk" && !o.mounted && assets["run-atlas.png"]) {
      sheet = assets["run-atlas.png"];
      phase = locomotionPhase(o.actor, o.actor?.x ?? x, o.animTime || 0);
      frame = Math.floor(phase);
      pivot = run95_geometry_default.frames[frame].pivot;
      worldScale = run95_geometry_default.frames[frame].scale;
    }
    if (o.animState === "cast" && !o.mounted && ["fireball", "icelance", "lightning"].includes(o.skillId) && assets["cast-atlas.png"]) {
      sheet = assets["cast-atlas.png"];
      frame = ["fireball", "icelance", "lightning"].indexOf(o.skillId) * 6 + paintedCastFrame(o);
    }
    if (o.mounted) {
      sheet = assets["riding-atlas.png"];
      cell = 512;
      columns = 4;
      pivot = [256, 440];
      frame = o.animState === "cast" ? 6 + paintedCastFrame(o) : o.animState === "attack" ? 6 + Math.max(0, frame - 24) : frame % 6;
    }
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    if (o.disciple) c.scale(0.82, 0.82);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    if (o.hitFlash > 0) c.filter = `brightness(${1 + Math.min(0.12, o.hitFlash * 0.6)})`;
    drawOpaqueHeroFrame(c, sheet, frame, columns, cell, pivot, worldScale);
    c.restore();
    return true;
  }
  function drawPaintedCreature(c, x, y, type, t, o = {}) {
    if (!(type === "cat" ? assets["cat.png"] : assets["creatures-atlas.png"]) || !["wolf", "hound", "frog", "cat"].includes(type)) return false;
    const frog = type === "frog", frame = frog ? 4 + Math.floor((t + (o.seed || 0) * 0.1) * 5) % 4 : [0, 1, 2, 1][Math.floor(t * 7) % 4], scale = o.scale ?? (o.isBoss ? 1.45 : { wolf: 0.8, hound: 0.8, frog: 0.4, cat: 0.45 }[type] || 0.7), cell = 384;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -scale : scale, scale);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    if (o.hitFlash > 0) c.filter = "brightness(1.5)";
    if (type === "cat") c.drawImage(assets["cat.png"], -192 / 4.5, -360 / 4.5, cell / 4.5, cell / 4.5);
    else c.drawImage(assets["creatures-atlas.png"], frame % 4 * cell, Math.floor(frame / 4) * cell, cell, cell, -192 / 4.5, -360 / 4.5, cell / 4.5, cell / 4.5);
    c.restore();
    return true;
  }
  function raceActionPhase95(o) {
    const t = Math.max(0, o.actionTime || 0) * 0.32 / Math.max(1e-3, o.actionDuration || 0.32);
    return o.animState === "attack" ? t < 0.07 ? 0 : t < 0.14 ? 1 : t < 0.25 ? 2 : 3 : [0, 0, 1, 2, 2, 3][paintedCastFrame(o)];
  }
  function paintedSkillOrigin(player2, rig) {
    player2 = uprightCombatPose87(player2);
    if (!rig.mounted && (player2.race || "dragon") === "dragon" && (!player2.raceForm || player2.raceForm === "human") && dragonFlightActive(player2) && player2.animState !== "attack") return dragonFlightOrigin(player2);
    if (!rig.mounted && ["slime", "demon"].includes(player2.race) && (!player2.raceForm || player2.raceForm === "human") && dragonFlightActive(player2) && player2.animState !== "attack") return raceFlightOrigin69(player2);
    if (hero_races_geometry_default[player2.race]) {
      const kind = player2.raceForm && player2.raceForm !== "human" ? "form" : rig.mounted ? "riding" : "human", g = hero_races_geometry_default[player2.race][kind], hand = g.releaseHand || [g.pivot[0] + 55, g.pivot[1] - 85], stable = kind === "human" && ["attack", "cast"].includes(player2.animState) ? run95_geometry_default.actions[player2.race]?.[(player2.animState === "attack" ? 12 : 16) + raceActionPhase95(player2)] : null, pivot = stable?.pivot || g.pivot, scale = stable?.scale || g.worldScale, dir2 = player2.flip ? -1 : 1;
      return { x: player2.x + rig.rider.x + dir2 * (hand[0] - pivot[0]) / scale, y: player2.y + rig.rider.y + (hand[1] - pivot[1]) / scale };
    }
    const specific = !rig.mounted && geometry_default.cast?.releaseHands[player2.skillId];
    const frame = rig.mounted ? geometry_default.riding : specific ? { pivot: geometry_default.cast.pivot, releaseHand: specific } : geometry_default.hero, dir = player2.flip ? -1 : 1;
    return { x: player2.x + rig.rider.x + dir * (frame.releaseHand[0] - frame.pivot[0]) / geometry_default.worldScale, y: player2.y + rig.rider.y + (frame.releaseHand[1] - frame.pivot[1]) / geometry_default.worldScale };
  }
  function drawPaintedMount(c, x, y, flip, id, time, o = {}) {
    if (!assets["mount-" + id + ".png"] || !mount_geometry_default[id]) return false;
    let marker = mount_geometry_default[id];
    const rig = getMountRig(id, time, flip, o.animState);
    let im = assets["mount-" + id + ".png"], sx = 0, sy = 0, sw = im.width, sh = im.height;
    if (o.flying && assets["mount-flight-atlas.png"]) {
      const row = ["su_tu", "dai_bang", "ca_map", "ca_voi", "rong_xanh"].indexOf(id), frame = Math.floor(time * 6) % 4;
      im = assets["mount-flight-atlas.png"];
      sx = frame * 640;
      sy = row * 640;
      sw = sh = 640;
      marker = { seat: [320, 250], floor: 440 };
    } else if (id === "su_tu" && o.animState === "walk" && assets["lion-run-atlas.png"]) {
      const frame = Math.floor(locomotionFrame(o.actor, o.actor?.x ?? x, time) / 3) % 8;
      im = assets["lion-run-atlas.png"];
      sx = frame % 4 * 640;
      sy = Math.floor(frame / 4) * 640;
      sw = sh = 640;
      marker = { seat: [289, 245], floor: marker.floor + 64 };
    }
    const scale = -(rig.saddle.y - rig.bob) / (marker.floor - marker.seat[1]);
    c.save();
    c.translate(x, y + rig.bob);
    c.scale(flip ? -1 : 1, 1);
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    const seatX = flip ? -rig.saddle.x : rig.saddle.x;
    c.drawImage(im, sx, sy, sw, sh, seatX - marker.seat[0] * scale, rig.saddle.y - rig.bob - marker.seat[1] * scale, sw * scale, sh * scale);
    c.restore();
    return true;
  }
  function drawTransformedSprite(c, x, y, key2, o = {}) {
    const g = transform_geometry_default[key2], sheet = assets[key2 + "-atlas.png"];
    if (!g || !sheet) return false;
    const action = ["attack", "cast"].includes(o.animState), walking = ["walk", "fly", "jump", "dash"].includes(o.animState);
    let frame;
    if (action && key2 === "zegion") {
      const t = o.actionTime || 0;
      frame = o.animState === "cast" ? 12 + Math.min(3, Math.floor(t / 0.45 * 4)) : 8 + (t < 0.07 ? 0 : t < 0.14 ? 1 : t < 0.25 ? 2 : 3);
    } else if (action) {
      const keyFrame = spriteFrame(o) - (o.animState === "cast" ? 30 : 24);
      frame = 8 + [0, 1, 2, 2, 3, 3][Math.max(0, Math.min(5, keyFrame))];
    } else if (walking) frame = 4 + Math.floor(locomotionPhase(o.actor, o.actor?.x ?? x, o.animTime || 0) / 6) % 4;
    else frame = Math.floor((o.animTime || 0) * 5) % 4;
    const scale = key2 === "dragon" ? 1 : ["disciple-female", "disciple-rage", "zegion"].includes(key2) ? adultCompanionScale70(key2) : 0.82, cell = g.cell;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -scale : scale, scale);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    c.imageSmoothingQuality = "high";
    if (o.formFlash > 0) {
      c.save();
      c.globalAlpha *= Math.min(1, o.formFlash * 1.4);
      c.strokeStyle = key2 === "dragon" ? "#a3dcff" : "#ffb75e";
      c.lineWidth = 1.4;
      c.beginPath();
      c.ellipse(0, -30, 28 + o.formFlash * 15, 39 + o.formFlash * 8, 0, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 + (o.animTime || 0) * 2;
        c.fillStyle = c.strokeStyle;
        c.fillRect(Math.cos(a) * 26, -30 + Math.sin(a) * 38, 1.8, 1.8);
      }
      c.restore();
    }
    if (o.hitFlash > 0) c.filter = `brightness(${1 + Math.min(0.12, o.hitFlash * 0.6)})`;
    c.drawImage(sheet, frame % 4 * cell, Math.floor(frame / 4) * cell, cell, cell, -g.pivot[0] / g.worldScale, -g.pivot[1] / g.worldScale, cell / g.worldScale, cell / g.worldScale);
    c.restore();
    return true;
  }
  function drawPaintedSkillVFX(c, key2, x, y, o = {}) {
    const im = assets["vfx-" + key2 + ".png"];
    if (!im) return false;
    const w = o.w || 48, h = o.h || w;
    c.save();
    c.translate(x, y);
    c.rotate(o.rotation || 0);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    if (key2 === "blackhole") c.globalCompositeOperation = "source-over";
    const bounds = racial_skill_art_geometry_default[key2] || vfx_geometry_default[key2] || [0, 0, im.width, im.height], sx = w / (bounds[2] - bounds[0]), sy = h / (bounds[3] - bounds[1]);
    c.drawImage(im, -w * (o.anchorX ?? 0.5) - bounds[0] * sx, -h / 2 - bounds[1] * sy, im.width * sx, im.height * sy);
    c.restore();
    return true;
  }
  function drawPaintedLoot(c, type, x, y, data) {
    if (type === "gear") {
      const im2 = assets["equip-" + data?.slot + ".png"];
      if (!im2) return false;
      c.drawImage(im2, x - 8, y - 8, 16, 16);
      return true;
    }
    const key2 = type === "gold" ? "gold" : type === "diamond" ? "diamond" : ["jewel", "stone", "xpScroll"].includes(type) ? "xp" : null, im = assets["loot-" + key2 + ".png"];
    if (!im) return false;
    const size = type === "gold" ? 13 : 12;
    c.drawImage(im, x - size / 2, y - size / 2, size, size);
    return true;
  }
  function drawPaintedPet(c, x, y, pet, time, flip) {
    const im = assets["pets-atlas.png"];
    if (!im) return false;
    const ids = ["meo_den", "coc_vang", "doi_tinh", "linh_cau", "tieu_long", "ho_ly_tinh", "phuong_hoang", "co_long"];
    const index = Math.max(0, ids.indexOf(pet.id)), frame = index * 2 + Math.floor(time * 3) % 2;
    c.save();
    c.translate(x, y);
    c.scale(flip ? -1 : 1, 1);
    c.drawImage(im, frame % 4 * 256, Math.floor(frame / 4) * 256, 256, 256, -16, -26, 32, 32);
    c.restore();
    return true;
  }
  function drawWorldEffect(c, key2, x, y, time, status = "green") {
    const im = assets["world-effects-atlas.png"];
    if (!im) return false;
    const stone = key2 === "stone", phase = time * 6, frame = 12 + Math.floor(phase) % 4, mix = phase - Math.floor(phase), w = stone ? 42 : 40, h = stone ? 52 : 58;
    c.save();
    if (status === "gray") c.filter = "grayscale(1) brightness(.65)";
    else if (status === "yellow") c.filter = "hue-rotate(150deg)";
    if (stone) {
      c.globalAlpha *= 0.94 + 0.06 * Math.sin(time * 3);
      c.drawImage(im, 0, 768, 384, 384, x - w / 2, y - h * 372 / 384, w, h);
    } else {
      const alpha = c.globalAlpha;
      for (const [f, weight] of [[frame, 1 - mix], [12 + (frame - 12 + 1) % 4, mix]]) {
        c.globalAlpha = alpha * weight;
        c.drawImage(im, f % 4 * 384, Math.floor(f / 4) * 384, 384, 384, x - w / 2, y - h * 372 / 384, w, h);
      }
    }
    c.restore();
    return true;
  }
  function drawCatalogSprite(c, x, y, key2, o = {}) {
    o = uprightCombatPose87(o);
    if (drawCompanionAction72(c, assets, x, y, key2, o) || drawCompanionAction71(c, assets, x, y, key2, o)) return true;
    if (drawChildCompanion(c, assets, x, y, key2, o)) return true;
    if (drawCompanionFrame(c, assets, x, y, key2, o)) return true;
    if (transform_geometry_default[key2]) return drawTransformedSprite(c, x, y, key2, o);
    const im = assets[key2 + "-atlas.png"];
    if (!im) return false;
    const row = o.animState === "walk" ? 1 : o.animState === "attack" ? 2 : o.animState === "cast" ? 3 : 0, frame = row * 4 + Math.floor((o.animTime || 0) * 7) % 4;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.drawImage(im, frame % 4 * 480, Math.floor(frame / 4) * 480, 480, 480, -40, -73.33, 80, 80);
    c.restore();
    return true;
  }
  function drawPaintedMonster(c, x, y, type, time, o = {}) {
    const types = ["slime", "flying-skull", "ghost", "wisp", "bat", "eyeball", "jellyfish", "snake", "butterfly", "spirit-flame", "arcane-orb", "iron-buffalo"], index = types.indexOf(type), im = assets["monsters-v29-atlas.png"];
    if (index < 0 || !im) return false;
    const frame = index * 2 + Math.floor(time * 5) % 2, size = o.isBoss ? 85 : { "slime": 30, "bat": 24, "butterfly": 18, "wisp": 22, "eyeball": 26, "snake": 32, "iron-buffalo": 70, "spirit-flame": 26 }[type] || 40;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    if (o.hitFlash > 0) c.filter = "brightness(1.5)";
    c.drawImage(im, frame % 4 * 384, Math.floor(frame / 4) * 384, 384, 384, -size / 2, -size * 0.9375, size, size);
    c.restore();
    return true;
  }
  var villagerTiles = /* @__PURE__ */ new Map();
  function drawVillager(c, npc, time) {
    const im = assets["npcs-atlas.png"];
    if (!im) return;
    const f = npc.index * 2 + Math.floor(time * 1.5) % 2;
    const cacheKey = f + ":" + npc.name + ":" + npc.role;
    let tile = villagerTiles.get(cacheKey);
    if (!tile) {
      tile = document.createElement("canvas");
      tile.width = 320;
      tile.height = 288;
      const b = tile.getContext("2d");
      b.imageSmoothingQuality = "high";
      b.drawImage(im, f % 4 * 384, Math.floor(f / 4) * 384, 384, 384, 64, 64, 192, 192);
      b.font = "bold 16px sans-serif";
      b.textAlign = "center";
      b.strokeStyle = "#10232a";
      b.lineWidth = 5;
      b.strokeText(npc.name + " \xB7 " + npc.role + " [E]", 160, 50);
      b.fillStyle = "#f6df9a";
      b.fillText(npc.name + " \xB7 " + npc.role + " [E]", 160, 50);
      villagerTiles.set(cacheKey, tile);
    }
    c.drawImage(tile, npc.x - 50, npc.y - 76.25, 100, 90);
  }
  function drawWaterfallAsset(c, x, y, h, time) {
    const im = assets["waterfall-atlas.png"];
    if (!im) return false;
    const f = Math.floor(time * 9) % 8;
    c.save();
    c.globalAlpha = 0.85;
    c.drawImage(im, f % 4 * 256, Math.floor(f / 4) * 256, 256, 256, x - 9, y, 18, h);
    c.restore();
    return true;
  }
  function drawFarmAsset(c, x, y, plot, time) {
    const im = assets["farm-atlas.png"];
    if (!im) return false;
    const f = Math.max(0, Math.min(7, plot.step || 0));
    c.save();
    if (plot.herbId === "huyet_nguyet") c.filter = "hue-rotate(125deg)";
    else if (plot.herbId === "nam_tim") c.filter = "hue-rotate(60deg)";
    const box = farmDrawBox103(x, y);
    c.drawImage(im, f % 4 * 384, Math.floor(f / 4) * 384, 384, 384, box.x, box.y, box.w, box.h);
    c.restore();
    if (plot.trapType) drawPaintedSkillVFX(c, "basic", x + 9, y - 5, { w: 6, h: 6, alpha: 0.65 });
    return true;
  }
  function drawVexBoss(c, e, time) {
    const action = ["cast", "attack"].includes(e.animState), superForm = e.vexStage === "super", key2 = superForm ? action ? "super-vex-attack" : "super-vex-move" : "vex", g = vex_geometry_default[key2], phase = action ? Math.min(3, Math.floor((e.actionTime || 0) * (e.animState === "cast" ? 4 : 11))) : Math.floor(e.animTime * 7) % 4, frame = superForm ? action ? phase : (e.animState === "walk" ? 4 : 0) + phase : (action ? 8 : e.animState === "walk" ? 4 : 0) + phase, im = assets[key2 + "-" + String(frame + 1).padStart(2, "0") + ".png"] || assets[key2 + "-01.png"];
    if (!im) return false;
    c.save();
    c.translate(e.x, e.y);
    c.scale(e.flip ? -1 : 1, 1);
    if (e.hitFlash > 0) c.filter = "brightness(1.6)";
    const registered = vex_frame_geometry_default[key2 + "-" + String(frame + 1).padStart(2, "0")] || g;
    c.drawImage(im, -registered.pivot[0] / registered.worldScale, -registered.pivot[1] / registered.worldScale, im.width / registered.worldScale, im.height / registered.worldScale);
    c.restore();
    return true;
  }
  function drawRaceFighter(c, x, y, o) {
    const rg = hero_races_geometry_default[o.race];
    if (!rg) return false;
    const transformed = o.form && o.form !== "human", kind = transformed ? "form" : o.mounted ? "riding" : "human", g = rg[kind], im = assets["hero-" + o.race + (kind === "human" ? "" : kind === "form" ? "-form" : "-riding") + "-atlas.png"];
    if (!im) return false;
    const action = ["cast", "attack"].includes(o.animState), phase = raceActionPhase95(o), walking = o.animState === "walk";
    let frame, mix = null;
    if (kind === "riding") frame = action ? 4 + phase : Math.floor((o.animTime || 0) * 5) % 4;
    else if (kind === "form") frame = action ? 4 + phase : walking ? 4 + Math.floor((o.animTime || 0) * 8) % 4 : Math.floor((o.animTime || 0) * 5) % 4;
    else if (action) frame = (o.animState === "cast" ? 16 : 12) + phase;
    else if (walking) {
      const p = locomotionPhase(o.actor, o.actor?.x ?? x, o.animTime || 0) / 3;
      frame = 4 + Math.floor(p);
      mix = Math.floor(p % 1 * 4);
    } else if (["jump", "fly", "dash"].includes(o.animState)) frame = 20 + (o.vy < -30 ? 1 : o.vy > 30 ? 2 : 3);
    else frame = 0;
    const stable95 = kind === "human" ? walking ? run95_geometry_default.races[o.race]?.[frame - 4] : action ? run95_geometry_default.actions[o.race]?.[frame] : null : null, pivot95 = stable95?.pivot || g.pivot, scale95 = stable95?.scale || g.worldScale;
    c.save();
    c.translate(x, y);
    c.scale(o.flip ? -1 : 1, 1);
    c.globalAlpha *= o.alpha ?? 1;
    c.imageSmoothingEnabled = true;
    if (o.formFlash > 0) c.filter = "brightness(1.15)";
    if (o.hitFlash > 0) c.filter = `brightness(${1 + Math.min(0.12, o.hitFlash * 0.6)})`;
    c.drawImage(im, frame % 4 * g.cell, Math.floor(frame / 4) * g.cell, g.cell, g.cell, -pivot95[0] / scale95, -pivot95[1] / scale95, g.cell / scale95, g.cell / scale95);
    c.restore();
    return true;
  }
  function drawTitleBadge(c, x, y, title) {
    const badge = title?.aura ? rankIdentity(title).image : "attendance-gold.png", im = assets[badge] || assets["rank-gold.png"];
    if (!im) return false;
    const size = title?.aura ? 22 : 16;
    c.drawImage(im, x - size / 2, y - size / 2, size, size);
    return true;
  }

  // js/featureArtwork92.js
  var FEATURE_KEYS92 = Object.freeze(["inventory", "character", "disciple", "skills", "map", "quest", "forge", "fusion", "chest", "market", "shop", "pets", "mail", "rank", "settings", "farm", "attendance", "jewels", "boss", "recruit", "titles", "reset", "jump", "potion", "interact", "mount", "gold", "diamond"]);
  var known = new Set(FEATURE_KEYS92);
  var aliases = { quests: "quest", stats: "character", equipment: "inventory", residence: "quest", discipleShop: "recruit", vexWorld: "boss", return: "reset" };
  function featureArtwork92(key2) {
    const id = aliases[key2] || key2;
    return known.has(id) ? "feature93-" + id + ".png" : null;
  }
  function decorateFeaturePanel92(title, body, ui2) {
    const file = featureArtwork92(ui2.activeModal === "farm" && ui2.farmTab === "chest" ? "chest" : ui2.activeModal);
    if (file) {
      const name = document.createElement("span");
      name.textContent = title.textContent;
      const image = document.createElement("img");
      image.className = "feature-title-icon";
      image.src = "assets/painted/" + file;
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      title.replaceChildren(image, name);
    }
    for (const heading of body.querySelectorAll("h3,h4")) {
      const text = heading.textContent.toLocaleLowerCase("vi"), key2 = text.includes("dung h\u1EE3p") ? "fusion" : text.includes("c\u01B0\u1EDDng h\xF3a") ? "forge" : text.includes("h\xE0nh trang") ? "inventory" : null;
      if (!key2) continue;
      const image = document.createElement("img");
      image.src = "assets/painted/" + featureArtwork92(key2);
      image.className = "feature-section-icon";
      image.alt = "";
      image.setAttribute("aria-hidden", "true");
      heading.prepend(image);
    }
  }

  // js/icons.js
  var artwork = { boss: "ui87-boss.png", recruit: "ticket87-recruit.png", inventory: "ui86-inventory.png", chest: "ui86-chest.png", jump: "ui68-icon-jump.png", potion: "ui68-icon-potion.png", interact: "ui68-icon-interact.png", mount: "ui68-icon-mount.png", stats: "ui68-icon-stats.png", farm: "ui68-icon-farm.png", map: "ui68-icon-map.png", pets: "ui68-icon-pets.png", market: "ui68-icon-market.png", forge: "ui68-icon-forge.png", jewels: "ui68-icon-jewels.png", disciple: "ui68-icon-disciple.png", mail: "ui83-mail.png", rank: "ui83-rank.png", attendance: "ui83-attendance.png", skills: "ui83-skills.png", titles: "ui68-icon-titles.png", shop: "ui68-icon-shop.png", reset: "ui68-icon-reset.png", gold: "ui83-gold.png", diamond: "ui83-diamond.png", lotus: "ui-lotus.png", fusion: "ui-fusion.png", none: "ui-none.png", hat: "equip-hat.png", auto: "auto-off.png", quest: "ui68-icon-stats.png", settings: "ui83-settings.png", sound: "ui83-sound.png", return: "ui68-icon-reset.png" };
  function icon(name, cls = "ui-icon") {
    const skill = SKILL_ART_KEYS.includes(name), file = skill ? "skill-" + name + ".png" : featureArtwork92(name) || artwork[name] || "ui-none.png";
    return `<img class="${cls} ${skill ? "skill-art" : "painted-ui-icon"}" src="assets/painted/${file}" alt="" aria-hidden="true">`;
  }
  function installIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      if (el.dataset.iconInstalled92) return;
      const label = document.createElement("span");
      while (el.firstChild) label.append(el.firstChild);
      el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon));
      el.append(label);
      el.dataset.iconInstalled92 = "true";
    });
    for (const key2 of ["basic", "fireball", "icelance", "lightning", "clones", "dash", "meteor", "blackhole", "awaken"]) {
      const b = document.getElementById("skill-btn-" + key2);
      if (b) {
        const old = b.querySelector(".sk-ico");
        if (old) old.outerHTML = icon(key2, "sk-ico");
      }
    }
    installSkillArtwork();
  }

  // js/mapProgression.js
  function recordMapBossVictory(s, provinceId, enemy) {
    if (!enemy.isBoss || (enemy.vexStage || enemy.isRecruitBoss)) return false;
    s.clearedBossMaps ??= [];
    if (!s.clearedBossMaps.includes(provinceId)) s.clearedBossMaps.push(provinceId);
    return true;
  }

  // js/racialAura.js
  var AURA_RULES = { dragon: { name: "Long Uy", radius: 130, mp: 5, tick: 0.75 }, demon: { name: "Huy\u1EBFt V\u1EF1c", radius: 125, mp: 7, tick: 0.75 }, slime: { name: "D\u1ECBch \u0102n M\xF2n", radius: 135, mp: 6, tick: 0.75 } };
  function stopRacialAura(combat2, actor) {
    const before = (combat2.raceAuras || []).length;
    combat2.raceAuras = (combat2.raceAuras || []).filter((a) => a.actor !== actor);
    return before !== combat2.raceAuras.length;
  }
  function startRacialAura(combat2, actor, state2, world2, power, echo = false) {
    combat2.raceAuras ??= [];
    if (combat2.raceAuras.some((a) => a.actor === actor)) return false;
    combat2.raceAuras.push({ actor, race: state2.heroRace || "dragon", provinceId: world2.province.id, power, echo, timer: 0 });
    return true;
  }
  function updateRacialAuras(combat2, dt, player2, state2, world2) {
    for (const e of world2.enemies) {
      e.fearCooldown = Math.max(0, (e.fearCooldown || 0) - dt);
      if (e.corrosionTime > 0) {
        const elapsed = Math.min(dt, e.corrosionTime);
        e.corrosionTime = Math.max(0, e.corrosionTime - dt);
        e.corrosionAccumulator = (e.corrosionAccumulator || 0) + elapsed;
        while (e.corrosionAccumulator >= 0.75 - 1e-8 && e.hp > 0) {
          e.corrosionAccumulator -= 0.75;
          combat2.damageEnemy(e, e.corrosionPower * 0.75, state2, world2, player2, "hero");
        }
      }
    }
    combat2.raceAuras = (combat2.raceAuras || []).filter((a) => {
      const r = AURA_RULES[a.race], actor = a.actor;
      if (!r || state2.hp <= 0 || a.provinceId !== world2.province.id || !heroSkillUnlocked(state2, "lightning") || a.echo && !(actor.life > 0)) return false;
      if (!a.echo) {
        const cost = r.mp * dt;
        if (state2.mp < cost) {
          state2.mp = 0;
          return false;
        }
        state2.mp -= cost;
      }
      a.timer -= dt;
      while (a.timer <= 0) {
        a.timer += r.tick;
        for (const e of [...world2.enemies]) {
          if (e.hp <= 0 || Math.hypot(e.x - actor.x, e.y - actor.y) > r.radius) continue;
          if (a.race === "dragon") {
            if (!e.fearCooldown) {
              e.fearTimer = e.isBoss ? 0.18 : 0.65;
              e.fearCooldown = e.isBoss ? 3 : 1.5;
            }
          } else if (a.race === "slime") {
            e.corrosionPower = e.corrosionTime > 0 ? Math.max(e.corrosionPower || 0, a.power * 0.28) : a.power * 0.28;
            e.corrosionTime = 3;
          } else {
            const before = e.hp;
            combat2.damageEnemy(e, a.power * 0.35, state2, world2, actor, "hero");
            const actual = Math.max(0, before - Math.max(0, e.hp));
            if (actual > 0 && state2.hp > 0) state2.hp = Math.min(state2.derived.maxHp, state2.hp + Math.floor(actual * 0.25));
          }
        }
      }
      return true;
    });
  }

  // js/petDrops.js
  var PET_TIERS = ["F", "E", "D", "C", "B", "A", "S", "SS", "SSR"];
  var PET_BASE_RATES = Object.freeze({ F: 5e-3, E: 2e-3, D: 1e-3, C: 5e-4, B: 25e-5, A: 1e-4, S: 2e-5, SS: 5e-6, SSR: 1e-6 });
  var PET_ELEMENTS = { meo_den: "hoa", coc_vang: "tho", doi_tinh: "loi", linh_cau: "tho", tieu_long: "thuy", ho_ly_tinh: "am", phuong_hoang: "hoa", co_long: "quang" };
  var ELEMENT_NAMES = { hoa: "H\u1ECFa", tho: "Th\u1ED5", loi: "L\xF4i", thuy: "Th\u1EE7y", am: "\xC1m", quang: "Quang" };
  function petElement(p) {
    return p.element || PET_ELEMENTS[p.id] || "quang";
  }
  var SCALE = { F: 0.2, E: 0.3, D: 0.45, C: 0.6, B: 0.8, A: 1, S: 1, SS: 1.3, SSR: 1 };
  function petDropRates(state2) {
    const luck = Math.max(0, Math.min(300, Number(state2.luck) || 0)), factor = 1 + luck / 100;
    return Object.fromEntries(PET_TIERS.map((t) => [t, PET_BASE_RATES[t] * factor]));
  }
  function rollPetDrop(state2, rng = Math.random) {
    const rates = petDropRates(state2);
    let roll = rng(), tier = null;
    for (const t of [...PET_TIERS].reverse()) {
      if (roll < rates[t]) {
        tier = t;
        break;
      }
      roll -= rates[t];
    }
    if (!tier) return null;
    return makePetSpec(tier, rng);
  }
  function makePetSpec(tier, rng = Math.random) {
    const sourceTier = ["S", "SS"].includes(tier) ? "S" : tier === "SSR" ? "SSR" : "A", pool = PETS_CATALOG.filter((p) => p.tier === sourceTier), spec = { ...pool[Math.min(pool.length - 1, Math.floor(rng() * pool.length))], tier };
    for (const key2 of ["goldBonus", "defBonus", "critBonus", "atkBonus", "spellBonus", "allStatsPct", "atkPct", "mpRegen"]) if (typeof spec[key2] === "number") spec[key2] *= SCALE[tier];
    spec.element = petElement(spec);
    return spec;
  }
  function receivePetDrop(state2, spec) {
    if (!spec || !PET_TIERS.includes(spec.tier) || !PETS_CATALOG.some((p) => p.id === spec.id)) return null;
    state2.petDropSerial = (state2.petDropSerial || 0) + 1;
    const pet = { ...spec, uid: "pet_drop_" + Date.now() + "_" + state2.petDropSerial, level: 1, exp: 0, bonusRolls: [], source: "monster" };
    state2.pets.push(pet);
    if (!state2.activePetUid) state2.activePetUid = pet.uid;
    return pet;
  }

  // js/projectileAim.js
  function projectileAim(origin, dir, enemies, speed) {
    let target = null, best = 360;
    for (const e of enemies) {
      if (e.hp <= 0) continue;
      const dx2 = e.x - origin.x, dy2 = e.y - 16 - origin.y;
      if (dx2 * dir < 8 || Math.abs(dy2) > 180) continue;
      const distance = Math.hypot(dx2, dy2);
      if (distance < best) {
        best = distance;
        target = e;
      }
    }
    if (!target) return { vx: dir * speed, vy: 0 };
    const dx = target.x - origin.x, dy = target.y - 16 - origin.y, length = Math.hypot(dx, dy) || 1;
    return { vx: dx / length * speed, vy: dy / length * speed };
  }

  // js/combat.js
  function createFx(mod, options2) {
    let age = 0;
    const duration = mod.meta?.duration || 1;
    return { options: options2, update(dt) {
      age += dt;
    }, done() {
      return age >= duration;
    } };
  }
  var SKILLS = [
    { id: "basic", key: "J", alt: "Space", name: "Li\xEAn Ho\xE0n Quy\u1EC1n", mp: 0, cd: 0.32, desc: "3 nh\u1ECBp \u0111\xE1nh \xE1p s\xE1t, h\u1ED3i +5 MP \u0111\xF2n th\u1EE9 3." },
    { id: "fireball", key: "Z", alt: "1", name: "Ch\u01B0\u1EDFng Long Vi\xEAm", mp: 14, cd: 1.3, desc: "Ph\xF3ng c\u1EA7u l\u1EEDa n\u1ED5 lan khi ch\u1EA1m m\u1EE5c ti\xEAu." },
    { id: "icelance", key: "X", alt: "2", name: "B\u0103ng Ti\u1EC5n H\xE0n B\u0103ng", mp: 18, cd: 2, desc: "B\u1EAFn 3 m\u0169i b\u0103ng xuy\xEAn m\u1EE5c ti\xEAu & l\xE0m ch\u1EADm 40% trong 3s." },
    { id: "lightning", key: "K", alt: "3", name: "Long Uy", mp: 28, cd: 3.5, desc: "B\u1EADt/t\u1EAFt v\xF9ng uy \xE1p quanh ng\u01B0\u1EDDi, g\xE2y khi\u1EBFp s\u1EE3 v\xE0 cho\xE1ng ng\u1EAFn. Duy tr\xEC 5 MP/s." },
    { id: "clones", key: "V", name: "Ph\xE2n Th\xE2n B\xF9a Gi\u1EA5y", mp: 40, cd: 12, desc: "Tri\u1EC7u h\u1ED3i 2 Ph\xE2n Th\xE2n bay \u0111\xE1nh qu\xE1i trong 5,5s, d\xF9ng b\u1ED9 k\u1EF9 n\u0103ng s\u01B0 ph\u1EE5." },
    { id: "dash", key: "F", name: "L\u01B0\u1EDBt \u1EA2nh \u0110\u1ED9n Th\u1ED5", mp: 10, cd: 1.8, desc: "L\u01B0\u1EDBt t\u1EE9c th\u1EDDi tr\xEAn kh\xF4ng/m\u1EB7t \u0111\u1EA5t & mi\u1EC5n nhi\u1EC5m 0.5s." },
    { id: "meteor", key: "B", name: "M\u01B0a Thi\xEAn Th\u1EA1ch Ng\u0169 H\xE0nh", mp: 55, cd: 9, desc: "G\u1ECDi 6 thi\xEAn th\u1EA1ch r\u01A1i c\xE0n qu\xE9t to\xE0n m\xE0n h\xECnh." },
    { id: "blackhole", key: "N", name: "H\u1ED1 \u0110en H\u01B0 Kh\xF4ng", mp: 60, cd: 11, desc: "H\xFAt to\xE0n b\u1ED9 qu\xE1i (c\u1EA3 qu\xE1i bay) v\u1EC1 t\xE2m trong 4s r\u1ED3i ph\xE1t n\u1ED5!" },
    { id: "awaken", key: "C", name: "H\xF3a R\u1ED3ng", mp: 0, cd: 28, desc: "H\xF3a R\u1ED3ng 20s: \xD72 s\xE1t th\u01B0\u01A1ng \u0111\u1EA5m, k\u1EF9 n\u0103ng v\xE0 ph\xF2ng th\u1EE7; h\u1ED3i MP. Kh\xF4ng t\u0103ng m\xE1u t\u1ED1i \u0111a." }
  ];
  var CombatManager = class {
    constructor() {
      this.fxList = [];
      this.projectiles = [];
      this.blackHoles = [];
      this.meteorStrikes = [];
      this.clones = [];
      this.cooldowns = {};
      this.combo = 0;
      this.pendingMelee = [];
      this.pendingCasts = [];
      this.castBeams = [];
      this.queuedSkill = null;
      this.seedCounter = 1;
    }
    nextSeed() {
      this.seedCounter = this.seedCounter % 997 + 1;
      return this.seedCounter;
    }
    spawnFx(mod, x, y, opts = {}) {
      if (opts.text && opts.targetId && opts.merge !== false) {
        const value = Number(String(opts.text).replace(/[^0-9.]/g, "")), prior = this.fxList.findLast((f) => f.targetId === opts.targetId && f.text && f.age < 0.12);
        if (prior && Number.isFinite(value)) {
          prior.amount = (prior.amount || Number(prior.text.replace(/[^0-9.]/g, "")) || 0) + value;
          prior.crit = prior.crit || mod === critNumFx;
          prior.text = prior.crit ? prior.amount + "!" : "-" + prior.amount;
          return prior.inst;
        }
      }
      const inst = createFx({ meta: { duration: opts.text ? 1.2 : 0.45 } }, { x, y, seed: this.nextSeed(), ...opts });
      this.fxList.push({ inst, x, y, age: 0, size: opts.size || null, text: opts.text || null, crit: mod === critNumFx, targetId: opts.targetId, art: opts.art || (mod === hitSparkFx ? "impact" : mod === chainLightFx ? "lightning" : mod === healAoeFx || mod === blessingFx ? "awaken" : mod === blinkInFx || mod === blinkOutFx ? "dash" : mod === meteorFx ? "meteor" : mod === magicCircleFx ? "blackhole" : "basic"), firstStep: this.releaseAge });
      if (this.fxList.length > 96) this.fxList.splice(0, this.fxList.length - 96);
      return inst;
    }
    triggerLevelUp(x, y) {
      this.spawnFx(levelUpFx, x, y, { text: "LEVEL UP!" });
    }
    triggerHealFx(x, y) {
      this.spawnFx(healAoeFx, x, y, {});
    }
    useHerbPotion(player2, state2) {
      if (state2.hp <= 0) return false;
      const hp = useRecoveryItem(state2, "potionsHp"), mp = useRecoveryItem(state2, "potionsMp");
      if (!hp && !mp) {
        addLog(state2, "Kh\xF4ng c\u1EA7n h\u1ED3i ph\u1EE5c ho\u1EB7c \u0111\xE3 h\u1EBFt b\xECnh HP/MP.");
        return false;
      }
      this.triggerHealFx(player2.x, player2.y);
      addLog(state2, "\u0110\xE3 d\xF9ng b\xECnh hi\u1EC7n c\xF3: m\u1ED7i b\xECnh h\u1ED3i 50% ch\u1EC9 s\u1ED1 t\u01B0\u01A1ng \u1EE9ng.");
      return true;
    }
    castSkill(skillId, player2, state2, world2) {
      const sk = heroSkill(SKILLS.find((s) => s.id === skillId), state2.heroRace);
      if (!sk || state2.hp <= 0 || !heroSkillUnlocked(state2, skillId)) return false;
      if (skillId === "lightning" && stopRacialAura(this, player2)) return true;
      if ((this.cooldowns[skillId] || 0) > 0) return false;
      if (state2.mp < sk.mp) return false;
      if (player2.animTimer > 0 && skillId !== "dash") {
        this.queuedSkill = { skillId, actionToken: player2.actionToken, provinceId: world2.province.id, ttl: player2.animTimer + 0.2 };
        return false;
      }
      const d = state2.derived;
      player2.skillId = skillId;
      player2.actionTime = 0;
      player2.actionToken = (player2.actionToken || 0) + 1;
      player2.actionDuration = ANIMATION_TIMING.punch.duration / d.castSpeedMul;
      state2.mp -= sk.mp;
      state2.combatAt = Date.now();
      trainSkill(state2, "hero", skillId);
      this.cooldowns[skillId] = skillCooldown(state2, "hero", skillId, sk.cd) / d.castSpeedMul;
      const selected = world2.enemies.find((e) => e.uid === state2.lastAttacker && e.hp > 0);
      if (selected) player2.flip = selected.x < player2.x;
      if (typeof document !== "undefined") {
        const button = document.getElementById("skill-btn-" + skillId);
        if (button) {
          button.classList.add("skill-fired");
          for (const animation of button.getAnimations?.({ subtree: true }) || []) {
            if (animation.animationName === "gold-control-pulse") {
              animation.currentTime = 0;
              animation.play();
            }
          }
          clearTimeout(button.glowTimer);
          button.glowTimer = setTimeout(() => button.classList.remove("skill-fired"), 550);
        }
      }
      const dir = player2.flip ? -1 : 1;
      if (skillId === "basic") {
        this.combo = (this.combo + 1) % 3;
        player2.animState = "attack";
        player2.animTimer = player2.actionDuration;
        if (this.combo === 2) {
          state2.mp = Math.min(d.maxMp, state2.mp + 5 + Math.floor(d.spi * 0.1));
        }
        const near = world2.enemies.find((e) => e.hp > 0 && e.uid === state2.lastAttacker && Math.hypot(e.x - player2.x, e.y - player2.y) < 75) || world2.enemies.find((e) => e.hp > 0 && Math.hypot(e.x - player2.x, e.y - player2.y) < 75);
        if (near) {
          state2.lastAttacker = near.uid;
          player2.flip = near.x < player2.x;
        }
        const atkDir = player2.flip ? -1 : 1;
        const airHand = heroRace(state2).id === "dragon" && heroForm(state2) === "human" && state2.activeMount === "none" && dragonFlightActive(player2) && !["cast", "attack"].includes(player2.animState) ? dragonFlightOrigin(player2) : null;
        this.pendingMelee.push({
          remaining: ANIMATION_TIMING.punch.impact / d.castSpeedMul,
          handOffset: airHand ? { x: airHand.x - player2.x, y: airHand.y - player2.y } : null,
          damage: d.physAtk * (sk.power || 1) * (this.combo === 2 ? 1.38 : 1),
          dir: atkDir,
          actionToken: player2.actionToken,
          provinceId: world2.province.id
        });
        return true;
      }
      const clip = SKILL_CLIPS[skillId];
      if (clip) {
        player2.animState = "cast";
        player2.actionDuration = clip.duration / d.castSpeedMul;
        player2.animTimer = player2.actionDuration;
        this.pendingCasts.push({ remaining: clip.release / d.castSpeedMul, skillId, actionToken: player2.actionToken, provinceId: world2.province.id, derived: { ...d } });
        return true;
      }
      return this.releaseSkill(skillId, player2, state2, world2, d);
    }
    releaseSkill(skillId, player2, state2, world2, d = state2.derived, context = {}) {
      const owner = context.owner || player2.ownerKind || "hero";
      const variant = owner === "hero" ? heroRace(state2).id : "dragon", spec = heroSkill(SKILLS.find((s) => s.id === skillId), variant) || {}, art2 = heroSkillArt(skillId, variant);
      const mastery = skillPower(state2, owner, skillId) * (spec.power || 1);
      d = { ...d, spellAtk: d.spellAtk * mastery, physAtk: d.physAtk * mastery };
      const emitFx = (mod, x, y, opts = {}) => this.spawnFx(mod, x, y, variant === "dragon" ? opts : { ...opts, art: art2 });
      const dir = player2.flip ? -1 : 1;
      const rig = getMountRig(state2.awakenedTimer > 0 ? "none" : state2.activeMount, player2.animTime, player2.flip, player2.animState);
      const origin = context.origin || (heroForm(state2) === "dragon" ? dragonSkillOrigin(player2) : paintedAssetsReady() ? paintedSkillOrigin({ ...player2, race: heroRace(state2).id, raceForm: heroForm(state2) }, rig) : skillReleaseOrigin(skillId, { ...player2, x: player2.x + rig.rider.x }, rig.rider.y));
      if (skillId === "fireball") {
        const aim = projectileAim(origin, dir, world2.enemies, 215);
        const fxInst = createFx(fireballFx, { x: origin.x, y: origin.y, flip: player2.flip, seed: this.nextSeed() });
        this.projectiles.push({
          type: "fireball",
          art: art2,
          ownerKind: context.owner || player2.ownerKind || "hero",
          spawnAge: this.releaseAge,
          x: origin.x,
          y: origin.y,
          vx: aim.vx,
          vy: aim.vy,
          dmg: d.spellAtk * 1.65,
          aoe: spec.aoe ?? 38,
          hitSet: /* @__PURE__ */ new Set(),
          life: 1.5,
          fxInst
        });
        return true;
      }
      if (skillId === "icelance") {
        const aim = projectileAim(origin, dir, world2.enemies, 245);
        for (const vyOff of Array.from({ length: spec.shots ?? 3 }, (_, i) => (i - ((spec.shots ?? 3) - 1) / 2) * 28)) {
          const fxInst = createFx(iceLanceFx, { x: origin.x, y: origin.y, flip: player2.flip, seed: this.nextSeed() });
          this.projectiles.push({
            type: "icelance",
            art: art2,
            ownerKind: context.owner || player2.ownerKind || "hero",
            spawnAge: this.releaseAge,
            x: origin.x,
            y: origin.y,
            vx: aim.vx,
            vy: aim.vy + vyOff,
            dmg: d.spellAtk * 1.15,
            pierce: true,
            slow: spec.slow ?? 3,
            hitSet: /* @__PURE__ */ new Set(),
            life: 1.3,
            fxInst
          });
        }
        return true;
      }
      if (skillId === "lightning") {
        if (owner === "hero") return startRacialAura(this, player2, state2, world2, d.spellAtk, !!context.echo);
        emitFx(chainLightFx, origin.x, origin.y, { flip: player2.flip });
        const targets = world2.enemies.filter((e) => Math.hypot(e.x - player2.x, e.y - player2.y) < 220).sort((a, b) => Math.hypot(a.x - player2.x, a.y - player2.y) - Math.hypot(b.x - player2.x, b.y - player2.y)).slice(0, spec.targets ?? 4);
        targets.forEach((e, idx) => {
          this.castBeams.push({ art: art2, x1: origin.x, y1: origin.y, x2: e.x, y2: e.y - 16, life: 0.2, total: 0.2 });
          const before = e.hp;
          this.damageEnemy(e, d.spellAtk * (1.85 - idx * 0.15), state2, world2, player2);
          if (spec.slow) e.slowTimer = Math.max(e.slowTimer || 0, spec.slow);
          if (spec.leech && state2.hp > 0) state2.hp = Math.min(state2.derived.maxHp, state2.hp + Math.floor(Math.max(0, before - e.hp) * spec.leech));
        });
        return true;
      }
      if (skillId === "clones") {
        if (owner === "hero" && variant !== "slime") {
          const targets = world2.enemies.filter((e) => e.hp > 0 && Math.hypot(e.x - player2.x, e.y - player2.y) < (variant === "dragon" ? 145 : 220)).sort((a, b) => Math.hypot(a.x - player2.x, a.y - player2.y) - Math.hypot(b.x - player2.x, b.y - player2.y));
          emitFx(magicCircleFx, player2.x, player2.y - 22, { art: art2, size: variant === "dragon" ? 170 : 100 });
          for (const e of targets.slice(0, variant === "demon" ? 3 : targets.length)) {
            const before = e.hp;
            this.damageEnemy(e, d.spellAtk * (variant === "dragon" ? 2.4 : 2), state2, world2, player2);
            if (variant === "dragon") {
              e.x = Math.max(24, Math.min(WORLD_W - 24, e.x + (e.x < player2.x ? -1 : 1) * (e.isBoss ? 12 : 48)));
            } else {
              const actual = Math.max(0, before - Math.max(0, e.hp));
              if (state2.hp > 0) state2.hp = Math.min(state2.derived.maxHp, state2.hp + Math.floor(actual * 0.3));
              emitFx(magicCircleFx, e.x, e.y - 20, { art: art2 });
            }
          }
          return true;
        }
        this.clones = [];
        for (const offX of spec.cloneCount === 1 ? [26] : [-26, 26]) {
          const cx = Math.max(24, Math.min(WORLD_W - 24, player2.x + offX));
          emitFx(poofFx, cx, player2.y, {});
          this.clones.push({ art: heroSkillArt("clones", variant), x: cx, y: player2.y, flip: player2.flip, timer: 5.5, life: 5.5, ownerKind: "hero", attackCd: 0.4, spawnAge: this.releaseAge, animT: 0 });
        }
        addLog(state2, `Tri\u1EC7u h\u1ED3i ${this.clones.length} b\u1EA3n sao b\u1EB1ng ${spec.name || "Ph\xE2n th\xE2n"} trong 5,5s, d\xF9ng k\u1EF9 n\u0103ng \u0111\xE3 m\u1EDF c\u1EE7a s\u01B0 ph\u1EE5.`);
        return true;
      }
      if (skillId === "dash") {
        emitFx(blinkOutFx, player2.x, player2.y, { flip: player2.flip });
        player2.animState = "dash";
        player2.animTimer = 0.25;
        player2.invulnTimer = spec.invuln ?? 0.5;
        player2.ghosts.push({ x: player2.x, y: player2.y, flip: player2.flip, alpha: 0.7 });
        player2.x = Math.max(20, Math.min(WORLD_W - 20, player2.x + dir * (spec.distance ?? 92)));
        player2.ghosts.push({ x: player2.x - dir * 38, y: player2.y, flip: player2.flip, alpha: 0.5 });
        emitFx(blinkInFx, player2.x, player2.y, { flip: player2.flip });
        return true;
      }
      if (skillId === "meteor") {
        emitFx(magicCircleFx, player2.x, Math.min(GROUND_Y, player2.y), {});
        for (let i = 0; i < (spec.count ?? 6); i++) {
          const tx = Math.max(80, Math.min(WORLD_W - 80, player2.x + dir * (35 + i * 52) + (Math.random() * 34 - 17)));
          emitFx(meteorFx, tx, GROUND_Y, {});
          this.meteorStrikes.push({ art: art2, x: tx, y: GROUND_Y, delay: 0.62, dmg: d.spellAtk * 2.15, ownerKind: context.owner || player2.ownerKind || "hero", triggered: false, spawnAge: this.releaseAge });
        }
        return true;
      }
      if (skillId === "blackhole") {
        const bx = Math.max(60, Math.min(WORLD_W - 60, player2.x + dir * 105));
        const by = player2.y;
        const bhFx = createFx(blackHoleFx, { x: bx, y: by, seed: this.nextSeed() });
        this.blackHoles.push({ art: art2, pull: spec.pull ?? 1, mpGain: spec.mpGain || 0, x: bx, y: by, timer: spec.duration ?? 4, spawnAge: this.releaseAge, tickCd: 0.4, ownerKind: context.owner || player2.ownerKind || "hero", dmg: d.spellAtk * 0.75, fxInst: bhFx });
        return true;
      }
      if (skillId === "awaken") {
        state2.awakenedTimer = 20;
        state2.heroTransformFlash = 0.7;
        activateDiscipleRage(state2);
        recalcVitality(state2, false);
        state2.mp = state2.derived.maxMp;
        emitFx(magicCircleFx, player2.x, player2.y, {});
        emitFx(blessingFx, player2.x, player2.y, {});
        addLog(state2, heroRace(state2).awakening + (heroRace(state2).id === "dragon" ? "! \xD72 s\xE1t th\u01B0\u01A1ng \u0111\u1EA5m, k\u1EF9 n\u0103ng v\xE0 ph\xF2ng th\u1EE7 trong 20s." : "! H\u1ED3i MP v\xE0 t\u0103ng s\u1EE9c m\u1EA1nh trong 20s."));
        return true;
      }
      return false;
    }
    damageEnemy(e, rawDmg, state2, world2, player2, ownerKind = player2?.ownerKind || "hero") {
      if (!e || e.hp <= 0) return;
      const attackerLevel = ownerKind === "ifrit" ? state2.disciple.level : ownerKind === "zegion" ? state2.secondDisciple.level : state2.level;
      if (e.isBoss && !bossEligible(Math.max(state2.level, attackerLevel), world2.province, e)) {
        if (Date.now() - (state2.bossLevelWarning || 0) > 3e3) {
          state2.bossLevelWarning = Date.now();
          addLog(state2, "Cao h\u01A1n boss qu\xE1 5 c\u1EA5p: kh\xF4ng th\u1EC3 g\xE2y s\xE1t th\u01B0\u01A1ng ho\u1EB7c nh\u1EADn chi\u1EBFn l\u1EE3i ph\u1EA9m.");
        }
        return;
      }
      e.lastCombatAt = Date.now();
      e.engaged = true;
      state2.combatAt = Date.now();
      const d = state2.derived;
      const isCrit = Math.random() < d.critRate;
      const dmg = Math.min(99999, Math.max(1, Math.floor(rawDmg * (isCrit ? 1.85 : 1) * (0.93 + Math.random() * 0.14))));
      e.hp -= dmg;
      e.hitFlash = 0.16;
      if (isCrit) {
        this.spawnFx(critNumFx, e.x, e.y - 24, { text: `${dmg}!`, label: "CRIT", targetId: e.uid, merge: state2.gameSettings?.compactEffects !== false });
      } else {
        this.spawnFx(damageNumFx, e.x, e.y - 20, { text: `-${dmg}`, targetId: e.uid, merge: state2.gameSettings?.compactEffects !== false });
      }
      if (e.hp <= 0) {
        this.handleEnemyKilled(e, state2, world2, player2, ownerKind);
      }
    }
    handleEnemyKilled(e, state2, world2, player2, ownerKind = "hero") {
      const dropsBefore91 = world2.drops?.length || 0;
      world2.enemies = world2.enemies.filter((x) => x !== e);
      state2.kills += 1;
      recordProvinceKill96(state2, world2.province?.id, e.isBoss && !e.isRecruitBoss);
      state2.firstBossLoot ??= {};
      const bossKey = e.isRecruitBoss ? "vex-" + e.vexStage : world2.province?.id;
      const firstBoss = e.isBoss && !state2.firstBossLoot[bossKey];
      const firstBonus = firstBoss ? 1.5 : 1;
      if (firstBoss) state2.firstBossLoot[bossKey] = true;
      const petDrop = rollPetDrop(state2, () => Math.random() / ((e.isBoss ? 1.5 : 1) * firstBonus));
      if (petDrop) world2.spawnDrop(e.x, e.y - 8, "pet", petDrop, petDrop.name + " [" + petDrop.tier + "]");
      if (e.isBoss) {
        state2.bossKills += 1;
        recordMapBossVictory(state2, world2.province.id, e);
      }
      const pet = getActivePet(state2);
      const goldMul = 1;
      const goldGain = Math.max(1, Math.floor((Number(e.gold) || 1) * goldMul));
      if (Math.random() / firstBonus < (e.isBoss ? DROP_RATES.bossGold : DROP_RATES.gold)) world2.spawnDrop(e.x, e.y, "gold", goldGain, `${goldGain}V`);
      if (Math.random() / firstBonus < (e.isBoss ? DROP_RATES.bossGear : DROP_RATES.gear)) world2.spawnDrop(e.x, e.y, "gear", rollGear({ ...world2.province, minLevel: e.level || world2.province?.minLevel }), "Trang b\u1ECB");
      if (Math.random() / firstBonus < (e.isBoss ? DROP_RATES.bossXpScroll : DROP_RATES.xpScroll)) world2.spawnDrop(e.x, e.y, "xpScroll", 1, "Cu\u1ED9n EXP");
      if (Math.random() / firstBonus < (e.isBoss ? DROP_RATES.bossStone : DROP_RATES.stone)) {
        const tier = Math.min(9, 1 + Math.floor((e.level || world2.province?.minLevel || 1) / 15) + (e.isBoss ? 1 : 0));
        world2.spawnDrop(e.x + 8, e.y, "stone", e.isBoss ? 3 : 1, (e.isBoss ? "3 " : "") + "\u0110\xE1 Lv." + tier);
        if (world2.drops?.length) world2.drops.at(-1).stoneTier = tier;
      }
      if (e.isBoss && Number.isInteger(e.jewel) && !state2.inventory.jewels[e.jewel] && Math.random() < DROP_RATES.jewel) {
        world2.spawnDrop(e.x - 8, e.y, "jewel", e.jewel, `Ng\u1ECDc ${e.jewel + 1}`);
      }
      if (Math.random() / firstBonus < (e.isBoss ? DROP_RATES.bossDiamond : DROP_RATES.diamond)) {
        world2.spawnDrop(e.x + 12, e.y - 8, "diamond", e.isBoss ? 2 : 1, e.isBoss ? "2 KC" : "1 KC");
      }
      const attackerLevel = ownerKind === "ifrit" ? state2.disciple.level : ownerKind === "zegion" ? state2.secondDisciple.level : state2.level, relativeXp = relativeMonsterXp(e.level || world2.province?.minLevel || 1, attackerLevel);
      const reward = killXpAward(Math.max(1, Math.floor(e.exp * relativeXp + 1e-9)), ownerKind);
      if (reward.companion) grantCompanionXP(state2, reward.companion, ownerKind);
      const leveled = grantExp(state2, reward.hero);
      addLog(state2, `+${reward.hero} XP \xB7 ${(world2.drops?.length || 0) > dropsBefore91 ? "Chi\u1EBFn l\u1EE3i ph\u1EA9m r\u01A1i t\u1EA1i v\u1ECB tr\xED qu\xE1i; \u0111i t\u1EDBi \u0111\u1EC3 nh\u1EB7t." : "Qu\xE1i kh\xF4ng r\u01A1i v\u1EADt ph\u1EA9m l\u1EA7n n\xE0y."}`);
      if (e.encounterId) {
        if (state2.vexShared && typeof window !== "undefined") {
          state2.vexPending ??= [];
          state2.vexPending.push(e.encounterId);
          window.dispatchEvent(new CustomEvent("vex-defeat", { detail: { id: e.encounterId, stage: e.vexStage } }));
        } else {
          const outcome = defeatVexEncounter(state2.vexWorld, e.encounterId, e.vexStage);
          if (outcome.completed) {
            const result = awardVexCompanion(state2, outcome.companionId);
            state2.lastRecruitResult = result;
            addLog(state2, result.duplicate ? "\u0110\xE3 c\xF3 " + result.name + ": nh\u1EADn 1 v\xE9 \u0111\u1ED5i \u0111\u1EC7 t\u1EED." : "\u0110\xE3 h\u1EA1 Super Vex v\xE0 nh\u1EADn " + result.name + "!");
          } else if (outcome.transformed) addLog(state2, e.name + " \u0111\xE3 h\xF3a Super Vex! H\u1EA1 d\u1EA1ng n\xE0y \u0111\u1EC3 nh\u1EADn \u0111\u1EC7 t\u1EED.");
          syncVexMap(state2, world2);
          saveState(state2);
        }
      }
      if (leveled > 0) {
        this.triggerLevelUp(player2.x, player2.y);
      }
      saveRewards91(state2);
      this.spawnFx(smallExplFx, e.x, e.y - 10, { art: "impact", size: 16 });
    }
    update(dt, player2, state2, world2) {
      updateRacialAuras(this, dt, player2, state2, world2);
      for (const beam of this.castBeams) beam.life -= dt;
      this.castBeams = this.castBeams.filter((b) => b.life > 0);
      this.pendingCasts = this.pendingCasts.filter((cast) => {
        if (cast.provinceId !== world2.province.id || cast.actionToken !== player2.actionToken || state2.hp <= 0) return false;
        cast.remaining -= dt;
        if (cast.remaining > 1e-8) return true;
        this.releaseAge = Math.max(0, -cast.remaining);
        this.releaseSkill(cast.skillId, player2, state2, world2, cast.derived);
        this.releaseAge = void 0;
        return false;
      });
      this.pendingMelee = this.pendingMelee.filter((hit) => {
        if (hit.provinceId !== world2.province.id || hit.actionToken !== player2.actionToken || state2.hp <= 0) return false;
        hit.remaining -= dt;
        if (hit.remaining > 1e-8) return true;
        const hx = player2.x + (hit.handOffset?.x ?? hit.dir * 18), hy = player2.y + (hit.handOffset?.y ?? -16);
        for (const enemy of [...world2.enemies]) {
          if (Math.abs(enemy.x - hx) < 42 && (hit.handOffset ? Math.abs(enemy.y - 16 - hy) : Math.abs(enemy.y - player2.y)) < 36) {
            this.spawnFx(hitSparkFx, enemy.x, enemy.y - 16, { height: 12 });
            this.damageEnemy(enemy, hit.damage * skillPower(state2, "hero", "basic"), state2, world2, player2);
          }
        }
        return false;
      });
      for (const k of Object.keys(this.cooldowns)) {
        if (this.cooldowns[k] > 0) this.cooldowns[k] = Math.max(0, this.cooldowns[k] - dt);
      }
      for (const item of this.fxList) {
        item.age = (item.age || 0) + (item.firstStep ?? dt);
        item.inst.update(item.firstStep ?? dt);
        delete item.firstStep;
      }
      this.fxList = this.fxList.filter((item) => !item.inst.done());
      for (const p of this.projectiles) {
        const step = p.spawnAge ?? dt;
        delete p.spawnAge;
        p.life -= step;
        p.x += p.vx * step;
        p.y += p.vy * step;
        p.fxInst.options.x = p.x;
        p.fxInst.options.y = p.y;
        p.fxInst.update(step);
        for (const e of [...world2.enemies]) {
          if (p.hitSet.has(e.uid)) continue;
          if (Math.abs(e.x - p.x) < 26 && Math.abs(e.y - 16 - p.y) < 26) {
            p.hitSet.add(e.uid);
            if (p.slow) e.slowTimer = p.slow;
            this.damageEnemy(e, p.dmg, state2, world2, player2, p.ownerKind);
            if (p.type === "fireball") {
              this.spawnFx(smallExplFx, p.x, p.y + 12, {});
              for (const other of [...world2.enemies]) {
                if (other !== e && Math.hypot(other.x - p.x, other.y - 14 - p.y) < p.aoe) {
                  this.damageEnemy(other, p.dmg * 0.65, state2, world2, player2, p.ownerKind);
                }
              }
              p.life = 0;
              break;
            }
            if (p.type === "icelance") {
              this.spawnFx(freezeFx, e.x, e.y, {});
            }
          }
        }
      }
      this.projectiles = this.projectiles.filter((p) => p.life > 0 && p.x > -40 && p.x < WORLD_W + 40);
      for (const m of this.meteorStrikes) {
        m.delay -= m.spawnAge ?? dt;
        delete m.spawnAge;
        if (!m.triggered && m.delay <= 0) {
          m.triggered = true;
          for (const e of [...world2.enemies]) {
            if (Math.abs(e.x - m.x) < 56) {
              this.damageEnemy(e, m.dmg, state2, world2, player2, m.ownerKind);
            }
          }
        }
      }
      this.meteorStrikes = this.meteorStrikes.filter((m) => !m.triggered);
      for (const bh of this.blackHoles) {
        const step = bh.spawnAge ?? dt;
        delete bh.spawnAge;
        bh.timer -= step;
        bh.tickCd -= step;
        bh.fxInst.update(step);
        for (const e of world2.enemies) {
          const dx = bh.x - e.x, dy = bh.y - e.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 165 && dist > 6) {
            e.x += dx / dist * 85 * step * (bh.pull ?? 1);
            e.y += dy / dist * 70 * step * (bh.pull ?? 1);
          }
        }
        if (bh.tickCd <= 0) {
          bh.tickCd = 0.65;
          for (const e of [...world2.enemies]) {
            if (Math.hypot(e.x - bh.x, e.y - bh.y) < 62) {
              const before = e.hp;
              this.damageEnemy(e, bh.dmg, state2, world2, player2, bh.ownerKind);
              if (bh.mpGain && before > e.hp) state2.mp = Math.min(state2.derived.maxMp, state2.mp + bh.mpGain);
            }
          }
        }
        if (bh.timer <= 0) {
          this.spawnFx(smallExplFx, bh.x, bh.y, bh.art?.includes("-") ? { art: bh.art } : {});
          for (const e of [...world2.enemies]) {
            if (Math.hypot(e.x - bh.x, e.y - bh.y) < 76) {
              this.damageEnemy(e, bh.dmg * 2.4, state2, world2, player2, bh.ownerKind);
            }
          }
        }
      }
      this.blackHoles = this.blackHoles.filter((bh) => bh.timer > 0);
      this.clones = updateEchoes(dt, this.clones, "hero", state2, world2, this);
      if (this.queuedSkill) {
        const queued = this.queuedSkill;
        queued.ttl -= dt;
        if (queued.ttl <= 0 || state2.hp <= 0 || queued.provinceId !== world2.province.id || queued.actionToken !== player2.actionToken) this.queuedSkill = null;
        else if (player2.animTimer <= 0) {
          this.queuedSkill = null;
          this.castSkill(queued.skillId, player2, state2, world2);
        }
      }
    }
    collectDrop(drop, state2, world2) {
      if (!world2.drops.includes(drop)) return;
      const pet = getActivePet(state2);
      if (grantPetXP(pet, drop.type === "gold" ? 60 : 100)) recalcVitality(state2, false);
      world2.drops = world2.drops.filter((d) => d !== drop);
      if (drop.type === "pet") {
        const found = receivePetDrop(state2, drop.value);
        if (found) {
          recalcVitality(state2, false);
          addLog(state2, `Nh\u1EB7t \u0111\u01B0\u1EE3c pet ${found.name} [${found.tier}]!`);
        }
      } else if (drop.type === "gold") {
        state2.gold += Math.floor(drop.value * (1 + petBonuses(pet).gold));
      } else if (drop.type === "gear") {
        state2.gearBag ??= [];
        state2.gearSerial = (state2.gearSerial || 0) + 1;
        state2.gearBag.push({ ...drop.value, uid: "gear_" + Date.now() + "_" + state2.gearSerial });
        addLog(state2, "Nh\u1EB7t \u0111\u01B0\u1EE3c " + drop.value.name);
      } else if (drop.type === "xpScroll") {
        state2.inventory.xpScrolls = (state2.inventory.xpScrolls || 0) + drop.value;
      } else if (drop.type === "stone") {
        if ((drop.stoneTier || 1) === 1) state2.inventory.stones += drop.value;
        else {
          state2.inventory.stoneTiers ??= {};
          state2.inventory.stoneTiers[drop.stoneTier] = (state2.inventory.stoneTiers[drop.stoneTier] || 0) + drop.value;
        }
      } else if (drop.type === "diamond") {
        state2.diamonds += drop.value;
      } else if (drop.type === "jewel") {
        state2.inventory.jewels[drop.value] = true;
        addLog(state2, ` Nh\u1EB7t \u0111\u01B0\u1EE3c ${DRAGON_JEWELS[drop.value]}!`);
      }
      saveRewards91(state2);
    }
  };

  // js/spritePresentation100.js
  function alignSpriteOrigin100(ctx, x, y) {
    const t = ctx.getTransform(), px = t.a * x + t.c * y + t.e, py = t.b * x + t.d * y + t.f;
    t.e += Math.round(px) - px;
    t.f += Math.round(py) - py;
    ctx.setTransform(t);
  }

  // js/scenery2d.js
  function drawVillage(c, y, t, provinceId) {
    drawPaintedHouse(c, y, provinceId);
  }
  function drawSmoothMagic(c, combat2, t, { compact = true, viewLeft = -Infinity, viewRight = Infinity } = {}) {
    const visible = (x, r = 80) => x + r >= viewLeft && x - r <= viewRight;
    c.save();
    c.globalCompositeOperation = "source-over";
    for (const b of combat2.castBeams || []) {
      if (Math.max(b.x1, b.x2) < viewLeft - 24 || Math.min(b.x1, b.x2) > viewRight + 24) continue;
      drawPaintedSkillVFX(c, b.art || "lightning", (b.x1 + b.x2) / 2, (b.y1 + b.y2) / 2, { w: Math.hypot(b.x2 - b.x1, b.y2 - b.y1), h: compact ? 16 : 24, rotation: Math.atan2(b.y2 - b.y1, b.x2 - b.x1), alpha: b.life / b.total });
    }
    for (const p of combat2.projectiles || []) {
      if (!visible(p.x)) continue;
      drawPaintedSkillVFX(c, p.art || p.type, p.x, p.y, { w: p.type === "icelance" ? 48 : 60, h: p.type === "icelance" ? 20 : 34, rotation: Math.atan2(p.vy || 0, p.vx), anchorX: 0.8 });
    }
    for (const m of combat2.meteorStrikes || []) {
      const x = m.x - 25 * Math.max(0, m.delay) / 0.62;
      if (!visible(x)) continue;
      drawPaintedSkillVFX(c, m.art || "meteor", x, m.y - 120 * Math.max(0, m.delay) / 0.62, { w: compact ? 54 : 64, h: compact ? 54 : 64 });
    }
    for (const h of combat2.blackHoles || []) {
      if (!visible(h.x)) continue;
      drawPaintedSkillVFX(c, h.art || "blackhole", h.x, h.y, { w: 72, h: 60, rotation: t * 0.6, alpha: compact ? 0.9 : 1 });
    }
    c.restore();
  }
  function drawGroundAuras97(c, combat2, { compact = true, viewLeft = -Infinity, viewRight = Infinity } = {}) {
    c.save();
    c.globalCompositeOperation = "source-over";
    for (const a of combat2.raceAuras || []) {
      const r = a.race === "dragon" ? 130 : a.race === "demon" ? 125 : 135;
      if (a.actor.x + r < viewLeft || a.actor.x - r > viewRight) continue;
      drawPaintedSkillVFX(c, a.race === "demon" ? "demon-blackhole" : "racial-" + a.race + "-lightning", a.actor.x, a.actor.y + 2, { w: r * 2, h: 18, alpha: compact ? 0.16 : 0.24 });
    }
    c.restore();
  }

  // js/renderBudget.js
  var RenderBudget = class {
    constructor() {
      this.cap = 1080;
      this.average = 0;
      this.samples = 0;
      this.fastFrames = 0;
      this.frameAverage = 0;
    }
    setViewport(width, height) {
      if (width < 800 || width < height) this.cap = Math.min(this.cap, 720);
    }
    sample(ms, frameMs = 0) {
      if (!Number.isFinite(ms) || ms < 0) return;
      this.average = this.samples ? this.average * 0.94 + ms * 0.06 : ms;
      this.samples++;
      if (Number.isFinite(frameMs) && frameMs > 0) this.frameAverage = this.frameAverage ? this.frameAverage * 0.94 + frameMs * 0.06 : frameMs;
      if (this.samples >= 120 && (this.average > 24 || this.frameAverage > 32)) this.cap = Math.min(this.cap, 540);
      else if (this.samples >= 45 && (this.average > 18 || this.frameAverage > 24)) this.cap = Math.min(this.cap, 720);
    }
  };

  // js/mountArt.js
  var TAU = Math.PI * 2;
  function oval(c, x, y, rx, ry, fill, stroke = "#2b3e50") {
    c.fillStyle = fill;
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, TAU);
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = 0.55;
      c.stroke();
    }
  }
  function path(c, p, col, stroke = "#2b3e50", w = 0.6) {
    c.beginPath();
    p.forEach((v, i) => !i ? c.moveTo(...v) : v.length === 4 ? c.quadraticCurveTo(...v) : v.length === 6 ? c.bezierCurveTo(...v) : c.lineTo(...v));
    c.closePath();
    c.fillStyle = col;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function line(c, p, col, w = 0.5) {
    c.beginPath();
    p.forEach((v, i) => !i ? c.moveTo(...v) : v.length === 4 ? c.quadraticCurveTo(...v) : c.lineTo(...v));
    c.strokeStyle = col;
    c.lineWidth = w;
    c.lineCap = "round";
    c.stroke();
  }
  function material(c, x, y, r, cols) {
    const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0.2, x, y, r);
    cols.forEach((v, i) => g.addColorStop(i / (cols.length - 1), v));
    return g;
  }
  function eye(c, x, y) {
    oval(c, x, y, 2, 1.4, "#ecce85");
    oval(c, x + 0.4, y, 0.6, 1.2, "#253c4c", null);
    oval(c, x - 0.6, y - 0.5, 0.4, 0.3, "#fff5d5", null);
  }
  function drawRiggedMount(c, x, y, flip, id, t, o = {}) {
    if (drawPaintedMount(c, x, y, flip, id, t, o)) return;
    const rig = getMountRig(id, t, flip, o.animState);
    if (!rig.mounted) return;
    c.save();
    c.translate(x, y + rig.bob);
    c.scale((flip ? -1 : 1) * MOUNT_SCALE, MOUNT_SCALE);
    c.lineJoin = "round";
    const running = o.animState === "walk", stride = running ? Math.sin(t * 12) * 3 : 0;
    const gold = material(c, -3, -16, 35, ["#efd39d", "#bd9666", "#77614f"]), blue = material(c, -8, -22, 40, ["#bae4dc", "#5b9cad", "#344f73"]);
    if (id === "su_tu" || id === "rong_xanh") {
      const dragon = id === "rong_xanh", body = dragon ? blue : gold;
      if (dragon) {
        for (const side of [-1, 1]) path(c, [[-2, -20], [-15, -42 - side * 2, -35, -46], [-25, -34, -30, -21], [-14, -28, -6, -12]], material(c, -17, -33, 27, ["#96c5ce", "#507d99", "#304b70"]));
        for (let k = 0; k < 4; k++) line(c, [[-3, -21], [-16 - k * 4, -37 - k]], "#bfdcd277", 0.4);
      }
      line(c, [[-23, -17], [-47, -21, -40, -40 + stride]], dragon ? "#487e96" : "#b3976d", dragon ? 3.6 : 2.8);
      if (!dragon) oval(c, -40, -40 + stride, 3, 5, "#885d49");
      for (const [xx, far] of [[-18, true], [13, true], [-16, false], [17, false]]) {
        const step = far ? -stride : stride, base = far ? "#5b676b" : body;
        path(c, [[xx - 3, -17], [xx + 3, -17], [xx + step + 2, -7], [xx + step + 4, -2], [xx + step + 5, 0], [xx + step - 4, 0], [xx + step - 4, -7]], base);
        line(c, [[xx + step - 2, -2], [xx + step + 3, -2]], "#d1cab1", 0.4);
      }
      oval(c, -1, dragon ? -18 : -16, 26, dragon ? 10 : 9, body);
      if (dragon) {
        path(c, [[21, -19], [17, -30], [25, -36], [34, -32], [39, -24], [30, -21]], body);
        path(c, [[24, -34], [22, -43], [28, -36]], "#d9c89b");
        path(c, [[30, -34], [32, -42], [34, -34]], "#d9c89b");
        oval(c, 33, -25, 8, 4, body);
        eye(c, 29, -30);
        line(c, [[32, -23], [39, -24]], "#30475d", 0.5);
        for (let k = 0; k < 18; k++) {
          const xx = -21 + k % 9 * 5, yy = -20 + Math.floor(k / 9) * 5;
          line(c, [[xx, yy], [xx + 2, yy + 1.8], [xx + 4, yy]], "#c6e1cb55", 0.35);
        }
      } else {
        for (let i = 0; i < 11; i++) {
          const a = i * TAU / 11;
          path(c, [[23, -23], [23 + Math.cos(a) * 15, -23 + Math.sin(a) * 16], [23 + Math.cos(a + 0.3) * 11, -23 + Math.sin(a + 0.3) * 12]], i % 2 ? "#9e6c4f" : "#ba8357");
        }
        oval(c, 26, -24, 9, 10, gold);
        oval(c, 32, -20, 6, 4, "#d9bf94");
        eye(c, 28, -27);
        oval(c, 36, -21, 1.8, 1.2, "#5a4c48");
        line(c, [[31, -17], [35, -17]], "#6c5851", 0.4);
      }
    } else if (id === "dai_bang") {
      const flap = Math.sin(t * 5) * 6;
      for (const far of [true, false]) {
        const sign = far ? -1 : 1;
        path(c, [[-3, -18], [-18, -27 - flap * sign, -39, -24 - flap * sign], [-28, -12, -7, -7]], blue);
        for (let i = 0; i < 7; i++) line(c, [[-7, -18], [-20 - i * 3, -15 - flap * sign - i * 0.8]], "#aecfd2", 0.55);
      }
      path(c, [[-17, -14], [-33, -5], [-25, -3], [-12, -6]], "#52758d");
      oval(c, -2, -15, 20, 10, blue);
      oval(c, 18, -24, 9, 8, material(c, 16, -27, 15, ["#f4e8ca", "#b6c6bc", "#667e8b"]));
      path(c, [[24, -25], [34, -21], [23, -19]], "#d7b577");
      eye(c, 20, -27);
      for (const xx of [-3, 9]) {
        line(c, [[xx, -7], [xx + 1, 0]], "#ba9c70", 1.7);
        line(c, [[xx - 3, 1], [xx + 4, 1]], "#d3b57e", 1);
      }
    } else {
      const whale = id === "ca_voi", ry = whale ? 16 : 13;
      path(c, [[-29, -15], [-48, -30], [-42, -14], [-47, 0], [-27, -7]], blue);
      oval(c, 0, -14, 34, ry, blue);
      path(c, [[-25, -9], [-4, -4, 28, -10], [21, 1, -6, 0], [-25, -9]], "#c8ded3", null);
      path(c, [[0, -20], [-4, -39], [12, -24]], "#4c7899");
      path(c, [[7, -7], [18, 7], [21, -8]], "#4b7590");
      eye(c, 25, -19);
      line(c, [[28, -9], [35, -12]], "#304f67", 0.5);
      if (whale) {
        line(c, [[19, -29], [16, -40, 25, -43]], "#a5e2df", 1);
        line(c, [[19, -29], [21, -43, 30, -40]], "#c0efdf", 0.7);
      }
    }
    const r = MOUNT_RIGS[id];
    path(c, [[r.seatX - 9, r.seatY + 1], [r.seatX + 8, r.seatY + 1], [r.seatX + 10, r.seatY + 9], [r.seatX - 10, r.seatY + 9]], "#613e4b", "#ddc495", 0.45);
    oval(c, r.seatX, r.seatY, 9, 2.4, "#b49874", "#e2cf9b");
    line(c, [[r.seatX - 6, r.seatY + 3], [r.seatX - 5, r.seatY + 14]], "#bca37a", 0.7);
    path(c, [[r.seatX - 8, r.seatY + 13], [r.seatX - 2, r.seatY + 13], [r.seatX - 2, r.seatY + 17], [r.seatX - 8, r.seatY + 17]], "#6b6259", "#c3b78e", 0.4);
    c.restore();
  }

  // js/hdCreatures.js
  function drawHDCreature(c, x, y, type, t = 0, o = {}) {
    return drawPaintedCreature(c, x, y, type, t, o) || drawPaintedMonster(c, x, y, type, t, o);
  }
  function petSpecies(pet) {
    return { meo_den: "cat", coc_vang: "frog", doi_tinh: "bat", linh_cau: "hound", tieu_long: "dragon", ho_ly_tinh: "fox", phuong_hoang: "phoenix", co_long: "dragon" }[pet.id] || "wisp";
  }
  function drawHDMount(c, x, y, flip, id, t, o = {}) {
    drawRiggedMount(c, x, y, flip, id, t, o);
  }

  // js/lushLandscape.js
  function drawTree(c, x, y, size = 1, theme = "green", seed = 1) {
    return drawPaintedTree(c, x, y, size, theme === "pink" ? "pink" : "green");
  }
  function drawFloatingIsland(c, p, reg, t, ground) {
    if (p.style && drawThemedPlatform(c, p)) return;
    const ice = reg.id === 2, seed = Math.floor(p.x / 13), h = 35 + Math.round(p.w * 0.13);
    if (p.w >= 110) drawTree(c, p.x + p.w * 0.77, p.y, 0.37, ice ? "ice" : reg.night ? "mystic" : "green", seed % 5 + 1);
    drawPaintedPlatform(c, p);
    if (t !== null && (seed % 3 === 1 || p.x === 285 || p.x === 430)) drawWaterfallAsset(c, p.x + p.w * 0.36, p.y + 3, ground - p.y, t);
  }
  function drawLushGround(c, ox, y, reg, t) {
    const ice = reg.id === 2;
    for (let x = Math.floor(ox / 256) * 256 - 256; x < ox + 900; x += 256) drawPaintedGround(c, x - 4, y, 264, 88);
  }
  function drawForegroundGrove(c, ox, y, reg, t) {
    for (const [x, scale, seed] of [[78, 0.92, 3], [332, 0.83, 5], [915, 0.75, 1], [1370, 0.88, 4], [1780, 0.72, 2]]) {
      if (x < ox - 130 || x > ox + 770 || reg.provinceId === "danang" && x >= 1e3) continue;
      drawTree(c, x, y, scale, reg.id === 2 ? "ice" : x === 332 && reg.id === 1 ? "pink" : reg.night ? "mystic" : "green", seed);
    }
  }
  function drawLushBackdrop(c, ox, t, reg) {
    return drawPaintedBackdrop(c, reg);
  }
  function drawPlatformWater(c, platforms, t, ground, ox = 0) {
    for (const p of platforms) {
      if (!["cave", "coast", "karst"].includes(p.style)) continue;
      if (p.x + p.w < ox - 30 || p.x > ox + 680) continue;
      const seed = Math.floor(p.x / 13);
      if (seed % 3 === 1 || p.x === 285 || p.x === 430) drawWaterfallAsset(c, p.x + p.w * 0.36, p.y + 3, ground - p.y, t);
    }
  }

  // js/monsterRenderer.js
  function monsterLabelHeight(enemy) {
    const type = enemy.isBoss && enemy.name.includes("C\xF3c") ? "frog" : enemy.fx;
    const heights = {
      vex: 48,
      "super-vex": 58,
      wolf: 42,
      slime: 40,
      "flying-skull": 87,
      ghost: 46,
      wisp: 46,
      bat: 42,
      eyeball: 50,
      jellyfish: 65,
      snake: 34,
      butterfly: 45,
      frog: 42,
      "spirit-flame": 46,
      "arcane-orb": 86
    };
    return (heights[type] || 62) * (enemy.isBoss ? 1.9 : 1.05);
  }
  var MonsterRenderer = class {
    draw(ctx, enemy, time) {
      const type = enemy.isBoss && enemy.name.includes("C\xF3c") ? "frog" : enemy.fx;
      if (enemy.encounterId) {
        if (enemy.telegraph > 0) drawPaintedSkillVFX(ctx, "awaken", enemy.pulseX, enemy.pulseY - 4, { w: 130, h: 32, alpha: 0.5 });
        drawVexBoss(ctx, enemy, time);
        const a = enemy.escort;
        if (a) {
          if (a.castTimer > 0 && a.level > 5) drawPaintedSkillVFX(ctx, "lightning", (a.x + a.targetX) / 2, (a.y - 30 + a.targetY) / 2, { w: Math.hypot(a.targetX - a.x, a.targetY - (a.y - 30)), h: 12, rotation: Math.atan2(a.targetY - (a.y - 30), a.targetX - a.x), alpha: a.castTimer / 0.35 });
          const key2 = COMPANION_CATALOG[enemy.escortId].skin;
          if (!drawCatalogSprite(ctx, a.x, a.y, key2, { ...a, level: 1 })) drawTransformedSprite(ctx, a.x, a.y, key2, a);
        }
        return;
      }
      if (type === "recruit-boss") {
        if (enemy.telegraph > 0) drawPaintedSkillVFX(ctx, "awaken", enemy.pulseX, enemy.pulseY - 4, { w: 130, h: 32, alpha: 0.5 + Math.sin(time * 15) * 0.2 });
        drawCatalogSprite(ctx, enemy.x, enemy.y, type, { ...enemy, flip: !enemy.flip });
        return;
      }
      if (!drawPaintedMonster(ctx, enemy.x, enemy.y, enemy.name.includes("Tr\xE2u") ? "iron-buffalo" : type, time, enemy)) drawHDCreature(ctx, enemy.x, enemy.y, type, time, enemy);
      if (enemy.slowTimer > 0) {
        ctx.save();
        ctx.strokeStyle = "#b2f1ff99";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.ellipse(enemy.x, enemy.y - 15, 18, 22, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  };

  // js/pixelCharacter.js
  function drawPixelFighter(c, x, y, o = {}) {
    return drawPaintedFighter(c, x, y, o);
  }

  // js/renderer.js
  var VIEW_W = 640;
  var VIEW_H = 360;
  var VIEW_OY = -76;
  var PixelRenderer = class {
    constructor(canvas, textCanvas) {
      this.canvas = canvas;
      this.viewport = { width: canvas.clientWidth || 1280, height: canvas.clientHeight || 720 };
      if (typeof ResizeObserver !== "undefined") {
        this.resizeObserver = new ResizeObserver((entries) => {
          const r = entries[0]?.contentRect;
          if (r?.width > 0 && r?.height > 0) this.viewport = { width: r.width, height: r.height };
        });
        this.resizeObserver.observe(canvas);
      }
      this.renderBudget = new RenderBudget();
      this.canvas.width = 1920;
      this.canvas.height = 1080;
      this.ctx = canvas.getContext("2d", { alpha: false });
      this.ctx.imageSmoothingEnabled = true;
      this.ctx.imageSmoothingQuality = "high";
      canvas.dataset.renderer = "pixel-art-2d";
      this.textCanvas = textCanvas;
      if (this.textCanvas) {
        this.textCanvas.width = 1280;
        this.textCanvas.height = 720;
        this.tctx = this.textCanvas.getContext("2d");
      }
      this.camX = 0;
      this.monsterRenderer = new MonsterRenderer();
      this.petVisual = null;
      this.petKey = "";
      this.sceneCache = null;
      this.backdropCache = null;
      this.backdropAt = -1;
    }
    render(dt, timeSec2, state2, world2, player2, disciple2, combat2, zegion2 = null) {
      const renderStarted = performance.now(), warm = !!this.sceneCache && !!this.backdropCache;
      this.renderBudget.setViewport(this.viewport.width, this.viewport.height);
      const desiredHeight = Math.min(this.renderBudget.cap, Math.max(720, Math.round(this.viewport.height * (globalThis.devicePixelRatio || 1) / 18) * 18));
      const desiredWidth = Math.round(desiredHeight * 16 / 9);
      if (this.canvas.height !== desiredHeight) {
        this.canvas.width = desiredWidth;
        this.canvas.height = desiredHeight;
        this.ctx.imageSmoothingEnabled = true;
        this.ctx.imageSmoothingQuality = "high";
        this.sceneCache = null;
        this.backdropCache = null;
      }
      this.rasterScale = this.canvas.width / VIEW_W;
      const portrait = this.viewport.width / this.viewport.height < 1;
      const targetCam = portrait ? player2.x - VIEW_W / 2 : Math.max(0, Math.min(WORLD_W - VIEW_W, player2.x - VIEW_W / 2));
      if (this.wasPortrait !== portrait || this.cameraProvince91 !== world2.province.id) {
        this.camX = targetCam;
        this.wasPortrait = portrait;
        this.cameraProvince91 = world2.province.id;
      }
      this.camX += (targetCam - this.camX) * (1 - Math.exp(-dt * 8));
      const ox = this.camX;
      const visibleWidth = portrait ? VIEW_H * this.viewport.width / this.viewport.height : VIEW_W;
      const viewLeft = ox + (VIEW_W - visibleWidth) / 2, viewRight = viewLeft + visibleWidth;
      const ctx = this.ctx;
      ctx.save();
      ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      ctx.scale(this.rasterScale, this.rasterScale);
      const reg = { ...world2.region, ...provinceVisual(world2.province.id) };
      const skyCols = reg.sky;
      const gndCols = reg.ground;
      const skyEndY = GROUND_Y - VIEW_OY;
      if (!this.backdropCache || this.backdropProvince !== world2.province.id) {
        if (!this.backdropCache) {
          this.backdropCache = document.createElement("canvas");
          this.backdropCache.width = 3840;
          this.backdropCache.height = 1080;
        }
        const b = this.backdropCache.getContext("2d");
        b.setTransform(3, 0, 0, 3, 0, 0);
        b.clearRect(0, 0, 1280, 360);
        drawLushBackdrop(b, 0, 0, reg);
        b.save();
        b.setTransform(-1, 0, 0, 1, 3840, 0);
        b.drawImage(this.backdropCache, 0, 0, 1920, 1080, 0, 0, 1920, 1080);
        b.restore();
        this.backdropProvince = world2.province.id;
        this.backdropAt = timeSec2;
        const source = this.backdropCache, province = world2.province.id;
        this.backdropBitmap?.close();
        this.backdropBitmap = null;
        if (typeof createImageBitmap === "function") createImageBitmap(source, { resizeWidth: Math.round(source.width * this.rasterScale / 3), resizeHeight: Math.round(source.height * this.rasterScale / 3), resizeQuality: "high" }).then((im) => {
          if (this.backdropCache === source && this.backdropProvince === province) this.backdropBitmap = im;
          else im.close();
        }).catch(() => {
        });
      }
      const backdropRatio = this.backdropBitmap ? this.backdropBitmap.width / this.backdropCache.width : 1;
      ctx.drawImage(this.backdropBitmap || this.backdropCache, Math.max(0, ox * 0.2) * 3 * backdropRatio, 0, 1920 * backdropRatio, 1080 * backdropRatio, 0, 0, 640, 360);
      ctx.save();
      ctx.translate(-ox, -VIEW_OY);
      if (!this.sceneCache || this.sceneProvince !== world2.province.id) {
        this.sceneCache = document.createElement("canvas");
        this.sceneCache.width = (WORLD_W + 160) * 3;
        this.sceneCache.height = 1080;
        const s = this.sceneCache.getContext("2d");
        s.scale(3, 3);
        s.translate(80, -VIEW_OY);
        drawForegroundGrove(s, -130, GROUND_Y, reg, 0);
        for (const camera of [0, 640, 1280]) {
          drawForegroundGrove(s, camera, GROUND_Y, reg, 0);
          drawLushGround(s, camera, GROUND_Y, reg, 0);
        }
        for (const plat of PLATFORMS) drawFloatingIsland(s, plat, reg, null, GROUND_Y);
        if (HUB_MAPS.includes(world2.province.id) || world2.province.isFarm) drawVillage(s, GROUND_Y, 0, world2.province.id);
        this.sceneProvince = world2.province.id;
        const source = this.sceneCache, province = world2.province.id;
        this.sceneBitmap?.close();
        this.sceneBitmap = null;
        if (typeof createImageBitmap === "function") createImageBitmap(source, { resizeWidth: Math.round(source.width * this.rasterScale / 3), resizeHeight: Math.round(source.height * this.rasterScale / 3), resizeQuality: "high" }).then((im) => {
          if (this.sceneCache === source && this.sceneProvince === province) this.sceneBitmap = im;
          else im.close();
        }).catch(() => {
        });
      }
      const sceneRatio = this.sceneBitmap ? this.sceneBitmap.height / this.sceneCache.height : 1;
      ctx.drawImage(this.sceneBitmap || this.sceneCache, (ox + 80) * 3 * sceneRatio, 0, VIEW_W * 3 * sceneRatio, 1080 * sceneRatio, ox, VIEW_OY, VIEW_W, 360);
      drawPlatformWater(ctx, PLATFORMS, timeSec2, GROUND_Y, ox);
      if (world2.province.isFarm) {
        this.drawFarmPlots2D(ctx, state2, timeSec2);
        drawFarmChest(ctx, 530, GROUND_Y);
        drawDevilTree(ctx, 1e3, GROUND_Y, state2.farm.devilTree);
        for (const [i, pet] of (state2.farm.pasturePetUids || []).map((uid) => state2.pets.find((p) => p.uid === uid)).filter(Boolean).entries()) {
          const x = 650 + i * 70;
          if (x > ox - 60 && x < ox + VIEW_W + 60) drawPaintedPet(ctx, x, GROUND_Y, pet, timeSec2, false);
        }
        for (const [i, id] of (MOUNTS_LOCKED ? [] : state2.ownedMounts).filter((id2) => id2 !== "none" && id2 !== state2.activeMount).entries()) {
          const x = 1220 + i * 110;
          if (x > ox - 100 && x < ox + VIEW_W + 100) drawHDMount(ctx, x, GROUND_Y, false, id, timeSec2, { animState: "idle" });
        }
      }
      this.drawMonolith2D(ctx, state2, world2.province, timeSec2);
      for (const d of world2.drops) {
        const bob = Math.sin(timeSec2 * 5 + d.x) * 2;
        if (d.type === "pet") {
          drawPaintedPet(ctx, d.x, d.y - 5 + bob, d.value, timeSec2, false);
          continue;
        }
        if (drawPaintedLoot(ctx, d.type, d.x, d.y - 5 + bob, d.value)) continue;
        const col = d.type === "gold" ? "#fde047" : d.type === "stone" ? "#38bdf8" : d.type === "jewel" ? "#f43f5e" : "#e879f9";
        ctx.fillStyle = col;
        ctx.strokeStyle = "#141122";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(d.x, d.y - 5 + bob, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      drawGroundAuras97(ctx, combat2, { compact: gameOption90(state2, "compactEffects"), viewLeft, viewRight });
      for (const e of world2.enemies) {
        if (e.x < viewLeft - 110 || e.x > viewRight + 110) continue;
        if (e.y < GROUND_Y - 2) {
          ctx.fillStyle = "rgba(0,0,0,0.3)";
          ctx.beginPath();
          ctx.ellipse(e.x, GROUND_Y + 1, 9, 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        this.drawMonster2D(ctx, e.fearTimer > 0 ? { ...e, x: e.x + Math.sin(timeSec2 * 45) * 1.4 } : e, timeSec2);
        if (e.uid === state2.lastAttacker) drawPaintedSkillVFX(ctx, "awaken", e.x, e.y - 3, { w: 30, h: 9, alpha: 0.5 });
        if (e.fearTimer > 0) drawPaintedSkillVFX(ctx, "racial-dragon-lightning", e.x, e.y - 38, { w: 18, h: 12, alpha: 0.7 });
      }
      for (const npc of villagersFor(world2)) if (npc.x > viewLeft - 60 && npc.x < viewRight + 60) drawVillager(ctx, npc, timeSec2);
      if (disciple2 && state2.disciple.unlocked && !(state2.disciple.deadUntil > Date.now())) {
        for (const echo of disciple2.clones || []) drawPixelFighter(ctx, echo.x, echo.y, { ...echo, actor: echo, skin: companionVisual(state2, "ifrit", echo), disciple: true, discipleForm: discipleForm(state2), form: echo.formTimer > 0 ? companionVisual(state2, "ifrit", echo) : "human", alpha: 0.42 });
        if (disciple2.y < GROUND_Y - 2) {
          ctx.fillStyle = "rgba(0,0,0,0.28)";
          ctx.beginPath();
          ctx.ellipse(disciple2.x, GROUND_Y + 1, 8, 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        drawPixelFighter(ctx, disciple2.x, disciple2.y, {
          skin: companionVisual(state2, "ifrit", disciple2),
          level: state2.disciple.level,
          academy: state2.academy,
          disciple: true,
          form: disciple2.formTimer > 0 ? companionVisual(state2, "ifrit", disciple2) : "human",
          attackVfx: disciple2.attackVfx,
          skillId: disciple2.skillId,
          actionDuration: disciple2.actionDuration,
          discipleForm: discipleForm(state2),
          formFlash: Math.max(state2.disciple.formFlash || 0, disciple2.formFlash || 0),
          hat: "nonla",
          actor: disciple2,
          animState: disciple2.animState,
          animTime: disciple2.animTime,
          actionTime: disciple2.actionTime,
          flip: disciple2.flip,
          isDisciple: true,
          alpha: state2.disciple.fusionTimer > 0 ? 0.45 : 1
        });
      }
      if (zegion2 && state2.secondDisciple?.unlocked && !(state2.secondDisciple.deadUntil > Date.now())) {
        for (const clone of zegion2.clones) {
          {
            const key2 = companionVisual(state2, "zegion", clone);
            if (!drawCatalogSprite(ctx, clone.x, clone.y, key2, { ...clone, alpha: 0.36 })) drawTransformedSprite(ctx, clone.x, clone.y, key2, { ...clone, alpha: 0.36 });
          }
          if (clone.mistTimer > 0) this.drawZegionMist(ctx, clone, timeSec2);
        }
        {
          const skin = companionVisual(state2, "zegion", zegion2);
          if (!drawCatalogSprite(ctx, zegion2.x, zegion2.y, skin, { ...zegion2, actor: zegion2, level: state2.secondDisciple.level })) drawTransformedSprite(ctx, zegion2.x, zegion2.y, skin, { ...zegion2, actor: zegion2, level: state2.secondDisciple.level });
        }
        if (zegion2.mistTimer > 0) this.drawZegionMist(ctx, zegion2, timeSec2);
      }
      for (const c of combat2.clones) {
        drawPixelFighter(ctx, c.x, c.y, {
          level: state2.level,
          academy: state2.academy,
          hat: state2.hat,
          form: c.formTimer > 0 ? heroRace(state2).form : "human",
          race: heroRace(state2).id,
          actor: c,
          animState: c.animState || "walk",
          actionTime: c.actionTime,
          actionDuration: c.actionDuration,
          skillId: c.skillId,
          animTime: c.animT,
          flip: c.flip,
          alpha: 0.65
        });
      }
      if (player2.y < GROUND_Y - 2) {
        ctx.fillStyle = "rgba(0,0,0,0.32)";
        ctx.beginPath();
        ctx.ellipse(player2.x, GROUND_Y + 1, 10, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const g of player2.ghosts) {
        drawPaintedSkillVFX(ctx, heroSkillArt("dash", state2.heroRace), g.x, g.y - 26, { w: 50, h: 30, rotation: g.flip ? Math.PI : 0, alpha: g.alpha * 0.6 });
        drawPixelFighter(ctx, g.x, g.y, {
          race: heroRace(state2).id,
          level: state2.level,
          academy: state2.academy,
          hat: state2.hat,
          animState: "dash",
          animTime: 0,
          flip: g.flip,
          alpha: g.alpha * 0.55
        });
      }
      const mountRig = getMountRig(state2.awakenedTimer > 0 ? "none" : state2.activeMount, player2.animTime, player2.flip, player2.animState);
      const mountOffsetY = mountRig.rider.y;
      if (state2.activeMount !== "none" && state2.awakenedTimer <= 0) {
        drawHDMount(ctx, player2.x, player2.y, player2.flip, state2.activeMount, player2.animTime, { animState: player2.animState, actor: player2, flying: player2.isFlying || !player2.isGrounded });
      } else if (player2.isFlying) {
        ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
        ctx.beginPath();
        ctx.ellipse(player2.x, player2.y + 1, 11, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      alignSpriteOrigin100(ctx, player2.x + mountRig.rider.x, player2.y + mountOffsetY);
      drawPixelFighter(ctx, player2.x + mountRig.rider.x, player2.y + mountOffsetY, {
        race: heroRace(state2).id,
        form: heroForm(state2),
        formFlash: state2.heroTransformFlash,
        mounted: mountRig.mounted,
        level: state2.level,
        academy: state2.academy,
        hat: state2.hat,
        actor: player2,
        animState: player2.animState,
        animTime: player2.animTime,
        actionTime: player2.actionTime,
        skillId: player2.skillId,
        inAir: player2.isFlying || !player2.isGrounded,
        actionDuration: player2.actionDuration,
        hitFlash: player2.hitFlash,
        naturalColor: true,
        vy: player2.vy,
        landingTimer: player2.landingTimer,
        flip: player2.flip,
        upgradeLv: state2.derived.maxEquipLv,
        awakened: state2.awakenedTimer > 0,
        combo: combat2.combo
      });
      ctx.restore();
      const displayTitle = displayTitle69(state2);
      if (displayTitle) drawTitleBadge(ctx, player2.x - 28, player2.y - (state2.awakenedTimer > 0 ? 108 : 82), displayTitle);
      const rankTitle = displayTitle69(state2);
      if (rankTitle?.aura) {
        const info = rankIdentity(rankTitle), r = info.rank === 1 ? 35 : info.rank === 2 ? 29 : info.rank === 3 ? 25 : 20;
        ctx.save();
        ctx.globalAlpha = info.rank <= 3 ? 0.4 : 0.2;
        ctx.strokeStyle = info.color;
        ctx.lineWidth = info.rank === 1 ? 2 : 1;
        ctx.shadowColor = info.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.ellipse(player2.x, player2.y - 1, r, r * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      ctx.restore();
      const activePet = getActivePet(state2);
      if (activePet) {
        const key2 = activePet.uid + "_" + activePet.fx;
        if (this.petKey !== key2) {
          this.petKey = key2;
          this.petVisual = { x: player2.x - 30, y: player2.y - 23 };
        }
        const targetX = player2.x + (player2.flip ? 32 : -32), targetY = player2.y - 25;
        const blend = 1 - Math.exp(-dt * 7);
        const snap = Math.hypot(this.petVisual.x - targetX, this.petVisual.y - targetY) > 180;
        this.petVisual.x += (targetX - this.petVisual.x) * (snap ? 1 : blend);
        this.petVisual.y += (targetY - this.petVisual.y) * (snap ? 1 : blend);
        this.petVisual.flip = player2.flip;
      }
      ctx.save();
      ctx.scale(this.rasterScale, this.rasterScale);
      ctx.translate(-ox, -VIEW_OY);
      drawSmoothMagic(ctx, combat2, timeSec2, { compact: gameOption90(state2, "compactEffects"), viewLeft, viewRight });
      for (const fx of combat2.fxList) {
        const extent = Math.max(80, (fx.size || 0) / 2);
        if (fx.x < viewLeft - extent || fx.x > viewRight + extent) continue;
        const age = fx.age || 0;
        if (fx.text) {
          if (!gameOption90(state2, "damageNumbers")) continue;
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - age / 1.2);
          ctx.font = fx.crit ? "bold 8px sans-serif" : "bold 7px sans-serif";
          ctx.textAlign = "center";
          ctx.strokeStyle = "#18202c";
          ctx.lineWidth = 2;
          ctx.strokeText(fx.text, fx.x, fx.y - age * 22);
          ctx.fillStyle = fx.crit ? "#ffe27a" : "#fff3df";
          ctx.fillText(fx.text, fx.x, fx.y - age * 22);
          ctx.restore();
        } else if (fx.art === "impact") {
          if (age < 0.14) drawPaintedSkillVFX(ctx, "impact", fx.x, fx.y, { w: 14, h: 14, alpha: 1 - age / 0.14 });
        } else if (age < 0.45) drawPaintedSkillVFX(ctx, fx.art || "basic", fx.x, fx.y, { w: fx.size || 28 + age * 35, h: fx.size || 28 + age * 35, alpha: Math.max(0, 1 - age / 0.45) });
      }
      if (state2.heroTransformFlash > 0 && heroRace(state2).id === "dragon") drawPaintedSkillVFX(ctx, "awaken", player2.x, player2.y - 30, { w: 85, h: 85, rotation: timeSec2 * 0.4, alpha: Math.min(1, state2.heroTransformFlash * 1.5) });
      if (activePet && this.petVisual) {
        if (!drawPaintedPet(ctx, this.petVisual.x, this.petVisual.y, activePet, timeSec2, player2.flip)) drawHDCreature(ctx, this.petVisual.x, this.petVisual.y, petSpecies(activePet), timeSec2, { flip: player2.flip, scale: 0.85 });
      }
      ctx.restore();
      this.canvas.dataset.auraFrame = String(Math.floor(timeSec2 * 8) % 8);
      this.canvas.dataset.worldArt = "painted-v29";
      this.canvas.dataset.playerX = player2.x.toFixed(1);
      this.canvas.dataset.playerY = player2.y.toFixed(1);
      this.canvas.dataset.mount = state2.activeMount;
      this.canvas.dataset.flying = String(player2.isFlying);
      this.canvas.dataset.action = player2.animState;
      this.canvas.dataset.flightExhausted = String(!!player2.flightExhausted);
      this.canvas.dataset.grounded = String(!!player2.isGrounded);
      this.canvas.dataset.effects = String(combat2.fxList.length + combat2.projectiles.length + combat2.blackHoles.length);
      this.canvas.dataset.province = world2.province.id;
      this.canvas.dataset.form = getEvolution(state2.level).id;
      this.canvas.dataset.race = heroRace(state2).id;
      this.canvas.dataset.species = heroForm(state2);
      this.canvas.dataset.heroForm = heroForm(state2);
      this.canvas.dataset.discipleForm = discipleForm(state2);
      this.canvas.dataset.flightArt = String(dragonFlightActive(player2));
      this.canvas.dataset.ifritSkin = companionVisual(state2, "ifrit", disciple2);
      this.canvas.dataset.zegionSkin = companionVisual(state2, "zegion", zegion2);
      this.canvas.dataset.ifritY = disciple2?.y.toFixed(2) || "0";
      this.canvas.dataset.zegionY = zegion2?.y.toFixed(2) || "0";
      this.canvas.dataset.discipleCount = String(Number(!!state2.disciple?.unlocked) + Number(!!state2.secondDisciple?.unlocked));
      this.canvas.dataset.zegionState = zegion2?.animState || "none";
      this.canvas.dataset.ifritForm = disciple2?.formTimer > 0 ? "dragon" : discipleForm(state2);
      this.canvas.dataset.zegionForm = zegion2?.formTimer > 0 ? "beetle" : "humanoid";
      this.canvas.dataset.ifritClones = String(disciple2?.clones?.length || 0);
      this.canvas.dataset.zegionMist = String(zegion2?.mistTimer > 0);
      this.canvas.dataset.zegionClones = String(zegion2?.clones.length || 0);
      this.canvas.dataset.skill = player2.animState === "cast" ? player2.skillId || "none" : "none";
      this.drawCrispLabels(ox, state2, world2, player2, disciple2, zegion2);
      if (warm) this.renderBudget.sample(performance.now() - renderStarted, dt * 1e3);
      if (this.renderBudget.samples % 30 === 0) {
        this.canvas.dataset.renderMs = this.renderBudget.average.toFixed(1);
        this.canvas.dataset.rasterCap = String(this.renderBudget.cap);
      }
    }
    drawZegionMist(ctx, actor, t) {
      drawPaintedSkillVFX(ctx, "slime-blackhole", actor.x, actor.y - 12, { w: 150, h: 40, alpha: Math.min(0.2, actor.mistTimer), rotation: Math.sin(t) * 0.05 });
    }
    drawPlatform2D(ctx, plat, gndCols, accentCol) {
      const { x, y, w } = plat;
      ctx.save();
      ctx.fillStyle = "#3b364a";
      ctx.strokeStyle = "#141122";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(x, y, w, 14, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#524c66";
      ctx.fillRect(x + 3, y + 4, w - 6, 4);
      ctx.fillStyle = gndCols[2];
      ctx.beginPath();
      ctx.roundRect(x - 1, y - 1, w + 2, 5, 2.5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = accentCol;
      ctx.beginPath();
      ctx.moveTo(x + 12, y);
      ctx.lineTo(x + 15, y - 6);
      ctx.lineTo(x + 18, y);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    drawWitchHouse2D(ctx, timeSec2) {
      const hy = GROUND_Y;
      ctx.save();
      ctx.strokeStyle = "#161224";
      ctx.lineWidth = 1.4;
      ctx.fillStyle = "#5c3d2e";
      ctx.fillRect(126, hy - 48, 72, 48);
      ctx.strokeRect(126, hy - 48, 72, 48);
      ctx.fillStyle = "#992b30";
      ctx.beginPath();
      ctx.moveTo(114, hy - 46);
      ctx.quadraticCurveTo(162, hy - 74, 210, hy - 46);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.fillRect(138, hy - 34, 15, 15);
      ctx.strokeRect(138, hy - 34, 15, 15);
      ctx.fillStyle = "#331e15";
      ctx.fillRect(166, hy - 32, 18, 32);
      ctx.strokeRect(166, hy - 32, 18, 32);
      const sw = Math.sin(timeSec2 * 3) * 1.5;
      ctx.fillStyle = "#ff5e5e";
      ctx.beginPath();
      ctx.arc(120 + sw, hy - 40, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    drawFarmPlots2D(ctx, state2, timeSec2) {
      for (const pos of FARM_PLOT_POSITIONS) drawFarmAsset(ctx, pos.x, pos.y, state2.farm.plots[pos.id], timeSec2);
    }
    drawMonolith2D(ctx, state2, province, timeSec2) {
      const stoneX = teleportStoneX88(province);
      const status = getWaypointStatus(state2, province);
      if (drawWorldEffect(ctx, "stone", teleportStoneX88(province), MONOLITH_Y, timeSec2, status)) return;
      const col = status === "green" ? "#4ade80" : status === "yellow" ? "#facc15" : "#64748b";
      ctx.save();
      ctx.strokeStyle = "#161224";
      ctx.lineWidth = 1.4;
      ctx.fillStyle = "#475569";
      ctx.beginPath();
      ctx.moveTo(stoneX - 8, MONOLITH_Y);
      ctx.lineTo(stoneX - 5, MONOLITH_Y - 34);
      ctx.lineTo(stoneX, MONOLITH_Y - 40);
      ctx.lineTo(stoneX + 5, MONOLITH_Y - 34);
      ctx.lineTo(stoneX + 8, MONOLITH_Y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = col;
      ctx.shadowColor = col;
      ctx.shadowBlur = status !== "gray" ? 8 + Math.sin(timeSec2 * 4) * 3 : 0;
      ctx.fillRect(stoneX - 2.2, MONOLITH_Y - 26, 4.4, 14);
      ctx.restore();
    }
    drawMonster2D(ctx, enemy, timeSec2) {
      this.monsterRenderer.draw(ctx, enemy, timeSec2);
    }
    drawCrispLabels(ox, state2, world2, player2, disciple2, zegion2 = null) {
      if (!this.tctx) return;
      const ctx = this.tctx;
      const scaleX = 2;
      const scaleY = 2;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, this.textCanvas.width, this.textCanvas.height);
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      const drawLbl = (wx, wy, text, color, size = 13) => {
        const sx = (wx - ox) * scaleX;
        const sy = (wy - VIEW_OY) * scaleY;
        if (sx < -120 || sx > 1400) return;
        ctx.font = `700 ${size}px "Segoe UI", system-ui, sans-serif`;
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = "rgba(8, 10, 22, 0.92)";
        ctx.strokeText(text, sx, sy);
        ctx.fillStyle = color;
        ctx.fillText(text, sx, sy);
      };
      for (const direction of [-1, 1]) {
        const destination = edgeDestination(world2.province.id, direction);
        if (!destination) continue;
        const x = direction < 0 ? 112 : WORLD_W - 112, allowed = state2.level >= destination.minLevel;
        drawLbl(x, GROUND_Y - 24, `${direction < 0 ? "\u2190 " : ""}${destination.name}${direction > 0 ? " \u2192" : ""}`, allowed ? "#ffe1a3" : "#f0aaa0", 10);
        drawLbl(x, GROUND_Y - 12, allowed ? "\u0110i s\xE1t m\xE9p \u0111\u1EC3 sang map" : `C\u1EA7n Lv.${destination.minLevel}`, allowed ? "#fff3db" : "#f0aaa0", 9);
      }
      const st = getWaypointStatus(state2, world2.province);
      drawLbl(teleportStoneX88(world2.province), MONOLITH_Y - 56, "\u0110\xE1 d\u1ECBch chuy\u1EC3n \xB7 B\u1EA5m / E", "#ffe1a3", 10);
      if (world2.province.isFarm) {
        drawLbl(325, GROUND_Y + 20, "V\u01B0\u1EDDn Linh Th\u1EA3o [E]", "#86efac", 12);
        drawLbl(530, GROUND_Y - 25, "R\u01B0\u01A1ng \u0111\u1ED3 [E]", "#d7d69e", 12);
        drawLbl(1e3, GROUND_Y - (62 + (state2.farm.devilTree?.level || 1) * 10) - 12, "C\xE2y Qu\u1EF7 Lv." + (state2.farm.devilTree?.level || 1) + " [E]", "#d7d69e", 12);
        drawLbl(700, GROUND_Y - 30, "Pet gi\u1EEF v\u01B0\u1EDDn [E]", "#d7d69e", 12);
        drawLbl(1300, GROUND_Y - 58, "Chu\u1ED3ng th\xFA c\u01B0\u1EE1i [E]", "#d7d69e", 12);
      }
      this.canvas.dataset.targetArrow = "";
      for (const e of world2.enemies) {
        const sx = (e.x - ox) * scaleX;
        const sy = (e.y - VIEW_OY) * scaleY;
        if (sx < -90 || sx > 1370) continue;
        const bw = e.isBoss ? 76 : 44;
        const labelHeight = monsterLabelHeight(e);
        const barY = sy - labelHeight * scaleY;
        if (e.uid === state2.lastAttacker && e.hp > 0) {
          this.canvas.dataset.targetArrow = e.uid;
          ctx.save();
          ctx.translate(sx, barY - 47 + Math.sin(performance.now() / 180) * 3);
          const gold = ctx.createLinearGradient(-10, -20, 10, 8);
          gold.addColorStop(0, "#fff6bb");
          gold.addColorStop(0.45, "#ffd04b");
          gold.addColorStop(1, "#d98212");
          ctx.fillStyle = gold;
          ctx.strokeStyle = "#65340b";
          ctx.lineWidth = 2;
          ctx.shadowColor = "#ffc43d";
          ctx.shadowBlur = 9;
          ctx.beginPath();
          ctx.moveTo(-8, -24);
          ctx.lineTo(8, -24);
          ctx.lineTo(8, -9);
          ctx.lineTo(17, -9);
          ctx.lineTo(0, 11);
          ctx.lineTo(-17, -9);
          ctx.lineTo(-8, -9);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        }
        const pct = Math.max(0, e.hp / e.maxHp);
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(sx - bw / 2 - 1, barY - 1, bw + 2, 6);
        ctx.fillStyle = e.isBoss ? "#facc15" : "#ef4444";
        ctx.fillRect(sx - bw / 2, barY, Math.round(bw * pct), 4);
        drawLbl(e.x, e.y - labelHeight - 5, e.name + " \xB7 Lv." + (e.level || world2.province.minLevel || 1), e.isBoss ? "#fde047" : "#f8fafc", e.isBoss ? 14 : 12);
      }
      if (zegion2 && state2.secondDisciple?.unlocked && !(state2.secondDisciple.deadUntil > Date.now())) drawLbl(zegion2.x, zegion2.y - companionHeight70(state2.secondDisciple.level) - 10, `${state2.secondDisciple.name} \xB7 Lv.${state2.secondDisciple.level}`, "#b8d6d8", 12);
      if (disciple2 && state2.disciple.unlocked && !(state2.disciple.deadUntil > Date.now())) {
        drawLbl(disciple2.x, disciple2.y - companionHeight70(state2.disciple.level) - 10, state2.disciple.name + " \xB7 Lv." + state2.disciple.level + (discipleForm(state2) === "rage" ? " \xB7 Cu\u1ED3ng n\u1ED9" : ""), discipleForm(state2) === "rage" ? "#ffb668" : "#6ee7b7", 12);
      }
      const mountRig = getMountRig(state2.awakenedTimer > 0 ? "none" : state2.activeMount, player2.animTime, player2.flip, player2.animState);
      const mountOffsetY = mountRig.rider.y;
      const title = displayTitle69(state2);
      if (title) drawLbl(player2.x, player2.y + mountOffsetY - (state2.awakenedTimer > 0 ? 108 : 82), title.name, title.aura ? rankIdentity(title).color : "#f4d476", 10);
      drawLbl(player2.x, player2.y + mountOffsetY - (state2.awakenedTimer > 0 ? heroRace(state2).id === "slime" ? 48 : 90 : 65), `${state2.playerName} (Lv.${state2.level})`, state2.awakenedTimer > 0 ? "#fde047" : "#ffffff", 13);
      ctx.restore();
    }
  };

  // js/hudMeters105.js
  function meterRatio105(value, max) {
    return Number.isFinite(value) && Number.isFinite(max) && max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  }
  function updateMeter105(id, value, max) {
    const e = document.getElementById(id);
    if (!e) return;
    const safeMax = Number.isFinite(max) && max > 0 ? max : 0, safeValue = Number.isFinite(value) ? Math.max(0, Math.min(safeMax, value)) : 0, ratio = meterRatio105(safeValue, safeMax), pct = ratio * 100;
    e.style.width = "100%";
    e.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    e.dataset.ratio105 = String(ratio);
    e.parentElement.setAttribute("role", "progressbar");
    e.parentElement.setAttribute("aria-valuemin", "0");
    e.parentElement.setAttribute("aria-valuemax", String(safeMax));
    e.parentElement.setAttribute("aria-valuenow", String(safeValue));
  }
  function vitalText105(value, max, hp = false) {
    if (!Number.isFinite(max) || max <= 0) return "0 / 0";
    const ceiling = Number.isFinite(max) && max > 0 ? Math.ceil(max) : 0, ratio = meterRatio105(value, max), current = ratio === 1 ? ceiling : Number.isFinite(value) ? Math.max(hp && value > 0 ? 1 : 0, Math.floor(Math.min(max || 0, value))) : 0;
    return `${current.toLocaleString("vi-VN")} / ${ceiling.toLocaleString("vi-VN")}`;
  }

  // js/hudUtilities102.js
  function compactCurrency102(value) {
    const n = Math.max(0, Math.floor(Number(value) || 0));
    if (n < 1e4) return n.toLocaleString("vi-VN");
    const units = [[1e15, "Q"], [1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
    let index = units.findIndex(([v]) => n >= v);
    if (index < 0) index = units.length - 1;
    let [scale, suffix] = units[index], amount = n / scale;
    if (amount >= 999.5 && index > 0) {
      [scale, suffix] = units[index - 1];
      amount = n / scale;
    }
    return amount.toLocaleString("vi-VN", { maximumFractionDigits: amount < 10 ? 2 : amount < 100 ? 1 : 0 }) + suffix;
  }
  function updateCurrency102(id, value, label) {
    const e = document.getElementById(id);
    if (!e) return;
    const short = compactCurrency102(value), full = Math.max(0, Math.floor(Number(value) || 0)).toLocaleString("vi-VN");
    if (e.textContent !== short) e.textContent = short;
    e.title = label + ": " + full;
    e.parentElement.title = e.title;
    e.parentElement.setAttribute("aria-label", e.title);
  }

  // js/questJournal102.js
  var ALL_QUESTS102 = [...STARTER_QUESTS, ...PROVINCE_QUESTS96];
  var esc2 = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function renderQuestJournal102(ui2, body, s, world2) {
    const q = currentQuest(s), claims = new Set(s.questClaims || []), filter = ui2.questFilter102 || "all";
    const status = (t) => claims.has(t.id) ? "done" : s.acceptedQuestId === t.id ? "active" : s.level < (t.minLevel || 1) ? "locked" : "waiting";
    const labels = { done: "\u0110\xE3 ho\xE0n th\xE0nh", active: "\u0110ang th\u1EF1c hi\u1EC7n", locked: "Ch\u01B0a \u0111\u1EE7 c\u1EA5p", waiting: "Ch\u01B0a nh\u1EADn" };
    const list = ALL_QUESTS102.filter((t) => filter === "all" || status(t) === filter);
    body.innerHTML = `<section class="quest102-journal"><header><h3>T\u1ED5ng h\u1EE3p nhi\u1EC7m v\u1EE5</h3><p>${claims.size}/${ALL_QUESTS102.length} \u0111\xE3 ho\xE0n th\xE0nh \xB7 ${s.acceptedQuestId ? "1 \u0111ang th\u1EF1c hi\u1EC7n" : "Ch\u01B0a nh\u1EADn nhi\u1EC7m v\u1EE5"}</p></header>${q ? `<section class="quest102-current"><b>${esc2(q.name)}</b><p>${esc2(q.hint)}</p><p>Ti\u1EBFn \u0111\u1ED9: ${q.progress}/${q.goal} \xB7 Th\u01B0\u1EDFng ${q.xp.toLocaleString("vi-VN")} EXP</p><button class="btn-sm primary" id="quest102-accept" ${q.locked || s.acceptedQuestId === q.id ? "disabled" : ""}>${s.acceptedQuestId === q.id ? "\u0110ang th\u1EF1c hi\u1EC7n" : q.locked ? "C\u1EA7n Lv." + q.minLevel : "Nh\u1EADn nhi\u1EC7m v\u1EE5 hi\u1EC7n t\u1EA1i"}</button></section>` : ""}<label class="quest102-filter">Hi\u1EC3n th\u1ECB<select id="quest102-filter">${[["all", "T\u1EA5t c\u1EA3"], ["active", "\u0110ang th\u1EF1c hi\u1EC7n"], ["waiting", "Ch\u01B0a nh\u1EADn"], ["done", "\u0110\xE3 ho\xE0n th\xE0nh"], ["locked", "Ch\u01B0a \u0111\u1EE7 c\u1EA5p"]].map(([id, name]) => `<option value="${id}" ${id === filter ? "selected" : ""}>${name}</option>`).join("")}</select></label><div class="quest102-list">${list.map((t) => `<article data-quest102="${esc2(t.id)}"><div><b>${esc2(t.name)}</b><small>${esc2(t.landmark || "H\u01B0\u1EDBng d\u1EABn kh\u1EDFi \u0111\u1EA7u")} \xB7 Lv.${t.minLevel || 1}</small><p>${esc2(t.hint)}</p></div><strong data-status="${status(t)}">${labels[status(t)]}</strong></article>`).join("") || "<p>Kh\xF4ng c\xF3 nhi\u1EC7m v\u1EE5 trong nh\xF3m n\xE0y.</p>"}</div></section>`;
    body.querySelector("#quest102-filter").onchange = (e) => {
      ui2.questFilter102 = e.target.value;
      ui2.renderModal(s, world2);
    };
    body.querySelector("#quest102-accept")?.addEventListener("click", () => {
      const accepted = acceptQuest(s);
      if (accepted) {
        addLog(s, "\u0110\xE3 nh\u1EADn nhi\u1EC7m v\u1EE5: " + accepted.name);
        saveState(s);
        ui2.renderModal(s, world2);
      }
    });
  }

  // js/minimap101.js
  var radarImages101 = /* @__PURE__ */ new Map();
  var radarThumbs101 = /* @__PURE__ */ new WeakMap();
  var RADAR_COLORS101 = Object.freeze({ player: "#63ff91", enemy: "#ff5959", boss: "#d98aff", npc: "#ffd568" });
  function radarMarkers101(world2, player2) {
    return [
      ...villagersFor(world2).map((n) => ({ kind: "npc", x: n.x, y: n.y })),
      ...(world2.enemies || []).filter((e) => e.hp > 0).map((e) => ({ kind: e.isBoss ? "boss" : "enemy", x: e.x, y: e.y })),
      { kind: "player", x: player2.x, y: player2.y }
    ].filter((m) => Number.isFinite(m.x) && Number.isFinite(m.y));
  }
  function drawRadar101(cv, world2, player2) {
    const rect = cv.getBoundingClientRect(), W = Math.max(1, rect.width), H = Math.max(1, rect.height), dpr = Math.min(3, globalThis.devicePixelRatio || 1), pw = Math.ceil(W * dpr), ph = Math.ceil(H * dpr);
    if (cv.width !== pw) cv.width = pw;
    if (cv.height !== ph) cv.height = ph;
    const c = cv.getContext("2d");
    c.setTransform(pw / W, 0, 0, ph / H, 0, 0);
    c.clearRect(0, 0, W, H);
    c.fillStyle = "#211b14";
    c.fillRect(0, 0, W, H);
    const scene = VIETNAM_SCENES[world2.province.id] || "hanoi";
    let image = radarImages101.get(scene);
    if (!image) {
      image = new Image();
      image.decoding = "async";
      image.src = "assets/painted/vietnam-" + scene + ".jpg";
      radarImages101.set(scene, image);
    }
    if (image.complete && image.naturalWidth) {
      const key2 = scene + ":" + pw + ":" + ph;
      let cached = radarThumbs101.get(cv);
      if (cached?.key !== key2) {
        const thumb = document.createElement("canvas");
        thumb.width = pw;
        thumb.height = ph;
        const sourceH = Math.min(image.naturalHeight, image.naturalWidth * H / W);
        thumb.getContext("2d").drawImage(image, 0, (image.naturalHeight - sourceH) / 2, image.naturalWidth, sourceH, 0, 0, pw, ph);
        cached = { key: key2, thumb };
        radarThumbs101.set(cv, cached);
      }
      c.drawImage(cached.thumb, 0, 0, W, H);
      c.fillStyle = "#100c0873";
      c.fillRect(0, 0, W, H);
    }
    const header = Math.min(17, H * 0.4), pad = 4, sx = (x) => pad + Math.max(0, Math.min(WORLD_W, x)) / WORLD_W * (W - pad * 2), sy = (y) => header + pad + Math.max(0, Math.min(WORLD_H, y)) / WORLD_H * Math.max(1, H - header - pad * 2);
    c.strokeStyle = "#a58d5866";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(pad, sy(GROUND_Y) + 2);
    c.lineTo(W - pad, sy(GROUND_Y) + 2);
    c.stroke();
    c.strokeStyle = "#c6b18388";
    for (const p of PLATFORMS) {
      c.beginPath();
      c.moveTo(sx(p.x), sy(p.y) + 2);
      c.lineTo(sx(p.x + p.w), sy(p.y) + 2);
      c.stroke();
    }
    const markers = radarMarkers101(world2, player2);
    for (const m of markers) {
      const x = sx(m.x), y = sy(m.y), r = m.kind === "player" ? 3 : m.kind === "boss" ? 3 : 2.3;
      c.fillStyle = RADAR_COLORS101[m.kind];
      c.strokeStyle = "#100d09";
      c.lineWidth = 1.2;
      c.beginPath();
      if (m.kind === "player") {
        c.moveTo(x, y - r - 1);
        c.lineTo(x + r + 1, y + r);
        c.lineTo(x - r - 1, y + r);
        c.closePath();
      } else c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
    cv.dataset.markerCount = String(markers.length);
    cv.dataset.playerMapX = sx(player2.x).toFixed(2);
    cv.setAttribute("role", "img");
    cv.setAttribute("aria-label", `B\u1EA3n \u0111\u1ED3 nh\u1ECF ${world2.province.name}: b\u1EA1n m\xE0u xanh l\xE1, ${markers.filter((m) => m.kind === "enemy").length} qu\xE1i \u0111\u1ECF, ${markers.filter((m) => m.kind === "boss").length} boss t\xEDm, NPC v\xE0ng.`);
  }

  // assets/painted/item91-geometry.js
  var item91_geometry_default = { "devil-fruit.png": [512, 512, 126, 98, 391, 420], "equip-hat.png": [256, 256, 16, 20, 240, 235], "equip-ring.png": [256, 256, 23, 16, 233, 240], "equip-robe.png": [256, 256, 32, 16, 223, 240], "equip-staff.png": [256, 256, 37, 16, 218, 240], "item-disciple-ticket.png": [1536, 1024, 245, 196, 1297, 872], "item-herbs.png": [512, 512, 121, 100, 414, 417], "item-mount-feed.png": [1254, 1254, 212, 182, 1039, 1100], "item-pet-food.png": [1254, 1254, 301, 227, 927, 1030], "item-seeds.png": [512, 512, 141, 118, 361, 395], "item-xp-scroll.png": [512, 512, 103, 120, 411, 388], "loot-coin.png": [160, 160, 23, 19, 143, 143], "loot-diamond.png": [256, 256, 16, 32, 240, 224], "loot-gold.png": [256, 256, 24, 16, 231, 240], "loot-hp.png": [256, 256, 48, 16, 208, 240], "loot-mp.png": [256, 256, 48, 16, 208, 240], "loot-xp.png": [256, 256, 57, 16, 198, 240], "material86-herb-hoa_bang.png": [256, 256, 26, 25, 229, 228], "material86-herb-huyet_nguyet.png": [256, 256, 40, 27, 215, 230], "material86-herb-nam_tim.png": [256, 256, 35, 27, 221, 229], "material86-seed-hoa_bang.png": [256, 256, 37, 26, 218, 229], "material86-seed-huyet_nguyet.png": [256, 256, 27, 27, 228, 229], "material86-seed-nam_tim.png": [256, 256, 30, 26, 225, 229], "material86-stone-1.png": [256, 256, 55, 28, 201, 228], "material86-stone-2.png": [256, 256, 54, 27, 201, 229], "material86-stone-3.png": [256, 256, 46, 27, 210, 229], "material86-stone-4.png": [256, 256, 56, 27, 200, 230], "material86-stone-5.png": [256, 256, 50, 27, 206, 230], "material86-stone-6.png": [256, 256, 46, 26, 210, 229], "material86-stone-7.png": [256, 256, 35, 26, 220, 230], "material86-stone-8.png": [256, 256, 20, 42, 229, 212], "material86-stone-9.png": [256, 256, 39, 22, 217, 234], "equip-boots.png": [256, 256, 30, 22, 229, 232], "equip-amulet.png": [256, 256, 54, 27, 212, 237] };

  // js/itemGeometry91.js
  function iconBox91(name, w, h) {
    const g = item91_geometry_default[name];
    if (!g) return null;
    const [sw, sh, l, t, r, b] = g, scale = 0.9 * Math.min(w / (r - l), h / (b - t));
    return { width: sw * scale, height: sh * scale, left: (w - (r - l) * scale) / 2 - l * scale, top: (h - (b - t) * scale) / 2 - t * scale };
  }
  function normalizeItemIcons91(root) {
    for (const im of root.querySelectorAll("img")) {
      const name = im.getAttribute("src")?.split("/").pop()?.split("?")[0];
      if (!item91_geometry_default[name] || im.dataset.registered91 === name) continue;
      let box = im.closest(".item91-art");
      if (!box) {
        const style = getComputedStyle(im), w = parseFloat(style.width) || 48, h = parseFloat(style.height) || 48;
        box = document.createElement("span");
        box.className = "item91-art";
        box.style.width = w + "px";
        box.style.height = h + "px";
        im.before(box);
        box.append(im);
      }
      const r = iconBox91(name, parseFloat(getComputedStyle(box).width), parseFloat(getComputedStyle(box).height));
      for (const [k, v] of Object.entries(r)) im.style.setProperty(k, v + "px", "important");
      im.dataset.registered91 = name;
    }
  }

  // js/landmarkArtwork96.js
  var LANDMARK_IDS96 = ["hanoi", "haiphong", "bacninh", "hungyen", "quangninh", "ninhbinh", "phutho", "thainguyen", "tuyenquang", "langson", "caobang", "laocai", "sonla", "dienbien", "laichau", "thanhhoa", "nghean", "hatinh", "quangtri", "hue", "danang", "quangngai", "gialai", "daklak", "khanhhoa", "lamdong", "dongnai", "tayninh", "hcm", "dongthap", "vinhlong", "cantho", "angiang", "camau"];
  function landmarkArtwork96(id) {
    const i = LANDMARK_IDS96.indexOf(id);
    return i < 0 ? "" : `<span class="landmark96-art" aria-hidden="true" style="background-position:${i % 6 * 20}% ${Math.floor(i / 6) * 20}%"></span>`;
  }

  // js/mapView.js
  function mapPins(provinces) {
    const pins = provinces.map((p) => ({ id: p.id, x: p.x, y: p.y, ax: p.x, ay: p.y }));
    for (let pass = 0; pass < 140; pass++) {
      for (let i = 0; i < pins.length; i++) for (let j = i + 1; j < pins.length; j++) {
        const a = pins[i], b = pins[j], dx = b.x - a.x, dy = (b.y - a.y) * 1.25;
        const d = Math.hypot(dx, dy) || 0.01, min = 5.3;
        if (d < min) {
          const f = (min - d) / d * 0.35, ux = d === 0.01 ? 0.5 : dx, uy = d === 0.01 ? 0.5 : dy;
          a.x -= ux * f;
          a.y -= uy * f / 1.25;
          b.x += ux * f;
          b.y += uy * f / 1.25;
        }
      }
      for (const p of pins) {
        p.x += (p.ax - p.x) * 0.012;
        p.y += (p.ay - p.y) * 0.012;
        p.x = Math.max(6, Math.min(93, p.x));
        p.y = Math.max(5, Math.min(94, p.y));
      }
    }
    return pins;
  }
  function renderProvinceMap(provinces, state2, current, status) {
    const pins = mapPins(provinces);
    return `<img class="painted-world-atlas" src="assets/painted/world-atlas-v58.png" alt="B\u1EA3n \u0111\u1ED3 h\xE0nh tr\xECnh Vi\u1EC7t Nam v\u1EBD tay"><svg class="vn-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  ${pins.map((p) => `<line x1="${p.ax}" y1="${p.ay}" x2="${p.x}" y2="${p.y}" stroke="#8bb3b0" stroke-width=".16"/><circle cx="${p.ax}" cy="${p.ay}" r=".35" fill="#c1d0ba"/>`).join("")}
  <text x="80" y="43" fill="#7ea3ae" font-size="2.7" text-anchor="middle">BI\u1EC2N \u0110\xD4NG</text>
  </svg>
  ${provinces.map((p, i) => {
      const pin = pins[i], st = status(state2, p);
      return `<button class="map-node ${st} ${p.id === current.id ? "current" : ""}" style="left:${pin.x}%;top:${pin.y}%" data-prov="${p.id}" aria-label="${p.name}, c\u1EA5p ${p.minLevel}" title="${i + 1}. ${p.name}  -  Lv.${p.minLevel}  -  ${p.landmark}"><span class="node-dot">${i + 1}</span><span class="node-lbl">${p.name}</span></button>`;
    }).join("")}
  <div class="map-caption">34 \u0111i\u1EC3m \u0111\u1EBFn  -  B\u1EA5m s\u1ED1 \u0111\u1EC3 ch\u1ECDn<br><small>S\u01A1 \u0111\u1ED3 h\xE0nh tr\xECnh, kh\xF4ng th\u1EC3 hi\u1EC7n ranh gi\u1EDBi t\u1EC9nh</small></div>`;
  }

  // js/mapPanel88.js
  function renderTeleportMap88(ui2, body, s, world2) {
    const current = world2.province, selected = current, allowed = teleportDestination88(s, selected.id), saved = getProvince(respawnPoint(s).provinceId), alreadySaved = s.respawnPoint?.kind === "stone" && s.respawnPoint.provinceId === current.id;
    body.innerHTML = `<div class="map88-panel"><header><h3>\u0110\xE1 d\u1ECBch chuy\u1EC3n \xB7 ${current.name}</h3><p>B\u1EA5m tr\u1EF1c ti\u1EBFp t\xEAn t\u1EC9nh ho\u1EB7c ch\u1EA5m tr\xEAn b\u1EA3n \u0111\u1ED3 \u0111\u1EC3 d\u1ECBch chuy\u1EC3n n\u1EBFu \u0111\u1EE7 c\u1EA5p. L\u01B0u map hi\u1EC7n t\u1EA1i \u0111\u1EC3 h\u1ED3i sinh t\u1EA1i \u0111\xE1 khi b\u1ECB h\u1EA1.</p></header><section class="map88-current"><div><b>\u0110i\u1EC3m h\u1ED3i sinh: ${saved.name}</b><small>${s.respawnPoint?.kind === "stone" ? "T\u1EA1i \u0111\xE1 d\u1ECBch chuy\u1EC3n" : "T\u1EA1i tr\u01B0\u1EDFng l\xE0ng"}</small><p>B\u1EA1n \u0111ang \u1EDF ${current.name} \xB7 Lv.${s.level}</p></div><button class="btn-sm" id="map88-save" ${alreadySaved ? "disabled" : ""}>${alreadySaved ? "\u0110\xE3 l\u01B0u map n\xE0y" : "L\u01B0u map hi\u1EC7n t\u1EA1i"}</button></section><div class="map88-selection">${landmarkArtwork96(selected.id)}<div><b>${selected.name}</b><p class="landmark96-caption">${selected.landmark || "Trang tr\u1EA1i linh th\u1EA3o"}</p><p>C\u1EA5p y\xEAu c\u1EA7u: Lv.${selected.minLevel}${selected.id === current.id ? " \xB7 \u0110ang \u1EDF \u0111\xE2y" : allowed ? " \xB7 C\xF3 th\u1EC3 d\u1ECBch chuy\u1EC3n" : " \xB7 Ch\u01B0a \u0111\u1EE7 c\u1EA5p"}</p></div></div><p role="status" id="map88-notice"></p><div class="map-legend"><span>Xanh: \u0111\xE3 gh\xE9 \xB7 V\xE0ng: \u0111\u1EE7 c\u1EA5p, ch\u01B0a gh\xE9 \xB7 X\xE1m: ch\u01B0a \u0111\u1EE7 c\u1EA5p</span></div><button class="btn-sm" data-prov="trangtrai">Trang Tr\u1EA1i Linh Th\u1EA3o \xB7 Lv.1</button><div class="map-layout"><div class="vn-map-board">${renderProvinceMap(PROVINCES, s, current, getWaypointStatus)}</div><div class="region-list">${REGIONS.map((r) => `<div class="reg-block"><h4 class="reg-title">${r.name}</h4><div class="reg-provs">${PROVINCES.filter((p) => p.regionId === r.id).map((p) => `<button class="prov-row ${getWaypointStatus(s, p)} ${selected.id === p.id ? "current" : ""}" data-prov="${p.id}" aria-pressed="${selected.id === p.id}"><span>${p.name}</span><small>Lv.${p.minLevel}${s.visitedProvinces.includes(p.id) ? " \xB7 \u0110\xE3 gh\xE9" : ""}</small></button>`).join("")}</div></div>`).join("")}</div></div></div>`;
    body.querySelector("#map88-notice").textContent = ui2.mapNotice88 || "";
    body.querySelectorAll("[data-prov]").forEach((b) => b.onclick = () => {
      const destination = getProvince(b.dataset.prov);
      if (destination.id === current.id) {
        body.querySelector("#map88-notice").textContent = "B\u1EA1n \u0111ang \u1EDF " + current.name + ".";
        return;
      }
      if (!teleportDestination88(s, destination.id)) {
        body.querySelector("#map88-notice").textContent = "C\u1EA7n Lv." + destination.minLevel + " \u0111\u1EC3 \u0111\u1EBFn " + destination.name + ".";
        body.querySelector("#map88-notice").scrollIntoView({ block: "nearest" });
        return;
      }
      if (ui2.cb.travelToProvince(destination.id, true) !== false) {
        addLog(s, "D\u1ECBch chuy\u1EC3n t\u1EDBi " + destination.name);
        ui2.closeModal();
      }
    });
    body.querySelector("#map88-save").onclick = () => {
      if (saveStoneRespawn88(s, current.id)) {
        ui2.mapNotice88 = "\u0110\xE3 l\u01B0u \u0111i\u1EC3m h\u1ED3i sinh t\u1EA1i \u0111\xE1 d\u1ECBch chuy\u1EC3n c\u1EE7a " + current.name;
        saveState(s);
        ui2.renderModal(s, world2);
      }
    };
  }

  // js/companionArtwork87.js
  function companionSkillArtwork87(state2, kind, id) {
    if (id === "transform") return `party87-transform-${selectedCompanion(state2, kind).id}.png`;
    return `party87-${["basic", "fireball", "icelance", "lightning", "mist", "clones"].includes(id) ? id : "basic"}.png`;
  }

  // js/companionShop.js
  var TICKET_PRICES = { exchange: 1200, skill: 800, exchangeSkill: 1e3 };
  function buyTicket(state2, type) {
    const cost = TICKET_PRICES[type];
    if (!cost || state2.gold < cost) return false;
    state2.gold -= cost;
    state2.companionTickets ??= {};
    state2.companionTickets[type] = (state2.companionTickets[type] || 0) + 1;
    return true;
  }
  function useExchangeTicket(state2, id, kind) {
    if (!(state2.companionTickets?.exchange > 0)) return false;
    if (!equipCompanion(state2, id, kind)) return false;
    state2.companionTickets.exchange--;
    return true;
  }
  function useSkillTicket(state2, kind, id) {
    if (!(state2.companionTickets?.skill > 0) || !unlockedCompanionSkills(state2, kind).some((s) => s.id === id)) return false;
    const r = masteryRecord(state2, kind, id);
    if (r.level >= 9) return false;
    state2.companionTickets.skill--;
    trainSkill(state2, kind, id, 30);
    return true;
  }
  function exchangeRangedSkill(state2, kind, id) {
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    if (!d?.unlocked || d.level < 6 || !["fireball", "icelance", "lightning"].includes(id) || (d.rangedSkill || companionSkillCatalog(state2, kind).find((k) => k.level === 6)?.id) === id || !(state2.companionTickets?.exchangeSkill > 0)) return false;
    d.rangedSkill = id;
    state2.companionTickets.exchangeSkill--;
    return true;
  }

  // js/companionShopPanel87.js
  var names3 = { exchange: "V\xE9 \u0111\u1ED5i \u0111\u1EC7 t\u1EED", skill: "V\xE9 luy\u1EC7n k\u1EF9 n\u0103ng", exchangeSkill: "V\xE9 \u0111\u1ED5i ch\u01B0\u1EDFng" };
  function renderCompanionShop87(ui2, body, s, world2) {
    ensureCompanionProgression(s);
    ensureCollection(s);
    const tickets = s.companionTickets || {}, owned = Object.values(COMPANION_CATALOG).filter((e) => s.companionRoster[e.id]?.owned), notice = ui2.companionNotice87;
    const finish2 = (ok, message) => {
      ui2.companionNotice87 = { message, error: !ok };
      addLog(s, message);
      saveState(s);
      ui2.renderModal(s, world2);
    };
    body.innerHTML = `<div class="companion-shop87"><nav class="shop87-nav"><button class="btn-sm" id="shop87-profile">H\u1ED3 s\u01A1 \u0111\u1EC7 t\u1EED</button><button class="btn-sm" id="hunt-recruit-boss">T\xECm Vex \u2192 Super Vex</button></nav><div class="shop87-hunt"><img src="assets/painted/feature93-recruit.png" alt=""><p><b>Nh\u1EADn \u0111\u1EC7 t\u1EED qua s\u0103n boss</b><br>H\u1EA1 Vex r\u1ED3i Super Vex c\xF9ng s\u1ED1. V\xE9 b\xEAn d\u01B0\u1EDBi d\xF9ng \u0111\u1EC3 \u0111\u1ED5i \u0111\u1ED9i v\xE0 hu\u1EA5n luy\u1EC7n; mua v\xE9 ch\u01B0a s\u1EED d\u1EE5ng v\xE9.</p></div><p class="shop87-notice" role="status" aria-live="polite" data-error="${Boolean(notice?.error)}"></p>
 <section><h3>1. Mua v\xE9</h3><div class="shop87-tickets">${Object.entries(TICKET_PRICES).map(([id, cost]) => `<article><img src="assets/painted/ticket87-${id}.png" alt=""><h4>${names3[id]}</h4><p>${cost.toLocaleString("vi-VN")} v\xE0ng \xB7 \u0110ang c\xF3 <b data-ticket-stock="${id}">${tickets[id] || 0}</b></p><button class="btn-sm" data-ticket="${id}" ${s.gold < cost ? "disabled" : ""}>Mua 1 v\xE9</button></article>`).join("")}</div></section>
 <section><h3>2. \u0110\u1ED5i \u0111\u1ED9i</h3><p>Ch\u1ECDn \u0111\u1EC7 t\u1EED \u0111\xE3 s\u1EDF h\u1EEFu v\xE0 \xF4 mu\u1ED1n x\u1EBFp v\xE0o. M\u1ED7i l\u1EA7n \u0111\u1ED5i d\xF9ng 1 v\xE9; gi\u1EEF c\u1EA5p, XP v\xE0 trang b\u1ECB. M\u1ED9t \u0111\u1EC7 t\u1EED ch\u1EC9 \u1EDF m\u1ED9t \xF4.</p><div class="shop87-roster">${owned.map((e) => `<article><b>${e.name} \xB7 Lv.${s.companionRoster[e.id].level}</b><div class="shop87-actions">${["ifrit", "zegion"].map((kind, i) => {
      const current = kind === "ifrit" ? s.disciple : s.secondDisciple, other = kind === "ifrit" ? s.secondDisciple : s.disciple, selected = current.unlocked && current.characterId === e.id, blocked = other.unlocked && other.characterId === e.id;
      return `<button class="btn-sm" data-roster="${e.id}" data-slot="${kind}" ${!tickets.exchange || selected || blocked ? "disabled" : ""}>${selected ? "\u0110ang \u1EDF \xF4 " + (i + 1) : blocked ? "\u0110ang \u1EDF \xF4 kh\xE1c" : "\u0110\u1ED5i v\xE0o \xF4 " + (i + 1)}</button>`;
    }).join("")}</div></article>`).join("") || "<p>Ch\u01B0a c\xF3 \u0111\u1EC7 t\u1EED. S\u0103n Vex \u0111\u1EC3 m\u1EDF b\u1ED9 s\u01B0u t\u1EADp.</p>"}</div></section>
 <section><h3>3. Hu\u1EA5n luy\u1EC7n</h3><div class="shop87-training">${["ifrit", "zegion"].map((kind, i) => {
      const d = kind === "ifrit" ? s.disciple : s.secondDisciple, available = unlockedCompanionSkills(s, kind).filter((k) => masteryRecord(s, kind, k.id).level < 9), current = companionSkillCatalog(s, kind).find((k) => k.level === 6)?.id, canSwap = d.unlocked && d.level >= 6;
      return `<article><h4>\xD4 ${i + 1} \xB7 ${d.unlocked ? COMPANION_CATALOG[d.characterId]?.name || d.name : "Ch\u01B0a c\xF3 \u0111\u1EC7 t\u1EED"}</h4><label>Luy\u1EC7n k\u1EF9 n\u0103ng \xB7 +30 XP luy\u1EC7n<select id="train-${kind}" ${!available.length ? "disabled" : ""}>${available.map((k) => `<option value="${k.id}">${k.name} \xB7 Luy\u1EC7n Lv.${masteryRecord(s, kind, k.id).level}/9</option>`).join("") || "<option>Ch\u01B0a c\xF3 k\u1EF9 n\u0103ng c\xF3 th\u1EC3 luy\u1EC7n</option>"}</select></label><button class="btn-sm" data-train="${kind}" ${!available.length || !tickets.skill ? "disabled" : ""}>D\xF9ng 1 v\xE9 luy\u1EC7n</button><label>\u0110\u1ED5i ch\u01B0\u1EDFng \xB7 m\u1EDF \u1EDF Lv.6<select id="swap-${kind}" ${!canSwap ? "disabled" : ""}>${[["fireball", "Ch\u01B0\u1EDFng l\u1EEDa"], ["icelance", "B\u0103ng ti\u1EC5n"], ["lightning", "Ch\u01B0\u1EDFng s\u1EA5m"]].filter(([id]) => id !== current).map(([id, name]) => `<option value="${id}">${name}</option>`).join("")}</select></label><button class="btn-sm" data-swap-skill="${kind}" ${!canSwap || !tickets.exchangeSkill ? "disabled" : ""}>D\xF9ng 1 v\xE9 \u0111\u1ED5i ch\u01B0\u1EDFng</button></article>`;
    }).join("")}</div></section></div>`;
    body.querySelector(".shop87-notice").textContent = notice?.message || "Mua v\xE9 \u1EDF m\u1EE5c 1, r\u1ED3i d\xF9ng v\xE9 t\u1EA1i m\u1EE5c 2 ho\u1EB7c 3.";
    body.querySelector("#shop87-profile").onclick = () => ui2.openModal("disciple", s, world2);
    body.querySelector("#hunt-recruit-boss").onclick = () => window.dispatchEvent(new CustomEvent("hunt-recruit-boss"));
    body.querySelectorAll("[data-ticket]").forEach((b) => b.onclick = () => {
      const ok = buyTicket(s, b.dataset.ticket);
      finish2(ok, ok ? "\u0110\xE3 mua 1 " + names3[b.dataset.ticket] + ". V\xE9 ch\u01B0a b\u1ECB s\u1EED d\u1EE5ng." : "Kh\xF4ng \u0111\u1EE7 v\xE0ng mua v\xE9.");
    });
    body.querySelectorAll("[data-roster]").forEach((b) => b.onclick = () => {
      const ok = useExchangeTicket(s, b.dataset.roster, b.dataset.slot);
      if (ok) window.dispatchEvent(new CustomEvent("party-changed"));
      finish2(ok, ok ? "\u0110\xE3 \u0111\u1ED5i \u0111\u1ED9i, gi\u1EEF nguy\xEAn c\u1EA5p v\xE0 trang b\u1ECB." : "C\u1EA7n v\xE9 \u0111\u1ED5i v\xE0 m\u1ED9t \u0111\u1EC7 t\u1EED ch\u01B0a \u1EDF \xF4 c\xF2n l\u1EA1i.");
    });
    body.querySelectorAll("[data-train]").forEach((b) => b.onclick = () => {
      const kind = b.dataset.train, ok = useSkillTicket(s, kind, body.querySelector("#train-" + kind).value);
      finish2(ok, ok ? "\u0110\xE3 d\xF9ng 1 v\xE9, t\u0103ng 30 XP luy\u1EC7n k\u1EF9 n\u0103ng." : "C\u1EA7n v\xE9 luy\u1EC7n v\xE0 k\u1EF9 n\u0103ng \u0111\xE3 m\u1EDF, ch\u01B0a \u0111\u1EA1t Lv.9.");
    });
    body.querySelectorAll("[data-swap-skill]").forEach((b) => b.onclick = () => {
      const kind = b.dataset.swapSkill, ok = exchangeRangedSkill(s, kind, body.querySelector("#swap-" + kind).value);
      finish2(ok, ok ? "\u0110\xE3 d\xF9ng 1 v\xE9 \u0111\u1ED5i sang ch\u01B0\u1EDFng m\u1EDBi." : "C\u1EA7n \u0111\u1EC7 t\u1EED Lv.6, v\xE9 \u0111\u1ED5i ch\u01B0\u1EDFng v\xE0 ch\u1ECDn ch\u01B0\u1EDFng kh\xE1c.");
    });
  }

  // js/equipmentPanel.js
  var esc3 = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function renderEquipmentForge(ui2, body, s, world2) {
    const gear = allGear(s), refresh = () => ui2.renderModal(s, world2), finish2 = (message) => {
      recalcVitality(s, false);
      if (message) addLog(s, message);
      saveState(s);
      refresh();
    };
    ui2.forgeItem ??= "base:staff";
    if (!ui2.forgeItem.startsWith("base:") && !gear.some((g) => g.uid === ui2.forgeItem)) ui2.forgeItem = "base:staff";
    ui2.stoneTier ??= 1;
    const q = enhancementQuote(s, ui2.forgeItem, ui2.stoneTier);
    ui2.fuseMain = gear.some((g) => g.uid === ui2.fuseMain) ? ui2.fuseMain : gear[0]?.uid;
    const main = gear.find((g) => g.uid === ui2.fuseMain), mats = s.gearBag.filter((g) => g.uid !== main?.uid && g.enhance === 0 && g.slot === main?.slot && g.rarity === main?.rarity);
    ui2.gearMaterials = (ui2.gearMaterials || []).filter((uid) => mats.some((g) => g.uid === uid)).slice(0, 2);
    body.innerHTML = `<div class="forge62"><nav><button class="btn-sm" id="quick-equip62">M\u1EB7c nhanh \u0111\u1ED3 m\u1EA1nh nh\u1EA5t</button><button class="btn-sm" id="quick-gear-fuse62">Dung h\u1EE3p nhanh 1 l\u01B0\u1EE3t</button></nav><p>Tr\u1EAFng \u2192 L\u1EE5c \u2192 Lam \u2192 T\xEDm \u2192 Cam \u2192 \u0110\u1ECF. Trang b\u1ECB t\u1ED1i \u0111a +9. \u0110\xE1 c\u1EA5p cao t\u0103ng t\u1EC9 l\u1EC7 th\xE0nh c\xF4ng; th\u1EA5t b\u1EA1i khi \u0111ang +4 tr\u1EDF l\xEAn gi\u1EA3m 1 c\u1EA5p.</p><section><h3>C\u01B0\u1EDDng h\xF3a trang b\u1ECB</h3><label>Trang b\u1ECB<select id="forge-item62">${GEAR_SLOTS.map((slot) => `<option value="base:${slot}" ${ui2.forgeItem === "base:" + slot ? "selected" : ""}>Trang b\u1ECB n\u1EC1n \xB7 ${slot} +${s.equip[slot]}</option>`).join("")}${gear.map((g) => `<option value="${esc3(g.uid)}" ${g.uid === ui2.forgeItem ? "selected" : ""}>${esc3(gearName(g))}</option>`).join("")}</select></label><label>\u0110\xE1 c\u01B0\u1EDDng h\xF3a<select id="forge-stone62">${Array.from({ length: 9 }, (_, i) => `<option value="${i + 1}" ${ui2.stoneTier === i + 1 ? "selected" : ""}>\u0110\xE1 Lv.${i + 1} \xB7 C\xF3 ${stoneCount(s, i + 1)}</option>`).join("")}</select></label><div class="forge86-material"><img width="64" height="64" src="assets/painted/${stoneArtwork86(ui2.stoneTier)}" alt="\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv.${ui2.stoneTier}"><span>\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv.${ui2.stoneTier}</span></div><p id="forge-quote62">Hi\u1EC7n +${q.level}/9 \xB7 T\u1EC9 l\u1EC7 ${(q.chance * 100).toFixed(0)}% \xB7 ${q.stones} \u0111\xE1 Lv.${ui2.stoneTier} + ${q.gold.toLocaleString()} v\xE0ng</p>${q.g ? `<p>HP +${gearStats(q.g).hp.toFixed(1)} \xB7 MP +${gearStats(q.g).mp.toFixed(1)} \xB7 C\xF4ng +${gearStats(q.g).attack.toFixed(2)} \xB7 Gi\xE1p +${gearStats(q.g).def.toFixed(2)} \xB7 Ch\xED m\u1EA1ng +${(gearStats(q.g).crit * 100).toFixed(2)}%</p>` : ""}<button class="btn-sm" id="enhance62" ${q.level >= 9 ? "disabled" : ""}>C\u01B0\u1EDDng h\xF3a 1 l\u01B0\u1EE3t</button><button class="btn-sm" id="quick-enhance62" ${q.level >= 9 ? "disabled" : ""}>C\u01B0\u1EDDng h\xF3a nhanh \xB7 t\u1ED1i \u0111a 20 l\u01B0\u1EE3t</button><button class="btn-sm" id="merge-stones62" ${ui2.stoneTier >= 9 ? "disabled" : ""}>Gh\xE9p 3 \u0111\xE1 Lv.${ui2.stoneTier} \u2192 1 \u0111\xE1 Lv.${ui2.stoneTier + 1}</button></section><section><h3>Dung h\u1EE3p trang b\u1ECB</h3><p>\u0110\u1ED3 ch\xEDnh lu\xF4n gi\u1EEF, k\u1EC3 c\u1EA3 c\u1EA5p c\u01B0\u1EDDng h\xF3a. Ch\u1EC9 2 nguy\xEAn li\u1EC7u +0 c\xF9ng lo\u1EA1i/m\xE0u b\u1ECB ti\xEAu hao khi th\u1EED. Kh\xF4ng d\xF9ng \u0111\u1ED3 \u0111\xE3 c\u01B0\u1EDDng h\xF3a l\xE0m nguy\xEAn li\u1EC7u.</p>${main ? `<label>\u0110\u1ED3 ch\xEDnh<select id="fuse-main62">${gear.map((g) => `<option value="${esc3(g.uid)}" ${g.uid === main.uid ? "selected" : ""}>${esc3(gearName(g))}</option>`).join("")}</select></label><button class="btn-sm" id="select-materials62">Ch\u1ECDn nhanh 2 nguy\xEAn li\u1EC7u</button><div class="gear-recipe62">${mats.map((g) => `<label style="border-color:${GEAR_COLORS[g.rarity]}"><input type="checkbox" data-gear-material62="${esc3(g.uid)}" ${ui2.gearMaterials.includes(g.uid) ? "checked" : ""}><img src="assets/painted/equip-${g.slot}.png" alt="">${esc3(gearName(g))}</label>`).join("") || "<p>Ch\u01B0a c\xF3 nguy\xEAn li\u1EC7u ph\xF9 h\u1EE3p.</p>"}</div><p>\u0110\xE3 ch\u1ECDn ${ui2.gearMaterials.length}/2 \xB7 ${main.rarity === 5 ? "\u0110\xE3 \u0111\u1EA1t \u0110\u1ECF" : "T\u1EC9 l\u1EC7 " + [85, 75, 65, 55, 40][main.rarity] + "%"}</p><button class="btn-sm" id="fuse-gear62" ${ui2.gearMaterials.length !== 2 || main.rarity === 5 ? "disabled" : ""}>Dung h\u1EE3p l\xEAn m\xE0u k\u1EBF ti\u1EBFp</button>` : "<p>Ch\u01B0a c\xF3 trang b\u1ECB nh\u1EB7t \u0111\u01B0\u1EE3c. S\u0103n qu\xE1i \u0111\u1EC3 nh\u1EADn trang b\u1ECB.</p>"}</section><section><h3>Trang b\u1ECB \u0111ang c\xF3</h3><div class="gear-list62">${gear.map((g) => `<article style="border-color:${GEAR_COLORS[g.rarity]}"><img src="assets/painted/equip-${g.slot}.png" alt=""><b style="color:${GEAR_COLORS[g.rarity]}!important">${esc3(gearName(g))}</b><small>${g.enhance > 0 ? "\u0110\u01B0\u1EE3c b\u1EA3o v\u1EC7 khi ch\u1ECDn nguy\xEAn li\u1EC7u" : "C\xF3 th\u1EC3 l\xE0m nguy\xEAn li\u1EC7u"} \xB7 C\xF4ng ${gearStats(g).attack.toFixed(2)}</small></article>`).join("")}</div></section></div>`;
    body.querySelector("#forge-item62").onchange = (e) => {
      ui2.forgeItem = e.target.value;
      refresh();
    };
    body.querySelector("#forge-stone62").onchange = (e) => {
      ui2.stoneTier = Number(e.target.value);
      refresh();
    };
    body.querySelector("#enhance62").onclick = () => finish2(enhanceGear(s, ui2.forgeItem, ui2.stoneTier).message);
    body.querySelector("#quick-enhance62").onclick = () => finish2(quickEnhance(s, ui2.forgeItem, ui2.stoneTier).message);
    body.querySelector("#quick-equip62").onclick = () => finish2("\u0110\xE3 m\u1EB7c nhanh " + equipBestGear(s) + " m\xF3n t\u1ED1t h\u01A1n.");
    body.querySelector("#merge-stones62").onclick = () => finish2(mergeStones(s, ui2.stoneTier) ? "\u0110\xE3 gh\xE9p \u0111\xE1 c\u1EA5p cao." : "C\u1EA7n 3 \u0111\xE1 c\xF9ng c\u1EA5p; t\u1ED1i \u0111a Lv.9.");
    body.querySelector("#quick-gear-fuse62").onclick = () => finish2(quickFuseGear(s).message);
    const select = body.querySelector("#fuse-main62");
    if (select) select.onchange = (e) => {
      ui2.fuseMain = e.target.value;
      ui2.gearMaterials = [];
      refresh();
    };
    const quick = body.querySelector("#select-materials62");
    if (quick) quick.onclick = () => {
      ui2.gearMaterials = mats.slice(0, 2).map((g) => g.uid);
      refresh();
    };
    body.querySelectorAll("[data-gear-material62]").forEach((b) => b.onchange = () => {
      const uid = b.dataset.gearMaterial62;
      ui2.gearMaterials = ui2.gearMaterials.filter((id) => id !== uid);
      if (b.checked && ui2.gearMaterials.length < 2) ui2.gearMaterials.push(uid);
      refresh();
    });
    const fuse = body.querySelector("#fuse-gear62");
    if (fuse) fuse.onclick = () => {
      const result = fuseGear(s, ui2.fuseMain, ui2.gearMaterials);
      if (result.ok) ui2.gearMaterials = [];
      finish2(result.message);
    };
  }

  // js/inventoryPanel68.js
  var esc4 = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function renderInventory68(ui2, body, s, world2) {
    const root = document.createElement("section");
    root.className = "inventory68 hero-bag";
    const refresh = (message) => {
      if (message) addLog(s, message);
      recalcVitality(s, false);
      saveState(s);
      ui2.renderModal(s, world2);
    };
    const items = [];
    const add = (name, image, count, group, attrs = "", desc = "", color = "") => items.push({ name, image, count, group, attrs, desc, color });
    for (const g of s.gearBag) add(gearName(g), "equip-" + g.slot + ".png", 1, "gear", `data-equip-hero="${g.uid}"`, "Y\xEAu c\u1EA7u Lv." + (g.level || 1) + " \xB7 Ch\u1ECDn \u0111\u1EC3 m\u1EB7c ho\u1EB7c v\u1EE9t b\u1ECF", GEAR_COLORS[g.rarity]);
    add("B\xECnh HP", "loot-hp.png", s.inventory.potionsHp, "recovery", 'data-use-potion="Hp"', "H\u1ED3i 50% HP. C\xF3 th\u1EC3 g\xE1n v\xE0o \xF4 d\xF9ng nhanh.");
    add("B\xECnh MP", "loot-mp.png", s.inventory.potionsMp, "recovery", 'data-use-potion="Mp"', "H\u1ED3i 50% MP. C\xF3 th\u1EC3 g\xE1n v\xE0o \xF4 d\xF9ng nhanh.");
    add("Cu\u1ED9n EXP", "item-xp-scroll.png", s.inventory.xpScrolls, "recovery", 'id="use-xp-scroll"', "T\u0103ng 25% kinh nghi\u1EC7m trong 15 ph\xFAt.");
    for (const [lv, n] of Object.entries(s.inventory.devilFruit || {})) if (n > 0) add("Qu\u1EA3 qu\u1EF7 Lv." + lv, "devil-fruit.png", n, "recovery", `data-fruit="${lv}"`, "H\u1ED3i " + Number(lv) * 10 + "% HP v\xE0 MP.");
    add("\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv.1", stoneArtwork86(1), s.inventory.stones, "material", "", "D\xF9ng t\u1EA1i L\xF2 r\xE8n; gh\xE9p 3 vi\xEAn \u0111\u1EC3 l\xEAn c\u1EA5p \u0111\xE1.");
    for (const [lv, n] of Object.entries(s.inventory.stoneTiers || {})) if (n > 0) add("\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv." + lv, stoneArtwork86(lv), n, "material", "", "\u0110\xE1 c\u1EA5p cao t\u0103ng c\u01A1 h\u1ED9i c\u01B0\u1EDDng h\xF3a th\xE0nh c\xF4ng.");
    for (const [id, n] of Object.entries(s.inventory.herbs || {})) if (n > 0) add(HERBS[id]?.name || id, herbArtwork86(id), n, "recovery", `data-crop103="${id}"`, "N\xF4ng s\u1EA3n: h\u1ED3i " + Math.round(CROP_USES103[id].hp * 100) + "% HP / " + Math.round(CROP_USES103[id].mp * 100) + "% MP ho\u1EB7c cho pet \u0103n +" + CROP_USES103[id].petXp + " EXP.");
    for (const [id, n] of Object.entries(s.inventory.seeds || {})) if (n > 0) add("H\u1EA1t " + (HERBS[id]?.name || id), herbArtwork86(id, true), n, "material", "", "D\xF9ng gieo tr\u1ED3ng t\u1EA1i Trang Tr\u1EA1i.");
    const filter = ["all", "gear", "recovery", "material"].includes(ui2.bagFilter68) ? ui2.bagFilter68 : "all";
    root.innerHTML = `<header class="inventory68-head"><div><small>KHO V\u1EACT PH\u1EA8M</small><h3>H\xE0nh trang</h3><p>${s.gearBag.length} trang b\u1ECB \xB7 ${s.gold.toLocaleString()} v\xE0ng</p></div>${ui2.activeModal === "inventory" ? '<button class="btn-sm" id="bag-open-equipment68">Trang b\u1ECB</button>' : ""}<button class="btn-sm primary" id="bag-quick-equip62">M\u1EB7c nhanh</button></header><nav class="inventory68-tabs" aria-label="L\u1ECDc h\xE0nh trang">${[["all", "T\u1EA5t c\u1EA3"], ["gear", "Trang b\u1ECB"], ["recovery", "H\u1ED3i ph\u1EE5c"], ["material", "Nguy\xEAn li\u1EC7u"]].map(([id, label]) => `<button class="btn-chip ${id === filter ? "active" : ""}" data-bag-filter="${id}">${label}</button>`).join("")}</nav><div class="inventory68-layout"><div><div class="inventory68-grid">${items.filter((x) => filter === "all" || filter === x.group).map((x, i) => `<button class="inventory68-item" aria-pressed="false" ${x.attrs} data-bag-inspect="${items.indexOf(x)}" title="${esc4(x.name + " \xB7 " + x.desc)}" ${x.color ? `style="--rarity:${x.color}"` : ""}><img src="assets/painted/${x.image}" alt=""><span>${esc4(x.name)}</span><b>\xD7${x.count || 0}</b></button>`).join("") || '<p class="inventory68-empty">Ch\u01B0a c\xF3 v\u1EADt ph\u1EA9m thu\u1ED9c nh\xF3m n\xE0y.</p>'}</div><h4>Trang b\u1ECB \u0111ang m\u1EB7c</h4><div class="inventory68-worn">${Object.values(s.wornGear || {}).filter(Boolean).map((g) => `<button class="btn-sm" data-unequip-hero="${g.slot}"><img src="assets/painted/equip-${g.slot}.png" alt="">${esc4(gearName(g))}<small>Ch\u1ECDn \u0111\u1EC3 th\xE1o</small></button>`).join("") || "<p>Ch\u01B0a m\u1EB7c trang b\u1ECB nh\u1EB7t \u0111\u01B0\u1EE3c.</p>"}</div></div><aside class="inventory68-detail"><img id="bag-detail-image68" src="assets/painted/feature93-inventory.png" alt=""><h4 id="bag-detail-title68">Th\xF4ng tin v\u1EADt ph\u1EA9m</h4><p id="bag-detail-text68">Tr\u1ECF ho\u1EB7c ch\u1ECDn m\u1ED9t \xF4 \u0111\u1EC3 xem. B\xECnh v\xE0 qu\u1EA3 c\xF3 th\u1EC3 k\xE9o v\xE0o \xF4 d\xF9ng nhanh; trang b\u1ECB c\xF3 th\u1EC3 k\xE9o v\xE0o nh\xE2n v\u1EADt.</p><small>${(s.xpBoostUntil || 0) > Date.now() ? "EXP +25% c\xF2n " + Math.ceil((s.xpBoostUntil - Date.now()) / 6e4) + " ph\xFAt" : "Ch\u01B0a d\xF9ng cu\u1ED9n t\u0103ng EXP"}</small></aside></div>`;
    body.append(root);
    root.querySelectorAll("[data-bag-filter]").forEach((b) => b.onclick = () => {
      ui2.bagFilter68 = b.dataset.bagFilter;
      ui2.renderModal(s, world2);
    });
    const inspect = (b) => {
      root.querySelectorAll(".inventory68-item").forEach((item) => item.setAttribute("aria-pressed", String(item === b)));
      const x = items[Number(b.dataset.bagInspect)];
      if (!x) return;
      root.querySelector("#bag-detail-image68").src = "assets/painted/" + x.image;
      root.querySelector("#bag-detail-title68").textContent = x.name;
      root.querySelector("#bag-detail-text68").textContent = x.desc + " \xB7 S\u1ED1 l\u01B0\u1EE3ng " + (x.count || 0);
      normalizeItemIcons91(root);
    };
    root.querySelectorAll("[data-bag-inspect]").forEach((b) => {
      b.onmouseenter = () => inspect(b);
      b.onfocus = () => inspect(b);
      if (!b.matches("[data-equip-hero],[data-use-potion],[data-fruit],#use-xp-scroll")) b.onclick = () => inspect(b);
    });
    root.querySelector("#bag-open-equipment68")?.addEventListener("click", () => ui2.openModal("equipment", s, world2));
    root.querySelector("#bag-quick-equip62").onclick = () => refresh("\u0110\xE3 m\u1EB7c nhanh " + equipBestGear(s) + " m\xF3n.");
    root.querySelectorAll("[data-use-potion]").forEach((b) => b.onclick = () => {
      if (useRecoveryItem(s, "potions" + b.dataset.usePotion)) refresh();
    });
    root.querySelector("#use-xp-scroll")?.addEventListener("click", () => refresh(consumeXpScroll(s) ? "\u0110\xE3 d\xF9ng cu\u1ED9n EXP." : "Ch\u01B0a c\xF3 cu\u1ED9n EXP."));
    root.querySelectorAll("[data-fruit]").forEach((b) => b.onclick = () => {
      if (useRecoveryItem(s, "fruit:" + b.dataset.fruit)) refresh();
    });
    root.querySelectorAll("[data-equip-hero]").forEach((b) => b.onclick = () => {
      const ok = equipHeroGear(s, b.dataset.equipHero);
      refresh(ok ? "\u0110\xE3 m\u1EB7c trang b\u1ECB." : "Ch\u01B0a \u0111\u1EE7 c\u1EA5p \u0111\u1EC3 m\u1EB7c trang b\u1ECB n\xE0y.");
    });
    root.querySelectorAll("[data-unequip-hero]").forEach((b) => b.onclick = () => {
      unequipHeroGear(s, b.dataset.unequipHero);
      refresh();
    });
    root.querySelectorAll("[data-crop103]").forEach((b) => b.onclick = () => {
      inspect(b);
      const id = b.dataset.crop103, aside = root.querySelector(".inventory68-detail");
      aside.querySelector(".crop103-actions")?.remove();
      const actions = document.createElement("div");
      actions.className = "crop103-actions";
      const eligible = (s.pets || []).filter((p) => (p.level || 1) < 9);
      actions.innerHTML = `<button class="btn-sm" data-crop-slot104="0">G\xE1n \xF4 HP</button><button class="btn-sm" data-crop-slot104="1">G\xE1n \xF4 MP</button><button class="btn-sm primary" data-crop-hero103>D\xF9ng cho s\u01B0 ph\u1EE5</button><select aria-label="Pet nh\u1EADn n\xF4ng s\u1EA3n">${eligible.map((p) => `<option value="${esc4(p.uid)}">${esc4(p.name)} \xB7 Lv.${p.level || 1}</option>`).join("") || "<option>Ch\u01B0a c\xF3 pet c\u1EA7n EXP</option>"}</select><button class="btn-sm" data-crop-pet103 ${eligible.length ? "" : "disabled"}>Cho pet \u0103n</button>`;
      aside.append(actions);
      actions.querySelectorAll("[data-crop-slot104]").forEach((button) => button.onclick = () => {
        ensureRecoverySlots85(s);
        s.itemSlots[Number(button.dataset.cropSlot104)] = "crop:" + id;
        refresh("\u0110\xE3 g\xE1n n\xF4ng s\u1EA3n v\xE0o \xF4 d\xF9ng nhanh.");
      });
      actions.querySelector("[data-crop-hero103]").onclick = () => refresh(useCrop103(s, id) ? "\u0110\xE3 d\xF9ng n\xF4ng s\u1EA3n h\u1ED3i ph\u1EE5c HP/MP." : "HP/MP t\u01B0\u01A1ng \u1EE9ng \u0111\xE3 \u0111\u1EA7y ho\u1EB7c kh\xF4ng c\xF2n v\u1EADt ph\u1EA9m.");
      actions.querySelector("[data-crop-pet103]").onclick = () => refresh(useCrop103(s, id, actions.querySelector("select").value) ? "\u0110\xE3 cho pet \u0103n n\xF4ng s\u1EA3n." : "Kh\xF4ng th\u1EC3 cho pet \u0103n.");
    });
  }

  // js/farmPanels.js
  var esc5 = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  function stackName(k) {
    const [group, id] = k.split(".");
    return { stones: "\u0110\xE1 c\u01B0\u1EDDng h\xF3a", potionsHp: "B\xECnh HP", potionsMp: "B\xECnh MP", xpScrolls: "Cu\u1ED9n EXP" }[k] || (group === "stoneTiers" ? "\u0110\xE1 c\u01B0\u1EDDng h\xF3a Lv." + id : group === "devilFruit" ? "Qu\u1EA3 qu\u1EF7 Lv." + id : group === "seeds" ? "H\u1EA1t " + (HERBS[id]?.name || id) : HERBS[id]?.name || k);
  }
  function finish(ui2, state2, world2, message) {
    if (message) addLog(state2, message);
    recalcVitality(state2, false);
    saveState(state2);
    ui2.renderModal(state2, world2);
  }
  function renderFarmPanel(ui2, body, s, world2) {
    const f = ensureFarmSystems(s);
    if (s.provinceId !== "trangtrai") {
      body.innerHTML = "<p>H\xE3y t\u1EDBi map Trang Tr\u1EA1i \u0111\u1EC3 d\xF9ng ch\u1EE9c n\u0103ng n\xE0y.</p>";
      return;
    }
    const gardener = gardenerStatus(s);
    if (ui2.farmTab === "gardener") {
      body.innerHTML = `<section class="farm-extension gardener103"><h3>Ng\u01B0\u1EDDi l\xE0m v\u01B0\u1EDDn</h3><p>T\u1EF1 x\u1EDBi \u0111\u1EA5t, gieo h\u1EA1t, t\u01B0\u1EDBi n\u01B0\u1EDBc, b\u1EAFt s\xE2u, thu ho\u1EA1ch v\xE0 tr\u1ED3ng l\u1EA1i. V\u1EADt ph\u1EA9m thu ho\u1EA1ch v\xE0o h\xE0nh trang; m\u1ED7i l\u1EA7n gieo d\xF9ng \u0111\xFAng m\u1ED9t h\u1EA1t trong t\xFAi.</p><p>${gardener.unlocked ? "\u0110\xE3 m\u1EDF kh\xF3a." : `M\u1EDF kh\xF3a: t\u1EF1 gieo m\u1ED9t l\u1EA7n (${gardener.planted ? "\u0111\xE3 xong" : "ch\u01B0a xong"}) v\xE0 h\xE1i c\xE2y qu\u1EF7 m\u1ED9t l\u1EA7n (${gardener.tree ? "\u0111\xE3 xong" : "ch\u01B0a xong"}).`}</p><label>H\u1EA1t t\u1EF1 gieo <select id="gardener103-seed"><option value="auto">T\u1EF1 ch\u1ECDn h\u1EA1t c\xF2n trong t\xFAi</option>${Object.values(HERBS).map((h) => `<option value="${h.id}" ${f.gardenerSeed === h.id ? "selected" : ""}>${h.name} \xB7 ${s.inventory.seeds[h.id] || 0} h\u1EA1t</option>`).join("")}</select></label><label class="gardener103-feeding"><input type="checkbox" id="gardener103-feed" ${f.gardenerFeedPets ? "checked" : ""}> T\u1EF1 cho pet \u1EDF tr\u1EA1i \u0103n n\xF4ng s\u1EA3n</label><label class="gardener103-feeding"><input type="checkbox" id="gardener104-fruit" ${f.gardenerFeedFruit ? "checked" : ""}> Cho ph\xE9p d\xF9ng c\u1EA3 qu\u1EA3 qu\u1EF7 khi h\u1EBFt n\xF4ng s\u1EA3n</label><p>\u01AFu ti\xEAn pet gi\u1EEF v\u01B0\u1EDDn, sau \u0111\xF3 pet \u0111ang ngh\u1EC9. M\u1ED7i pet \u0103n t\u1ED1i \u0111a m\u1ED9t m\xF3n m\u1ED7i 30 gi\xE2y; b\u1ECF qua pet \u0111\xE3 \u0111\u1EA1t Lv.9.</p><p id="gardener103-status">${!gardener.enabled ? "\u0110ang t\u1EAFt." : gardenerSeed103(s) ? "\u0110ang ch\u0103m s\xF3c v\u01B0\u1EDDn." : "H\u1EBFt h\u1EA1t \u0111\xE3 ch\u1ECDn; v\u1EABn ch\u0103m s\xF3c v\xE0 thu ho\u1EA1ch c\xE2y \u0111ang tr\u1ED3ng."}</p><button class="btn-sm primary" id="toggle-gardener" ${gardener.unlocked ? "" : "disabled"}>${gardener.enabled ? "T\u1EAFt t\u1EF1 l\xE0m v\u01B0\u1EDDn" : "B\u1EADt t\u1EF1 l\xE0m v\u01B0\u1EDDn"}</button><button class="btn-sm" id="gardener103-harvest">Thu ho\u1EA1ch to\xE0n b\u1ED9</button><button class="btn-sm" id="gardener103-crops">Tr\u1ED3ng tr\u1ECDt th\u1EE7 c\xF4ng</button><button class="btn-sm" id="gardener103-tree">C\xE2y Qu\u1EF7</button><p>Ch\u1ECDn m\u1ED9t lo\u1EA1i h\u1EA1t s\u1EBD ch\u1EC9 gieo lo\u1EA1i \u0111\xF3; h\u1EBFt h\u1EA1t th\xEC ch\u1EDD. Ch\u1EBF \u0111\u1ED9 t\u1EF1 ch\u1ECDn chuy\u1EC3n sang lo\u1EA1i c\xF2n trong t\xFAi. C\xE2y v\u1EABn c\u1EA7n \u0111\u1EE7 th\u1EDDi gian \u0111\u1EC3 l\u1EDBn.</p></section>`;
      body.querySelector("#gardener104-fruit").onchange = (e) => {
        f.gardenerFeedFruit = e.target.checked;
        finish(ui2, s, world2);
      };
      body.querySelector("#gardener103-harvest").onclick = () => {
        const r = harvestFarm103(s);
        finish(ui2, s, world2, r.plots || r.fruits ? "\u0110\xE3 thu ho\u1EA1ch " + r.plots + " \xF4 v\xE0 " + r.fruits + " qu\u1EA3 qu\u1EF7 v\xE0o h\xE0nh trang." : "Ch\u01B0a c\xF3 c\xE2y ch\xEDn \u0111\u1EC3 thu ho\u1EA1ch.");
      };
      body.querySelector("#gardener103-feed").onchange = (e) => {
        f.gardenerFeedPets = e.target.checked;
        finish(ui2, s, world2);
      };
      body.querySelector("#gardener103-seed").onchange = (e) => {
        f.gardenerSeed = e.target.value;
        finish(ui2, s, world2);
      };
      body.querySelector("#toggle-gardener").onclick = () => {
        f.gardenerEnabled = !f.gardenerEnabled;
        finish(ui2, s, world2);
      };
      for (const [id, tab] of [["crops", "crops"], ["tree", "tree"]]) body.querySelector("#gardener103-" + id).onclick = () => {
        ui2.farmTab = tab;
        ui2.renderModal(s, world2);
      };
      return;
    }
    const bar = document.createElement("section");
    bar.className = "gardener-card";
    bar.innerHTML = `<img src="assets/painted/feature93-farm.png" width="64" alt="Ng\u01B0\u1EDDi l\xE0m v\u01B0\u1EDDn"><div><b>Ng\u01B0\u1EDDi l\xE0m v\u01B0\u1EDDn</b><p>Nhi\u1EC7m v\u1EE5: tr\u1ED3ng c\xE2y ${gardener.planted ? "1/1" : "0/1"} \xB7 h\xE1i c\xE2y qu\u1EF7 ${gardener.tree ? "1/1" : "0/1"}. ${gardener.unlocked ? "\u0110\xE3 m\u1EDF kh\xF3a. Thu ho\u1EA1ch t\u1EF1 v\xE0o h\xE0nh trang; tr\u1ED3ng l\u1EA1i d\xF9ng h\u1EA1t trong t\xFAi." : "Ho\xE0n th\xE0nh c\u1EA3 hai \u0111\u1EC3 m\u1EDF kh\xF3a."}</p><button class="btn-sm" id="toggle-gardener" ${gardener.unlocked ? "" : "disabled"}>${gardener.enabled ? "T\u1EAFt t\u1EF1 l\xE0m v\u01B0\u1EDDn" : "B\u1EADt t\u1EF1 l\xE0m v\u01B0\u1EDDn"}</button></div>`;
    queueMicrotask(() => {
      body.prepend(bar);
      bar.querySelector("button").onclick = () => {
        f.gardenerEnabled = !f.gardenerEnabled;
        finish(ui2, s, world2);
      };
    });
    if (ui2.farmTab === "tree") {
      const t = f.devilTree, wait = Math.max(0, Math.ceil((t.readyAt - Date.now()) / 1e3)), next = t.unlockedLevel + 1;
      body.innerHTML = `<section class="farm-extension"><h3>C\xE2y Qu\u1EF7 \xB7 Lv.${t.level}/9</h3><img id="tree-stage-image" src="assets/painted/devil-tree-${wait ? "" : "ripe-"}lv${t.level}.png" width="160" alt="C\xE2y qu\u1EF7"><span id="tree-fruit-preview" ${wait ? "hidden" : ""}><img src="assets/painted/devil-fruit.png" width="36" alt="Qu\u1EA3 ch\xEDn"> \xD7${t.level} qu\u1EA3</span><p>C\xE2y t\u1EF1 m\u1ECDc l\u1EA1i sau 30 gi\xE2y. M\u1ED7i l\u1EA7n h\xE1i nh\u1EADn ${t.level} qu\u1EA3 v\xE0 1 XP cho c\xE2y.</p><p>XP thu ho\u1EA1ch ${t.harvestXP}/${t.level === 9 ? "MAX" : TREE_HARVEST_REQUIREMENTS[t.level - 1]} \xB7 Tr\u1EA7n c\u1EA5p ${t.unlockedLevel}/9 \xB7 T\u1ED5ng \u0111\xE3 h\xE1i ${t.totalHarvests}</p>${t.level < 9 && t.level === t.unlockedLevel && t.harvestXP >= TREE_HARVEST_REQUIREMENTS[t.level - 1] ? "<p>\u0110\xE3 \u0111\u1EE7 l\u01B0\u1EE3t thu ho\u1EA1ch; c\u1EA7n b\u1EA3n v\u1EBD \u0111\u1EC3 m\u1EDF tr\u1EA7n k\u1EBF ti\u1EBFp.</p>" : ""}<button class="btn-sm primary" id="tree-harvest" ${wait ? "disabled" : ""}>${wait ? "\u0110ang m\u1ECDc \xB7 " + wait + "s" : "Thu ho\u1EA1ch"}</button><p>Qu\u1EA3 Lv.${t.level}: h\u1ED3i ${t.level * 10}% HP v\xE0 MP. B\u1EA3n v\u1EBD ch\u1EC9 m\u1EDF tr\u1EA7n, kh\xF4ng cho XP.</p>${next <= 9 ? `<button class="btn-sm" id="tree-blueprint"><img src="assets/painted/devil-tree-blueprint.png" width="40" alt=""> B\u1EA3n v\u1EBD Lv.${next} \xB7 ${BLUEPRINT_PRICES[next].toLocaleString()} v\xE0ng</button>` : "\u0110\xE3 m\u1EDF tr\u1EA7n Lv.9"}</section>`;
      body.querySelector("#tree-stage-image").style.cursor = "pointer";
      body.querySelector("#tree-stage-image").onclick = () => finish(ui2, s, world2, harvestDevilTree(s) ? "\u0110\xE3 h\xE1i qu\u1EA3 qu\u1EF7; v\u1EADt ph\u1EA9m \u0111\xE3 v\xE0o h\xE0nh trang." : "C\xE2y ch\u01B0a ch\xEDn.");
      body.querySelector("#tree-harvest").onclick = () => finish(ui2, s, world2, harvestDevilTree(s) ? "\u0110\xE3 h\xE1i qu\u1EA3 qu\u1EF7; c\xE2y nh\u1EADn 1 XP." : "C\xE2y ch\u01B0a s\u1EB5n s\xE0ng.");
      const buy = body.querySelector("#tree-blueprint");
      if (buy) buy.onclick = () => finish(ui2, s, world2, buyTreeBlueprint(s) ? "\u0110\xE3 m\u1EDF tr\u1EA7n c\u1EA5p ti\u1EBFp theo, kh\xF4ng th\xEAm XP." : "Kh\xF4ng \u0111\u1EE7 v\xE0ng.");
    } else if (ui2.farmTab === "pasture") {
      body.innerHTML = `<section class="farm-extension"><h3>Pet gi\u1EEF v\u01B0\u1EDDn \xB7 ${f.pasturePetUids.length}/2</h3><p>Pet \u1EDF tr\u1EA1i nh\u1EADn 360 XP/gi\u1EDD, t\u1ED1i \u0111a 8 gi\u1EDD m\u1ED7i \u0111\u1EE3t v\u1EAFng m\u1EB7t. Kh\xF4ng \u0111i theo v\xE0 \u0111\xE1nh qu\xE1i khi \u0111ang \u1EDF tr\u1EA1i.</p><p>T\u1EC9 l\u1EC7 b\u1EA3o v\u1EC7 c\xE2y: ${Math.round(pastureGuardChance(s) * 100)}%</p><div class="nursery-grid">${s.pets.map((p) => `<article class="nursery-card"><img width="64" src="assets/painted/pet-portrait-${p.id}.png" alt=""><b>${esc5(p.name)} [${p.tier}] \xB7 Lv.${p.level}</b><small>XP ${Math.floor(p.exp || 0)}</small><button class="btn-sm" data-pasture="${p.uid}">${f.pasturePetUids.includes(p.uid) ? "\u0110\u01B0a v\u1EC1 t\xFAi" : "Th\u1EA3 gi\u1EEF v\u01B0\u1EDDn"}</button></article>`).join("") || "Ch\u01B0a c\xF3 pet. S\u0103n qu\xE1i \u0111\u1EC3 nh\u1EADn pet."}</div></section>`;
      body.querySelectorAll("[data-pasture]").forEach((b) => b.onclick = () => finish(ui2, s, world2, setPasturePet(s, b.dataset.pasture) ? "\u0110\xE3 c\u1EADp nh\u1EADt pet gi\u1EEF v\u01B0\u1EDDn." : "Ch\u1EC9 \u0111\u01B0\u1EE3c th\u1EA3 t\u1ED1i \u0111a 2 pet."));
    } else {
      const rows = [["stones", s.inventory.stones], ["potionsHp", s.inventory.potionsHp], ["potionsMp", s.inventory.potionsMp], ["xpScrolls", s.inventory.xpScrolls], ...["herbs", "seeds", "devilFruit", "stoneTiers"].flatMap((group) => Object.entries(s.inventory[group] || {}).map(([k, n]) => [group + "." + k, n]))];
      const keys2 = [.../* @__PURE__ */ new Set([...rows.map((r) => r[0]), ...Object.keys(f.chest.stacks)])];
      body.innerHTML = `<section class="farm-extension"><h3><img src="assets/painted/feature93-chest.png" width="48" alt="R\u01B0\u01A1ng"> R\u01B0\u01A1ng \u0111\u1ED3 ri\xEAng</h3><p>V\xE0ng trong t\xFAi ${s.gold.toLocaleString()} \xB7 trong r\u01B0\u01A1ng ${f.chest.gold.toLocaleString()}</p><input id="chest-amount" type="number" min="1" value="100"><button class="btn-sm" data-chest-gold="in">G\u1EEDi v\xE0ng</button><button class="btn-sm" data-chest-gold="out">R\xFAt v\xE0ng</button><div class="chest-rows">${keys2.map((k) => `<article><img width="36" src="assets/painted/${stackArtwork86(k)}" alt=""><b>${esc5(stackName(k))}</b><span>T\xFAi ${rows.find((r) => r[0] === k)?.[1] || 0} \xB7 R\u01B0\u01A1ng ${f.chest.stacks[k] || 0}</span><button class="btn-xs" data-stack="${k}" data-to="in">G\u1EEDi 1</button><button class="btn-xs" data-stack="${k}" data-to="out">R\xFAt 1</button></article>`).join("")}</div><h4>Trang b\u1ECB</h4>${s.gearBag.map((g) => `<button class="btn-sm" data-gear-store="${g.uid}" data-to="in"><img width="32" src="assets/painted/equip-${g.slot}.png" alt="">G\u1EEDi ${esc5(gearName(g))}</button>`).join("")}${f.chest.gear.map((g) => `<button class="btn-sm" data-gear-store="${g.uid}" data-to="out"><img width="32" src="assets/painted/equip-${g.slot}.png" alt="">R\xFAt ${esc5(gearName(g))}</button>`).join("")}</section>`;
      body.querySelectorAll("[data-stack]").forEach((b) => b.onclick = () => finish(ui2, s, world2, moveChestStack(s, b.dataset.stack, b.dataset.to === "in") ? "\u0110\xE3 chuy\u1EC3n v\u1EADt ph\u1EA9m." : "Kh\xF4ng \u0111\u1EE7 v\u1EADt ph\u1EA9m."));
      body.querySelectorAll("[data-gear-store]").forEach((b) => b.onclick = () => finish(ui2, s, world2, moveChestGear(s, b.dataset.gearStore, b.dataset.to === "in") ? "\u0110\xE3 chuy\u1EC3n trang b\u1ECB." : "Kh\xF4ng th\u1EC3 chuy\u1EC3n."));
      body.querySelectorAll("[data-chest-gold]").forEach((b) => b.onclick = () => finish(ui2, s, world2, moveChestGold(s, b.dataset.chestGold === "in", Number(body.querySelector("#chest-amount").value)) ? "\u0110\xE3 chuy\u1EC3n v\xE0ng." : "S\u1ED1 v\xE0ng kh\xF4ng h\u1EE3p l\u1EC7."));
    }
  }
  function appendHeroBag(ui2, body, s, world2) {
    ensureFarmSystems(s);
    renderInventory68(ui2, body, s, world2);
  }

  // js/petFusion.js
  var FUSION_COUNTS = Object.freeze({ F: 2, E: 2, D: 2, C: 3, B: 3, A: 4, S: 5, SS: 6, SSR: 8 });
  var FUSION_CHANCES = Object.freeze({ F: 0.75, E: 0.7, D: 0.65, C: 0.6, B: 0.55, A: 0.5, S: 0.45, SS: 0.4, SSR: 0.35 });
  function fusionChance(pets) {
    if (!pets.length) return { chance: 0, bonus: 0, sameElement: false };
    const base = FUSION_CHANCES[pets[0].tier] || 0, element = petElement(pets[0]), sameElement = pets.every((p) => petElement(p) === element), bonus = sameElement ? 0.1 : pets.slice(1).reduce((n, p) => n + (petElement(p) === element ? 0.01 : 1e-3), 0);
    return { chance: Math.min(0.95, base + bonus), bonus, sameElement, element };
  }
  function fusePets(state2, uids, rng = Math.random) {
    if (!Array.isArray(uids) || new Set(uids).size !== uids.length) return { ok: false, message: "H\xE3y ch\u1ECDn c\xE1c pet kh\xE1c nhau." };
    const pets = uids.map((id) => state2.pets.find((p) => p.uid === id)), tier = pets[0]?.tier;
    if (!tier || pets.some((p) => !p || p.tier !== tier) || uids.length !== FUSION_COUNTS[tier]) return { ok: false, message: "C\u1EA7n \u0111\xFAng s\u1ED1 pet c\xF9ng h\u1EA1ng." };
    if (pets.some((p) => state2.farm?.pasturePetUids?.includes(p.uid))) return { ok: false, message: "\u0110\u01B0a pet v\u1EC1 t\xFAi t\u1EEB n\xF4ng tr\u1EA1i tr\u01B0\u1EDBc khi dung h\u1EE3p." };
    const success = rng() < fusionChance(pets).chance;
    if (!success) {
      const survivor = pets[0];
      state2.pets = state2.pets.filter((p) => !uids.includes(p.uid) || p.uid === survivor.uid);
      if (uids.includes(state2.activePetUid)) state2.activePetUid = survivor.uid;
      return { ok: true, success: false, pet: survivor, message: `Dung h\u1EE3p ch\u01B0a th\xE0nh c\xF4ng: gi\u1EEF l\u1EA1i ${survivor.name} [${tier}] c\xF9ng c\u1EA5p/ch\u1EC9 s\u1ED1, ti\xEAu hao ${pets.length - 1} pet c\xF2n l\u1EA1i.` };
    }
    const target = PET_TIERS[Math.min(PET_TIERS.length - 1, PET_TIERS.indexOf(tier) + 1)], spec = makePetSpec(target, rng);
    spec.element = petElement(pets[0]);
    state2.pets = state2.pets.filter((p) => !uids.includes(p.uid));
    const activeConsumed = uids.includes(state2.activePetUid);
    if (activeConsumed) state2.activePetUid = null;
    const result = receivePetDrop(state2, spec);
    result.source = "fusion";
    if (tier === "SSR") {
      result.fusionLevel = 1 + Math.max(...pets.map((p) => p.fusionLevel || 0));
      result.bonusRolls.push({ level: 1, stat: "damage", value: 0.1 * result.fusionLevel });
    }
    if (activeConsumed) state2.activePetUid = result.uid;
    return { ok: true, success: true, pet: result, message: `Dung h\u1EE3p ${uids.length} pet ${tier} \u2192 ${result.name} [${target}]${tier === "SSR" ? " \xB7 c\u01B0\u1EDDng h\xF3a +" + result.fusionLevel : ""}.` };
  }
  function quickPetRecipe(s) {
    for (const tier of PET_TIERS) {
      const count = FUSION_COUNTS[tier], pool = s.pets.filter((p) => p.tier === tier && p.uid !== s.activePetUid && (p.level || 1) === 1 && !s.farm?.pasturePetUids?.includes(p.uid));
      for (const element of new Set(pool.map(petElement))) {
        const same = pool.filter((p) => petElement(p) === element);
        if (same.length >= count) return same.slice(0, count).map((p) => p.uid);
      }
      if (pool.length >= count) return pool.slice(0, count).map((p) => p.uid);
    }
    return [];
  }
  function quickFusePets(s, rng = Math.random) {
    const ids = quickPetRecipe(s);
    return ids.length ? fusePets(s, ids, rng) : { ok: false, message: "Ch\u01B0a \u0111\u1EE7 pet Lv.1 c\xF9ng h\u1EA1ng. Kh\xF4ng t\u1EF1 d\xF9ng pet \u0111ang xu\u1EA5t chi\u1EBFn, gi\u1EEF v\u01B0\u1EDDn ho\u1EB7c \u0111\xE3 luy\u1EC7n c\u1EA5p." };
  }

  // js/farmNursery.js
  function farmNav(ui2, body, state2, world2) {
    const tab = ui2.farmTab || "crops";
    body.insertAdjacentHTML("afterbegin", `<nav class="farm-tabs">${[["crops", "Tr\u1ED3ng tr\u1ECDt"], ["gardener", "Ng\u01B0\u1EDDi l\xE0m v\u01B0\u1EDDn"], ["pets", "Ch\u0103m pet"], ["mounts", "Th\xFA c\u01B0\u1EE1i"], ["pasture", "Th\u1EA3 pet (2)"], ["tree", "C\xE2y Qu\u1EF7"], ["chest", "R\u01B0\u01A1ng \u0111\u1ED3"]].map(([id, label]) => `<button class="btn-sm ${id === tab ? "primary" : ""}" data-farm-tab="${id}">${label}</button>`).join("")}</nav>`);
    body.querySelectorAll("[data-farm-tab]").forEach((b) => b.onclick = () => {
      ui2.farmTab = b.dataset.farmTab;
      ui2.renderModal(state2, world2);
    });
  }
  function renderNursery(ui2, body, state2, world2) {
    ensureMountProgression(state2);
    const pets = ui2.farmTab === "pets";
    const list = pets ? state2.pets.map((p) => ({ ...ensurePet(p), careId: p.uid })) : MOUNTS.filter((m) => state2.ownedMounts.includes(m.id) && m.id !== "none").map((m) => ({ ...m, ...state2.mountProgression[m.id], careId: m.id }));
    body.innerHTML = `<section class="nursery-intro"><h3>${pets ? "V\u01B0\u1EDDn ch\u0103m s\xF3c pet" : "Chu\u1ED3ng th\xFA c\u01B0\u1EE1i"}</h3><p>M\u1ED7i l\u1EA7n: 100 v\xE0ng + 1 linh th\u1EA3o \u0111\xE3 thu ho\u1EA1ch. Ngh\u1EC9 30 gi\xE2y gi\u1EEFa hai l\u1EA7n ch\u0103m s\xF3c c\xF9ng m\u1ED9t con.</p><small>${pets ? "Pet gi\u1EEF XP v\xE0 th\u01B0\u1EDFng ch\u1EC9 s\u1ED1 ri\xEAng, t\u1ED1i \u0111a Lv.9." : "T\u1ED1c \u0111\u1ED9 v\xE0 th\u01B0\u1EDFng EXP ch\u1EC9 c\xF3 hi\u1EC7u l\u1EF1c khi \u0111ang c\u01B0\u1EE1i; \u0111i b\u1ED9 ho\u1EB7c h\xF3a r\u1ED3ng kh\xF4ng nh\u1EADn th\u01B0\u1EDFng th\xFA c\u01B0\u1EE1i."}</small></section><div class="nursery-grid">${list.map((a) => {
      const stats = pets ? null : mountStats(state2, a.id), xp = pets ? petXpForNext(a.level) : mountXpForNext(a.level), wait = Math.max(0, Math.ceil((CARE_COOLDOWN - (Date.now() - (a.lastCareAt || 0))) / 1e3));
      return `<article class="nursery-card">${pets ? '<div class="nursery-pet-sprite" data-pet-id="' + a.id + '"></div>' : '<img src="assets/painted/mount-' + a.id + '.png" alt="">'}<h4>${a.name}</h4><b>Lv.${a.level}/9</b><progress value="${a.exp || 0}" max="${xp}"></progress><small>${a.level === 9 ? "C\u1EA5p t\u1ED1i \u0111a" : "XP " + (a.exp || 0) + " / " + xp}</small>${stats ? `<p>T\u1ED1c \u0111\u1ED9 +${Math.round(stats.speed * 100)}% \xB7 EXP +${(stats.exp * 100).toFixed(1)}%</p>` : ""}<button class="btn-sm primary" data-care="${a.careId}" ${a.level === 9 || wait ? "disabled" : ""}>${a.level === 9 ? "\u0110\xE3 tr\u01B0\u1EDFng th\xE0nh" : wait ? "\u0110ang ngh\u1EC9 \xB7 " + wait + "s" : "Ch\u0103m s\xF3c \xB7 +" + (pets ? 750 : 250) + " XP"}</button></article>`;
    }).join("") || "<p>Ch\u01B0a c\xF3 linh th\xFA. C\xF3 th\u1EC3 mua th\xFA c\u01B0\u1EE1i t\u1EA1i th\u1EE3 r\xE8n \u1EDF map ch\xEDnh.</p>"}</div>`;
    farmNav(ui2, body, state2, world2);
    body.querySelectorAll("[data-care]").forEach((b) => b.onclick = () => {
      const result = nurtureAnimal(state2, pets ? "pet" : "mount", b.dataset.care);
      addLog(state2, result.message);
      recalcVitality(state2, false);
      saveState(state2);
      ui2.renderModal(state2, world2);
    });
  }

  // js/companionPanel.js
  var modeHints87 = { attack: "T\u1EF1 t\xECm qu\xE1i to\xE0n map; kh\xF4ng b\xE1m theo s\u01B0 ph\u1EE5.", defend: "B\u1EA3o v\u1EC7 quanh s\u01B0 ph\u1EE5, \u01B0u ti\xEAn giao chi\u1EBFn g\u1EA7n.", follow: "\u0110i theo s\u01B0 ph\u1EE5 v\xE0 h\u1ED7 tr\u1EE3 qu\xE1i \u1EDF g\u1EA7n.", rest: "\u0110\u1EE9ng ngh\u1EC9 t\u1EA1i ch\u1ED7, kh\xF4ng t\u1EF1 t\u1EA5n c\xF4ng." };
  var tabs = { stats: "Ch\u1EC9 s\u1ED1", equipment: "Trang b\u1ECB", bag: "H\xE0nh trang", skills: "K\u1EF9 n\u0103ng" };
  function renderCompanionPanel(ui2, body, state2, world2, cards, modes) {
    ensureCompanionProgression(state2);
    ensureCollection(state2);
    ui2.companionSlot ??= "ifrit";
    ui2.companionTab ??= "stats";
    const kind = ui2.companionSlot, d = kind === "ifrit" ? state2.disciple : state2.secondDisciple, tab = ui2.companionTab;
    const refresh = () => ui2.renderModal(state2, world2), persist = () => {
      ensureCollection(state2);
      saveState(state2);
      refresh();
    };
    body.innerHTML = `<div class="companion-toolbar">${["ifrit", "zegion"].map((k, i) => {
      const c2 = k === "ifrit" ? state2.disciple : state2.secondDisciple;
      return `<button class="btn-sm ${k === kind ? "primary" : ""}" data-cslot="${k}">\u0110\u1EC7 t\u1EED ${i + 1} \xB7 ${c2.unlocked ? c2.name : "Ch\u01B0a c\xF3"}</button>`;
    }).join("")}<button class="btn-sm" id="companion-shop">M\u1EDF Shop \u0110\u1EC7 T\u1EED</button></div>`;
    body.querySelectorAll("[data-cslot]").forEach((b) => b.onclick = () => {
      ui2.companionSlot = b.dataset.cslot;
      refresh();
    });
    body.querySelector("#companion-shop").onclick = () => ui2.openModal("discipleShop", state2, world2);
    if (!d.unlocked) {
      body.insertAdjacentHTML("beforeend", `<section class="companion-empty"><img src="assets/painted/feature93-boss.png" alt="Boss Vex"><h3>Ch\u01B0a c\xF3 \u0111\u1EC7 t\u1EED trong \xF4 n\xE0y</h3><p>Nh\xE2n v\u1EADt m\u1EDBi b\u1EAFt \u0111\u1EA7u m\u1ED9t m\xECnh. T\xECm Vex, h\u1EA1 Vex r\u1ED3i Super Vex c\xF9ng s\u1ED1 \u0111\u1EC3 nh\u1EADn \u0111\u1EC7 t\u1EED \u0111i theo.</p><button class="btn-sm primary" id="companion-hunt">T\xECm boss s\u0103n \u0111\u1EC7 t\u1EED</button></section>`);
      body.querySelector("#companion-hunt").onclick = () => ui2.openModal("vexWorld", state2, world2);
      return;
    }
    ensureCompanionEquipment(d);
    Object.assign(d, companionVitals88(state2, d, selectedCompanion(state2, kind).profile));
    const entry = selectedCompanion(state2, kind), gear = companionGearStats(d), auto = d.autoStats;
    body.insertAdjacentHTML("beforeend", `<div class="companion-workspace"><aside class="companion-profile"><div class="companion-stage"><canvas id="companion-preview" width="240" height="300"></canvas></div><h3>${entry.name} <small>Lv.${d.level}</small></h3><p class="companion-growth69">${d.level < 10 ? "S\u01A1 sinh \xB7 d\u1EA1ng nh\u1ECF" : d.level < 20 ? "Thi\u1EBFu nhi \xB7 Lv.10" : "Tr\u01B0\u1EDFng th\xE0nh \xB7 Lv.20"}</p><div class="companion-exp"><span class="companion87-xp-label"><img src="assets/painted/party87-xp.png" alt="">XP ${d.exp || 0} / ${companionXpForNext(d.level)}</span><progress value="${d.exp || 0}" max="${companionXpForNext(d.level)}"></progress></div><div class="companion-modes">${modes.map((m) => `<button title="${modeHints87[m.id]}" class="btn-sm ${m.id === d.mode ? "primary" : ""}" data-cmode="${m.id}">${m.label}</button>`).join("")}</div><small class="companion87-mode-hint">${modeHints87[d.mode]}</small></aside><section class="companion-detail"><nav class="companion-tabs" role="tablist">${Object.entries(tabs).map(([id, label]) => `<button role="tab" aria-selected="${id === tab}" class="${id === tab ? "selected" : ""}" data-ctab="${id}">${label}</button>`).join("")}</nav><div id="companion-tab-content" role="tabpanel"></div></section></div>`);
    const c = body.querySelector("#companion-preview").getContext("2d");
    c.translate(120, 280);
    c.scale(3.3, 3.3);
    drawPixelFighter(c, 0, 0, { skin: entry.skin, disciple: true, level: d.level, animState: "idle", animTime: 0 });
    body.querySelectorAll("[data-ctab]").forEach((b) => b.onclick = () => {
      ui2.companionTab = b.dataset.ctab;
      refresh();
    });
    body.querySelectorAll("[data-cmode]").forEach((b) => b.onclick = () => {
      d.mode = b.dataset.cmode;
      persist();
    });
    const content = body.querySelector("#companion-tab-content");
    if (tab === "stats") {
      content.innerHTML = `<h3>Ti\u1EC1m n\u0103ng t\u1EF1 c\u1ED9ng</h3><p>M\u1ED7i l\u1EA7n l\xEAn c\u1EA5p t\u1EF1 ph\xE2n b\u1ED5 5 \u0111i\u1EC3m \xB7 \u0110\xE3 c\u1ED9ng ${(d.level - 1) * 5} \u0111i\u1EC3m.</p><div class="companion-stat-grid">${Object.entries(auto).map(([k, v]) => `<article><span>${{ STR: "S\u1EE9c m\u1EA1nh", AGI: "Nhanh nh\u1EB9n", VIT: "Th\u1EC3 l\u1EF1c", INT: "Tr\xED l\u1EF1c", SPI: "Tinh th\u1EA7n" }[k]}</span><b>${v + gear[k]}</b><small>Ti\u1EC1m n\u0103ng ${v} + trang b\u1ECB ${gear[k]}</small></article>`).join("")}</div><div class="auto-potential"><small id="companion-vitals">HP ${Math.ceil(d.hp ?? d.maxHp ?? 50)}/${Math.ceil(d.maxHp ?? 50)} \xB7 MP ${Math.ceil(d.mp ?? d.maxMp ?? 50)}/${Math.ceil(d.maxMp ?? 50)} ${d.deadUntil > Date.now() ? "\xB7 H\u1ED3i sinh sau " + Math.ceil((d.deadUntil - Date.now()) / 1e3) + "s" : ""}</small><b>S\u1EE9c \u0111\xE1nh ${Math.round(companionPower(state2, kind))}</b><small>Ch\u1EC9 s\u1ED1 trang b\u1ECB \u0111\u01B0\u1EE3c c\u1ED9ng tr\u1EF1c ti\u1EBFp v\xE0o s\u1EE9c \u0111\xE1nh, t\u1ED1c \u0111\u1ED9 di chuy\u1EC3n v\xE0 h\u1ED3i chi\xEAu.</small></div>`;
    }
    if (tab === "stats" && kind === "ifrit") {
      content.insertAdjacentHTML("beforeend", '<button class="btn-sm" id="companion-settings90">C\xE0i \u0111\u1EB7t h\u1ED7 tr\u1EE3 & d\xF9ng b\xECnh</button>');
      content.querySelector("#companion-settings90").onclick = () => ui2.openModal("settings", state2, world2);
    }
    if (tab === "equipment") {
      content.innerHTML = `<h3>Trang b\u1ECB \u0111ang m\u1EB7c</h3><div class="companion-gear-grid">${Object.values(COMPANION_GEAR).map((spec) => {
        const item = d.equipment[spec.slot];
        return `<article class="companion-gear-slot ${item ? "occupied" : ""}"><img src="assets/painted/equip-${spec.slot}.png" alt=""><b>${item ? spec.name : "\xD4 " + { hat: "b\u0103ng tr\xE1n", robe: "\xE1o cho\xE0ng", staff: "gi\xE1p tay", ring: "nh\u1EABn" }[spec.slot]}</b><small>${item ? "+" + spec.amount + " " + spec.stat : "Ch\u01B0a trang b\u1ECB"}</small>${item ? `<button class="btn-sm" data-cunequip="${spec.slot}">Th\xE1o v\xE0o t\xFAi</button>` : ""}</article>`;
      }).join("")}</div><button class="btn-sm" id="companion-open-bag">M\u1EDF h\xE0nh trang \u0111\u1EC3 m\u1EB7c \u0111\u1ED3</button>`;
      content.querySelector("#companion-open-bag").onclick = () => {
        ui2.companionTab = "bag";
        refresh();
      };
      content.querySelectorAll("[data-cunequip]").forEach((b) => b.onclick = () => {
        unequipCompanionItem(d, b.dataset.cunequip);
        persist();
      });
    }
    if (tab === "bag") {
      content.innerHTML = `<h3>H\xE0nh trang ri\xEAng \xB7 ${d.bag.length} v\u1EADt ph\u1EA9m</h3><p>Trang b\u1ECB v\xE0 t\xFAi \u0111\u1ED3 \u0111i theo \u0111\xFAng \u0111\u1EC7 t\u1EED khi \u0111\u1ED5i \u0111\u1ED9i.</p><div class="companion-bag-grid">${d.bag.map((item) => {
        const spec = COMPANION_GEAR[item.itemId];
        return `<article><img src="assets/painted/equip-${spec.id}.png" alt=""><b>${spec.name}</b><small>+${spec.amount} ${spec.stat}</small><button class="btn-sm primary" data-cequip="${item.uid}">M\u1EB7c trang b\u1ECB</button></article>`;
      }).join("") || "<p>T\xFAi tr\u1ED1ng. Trang b\u1ECB \u0111ang m\u1EB7c n\u1EB1m trong m\u1EE5c Trang b\u1ECB.</p>"}</div>`;
      content.insertAdjacentHTML("beforeend", `<h4>H\u1ED3i ph\u1EE5c cho \u0111\u1EC7 t\u1EED \xB7 d\xF9ng t\u1EEB t\xFAi s\u01B0 ph\u1EE5</h4><div class="companion-consumables">${[["potionsHp", "loot-hp.png", "B\xECnh HP"], ["potionsMp", "loot-mp.png", "B\xECnh MP"], ...Object.entries(state2.inventory.devilFruit || {}).filter(([, n]) => n > 0).map(([lv]) => ["fruit:" + lv, "devil-fruit.png", "Qu\u1EA3 qu\u1EF7 Lv." + lv])].map(([key2, img, name]) => `<button class="btn-sm" data-companion-item="${key2}"><img width="32" src="assets/painted/${img}" alt="">${name}</button>`).join("")}</div>`);
      content.querySelectorAll("[data-companion-item]").forEach((b) => b.onclick = () => {
        useRecoveryItem(state2, b.dataset.companionItem, kind);
        persist();
      });
      content.querySelectorAll("[data-cequip]").forEach((b) => b.onclick = () => {
        equipCompanionItem(d, b.dataset.cequip);
        persist();
      });
    }
    if (tab === "skills") {
      content.innerHTML = cards(state2, kind);
      content.querySelector(".auto-potential")?.remove();
      content.querySelector(".companion-xp")?.remove();
      content.querySelectorAll("[data-party-skill]").forEach((b) => b.onclick = () => window.dispatchEvent(new CustomEvent("companion-skill", { detail: { kind, id: b.dataset.partySkill } })));
    }
  }

  // js/ui.js
  function setHudText(id, text) {
    const el = document.getElementById(id), value = String(text);
    if (el && el.textContent !== value) el.textContent = value;
  }
  function companionCards(state2, kind) {
    const d = kind === "ifrit" ? state2.disciple : state2.secondDisciple;
    const auto = companionAutoStats(d, selectedCompanion(state2, kind).profile);
    return `<div class="auto-potential"><b>Ti\u1EC1m n\u0103ng t\u1EF1 c\u1ED9ng: ${(d.level - 1) * 5} \u0111i\u1EC3m</b><small>STR +${auto.STR} \xB7 AGI +${auto.AGI} \xB7 VIT +${auto.VIT} \xB7 INT +${auto.INT} \xB7 SPI +${auto.SPI}</small></div><div class="companion-xp"><img src="assets/painted/party87-xp.png" alt="XP"><span>Lv.${d.level} \xB7 XP ${d.exp || 0}/${companionXpForNext(d.level)}</span><progress max="${companionXpForNext(d.level)}" value="${d.exp || 0}"></progress></div><div class="party-skills">${companionSkillCatalog(state2, kind).map((s) => {
      const unlocked = d.level >= s.level, asset = companionSkillArtwork87(state2, kind, s.id);
      const dmg = Math.round(companionPower(state2, kind) * s.mult * ({ fireball: 1.65, icelance: 1.15, lightning: 1.85 }[s.id] || 1));
      return `<button class="party-skill ${unlocked ? "" : "locked"}" data-party-kind="${kind}" data-party-skill="${s.id}" ${unlocked ? "" : "disabled"}><img src="assets/painted/${asset}" alt=""><b>${s.name}</b><small>Lv.${s.level} \xB7 ${unlocked ? "\u0110\xE3 m\u1EDF" : "Kh\xF3a"}</small><small>${s.id === "transform" ? "Bi\u1EBFn h\xECnh 10s" : s.id === "clones" ? "2 b\u1EA3n sao \xB7 5,5s" : s.id === "mist" ? "L\xE0m ch\u1EADm 4s" : "S\xE1t th\u01B0\u01A1ng ~" + dmg + (s.id === "icelance" ? " / m\u0169i" : "")}</small><small>H\u1ED3i ${skillCooldown(state2, kind, s.id, s.cd).toFixed(1)}s \xB7 Luy\u1EC7n Lv.${masteryRecord(state2, kind, s.id).level}/9 (${masteryRecord(state2, kind, s.id).exp} XP)</small></button>`;
    }).join("")}</div>`;
  }
  var DISCIPLE_MODES = [
    { id: "attack", label: " T\u1EF1 \u0110\xE1nh" },
    { id: "defend", label: " B\u1EA3o V\u1EC7" },
    { id: "follow", label: " \u0110i Theo" },
    { id: "rest", label: " Ngh\u1EC9 Ng\u01A1i" }
  ];
  var portraitCache = /* @__PURE__ */ new Map();
  function characterPortrait(level, academy, race = "dragon") {
    const key2 = getEvolution(level).id + academy + race;
    if (portraitCache.has(key2)) return portraitCache.get(key2);
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const c = cv.getContext("2d"), g = c.createLinearGradient(0, 0, 128, 128);
    g.addColorStop(0, "#31536d");
    g.addColorStop(1, "#17253c");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
    if (drawPaintedPortrait(c, race)) {
      const data2 = cv.toDataURL();
      portraitCache.set(key2, data2);
      return data2;
    }
    c.translate(64, 232);
    c.scale(4.4, 4.4);
    drawPixelFighter(c, 0, 0, { level, academy, hat: "witch", animState: "idle", animTime: 0 });
    const data = cv.toDataURL();
    portraitCache.set(key2, data);
    return data;
  }
  var UIManager = class {
    constructor(callbacks) {
      this.cb = callbacks;
      this.previewLevel = 1;
      this.previewRace = "dragon";
      this.activeModal = null;
      this.selectedSeed = "huyet_nguyet";
      this.breedSelection = [];
    }
    initTitleScreen(onStartGame, savedState, onLoadSaved) {
      const loadBtn = document.getElementById("btn-continue-game");
      if (savedState && loadBtn) {
        this.savedPreview = savedState;
        this.previewLevel = savedState.level;
        document.getElementById("screen-title").classList.add("has-character");
        document.getElementById("saved-character").classList.remove("hidden");
        setHudText("saved-name", savedState.playerName);
        setHudText("saved-detail", `C\u1EA5p ${savedState.level} \xB7 ${heroRace(savedState).name} \xB7 ${ACADEMIES[savedState.academy]?.name || "Ph\xE1p s\u01B0"} \xB7 ${getProvince(savedState.provinceId).name}`);
        document.querySelector(".preview-caption").textContent = "Nh\xE2n v\u1EADt \u0111\xE3 l\u01B0u c\u1EE7a b\u1EA1n";
        document.querySelector(".subtitle").textContent = "H\xE0nh tr\xECnh c\u1EE7a b\u1EA1n \u0111ang ch\u1EDD.";
        loadBtn.classList.remove("hidden");
        loadBtn.onclick = onLoadSaved;
      }
      document.querySelectorAll("[data-preview-level]").forEach((btn) => {
        btn.onclick = () => {
          this.previewLevel = Number(btn.dataset.previewLevel);
          document.querySelectorAll("[data-preview-level]").forEach((b) => b.classList.toggle("active", b === btn));
        };
      });
      const raceChoices = document.getElementById("hero-race-choices");
      raceChoices.innerHTML = Object.values(HERO_RACES).map((r) => `<button type="button" data-hero-race="${r.id}" aria-pressed="${r.id === "dragon"}" class="race-choice ${r.id === "dragon" ? "active" : ""}"><img src="assets/painted/${r.portrait}" alt=""><span>${r.name}</span></button>`).join("");
      raceChoices.querySelectorAll("[data-hero-race]").forEach((b) => b.onclick = () => {
        this.previewRace = b.dataset.heroRace;
        raceChoices.querySelectorAll("button").forEach((x) => {
          x.classList.toggle("active", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        setHudText("hero-race-description", heroRace(this.previewRace).description);
      });
      const previewName = () => {
        const text = this.savedPreview?.playerName || document.getElementById("inp-char-name").value.trim() || heroRace(this.previewRace).name;
        document.querySelector(".preview-caption").textContent = text;
      };
      document.getElementById("inp-char-name").addEventListener("input", previewName);
      raceChoices.addEventListener("click", previewName);
      previewName();
      const recovery = sessionStorage.getItem("vex_registration_recovery");
      if (recovery) {
        const notice = document.createElement("aside");
        notice.className = "registration-receipt";
        const message = document.createElement("p");
        message.textContent = "\u0110\u0103ng k\xFD th\xE0nh c\xF4ng. L\u01B0u m\xE3 kh\xF4i ph\u1EE5c c\u1EE7a b\u1EA1n: " + recovery;
        const close = document.createElement("button");
        close.type = "button";
        close.textContent = "\u0110\xE3 l\u01B0u m\xE3";
        close.onclick = () => {
          sessionStorage.removeItem("vex_registration_recovery");
          notice.remove();
        };
        notice.append(message, close);
        document.querySelector(".config-pane").prepend(notice);
      }
      const startBtn = document.getElementById("btn-start-game");
      startBtn.onclick = () => {
        const input = document.getElementById("inp-char-name"), name = input.value.trim();
        if (!this.savedPreview && !name) {
          input.reportValidity();
          input.focus();
          return;
        }
        if (this.savedPreview) return onLoadSaved();
        const server = "Th\u0103ng Long";
        const academy = { dragon: "hoa", slime: "thuy", demon: "loi" }[this.previewRace] || "hoa";
        const hat = document.querySelector(".hat-btn.active")?.dataset.hat || "witch";
        onStartGame({ name, server, academy, hat, heroRace: this.previewRace });
      };
      document.querySelectorAll(".acad-card").forEach((btn) => {
        btn.onclick = () => {
          document.querySelectorAll(".acad-card").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        };
      });
      document.querySelectorAll(".hat-btn").forEach((btn) => {
        btn.onclick = () => {
          document.querySelectorAll(".hat-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        };
      });
    }
    refreshCharacterArt() {
      portraitCache.clear();
      const p = document.getElementById("hud-portrait");
      if (p) p.dataset.key = "";
    }
    renderPreview(timeSec2) {
      const cv = document.getElementById("preview-mage-canvas");
      if (!cv || document.querySelector(".vex-auth:not([hidden])") || cv.offsetParent === null) return;
      const previewFrame95 = Math.floor(timeSec2 * 12);
      if (this.previewFrame95 === previewFrame95) return;
      this.previewFrame95 = previewFrame95;
      const ctx = cv.getContext("2d");
      if (cv.width !== 480) {
        cv.width = 480;
        cv.height = 440;
      }
      const academy = this.savedPreview?.academy || document.querySelector(".acad-card.active")?.dataset.acad || "hoa";
      const hat = this.savedPreview?.hat || document.querySelector(".hat-btn.active")?.dataset.hat || "witch";
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.save();
      ctx.translate(240, 365);
      ctx.scale(5.5, 5.5);
      ctx.fillStyle = "#8ce7da22";
      ctx.beginPath();
      ctx.ellipse(0, 0, 21, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      drawPixelFighter(ctx, 0, 0, { race: heroRace(this.savedPreview || this.previewRace).id, level: this.previewLevel, academy, hat, animState: "idle", animTime: timeSec2 });
      ctx.restore();
    }
    updateHud(state2, world2, player2, combat2) {
      if (this.activeModal === "farm" && this.farmTab === "gardener") {
        const status = document.getElementById("gardener103-status");
        if (status) status.textContent = !state2.farm.gardenerEnabled ? "\u0110ang t\u1EAFt." : gardenerSeed103(state2) ? "\u0110ang ch\u0103m s\xF3c v\u01B0\u1EDDn." : "H\u1EBFt h\u1EA1t \u0111\xE3 ch\u1ECDn; v\u1EABn ch\u0103m s\xF3c v\xE0 thu ho\u1EA1ch c\xE2y \u0111ang tr\u1ED3ng.";
      }
      if (this.activeModal === "farm" && this.farmTab === "tree") {
        const b = document.querySelector("#tree-harvest"), t = state2.farm.devilTree;
        if (b && t) {
          const wait = Math.max(0, Math.ceil((t.readyAt - Date.now()) / 1e3));
          b.disabled = wait > 0;
          const fruits = document.querySelector("#tree-fruit-preview");
          if (fruits) fruits.hidden = wait > 0;
          const image = document.querySelector("#tree-stage-image"), src = "assets/painted/devil-tree-" + (wait ? "" : "ripe-") + "lv" + t.level + ".png";
          if (image && image.getAttribute("src") !== src) image.src = src;
          b.textContent = wait ? "\u0110ang m\u1ECDc \xB7 " + wait + "s" : "Thu ho\u1EA1ch";
        }
      }
      const d = state2.derived;
      const active = player2.animTimer > 0 && ["cast", "attack"].includes(player2.animState), clip = SKILL_CLIPS[player2.skillId];
      document.getElementById("hud-overlay").dataset.acting = String(active);
      let castBar = document.getElementById("cast-status");
      if (!castBar) {
        castBar = document.createElement("div");
        castBar.id = "cast-status";
        castBar.innerHTML = "<i></i>";
        document.querySelector(".player-box").append(castBar);
      }
      castBar.hidden = !active;
      castBar.firstElementChild.style.width = `${Math.min(100, (player2.actionTime || 0) / (player2.actionDuration || 0.32) * 100)}%`;
      castBar.title = !active ? "" : clip && (player2.actionTime || 0) < clip.release / d.castSpeedMul ? "\u0110ang t\u1EE5 l\u1EF1c" : "\u0110ang thu th\u1EBF";
      const portrait = document.getElementById("hud-portrait"), portraitKey = getEvolution(state2.level).id + state2.academy + heroRace(state2).id;
      if (portrait && portrait.dataset.key !== portraitKey) {
        portrait.src = characterPortrait(state2.level, state2.academy, heroRace(state2).id);
        portrait.dataset.key = portraitKey;
      }
      const vitals = document.getElementById("companion-vitals");
      if (vitals) {
        const d2 = this.companionSlot === "zegion" ? state2.secondDisciple : state2.disciple;
        vitals.textContent = "HP " + Math.ceil(d2.hp ?? d2.maxHp ?? 50) + "/" + Math.ceil(d2.maxHp ?? 50) + " \xB7 MP " + Math.ceil(d2.mp ?? d2.maxMp ?? 50) + "/" + Math.ceil(d2.maxMp ?? 50) + (d2.deadUntil > Date.now() ? " \xB7 H\u1ED3i sinh " + Math.ceil((d2.deadUntil - Date.now()) / 1e3) + "s" : "");
      }
      const journey = document.getElementById("hud-journey");
      if (journey) {
        const q = currentQuest(state2), accepted = q && state2.acceptedQuestId === q.id, key2 = q ? q.id + ":" + q.progress + ":" + accepted + ":" + q.xp : "complete";
        if (journey.dataset.quest !== key2) {
          journey.dataset.quest = key2;
          journey.replaceChildren();
          const text = document.createElement("div");
          text.textContent = q ? `${q.name}: ${q.progress}/${q.goal}` : "\u0110\xE3 ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5 kh\u1EDFi \u0111\u1EA7u";
          journey.append(text);
          if (q) {
            journey.title = q.hint + ` Th\u01B0\u1EDFng ${q.gold} v\xE0ng, ${q.xp} XP.`;
            const hint = document.createElement("small");
            hint.textContent = accepted ? q.ready ? "Ho\xE0n th\xE0nh \xB7 t\u1EF1 nh\u1EADn th\u01B0\u1EDFng..." : q.hint : "B\u1EA5m khung \u0111\u1EC3 nh\u1EADn nhi\u1EC7m v\u1EE5 ngay.";
            journey.append(hint);
            const reward = document.createElement("strong");
            reward.className = "quest94-reward";
            reward.textContent = "Th\u01B0\u1EDFng nhi\u1EC7m v\u1EE5: +" + q.xp.toLocaleString("vi-VN") + " EXP";
            journey.append(reward);
          }
        }
      }
      const evolutionText = document.getElementById("hud-evolution");
      if (evolutionText) {
        const form = getEvolution(state2.level), next = nextEvolution(state2.level);
        evolutionText.textContent = active ? `${clip && (player2.actionTime || 0) < clip.release / d.castSpeedMul ? "\u0110ang t\u1EE5 l\u1EF1c" : "\u0110ang thu th\u1EBF"} \xB7 ${player2.skillId === "awaken" ? heroRace(state2).awakening : heroSkill(SKILLS.find((s) => s.id === player2.skillId), state2.heroRace)?.name || "\u0110\xE1nh th\u01B0\u1EDDng"}` : `${form.name}  -  ${next ? `Th\u0103ng b\u1EADc Lv.${next.level}` : "B\u1EADc ma ph\xE1p t\u1ED1i cao"}`;
      }
      if (evolutionText && state2.awakenedTimer > 0 && !active) evolutionText.textContent = `${heroRace(state2).awakening} \xB7 ${Math.ceil(state2.awakenedTimer)}s${heroRace(state2).id === "dragon" ? " \xB7 C\xF4ng/Ph\xE9p/Th\u1EE7 \xD72" : ""}`;
      if (evolutionText && active && combat2.queuedSkill) evolutionText.textContent += ` \xB7 Ti\u1EBFp: ${heroSkill(SKILLS.find((s) => s.id === combat2.queuedSkill.skillId), state2.heroRace)?.name || ""}`;
      const needExp = expForNextLevel(state2.level);
      setHudText("hud-name", state2.playerName);
      setHudText("hud-level", `Lv.${state2.level}`);
      setHudText("hud-hp-text", vitalText105(state2.hp, d.maxHp, true));
      setHudText("hud-mp-text", vitalText105(state2.mp, d.maxMp));
      document.getElementById("hud-exp-text").title = "Pet/trang b\u1ECB c\u1ED9ng th\xEAm EXP; cu\u1ED9n EXP +25% trong 15 ph\xFAt. C\u1EA5p c\xE0ng cao c\u1EA7n c\xE0ng nhi\u1EC1u EXP.";
      const expRatio105 = state2.level >= 120 ? 1 : meterRatio105(state2.exp, needExp);
      setHudText("hud-exp-text", state2.level >= 120 ? "EXP \xB7 C\u1EA5p t\u1ED1i \u0111a" : `EXP ${Math.floor(state2.exp).toLocaleString("vi-VN")} / ${needExp.toLocaleString("vi-VN")} \xB7 ${(expRatio105 * 100).toLocaleString("vi-VN", { maximumFractionDigits: 2 })}%`);
      updateMeter105("hud-hp-fill", state2.hp, d.maxHp);
      updateMeter105("hud-mp-fill", state2.mp, d.maxMp);
      updateMeter105("hud-exp-fill", state2.level >= 120 ? needExp : state2.exp, needExp);
      updateCurrency102("hud-gold", state2.gold, "V\xE0ng");
      updateCurrency102("hud-diamonds", state2.diamonds, "Kim c\u01B0\u01A1ng");
      const prov = world2.province;
      const reg = world2.region;
      setHudText("hud-map-title", `${prov.name}`);
      const arrival = document.getElementById("map-arrival88");
      if (arrival) {
        arrival.hidden = !(state2.mapArrival88?.until > Date.now());
        if (!arrival.hidden && arrival.textContent !== state2.mapArrival88.name) arrival.textContent = state2.mapArrival88.name;
      }
      setHudText("hud-map-sub", `${reg.name}  -  ${prov.landmark}`);
      const modeObj = DISCIPLE_MODES.find((m) => m.id === state2.disciple.mode) || DISCIPLE_MODES[0];
      setHudText("btn-disciple-mode", state2.disciple.unlocked ? modeObj.label : "Ch\u01B0a c\xF3 \u0111\u1EC7 t\u1EED");
      document.getElementById("btn-disciple-mode").disabled = !state2.disciple.unlocked;
      const rageButton = document.getElementById("btn-disciple-rage");
      if (rageButton) {
        const d2 = state2.disciple, isIfrit = selectedCompanion(state2, "ifrit").id === "ifrit", label = isIfrit ? "Ifrit" : selectedCompanion(state2, "ifrit").name;
        rageButton.disabled = !d2.unlocked || d2.rageTimer > 0 || d2.rageCooldown > 0;
        rageButton.textContent = !d2.unlocked ? "S\u0103n boss nh\u1EADn \u0111\u1EC7 t\u1EED" : d2.rageTimer > 0 ? `${label}${isIfrit ? " nam" : ""} \xB7 ${Math.ceil(d2.rageTimer)}s` : d2.rageCooldown > 0 ? `Cu\u1ED3ng n\u1ED9 \xB7 ${Math.ceil(d2.rageCooldown)}s` : `${label}${isIfrit ? " n\u1EEF" : ""} \xB7 Cu\u1ED3ng n\u1ED9`;
      }
      const skillHud = document.getElementById("hud-overlay"), race = heroRace(state2);
      if (skillHud) {
        skillHud.dataset.heroRace = race.id;
        if (skillHud.dataset.skillIconRace !== race.id) {
          installSkillArtwork();
          skillHud.dataset.skillIconRace = race.id;
        }
      }
      const dragonButton = document.getElementById("skill-btn-awaken");
      if (dragonButton) dragonButton.dataset.race = race.id;
      const pet = getActivePet(state2);
      setHudText("hud-pet-badge", pet ? ` ${pet.name} Lv.${pet.level}/9 [${pet.tier}]` : " Ch\u01B0a c\xF3 Pet");
      const fusionBtn = document.getElementById("btn-soul-fusion");
      fusionBtn.disabled = !state2.disciple.unlocked;
      if (state2.disciple.fusionTimer > 0) {
        fusionBtn.textContent = ` H\u1EE3p Th\u1EC3 (${Math.ceil(state2.disciple.fusionTimer)}s)`;
        fusionBtn.classList.add("active");
      } else if (state2.disciple.fusionCooldown > 0) {
        fusionBtn.textContent = `H\u1EE3p Th\u1EC3 (${Math.ceil(state2.disciple.fusionCooldown)}s)`;
        fusionBtn.classList.remove("active");
      } else {
        fusionBtn.textContent = " H\u1EE3p Th\u1EC3 Linh H\u1ED3n";
        fusionBtn.classList.remove("active");
      }
      const statBadge = document.getElementById("badge-stat-pts");
      if (statBadge) {
        statBadge.textContent = state2.statPoints > 0 ? state2.statPoints : "";
        statBadge.style.display = state2.statPoints > 0 ? "inline-flex" : "none";
      }
      SKILLS.forEach((base) => {
        const sk = heroSkill(base, state2.heroRace);
        const btn = document.getElementById(`skill-btn-${sk.id}`);
        if (!btn) return;
        const unlock = heroSkillLevel(sk.id), locked = !heroSkillUnlocked(state2, sk.id);
        btn.disabled = locked;
        btn.classList.toggle("level-locked", locked);
        btn.classList.toggle("aura-active", sk.id === "lightning" && (combat2.raceAuras || []).some((a) => a.actor === player2));
        btn.setAttribute("aria-pressed", String(sk.id === "lightning" && (combat2.raceAuras || []).some((a) => a.actor === player2)));
        btn.dataset.unlockLevel = String(unlock);
        btn.dataset.skillNumber = String(SKILLS.findIndex((s) => s.id === sk.id) + 1);
        const label = btn.querySelector("small");
        if (label && label.textContent !== (sk.id === "basic" ? "\u0110\xE1nh" : sk.name) + (sk.id === "lightning" && (combat2.raceAuras || []).some((a) => a.actor === player2) ? " \xB7 B\u1EADt" : "")) label.textContent = (sk.id === "basic" ? "\u0110\xE1nh" : sk.name) + (sk.id === "lightning" && (combat2.raceAuras || []).some((a) => a.actor === player2) ? " \xB7 B\u1EADt" : "");
        let lock = btn.querySelector(".sk-lock");
        if (!lock) {
          lock = document.createElement("span");
          lock.className = "sk-lock";
          btn.append(lock);
        }
        lock.hidden = !locked;
        if (lock.textContent !== "Lv." + unlock) lock.textContent = "Lv." + unlock;
        btn.setAttribute("aria-label", sk.name + (locked ? " \xB7 M\u1EDF \u1EDF Lv." + unlock : ""));
        btn.dataset.skillName = sk.name;
        const mastery = masteryRecord(state2, "hero", sk.id);
        btn.title = `${sk.name} \xB7 ${locked ? "Kh\xF3a \xB7 M\u1EDF \u1EDF" : "\u0110\xE3 m\u1EDF t\u1EEB"} Lv.${unlock} \xB7 ${sk.mp} MP \xB7 H\u1ED3i ${skillCooldown(state2, "hero", sk.id, sk.cd).toFixed(1)}s \xB7 ${sk.desc} \xB7 Luy\u1EC7n Lv.${mastery.level}/9 \xB7 ${mastery.exp}/${mastery.level === 9 ? "MAX" : skillXpForNext(mastery.level)} XP`;
        const cd = combat2.cooldowns[sk.id] || 0;
        const cdEl = btn.querySelector(".sk-cd");
        if (cd > 0.05) {
          if (cdEl.textContent !== cd.toFixed(1)) cdEl.textContent = cd.toFixed(1);
          cdEl.style.display = "flex";
        } else {
          cdEl.style.display = "none";
        }
        btn.classList.toggle("no-mp", state2.mp < sk.mp);
      });
      const announcement = document.getElementById("vex-world-announcement"), message = state2.vexWorld?.messages?.[0];
      if (announcement && message && announcement.textContent !== message.text) announcement.textContent = message.text;
      this.drawRadar(state2, world2, player2);
      if (this.lastHeroLevel102 !== state2.level) {
        const previous = this.lastHeroLevel102;
        this.lastHeroLevel102 = state2.level;
        if (previous !== void 0 && ["stats", "equipment"].includes(this.activeModal)) {
          const body = document.getElementById("modal-body"), y = body.scrollTop;
          this.renderModal(state2, world2);
          body.scrollTop = y;
        }
      }
      const logEl = document.getElementById("hud-log-line");
      if (logEl && state2.logs[0] && logEl.textContent !== state2.logs[0]) logEl.textContent = state2.logs[0];
      updateSkillLoadoutHUD82(state2);
    }
    drawRadar(state2, world2, player2) {
      const cv = document.getElementById("radar-canvas");
      if (cv) drawRadar101(cv, world2, player2);
    }
    cycleDiscipleMode(state2) {
      const idx = DISCIPLE_MODES.findIndex((m) => m.id === state2.disciple.mode);
      const next = DISCIPLE_MODES[(idx + 1) % DISCIPLE_MODES.length];
      state2.disciple.mode = next.id;
      addLog(state2, ` \u0110\u1EC7 t\u1EED chuy\u1EC3n sang ch\u1EBF \u0111\u1ED9: ${next.label}`);
    }
    openModal(name, state2, world2) {
      closeNpc102(this);
      document.querySelectorAll(".item-action-menu").forEach((e) => e.remove());
      document.querySelector(".skills-dock")?.classList.remove("tray-open");
      document.getElementById("btn-skill-tray")?.setAttribute("aria-expanded", "false");
      this.cb.onModalOpen?.();
      if (name === "map") {
        this.selectedMap88 = world2.province.id;
        this.mapNotice88 = "";
      }
      if (name === "farm" && !world2.province.isFarm) {
        window.dispatchEvent(new CustomEvent("travel-farm"));
        return;
      }
      if (name === "inventory") {
        this.equipmentPane98 = "bag";
        name = "equipment";
      }
      if (name === "community") name = "mail";
      this.activeModal = name;
      document.querySelector(".hud-right-col")?.classList.remove("menu-open");
      document.getElementById("btn-menu-tray")?.setAttribute("aria-expanded", "false");
      const modal = document.getElementById("game-modal");
      modal.dataset.view = name;
      modal.classList.remove("hidden");
      this.renderModal(state2, world2);
    }
    closeModal() {
      document.querySelectorAll(".item-action-menu").forEach((e) => e.remove());
      this.activeModal = null;
      document.getElementById("game-modal").classList.add("hidden");
    }
    renderModal(state2, world2) {
      if (!this.activeModal) return;
      const titleEl = document.getElementById("modal-title");
      const bodyEl = document.getElementById("modal-body");
      bodyEl.classList.toggle("character69-equipment", this.activeModal === "equipment");
      if (this.activeModal === "skills") {
        titleEl.textContent = "K\u1EF9 n\u0103ng & ph\xEDm t\u1EAFt";
        renderSkillLoadout82(bodyEl, state2, SKILLS.map((k) => heroSkill(k, state2.heroRace)), () => saveState(state2));
      } else if (this.activeModal === "stats") {
        titleEl.textContent = ` Nh\xE2n V\u1EADt & Ti\u1EC1m N\u0103ng`;
        const needExp = expForNextLevel(state2.level);
        const d = state2.derived;
        const statDefs = [
          { k: "STR", name: "S\u1EE9c M\u1EA1nh (STR)", desc: "T\u0103ng s\xE1t th\u01B0\u01A1ng \u0111\u1EA5m tay & c\u1EADn chi\u1EBFn" },
          { k: "AGI", name: "Nhanh Nh\u1EB9n (AGI)", desc: "T\u0103ng T\u1ED1c \u0111\u1ED9 di chuy\u1EC3n, thi tri\u1EC3n, N\xE9 & Ch\xED M\u1EA1ng" },
          { k: "VIT", name: "Th\u1EC3 L\u1EF1c (VIT)", desc: "T\u0103ng HP t\u1ED1i \u0111a & Ph\xF2ng th\u1EE7 ch\u1ED1ng ch\u1ECBu" },
          { k: "INT", name: "Tr\xED Tu\u1EC7 (INT)", desc: "T\u0103ng MP t\u1ED1i \u0111a & S\xE1t th\u01B0\u01A1ng ph\xE9p thu\u1EADt" },
          { k: "SPI", name: "Tinh Th\u1EA7n (SPI)", desc: "T\u0103ng h\u1ED3i HP/MP & buff Pet / \u0110\u1EC7 t\u1EED" }
        ];
        bodyEl.innerHTML = `
        <p class="auto-potential">M\u1ED7i c\u1EA5p nh\u1EADn 3 ti\u1EC1m n\u0103ng; m\u1ED7i \u0111i\u1EC3m t\u0103ng 1% ph\u1EA7n ch\u1EC9 s\u1ED1 t\u01B0\u01A1ng \u1EE9ng. M\u1ED7i nh\xE1nh t\u1ED1i \u0111a 99 \u0111i\u1EC3m. Ch\u1EC9 s\u1ED1 n\u1EC1n t\u1EF1 t\u0103ng theo \u0111\u01B0\u1EDDng c\u1EA5p c\u1EE7a t\u1EEBng t\u1ED9c.</p><div class="stat-summary-grid">
          <div class="info-pill">C\u1EA5p \u0111\u1ED9: <b>Lv.${state2.level}</b></div>
          <div class="info-pill">\u0110i\u1EC3m Ti\u1EC1m N\u0103ng: <b class="gold-txt">${state2.statPoints}</b></div>
          <div class="info-pill">EXP: <b>${state2.exp.toLocaleString()} / ${needExp.toLocaleString()}</b></div>
          <div class="info-pill">HP t\u1ED1i \u0111a: <b>${d.maxHp}</b> \xB7 MP t\u1ED1i \u0111a: <b>${d.maxMp}</b></div>
          <div class="info-pill">C\xF4ng Ph\xE9p: <b class="cyan-txt">${d.spellAtk}</b> | C\xF4ng V\u1EADt L\xFD: <b>${d.physAtk}</b></div>
          <div class="info-pill">Th\u1EE7: <b>${d.def}</b> | Ch\xED M\u1EA1ng: <b>${(d.critRate * 100).toFixed(2)}%</b></div>
          <div class="info-pill">M\u1ED7i c\u1EA5p: <b>T\u0103ng HP/MP/c\xF4ng n\u1EC1n \xB7 +3 ti\u1EC1m n\u0103ng</b></div>
        </div>
        ${state2.lastLevelGrowth102 ? `<p class="level102-summary">Lv.${state2.lastLevelGrowth102.from} \u2192 ${state2.lastLevelGrowth102.to}: t\u1EF1 t\u0103ng HP +${state2.lastLevelGrowth102.hp}, MP +${state2.lastLevelGrowth102.mp}, C\xF4ng +${state2.lastLevelGrowth102.attack}, Ph\xE9p +${state2.lastLevelGrowth102.spell}. Ch\u1EC9 s\u1ED1 \u0111\u1EA1t gi\u1EDBi h\u1EA1n s\u1EBD gi\u1EEF \u1EDF m\u1EE9c t\u1ED1i \u0111a.</p>` : ""}
        <div class="evolution-roadmap">${EVOLUTIONS.map((e) => `<div class="evolution-step ${state2.level >= e.level ? "unlocked" : ""}"><b>Lv.${e.level}  -  ${e.name}</b><small>${e.description}</small></div>`).join("")}</div>
        <div class="stat-rows">
          ${statDefs.map((sd) => {
          const val = state2.stats[sd.k];
          const pct = Math.min(100, val / STAT_CAP * 100);
          return `
              <div class="stat-row">
                <div class="stat-meta">
                  <b>${sd.name}</b> <span class="cap-badge">${d[sd.k === "INT" ? "intel" : sd.k.toLowerCase()]} t\u1ED5ng \xB7 r\xE8n ${val}/${STAT_CAP}</span>
                  <small>${sd.desc}</small>
                  <div class="cap-bar"><div class="cap-fill" style="width:${pct}%"></div></div>
                </div>
                <div class="stat-actions">
                  <button class="btn-sm" data-stat="${sd.k}" data-amt="1">+1</button>
                  <button class="btn-sm" data-stat="${sd.k}" data-amt="5">+5</button>
                </div>
              </div>`;
        }).join("")}
        </div>
      `;
        bodyEl.querySelectorAll("[data-stat]").forEach((btn) => {
          btn.onclick = () => {
            const res = allocateStat(state2, btn.dataset.stat, Number(btn.dataset.amt));
            if (!res.ok) addLog(state2, res.msg);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
      } else if (this.activeModal === "farm" && state2.provinceId !== "trangtrai") {
        titleEl.textContent = "Trang Tr\u1EA1i";
        bodyEl.innerHTML = '<p>R\u01B0\u01A1ng \u0111\u1ED3, c\xE2y qu\u1EF7 v\xE0 pet gi\u1EEF v\u01B0\u1EDDn n\u1EB1m \u1EDF map Trang Tr\u1EA1i.</p><button class="btn-sm primary" id="travel-farm">\u0110\u1EBFn Trang Tr\u1EA1i</button>';
        bodyEl.querySelector("#travel-farm").onclick = () => {
          this.cb.travelToProvince("trangtrai", false);
          this.closeModal();
        };
      } else if (this.activeModal === "farm" && ["chest", "tree", "pasture", "gardener"].includes(this.farmTab)) {
        titleEl.textContent = "Trang Tr\u1EA1i";
        renderFarmPanel(this, bodyEl, state2, world2);
        farmNav(this, bodyEl, state2, world2);
      } else if (this.activeModal === "farm" && this.farmTab && this.farmTab !== "crops") {
        titleEl.textContent = "Trang Tr\u1EA1i \xB7 Ch\u0103m s\xF3c linh th\xFA";
        renderNursery(this, bodyEl, state2, world2);
      } else if (this.activeModal === "farm") {
        tickFarm(state2);
        const nowSec = Math.floor(Date.now() / 1e3);
        titleEl.textContent = "Trang Tr\u1EA1i \xB7 Tr\u1ED3ng linh th\u1EA3o";
        bodyEl.innerHTML = `
        <div class="farm-header-bar">
          <div>
            <span> H\u1EA1t gi\u1ED1ng:</span>
            ${Object.values(HERBS).map((h) => `
              <button class="btn-chip ${this.selectedSeed === h.id ? "active" : ""}" data-pick-seed="${h.id}">
                <img class="material86-seed-icon" src="assets/painted/${herbArtwork86(h.id, true)}" alt="">${h.name} (${state2.inventory.seeds[h.id] || 0})
              </button>
            `).join("")}
          </div>
          <div class="farm-anti-cheat">
            <span> B\u1EAFt tr\u1ED9m: <b>${state2.farm.thiefCatches}</b> (+${state2.farm.finesCollected.toLocaleString()} V\xE0ng)</span>
            <button class="btn-sm warn" id="btn-test-thief"> M\xF4 Ph\u1ECFng K\u1EBB Tr\u1ED9m</button>
            <button class="btn-sm ${state2.farm.guardPetEnabled ? "ok" : ""}" id="btn-toggle-pet-guard">
              ${state2.farm.guardPetEnabled ? " Pet Gi\u1EEF V\u01B0\u1EDDn: B\u1EACT" : " Pet Gi\u1EEF V\u01B0\u1EDDn: T\u1EAET"}
            </button>
          </div>
        </div>
        <div class="farm-grid">
          ${state2.farm.plots.map((p) => {
          const herb = p.herbId ? HERBS[p.herbId] : null;
          const remain = herb && p.step >= 2 && p.step < 6 ? Math.max(0, herb.growSec - (nowSec - p.plantedAt)) : 0;
          const sigOk = verifyPlotSig(p);
          let btnLabel = "X\u1EDBi \u0110\u1EA5t Ph\xE9p";
          if (p.step === 1) btnLabel = `Gieo ${HERBS[this.selectedSeed].name}`;
          else if (p.step === 2) btnLabel = "T\u01B0\u1EDBi N\u01B0\u1EDBc & B\xF3n Ph\xE2n";
          else if (p.step === 3) btnLabel = `\u0110ang L\u1EDBn (${remain}s)`;
          else if (p.step === 4) btnLabel = " B\u1EAFt S\xE2u / Tr\u1EEB T\xE0!";
          else if (p.step === 5) btnLabel = `Ch\u1EDD Ch\xEDn (${remain}s)`;
          else if (p.step === 6) btnLabel = " Thu Ho\u1EA1ch Ngay!";
          else if (p.step === 7) btnLabel = " D\u1ECDn C\xE2y H\xE9o";
          return `
              <div class="farm-card step-${p.step}">
                <div class="farm-card-top">
                  <b>\xD4 #${p.id + 1}</b>
                  <span class="sig-pill ${sigOk ? "ok" : "bad"}">${sigOk ? "Unix Sig OK" : "Tamper!"}</span>
                </div>
                <div class="farm-step-name">${FARM_STEP_NAMES[p.step]}</div>
                <div class="farm-herb-info">${herb ? herb.name : "Ch\u01B0a c\xF3 linh th\u1EA3o"}</div>
                <div class="farm-trap-line">
                  B\u1EA3o v\u1EC7: ${p.trapType === "linh_cau_bua" ? " Linh C\u1EA9u" : p.trapType === "bua_cam" ? " B\u1EABy B\xF9a C\u1EA1m" : "Tr\u1ED1ng"}
                </div>
                <div class="farm-card-actions">
                  <button class="btn-sm primary" data-farm-act="${p.id}">${btnLabel}</button>
                  <button class="btn-sm" data-farm-trap="${p.id}" data-trap="bua_cam" title="\u0110\u1EB7t B\u1EABy B\xF9a C\u1EA1m (${state2.inventory.traps.bua_cam || 0})"> (${state2.inventory.traps.bua_cam || 0})</button>
                  <button class="btn-sm" data-farm-trap="${p.id}" data-trap="linh_cau_bua" title="\u0110\u1EB7t Linh C\u1EA9u (${state2.inventory.traps.linh_cau_bua || 0})"> (${state2.inventory.traps.linh_cau_bua || 0})</button>
                </div>
              </div>
            `;
        }).join("")}
        </div>
        <div class="herb-stash">
          <b>Kho Linh Th\u1EA3o \u0110\xE3 Thu Ho\u1EA1ch:</b>
          ${Object.values(HERBS).map((h) => `
            <span>${h.name}: <b>${state2.inventory.herbs[h.id] || 0}</b>
              <button class="btn-xs" data-sell-herb="${h.id}">B\xE1n (+${h.sellGold}V)</button>
            </span>
          `).join(" | ")}
        </div>
      `;
        farmNav(this, bodyEl, state2, world2);
        bodyEl.querySelectorAll("[data-pick-seed]").forEach((b) => {
          b.onclick = () => {
            this.selectedSeed = b.dataset.pickSeed;
            this.renderModal(state2, world2);
          };
        });
        bodyEl.querySelectorAll("[data-farm-act]").forEach((b) => {
          b.onclick = () => {
            const res = interactFarmPlot(state2, Number(b.dataset.farmAct), "step", this.selectedSeed);
            addLog(state2, res.msg);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
        bodyEl.querySelectorAll("[data-farm-trap]").forEach((b) => {
          b.onclick = () => {
            const res = interactFarmPlot(state2, Number(b.dataset.farmTrap), "setTrap", b.dataset.trap);
            addLog(state2, res.msg);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
        bodyEl.querySelectorAll("[data-sell-herb]").forEach((b) => {
          b.onclick = () => {
            const id = b.dataset.sellHerb;
            if ((state2.inventory.herbs[id] || 0) > 0) {
              state2.inventory.herbs[id] -= 1;
              state2.gold += HERBS[id].sellGold;
              addLog(state2, ` B\xE1n 1 ${HERBS[id].name} thu +${HERBS[id].sellGold} V\xE0ng.`);
              saveState(state2);
              this.renderModal(state2, world2);
            }
          };
        });
        document.getElementById("btn-test-thief").onclick = () => {
          simulateFarmThiefRaid(state2);
          saveState(state2);
          this.renderModal(state2, world2);
        };
        document.getElementById("btn-toggle-pet-guard").onclick = () => {
          state2.farm.guardPetEnabled = !state2.farm.guardPetEnabled;
          saveState(state2);
          this.renderModal(state2, world2);
        };
      } else if (this.activeModal === "map") {
        titleEl.textContent = "B\u1EA3n \u0111\u1ED3 \xB7 D\u1ECBch chuy\u1EC3n & l\u01B0u map";
        renderTeleportMap88(this, bodyEl, state2, world2);
      } else if (this.activeModal === "pets") {
        titleEl.textContent = " Linh Th\xFA \xB7 F \u2192 E \u2192 D \u2192 C \u2192 B \u2192 A \u2192 S \u2192 SS \u2192 SSR";
        this.breedSelection = this.breedSelection.filter((uid) => state2.pets.some((p) => p.uid === uid) && !state2.farm?.pasturePetUids?.includes(uid));
        const selectedTier = state2.pets.find((p) => p.uid === this.breedSelection[0])?.tier || "F", required = FUSION_COUNTS[selectedTier], fusionInfo = fusionChance(this.breedSelection.map((uid) => state2.pets.find((p) => p.uid === uid)));
        bodyEl.innerHTML = `
        <div class="breed-box">
          <div>
            <b> Dung h\u1EE3p pet c\xF9ng h\u1EA1ng:</b>
            <p class="muted">F/E/D: 2 \xB7 C/B: 3 \xB7 A: 4 \xB7 S: 5 \xB7 SS: 6 \xB7 SSR: 8. T\u1EC9 l\u1EC7 n\u1EC1n: A 50% \xB7 S 45% \xB7 SS 40% \xB7 SSR 35%. \u0110\u1EE7 b\u1ED9 c\xF9ng h\u1EC7 +10 \u0111i\u1EC3m % (A 60%, S 55%). Tr\u1ED9n h\u1EC7: m\u1ED7i pet b\u1ED5 sung c\xF9ng h\u1EC7 con \u0111\u1EA7u +1 \u0111i\u1EC3m %, kh\xE1c h\u1EC7 +0,1 \u0111i\u1EC3m %. Th\xE0nh c\xF4ng l\xEAn h\u1EA1ng k\u1EBF ti\u1EBFp, k\u1EBFt qu\u1EA3 Lv.1; SSR t\u0103ng ch\u1EC9 s\u1ED1. Th\u1EA5t b\u1EA1i gi\u1EEF 1 pet g\u1ED1c c\xF9ng c\u1EA5p/ch\u1EC9 s\u1ED1, ti\xEAu hao s\u1ED1 c\xF2n l\u1EA1i.</p>
          </div>
          <div class="breed-actions">
            <span>\u0110\xE3 ch\u1ECDn: <b>${this.breedSelection.length}/${required}</b> Pet ${selectedTier} \xB7 Th\xE0nh c\xF4ng ${this.breedSelection.length === required ? (fusionInfo.chance * 100).toFixed(1) : "\u2014"}%</span>
            <button class="btn-sm primary" id="btn-breed-pet" ${this.breedSelection.length === required ? "" : "disabled"}> Dung h\u1EE3p</button>

          </div>
        </div>
        <p>Pet r\u01A1i khi h\u1EA1 qu\xE1i: ${PET_TIERS.map((t) => t + " " + (petDropRates(state2)[t] * 100).toFixed(["S", "SS", "SSR"].includes(t) ? 4 : 2) + "%").join(" \xB7 ")} \xB7 May m\u1EAFn ${Number(state2.luck) || 0}%. Ch\u01B0a c\xF3 pet th\xEC h\xE3y ra map chi\u1EBFn \u0111\u1EA5u.</p><div class="pet-grid">
          ${state2.pets.map((p) => {
          ensurePet(p);
          const isActive = p.uid === state2.activePetUid;
          const isSel = this.breedSelection.includes(p.uid);
          return `
              <div class="pet-card tier-${p.tier} ${isActive ? "active" : ""}">
                <div class="pet-head">
                  <img src="assets/painted/pet-portrait-${p.id}.png" width="64" height="64" alt=""><b>${p.name}</b>
                  <span class="tier-badge ${p.tier}">${p.tier}</span>
                </div>
                <small>H\u1EC7 ${ELEMENT_NAMES[petElement(p)] || petElement(p)}</small><small>${p.desc}</small><p>Lv.${p.level}/9 \xB7 XP ${p.exp}/${p.level === 9 ? "MAX" : petXpForNext(p.level)} \xB7 Nh\u1EB7t \u0111\u1ED3 ${petPickupRadius(p)}m</p><small>Th\u01B0\u1EDFng \u0111\xE3 nh\u1EADn: ${p.bonusRolls.map((r) => `${r.stat} +${Math.round(r.value * 100)}%`).join(", ") || "L\xEAn c\u1EA5p \u0111\u1EC3 nh\u1EADn th\u01B0\u1EDFng ng\u1EABu nhi\xEAn"}</small>
                <div class="pet-btns">
                  <button class="btn-xs primary" data-equip-pet="${p.uid}">${isActive ? "\u0110ang Xu\u1EA5t Chi\u1EBFn" : "Xu\u1EA5t Chi\u1EBFn"}</button>
                  ${true ? `<button class="btn-xs ${isSel ? "warn" : ""}" data-sel-breed="${p.uid}" ${state2.farm?.pasturePetUids?.includes(p.uid) ? "disabled" : ""}>${isSel ? "B\u1ECF Ch\u1ECDn" : "Ch\u1ECDn dung h\u1EE3p"}</button>` : ""}
                </div>
              </div>
            `;
        }).join("")}
        </div>
      `;
        this.petView = this.petView || "list";
        bodyEl.insertAdjacentHTML("afterbegin", `<nav class="pet-view-tabs"><button class="btn-sm ${this.petView === "list" ? "primary" : ""}" data-pet-view="list">Danh s\xE1ch pet</button><button class="btn-sm ${this.petView === "fusion" ? "primary" : ""}" data-pet-view="fusion">Dung h\u1EE3p</button></nav>`);
        if (this.petView === "list") {
          bodyEl.querySelector(".breed-box")?.remove();
          bodyEl.querySelectorAll("[data-sel-breed]").forEach((b) => b.remove());
        } else bodyEl.querySelectorAll("[data-equip-pet]").forEach((b) => b.remove());
        bodyEl.querySelectorAll("[data-pet-view]").forEach((b) => b.onclick = () => {
          this.petView = b.dataset.petView;
          this.renderModal(state2, world2);
        });
        bodyEl.querySelectorAll("[data-equip-pet]").forEach((b) => {
          b.onclick = () => {
            if (state2.farm?.pasturePetUids?.includes(b.dataset.equipPet)) return addLog(state2, "\u0110\u01B0a pet v\u1EC1 t\xFAi t\u1EEB n\xF4ng tr\u1EA1i tr\u01B0\u1EDBc khi xu\u1EA5t chi\u1EBFn.");
            state2.activePetUid = b.dataset.equipPet;
            recalcVitality(state2, false);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
        bodyEl.querySelectorAll("[data-sel-breed]").forEach((b) => {
          b.onclick = () => {
            const uid = b.dataset.selBreed;
            if (this.breedSelection.includes(uid)) {
              this.breedSelection = this.breedSelection.filter((x) => x !== uid);
            } else if (this.breedSelection.length === 0 || pTierMatches(state2, this.breedSelection, uid) && this.breedSelection.length < required) {
              this.breedSelection.push(uid);
            }
            this.renderModal(state2, world2);
          };
        });
        const actions = bodyEl.querySelector(".breed-actions");
        if (actions) {
          actions.insertAdjacentHTML("beforeend", '<button class="btn-sm" id="quick-pet-select62">Ch\u1ECDn nhanh pet</button><button class="btn-sm" id="quick-pet-fuse62">Dung h\u1EE3p nhanh 1 l\u01B0\u1EE3t</button>');
          bodyEl.querySelector("#quick-pet-select62").onclick = () => {
            this.breedSelection = quickPetRecipe(state2);
            this.renderModal(state2, world2);
          };
          bodyEl.querySelector("#quick-pet-fuse62").onclick = () => {
            const result = quickFusePets(state2);
            addLog(state2, result.message);
            this.breedSelection = [];
            recalcVitality(state2, false);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        }
        const fusionButton = document.getElementById("btn-breed-pet");
        if (fusionButton) fusionButton.onclick = () => {
          const result = fusePets(state2, this.breedSelection);
          addLog(state2, result.message);
          if (result.ok) {
            this.breedSelection = [];
            recalcVitality(state2, false);
            saveState(state2);
            this.renderModal(state2, world2);
          }
        };
      } else if (this.activeModal === "market") {
        titleEl.textContent = " Ch\u1EE3 Ph\xF9 Th\u1EE7y (Ch\u1EE3 T\u1EF1 Do  -  Thu\u1EBF 5% V\xE0ng / 2% Kim C\u01B0\u01A1ng)";
        const allListings = [...state2.market.myListings, ...state2.market.listings];
        bodyEl.innerHTML = `
        <div class="market-tax-banner">
          <span> Thu\u1EBF giao d\u1ECBch V\xE0ng: <b>5%</b></span>
          <span> Thu\u1EBF giao d\u1ECBch Kim C\u01B0\u01A1ng: <b>2%</b></span>
          <span> \u0110\xE3 thu thu\u1EBF ch\u1ED1ng l\u1EA1m ph\xE1t: <b>${state2.market.totalTaxPaidGold.toLocaleString()} V\xE0ng</b>  -  <b>${state2.market.totalTaxPaidDiamond} KC</b></span>
        </div>
        <div class="market-sell-bar">
          <b>B\xE0y b\xE1n s\u1EA1p h\xE0ng c\u1EE7a b\u1EA1n:</b>
          <select id="mkt-sell-item">
            <option value="stone_5">5 \u0110\xE1 C\u01B0\u1EDDng H\xF3a (G\u1EE3i \xFD 3.200 V\xE0ng)</option>
            <option value="herb_hy">1 Linh Th\u1EA3o Huy\u1EBFt Nguy\u1EC7t (G\u1EE3i \xFD 1.250 V\xE0ng)</option>
            <option value="herb_nt">1 N\u1EA5m T\xEDm C\u1ED5 Ng\u1EEF (G\u1EE3i \xFD 2.100 V\xE0ng)</option>
            <option value="herb_hb">1 Hoa B\u0103ng Tinh Th\u1EC3 (G\u1EE3i \xFD 6 Kim C\u01B0\u01A1ng)</option>
          </select>
          <input id="mkt-sell-price" type="number" value="3200" min="1" style="width:90px">
          <select id="mkt-sell-curr">
            <option value="gold">V\xE0ng (Thu\u1EBF 5%)</option>
            <option value="diamond">Kim C\u01B0\u01A1ng (Thu\u1EBF 2%)</option>
          </select>
          <button class="btn-sm primary" id="btn-list-market"> \u0110\u0103ng B\xE1n</button>
        </div>
        <div class="market-list">
          ${allListings.map((item) => {
          const tax = Math.max(1, Math.ceil(item.price * MARKET_TAX[item.currency]));
          const currIcon = item.currency === "gold" ? " V\xE0ng" : " KC";
          return `
              <div class="mkt-row">
                <div>
                  <b>${item.name}</b> <small class="muted">(${item.seller})</small>
                  <div class="muted">${item.desc}</div>
                </div>
                <div class="mkt-price">
                  <span>${item.price.toLocaleString()} ${currIcon}</span>
                  <small class="muted">Thu\u1EBF ${item.currency === "gold" ? "5%" : "2%"}: ${tax}</small>
                </div>
                <div>
                  ${item.isPlayer ? `<button class="btn-xs warn" data-mkt-simulate-buy="${item.uid}">Kh\xE1ch Mua Ngay</button>` : `<button class="btn-xs primary" data-mkt-buy="${item.uid}">Mua</button>`}
                </div>
              </div>
            `;
        }).join("")}
        </div>
      `;
        document.getElementById("btn-list-market").onclick = () => {
          const key2 = document.getElementById("mkt-sell-item").value;
          const price = Math.max(1, Math.floor(Number(document.getElementById("mkt-sell-price").value) || 100));
          const curr = document.getElementById("mkt-sell-curr").value;
          let name = "", type = "", amount = 1, herbId = null;
          if (key2 === "stone_5") {
            if (state2.inventory.stones < 5) return addLog(state2, "Kh\xF4ng \u0111\u1EE7 5 \u0110\xE1 C\u01B0\u1EDDng H\xF3a!");
            state2.inventory.stones -= 5;
            name = "5 \u0110\xE1 C\u01B0\u1EDDng H\xF3a Linh Th\u1EA1ch";
            type = "stone";
            amount = 5;
          } else {
            const map = { herb_hy: "huyet_nguyet", herb_nt: "nam_tim", herb_hb: "hoa_bang" };
            herbId = map[key2];
            if ((state2.inventory.herbs[herbId] || 0) < 1) return addLog(state2, `Kh\xF4ng \u0111\u1EE7 ${HERBS[herbId].name}!`);
            state2.inventory.herbs[herbId] -= 1;
            name = HERBS[herbId].name;
            type = "herb";
          }
          state2.market.myListings.push({
            uid: "my_" + Date.now(),
            seller: state2.playerName,
            isPlayer: true,
            name,
            type,
            amount,
            herbId,
            price,
            currency: curr,
            desc: "H\xE0ng k\xFD g\u1EEDi Ch\u1EE3 T\u1EF1 Do L\xE0ng Ph\xF9 Th\u1EE7y."
          });
          addLog(state2, ` \u0110\xE3 b\xE0y b\xE1n ${name} v\u1EDBi gi\xE1 ${price} ${curr === "gold" ? "V\xE0ng" : "Kim C\u01B0\u01A1ng"}.`);
          saveState(state2);
          this.renderModal(state2, world2);
        };
        bodyEl.querySelectorAll("[data-mkt-simulate-buy]").forEach((b) => {
          b.onclick = () => {
            const item = state2.market.myListings.find((x) => x.uid === b.dataset.mktSimulateBuy);
            if (!item) return;
            const taxRate = MARKET_TAX[item.currency];
            const tax = Math.max(1, Math.floor(item.price * taxRate));
            const net = Math.max(1, item.price - tax);
            if (item.currency === "gold") {
              state2.gold += net;
              state2.market.totalTaxPaidGold += tax;
            } else {
              state2.diamonds += net;
              state2.market.totalTaxPaidDiamond += tax;
            }
            state2.market.myListings = state2.market.myListings.filter((x) => x.uid !== item.uid);
            addLog(state2, ` B\xE1n th\xE0nh c\xF4ng ${item.name}! Thu v\u1EC1 ${net} (\u0111\xE3 tr\u1EEB thu\u1EBF ${tax}).`);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
        bodyEl.querySelectorAll("[data-mkt-buy]").forEach((b) => {
          b.onclick = () => {
            const item = state2.market.listings.find((x) => x.uid === b.dataset.mktBuy);
            if (!item) return;
            if (item.currency === "gold" && state2.gold < item.price) return addLog(state2, "Kh\xF4ng \u0111\u1EE7 V\xE0ng!");
            if (item.currency === "diamond" && state2.diamonds < item.price) return addLog(state2, "Kh\xF4ng \u0111\u1EE7 Kim C\u01B0\u01A1ng!");
            const tax = Math.max(1, Math.floor(item.price * MARKET_TAX[item.currency]));
            if (item.currency === "gold") {
              state2.gold -= item.price;
              state2.market.totalTaxPaidGold += tax;
            } else {
              state2.diamonds -= item.price;
              state2.market.totalTaxPaidDiamond += tax;
            }
            if (item.type === "stone") state2.inventory.stones += item.amount;
            else if (item.type === "seed") state2.inventory.seeds[item.seedId] = (state2.inventory.seeds[item.seedId] || 0) + item.amount;
            else if (item.type === "petEgg") {
              const poolA = PETS_CATALOG.filter((p) => p.tier === "A");
              const pick2 = poolA[Math.floor(Math.random() * poolA.length)];
              state2.pets.push({ uid: "p_" + Date.now(), ...pick2, level: 1 });
            } else if (item.type === "jewel") {
              const idx = state2.inventory.jewels.findIndex((v) => !v);
              if (idx >= 0) state2.inventory.jewels[idx] = true;
            }
            addLog(state2, ` Mua th\xE0nh c\xF4ng ${item.name}! (Thu\u1EBF th\u1ECB tr\u01B0\u1EDDng: ${tax} ${item.currency === "gold" ? "V\xE0ng" : "KC"})`);
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
      } else if (this.activeModal === "forge") {
        titleEl.textContent = "L\xF2 r\xE8n \xB7 Trang b\u1ECB tr\u1EAFng\u2013\u0111\u1ECF \xB7 T\u1ED1i \u0111a +9";
        renderEquipmentForge(this, bodyEl, state2, world2);
      } else if (this.activeModal === "jewels") {
        titleEl.textContent = " 7 Vi\xEAn Ng\u1ECDc Linh Vi\u1EC7t & Tri\u1EC7u H\u1ED3i C\u1ED5 Long";
        const allReady = state2.inventory.jewels.every(Boolean);
        bodyEl.innerHTML = `
        <p class="muted">S\u0103n Boss Y\xEAu T\u01B0\u1EDBng t\u1EA1i c\xE1c t\u1EC9nh tr\u1ECDng \u0111i\u1EC3m (H\xE0 N\u1ED9i, Qu\u1EA3ng Ninh, Cao B\u1EB1ng, H\xE0 T\u0129nh, Gia Lai, T\xE2y Ninh, C\u1EA7n Th\u01A1) \u0111\u1EC3 thu th\u1EADp \u0111\u1EE7 7 Vi\xEAn Ng\u1ECDc Linh!</p>
        <div class="jewel-grid">
          ${DRAGON_JEWELS.map((j, i) => `
            <div class="jewel-slot ${state2.inventory.jewels[i] ? "owned" : ""}">
              <span class="j-orb">${state2.inventory.jewels[i] ? "" : ""}</span>
              <small>${j}</small>
            </div>
          `).join("")}
        </div>
        <div class="wish-box">
          <b>\u0110i\u1EC1u \u01AF\u1EDBc C\u1ED5 Long Th\u1EA7n Tho\u1EA1i ${allReady ? "(S\u1EB5n s\xE0ng tri\u1EC7u h\u1ED3i!)" : "(Ch\u01B0a \u0111\u1EE7 7 vi\xEAn)"}</b>
          <div class="wish-btns">
            <button class="btn-sm primary" data-wish="gold" ${allReady ? "" : "disabled"}> 100.000 V\xE0ng</button>
            <button class="btn-sm primary" data-wish="stones" ${allReady ? "" : "disabled"}> 25 \u0110\xE1 C\u01B0\u1EDDng H\xF3a</button>
            <button class="btn-sm primary" data-wish="pet" ${allReady ? "" : "disabled"}> Pet C\u1ED5 Long SSR</button>
            <button class="btn-sm primary" data-wish="diamonds" ${allReady ? "" : "disabled"}> 60 Kim C\u01B0\u01A1ng</button>
          </div>
        </div>
      `;
        bodyEl.querySelectorAll("[data-wish]").forEach((b) => {
          b.onclick = () => {
            if (!state2.inventory.jewels.every(Boolean)) return;
            state2.inventory.jewels = [false, false, false, false, false, false, false];
            const w = b.dataset.wish;
            if (w === "gold") state2.gold += 1e5;
            else if (w === "stones") state2.inventory.stones += 25;
            else if (w === "diamonds") state2.diamonds += 60;
            else if (w === "pet") {
              const coLong = PETS_CATALOG.find((p) => p.id === "co_long");
              state2.pets.push({ uid: "p_ssr_" + Date.now(), ...coLong, level: 1 });
            }
            addLog(state2, " C\u1ED5 Long Th\u1EA7n Tho\u1EA1i \u0111\xE3 ban \u0111i\u1EC1u \u01B0\u1EDBc!");
            saveState(state2);
            this.renderModal(state2, world2);
          };
        });
      } else if (this.activeModal === "vexWorld") {
        titleEl.textContent = "Th\u1EBF Gi\u1EDBi \xB7 Vex & Super Vex";
        const w = state2.vexWorld;
        bodyEl.innerHTML = `<div class="vex-world-summary"><b>${state2.vexShared ? "L\u1ECBch th\u1EBF gi\u1EDBi chung \xB7 m\xE1y ch\u1EE7 th\u1EED nghi\u1EC7m" : "L\u1ECBch th\u1EED tr\xEAn thi\u1EBFt b\u1ECB n\xE0y"}</b><p>H\u1EA1 Vex tr\u01B0\u1EDBc, sau \u0111\xF3 h\u1EA1 Super Vex c\xF9ng s\u1ED1 th\u1EE9 t\u1EF1 \u0111\u1EC3 nh\u1EADn \u0111\u1EC7 t\u1EED \u0111i theo. \u0110\xE3 c\xF3 \u0111\u1EC7 t\u1EED \u0111\xF3: nh\u1EADn 1 v\xE9 \u0111\u1ED5i \u0111\u1EC7 t\u1EED. H\u1ED3i sau ${(w?.respawnMs || VEX_RULES.respawnMs) / 6e4} ph\xFAt t\u1EA1i map ng\u1EABu nhi\xEAn.</p><button id="vex-open-map" class="btn-sm">M\u1EDF b\u1EA3n \u0111\u1ED3 t\xECm \u0111\u01B0\u1EDDng</button></div><div class="vex-boss-list">${(w?.encounters || []).map((e) => {
          const p = getProvince(e.mapId), remaining = Math.max(0, Math.ceil((e.readyAt - Date.now()) / 1e3)), name = COMPANION_CATALOG[e.companionId].name;
          return `<article class="vex-boss-row"><img src="assets/painted/${e.stage === "super" ? "super-vex" : "vex"}-portrait.png" alt="" class="vex-boss-thumbnail"><div><b>${vexName(e)}</b><p>${p.name} \xB7 ${e.stage === "cooldown" ? "H\u1ED3i " + Math.floor(remaining / 60) + ":" + String(remaining % 60).padStart(2, "0") : e.stage === "super" ? "D\u1EA1ng Super \u0111ang ho\u1EA1t \u0111\u1ED9ng" : "D\u1EA1ng th\u01B0\u1EDDng \u0111ang ho\u1EA1t \u0111\u1ED9ng"}</p><small>\u0110\u1EC7 t\u1EED \u0111i c\xF9ng: ${name}</small></div></article>`;
        }).join("")}</div><h4>Th\xF4ng b\xE1o th\u1EBF gi\u1EDBi</h4><div class="vex-message-log">${(w?.messages || []).slice(0, 30).map((m) => `<p><b>${m.author}:</b> ${m.text}</p>`).join("")}</div>`;
        bodyEl.querySelector("#vex-open-map").onclick = () => this.openModal("map", state2, world2);
      } else if (this.activeModal === "inventory") {
        titleEl.textContent = "H\xE0nh trang";
        bodyEl.innerHTML = "";
        appendHeroBag(this, bodyEl, state2, world2);
      } else if (this.activeModal === "equipment") {
        titleEl.textContent = "Nh\xE2n v\u1EADt & H\xE0nh trang";
        const d = state2.derived;
        bodyEl.innerHTML = `<div class="equipment-layout"><div class="equipment-surface"><canvas id="equipment-hero" width="240" height="300"></canvas>${EQUIP_SLOTS.map((slot, i) => `<div class="equipment-slot item-${i} ${state2.wornGear?.[slot.id] ? "occupied" : "empty"}"><img src="assets/painted/equip-${slot.id}.png" alt=""><b style="color:${GEAR_COLORS[state2.wornGear?.[slot.id]?.rarity || 0]}!important" title="${state2.wornGear?.[slot.id] ? gearName(state2.wornGear[slot.id]) : slot.name}">${state2.wornGear?.[slot.id] ? gearName(state2.wornGear[slot.id]) : slot.name}</b><small>${state2.wornGear?.[slot.id] ? "C\u01B0\u1EDDng h\xF3a +" + state2.wornGear[slot.id].enhance : state2.equip?.[slot.id] > 0 ? "Trang b\u1ECB c\u01A1 b\u1EA3n +" + state2.equip[slot.id] : "Tr\u1ED1ng"}</small></div>`).join("")}</div><div class="equipment-details"><h3>${state2.playerName} \xB7 Lv.${state2.level}</h3><p>HP ${Math.ceil(d.maxHp).toLocaleString("vi-VN")} \xB7 MP ${Math.ceil(d.maxMp).toLocaleString("vi-VN")}</p><p>C\xF4ng ${Math.round(d.physAtk)} \xB7 Ph\xE9p ${Math.round(d.spellAtk)} \xB7 Th\u1EE7 ${Math.round(d.def)}</p><p>Ch\xED m\u1EA1ng ${(d.critRate * 100).toFixed(2)}%</p><p>Ch\u1EC9 s\u1ED1 n\u1EC1n t\u1EF1 t\u0103ng theo c\u1EA5p v\xE0 t\u1ED9c; m\u1ED7i c\u1EA5p +3 ti\u1EC1m n\u0103ng. \u0110i\u1EC3m ti\u1EC1m n\u0103ng c\u1ED9ng tay c\xF2n ${state2.statPoints}.</p><button class="btn-sm primary" id="equipment-forge">C\u01B0\u1EDDng h\xF3a trang b\u1ECB</button><button class="btn-sm" id="equipment-stats">Ti\u1EC1m n\u0103ng nh\xE2n v\u1EADt</button></div></div>`;
        const cv = bodyEl.querySelector("#equipment-hero"), c = cv.getContext("2d");
        c.translate(120, 280);
        c.scale(3.3, 3.3);
        drawPixelFighter(c, 0, 0, { race: heroRace(state2).id, level: state2.level, academy: state2.academy, animState: "idle", animTime: 0 });
        appendHeroBag(this, bodyEl, state2, world2);
        bodyEl.querySelector("#equipment-forge").onclick = () => this.openModal("forge", state2, world2);
        bodyEl.querySelector("#equipment-stats").onclick = () => this.openModal("stats", state2, world2);
      } else if (this.activeModal === "settings") {
        titleEl.textContent = "C\xE0i \u0111\u1EB7t c\u01A1 ch\u1EBF game";
        renderGameSettings90(this, bodyEl, state2, world2);
      } else if (this.activeModal === "shop") {
        titleEl.textContent = "C\u1EEDa h\xE0ng v\u1EADt ph\u1EA9m";
        renderItemShop(this, bodyEl, state2, world2);
      } else if (["mail", "rank", "attendance", "titles"].includes(this.activeModal)) {
        titleEl.textContent = { mail: "H\xF2m th\u01B0", rank: "B\u1EA3ng x\u1EBFp h\u1EA1ng", attendance: "\u0110i\u1EC3m danh", titles: "Nh\xE2n v\u1EADt \xB7 Danh hi\u1EC7u" }[this.activeModal];
        renderCommunity(this, bodyEl, state2, world2);
      } else if (this.activeModal === "quests") {
        titleEl.textContent = "Nhi\u1EC7m v\u1EE5";
        renderQuestJournal102(this, bodyEl, state2, world2);
      } else if (this.activeModal === "residence") {
        titleEl.textContent = "Tr\u01B0\u1EDFng l\xE0ng \xB7 Nhi\u1EC7m v\u1EE5 & h\u1ED3i sinh";
        const saved = respawnPoint(state2);
        bodyEl.innerHTML = `<section class="companion-empty"><h3>${world2.province.name}</h3><p>\u0110i\u1EC3m h\u1ED3i sinh hi\u1EC7n t\u1EA1i: <b>${getProvince(saved.provinceId).name}</b></p><p>L\u01B0u t\u1EA1i \u0111\xE2y \u0111\u1EC3 khi ch\u1EBFt tr\u1EDF v\u1EC1 b\xEAn NPC, h\u1ED3i \u0111\u1EA7y HP v\xE0 MP. Ch\u1EC9 b\u1ED1n map ch\xEDnh \u0111\u01B0\u1EE3c \u0111\u1EB7t l\xE0m \u0111i\u1EC3m h\u1ED3i sinh.</p><button class="btn-sm primary" id="save-residence">L\u01B0u t\u1ECDa \u0111\u1ED9 t\u1EA1i ${world2.province.name}</button></section>`;
        const q = currentQuest(state2);
        if (q) {
          const box = document.createElement("section");
          box.className = "farm-extension";
          const text = document.createElement("p");
          text.textContent = q.name + " \xB7 " + q.hint + " \xB7 " + q.progress + "/" + q.goal + " \xB7 Th\u01B0\u1EDFng " + q.gold + " v\xE0ng, " + q.xp + " XP, 2 b\xECnh HP v\xE0 2 b\xECnh MP";
          box.append(text);
          const b = document.createElement("button");
          b.className = "btn-sm primary";
          b.textContent = state2.acceptedQuestId === q.id ? q.ready ? "Ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5" : "\u0110ang th\u1EF1c hi\u1EC7n" : "Nh\u1EADn nhi\u1EC7m v\u1EE5";
          b.disabled = state2.acceptedQuestId === q.id && !q.ready;
          b.onclick = () => {
            if (state2.acceptedQuestId !== q.id) acceptQuest(state2);
            else {
              const reward = claimQuest(state2);
              if (reward) grantExp(state2, reward.xp);
            }
            saveState(state2);
            this.renderModal(state2, world2);
          };
          box.append(b);
          bodyEl.append(box);
        }
        bodyEl.querySelector("#save-residence").onclick = () => {
          if (saveRespawnPoint(state2, world2.province.id)) {
            addLog(state2, "\u0110\xE3 l\u01B0u \u0111i\u1EC3m h\u1ED3i sinh t\u1EA1i " + world2.province.name);
            saveState(state2);
            this.renderModal(state2, world2);
          }
        };
      } else if (this.activeModal === "disciple") {
        titleEl.textContent = "\u0110\u1EC7 T\u1EED \xB7 H\u1ED3 s\u01A1 c\xE1 nh\xE2n";
        renderCompanionPanel(this, bodyEl, state2, world2, companionCards, DISCIPLE_MODES);
      } else if (this.activeModal === "discipleShop") {
        titleEl.textContent = "\u0110\u1EC7 t\u1EED \xB7 V\xE9 & hu\u1EA5n luy\u1EC7n";
        renderCompanionShop87(this, bodyEl, state2, world2);
      }
      if (["equipment", "disciple"].includes(this.activeModal)) {
        const owners = document.createElement("nav");
        owners.className = "character69-nav owner90-nav";
        owners.setAttribute("aria-label", "Ch\u1ECDn nh\xE2n v\u1EADt xem h\xE0nh trang");
        owners.innerHTML = [["equipment", "S\u01B0 ph\u1EE5"], ["disciple", "\u0110\u1EC7 t\u1EED"]].map(([id, label]) => `<button class="btn-sm ${this.activeModal === id ? "primary" : ""}" aria-pressed="${this.activeModal === id}" data-owner90="${id}">${label}</button>`).join("");
        bodyEl.prepend(owners);
        owners.querySelectorAll("button").forEach((b) => b.onclick = () => this.openModal(b.dataset.owner90, state2, world2));
      }
      if (["equipment", "stats", "titles"].includes(this.activeModal)) {
        const nav = document.createElement("nav");
        nav.className = "character69-nav";
        nav.innerHTML = [["equipment", "Nh\xE2n v\u1EADt"], ["stats", "Ti\u1EC1m n\u0103ng"], ["titles", "Danh hi\u1EC7u"]].map(([id, name]) => `<button class="btn-sm ${this.activeModal === id ? "primary" : ""}" aria-pressed="${this.activeModal === id}" data-character-tab="${id}">${name}</button>`).join("");
        bodyEl.prepend(nav);
        nav.querySelectorAll("button").forEach((b) => b.onclick = () => this.openModal(b.dataset.characterTab, state2, world2));
      }
      const ownerNav91 = bodyEl.querySelector(".owner90-nav");
      if (ownerNav91) bodyEl.prepend(ownerNav91);
      const characterNav97 = [...bodyEl.querySelectorAll(":scope > .character69-nav")];
      if (characterNav97.length) {
        const group = document.createElement("div");
        group.className = "character97-navigation";
        characterNav97.forEach((nav) => group.append(nav));
        bodyEl.prepend(group);
      }
      installEquipmentLayout98(this, bodyEl);
      normalizeItemIcons91(bodyEl);
      decorateFeaturePanel92(titleEl, bodyEl, this);
    }
  };
  function pTierMatches(state2, selected, uid) {
    return state2.pets.find((p) => p.uid === selected[0])?.tier === state2.pets.find((p) => p.uid === uid)?.tier;
  }

  // js/main.js
  var npcInteraction102 = null;
  var teleportStone88 = null;
  var treeInteraction83 = null;
  var state = null;
  var world = new WorldManager();
  var combat = new CombatManager();
  var renderer = null;
  var ui = null;
  var player = {
    x: 165,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    isGrounded: true,
    isFlying: false,
    dropThroughTimer: 0,
    flip: false,
    animState: "idle",
    animTime: 0,
    animTimer: 0,
    invulnTimer: 0,
    hitFlash: 0,
    ghosts: []
  };
  var disciple = {
    x: 132,
    y: GROUND_Y,
    flip: false,
    animState: "idle",
    animTime: 0,
    attackCd: 0
  };
  var zegion = createZegionActor();
  var keys = {};
  var joy = { active: false, dx: 0, dy: 0 };
  var autoFight = false;
  var timeSec = 0;
  var lastFrameMs = performance.now();
  var farmTickAcc = 0;
  var saveAcc = 0;
  var petAtkAcc = 0;
  var runningGame = false;
  function cancelNavigation90() {
    state.questNavigation = null;
    for (const key2 of Object.keys(keys)) keys[key2] = false;
    joy.active = false;
    joy.dx = joy.dy = 0;
    const base = document.getElementById("joystick-base"), thumb = document.getElementById("joystick-thumb");
    base?.classList.remove("moving");
    if (thumb) thumb.style.transform = "translate(0px, 0px)";
  }
  var vexPolling = false;
  var vexClockAcc = 0;
  function applyVexReward(outcome) {
    state.vexAwarded ??= [];
    if (!outcome?.completed || state.vexAwarded.includes(outcome.id)) return;
    const result = awardVexCompanion(state, outcome.companionId);
    state.vexAwarded.push(outcome.id);
    state.lastRecruitResult = result;
    addLog(state, result.duplicate ? "\u0110\xE3 c\xF3 " + result.name + ": nh\u1EADn 1 v\xE9 \u0111\u1ED5i \u0111\u1EC7 t\u1EED." : "\u0110\xE3 h\u1EA1 Super Vex v\xE0 nh\u1EADn " + result.name + "!");
    saveState(state);
  }
  async function pullVexWorld() {
    if (!runningGame || vexPolling || location.hostname.endsWith("github.io")) return;
    vexPolling = true;
    try {
      for (const e of world.enemies.filter((e2) => e2.encounterId && e2.engaged && Date.now() - (e2.lastCombatAt || 0) < 1e4)) await fetch("api/world/vex/touch", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: e.encounterId, stage: e.vexStage }) });
      const r = await fetch("api/world/vex");
      if (r.ok) {
        const data = await r.json();
        if (data.shared) {
          state.vexShared = true;
          state.vexWorld = data.world;
          for (const reward of data.rewards || []) applyVexReward(reward);
          syncVexMap(state, world);
        } else state.vexShared = false;
      }
    } catch {
    } finally {
      vexPolling = false;
    }
  }
  async function startGameWithState(loadedState) {
    if (!await requireAccount()) return;
    state = suspendRiding(ensureZegion(ensureTransformations(loadedState)));
    state.autoFightMode = 0;
    state.questAutoId105 = null;
    state.questAutoKind105 = null;
    autoFight = false;
    cancelNavigation90();
    grantExp(state, 0);
    if (!heroSkillUnlocked(state, "awaken")) {
      state.awakenedTimer = 0;
      state.heroTransformFlash = 0;
    }
    player.pendingRespawn = state.hp <= 0;
    player.race = heroRace(state).id;
    player.raceForm = heroForm(state);
    combat.pendingMelee = [];
    combat.pendingCasts = [];
    combat.castBeams = [];
    combat.queuedSkill = null;
    combat.meteorStrikes = [];
    combat.fxList = [];
    combat.clones = [];
    combat.raceAuras = [];
    player.actionToken = (player.actionToken || 0) + 1;
    player.actionTime = 0;
    player.animTimer = 0;
    player.skillId = null;
    recalcVitality(state, false);
    state.vexShared = false;
    state.vexPending = [];
    world.loadProvince(state.provinceId || "hanoi");
    syncVexMap(state, world);
    saveState(state);
    player.x = 165;
    player.y = GROUND_Y;
    player.vy = 0;
    player.isGrounded = true;
    player.isFlying = false;
    player.flightExhausted = false;
    player.flightNeedsRelease = false;
    player.flightArtActive = false;
    player.flightArtTime = 0;
    player.flightLandingTimer = 0;
    disciple.x = 132;
    disciple.y = GROUND_Y;
    disciple.vy = 0;
    disciple.isGrounded = true;
    disciple.isFlying = false;
    disciple.cooldowns = {};
    disciple.clones = [];
    disciple.formTimer = 0;
    disciple.pendingAbility = null;
    resetZegion(zegion, player);
    document.getElementById("screen-title").classList.add("hidden");
    document.getElementById("screen-game").classList.remove("hidden");
    runningGame = true;
    installCombatUtilities(state, world, player, ui);
    treeInteraction83 = installDevilTreeInteraction83(state, world, ui, renderer);
    teleportStone88 = installTeleportStone88(state, world, ui, renderer);
    refreshCommunity(state);
    combat.spawnFx(blinkInFx, player.x, player.y, {});
  }
  function travelToProvince(provinceId, viaPortal, entrySide = 1) {
    state.lastAttacker = null;
    const prov = getProvince(provinceId);
    const blocked = player.pendingRespawn ? "" : state.level < prov.minLevel ? `C\u1EA7n Lv.${prov.minLevel} \u0111\u1EC3 v\xE0o ${prov.name}.` : viaPortal ? teleportDestination88(state, provinceId) ? "" : "\u0110i\u1EC3m \u0111\u1EBFn kh\xF4ng h\u1EE3p l\u1EC7." : "";
    if (blocked) {
      if (!state.travelHintAt || Date.now() - state.travelHintAt > 3e3) {
        addLog(state, blocked);
        state.travelHintAt = Date.now();
      }
      return false;
    }
    state.provinceId = prov.id;
    state.revivedUsedInMap = false;
    syncVexMap(state, world);
    world.loadProvince(prov.id);
    syncVexMap(state, world);
    player.x = viaPortal ? teleportStoneX88(prov) : entrySide < 0 ? WORLD_W - 110 : 110;
    player.y = viaPortal ? MONOLITH_Y : GROUND_Y;
    player.vy = 0;
    player.vx = 0;
    player.isGrounded = true;
    player.isFlying = false;
    player.flightExhausted = false;
    player.flightNeedsRelease = false;
    player.flightArtActive = false;
    player.flightArtTime = 0;
    player.flightLandingTimer = 0;
    disciple.x = player.x - 28;
    disciple.y = player.y;
    disciple.vy = 0;
    disciple.isGrounded = player.isGrounded;
    disciple.isFlying = false;
    disciple.clones = [];
    disciple.pendingAbility = null;
    disciple.formTimer = 0;
    resetZegion(zegion, player);
    combat.pendingMelee = [];
    combat.pendingCasts = [];
    combat.castBeams = [];
    combat.queuedSkill = null;
    combat.meteorStrikes = [];
    combat.fxList = [];
    player.actionToken = (player.actionToken || 0) + 1;
    player.actionTime = 0;
    player.animTimer = 0;
    player.skillId = null;
    combat.projectiles = [];
    combat.blackHoles = [];
    combat.clones = [];
    combat.raceAuras = [];
    combat.spawnFx(blinkInFx, player.x, player.y, {});
    addLog(state, `${viaPortal ? " D\u1ECBch chuy\u1EC3n t\u1EDBi" : " \u0110\xE3 \u0111\u1EB7t ch\xE2n t\u1EDBi"} ${prov.name}! ${!state.visitedProvinces.includes(prov.id) ? "B\u1EA5m \u0111\xE1 d\u1ECBch chuy\u1EC3n \u0111\u1EC3 ch\u1ECDn v\xE0 l\u01B0u map." : ""}`);
    if (!state.visitedProvinces.includes(prov.id)) state.visitedProvinces.push(prov.id);
    state.mapArrival88 = { name: prov.name, until: Date.now() + 2400 };
    saveState(state);
    return true;
  }
  function tryInteract() {
    if (Math.hypot(player.x - teleportStoneX88(world.province), player.y - MONOLITH_Y) < 48) {
      ui.selectedMap88 = world.province.id;
      ui.openModal("map", state, world);
      return;
    }
    if (world.province.isFarm) {
      const spot = [[530, "chest", 40], [700, "pasture", 80], [1e3, "tree", 65], [1300, "mounts", 100]].find(([x, , r]) => Math.abs(player.x - x) < r);
      if (spot) {
        if (spot[1] === "tree") {
          treeInteraction83?.activate();
          return;
        }
        ui.farmTab = spot[1];
        ui.openModal("farm", state, world);
        return;
      }
    }
    const npc = villagersFor(world).find((n) => Math.hypot(n.x - player.x, n.y - player.y) < 22);
    if (npc) {
      showNpc102(ui, state, world, npc);
      return;
    }
    const nearFarm = world.province.isFarm && FARM_PLOT_POSITIONS.some((p) => Math.hypot(player.x - p.x, player.y - p.y) < 38);
    if (nearFarm) {
      ui.openModal("farm", state, world);
      return;
    }
    for (const d of [...world.drops]) {
      if (Math.hypot(player.x - d.x, player.y - d.y) < 32) {
        combat.collectDrop(d, state, world);
      }
    }
  }
  function toggleMount() {
    if (MOUNTS_LOCKED) return addLog(state, "C\u01B0\u1EE1i th\xFA \u0111ang t\u1EA1m kh\xF3a. Th\xFA \u0111\xE3 mua v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF.");
    const owned = state.ownedMounts;
    if (owned.length <= 1) {
      addLog(state, "B\u1EA1n ch\u01B0a c\xF3 Th\xFA C\u01B0\u1EE1i ngo\xE0i Ch\u1ED5i Bay! H\xE3y m\u1EDF L\xF2 R\xE8n \u0111\u1EC3 xem Th\xFA C\u01B0\u1EE1i.");
      return;
    }
    const idx = owned.indexOf(state.activeMount);
    state.activeMount = owned[(idx + 1) % owned.length];
    const m = MOUNTS.find((x) => x.id === state.activeMount);
    addLog(state, ` \u0110\u1ED5i tr\u1EA1ng th\xE1i: ${m?.name || "\u0110i B\u1ED9"}`);
  }
  function setAutoMode105(mode, questId = null, kind = null) {
    state.autoFightMode = mode;
    autoFight = mode > 0;
    state.questAutoId105 = questId;
    state.questAutoKind105 = kind;
    if (!autoFight) {
      state.autoReturn = null;
      state.autoHuntPreference = null;
    }
    const button = document.getElementById("btn-auto-fight");
    if (button) {
      button.classList.toggle("active", autoFight);
      button.textContent = questId ? " AUTO: NHI\u1EC6M V\u1EE4" : [" AUTO: T\u1EAET", " AUTO: QU\xC1I", " AUTO: BOSS"][mode];
      button.dataset.autoMode105 = String(mode);
      button.dataset.questAuto105 = questId || "";
    }
  }
  function toggleAutoFight() {
    if (state.questAutoId105) {
      cancelNavigation90();
      setAutoMode105(0);
    } else setAutoMode105(((state.autoFightMode || 0) + 1) % 3);
    addLog(state, autoFight ? "\u0110\xE3 b\u1EADt Auto; t\u1EF1 h\u1ED3i ph\u1EE5c theo ng\u01B0\u1EE1ng trong C\xE0i \u0111\u1EB7t." : "\u0110\xE3 t\u1EAFt Auto.");
  }
  function startQuestAuto105() {
    closeNpc102(ui);
    cancelNavigation90();
    player.isFlying = false;
    state.autoReturn = null;
    state.autoHuntPreference = null;
    const plan = questAutoPlan105(state, world.province), q = plan.quest, route = plan.route;
    if (!q) {
      setAutoMode105(0);
      addLog(state, "\u0110\xE3 ho\xE0n th\xE0nh c\xE1c nhi\u1EC7m v\u1EE5.");
      return;
    }
    if (!plan.mode) {
      setAutoMode105(0);
      addLog(state, q.locked ? "C\u1EA7n Lv." + (q.minLevel || 1) + " \u0111\u1EC3 nh\u1EADn nhi\u1EC7m v\u1EE5." : "Ch\u01B0a c\xF3 map ph\xF9 h\u1EE3p \u0111\u1EC3 l\xE0m nhi\u1EC7m v\u1EE5.");
      return;
    }
    setAutoMode105(plan.mode, q.id, route?.kind);
    if (route?.kind === "inventory") {
      ui.bagFilter68 = route.filter;
      ui.openModal("equipment", state, world);
      addLog(state, "Auto \u0111\xE3 m\u1EDF h\xE0nh trang; ch\u1ECDn v\u1EADt ph\u1EA9m ho\u1EB7c trang b\u1ECB \u0111\u1EC3 ho\xE0n th\xE0nh nhi\u1EC7m v\u1EE5.");
    } else if (route && route.kind !== "reward") state.questNavigation = route;
    addLog(state, "Auto nhi\u1EC7m v\u1EE5: " + q.name);
    saveState(state);
  }
  function setupControls() {
    window.addEventListener("loot-updated91", () => {
      if (["equipment", "disciple"].includes(ui.activeModal) && !document.querySelector(".item-action-menu")) ui.renderModal(state, world);
    });
    window.addEventListener("travel-farm", () => {
      document.querySelector(".hud-right-col")?.classList.remove("menu-open");
      document.getElementById("btn-menu-tray")?.setAttribute("aria-expanded", "false");
      ui.closeModal();
      cancelNavigation90();
      state.autoReturn = null;
      travelToProvince("trangtrai", false);
    });
    setInterval(pullVexWorld, 5e3);
    window.addEventListener("vex-defeat", async (e) => {
      const detail = e.detail, reportState = state;
      try {
        const r = await fetch("api/world/vex/defeat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: detail.id, stage: detail.stage }) }), data = await r.json();
        if (state !== reportState) return;
        if (data.world) state.vexWorld = data.world;
        if (r.ok) applyVexReward(data.outcome);
        else addLog(state, data.error || "Ch\u01B0a x\xE1c nh\u1EADn h\u1EA1 boss");
        state.vexPending = (state.vexPending || []).filter((id) => id !== detail.id);
        syncVexMap(state, world);
        saveState(state);
      } catch {
        if (!detail.retry) addLog(state, "Ch\u01B0a k\u1EBFt n\u1ED1i \u0111\u01B0\u1EE3c m\xE1y ch\u1EE7 x\xE1c nh\u1EADn boss; \u0111ang th\u1EED l\u1EA1i.");
        setTimeout(() => {
          if (runningGame && state === reportState) window.dispatchEvent(new CustomEvent("vex-defeat", { detail: { ...detail, retry: true } }));
        }, 5e3);
      }
    });
    window.addEventListener("hunt-recruit-boss", () => {
      if (runningGame) ui.openModal("vexWorld", state, world);
    });
    window.addEventListener("party-changed", () => {
      disciple.clones = [];
      disciple.pendingAbility = null;
      disciple.formTimer = 0;
      disciple.cooldowns = {};
      resetZegion(zegion, player);
    });
    window.addEventListener("companion-skill", (e) => {
      if (!runningGame) return;
      const { kind, id } = e.detail || {};
      if (!["ifrit", "zegion"].includes(kind)) return;
      const actor = kind === "ifrit" ? disciple : zegion, spec = actorKit(state, kind).find((s) => s.id === id);
      if (!spec || (actor.cooldowns?.[id] || 0) > 0 || actor.actionTimer > 0) return;
      const target = world.enemies.filter((x) => x.hp > 0).sort((x, y) => Math.hypot(x.x - actor.x, x.y - actor.y) - Math.hypot(y.x - actor.x, y.y - actor.y))[0];
      actor.cooldowns ??= {};
      actor.cooldowns[id] = skillCooldown(state, kind, id, spec.cd);
      actor.animState = id === "basic" ? "attack" : "cast";
      actor.actionTime = 0;
      actor.actionDuration = 0.42;
      actor.actionTimer = 0.55;
      actor.pendingAbility = { id, target, remaining: 0.16, manual: true };
      if (!target && ["transform", "clones"].includes(id)) {
        actor.pendingAbility = null;
        castActorAbility(id, actor, kind, state, world, combat, target);
      }
    });
    window.addEventListener("keydown", (e) => {
      if (!runningGame) return;
      const k = e.key.toLowerCase();
      if (ui.npcMenu102) {
        if (k === "escape") closeNpc102(ui);
        return;
      }
      if (ui.activeModal) {
        if (k === "escape") ui.closeModal();
        return;
      }
      if ((state.questNavigation || state.questAutoId105) && ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(k)) {
        state.questNavigation = null;
        keys.a = false;
        keys.d = false;
        if (state.questAutoId105) setAutoMode105(0);
      }
      if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) {
        e.preventDefault();
      }
      if ((k === "w" || k === "arrowup") && !keys[k]) {
        if (player.isGrounded) {
          player.vy = -225;
          player.isGrounded = false;
        } else if (canLift(player, state)) {
          player.isFlying = true;
        }
      }
      if ((k === "s" || k === "arrowdown") && !keys[k]) {
        player.dropThroughTimer = player.isFlying ? 0 : 0.22;
      }
      keys[k] = true;
      const assignedSkill = skillForKey82(state, k), skillByKey = assignedSkill && SKILLS.find((s) => s.id === assignedSkill);
      if (skillByKey) {
        combat.castSkill(skillByKey.id, player, state, world);
      } else if (k === " " || k === "j") {
        combat.castSkill("basic", player, state, world);
      } else if (k === "h" || k === "4") {
        combat.useHerbPotion(player, state);
      } else if (k === "e") {
        tryInteract();
      } else if (k === "r") {
        toggleMount();
      } else if (k === "m" || k === "tab") {
        e.preventDefault();
        ui.openModal("map", state, world);
      }
    });
    const resetInput = () => {
      cancelNavigation90();
      lastFrameMs = performance.now();
    };
    window.addEventListener("blur", resetInput);
    document.addEventListener("visibilitychange", resetInput);
    window.addEventListener("keyup", (e) => {
      keys[e.key.toLowerCase()] = false;
    });
    const jBase = document.getElementById("joystick-base");
    const jThumb = document.getElementById("joystick-thumb");
    if (jBase && jThumb) {
      const updateJoy = (clientX, clientY) => {
        const rect = jBase.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxR = Math.max(8, (rect.width - jThumb.getBoundingClientRect().width) / 2 - 4);
        let dx = clientX - cx, dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = dx / dist * maxR;
          dy = dy / dist * maxR;
        }
        jThumb.style.transform = `translate(${dx}px, ${dy}px)`;
        joy.dx = dx / maxR;
        joy.dy = dy / maxR;
      };
      jBase.addEventListener("pointerdown", (e) => {
        cancelNavigation90();
        joy.active = true;
        jBase.classList.add("moving");
        jBase.setPointerCapture(e.pointerId);
        updateJoy(e.clientX, e.clientY);
      });
      jBase.addEventListener("pointermove", (e) => {
        if (joy.active) updateJoy(e.clientX, e.clientY);
      });
      const endJoy = () => {
        joy.active = false;
        jBase.classList.remove("moving");
        joy.dx = 0;
        joy.dy = 0;
        jThumb.style.transform = "translate(0px, 0px)";
      };
      jBase.addEventListener("pointerup", endJoy);
      jBase.addEventListener("pointercancel", endJoy);
    }
    document.getElementById("btn-modal-close").onclick = () => ui.closeModal();
    const portrait = document.querySelector(".portrait-medallion");
    portrait.setAttribute("role", "button");
    portrait.tabIndex = 0;
    portrait.setAttribute("aria-label", "M\u1EDF b\u1EA3ng nh\xE2n v\u1EADt v\xE0 h\xE0nh trang");
    portrait.onclick = () => {
      ui.equipmentPane98 = "profile";
      ui.openModal("equipment", state, world);
    };
    portrait.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        portrait.click();
      }
    };
    document.getElementById("btn-open-stats").onclick = () => ui.openModal("stats", state, world);
    document.getElementById("btn-open-farm").onclick = () => ui.openModal("farm", state, world);
    document.getElementById("btn-open-map").onclick = () => ui.openModal("map", state, world);
    document.getElementById("btn-map-radar90").onclick = () => ui.openModal("map", state, world);
    document.getElementById("btn-open-pets").onclick = () => ui.openModal("pets", state, world);
    document.getElementById("btn-open-market").onclick = () => ui.openModal("market", state, world);
    document.getElementById("btn-open-forge").onclick = () => ui.openModal("forge", state, world);
    document.getElementById("btn-open-jewels").onclick = () => ui.openModal("jewels", state, world);
    document.getElementById("btn-open-vex-world").onclick = () => ui.openModal("vexWorld", state, world);
    document.getElementById("btn-vex-board").onclick = () => ui.openModal("vexWorld", state, world);
    document.getElementById("btn-open-disciple-shop").onclick = () => ui.openModal("discipleShop", state, world);
    document.getElementById("btn-open-inventory").onclick = () => ui.openModal("inventory", state, world);
    document.getElementById("btn-open-settings90").onclick = () => ui.openModal("settings", state, world);
    document.getElementById("btn-open-disciple").onclick = () => ui.openModal("disciple", state, world);
    document.getElementById("btn-disciple-rage").onclick = () => {
      if (activateDiscipleRage(state)) {
        combat.spawnFx(hitSparkFx, disciple.x, disciple.y - 22, { height: 20 });
        addLog(state, "Ifrit cu\u1ED3ng n\u1ED9: chuy\u1EC3n d\u1EA1ng nam trong 12 gi\xE2y!");
      }
    };
    document.getElementById("btn-disciple-mode").onclick = () => ui.cycleDiscipleMode(state);
    document.getElementById("btn-soul-fusion").onclick = () => {
      if (!state.disciple.unlocked || state.disciple.fusionTimer > 0 || state.disciple.fusionCooldown > 0) return;
      state.disciple.fusionTimer = 60;
      state.disciple.fusionCooldown = 120;
      recalcVitality(state, false);
      combat.spawnFx(blinkInFx, player.x, player.y, {});
      addLog(state, " K\xCDCH HO\u1EA0T H\u1EE2P TH\u1EC2 LINH H\u1ED2N! To\xE0n b\u1ED9 ch\u1EC9 s\u1ED1 t\u0103ng +35% trong 60 gi\xE2y!");
    };
    document.getElementById("btn-reset-save").onclick = () => location.reload();
    document.getElementById("btn-open-quest-journal").onclick = () => ui.openModal("quests", state, world);
    document.getElementById("btn-open-skill-loadout").onclick = () => ui.openModal("skills", state, world);
    SKILLS.forEach((sk) => {
      const btn = document.getElementById(`skill-btn-${sk.id}`);
      if (btn) {
        btn.onclick = () => {
          if (!ui.activeModal) combat.castSkill(sk.id, player, state, world);
        };
        if (sk.id !== "basic") btn.oncontextmenu = (e) => {
          e.preventDefault();
          ui.openModal("skills", state, world);
        };
      }
    });
    document.getElementById("btn-herb-hud").onclick = () => combat.useHerbPotion(player, state);
    document.getElementById("btn-interact-hud").onclick = tryInteract;
    document.getElementById("btn-mount-hud").onclick = toggleMount;
    document.getElementById("btn-mount-hud").disabled = MOUNTS_LOCKED;
    document.getElementById("btn-mount-hud").title = "Th\xFA c\u01B0\u1EE1i \xB7 T\u1EA1m kh\xF3a";
    document.getElementById("btn-mount-hud").setAttribute("aria-label", "Th\xFA c\u01B0\u1EE1i \xB7 T\u1EA1m kh\xF3a");
    const journeyControl = document.getElementById("hud-journey");
    journeyControl.setAttribute("role", "button");
    journeyControl.tabIndex = 0;
    journeyControl.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        journeyControl.click();
      }
    };
    document.getElementById("hud-journey").onclick = startQuestAuto105;
    const questPanel = journeyControl.closest(".journey-panel");
    questPanel.onclick = journeyControl.onclick;
    journeyControl.onclick = null;
    journeyControl.onkeydown = null;
    journeyControl.removeAttribute("role");
    journeyControl.removeAttribute("tabindex");
    questPanel.setAttribute("role", "button");
    questPanel.setAttribute("aria-label", "Nh\u1EADn nhi\u1EC7m v\u1EE5 v\xE0 t\u1EF1 \u0111\u1ED9ng th\u1EF1c hi\u1EC7n");
    questPanel.tabIndex = 0;
    questPanel.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        questPanel.click();
      }
    };
    document.getElementById("btn-item-shop").onclick = () => ui.openModal("shop", state, world);
    document.getElementById("btn-titles").onclick = () => {
      ui.openModal("titles", state, world);
    };
    document.getElementById("btn-community").onclick = () => ui.openModal("mail", state, world);
    document.getElementById("btn-rank69").onclick = () => ui.openModal("rank", state, world);
    document.getElementById("btn-attendance69").onclick = () => ui.openModal("attendance", state, world);
    document.querySelector(".player-box").onclick = () => ui.openModal("equipment", state, world);
    document.getElementById("btn-auto-fight").onclick = toggleAutoFight;
    const jumpBtn = document.getElementById("btn-jump-fly");
    if (jumpBtn) {
      let flightPointer = null;
      jumpBtn.style.touchAction = "none";
      jumpBtn.onpointerdown = (e) => {
        if (e.isPrimary === false) return;
        e.preventDefault();
        flightPointer = e.pointerId;
        jumpBtn.setPointerCapture(e.pointerId);
        keys.w = true;
        if (player.isGrounded) {
          player.vy = -225;
          player.isGrounded = false;
        } else if (canLift(player, state)) player.isFlying = true;
      };
      const releaseFlight = (e) => {
        if (flightPointer === null || e.pointerId !== flightPointer) return;
        flightPointer = null;
        keys.w = false;
      };
      jumpBtn.onpointerup = releaseFlight;
      jumpBtn.onpointercancel = releaseFlight;
      jumpBtn.onlostpointercapture = releaseFlight;
      window.addEventListener("pointerup", releaseFlight);
      window.addEventListener("pointercancel", releaseFlight);
    }
  }
  function updatePlayer(dt) {
    const previousAnimState83 = player.animState;
    player.race = heroRace(state).id;
    player.raceForm = heroForm(state);
    const wasGrounded = player.isGrounded;
    player.landingTimer = Math.max(0, (player.landingTimer || 0) - dt);
    const d = state.derived;
    const activeMount = state.awakenedTimer > 0 ? "none" : state.activeMount;
    const mount = MOUNTS.find((m) => m.id === activeMount) || MOUNTS[0];
    const spd = (d.moveSpeed + 28) * (1 + activeMountBonuses(state).speed);
    let mx = joy.active ? joy.dx : 0;
    let autoLift = false, autoSink = false, autoHover = false;
    const upHeld = keys["w"] || keys["arrowup"] || joy.active && joy.dy < -0.35;
    const downHeld = keys["s"] || keys["arrowdown"] || joy.active && joy.dy > 0.45;
    if (keys["a"] || keys["arrowleft"]) mx -= 1;
    if (keys["d"] || keys["arrowright"]) mx += 1;
    if (autoFight && (!state.questAutoId105 || ["hunt", "boss"].includes(state.questAutoKind105)) && Math.abs(mx) < 0.1 && !upHeld && !downHeld && world.enemies.length > 0) {
      const eligibleEnemies = world.enemies.filter((e) => e.hp > 0 && (state.questAutoKind105 !== "boss" || e.isBoss) && (!e.isBoss || state.autoFightMode === 2 && bossEligible(state.level, world.province, e)));
      const matching = state.autoHuntPreference?.map === world.province.id ? eligibleEnemies.filter((e) => e.fx === state.autoHuntPreference.fx) : [], huntPool = matching.length ? matching : eligibleEnemies;
      let target = huntPool[0], bestD = Infinity;
      for (const e of huntPool) {
        const dist = Math.hypot(e.x - player.x, e.y - player.y);
        if (dist < bestD) {
          bestD = dist;
          target = e;
        }
      }
      const aggressor = eligibleEnemies.find((e) => e.uid === state.lastAttacker);
      if (aggressor) {
        target = aggressor;
        bestD = Math.hypot(target.x - player.x, target.y - player.y);
      }
      if (target) {
        state.lastAttacker = target.uid;
        state.autoHuntTarget = { map: world.province.id, x: target.x, fx: target.fx, name: target.name };
        const dx = target.x - player.x, dy = target.y - player.y;
        if (player.animTimer <= 0) player.flip = dx < 0;
        if (Math.abs(dx) > 26) mx = Math.sign(dx);
        if (dy < -24 && canLift(player, state)) {
          autoLift = true;
          player.isFlying = true;
          player.vy = -125;
        } else if (dy > 24 && !player.isGrounded) {
          autoSink = true;
          player.vy = 135;
        } else if (player.isFlying) {
          autoLift = true;
          autoHover = true;
        }
        if (bestD < 130 && player.animTimer <= 0) {
          for (const id of ensureSkillLoadout82(state)) {
            if (!heroSkillUnlocked(state, id) || (combat.cooldowns[id] || 0) > 0 || id === "lightning" && (combat.raceAuras || []).some((a) => a.actor === player) || id === "awaken" && state.awakenedTimer > 0) continue;
            if (combat.castSkill(id, player, state, world)) break;
          }
        }
        if (bestD < 44 && player.animTimer <= 0 && (combat.cooldowns["basic"] || 0) <= 0) {
          combat.castSkill("basic", player, state, world);
        }
      }
    }
    if (Math.abs(mx) > 0.08) {
      player.vx += (Math.max(-1, Math.min(1, mx)) * spd - player.vx) * (1 - Math.exp(-dt * 26));
      if (player.animTimer <= 0) player.flip = mx < 0;
    } else {
      player.vx *= Math.exp(-dt * 34);
      if (Math.abs(player.vx) < 0.5) player.vx = 0;
    }
    const actualLiftHeld = upHeld || autoLift;
    const liftAllowed = canLift(player, state);
    if (activeMount !== "none") updateMountedFlight(player, actualLiftHeld && liftAllowed, downHeld);
    else if (actualLiftHeld && !player.isGrounded && liftAllowed) player.isFlying = true;
    consumeFlightMP(dt, player, state, actualLiftHeld, downHeld || autoSink, autoHover);
    if (!player.isFlying) {
      if (actualLiftHeld && player.isGrounded && liftAllowed && !downHeld) {
        player.vy = -225;
        player.isGrounded = false;
      }
      player.vy += GRAVITY * dt;
    }
    const prevY = player.y;
    player.x += player.vx * dt;
    player.y += player.vy * dt;
    if (player.dropThroughTimer > 0) player.dropThroughTimer -= dt;
    player.isGrounded = false;
    if (player.vy >= 0 && player.dropThroughTimer <= 0 && !player.isFlying) {
      for (const plat of PLATFORMS) {
        if (player.x >= plat.x - 4 && player.x <= plat.x + plat.w + 4 && prevY <= plat.y + 4 && player.y >= plat.y) {
          player.y = plat.y;
          player.vy = 0;
          player.isGrounded = true;
          player.flightExhausted = false;
          player.isFlying = false;
          break;
        }
      }
    }
    if (player.y >= GROUND_Y) {
      player.y = GROUND_Y;
      player.flightExhausted = false;
      player.vy = 0;
      player.isGrounded = true;
      player.isFlying = false;
    }
    if (player.y < 44) {
      player.y = 44;
      if (player.vy < 0) player.vy = 0;
    }
    player.flightLandingTimer = Math.max(0, (player.flightLandingTimer || 0) - dt);
    if (player.isGrounded) {
      if (player.flightArtActive) player.flightLandingTimer = 0.12;
      player.flightArtActive = false;
      player.flightArtTime = 0;
    } else if (player.isFlying || actualLiftHeld && liftAllowed) {
      if (!player.flightArtActive) player.flightArtTime = 0;
      player.flightArtActive = true;
      player.flightArtTime = (player.flightArtTime || 0) + dt;
    }
    player.x = Math.max(20, Math.min(WORLD_W - 20, player.x));
    const manualEdge101 = keys.a || keys.d || keys.arrowleft || keys.arrowright || joy.active && Math.abs(joy.dx) > 0.08;
    if (gameOption90(state, "edgeTravel") && (!autoFight || manualEdge101) && !state.questNavigation && !ui.activeModal && !player.pendingRespawn) {
      const direction = crossedMapExit(player.x, mx, 20, WORLD_W - 20);
      const destination = direction && edgeDestination(world.province.id, direction);
      if (destination) travelToProvince(destination.id, false, direction);
    }
    if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
    if (player.hitFlash > 0) player.hitFlash = Math.max(0, player.hitFlash - dt);
    player.ghosts.forEach((g) => {
      g.alpha -= dt * 2.4;
    });
    player.ghosts = player.ghosts.filter((g) => g.alpha > 0.05);
    if (!wasGrounded && player.isGrounded) player.landingTimer = 0.16;
    if (player.animTimer > 0) {
      player.actionTime = (player.actionTime || 0) + dt;
      player.animTimer -= dt;
    } else if (player.isFlying || !player.isGrounded) {
      player.animState = player.isFlying ? "fly" : "jump";
    } else {
      player.animState = Math.abs(player.vx) > 6 ? "walk" : "idle";
    }
    player.runStartElapsed = player.animState === "walk" ? previousAnimState83 === "walk" ? (player.runStartElapsed || 0) + dt : 0 : -1;
    player.animTime += dt;
    const prov = world.province;
    if (!state.visitedProvinces.includes(prov.id) && state.level >= prov.minLevel) {
      if (Math.hypot(player.x - teleportStoneX88(world.province), player.y - MONOLITH_Y) < 32) {
        state.visitedProvinces.push(prov.id);
        combat.spawnFx(blinkInFx, teleportStoneX88(world.province), MONOLITH_Y, {});
        addLog(state, ` Ch\u1EA1m C\u1ED9t \u0110\xE1 Linh M\u1EA1ch! \u0110\xE3 m\u1EDF kh\xF3a Waypoint Xanh cho ${prov.name}.`);
        saveState(state);
      }
    }
    for (const drop of [...world.drops]) {
      if (Math.hypot(player.x - drop.x, player.y - drop.y) < 22) {
        combat.collectDrop(drop, state, world);
      }
    }
  }
  function updateDiscipleAndPet(dt) {
    vexClockAcc += dt;
    if (vexClockAcc >= 1) {
      vexClockAcc = 0;
      syncVexMap(state, world);
      if (ui.activeModal === "vexWorld") ui.renderModal(state, world);
    }
    tickTransformations(state, dt);
    const disc = state.disciple;
    if (disc.fusionTimer > 0) {
      disc.fusionTimer = Math.max(0, disc.fusionTimer - dt);
      if (disc.fusionTimer === 0) recalcVitality(state, false);
    }
    if (disc.fusionCooldown > 0) disc.fusionCooldown = Math.max(0, disc.fusionCooldown - dt);
    if (disciple.attackCd > 0) disciple.attackCd = Math.max(0, disciple.attackCd - dt);
    const d = state.derived;
    if (supportReady90(state) && gameOption90(state, "supportHp") && state.hp / d.maxHp * 100 < disc.autoHealHpPct && state.inventory.potionsHp > 0) {
      state.inventory.potionsHp -= 1;
      state.hp = Math.min(d.maxHp, state.hp + Math.floor(d.maxHp * 0.45));
      combat.triggerHealFx(player.x, player.y);
      addLog(state, " \u0110\u1EC7 t\u1EED t\u1EF1 \u0111\u1ED9ng b\u01A1m b\xECnh HP cho s\u01B0 ph\u1EE5!");
    }
    if (supportReady90(state) && gameOption90(state, "supportMp") && state.mp / d.maxMp * 100 < disc.autoHealMpPct && state.inventory.potionsMp > 0) {
      state.inventory.potionsMp -= 1;
      state.mp = Math.min(d.maxMp, state.mp + Math.floor(d.maxMp * 0.5));
      addLog(state, " \u0110\u1EC7 t\u1EED t\u1EF1 \u0111\u1ED9ng b\u01A1m b\xECnh MP cho s\u01B0 ph\u1EE5!");
    }
    updateAbilityCompanion(dt, disciple, "ifrit", player, state, world, combat);
    magnetLoot(dt, state, world, player, [{ ...disciple, enabled: disc.unlocked && !(disc.deadUntil > Date.now()) && gameOption90(state, "companionLoot") && disc.mode !== "rest" }, { ...zegion, enabled: state.secondDisciple.unlocked && !(state.secondDisciple.deadUntil > Date.now()) && gameOption90(state, "companionLoot") && state.secondDisciple.mode !== "rest" }], (drop) => combat.collectDrop(drop, state, world));
    const pet = getActivePet(state);
    if (pet) {
      petAtkAcc += dt;
      if (petAtkAcc >= 1.6) {
        petAtkAcc = 0;
        if (pet.mpRegen && !player.isFlying) state.mp = Math.min(d.maxMp, state.mp + pet.mpRegen);
        if (pet.atkPct && world.enemies.length > 0) {
          const nearest = world.enemies.find((e) => Math.hypot(e.x - player.x, e.y - player.y) < 180);
          if (nearest) {
            combat.spawnFx(hitSparkFx, nearest.x, nearest.y - 12, { height: 10 });
            if (grantPetXP(pet, 30)) recalcVitality(state, false);
            combat.damageEnemy(nearest, d.spellAtk * pet.atkPct * (1 + (pet.level - 1) * 0.12), state, world, player);
          }
        }
      }
    }
  }
  function onEnemyAttackPlayer(e) {
    if (player.invulnTimer > 0 || player.pendingRespawn) return;
    state.lastAttacker = e.uid;
    state.combatAt = Date.now();
    e.lastCombatAt = Date.now();
    e.engaged = true;
    for (const [actor, config] of [[disciple, state.disciple], [zegion, state.secondDisciple]]) {
      if (config?.unlocked && !(config.deadUntil > Date.now()) && Math.hypot(e.x - actor.x, e.y - actor.y) < 35 && Math.hypot(e.x - actor.x, e.y - actor.y) < Math.hypot(e.x - player.x, e.y - player.y)) {
        hurtCompanion(config, e.atk);
        actor.hitFlash = 0.2;
        return;
      }
    }
    const d = state.derived;
    if (Math.random() < d.dodgeRate) return;
    const dmg = mitigatedDamage102(e.atk, d.def);
    state.hp -= dmg;
    player.hitFlash = 0.2;
    if (state.hp <= 0) {
      if (autoFight) {
        state.autoReturn = { ...state.autoHuntTarget || { map: world.province.id, x: player.x }, y: player.y };
        state.autoHuntPreference = { ...state.autoReturn };
      }
      state.hp = 0;
      player.pendingRespawn = true;
    }
  }
  function loop(nowMs) {
    const dt = Math.min(0.05, (nowMs - lastFrameMs) / 1e3);
    lastFrameMs = nowMs;
    timeSec += dt;
    if (!runningGame) {
      ui.renderPreview(timeSec);
      requestAnimationFrame(loop);
      return;
    }
    if (state.awakenedTimer > 0) {
      if (tickHeroAwakening(state, dt)) {
        state.heroTransformFlash = 0.5;
        recalcVitality(state, false);
      }
    }
    if (state.hp <= 0) player.pendingRespawn = true;
    const d = state.derived;
    state.auraMaintained = (combat.raceAuras || []).some((a) => !a.echo && a.actor === player);
    recoverParty(state, dt, player);
    tickAutoRecovery95(state, dt);
    if (state.questNavigation) {
      const route = typeof state.questNavigation === "string" ? { map: state.questNavigation, x: 220, kind: "accept" } : state.questNavigation;
      if (route.questId && currentQuest(state)?.id !== route.questId) {
        state.questNavigation = null;
        keys.a = false;
        keys.d = false;
        if (state.questAutoId105) setAutoMode105(0);
      } else if (world.province.id !== route.map) {
        if (travelToProvince(route.map, true) === false) {
          state.questNavigation = null;
          keys.a = false;
          keys.d = false;
          if (state.questAutoId105) setAutoMode105(0);
        }
      } else {
        const delta = route.x - player.x;
        keys.d = delta > 12;
        keys.a = delta < -12;
        if (Math.abs(delta) <= 12) {
          keys.a = false;
          keys.d = false;
          const waiting = route.kind === "harvest" && Date.now() < (state.farm.devilTree?.readyAt || 0);
          if (!waiting) {
            state.questNavigation = null;
            if (route.kind === "accept") {
              const accepted = acceptQuest(state);
              if (accepted) addLog(state, "\u0110\xE3 nh\u1EADn nhi\u1EC7m v\u1EE5: " + accepted.name);
            } else if (route.kind === "harvest") treeInteraction83?.activate();
            else if (route.kind === "boss" || route.kind === "hunt") addLog(state, currentQuest(state)?.hint || "\u0110\xE3 t\u1EDBi khu v\u1EF1c nhi\u1EC7m v\u1EE5.");
            saveState(state);
          }
        }
      }
    }
    updatePlayer(dt);
    updateDiscipleAndPet(dt);
    updateZegion(dt, zegion, player, state, world, combat);
    world.update(dt, player, onEnemyAttackPlayer);
    if (player.pendingRespawn) {
      cancelNavigation90();
      const home = respawnPoint(state);
      travelToProvince(home.provinceId, false);
      player.x = home.x;
      player.y = home.y;
      player.isGrounded = true;
      player.pendingRespawn = false;
      player.invulnTimer = 2;
      if (state.autoReturn) state.autoReturn.resumeAt = Date.now() + 3e3;
      disciple.x = home.x - 54;
      disciple.y = home.y;
      resetZegion(zegion, player);
      state.hp = state.derived.maxHp;
      state.mp = state.derived.maxMp;
      addLog(state, "Tr\u1ECDng th\u01B0\u01A1ng! \u0110\xE3 h\u1ED3i sinh t\u1EA1i " + world.province.name + " theo t\u1ECDa \u0111\u1ED9 \u0111\xE3 l\u01B0u.");
      saveState(state);
    }
    combat.update(dt, player, state, world);
    if (state.statsDirty) {
      delete state.statsDirty;
      recalcVitality(state, false);
    }
    if (state.autoReturn && autoFight && !player.pendingRespawn && Date.now() >= (state.autoReturn.resumeAt || 0)) {
      const back = state.autoReturn;
      if (world.province.id !== back.map) travelToProvince(back.map, false);
      else {
        if (Math.abs(player.x - back.x) > 10) player.x += (back.x - player.x) * Math.min(1, dt * 3);
        else state.autoReturn = null;
      }
    }
    const quest = currentQuest(state);
    if (quest?.ready && state.acceptedQuestId === quest.id) {
      const reward = claimQuest(state);
      if (reward) {
        if (state.questAutoId105 === reward.id) {
          cancelNavigation90();
          setAutoMode105(0);
        }
        grantExp(state, reward.xp);
        addLog(state, "T\u1EF1 nh\u1EADn th\u01B0\u1EDFng: " + reward.name);
        saveState(state);
        if (["residence", "quests"].includes(ui.activeModal)) ui.renderModal(state, world);
      }
    }
    farmTickAcc += dt;
    if (farmTickAcc >= 1) {
      farmTickAcc = 0;
      tickFarm(state);
      if (tickGardener(state)) saveState(state);
      if (ui.activeModal === "farm" && !["tree", "chest", "pasture"].includes(ui.farmTab)) ui.renderModal(state, world);
    }
    saveAcc += dt;
    if (saveAcc >= 10) {
      saveAcc = 0;
      saveState(state);
      if (!document.hidden) refreshCommunity(state, "heartbeat");
    }
    renderer.render(dt, timeSec, state, world, player, disciple, combat, zegion);
    npcInteraction102?.update();
    treeInteraction83?.update();
    teleportStone88?.update();
    if (!ui.lastHudAt || nowMs - ui.lastHudAt >= 80) {
      ui.updateHud(state, world, player, combat);
      ui.lastHudAt = nowMs;
    }
    requestAnimationFrame(loop);
  }
  async function initApp() {
    const authenticated = await accountReady;
    installIcons();
    installHudAssetMetrics101();
    installGroupedMenu98();
    installFeatureDock103();
    const menu = document.getElementById("btn-menu-tray");
    menu.addEventListener("click", () => {
      const open = document.querySelector(".hud-right-col").classList.toggle("menu-open");
      menu.setAttribute("aria-expanded", String(open));
    });
    const tray = document.getElementById("btn-skill-tray");
    tray.addEventListener("click", () => {
      const open = document.querySelector(".skills-dock").classList.toggle("tray-open");
      tray.setAttribute("aria-expanded", String(open));
    });
    const canvas = document.getElementById("game-canvas");
    const textCanvas = document.getElementById("ui-text-canvas");
    renderer = new PixelRenderer(canvas, textCanvas);
    ui = new UIManager({ onModalOpen: cancelNavigation90, travelToProvince: (...args) => {
      cancelNavigation90();
      state.autoReturn = null;
      return travelToProvince(...args);
    } });
    npcInteraction102 = installNpc102(() => state, world, ui, renderer);
    const loaded = loadState();
    if (loaded?.tampered) {
      alert(" Ph\xE1t hi\u1EC7n d\u1EEF li\u1EC7u l\u01B0u tr\u1EEF b\u1ECB ch\u1EC9nh s\u1EEDa tr\xE1i ph\xE9p! H\u1EC7 th\u1ED1ng Anti-Cheat \u0111\xE3 kh\u1EDFi t\u1EA1o l\u1EA1i nh\xE2n v\u1EADt an to\xE0n.");
      clearSavedState();
    }
    ui.initTitleScreen(
      async (cfg) => {
        if (!await requireAccount()) return;
        const fresh = createInitialState(cfg);
        saveState(fresh);
        startGameWithState(fresh);
      },
      loaded?.state || null,
      () => {
        if (loaded?.state) startGameWithState(loaded.state);
      }
    );
    setupControls();
    window.addEventListener("vex-auth-required", () => {
      runningGame = false;
      document.getElementById("screen-game").classList.add("hidden");
      document.getElementById("screen-title").classList.remove("hidden");
    });
    const artPreview = document.getElementById("preview-mage-canvas"), artCaption = document.querySelector(".preview-caption"), captionText = artCaption.textContent;
    artPreview.style.opacity = "0";
    artPreview.style.transition = "opacity 160ms";
    artCaption.textContent = "\u0110ang t\u1EA3i \u1EA3nh nh\xE2n v\u1EADt\u2026";
    const enterButtons = ["btn-start-game", "btn-continue-game"].map((id) => document.getElementById(id)), entryLabels95 = enterButtons.map((b) => b.textContent);
    enterButtons.forEach((b) => {
      b.disabled = true;
      b.textContent = "\u0110ang chu\u1EA9n b\u1ECB\u2026";
    });
    const refreshPreview95 = () => {
      if (!paintedRaceReady95(heroRace(ui.savedPreview || ui.previewRace).id)) return;
      artPreview.style.opacity = "1";
      artCaption.textContent = loaded?.state?.playerName || document.getElementById("inp-char-name").value.trim() || heroRace(ui.previewRace).name;
    };
    window.addEventListener("painted-character-update95", refreshPreview95);
    document.getElementById("hero-race-choices").addEventListener("click", () => {
      artPreview.style.opacity = paintedRaceReady95(heroRace(ui.savedPreview || ui.previewRace).id) ? "1" : "0";
      refreshPreview95();
    });
    Promise.all([loadPaintedAssets(), loadPaintedEnvironment()]).then(() => {
      ui.refreshCharacterArt();
      artPreview.style.opacity = "1";
      artCaption.textContent = loaded?.state?.playerName || document.getElementById("inp-char-name").value.trim() || heroRace(ui.previewRace).name;
      enterButtons.forEach((b, i) => {
        b.disabled = !authenticated;
        b.textContent = entryLabels95[i];
      });
      const demoRace = sessionStorage.getItem("vex_demo_enter");
      sessionStorage.removeItem("vex_demo_enter");
      const accountEnter = sessionStorage.getItem("vex_account_enter");
      sessionStorage.removeItem("vex_account_enter");
      if (authenticated && loaded?.state && (accountEnter || demoRace && loaded.state.heroRace === demoRace)) startGameWithState(loaded.state);
    });
    let artRefreshTimer;
    window.addEventListener("painted-environment-update", () => {
      clearTimeout(artRefreshTimer);
      artRefreshTimer = setTimeout(() => {
        renderer.sceneCache = null;
        renderer.backdropCache = null;
      }, 120);
    });
    loadPaintedEnvironment().then(() => {
      installPaintedUI();
      renderer.sceneCache = null;
      renderer.backdropCache = null;
    });
    requestAnimationFrame(loop);
  }
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();
