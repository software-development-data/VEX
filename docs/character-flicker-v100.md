# V100 — Character flicker investigation and fixes

A live canvas trace across standing, running, repeated punches and flight showed the hero was submitted at alpha 1, source-over and no brightness filter. Therefore further brightness reductions were not an adequate fix for the reported visual flicker.

Two reproducible defects were identified in Slime/Demon action selection/registration:

- Their four punch poses used absolute .07/.14/.25-second thresholds even when the gameplay action duration changed with casting speed. A browser image comparison found 26 accelerated/slowed pose mismatches. Frames now use action progress normalized to the authored .32-second punch timeline, matching Dragon's existing timing contract.
- Each action clip used its own head-position median as the registration baseline. Relative to the idle body this moved the head approximately 12–14 logical pixels sideways at attack start. The registration generator now shares the idle body anchor with a small authored 2px punch lean / 1px cast lean. Skill origin calculation uses the same updated registration.

Dragon's final recovery pose previously started exactly at the .32-second action end. A queued next attack could replace the action before that pose was presented, snapping from a forward punch straight into the next preparation. The recovery pose now has its own .28–.32-second interval; gameplay impact and total action duration are unchanged. The browser regression also checks its late recovery anchor against idle.

For all three main human races, rest uses one consistent authored idle pose rather than cycling slightly different face/costume drawings. Running, attacks, flight, mounts and transformed/companion animation remain animated. The main hero's final render origin is aligned to physical output pixels, without rounding player/camera physics, to avoid subpixel edge shimmer. The canvas uses the normal composited presentation path rather than requesting desynchronized scanout. The latter is a compatibility measure; a particular device's GPU presentation problem was not reproduced here.

Validation: new browser regression compares 84 race/speed/action-progress combinations at durations .12/.20/.32/.64 seconds, checks all three resting sprites over multiple elapsed times, verifies physical-pixel origins at four scales, and checks Slime/Demon idle/action head-anchor bounds. After the fix there are zero mismatches. Existing checks cover 40 run poses, 90 grounded/aerial action/origin comparisons, and 360 punch frames. Natural-color hit/no-hit sprite output remains pixel-identical. The generic brightness-path alpha-area check allows at most 0.1% antialias threshold variation (one pixel differed after the new fractional pivot); it still rejects meaningful opacity changes. All 251 unit checks pass.

This addresses specific reproducible animation and registration defects, not a universal claim that every animation or GPU is free of visual artifacts.
