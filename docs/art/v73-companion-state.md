# V73 — Companion state and scale continuity

V72 introduced running/punch artwork whose young character proportions differed from legacy idle artwork. Idle now uses the standing recovery/guard frame of the same character and age set, eliminating the old-to-new idle/run proportion change. Standing growth remains 28/34/48/58.8/64 world pixels at Lv1/5/10/19/20. Bent flying silhouettes retain their native pose height rather than being stretched vertically.

Airborne attacks now select airborne takeoff/flight poses for Ifrit/Zegion and young Lumier/Azur rather than falling through to grounded child punch art. Adult Lumier/Azur select airborne poses for attacks/casts. This reuses existing air artwork; it does not add a newly authored airborne punch cycle.

Companion identity and level are assigned before action selection. Echo creation inherits level, identity and flight state; echoes follow their creator's flight. Character-board companion previews now receive the actual level. Young rendering excludes transformed actors. Adult Lumier/Azur read actor hurt state and use distance-based run timing when available.

Validation: 197 unit tests pass. Browser AI/render exercise covers all four identities at levels1/10/20: 12 scenarios, 5040 update steps and 36 drawn samples across walk/idle/attack/cast/fly/jump. Body height/foot baseline checks and all-three-race flight interaction checks pass. Build succeeds; preview HTTP200. These checks cover the documented transitions, not every game feature.
