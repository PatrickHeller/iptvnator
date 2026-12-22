# PHC-TV Android smartphone UI — 0.2.0

## Goal

Create a touch-first live-TV screen for Android phones without changing the desktop workspace layout or removing existing IPTVnator functionality.

## Selected layout

The agreed layout is **combined**: compact player, channel list and a compact EPG summary should be visible together on a phone-sized screen.

## Visual direction

- PHC-TV maritime identity: deep navy surfaces, restrained blue highlights and clear high-contrast text.
- Use the approved PHC-TV logo and wordmark where the existing shell provides a suitable brand position.
- Avoid copying desktop toolbars into a narrow viewport.
- Use consistent rounded surfaces and touch targets; avoid dense icon-only controls where a label or accessible name is needed.

## Mobile live-TV hierarchy

1. **Compact app header** — PHC-TV identity, playlist/source context and search/profile actions. Keep secondary actions in an overflow menu.
2. **Player** — prominent 16:9 player, with essential playback controls and an obvious full-screen action.
3. **Channel list** — visible directly below the player; show channel logo, channel name, current programme and favourite action. Preserve category/source filtering.
4. **EPG preview** — compact current/next programme information with progress. Provide a clear route or action to open the full guide.
5. **Primary navigation** — Live TV, Favourites, Programme and Settings, using a phone-appropriate navigation pattern. Do not duplicate existing navigation until the current shell's mobile behaviour has been mapped.

## Responsive behaviour

- Phone widths: combined hierarchy, single-column content, no horizontal page overflow.
- Tablet and desktop: preserve the existing workspace shell and its current navigation/layout.
- Landscape: give the player more room while retaining access to channels and programme information.
- Respect Android safe areas and system navigation/status bars.
- Keep the player usable when the on-screen keyboard is open.

## Functional requirements

- Do not replace real playlist, channel, favourite, EPG or player data with demo content.
- Reuse the existing Angular state/services and native Android Media3 playback bridge.
- Preserve playlist switching, category filtering, search, favourites and channel selection.
- Keep accessibility labels, keyboard support and existing desktop behaviour.

## Acceptance checks

- The Android build opens into the combined layout at a phone viewport.
- Player, channel list and EPG preview can be reached without the desktop-style multi-toolbar crowding the screen.
- Channel selection and playback continue to use the existing player integration.
- Favourites and programme navigation remain functional.
- No horizontal overflow at common phone widths.
- Desktop workspace remains visually and functionally unchanged.
- Run the relevant Angular tests and the Android APK workflow before declaring the milestone ready.

## Versioning

The UI work is developed on `feature/phc-tv-mobile-ui-v0.2.0`. Set Android `versionName` to `0.2.0` only when the implementation is ready for its first integrated test APK. The baseline `0.1.0` remains available on the backup branch.
