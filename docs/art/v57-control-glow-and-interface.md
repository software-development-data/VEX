# V57 — CSS activation glow and eight-skill arc

The user's clarification supersedes the initial drawing request: retain the approved attack and skill artwork. No newly generated control image is installed by this version. `skillArtwork.js` keeps the V56 image selection unchanged.

- CSS radial gold gradients pulse behind the punch and each successfully cast skill for 550ms. Maintained racial skills and enabled Auto pulse continuously. The joystick has the same gold gradient background and pulses while dragged. Reduced-motion preferences use a static glow.
- Eight skill controls form an arc above/left of the larger attack control. Auto is a small independent corner button. The existing target-change control is wider and readable. Desktop, narrow phone and landscape use the same positions scaled as one group.
- Removes the legacy 270px dock max-width which pushed controls beyond phone bounds. Skill icon imagery and gameplay remain unchanged.
- Dialogs use constrained viewport heights, a scrolling content area and consistent header/body sizing. Mobile equipment/companion grids stack while retaining the character preview. Shop information tooltips position within the viewport instead of increasing horizontal scroll width.
- The menu stacks above combat controls, while dialogs stack above the menu/minimap. Landscape utilities move left of Menu. Equipment-slot labels/images fit their cells.
- The whole quest panel, including its heading, is now a keyboard-accessible action. Clicking it stops Auto, navigates to the village chief and accepts the quest. Existing automatic completion rewards remain in place.

Verification: 164 logic/API tests; three races × four combat viewport checks; 10 dialogs × three viewports with bounds, horizontal overflow and close-button hit-testing; real quest-heading click through automatic navigation, acceptance, reward and saved state. Source screenshots are under `/workspace/artifacts/v57-*` on the Cloud machine.
