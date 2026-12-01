# Signal Desk design

The workspace is graphite under low ambient light, with blue-gray depth and a single ice-blue action color. Amber marks high importance, never definitive risk. The workspace is a fixed navigation rail next to a dense, horizontally aligned reading queue. App controls borrow macOS conventions, but window placement, translucency and notifications belong to the host OS. The orbital line plate is an original, decorative vector; it is not live telemetry or a coverage map. The compact view removes the orbital plate and navigation rail and becomes an inbox. No gradients or outlined cards.

Library profiles use aligned tables and a short activity list. Record and quote windows use the same frameless custom title bar as the workspace on every platform, with one content scroller and a restrained serif reading face. Amber highlights mark saved quotations inside the source text; the scrapbook lists quotes separately from user notes.

## Surfaces
- The workspace base layer is the native material (Mica on Windows 11, sidebar vibrancy on macOS) behind the rail and title bar. Content stays on the opaque canvas token. Why: the material is the base layer of a long-lived window, and opaque content keeps dense text legible.
- Transient surfaces (the tray inbox) use Acrylic on Windows and popover vibrancy on macOS. Never stack a translucent surface on another. Why: blur on blur muddies both layers.
- Modal scrims use the dim shade token, not blur. Why: a scrim signals a blocking dialog without competing with the material.

## Colour
- Colours come from semantic tokens only. No raw hex outside the token blocks.
- Amber marks importance, never risk.
- Text on translucent surfaces uses the ink token, not the accent. Why: accent text on acrylic fails contrast.

## Typography
- Text at 12px and below uses +0.01em letter spacing. Why: small text needs positive tracking to stay legible.

## Motion
- Keyboard-initiated actions and the tray inbox open and close without animation. Why: they happen hundreds of times a day.
- UI motion stays under 300ms, except dialogs (230ms) and the one-time brand intro. Why: short motion keeps the response immediate.
- Press feedback is a scale of 0.97 on transform only. Why: it confirms the press instantly.
- Menus scale from their trigger. Dialogs stay centred. Why: menus belong to a trigger, dialogs belong to the window.
- Entrances start from a scale of 0.96 with opacity, never from zero scale. Why: nothing appears from nothing.
- Reduced motion keeps opacity and removes movement.
- The brand intro plays once, after the first feed load, and is skipped under reduced motion. Why: a first-run moment should not repeat.

## Interaction
- Ctrl or Cmd+K focuses search. Find, Refresh and Quick Open are in the menu bar, and Ctrl or Cmd+, opens Settings.
- Ctrl or Cmd+W hides the workspace and closes a reader window.
- Errors stay until dismissed. Status notices clear after 3.5 seconds. Reversible actions offer Undo instead of a confirmation. Why: errors need attention, and reversible actions should not interrupt.

## Copy
- Notices state the result in full, for example Removed from Read later, not Done. Why: a specific result confirms what changed.
