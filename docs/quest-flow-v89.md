# V89 — quest progression and objective navigation

Fixed recovery fruit use from the inventory not advancing the fruit quest. Only successful consumption counts, including companion use. Equipped-slot progress now ignores empty slots. The HUD refreshes when a quest is accepted, and rewards remain automatic and idempotent after reload.

Clicking the quest panel first guides to the village chief and accepts the current quest. Subsequent clicks guide to its objective: an eligible hunting/boss map, an unexplored destination, the farm tree, or the appropriate inventory filter. Manual movement cancels navigation. Removed obsolete instructions to walk through edge portals. Hải Phòng opens at level 1 so a new character can leave the safe hub and train; enemy levels and species coefficients remain independent of the hero.

Validation: production build; 232 unit tests; browser scenarios covering chief acceptance, live HUD refresh, objective travel, fruit use, automatic rewards and reload without duplicate payment. V88's companion AI, flight drain, upright combat, painted assets, teleport stone and map frame changes are retained.
