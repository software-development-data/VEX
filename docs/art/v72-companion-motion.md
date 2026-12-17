# V72 — Grounded companion motion

70 newly painted frames: baby and child Ifrit, Zegion, Lumier and Azur, plus adult Ifrit and Zegion. Each character/age has four running frames and three punch phases (anticipation, contact, recovery). Adult Lumier/Azur retain their existing authored motion set. Sources are recorded in v72-sources.json. Extraction uses equal grid crops and transparent padding only. One recovery-pose reference scale per character/age preserves body size across frames; foot registration keeps the ground baseline fixed.

New ground actions render before legacy atlases. Flight, casting, hurt, landing and transformed actions retain their separate pose sets. Running advances with actual movement distance, so standing still does not cycle the legs. Punch contact covers the existing 0.16-second damage event. AI facing is held while an action is active, and an expired attack returns to idle if no ability or movement is available, preventing stuck attack poses.

Validation: production build succeeds; 194 unit tests pass, including distance-driven four-frame running, punch phase timing, air/hurt/form exclusions, facing lock and expired-action recovery. Browser visual gallery verifies 42 cases. All-three-race flight interaction checks and body-size/growth/foot registration checks pass. Local preview responds HTTP 200.
