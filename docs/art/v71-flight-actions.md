# V71 — Flight and companion actions

Three races share takeoff, horizontal travel, casting and descent pose selection. Slime and Demon receive eight painted frames matching Dragon's travel silhouette. Each race uses one standing reference scale rather than stretching individual poses to the same bounding height.

58 new companion drawings fill baby and child takeoff, travel, ground casting, airborne casting, hurt and landing, plus missing adult Ifrit and Zegion flight/cast/hurt/landing actions. Existing adult Lumier and Azur actions remain in use. Growth continues to use Lv1–5 baby, Lv10 child and Lv20 adult reference heights. Source sheets and extracted filenames are recorded in v71-sources.json; actions71-geometry.js registers body baselines and hand origins.

Holding flight drains MP, including while hovering during an attack. Releasing, cancelling or releasing outside the button ends flight. MP depletion latches until release and landing, preventing repeated ground hops. Auto flight can hold altitude near its target. Companions follow their owner's flight while fighting; hurt flash now expires and landing animations have a finite timer.

Validation: 191 unit tests pass. Browser interaction checks pass for all three races: ascent, paid combat hover, release outside the button, exhaustion and no repeated jumping. Body-size and foot-baseline checks pass. Visual galleries cover 36 companion action cases, 16 growth cases and eight racial flight frames. Production build succeeds; local preview returns HTTP 200.
