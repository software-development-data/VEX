# V92 — one registered anime feature-icon set

Added 28 newly drawn feature sprites using the Dragon character's clean ink/cel-shaded style, muted leather/burgundy and modest gold accents. Replaced the mixed older feature/menu symbols, added the previously missing Settings menu artwork, and reused the same semantic files in panel titles and section headings. The approved attack/joystick artwork and character animations are unchanged.

Primary atlas: inventory, character, disciple, skills, map, quest, forge, fusion, chest, market, shop, pets, mail, rank, settings and farm. Supplement: attendance, jewels, boss, recruit, titles, reset, jump, potion, interact, mount, gold and diamond. Every runtime PNG is 256×256 with content registered to a maximum 216px extent. The four-by-four and four-by-three source provenance/hashes are recorded in `docs/art/features92-source.json` and `features92-supplement-source.json`.

Integration covers menu icons, modal titles, forge/fusion section headings, farm gardener/chest panels, the inventory information placeholder, community panels, recruitment banner/empty disciple panel, utility actions and currency counters. The UI icon installer now preserves nested controls such as the potential-point badge and is idempotent.

Rebuild sprites with `python3 scripts/extract-features92.py <primary-source.png>` followed by `python3 scripts/extract-features92.py <supplement-source.png> --supplement`. Extraction only slices and registers the generated sprites; source files stay unchanged.

Validation: production build; 237 unit tests; browser decoding of all 28 PNGs, panel-title associations, Settings/menu icon visibility, preserved stat badge, no horizontal overflow at 1280/390px; existing inventory/skills/mail/rank/attendance regression and companion shop/responsive-panel checks. A static audit found no missing literal painted-image paths in current top-level JS/CSS/HTML. This does not certify that every world, monster or animation asset already uses the new icon style; those are separate asset groups.
