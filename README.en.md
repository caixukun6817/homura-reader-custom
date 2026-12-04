# HOMURA Custom Edition

A local-first manga and light novel reader based on [Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader) 2.3.6. Original copyright belongs to **Leo NING, AkisameRin and the respective contributors**. This repository maintains independent Android customizations and is not an official upstream release.

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

## Changes

- Improved shelf handling, category switching, chapter detection, chapter navigation and webtoon reading.
- Separate novel and manga defaults for page transitions, tap regions, double tap and image preview gestures.
- Persistent UI scaling from **75% to 125%**, in 5% steps, default 100%; reading content keeps its own layout settings.
- The settings overview retains the original three quick groups: novel page transition, reading direction and spread. Manga defaults and additional controls remain under More reading settings.
- In-app update checks, downloads, installation and remote changelog loading are disabled. Updates are obtained manually.

See [CHANGELOG.md](CHANGELOG.md) and [DEVELOPMENT.md](DEVELOPMENT.md) for details.

## Formats and use

Supports EPUB / KEPUB, CBZ / ZIP, PDF, unencrypted PalmDOC MOBI / PRC / AZW, TXT / Markdown and image folders. PDF keeps its original layout without reflow; DRM, AZW3 / KF8 and encrypted PDFs are unsupported. Tags and bookmarks are not implemented.

This custom edition currently has a built Android **arm64-v8a** APK only, with minimum Android 7.0 / API 24, application version `2.3.6` and package `com.homura.reader`. No custom desktop or arm32 installer is covered by this release.

The intended repository is [caixukun6817/homura-reader-custom](https://github.com/caixukun6817/homura-reader-custom); its [Releases](https://github.com/caixukun6817/homura-reader-custom/releases) link becomes usable after creation and publication. For official releases, visit the [upstream download page](https://github.com/Leon-Ning-san/HomuraReader/releases).

Import a local file or folder, then adjust appearance, scaling and reading defaults in Settings. Previously read books retain their saved layout. Existing custom APKs with the same maintenance signing identity have matching package and signature prerequisites for an upgrade; upstream or other APKs may use different keys. The system installer decides whether an upgrade is allowed. Back up original books and necessary records before uninstalling or clearing data.

## Data and networking

Parsing, pagination and rendering run locally. Files and metadata use app-private storage, SQLite, IndexedDB or OPFS depending on the environment. Clearing app data, uninstalling or storage failures can lose local records.

WebDAV is off by default. Once configured, it exchanges progress, favorites, collection metadata and content fingerprints with the selected server; source books, their text and covers are not uploaded as metadata sync payloads. Remote reading separately requests content from that server. Native builds may save connection credentials in an app-private file; this is not a claim of OS-keystore storage or end-to-end encryption. Browser passwords stay in session memory. Removing a connection requests removal of saved native credentials.

See [DISCLAIMER.md](DISCLAIMER.md) and the [sync protocol](references/sync-protocol.md).

## Development and verification

```bash
npm ci
npm run dev:vite
npm run typecheck
npm test
npm run build:vite
```

Android additionally needs a JDK, Android SDK / NDK, Rust target and private release signing setup. Run `npm run android:init`, configure local signing, then `npm run android:build:arm64`. Signing secrets and generated projects are not distributed. Actual environment and reproduction limits are documented in [BUILDING.md](BUILDING.md).

The 2026-12-04 functional baseline passed 737 unit tests, type checking, production frontend build and Chromium checks at 390 / 899 / 900 / 1440 pixel viewports with several scaling levels. APK checks covered identity, signing, ABI, 16 KB alignment and embedded frontend resources. **Android installation and on-device functional testing have not been performed.** Real NAS / WebDAV synchronization, desktop installers and Android arm32 remain unverified for this edition.

## Attribution and license

Original project: [Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader). Thanks to its authors and contributors; the upstream acknowledgment of Google Gemini's debugging assistance is retained.

Project code remains under the [MIT License](LICENSE), including the original Leo NING and AkisameRin notices. Dependencies, icons, fonts and PDF resources retain their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md), [THIRD_PARTY.json](THIRD_PARTY.json) and the referenced notice copies. Snapshot limitations are recorded in [source provenance](docs/source-provenance.json).
