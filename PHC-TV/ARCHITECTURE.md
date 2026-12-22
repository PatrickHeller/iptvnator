# PHC-TV target architecture

## Principles

1. Preserve the existing Nx, Angular and TypeScript investment.
2. Reuse provider and domain logic where platform compatibility permits.
3. Keep media playback native on each mobile platform.
4. Keep the Debian NAS as the central source of playlists and synchronized user state.
5. Do not introduce a second database or rewrite the backend without a demonstrated need.

## Logical components

- Shared Angular application: navigation, channel browsing, categories, search, favourites, EPG presentation and settings.
- Shared TypeScript contracts: playback requests, playback state, device identity and API DTOs.
- Android shell: WebView plus native Media3 player and a narrowly scoped bridge.
- iOS shell: WKWebView plus AVPlayer and an equivalent bridge.
- NAS backend: existing Express API and SQLite-backed storage, subject to security verification.

## Platform playback contract

The shared UI should request playback using a platform-neutral contract. The native layer is responsible for resolving and playing the stream, reporting state and errors, and releasing resources on lifecycle changes.

The implementation must not assume identical codec, container, DRM, subtitle, header, cookie or catch-up support on Android and iOS. Maintain a tested compatibility matrix.

## NAS and security

- Use HTTPS for remote connections.
- Pair devices using short-lived, revocable credentials.
- Store device secrets in Android Keystore / iOS Keychain.
- Verify encryption at rest for provider credentials on the NAS before production use.
- Redact credentials, authorization headers and sensitive stream URLs from logs.
- Retain and test existing provider URL / SSRF protections.
- Do not commit real playlists, provider credentials, tokens or personal data.

## Verification before implementation

The earlier repository audit is a planning baseline, not a substitute for running the current branch's builds and tests. Before code changes, re-check project paths, Android build configuration, API routes and CI against the exact branch head.