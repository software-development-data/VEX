# Lumier / Azur movement art

Replacement concepts for the existing Lâm Diệm / Hải Lam collection slots. Ifrit and Zegion are unchanged. New frames are generated individually from each character's idle reference, never cut from a multi-character sheet.

Required animation states: idle, run contact, run passing, punch, palm cast, jump, flight, hit reaction. Each source is a separate transparent PNG. These are authored poses, not a complete smooth animation cycle yet; additional anticipation, recovery, landing and inbetween drawings are still required before replacing the live collection skins.

Dragon skill audit: all nine approved world VFX retain the exact original pixels from commit 55b3592 inside a 64-pixel transparent gutter. The nine original framed icons are unchanged. Do not regenerate or substitute these with Slime/Demon art.

Validation: `python scripts/audit-painted-assets.py` checks original VFX pixel identity and transparent padding.
