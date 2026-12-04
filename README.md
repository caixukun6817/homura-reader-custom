# HOMURA 定制版

本地优先的漫画与轻小说阅读器，基于 [Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader) 2.3.6 整理和修改。原作版权归 **Leo NING、AkisameRin 及相应贡献者**所有；本仓库维护 Android 定制改动，与原作者的官方发行相互独立。

[简体中文](README.md) · [English](README.en.md) · [日本語](README.ja.md)

## 本版改动

- 书架与分类切换优化，保留多级书库、收藏和本地进度记忆。
- 小说与漫画分别保存默认翻页方式、轻点区域、双击和预览手势配置。
- 改进章节识别、章节切换、阅读目录与条漫阅读。
- 界面缩放支持 **75%–125%**，每次调整 5%，默认 100%，重启后恢复；正文排版与漫画画布保持各自阅读设置。
- 设置首页保留原版阅读默认值三组快捷项：小说默认翻页方式、阅读方向、跨页布局；漫画独立默认值及新增阅读设置进入「更多阅读设置」调整。
- 关闭应用内更新检查、下载、安装和远程更新日志请求，后续版本需手动获取。

具体变更见 [CHANGELOG.md](CHANGELOG.md)，开发现状与计划见 [DEVELOPMENT.md](DEVELOPMENT.md)。

## 格式与功能

| 格式 | 能力与限制 |
| --- | --- |
| EPUB / KEPUB | 章节阅读、小说分页及图片型漫画；复杂 EPUB 样式兼容性依文件而异 |
| CBZ / ZIP | 图片自然排序，原生按需解页，支持单页、双页与条漫 |
| PDF | 按页懒渲染，保留原版式，不支持正文重排 |
| MOBI / PRC / AZW | 未加密 PalmDOC 内容；不支持 DRM、AZW3 / KF8 |
| TXT / Markdown | 多编码文本、章节识别、经过过滤的 Markdown 渲染 |
| 图片文件夹 | 按目录导入与分组 |

保留 Material Design 3 主题、白昼 / 护眼 / 夜间表面、多语言界面、本地收藏、逐书进度和可选 WebDAV。标签与书签尚未实现，目录展开状态不持久化。

## 安装与使用

本定制版目前实际构建并检查的安装包为 **Android arm64-v8a**，最低 Android 7.0（API 24），应用版本仍为 `2.3.6`、包名为 `com.homura.reader`。定制发行使用独立标签区分；本次没有构建桌面版或 Android arm32 安装包。

定制仓库目标为 [caixukun6817/homura-reader-custom](https://github.com/caixukun6817/homura-reader-custom)。发布后可从该仓库的 [Releases](https://github.com/caixukun6817/homura-reader-custom/releases) 获取定制安装包；链接在仓库和 Release 建立前可能不可访问。原版下载请前往[原作者 Releases](https://github.com/Leon-Ning-san/HomuraReader/releases)，两者的更新与签名分别维护。

1. 安装 APK 后，使用「导入」选择本地文件或文件夹。
2. 在设置中调整外观、界面缩放和阅读默认值；已读作品继续采用各自保存的排版。
3. 在阅读器中打开目录、调整排版或配置小说 / 漫画操作。

同一维护签名的既有定制包具备覆盖升级所需的包名和签名条件；原版或其他来源的包可能采用不同签名，实际升级由系统安装器决定。卸载或清除数据前务必保留书籍原文件和必要的本地记录。

## 本地数据与联网

解析、分页和渲染在本机完成。书目、进度、设置及原文件副本根据运行环境保存在 IndexedDB、应用私有目录、SQLite 或 OPFS；卸载、清除数据及存储损坏可能导致记录丢失。

WebDAV 默认关闭。启用后向所配置服务器同步阅读进度、收藏、书库元数据和内容指纹，不把书籍原文件、正文或封面作为同步载荷上传；远程书籍浏览和阅读另行访问所配置的服务器。原生环境可在应用私有文件中保存连接凭据，这不等同于系统密钥库或端到端加密；纯浏览器环境的密码只保留在当前会话。删除连接会请求清除对应凭据。

完整边界见 [DISCLAIMER.md](DISCLAIMER.md) 和 [同步协议](references/sync-protocol.md)。

## 开发与构建

技术栈为 Vue 3、Pinia、TypeScript、Vite 6、Tauri 2 与 Rust。使用锁文件安装依赖：

```bash
npm ci
npm run dev:vite
npm run typecheck
npm test
npm run build:vite
```

Android 构建还需 JDK、Android SDK / NDK、Rust Android target 和本地 release 签名配置：

```bash
npm run android:init
npm run android:build:arm64
```

签名文件、密码和生成的 Android 工程不随源码提供；不要把私钥或本机配置提交到仓库。构建环境、签名与复现限制见 [BUILDING.md](BUILDING.md)。上游的桌面构建入口仍保留，但本定制版没有桌面发行验证结论。

## 验证现状

2026-12-04 的功能基线完成了 737 项单元测试、类型检查、前端生产构建，以及 390 / 899 / 900 / 1440 像素视口与多档缩放的 Chromium 检查。APK 另核对了包信息、签名、arm64 架构、16 KB 对齐及内嵌前端资源。

**尚未进行 Android 安装后的真机功能测试**；真实 NAS / WebDAV 完整同步、Android arm32、Windows、macOS 和 Linux 发行同样没有本版验证结论。构建成功和安装包结构检查不代表这些运行场景已经通过。

## 来源与许可

- 原作者 GitHub：[Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader)。感谢原作者及所有参与 HOMURA 开发维护的贡献者；保留上游对 Google Gemini 排障协助的致谢。
- 项目代码沿用 [MIT License](LICENSE)，保留 Leo NING 与 AkisameRin 的原始版权和许可文本。
- 第三方代码、依赖、图标、字体及 PDF 资源分别遵循其原有条款，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)、[THIRD_PARTY.json](THIRD_PARTY.json) 和所列许可副本。
- 上游精确来源与当前快照边界见 [源码来源记录](docs/source-provenance.json)。

本版问题请在定制仓库建立后反馈至其 Issues，并附格式、复现步骤及已脱敏的日志。涉及原版的问题，可先对照原作者发行版确认。
