# Wizard Village · Làng Phù Thủy

Game nhập vai đi ngang 2D trên trình duyệt, dựa trên mã nguồn Làng Phù Thủy được cung cấp. Bản hiện tại kết hợp asset minh họa PNG riêng với Canvas/PixelFX; bộ vẽ code cũ là phần dự phòng khi tải ảnh. Canvas 2D ghép sprite/ảnh vẽ riêng, tiền cảnh/hậu cảnh, ánh sáng và hiệu ứng ở độ phân giải thích ứng màn hình. Nhân vật đứng hai chân và tiến hóa theo cấp. Game không dùng WebGL hay mô hình 3D.

Giao diện chiến đấu bám bố cục tham khảo: chân dung bát giác, khung vàng, HP/MP góc trái, minimap tròn góc phải, joystick trái, nút đánh lớn phải và khay kỹ năng phụ. Dùng biểu tượng SVG gốc trong `assets/ui/` và `js/icons.js`, không dùng emoji. Bảng hành trình hiển thị số quái đã hạ và số tỉnh đã khám phá từ dữ liệu thật.

## Chơi game

Mở `index.html` trực tiếp trong trình duyệt (bundle đã được đóng gói sẵn), hoặc chạy:

```sh
npm ci
npm start
```

Truy cập http://localhost:4173. Có thể đổi cổng bằng biến môi trường `PORT`.

## Hoạt ảnh và cảnh vật 2D

Bộ vẽ code dự phòng có 12 frame chạy, 8 frame đấm và 6 tư thế trên không; bộ ảnh chính hiện dùng 48 khung (24 chạy) và 12 khung ngồi cưỡi. Phần logic giữ nguyên các mốc thời gian; có gập gối/khuỷu tay, nhảy co chân theo vận tốc, tiếp đất nén người và đấm theo nhịp lấy đà–vươn tay–thu tay. Đồng hồ hành động bắt đầu lại ở mỗi đòn, tách khỏi chu kỳ đi bộ. Nhịp đấm dùng mốc thời gian theo giây: lấy đà, vươn tay nhanh, tiếp xúc ở 0,13 giây trong đòn cơ sở 0,32 giây, rồi theo đà và thu tay. Các mốc co theo tốc độ đánh; sát thương phát đúng mốc tiếp xúc, không phụ thuộc màn hình 30/60/120 Hz. Đổi kỹ năng hoặc chuyển tỉnh hủy cú đấm chưa tiếp xúc.

Tám pet, quái vật và thú cưỡi dùng chung bộ vẽ HD `hdCreatures.js`: đường cong có viền, chuyển sắc vật liệu, mắt và chi tiết theo loài. Pet bay theo nhân vật có độ trễ và tự đặt lại vị trí khi dịch chuyển xa.

Cảnh 2D ban ngày có nền núi nhiều lớp, cây phủ tán màu, đảo đá nổi và thác nước. Bệ mới dùng cùng dữ liệu va chạm với bệ được vẽ, có thể tiếp cận bằng bay. Nhóm cảnh làng ban ngày hiện có nền, cây, nhà và bệ đá vẽ riêng; những cảnh chưa có asset tương ứng dùng bộ dựng code cũ. Không dùng ảnh tham khảo làm nền hay sprite.

## Tiến hóa

Nhân vật là **người ở mọi cấp độ**. Các bậc gồm **Pháp Sư Tập Sự (Lv.1)**, **Chiến Pháp Sư (Lv.10)**, **Pháp Sư Tinh Anh (Lv.30)** và **Đại Pháp Sư (Lv.60)**, phân biệt bằng trang phục và ấn ma pháp. Đánh thường dùng liên hoàn quyền. Ngoại hình được tính từ cấp đã lưu nên tiến trình cũ được giữ nguyên. Xem trước bậc ma pháp không đổi cấp khởi đầu.

Bản đồ có nền hình dáng Việt Nam từ Natural Earth (public domain), 34 điểm đến đánh số và nhãn không chồng nhau. Đây là sơ đồ hành trình, không phải bản đồ ranh giới hành chính. Mỗi điểm đến có tên tỉnh/thành hiện tại, màu cảnh, địa danh và cảnh nền đặc trưng; nhiều tỉnh cùng nhóm địa hình vẫn chia sẻ một số mô-típ đồ họa.

