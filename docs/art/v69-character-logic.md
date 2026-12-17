# V69 character, community and combat logic

## Character interface

Inventory and paper-doll equipment now open in one character board. Character tabs contain potential and title selection. Duplicate menu buttons for separate inventory/stats/titles are hidden. Mail, weekly ranking and daily attendance have separate entry buttons and windows; no mail/rank/title tab switching inside one community window. The painted frame explicitly overrides the old background illustrations on every modal type.

Three square high-level skills are larger and arranged as a row adjacent to the circular skill fan. Utilities/Auto/target move down into the same cluster. Existing hotkeys, five circular skills and potion shortcuts remain.

## Growth and flight art

16 new toddler frames for four companions: idle, two running contacts and punch. Existing child drawings are used at Lv10–19; existing adult drawings at Lv20+. Lv1–5 has its own toddler appearance, Lv6–9 grows within that stage. Lv10 and Lv20 switch source artwork. New Vex escorts explicitly render as level1, not the adult fallback, and only use close-range punches. Young companion release origins scale with their bodies.

8 new flight drawings give Slime and Demon distinct takeoff, hover, airborne cast and descent poses. Dragon airborne casts use its registered flight cast frames, while punch uses the contact animation. Landing uses descent rather than takeoff.

## Ranking

9 new category/place badges: level, disciple and gold boards each have distinct first/gold-crown, second/silver, third/bronze badges. Category, rank and expiry are included in title metadata. Chosen titles persist and appear above the hero with category color and badge; ranked aura size varies with placement. All ranked visuals expire with the weekly title.

## Enemy scaling

Map monsters get individual levels within the map band (up to three levels), and HP/damage/XP use that level. Species HP factors are bounded. Map boss Lv1 stays 50HP/1ATK. Ordinary bosses give four times baseline XP and twice baseline gold; normal/Vex/Super tiers have increasing durability/damage ceilings to avoid identical normal and Super values at the global cap. Vex HP records migrate proportionally with balanceVersion4. No saved player progression is reset.

Normal HP growth 1.08 per level; map boss HP growth1.095 and attack1.10. Tier ceilings HP/ATK: normal62500/299, map boss250000/499, Vex499999/699, Super Vex999999/999. These are curve ceilings, not flat stats. Equipment, mastery, pet buffs and level-gap XP still apply.

## Verification

184 unit tests, including growth stage boundaries, distinct ranking badges, enemy tier scaling and every hero ability on ground/in air. Browser checks cover combined character/bag, potential/title selection and persistence, separate mail/rank/attendance, layout across three sizes, all three combat docks, inventory actions and an art gallery of16 growth previews plus8 flight poses. Art sources and registration geometry are preserved in v69-sources.json and growth69-geometry.js.
