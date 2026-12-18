# V101 — Measured status artwork, live minimap and direct travel

The status frame and HP/MP rim were redrawn using the approved attack icon as a material/style reference. The previous status artwork reserved too much height for decoration, so maintaining its outer aspect ratio alone could not prevent labels/bars overlapping its border. The new frame has a substantially larger content opening. Avatar and level decorations keep their gold/flame family.

## Final source and layout measurements

- Status export: 2067×726, extracted from the generated frame and padded proportionally. Main display: 328×about115.2; compact:260×about91.3. The visible frame's interior is approximately y18–97 in the main display. Name is at y24, class at43, and the HP/MP rows occupy about55–94.
- Bar rim export:2158×170, transparent center, thin straight long edges with ornament at the ends. At228px width its height is about17.96; compact176px width is about13.86. These come from the source ratio, not independently chosen dimensions.
- Level badge retains its1200×600 source ratio at56×28 /48×24. Its padding no longer changes the drawn ratio.
- `hudAssetMetrics101.js` is the source for both display variables and regression checks.
- EXP uses the same bar rim with fixed end slices and a stretchable center. Its16px display row and EXP label are visible instead of the previous effectively frameless line.

The minimap canvas had remained below an opaque painted center. Its live content now draws above the decorative frame and below its hit area/name. Player is green, live normal enemies red, bosses purple, and actual village NPCs gold. Markers use display pixels so they remain visible after mobile HUD scaling. The existing painted scenery thumbnail is retained under a muted overlay; ground and platform lines map the complete world width. Dead monsters do not appear. Regression checks inspect the final screenshot, not only the offscreen canvas pixels, to detect covering layers.

Map pins, province list rows and the farm entry now travel directly on one click if level requirements pass. The redundant travel confirmation button is removed. Clicking a locked/current map explains the result without traveling. Saving a respawn point remains separate. Manual movement at a map edge is permitted while Auto is enabled; AI chasing without manual directional input remains prevented from crossing. Level gates still apply.

Validation:253 unit checks; four-size browser checks for final visible/moving minimap colors, status/bar/badge source ratios and the map hit region; direct pin/list/farm travel and locked destinations at1280/390 widths; real walking across a map edge while Auto is enabled. Quest safe bounds also pass at four sizes. Screenshots reviewed at desktop and portrait mobile. Combat controls, companion assets and V100 character fixes are retained.
