# V70 character body sizes

Measured the source alpha bounds and actual canvas output before changing sizes. Human standing sprites were already about64 world units; the newly added Slime/Demon hover sprites were84, causing visible growth when taking off. Their common hover scale is now64, and projectile-hand offsets follow the same scale.

Adult Ifrit/Zegion used an extra0.82 multiplier and Lumier/Azur used54-unit standing silhouettes. All four human-form adult companions now use64. Previously young companions reached about59 at Lv19 and shrank to52–54 at Lv20; the boundary now grows to64.

Baby and child drawings now share their character's idle-reference pixel scale across run/punch poses. Bent knees or leaning can change silhouette height naturally without zooming the entire drawing. Growth remains28 atLv1,34 atLv5,48 atLv10,58.8 atLv19 and64 atLv20.

Generated baby geometry had a few detached translucent pixels beneath Zegion's feet. size70-geometry.js registers the largest opaque body component rather than that stray alpha bounding box. Per-pose foot pivots remain registered; no artwork pixels were redrawn or stretched. Name offsets now follow growth height.

Verification:187 unit tests. A browser check renders the real sprites at4x sampling, measures alpha bounds and feet for three heroes, four companions at five level checkpoints and two hover sprites. Adult standing results63.75–64.5; baby/child stages grow monotonically and foot baselines are aligned within0.25 world units. Growth/flight preview gallery was inspected. Creature transformations preserve their intentionally distinct proportions.
