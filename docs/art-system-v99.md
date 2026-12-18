# V99 — Registered UI artwork

V99 replaces actual artwork, rather than only changing positions: a status plate, quest plate, minimap surround, scalable panel frame and 28 distinct UI symbols. Their shared palette is chocolate/ivory with a thin champagne-gold bevel and small scale-engraved corners. The attack button, equipped combat skills, movement control and companion sprites are preserved.

## Sizing contract

| Component | Export pixels | Display size / rule | Reserved area |
| --- | --- | --- | --- |
| Hero status | 1222 × 440 | 328 × 118 logical pixels, uniformly scaled on narrow screens | Portrait left; name/level, class and two bars inside the opaque plate |
| Quest | 1222 × 407 | 328 × about 109, uniformly scaled | Existing measured text inset, no ornamental scroll occupying text space |
| Map | 1222 × 350 | 238 × about 68 | Window `[28,28,1166,294]`; radar registered from this source rectangle |
| General panel | 1254 × 1254 | Nine-slice at 120 source pixels, 12 display pixel outer rim | Corner decoration stays in corner slices |
| Functional symbols | 128 × 128 each | 26–30 display pixels, up to 104 × 104 ink within the export | Alpha-bound crop and uniform fitting, never independent x/y scaling |

The generated HUD atlas was inspected before extraction: its three dense frame rows occur at approximately y77–405, y461–789 and y849–1177. `scripts/register-ui99.py` extracts fixed approved crops, pads to the required target ratios, and registers the icon alpha bounds. It accepts `--hud`, `--panel` and `--icons` source PNG paths. `assets/painted/ui99-geometry.js` stores the resulting source dimensions and crop data. The map renderer reads this metadata instead of the former map frame's window.

The common inset asset reference was changed in the existing shared component sheet. Additional art rules replace outer modal/login frames, portrait frame, equipment surfaces, secondary/active controls and corner treatment. Feature symbol mapping and hardcoded secondary screens now use the same 28 exports. Old assets stay in the repository for history; these screens no longer select them.

Validation includes 251 unit checks, four-size authentication and quest bounds, four-size panel/navigation checks, explicit UI image decoding and source-dimension/aspect checks, and radar containment. Browser screenshots were reviewed for HUD, inventory and grouped menu. Artwork preference remains subjective, and this change does not replace world scenery or every inventory item illustration.