Chạy `npm test` để kiểm tra mốc tiến hóa, lưu tiến trình, đấm cận chiến và dữ liệu 34 tỉnh. Có thể chạy `node tests/browser/fantasy.cjs` với Playwright/Chromium để kiểm tra luồng chơi, khay kỹ năng, menu và nút cảm ứng.

## Điều khiển

- A/D hoặc phím mũi tên: di chuyển; W: nhảy / giữ để bay; S: xuống bệ.
- J / Space: đánh thường. Z, X, K, V, F, B, N, C: kỹ năng.
- E: tương tác. H: hồi phục. M / Tab: bản đồ. R: đổi thú cưỡi.
- Có nút cảm ứng và joystick cho màn hình chạm.

## Phát triển

Sửa các module trong `js/`, sau đó chạy `npm run build` để cập nhật `js/bundle.js`. Hai trang HTML sử dụng cùng bundle.

- `hdCharacter.js`, `hdCreatures.js`: tạo hình HD nhân vật, pet, quái và thú cưỡi.
- `pixelCharacter.js`: lớp tương thích API bộ vẽ cũ; gọi bộ vẽ HD mới.
- `evolution.js`, `fighterPose.js`: tiến hóa và hoạt ảnh khớp xương.
- `provinceScenery.js`, `data/provinceVisuals.js`, `mapView.js`: cảnh tỉnh thành và bản đồ.
- `scenery2d.js`: cảnh nhiều lớp, địa hình, nhà và hiệu ứng phép mượt.
- `renderer.js`: ghép cảnh, camera, PixelFX và chữ HD.
- `state.js`, `combat.js`, `world.js`, `farming.js`, `ui.js`: logic game gốc.

Tiến trình lưu trong localStorage của trình duyệt. Máy chủ Node chỉ phục vụ file tĩnh; game dùng một thế giới, không có màn chọn máy chủ hoặc tài khoản trực tuyến. Các file PHP/SQL là phần backend được cung cấp, chưa được triển khai hay kiểm thử tích hợp. Các hiệu ứng phép và chữ sát thương kế thừa PixelFX vẫn dùng buffer hiệu ứng cũ được lọc mượt; nhân vật, sinh vật và cảnh vật đã có bộ vẽ HD riêng. Màu nước/tán cây/đá được dựng bằng code, chưa phải bộ texture vẽ tay hoàn chỉnh như game thương mại trong ảnh tham khảo.

## Thư viện

PixelFX: https://github.com/patch-gg/pixelfx. Thư mục `pixelfx/` giữ nguyên mã nguồn được cung cấp trong bản lưu trữ.


### Martial fantasy presentation

The active 2D renderer uses the original PixelFX critter modules for monster identity and animation. Slime adds a dense sampled gel material driven by the original squash-and-jump geometry. Character artwork uses articulated contours, layered clothing and procedural material textures; disciples use a smaller silhouette and green cloak. Skill buttons render actual PixelFX effects onto Canvas. The compact green status panel, orange square skill slots and parchment menus follow the supplied martial-fantasy interface references. No reference screenshots are cropped into game assets.

`examples/high-bit-warrior.html` is a standalone 48-by-64 ASCII study, not the active game fighter renderer.

Static landscape layers are cached per province. The main canvas follows physical display density up to 1920×1080; terrain caches retain full resolution. Empty particle layers are skipped, and HUD text/radar update at 12 Hz independently of actor frames.


### Anime chibi artwork

`js/illustratedFighter.js` now draws the active player, disciple, clones and evolution previews. Original layered contours, cel shadows, expressive eyes, academy palettes, a magical headband, cloth folds and secondary scarf motion replace the previous slender fighter. `js/animeVillage.js` draws the dojo and village skyline; dense procedural cloud samples complete the bright 2D landscape. The supplied promotional artwork is a style reference, not a background image or sprite sheet.

Run `node tests/browser/anime.cjs` to check 56 sprite states and four visually distinct evolution forms, and produce an artwork contact sheet.


### Human characters and modern UI

All active player, disciple, clone and creation-preview artwork is human from level 1. Rank IDs are `novice`, `adept`, `mage`, `archmage`; existing saves derive the new rank from their unchanged level. Human portraits are rendered from the same Canvas artwork. The HUD and creation screen use a consistent navy/cyan surface system, compact status cards, legible action tiles and modern modal panels.


### Reference-based spell timelines

