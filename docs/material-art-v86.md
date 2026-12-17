# V86 — Dedicated material and inventory artwork

Added 17 authored transparent PNG icons: enhancement stones Lv.1–9, three harvested herbs, three matching seed pouches, an inventory bag and a chest. Stone silhouettes and ornamentation progress by tier; herb and seed identities use the same crimson, violet and ice-blue visual families.

The new materials replace reused EXP gems and generic plant/pouch artwork in the character inventory, item shop and personal chest. The forge previews the selected stone tier. Farm seed selection shows its matching pouch, and character/inventory navigation has its own bag icon. Existing attack, movement, skill layout and item behavior remain intact.

All icons are registered on 256×256 transparent canvases with a 216px content fit and at least 20px padding, without stretching silhouettes. Source atlas cells and registration bounds are recorded in docs/art/v86-material-sources.json. scripts/extract-materials86.py reproduces the runtime extraction from the original image-generation outputs.

Validation: production build and 218 unit tests pass. Browser checks at 1280×720, 844×390 and 390×844 load all 17 PNGs, confirm 15 distinct material icons in inventory, validate shop tier mappings, switch the forge preview to Lv.9 and check farm/chest image loading and horizontal overflow. Alpha padding and runtime dimensions were also checked directly.
