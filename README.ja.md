# HOMURA カスタム版

[Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader) 2.3.6 を基にした、ローカル中心の漫画・ライトノベルリーダーです。原作の著作権は **Leo NING、AkisameRin および各貢献者**に帰属します。本リポジトリは Android 向けの独自変更を保守するもので、原作者の公式リリースではありません。

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

## 主な変更

- 本棚とカテゴリ切替、章の認識・移動、ウェブトゥーン表示を改善。
- 小説と漫画のページ切替、左右中央のタップ、ダブルタップ、画像プレビュー操作を別々に保存。
- UI 拡大率を **75%～125%**、5% 刻みで設定。初期値は 100%、再起動後も保持。本文と漫画は個別の読書設定を使用。
- 設定トップは原版の 3 組のクイック操作を維持。ページ切替は小説向けで、漫画の独立設定や追加操作は「その他の読書設定」に配置。
- アプリ内の更新確認・ダウンロード・インストール・遠隔更新履歴取得を無効化。更新版は手動で取得。

詳細は [CHANGELOG.md](CHANGELOG.md) と [DEVELOPMENT.md](DEVELOPMENT.md) を参照してください。

## 対応形式と使い方

EPUB / KEPUB、CBZ / ZIP、PDF、暗号化されていない PalmDOC の MOBI / PRC / AZW、TXT / Markdown、画像フォルダに対応します。PDF のリフロー、DRM、AZW3 / KF8、暗号化 PDF は非対応です。タグとブックマークは未実装です。

本カスタム版で実際にビルドした配布物は Android **arm64-v8a** APK です。最低 Android 7.0 / API 24、アプリ内バージョンは `2.3.6`、パッケージ名は `com.homura.reader` です。デスクトップ版と Android arm32 は今回の検証対象ではありません。

リポジトリの予定先は [caixukun6817/homura-reader-custom](https://github.com/caixukun6817/homura-reader-custom) です。[Releases](https://github.com/caixukun6817/homura-reader-custom/releases) のリンクはリポジトリ作成・公開後に利用できます。公式版は[原作者の Releases](https://github.com/Leon-Ning-san/HomuraReader/releases) を参照してください。

「インポート」でファイルやフォルダを追加し、設定で外観、UI 拡大率、読書の初期値を調整します。既読作品は保存済みの個別レイアウトを使います。同じ保守署名のカスタム版は上書き更新に必要なパッケージ名と署名が一致しますが、公式版や他の APK は異なる署名の場合があります。更新の可否はシステムのインストーラーが判断します。削除やデータ消去の前に、元の書籍と必要な記録をバックアップしてください。

## データと通信

解析・ページ分割・描画は端末上で行います。環境に応じてアプリ専用領域、SQLite、IndexedDB、OPFS にファイルと記録を保存します。アンインストール、データ消去、記憶装置の障害などで記録を失う可能性があります。

WebDAV は初期状態で無効です。設定後は指定サーバーと進捗、お気に入り、コレクション情報、内容の指紋を同期します。書籍の元ファイル・本文・表紙をメタデータ同期の送信内容には含めません。遠隔読書では別途サーバーから書籍を読み込みます。ネイティブ版は接続情報をアプリ専用の資格情報ファイルに保存する場合があり、OS キーストアやエンドツーエンド暗号化を保証するものではありません。ブラウザ版のパスワードは現在のセッション内だけに保持します。接続削除時には対応する保存情報の削除を要求します。

[DISCLAIMER.md](DISCLAIMER.md) と[同期仕様](references/sync-protocol.md) も参照してください。

## 開発と検証

```bash
npm ci
npm run dev:vite
npm run typecheck
npm test
npm run build:vite
```

Android には JDK、Android SDK / NDK、Rust target と非公開の release 署名設定が必要です。`npm run android:init` の後に署名を設定し、`npm run android:build:arm64` でビルドします。秘密鍵と生成プロジェクトは配布しません。環境と再現上の制約は [BUILDING.md](BUILDING.md) に記載しています。

2026-12-04 の機能基準では 737 件のユニットテスト、型検査、フロントエンド構築、および 390 / 899 / 900 / 1440 ピクセル・複数拡大率での Chromium 確認を実施しました。APK ではパッケージ情報、署名、ABI、16 KB アライメント、内蔵フロントエンドを確認しました。**Android へのインストール後の実機機能テストは未実施**です。実際の NAS / WebDAV 同期、デスクトップ配布物、Android arm32 も本版では未検証です。

## 原作とライセンス

原作者の GitHub：[Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader)。原作者とすべての貢献者に感謝します。上流での Google Gemini によるデバッグ協力への謝辞も保持します。

コードは [MIT License](LICENSE) を継承し、Leo NING と AkisameRin の原著作権表示を保持します。依存ライブラリ、アイコン、フォント、PDF リソースは各ライセンスに従います。[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)、[THIRD_PARTY.json](THIRD_PARTY.json)、記載の許諾文を参照してください。スナップショットの制約は[ソース由来記録](docs/source-provenance.json) にあります。