The study in `docs/reference-study.md` documents how `bearbbi08/rongthantieuly` uses PNG sprite IDs with frame/action/effect tables. Wizard Village now uses independent data-driven timelines for seven spells (`js/skillChoreography.js`): windup, release and recovery have separate poses, hand lighting and release moments. Gameplay effects are emitted at the release frame, rather than at button-down. Casting can be cancelled by another action, death or travel; auto-fight waits for its current action. Projectiles originate at the animated hand, including mirrored and mounted casting.

Run `node tests/browser/choreography.cjs` for a real-cast check and a 35-pose contact sheet. No reference sprite images or JSON tables were imported into the game.

The illustrated fighter uses tapered upper and lower limbs, articulated elbows and knees, separate casting fingers, wrist wraps and curved grounded boots. Rounded hair locks and layered matte cloth are drawn directly with Canvas paths; no reference image is shipped.

`js/paintedLandscape.js` generates layered terrain, directional slope lighting, forest canopies, wispy clouds and biome palettes in memory. Release 15 also reduces the hero head size, relaxes the walking guard and adds fine projectile trails and vortex motes.

Single-world entry no longer offers a server selector. A saved character gets a dedicated resume screen with its name, academy and level; creation controls are hidden and cannot overwrite the save through the normal start action. The existing explicit reset remains in the menu. Detailed Canvas ghosts, frogs, bats and wisps are shared by monsters and pets.

## Sprite frames and independent foundation prototype

The live fighter now renders cached 128 × 128 atlas cells from `js/spriteFrames.js` and `js/spriteFighter.js`: 6 idle, 12 walk, 6 jump, 6 attack and 6 cast frames. Skill variants retain their release timing. `art/frame-review.html` provides scrubbing/onion skin; `scripts/export-fighter.cjs` exports 36 transparent PNGs and a manifest.

The independent `/prototype/index.html` adds three facing sheets with left mirroring, hurt/death frames, top-down foot collision, Y sorting, follower/mounts, two connected maps, attacks and spells, desktop/touch controls and a local adapter. See `prototype/README.md` for boundaries and backend limitations. Original main-game state and movement functions are preserved.

Release 17 continues the full game at `/`, retaining all existing systems and saves. `characterGeometry.js` shares torso/hip geometry with `mountRig.js` and the spell muzzle. Five mounts have individual saddle coordinates; mounted atlases use a seated pose with forward knees. `mountArt.js` draws the five mounts and tack in that shared coordinate system. Sprite source density is 2× the logical 128 grid for finer face/finger shading; the logical pivot and frame contract remain unchanged. `/prototype/` remains an independent mechanics experiment, not a replacement for the full game.

## Painted assets, movement and combat fixes (current)

`assets/painted` now contains original painted character/animal PNGs, daytime village scenery and nine skill icons. The active run cycle uses 24 drawings driven by travelled distance; total active human base actions use 48 frames, with 12 additional seated frames. See `assets/painted/README.md` for the exact scope and remaining code-art assets. `/art/painted-review.html` opens each PNG and previews motion. No original game systems or save fields were removed.

Skill input is locked during a current action before MP/cooldown changes, except deliberate dash interruption. Projectile aim selects a living target ahead and aims at its body while maintaining speed. Painted hand markers determine the muzzle, including riding. Lightning draws an explicit hand-to-target beam. Changing maps clears pending meteors and transient effects. Code fallback behavior remains available if asset downloads fail.

### Combat/input audit

A one-entry action buffer accepts the next valid skill during recovery without charging MP until it begins. Dash intentionally cancels that buffer. Overlapping inputs no longer replace the action token or consume a second spell immediately. Transitioning maps clears queued actions, transient VFX and pending meteor strikes. Test `tests/browser/skill-integrity.cjs` covers 36 painted fire/ice/lightning cases across foot/five mounts and both facings, including body targeting and hand alignment. The village HUD has painted skill icons, drawn joystick controls, recovery progress and a queued-skill label.

### V28 — Pet, disciple shop and flying mount assets

The original blond hero and existing game systems remain. Eight cute pets use a 16-pose transparent atlas; five mounts gain four airborne poses each, registered to their saddle rather than their feet. Eight image aura tiers activate at levels 1/5/10/20/30/40/60/90. Inventory, ticket and party icons have matching painted art. Two additional recruitable disciples and the pink bat-wing recruitment boss have separate 16-pose sheets.

