# V79 — Complete painted HUD surfaces

Six generated assets replace sliced panel rims and CSS-painted HP/MP decoration: complete status panel, complete quest panel, empty trough, HP fill, MP fill and border overlay. Interiors are warm brown. Source and crop record are in v79-sources.json. Trough and border crops use a centered80px band to keep the liquid channel legible at HUD size. Panels are real image elements; bars use painted image layers. Layout styling supplies position, dimensions and clipping only for these surfaces. Existing numeric text and interaction remain live.

The eight40px skills share one continuous152-degree arc, radius108px, around the unchanged attack center. Actual circular hit regions are separated. Attack/movement controls and recovery controls retain their V78 geometry.

Validation:203 unit tests pass. Browser tests at1280x720 and844x390 verify panel image loading, absence of panel border-image/background decoration, painted HP/MP fills, eight circular controls without circle overlap, usable HP/MP stock decrement, and identical attack/movement geometry with the V79 layout stylesheet enabled/disabled. Screenshots reviewed for both sizes. Build and diff checks pass.
