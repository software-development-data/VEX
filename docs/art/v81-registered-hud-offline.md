# V81 — Registered HUD geometry and automatic offline payout

`js/hudGeometry81.js` is the shared size/anchor specification. Map frame source1000x500 displays238x119 without distortion. Radar is fitted to its measured inner window[105,126,791,248], offset24px below the map title. Its376x118 backing raster matches the visible window; radar thumbnails use a proportional crop rather than squeezing the whole painting. The old pseudo-element frame is disabled in favor of an actual image.

Quest source845x277 retains its source aspect ratio at widths328/260. Title, progress and hint fit within the painted interior, excluding the scroll ornament. Compact landscape status/party/quest widths are coordinated so they do not cover one another.

Skills use two four-button layers,62px logical size, radii108/172 and registered center298,208. At the observed0.72 landscape scale, each touch target is44.64px. Centers are tested for separation, visibility and actual elementFromPoint hit routing. Auto/target remain at the top right, fixing the compact Auto button covering a skill. Attack and joystick geometry remain unchanged.

Offline rewards now auto-claim on entry/heartbeat through the existing idempotent claim API. Per-state requests are serialized so concurrent refreshes cannot race different reward snapshots. Only offline-prefixed mail auto-claims; weekly/other rewards remain manual. A log states the payout;12-hour cap remains server-side.

Validation:206 unit tests pass. Browser checks at1280x720 and844x390 cover frame aspect ratios, radar registration, quest text safe area, four skills per layer, actual44px minimum hit size, no occluded skill centers, recovery buttons and unchanged attack/joystick bounds. A separate isolated browser login test confirms24h absence awards only12h, automatically credits without opening mail, and reload does not duplicate payout. Build/diff checks pass.