Nearby drops magnetize toward the player's inventory while companions continue fighting. Active pets earn XP on combat and collection, cap at level 9, gain pickup radius each level, and store one random stat reward per level. Rewards never reroll on load; they apply while that pet is active. Pet progression is deliberately slower than companion/master progression. Hero/companion skill proficiency caps at 9 and increases damage by 8% per proficiency level. Companion slot exchanges preserve the individual's level, XP and mastery. The shop sells recruitment, companion exchange, skill training and ranged-skill exchange tickets for game gold. Existing starter companions are retained in this test build; two additional companions can be earned. Boss recruitment chance is 25%, with a 45-second summon cooldown after defeat. Test combat XP multiplier is 30; companion kills credit their owner 100% and the master 30% before master pet XP bonuses.

The renderer no longer composites the runtime PixelFX framebuffer for combat effects. Generic impacts use existing painted VFX and floating damage uses normal text. Other older scenery/monster fallback drawings remain: this is not a claim that every game asset has been redrawn. Auth screens and the full-world visual pass are separate outstanding work.

Validation: 59 unit checks, party transformation/echo browser tests, ticket/recruit/swap/save smoke test, 36 mounted/on-foot spell checks, platform lift/hover/landing and desktop/mobile HUD checks. Typical headless 1280×720 frame median was 16.7 ms, p95 33.4 ms; this is not a guarantee for every mobile device.

### V29 — Animated lightning, painted world and account screens

Replaces the static aura emblem with eight authored thin-lightning frames blended over time; intensity grows at the existing level milestones. Waystones and portals use a four-frame image animation each. Waterfalls use an eight-frame image sheet; farm plots have eight drawn growth states. The main loop no longer constructs their previous map particle effects. World art includes nine Vietnamese regional paintings covering all 34 destinations, eight restyled environmental props, eight original NPCs with two poses each, and twelve additional creature types with two poses each. Existing wolf/frog sheets, hero actions, mounts, skill sheets and transformations are retained. NPCs open existing services with E. `/art/world-v29.html` previews the new art.

The title, create-character, account dialogs, joystick and panel surfaces now use VEX FIGHT artwork. Local guest saves are preserved separately while switching accounts. Server accounts support registration, login, logout, per-account character saves and password reset using a one-time recovery code. This test server uses scrypt password hashes, HttpOnly sessions and an atomic JSON store outside the served repository (`/workspace/.vex-fight-data`, or `VEX_DATA_DIR`). Recovery codes rotate after reset and invalidate prior sessions. No email delivery is configured. Server restart clears login sessions, requiring login again; account/character records remain on this environment's disk. This is a test backend, not a production multiplayer authoritative server.

Validation: 61 unit/API checks, full-game eight-menu/34-destination smoke test, account UI plus guest-save isolation, animated frame advance, mobile viewport, party transformation/echo tests, mounted platform flight, 36 spell-origin cases, asset fallback checks and existing painted frame/boot-clearance audit. New monsters/NPCs intentionally have only two authored poses each; this update does not claim a full action animation set or a unique painting per province.

### V30 — Frame pacing work

Removes unused PixelFX particle simulation behind painted combat VFX, bakes the lightning filter once, prewarms 96 run blends during idle time (256px cache instead of320px), caches NPC sprite/label tiles, and culls enemies/NPCs against the portrait viewport. Raster quality decreases under sustained render/presentation load (1080→720→540) and does not bounce upward during a fight. The text layer remains separate. Focus/visibility changes clear held movement keys/joystick and reset the frame timestamp. Physics and attack timing names/coordinates remain unchanged.

A CPU-throttled stress test is available at `tests/browser/performance-v30.cjs`; it reports actual frame percentiles rather than assuming 60FPS. The 4× CPU simulation remains a severe case and is not a 60FPS guarantee. Normal desktop smoke tests continue to report around16.7ms frames. Account/UI/art work from V29 is included in the same local update.

Final V30 stress observations (headless Chromium, CPU slowdown4×, party auto-combat with clones): desktop median50.1ms/p9583.3ms; portrait mobile median50ms/p9583.3ms after settling at540 raster. Earlier runs at720 raster measured desktop median83.3ms and mobile100ms. This still falls short of smooth60FPS on the simulated slow CPU. Normal desktop median/p95 were16.7ms in the same smoke suite. The final unit/API suite contains64 passing checks. Asset warm-up and region art loading now finish before entry controls enable, avoiding first-run cache construction during movement.

