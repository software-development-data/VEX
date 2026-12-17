# V78 — Circular combat controls, clearer growth and render work

All eight non-basic skills now use circular controls. The former level25/35/40 squares form an outer arc; the five existing skills remain closer to the attack button. Locks and cooldown masks are circular/compact and labels sit below each button. HP/MP remain smaller below attack. Companion strip and Vex notice spacing are compacted.

Growth reference heights are18px at Lv1,22px at Lv5,36px at Lv10,46.8px at Lv19,64px at Lv20. All action sets consume the same age-height function, retaining per-set registration and foot baselines. Browser body measurements explicitly assert these heights for all four identities.

Hero frames are cached as individual opaque frames at the current physical output density. No adjacent-pose alpha blending is used. Cache has a160-frame bound. ResizeObserver supplies viewport dimensions without forcing a layout read every render. Unchanged HUD labels are not rewritten, and radar backgrounds are downsampled once per scene rather than every HUD update.

Validation:203 unit tests pass; body/foot measurements pass;12 companion AI scenarios exercise5040 update steps;32 hero frame samples remain full opacity. Desktop1280x720 and landscape844x390 checks verify eight circular hit regions without overlaps and working HP/MP controls. Native browser median frame interval16.7ms; p95 desktop16.8ms, landscape33.4ms in the farm movement scenario. Artificial4x CPU slowdown still produced slow frames (roughly50–67ms medians), so these measurements do not establish smoothness on every device or battle load. Build and diff checks pass.
