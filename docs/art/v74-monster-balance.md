# V74 — Intrinsic monster levels and rewards

Normal enemy stats depend on the monster's own integer level (1–120) and explicit species coefficients, not the master's level, map HP templates or equipment. Base wolf Lv1 has100HP/10attack and Lv2 has150HP/13attack. HP=(100+50n)*1.035^max(0,n-1); attack=(10+3n)*the same growth, where n=level-1. All11 current species have distinct HP/attack/EXP coefficients. Base EXP=ceil(25*level^1.65*speciesEXP). Each level strictly raises HP, attack and EXP across the supported range.

Map bosses use4x base HP,2.3x attack,6x EXP and2x gold. Vex/Super Vex multipliers remain above map bosses; their obsolete lower hard caps were removed. Existing Vex encounters migrate to balanceVersion5 with identity and remaining HP fraction preserved; backend migration changes are persisted. Character stat caps are unchanged.

Kill XP compares enemy level against the actual killer's level (master or disciple): equal100%, each higher level+15% up to300%, lower levels multiply by0.85 per gap with1% minimum. Master still receives30% of disciple-earned XP; master's attacks do not grant disciple XP. Floating-point rounding at115% is handled.

Validation:202 unit tests pass, including all species at every level1–120, actual kill reward routing, boss hierarchy and Vex migration. Browser spawn check covers80 normal enemies plus one boss, verifies generated HP/attack/EXP against species and level, and confirms distinct XP values. Production build passes; preview restarted with persistent data and returns HTTP200.