### V32 — Separate control assets, flight resources, potential and panels

Movement uses an independently authored hollow ring and draggable gem knob. Equipment has a dedicated frame, live main-character preview and four item icons (gauntlet, cloak, headband, ring) connected to existing upgrade levels and the forge. Disciple management and disciple ticket/skill shop now open as separate menus; management shows the two active portraits, own XP and automatically assigned potential.

Companions automatically spend five points for every level after level1. The Ifrit profile favors INT; Zegion favors STR. Auto allocation is deterministic, backfills existing companion levels, persists per roster member and does not run twice on load. STR/INT/VIT contribute to companion power, AGI to movement and SPI to ability cooldowns. Master level contributes +1 to all five derived base attributes per level while retaining the existing +5 manually assignable points. Derived growth avoids mutating existing manual allocations or double-awarding on load.

Mounted and unmounted flight consume `(8 + 2% maximum MP)` per second while actively lifting. Passive MP regeneration and pet MP regeneration pause during flight. Releasing lift starts descent under gravity; depletion forces descent and locks re-lift until landing. Landed mounts remain grounded on platforms. Automatic combat requests flight through the same MP gate. This deliberately replaces the previous free mounted hover behavior.

Validation: 67 unit/API checks plus separate-management/shop/equipment browser checks, own potential at Lv10, save/exchange invariance, flight MP and release descent, platform landing/rest, party transformations/clones and 36 spell-origin cases. GitHub publication remains pending the prior automatic-review authorization block; this local release has not been published to Pages.

### V33 — Vex world hunt and distinct map surfaces

Vex (human) and Super Vex (monster) use separate transparent images. Super movement and attacks also have separate sheets and individual runtime frames; the full final beam fits its wide attack frame. Fifteen numbered encounters initially occupy distinct random maps. Defeating Vex starts Super Vex with the same companion; only defeating Super grants that companion (duplicates grant an exchange ticket). Respawn defaults to 15 minutes and supports 30 minutes. Serial numbers have no lifetime cap. Logged-in test accounts share the persisted server schedule and VEX announcements; guests and GitHub Pages use a saved local schedule. This test endpoint accepts client kill reports and is not production authoritative combat.

Map edges now travel directly along level-gated neighboring routes. Waystones sit at ground level. Province layouts choose cave, karst, timber, citadel, basalt, rooftop, dock or coast surface art. Da Nang adds a separate Dragon Bridge image and landing segments on its back. These are regional variants across 34 maps, not 34 completely unique paintings. Auto has separate active/inactive painted buttons; movement ring and thumb remain independent assets. Existing automatic disciple potential, equipment/shop panels and MP flight/descent are preserved.

Validation: 77 logic checks; browser checks for separate panels, flight MP/descent, loaded images, boss board, Auto artwork and automatic edge travel. Public GitHub publication remains pending approval following an automatic review rejection of image upload; the private preview serves this working build.

V34 fixes walking exits: entering the visible exit with outward movement switches maps immediately, without E, a map dialog or a level gate. Both directions follow a reversible route through all 34 maps (endpoints wrap), and the character enters safely at the opposite edge. Exit labels show the destination. Waypoint activation/fast-travel level rules remain separate. Browser regression verifies Lv.1 Hải Phòng → Hà Nội → Hải Phòng and correct entry sides. Asset query version is bumped to avoid stale cached game code.

### V35 — Hunting unlocks companions, safe hubs and private farm

New characters own no companions. Repeated normalization/save reload cannot unlock them. Only Vex → Super Vex hunts grant a follower; recruitment tickets are no longer sold or redeemable. Existing earned companions are preserved. Each acquired companion has separate Stats / Equipment / Inventory / Skills tabs, a preview, XP and mode controls. A one-time basic equipment kit is issued when acquired; equipping and removing gear moves actual items between that companion's bag and slots, updates combat bonuses and persists across roster swaps. The first companion's loot/healing settings remain available in Stats.

Hà Nội, Đà Nẵng, Hồ Chí Minh and Quảng Trị are safe main maps: neither normal monsters nor Vex spawn there. NPC roles are placed in these hubs rather than every hunting map. Each has a named checkpoint keeper at x220: interact with E and save to choose the death return map. Actual death returns there with full HP/MP; default is Hà Nội. The dedicated safe Trang Trại Linh Thảo submap contains the six existing farming plots and gardener; the Farm menu travels there before opening farming controls. National map pins remain 34 provinces, with the farm as an extra submap.

