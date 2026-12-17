# V93 — restore the attack-button interface direction

Replaced the 28 V92 feature icons with newly drawn gold/flame medallions based directly on the approved attack button. All use dark brown centers, gold relief symbols and a consistent circular flame border. Menu cards reuse a painted gold field frame, with enough space for readable medallions and labels.

The attack button, movement artwork, hero/companion sprites, monsters, maps and actual inventory-item images are unchanged in this release. This corrects the previous use of the Dragon character's full-color art style for UI categories. The two-group direction is recorded in `docs/art-direction.md`.

Primary transparency-cleaned source: `/workspace/generated_images/exec-c3d725dc-81f3-4bb6-8fcf-2f4307faae83.png`; supplement: `/workspace/generated_images/exec-a5fcb01b-d249-47d8-a932-6e0f82c435ed.png`. Extraction/provenance: `scripts/extract-interface93.py`, `docs/art/interface93-source.json`, `docs/art/interface93-supplement-source.json`. Runtime sprites are registered 256px squares with maximum 216px painted extent.

Validation: 237 unit tests; production build; browser decoding of all 28 gold-theme assets, semantic panel titles, menu icon mapping, preserved potential badge and no horizontal overflow at 1280/390px; inventory/skills/mail/rank/attendance regression at 1280/844px. Confirmed transparent corners and exact unchanged attack-button SHA-256.
