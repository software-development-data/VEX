# V91 — reward persistence, artwork registration and inventory layout

The painted equipment board has been redrawn in gold/brown cel-shaded artwork. Its source is `/workspace/generated_images/exec-e3ad7c2b-c4df-4c13-90e9-9e457b322710.png`; generated from the existing status frame palette and the old equipment board as a layout reference. The new frame has no baked-in slots: code supplies exactly four equipment slots. Hero and companion previews use the new board, replacing the incompatible blue six-slot asset.

Registered 32 item alpha bounds with `scripts/register-items91.py`, without editing source images. Icons in character inventory, companion inventory and item panels retain proportional content size despite different source padding. Fixed the old inventory caption rule clipping icon wrappers to 26px. Added compact owner/navigation rows, bounded slot labels, a tablet single-column breakpoint and null equipped-slot handling. Item action menus close with their parent panel; opening a panel collapses the expanded skill tray.

Reward changes save once per simulation frame using a microtask after kills/pickups. Pickup remains idempotent. An open inventory refreshes after a reward. Removed the legacy extra pet gold multiplier before the actual pickup bonus. Drop probabilities are unchanged: the kill log now explicitly distinguishes XP received from item drops and explains when no item dropped. A real browser auto-combat scenario verifies a monster kill, ground loot collection, account persistence and reload.

Hit feedback no longer forces a different hero transition sprite. Monsters keep a small horizontal/vertical dead zone to prevent rapid direction flipping while aligned with a target. Camera position snaps to the destination on map change instead of sweeping across the new map.

Validation: 237 unit tests; production build; 18 hero transition drawings; browser inventory/map at 320/650/1280 px, panel regression at 1280/844 px, item-menu cleanup, registered icon boxes, missing image checks, and real loot/account/reload flow. These checks cover the reported paths, not every possible game feature or every device's frame rate.
