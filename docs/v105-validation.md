# V105 — reliable HUD meters and quest/Auto recovery

## Fixed behavior

- HP/MP/EXP use dedicated full-width painted image elements clipped by their progress ratio. They no longer inherit the many legacy `.bar-fill` background/height rules, and EXP art no longer compresses as progress changes. The existing measured gold rims are retained.
- Meter interiors have their own stacking layer. Percentage values are finite/clamped, and the text names maximum/current progress accessibly. Portrait HP/MP typography compensates for the old whole-frame scale, including the narrow 320px layout.
- Fully recovered fractional stats display equal current/maximum values. Previously a 628.97 maximum could display 628/629 even when full. A living hero below 1 HP displays 1 HP; MP still floors fractional current values below a skill's whole-point cost. EXP shows actual/required EXP and a percentage; Lv.120 shows maximum level.
- Auto combat and Auto quest mode now use recovery by default. **Tự hồi phục khi bật Auto** is a separate setting, on unless explicitly disabled. The existing per-HP/MP switches enable recovery even outside Auto. Automatic buying remains a separate opt-in, never implied by enabling Auto. Existing HP/MP thresholds apply.
- Empty suitable stock produces a rate-limited message explaining replenishment/auto-buy rather than failing silently. Normal consumable fallback, cooldown, pet independence and available-gold checks remain.
- One HUD quest click accepts and starts the objective route. Hunt tasks start normal Auto; boss tasks target eligible bosses. Noncombat task routes do not cause arbitrary combat. Inventory objectives open the relevant bag filter for the player's item/equipment choice.
- Ripe-tree tasks wait for growth and harvest at arrival without saving on every frame. Auto quest ends on the current task's completion, or on explicit cancellation/blocked travel; it does not claim to automatically choose equipment or complete the entire journal unattended.

## Verification

- Production bundle builds. 274 Node tests pass, including meter bounds/rounding, quest mode/level gates, default Auto recovery and its separate opt-out/buy settings.
- Browser pixel checks sample each painted track's centerline at 0%, 1%, 25%, 50%, 100% for HP/MP/EXP at 1280×720, 844×390, 390×844 and 320×740. Text is hidden only during color measurement, then restored for screenshots; the centerline avoids gold edge anti-aliasing in scaled frames. Maximum-length vital text is also captured.
- Browser gameplay checks verify one-click hunt routing and active Auto, actual potion depletion without explicit recovery opt-in, manual Auto healing, explicit disabled recovery, and waiting/harvesting a tree through task completion. The waiting case rejects repeated save storms.
- Elder save/journal and character/bag/attendance regression flows pass on four viewports. This specifically replaces the earlier HUD click expectation that only accepted the quest; the newly requested automatic route is tested separately.

The attack/movement artwork and five-slot skill layout are unchanged. This release fixes the identified meters and Auto/task workflows; it does not represent a complete redraw of all assets.