Default world hunt population is reduced to three. Legacy 15-boss schedules are reduced once, prioritizing active Super encounters, and bosses formerly in safe maps relocate to hunting maps. Auto is the next grid cell to the right of skill C on desktop and mobile. Exit labels display map destinations.

Validation: 87 logic checks plus browser checks for new-character zero companions, own equipment/inventory, tab navigation, mobile layout, dedicated farm travel/return, Quảng Trị checkpoint/death return and Auto placement. Private preview remains the current build; GitHub publication is still blocked pending approval of public image uploads.

### V36 — Preserve approved skill art and ground actor feet

The original nine VFX are preserved pixel-for-pixel inside a 64px transparent gutter on every side. Render offsets compensate for the added canvas so visible size, projectile tips and spell origins stay unchanged. Original HUD/companion skill artwork is retained, inset from rounded UI corners. The alternative VFX redesign is not used.

Followers and echoes now use gravity and platform foot contacts, including when resting or after their owner stops flying. Travel resets their vertical velocity. Grounded scenery replaces the old floating-island layout: each terrain image's base is anchored to ground, and collision surfaces derive from the same dimensions. Hanoi uses a broad stone plinth; Dragon Bridge piers meet ground and landing segments follow its painted upper outline. Bridge decks no longer emit arbitrary waterfalls. Unowned followers cannot auto-use healing potions.

Checks include 91 logic tests, the character/atlas padding audit, original-pixel identity for all nine VFX, and browser checks for companion flight release/rest, bridge landing, safe hubs, equipment and checkpoint travel.

### V37 — Entry layout, authored skill buttons and nursery

The title page uses an isolated responsive stylesheet instead of stretching the ornate panel across the form. Desktop shows the character alongside name/academy controls; account actions occupy the header. Rank/accessory previews are collapsed by default. Existing saved heroes still go straight to Continue. Authentication dialogs use matching clean panels. The original character/skill art remains in use. Skill and action buttons no longer have a second blue background behind their authored artwork; masks do not crop their corners.

The game has 35 locations: 34 province maps plus the dedicated farm, now explicitly listed from the world map. The farm has Crops, Pets and Mounts tabs. Care costs 100 gold and one harvested herb, has a per-animal 30-second cooldown, and grants 750 pet XP or 250 mount XP. Pets retain their existing Lv.9 rules and saved level rewards. Mounts have saved levels/XP, capped at 9, species-specific speed/EXP bonuses and level growth. Only the currently ridden owned mount grants these bonuses; walking or hero dragon form grants none. Inactive owned animals appear in the farm's pet/stable areas.

Validation: 97 logic tests; browser checks at 1366×768, 1024×600 and 390×844, account dialogs, fresh/returning character flow, nursery payment/cooldown, pet level/save and transparent skill buttons. The new build remains on the private preview; public GitHub publication is unchanged.

### V38 — Three playable lineages

Character creation adds Slime and Demon alongside the unchanged blond Dragon hero. Each new race has 24 human action frames, eight astride riding poses and eight awakening poses in separate human/riding/form files. Slime awakens into a translucent slime; Demon awakens with wings/tail. Portraits, preview, live sprites, echoes, equipment preview and saved character identity use the chosen race. All combat remains unarmed. Existing saves default to Dragon; creating any race still grants no companions. Art registration shares foot/saddle anchors and race-specific palm markers. New run drawings use cached intermediate blends.

Validation: 101 logic tests, 80-frame alpha/anchor audit, browser creation/casting/mounting/awakening/save checks for both new races.

### V51 — Farm storage, devil tree and slower progression

Registration now returns to login; each account retains one immutable character identity. The dedicated farm adds private storage, two pastured pets with passive XP/crop protection, and a nine-level harvest-trained devil tree whose gold blueprints only unlock the next cap. Pet management separates its fusion subpage. Rare wearable loot and timed XP consumables now have real stat/XP effects. Removed test XP×30 and guaranteed common rewards, reduced pet/currency drops, and strengthened map-specific bosses. See `docs/farm-economy-v51.md` for the current tuning and provisional defaults. Existing characters and earned possessions remain. Validated141 logic/API checks plus isolated account/farm/mobile browser tests; existing painted art is reused while new art remains blocked by generation quota.
