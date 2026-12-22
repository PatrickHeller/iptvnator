# PHC-TV brand and asset specification

## Approved direction

- Name: PHC-TV
- Character: classic maritime, clean and contemporary
- Palette: deep navy and turquoise
- Mark: TV symbol with play motif and wave detail
- Wordmark: PHC-TV

The user approved the combined symbol-and-wordmark direction, maritime palette, and three deliverables: main logo, app icon and splash screen.

## Required master assets

| Asset | Master format | Requirements |
|---|---|---|
| Main logo | SVG plus transparent PNG | Horizontal lockup; legible on light and dark backgrounds |
| App icon | SVG/source plus 1024x1024 PNG | Square, recognizable at small sizes; no tiny wordmark detail |
| Splash screen | SVG/source plus PNG exports | Centered mark, platform-safe margins, portrait and landscape variants as needed |

## Export targets

- Android adaptive icon foreground/background and launcher size variants.
- iOS app icon exports following the current Xcode asset-catalog requirements.
- Splash artwork in platform-appropriate dimensions.
- Web logo variants for light and dark surfaces.

## Asset provenance

The previously discussed generated design and ZIP files are not available as verified binary assets in this repository session. Do not fabricate or silently substitute artwork. Import the approved source artwork when available, then generate reproducible exports and record their checksums.

## Versioning

Keep editable master artwork separate from generated exports. Record asset version, source, export dimensions and date in this document or an adjacent asset manifest. Never overwrite the master artwork with a resized export.

## Implemented first-pass assets and theme

The first editable vector masters are committed under `PHC-TV/assets/brand/`:

- `phc-tv-logo.svg` — horizontal logo lockup.
- `phc-tv-app-icon.svg` — square app icon master.
- `phc-tv-splash.svg` — portrait splash artwork master.

The Android adaptive launcher icon now uses a native vector foreground and a navy background. The Android native theme and the TV-shell UI use the first-pass maritime palette:

| Token | Value |
|---|---|
| Deep navy background | `#061522` |
| Navy surface | `#0D2436` |
| Raised/control surface | `#143047` |
| Turquoise accent | `#00D6D0` |
| Light turquoise | `#48B8E8` |
| Primary text | `#F2F5FA` |

The TV-shell navigation wordmark now reads PHC-TV. The SVG splash is a source master only; Android's native splash-screen integration and a visual build review remain outstanding. The raster exports for all density buckets and a final accessibility/contrast review also remain outstanding.
