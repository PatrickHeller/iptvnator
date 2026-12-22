# PHC-TV roadmap

## P0 — baseline and preparation

- [ ] Confirm current branch head and repository layout.
- [ ] Run baseline Nx / web / backend checks where the environment permits.
- [ ] Verify Android build and current native playback implementation.
- [ ] Inventory backend routes, pairing and credential storage.
- [ ] Import approved brand master files and establish export pipeline.
- [ ] Record licensing and trademark boundaries; use PHC-TV's own brand assets.

**Exit criteria:** reproducible baseline, verified component inventory, brand masters identified, no secrets committed.

## P1 — shared mobile foundation

- [ ] Define platform-neutral playback and native bridge contracts.
- [ ] Define mobile navigation and responsive UI scope.
- [ ] Specify device pairing and account/profile flows against existing APIs.
- [ ] Define offline cache and synchronization behaviour.

**Exit criteria:** reviewed contracts and UI flow, without duplicating provider logic.

## P1 — Android private beta

- [ ] Adapt existing shell for phone-first touch use.
- [ ] Configure PHC-TV application identity and branding.
- [ ] Integrate Media3 through the shared playback contract.
- [ ] Test audio focus, background playback, rotation and lifecycle.
- [ ] Produce an internally installable APK.

**Exit criteria:** private test APK can pair with the NAS and play supported test streams.

## P1 — NAS backend hardening

- [ ] Verify authorization on all mobile-facing endpoints.
- [ ] Verify encryption at rest for provider credentials.
- [ ] Test token expiry, revocation and device removal.
- [ ] Test concurrency, synchronization and error handling.
- [ ] Verify sensitive data is redacted from logs.

**Exit criteria:** documented security review and passing integration tests.

## P2 — iOS private test build

- [ ] Create Swift / Xcode shell.
- [ ] Integrate WKWebView and AVPlayer.
- [ ] Store local secrets in Keychain.
- [ ] Test supported stream formats and lifecycle behaviour.
- [ ] Add macOS CI and simulator tests.

**Exit criteria:** private install/test workflow, no App Store submission.

## P2 — EPG and release quality

- [ ] Complete mobile EPG presentation and data delivery.
- [ ] Evaluate catch-up compatibility separately per platform.
- [ ] Add end-to-end tests against a dedicated test backend.
- [ ] Document private installation, backup and upgrade procedures.

## Release policy

All builds remain private and for internal testing. Google Play and Apple App Store publication, public distribution and developer-account release steps are out of scope until explicitly approved by the user.