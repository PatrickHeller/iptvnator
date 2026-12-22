# PHC-TV

Private IPTV application preparation based on the `PatrickHeller/iptvnator` fork.

**Status:** preparation / private development  
**Store release:** not authorized  
**Public distribution:** not planned

## Product decisions

- Product name: PHC-TV
- Brand direction: classic maritime; navy blue and turquoise
- Logo direction: combined TV symbol, play mark, wave motif and PHC-TV wordmark
- Android: reuse the existing Angular/WebView shell where practical; native AndroidX Media3 playback
- iOS: new Swift shell, WKWebView and native AVPlayer
- Shared service: existing web backend hosted privately on the Debian NAS
- Initial delivery: private test builds only

## Repository strategy

All PHC-TV preparation work is isolated on branch `phc-tv/preparation`. The upstream-derived `master` branch is not the working target. No application code is changed in this initial documentation commit.

## Documents

- [Architecture](ARCHITECTURE.md)
- [Brand and assets](BRANDING.md)
- [Roadmap and acceptance criteria](ROADMAP.md)

## Explicit exclusions

No Google Play submission, Apple App Store submission, public release, or public distribution without a separate explicit approval.