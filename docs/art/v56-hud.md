# V56 — matching painted gold HUD

Seven standalone generated assets use the approved golden Dragon attack button as their style reference: Auto (fists and cycling arrows), character status plate, Lv badge, quest plate, avatar ring, minimap rim and small HUD button. Original image identifiers are recorded in `v56-hud-sources.json`.

Auto artwork was present in V55 but was reduced to 30–40px. V56 uses a bold silhouette and a larger drawing, with a separate readable state label. The two-row skill layout retains eight skills and its larger punch, without overlap at 1280×720, 390×844, 320×640 and 844×390.

Status/quest frames use nine-slice borders so their painted rims do not cover names, HP/MP bars or live quest text. The portrait has an independent transparent ring. Minimap border renders above its canvas. The mobile world announcement is below the quest plate. CSS cache keys have been bumped to `gold-hud-56`.

Verification: actual browser screenshots, applied-artwork assertions, mobile quest/announcement separation and the three-race/four-viewport combat-dock sweep. Changes are presentation-only; V55 mechanics and saves are preserved.
