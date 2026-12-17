# VEX art direction

User clarification: interface art follows the approved attack button; other game art follows the Dragon character. These are two intentionally different groups.

- UI controls, menu icons, panel/slot frames and feature headings: gold relief, amber highlights, dark chocolate brown, flame-shaped gold borders, matching `assets/painted/control-attack.png`.
- Characters, disciples, monsters, terrain, buildings and actual inventory items: clean anime linework/cel shading matching Dragon, with readable shapes and restrained detail. Do not turn these into gold UI medallions.
- The approved attack button itself stays unchanged. Its SHA-256 is `ac25f7e0c3221dd716e9c17a373ee53054617682fb6ff3b95ee778d0cdc22073`.
- Preserve class/race identity, disciple growth, and functional HP/MP and rank distinctions. Do not recolor actual recovery items when changing their feature/menu category icon.

V93 supersedes V92's full-color feature icons for UI use. Runtime mapping keeps the existing semantic keys but points at `feature93-*.png`. Earlier source sprites remain as archived source art, not runtime replacements for world or item sprites.

UI role classes must stay version-independent. Modal title and section art use `feature-title-icon` and `feature-section-icon`, with explicit display dimensions, never their native sprite size. Changing an asset filename/version must not rename CSS roles. Quest geometry belongs to its frame registration, not the skill-loadout updater.
