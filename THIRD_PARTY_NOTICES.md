# 第三方代码、依赖与许可

本版基于 [Leon-Ning-san/HomuraReader](https://github.com/Leon-Ning-san/HomuraReader) 2.3.6。原项目 MIT 版权归 Leo NING、AkisameRin 及相应贡献者所有；根 [LICENSE](LICENSE) 保留原始文本。本文件与 [THIRD_PARTY.json](THIRD_PARTY.json) 记录依赖、素材、来源、版本、修改与分发义务，项目 MIT 不替代各组件条款。

## 许可材料与源码

- 按组件保留实际许可、版权及适用 NOTICE；归档按全文哈希去重，版权不同的文本分别保留。归档中的标准许可附件模板是上游原文，不表示另行虚构权利人。
- Liberation Sans 1.07.4 使用 GPLv2 加原始字体例外；完整 29 份官方对应源码及 FontForge 构建材料在 [third_party](third_party/README.md) 中，随源码和 APK 的普通 `assets/legal/` 文件一并提供。没有把新版 OFL 条款用于该旧版字体。
- MPL 2.0 的 cssparser、dtoa-short、selectors、option-ext 及构建侧 cssparser-macros 对应源码也随附，文件级条款继续适用；其余项目代码沿用 MIT。cssparser 的 `.gitignore` 仅追加保留随包 `Cargo.lock` 的 Git 发布规则，Rust 实现、锁文件和许可正文未改；具体元数据差异见 [third_party](third_party/README.md) 和机器清单。
- PDF.js、Adobe CMaps、Foxit、OpenJPEG、JBIG2、qcms、ICC、QuickJS 及其包装层分别保留原有许可。QuickJS 的版本固定 README、引擎精确提交 MIT 和当前官方构建 fork MIT 分开记录，没有把当前文件误称为历史构建证明。
- SQLite 本体按其版权放弃声明处理；包装库、AWS-LC 多许可、根证书数据的 CDLA、encoding_rs 的 WHATWG 声明、Jackson NOTICE、FastDoubleParser MIT 和 bigint BSD 分别保留。
- 开发用 Tailwind Play CDN bundle 不随源码或 APK 发行；开发脚本从官方固定 URL 获取并验证 SHA-256。对应内嵌许可链未作完整独立结论，不据此宣称可另行打包该 bundle。生产样式由锁定的 npm Tailwind 编译器生成。

## 核查范围

登记全部 269 项 npm 锁依赖、534 项 Cargo 锁包以及 Android 实际解析的 66 项 package Maven 依赖、12 项仅 compile 依赖和相关本地插件/工具。运行集合按原生构建指纹与 Gradle package 结果识别，可能被裁剪的候选也保守保留声明；不把所有锁包都写成已进入 APK。

其他目标中 110 个缺本地源缓存的 Cargo 锁项未随本次分发实现代码，其许可和作者尚未逐一确认，清单如实标记。字体、图标与构建包装层没有记录的精确导入/构建提交属于已注明的来源和复现边界。上游应用美术和代码生成示例按仓库 MIT 声明记录，没有另行声称获得角色商标或额外素材授权。

APK 同时保留普通 `assets/legal/` 与前端内嵌许可资源，可使用 ZIP 工具直接提取普通 assets 中的许可和对应源码。构建过程核对实际内容和哈希；安装后的运行验证另见 [DEVELOPMENT.md](DEVELOPMENT.md)。

机器清单的 `items` 包含已核对许可材料的条目；`notRedistributedUnresolved` 保留 194 项未随包分发实现代码、尚未核清全部许可材料的锁依赖/开发缓存记录（含 116 个 Cargo 项、77 个 npm 平台包及 1 个开发 CDN bundle）。这部分记录不构成分发许可，后续纳入实现代码前须另行核查。完整登记仍为 913 项。

## 逐项来源

“分发候选”包含本次源码或 APK 中的实现，也包括保守附声明的运行候选；“外部/构建/未分发”不表示向本包授予额外许可。作者栏以包声明、原许可或明确的未指名边界为准；版权及完整条件以归档原文为准。

| 组件 / 原始来源 | 版本 | 许可 | 范围 | 许可副本 |
| --- | --- | --- | --- | --- |
| [HOMURA upstream source and local plugins](https://github.com/Leon-Ning-san/HomuraReader) | 2.3.6 local source snapshot; exact upstream base commit not recorded | MIT | 分发候选 | [LICENSE](LICENSE), [README.md](third_party/README.md) |
| [@alloc/quick-lru](https://github.com/aleclarson/quick-lru) | 5.3.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@asamuzakjp/css-color](https://github.com/asamuzaK/cssColor) | 3.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@babel/helper-string-parser](https://github.com/babel/babel) | 7.29.11 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@babel/helper-validator-identifier](https://github.com/babel/babel) | 7.29.7 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@babel/parser](https://github.com/babel/babel) | 7.29.11 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@babel/types](https://github.com/babel/babel) | 7.29.11 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@csstools/color-helpers](https://github.com/csstools/postcss-plugins) | 5.1.0 | MIT-0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@csstools/css-calc](https://github.com/csstools/postcss-plugins) | 2.1.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@csstools/css-color-parser](https://github.com/csstools/postcss-plugins) | 3.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@csstools/css-parser-algorithms](https://github.com/csstools/postcss-plugins) | 3.0.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@csstools/css-tokenizer](https://github.com/csstools/postcss-plugins) | 3.0.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| @esbuild/aix-ppc64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/android-arm | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/android-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/android-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/darwin-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/darwin-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/freebsd-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/freebsd-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-arm | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@esbuild/linux-arm64](https://github.com/evanw/esbuild) | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-ia32 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-loong64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-mips64el | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-ppc64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-riscv64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-s390x | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/linux-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/netbsd-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/netbsd-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/openbsd-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/openbsd-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/openharmony-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/sunos-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/win32-arm64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/win32-ia32 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @esbuild/win32-x64 | 0.25.12 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@jridgewell/gen-mapping](https://github.com/jridgewell/sourcemaps) | 0.3.13 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@jridgewell/resolve-uri](https://github.com/jridgewell/resolve-uri) | 3.1.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@jridgewell/sourcemap-codec](https://github.com/jridgewell/sourcemaps) | 1.6.0 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@jridgewell/trace-mapping](https://github.com/jridgewell/sourcemaps) | 0.3.31 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) | 1.0.13 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| @napi-rs/canvas-android-arm64 | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-darwin-arm64 | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-darwin-x64 | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-linux-arm-gnueabihf | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@napi-rs/canvas-linux-arm64-gnu](https://github.com/Brooooooklyn/canvas) | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-linux-arm64-musl | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-linux-riscv64-gnu | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-linux-x64-gnu | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-linux-x64-musl | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-win32-arm64-msvc | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/canvas-win32-x64-msvc | 1.0.13 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @napi-rs/lzma-linux-x64-gnu | 1.5.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@nodelib/fs.scandir](https://github.com/nodelib/nodelib/tree/master/packages/fs/fs.scandir) | 2.1.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@nodelib/fs.stat](https://github.com/nodelib/nodelib/tree/master/packages/fs/fs.stat) | 2.0.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@nodelib/fs.walk](https://github.com/nodelib/nodelib/tree/master/packages/fs/fs.walk) | 1.2.8 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| @rollup/rollup-android-arm-eabi | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-android-arm64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-darwin-arm64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-darwin-x64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-freebsd-arm64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-freebsd-x64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-arm-gnueabihf | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-arm-musleabihf | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@rollup/rollup-linux-arm64-gnu](https://github.com/rollup/rollup) | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-arm64-musl | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-loong64-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-loong64-musl | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-ppc64-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-ppc64-musl | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-riscv64-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-riscv64-musl | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-s390x-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-x64-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-linux-x64-musl | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-openbsd-x64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-openharmony-arm64 | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-win32-arm64-msvc | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-win32-ia32-msvc | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-win32-x64-gnu | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @rollup/rollup-win32-x64-msvc | 4.65.1 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@tauri-apps/api](https://github.com/tauri-apps/tauri) | 2.12.4 | Apache-2.0 OR MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@tauri-apps/cli](https://github.com/tauri-apps/tauri) | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| @tauri-apps/cli-darwin-arm64 | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-darwin-x64 | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-linux-arm-gnueabihf | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@tauri-apps/cli-linux-arm64-gnu](https://github.com/tauri-apps/tauri) | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-linux-arm64-musl | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-linux-riscv64-gnu | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-linux-x64-gnu | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-linux-x64-musl | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-win32-arm64-msvc | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-win32-ia32-msvc | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| @tauri-apps/cli-win32-x64-msvc | 2.12.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [@tauri-apps/plugin-fs](https://github.com/tauri-apps/plugins-workspace) | 2.7.1 | MIT OR Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@tauri-apps/plugin-opener](https://github.com/tauri-apps/plugins-workspace) | 2.7.2 | MIT OR Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@types/estree](https://github.com/DefinitelyTyped/DefinitelyTyped) | 1.0.9 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@types/node](https://github.com/DefinitelyTyped/DefinitelyTyped) | 26.6.6 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vitejs/plugin-vue](https://github.com/vitejs/vite-plugin-vue) | 5.2.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@volar/language-core](https://github.com/volarjs/volar.js) | 2.4.30 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@volar/language-service](https://github.com/volarjs/volar.js) | 2.4.30 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@volar/source-map](https://github.com/volarjs/volar.js) | 2.4.30 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@volar/typescript](https://github.com/volarjs/volar.js) | 2.4.30 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/compiler-core](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/compiler-dom](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/compiler-sfc](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/compiler-ssr](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/devtools-api](https://github.com/vuejs/devtools) | 7.7.10 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/devtools-kit](https://github.com/vuejs/devtools) | 7.7.10 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/devtools-shared](https://github.com/vuejs/devtools) | 7.7.10 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/language-core](https://github.com/vuejs/language-tools) | 3.3.14 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/reactivity](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/runtime-core](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/runtime-dom](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/server-renderer](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [@vue/shared](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [agent-base](https://github.com/TooTallNate/proxy-agents) | 7.1.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [alien-signals](https://github.com/stackblitz/alien-signals) | 3.2.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [any-promise](https://github.com/kevinbeaty/any-promise) | 1.3.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [anymatch](https://github.com/micromatch/anymatch) | 3.1.3 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [picomatch](https://github.com/micromatch/picomatch) | 2.3.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [arg](https://github.com/vercel/arg) | 5.0.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [autoprefixer](https://github.com/postcss/autoprefixer) | 10.6.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [baseline-browser-mapping](https://github.com/web-platform-dx/baseline-browser-mapping) | 2.11.35 | Apache-2.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [binary-extensions](https://github.com/sindresorhus/binary-extensions) | 2.3.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [birpc](https://github.com/antfu-collective/birpc) | 2.9.0 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [braces](https://github.com/micromatch/braces) | 3.0.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [browserslist](https://github.com/browserslist/browserslist) | 4.29.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [camelcase-css](https://github.com/stevenvachon/camelcase-css) | 2.0.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [caniuse-lite](https://github.com/browserslist/caniuse-lite) | 1.0.30001822 | CC-BY-4.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [chokidar](https://github.com/paulmillr/chokidar) | 3.6.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [glob-parent](https://github.com/gulpjs/glob-parent) | 5.1.2 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [commander](https://github.com/tj/commander.js) | 4.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [copy-anything](https://github.com/mesqueeb/copy-anything) | 4.1.5 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [core-util-is](https://github.com/isaacs/core-util-is) | 1.0.3 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [cssesc](https://github.com/mathiasbynens/cssesc) | 3.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [cssstyle](https://github.com/jsdom/cssstyle) | 4.6.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [csstype](https://github.com/frenic/csstype) | 3.2.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [data-urls](https://github.com/jsdom/data-urls) | 5.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [debug](https://github.com/debug-js/debug) | 4.4.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [decimal.js](https://github.com/MikeMcl/decimal.js) | 10.6.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [didyoumean](https://github.com/dcporter/didyoumean.js) | 1.2.2 | Apache-2.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [dlv](https://github.com/developit/dlv) | 1.1.3 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [electron-to-chromium](https://github.com/Kilian/electron-to-chromium) | 1.5.477 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [entities](https://github.com/fb55/entities) | 7.0.1 | BSD-2-Clause | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [es-errors](https://github.com/ljharb/es-errors) | 1.3.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [esbuild](https://github.com/evanw/esbuild) | 0.25.12 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [escalade](https://github.com/lukeed/escalade) | 3.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [estree-walker](https://github.com/Rich-Harris/estree-walker) | 2.0.2 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [fast-glob](https://github.com/mrmlnc/fast-glob) | 3.3.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [glob-parent](https://github.com/gulpjs/glob-parent) | 5.1.2 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [fastq](https://github.com/mcollina/fastq) | 1.20.3 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [fdir](https://github.com/thecodrr/fdir) | 6.5.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [fill-range](https://github.com/jonschlinkert/fill-range) | 7.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [fraction.js](https://github.com/rawify/Fraction.js) | 5.3.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| fsevents | 2.3.3 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [function-bind](https://github.com/Raynos/function-bind) | 1.1.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [glob-parent](https://github.com/gulpjs/glob-parent) | 6.0.2 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [hasown](https://github.com/inspect-js/hasOwn) | 2.0.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [hookable](https://github.com/unjs/hookable) | 5.5.3 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [html-encoding-sniffer](https://github.com/jsdom/html-encoding-sniffer) | 4.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [http-proxy-agent](https://github.com/TooTallNate/proxy-agents) | 7.0.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [https-proxy-agent](https://github.com/TooTallNate/proxy-agents) | 7.0.6 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [iconv-lite](https://github.com/ashtuchkin/iconv-lite) | 0.6.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [immediate](https://github.com/calvinmetcalf/immediate) | 3.0.6 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [inherits](https://github.com/isaacs/inherits) | 2.1.0 | ISC | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-binary-path](https://github.com/sindresorhus/is-binary-path) | 2.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-core-module](https://github.com/inspect-js/is-core-module) | 2.18.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-extglob](https://github.com/jonschlinkert/is-extglob) | 2.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-glob](https://github.com/micromatch/is-glob) | 4.0.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-number](https://github.com/jonschlinkert/is-number) | 7.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [is-potential-custom-element-name](https://github.com/mathiasbynens/is-potential-custom-element-name) | 1.0.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [isarray](https://github.com/juliangruber/isarray) | 1.0.0 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [jiti](https://github.com/unjs/jiti) | 1.21.7 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [jsdom](https://github.com/jsdom/jsdom) | 26.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [jszip](https://github.com/Stuk/jszip) | 3.10.2 | (MIT OR GPL-3.0-or-later) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [lie](https://github.com/calvinmetcalf/lie) | 3.3.0 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [lilconfig](https://github.com/antonk52/lilconfig) | 3.1.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [lines-and-columns](https://github.com/eventualbuddha/lines-and-columns) | 1.2.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [lru-cache](https://github.com/isaacs/node-lru-cache) | 10.4.3 | ISC | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [magic-string](https://github.com/Rich-Harris/magic-string) | 0.30.21 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [marked](https://github.com/markedjs/marked) | 18.1.2 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [merge2](https://github.com/teambition/merge2) | 1.4.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [micromatch](https://github.com/micromatch/micromatch) | 4.0.8 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [picomatch](https://github.com/micromatch/picomatch) | 2.3.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [mitt](https://github.com/developit/mitt) | 3.0.1 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [ms](https://github.com/vercel/ms) | 2.1.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [muggle-string](https://github.com/johnsoncodehk/muggle-string) | 0.4.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [mz](https://github.com/normalize/mz) | 2.7.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [nanoid](https://github.com/ai/nanoid) | 3.3.20 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [node-releases](https://github.com/chicoxyzzy/node-releases) | 2.0.63 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [normalize-path](https://github.com/jonschlinkert/normalize-path) | 3.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [nwsapi](https://github.com/dperini/nwsapi) | 2.2.28 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [object-assign](https://github.com/sindresorhus/object-assign) | 4.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [object-hash](https://github.com/puleos/object-hash) | 3.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pako](https://github.com/nodeca/pako) | 1.0.11 | (MIT AND Zlib) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [parse5](https://github.com/inikulin/parse5) | 7.3.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [entities](https://github.com/fb55/entities) | 6.0.1 | BSD-2-Clause | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [path-browserify](https://github.com/browserify/path-browserify) | 1.0.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [path-parse](https://github.com/jbgutierrez/path-parse) | 1.0.7 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pdfjs-dist](https://github.com/mozilla/pdf.js) | 6.4.299 | Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [perfect-debounce](https://github.com/unjs/perfect-debounce) | 1.0.0 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [picocolors](https://github.com/alexeyraspopov/picocolors) | 1.1.1 | ISC | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [picomatch](https://github.com/micromatch/picomatch) | 4.0.7 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pinia](https://github.com/vuejs/pinia) | 3.0.4 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pinyin-pro](https://github.com/zh-lx/pinyin-pro) | 3.29.5 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pirates](https://github.com/danez/pirates) | 4.0.7 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss](https://github.com/postcss/postcss) | 8.5.32 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-import](https://github.com/postcss/postcss-import) | 15.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-js](https://github.com/postcss/postcss-js) | 4.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-load-config](https://github.com/postcss/postcss-load-config) | 6.0.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-nested](https://github.com/postcss/postcss-nested) | 6.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-selector-parser](https://github.com/postcss/postcss-selector-parser) | 6.1.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [postcss-value-parser](https://github.com/TrySound/postcss-value-parser) | 4.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [process-nextick-args](https://github.com/calvinmetcalf/process-nextick-args) | 2.0.1 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [punycode](https://github.com/mathiasbynens/punycode.js) | 2.3.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [queue-microtask](https://github.com/feross/queue-microtask) | 1.2.3 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [read-cache](https://github.com/TrySound/read-cache) | 1.0.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [readable-stream](https://github.com/nodejs/readable-stream) | 2.3.8 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [readdirp](https://github.com/paulmillr/readdirp) | 3.6.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [picomatch](https://github.com/micromatch/picomatch) | 2.3.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [resolve](https://github.com/browserify/resolve) | 1.22.14 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [reusify](https://github.com/mcollina/reusify) | 1.1.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [rfdc](https://github.com/davidmarkclements/rfdc) | 1.4.1 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [rollup](https://github.com/rollup/rollup) | 4.65.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [rrweb-cssom](https://github.com/rrweb-io/CSSOM) | 0.8.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [run-parallel](https://github.com/feross/run-parallel) | 1.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [safe-buffer](https://github.com/feross/safe-buffer) | 5.1.2 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [safer-buffer](https://github.com/ChALkeR/safer-buffer) | 2.1.2 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [saxes](https://github.com/lddubeau/saxes) | 6.0.0 | ISC | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [setimmediate](https://github.com/YuzuJS/setImmediate) | 1.0.5 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [source-map-js](https://github.com/7rulnik/source-map-js) | 1.2.2 | BSD-3-Clause | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [speakingurl](https://github.com/pid/speakingurl) | 14.0.1 | BSD-3-Clause | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [string_decoder](https://github.com/nodejs/string_decoder) | 1.1.1 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [sucrase](https://github.com/alangpierce/sucrase) | 3.35.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [superjson](https://github.com/blitz-js/superjson) | 2.2.6 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [supports-preserve-symlinks-flag](https://github.com/inspect-js/node-supports-preserve-symlinks-flag) | 1.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [symbol-tree](https://github.com/jsdom/js-symbol-tree) | 3.2.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [tailwindcss](https://github.com/tailwindlabs/tailwindcss.git#v3) | 3.4.19 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [thenify](https://github.com/thenables/thenify) | 3.3.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [thenify-all](https://github.com/thenables/thenify-all) | 1.6.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [tinyglobby](https://github.com/SuperchupuDev/tinyglobby) | 0.2.17 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [tldts](https://github.com/remusao/tldts) | 6.1.86 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| tldts-core | 6.1.86 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [to-regex-range](https://github.com/micromatch/to-regex-range) | 5.0.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [tough-cookie](https://github.com/salesforce/tough-cookie) | 5.1.2 | BSD-3-Clause | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [tr46](https://github.com/jsdom/tr46) | 5.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [ts-interface-checker](https://github.com/gristlabs/ts-interface-checker) | 0.1.13 | Apache-2.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [typescript](https://github.com/microsoft/TypeScript) | 6.0.3 | Apache-2.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [undici-types](https://github.com/nodejs/undici) | 8.9.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [update-browserslist-db](https://github.com/browserslist/update-db) | 1.3.4 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [util-deprecate](https://github.com/TooTallNate/util-deprecate) | 1.0.2 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vite](https://github.com/vitejs/vite) | 6.4.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vscode-jsonrpc](https://github.com/Microsoft/vscode-languageserver-node) | 10.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vscode-languageserver-protocol](https://github.com/Microsoft/vscode-languageserver-node) | 3.18.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vscode-languageserver-textdocument](https://github.com/Microsoft/vscode-languageserver-node) | 1.0.16 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vscode-languageserver-types](https://github.com/Microsoft/vscode-languageserver-node) | 3.18.5 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vscode-uri](https://github.com/microsoft/vscode-uri) | 3.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vue](https://github.com/vuejs/core) | 3.5.44 | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [vue-tsc](https://github.com/vuejs/language-tools) | 3.3.14 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [w3c-xmlserializer](https://github.com/jsdom/w3c-xmlserializer) | 5.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [webidl-conversions](https://github.com/jsdom/webidl-conversions) | 7.0.0 | BSD-2-Clause | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [whatwg-encoding](https://github.com/jsdom/whatwg-encoding) | 3.1.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [whatwg-mimetype](https://github.com/jsdom/whatwg-mimetype) | 4.0.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [whatwg-url](https://github.com/jsdom/whatwg-url) | 14.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [ws](https://github.com/websockets/ws) | 8.22.1 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [xml-name-validator](https://github.com/jsdom/xml-name-validator) | 5.0.0 | Apache-2.0 | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [xmlchars](https://github.com/lddubeau/xmlchars) | 2.2.0 | MIT | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Adobe CMaps](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; 子项目精确revision unresolved | BSD-3-Clause | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Foxit standard fonts](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; 子项目精确revision unresolved | BSD-3-Clause | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [PDF.js JBIG2 codec](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; 子项目精确revision unresolved | BSD-3-Clause AND Apache-2.0 AND MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [PDF.js OpenJPEG codec](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; 子项目精确revision unresolved | BSD-2-Clause AND Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [PDF.js qcms](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; 子项目精确revision unresolved | MIT AND Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Liberation Sans 1.07.4](https://github.com/liberationfonts/liberation-1.7-fonts/tree/dbeb786b4ede1eaec2ec5cb8d3b75d21641e2a35) | 1.07.4; release source commit dbeb786b4ede1eaec2ec5cb8d3b75d21641e2a35 | GPL-2.0-only WITH LicenseRef-Liberation-font-exception | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Compact ICC CGATS001Compat-v2-micro](https://github.com/mozilla/pdf.js/tree/v6.4.299/external) | pdfjs-dist 6.4.299; profile upstream revision unresolved | CC0-1.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [QuickJS engine in pdfjs wasm](https://github.com/bellard/quickjs/tree/3d5e064e9dd67c70f7962836505a7fa067bf0a4e) | 3d5e064e9dd67c70f7962836505a7fa067bf0a4e (PDF.js update commit evidence) | MIT | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [pdf.js.quickjs wrapper and generated runtime](https://github.com/mozilla/pdf.js.quickjs) | unresolved exact build-fork commit; artifact pinned by pdfjs-dist 6.4.299 hashes | MIT (version-pinned PDF.js README declaration; current official fork full notice retained separately) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Tailwind Play CDN vendor bundle](https://cdn.tailwindcss.com/3.4.16) | official CDN 3.4.16; SHA256 3f81aa7f6ecdb1acc14c202e513dfee00b6c7703cd81ce1be25bf5215a92e8cb | Tailwind core MIT; full embedded license chain unresolved, not redistributed | 外部/构建/未分发 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Material Symbols inline paths](https://github.com/google/material-design-icons) | unresolved import commit; local MdIcon.vue SHA256 af14773fd6fcd8ea1daa7813cec79de0efa10278829a4d20d62971825010f6d8 | Apache-2.0 | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Upstream app artwork](https://github.com/Leon-Ning-san/HomuraReader) | upstream 2.3.6 declaration; exact original import commit unresolved | MIT (upstream repository declaration; no independent asset-specific notice found) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Upstream flower SVG](https://github.com/Leon-Ning-san/HomuraReader) | upstream 2.3.6 declaration; exact original import commit unresolved | MIT (upstream repository declaration; no independent asset-specific notice found) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [Upstream demo content](https://github.com/Leon-Ning-san/HomuraReader) | upstream 2.3.6 declaration; exact original import commit unresolved | MIT (upstream repository declaration; no independent asset-specific notice found) | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| System font stacks | runtime platform fonts | not redistributed | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [Uiverse-inspired CSS](https://github.com/Leon-Ning-san/HomuraReader) | local legacy.css snapshot | MIT (repository declaration); no separate copied snippet established | 分发候选 | [frontend-NOTICES-1.txt](licenses/frontend-NOTICES-1.txt) |
| [adler2](https://github.com/oyvindln/adler2) | 2.0.1 | 0BSD OR MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ahash](https://github.com/tkaitchuck/ahash) | 0.8.12 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [aho-corasick](https://github.com/BurntSushi/aho-corasick) | 1.1.5 | Unlicense OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [alloc-no-stdlib](https://github.com/dropbox/rust-alloc-no-stdlib) | 3.0.0 | BSD-3-Clause | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [alloc-stdlib](https://github.com/dropbox/rust-alloc-no-stdlib) | 0.3.0 | BSD-3-Clause | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [android_system_properties](https://github.com/nical/android_system_properties) | 0.1.6 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [anyhow](https://github.com/dtolnay/anyhow) | 1.0.104 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-broadcast](https://github.com/smol-rs/async-broadcast) | 0.7.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-channel](https://github.com/smol-rs/async-channel) | 2.5.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-executor](https://github.com/smol-rs/async-executor) | 1.14.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-io](https://github.com/smol-rs/async-io) | 2.6.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-lock](https://github.com/smol-rs/async-lock) | 3.4.2 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-process](https://github.com/smol-rs/async-process) | 2.5.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-recursion](https://github.com/dcchut/async-recursion) | 1.2.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-signal](https://github.com/smol-rs/async-signal) | 0.2.14 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-task](https://github.com/smol-rs/async-task) | 4.7.1 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [async-trait](https://github.com/dtolnay/async-trait) | 0.1.92 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [atk](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [atk-sys](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [atomic-waker](https://github.com/smol-rs/atomic-waker) | 1.1.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [autocfg](https://github.com/cuviper/autocfg) | 1.5.1 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [aws-lc-rs](https://github.com/aws/aws-lc-rs) | 1.19.0 | ISC AND (Apache-2.0 OR ISC) | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [aws-lc-sys](https://github.com/aws/aws-lc-rs) | 0.47.0 | ISC AND (Apache-2.0 OR ISC) AND Apache-2.0 AND MIT AND BSD-3-Clause AND (Apache-2.0 OR ISC OR MIT) AND (Apache-2.0 OR ISC OR MIT-0) | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| base64 | 0.21.7 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [base64](https://github.com/marshallpierce/rust-base64) | 0.22.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [base64](https://github.com/marshallpierce/rust-base64) | 0.23.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bit-set](https://github.com/contain-rs/bit-set) | 0.8.0 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bit-vec](https://github.com/contain-rs/bit-vec) | 0.8.0 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bitflags](https://github.com/bitflags/bitflags) | 1.3.2 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bitflags](https://github.com/bitflags/bitflags) | 2.13.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [block-buffer](https://github.com/RustCrypto/utils) | 0.10.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| block2 | 0.6.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [blocking](https://github.com/smol-rs/blocking) | 1.7.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [brotli](https://github.com/dropbox/rust-brotli) | 9.1.0 | BSD-3-Clause AND MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [brotli-decompressor](https://github.com/dropbox/rust-brotli-decompressor) | 6.2.0 | BSD-3-Clause/MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bs58](https://github.com/Nullus157/bs58-rs) | 0.5.1 | MIT/Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| bumpalo | 3.20.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [bytemuck](https://github.com/Lokathor/bytemuck) | 1.25.2 | Zlib OR Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [byteorder](https://github.com/BurntSushi/byteorder) | 1.5.0 | Unlicense OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [byteorder-lite](https://github.com/image-rs/byteorder-lite) | 0.1.0 | Unlicense OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [bytes](https://github.com/tokio-rs/bytes) | 1.12.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cairo-rs](https://github.com/gtk-rs/gtk-rs-core) | 0.18.5 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cairo-sys-rs](https://github.com/gtk-rs/gtk-rs-core) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [camino](https://github.com/camino-rs/camino) | 1.2.6 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cargo-platform](https://github.com/rust-lang/cargo) | 0.1.9 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cargo_metadata](https://github.com/oli-obk/cargo_metadata) | 0.19.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cargo_toml](https://gitlab.com/lib.rs/cargo_toml) | 1.0.1 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cc](https://github.com/rust-lang/cc-rs) | 1.10.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cesu8](https://github.com/emk/cesu8-rs) | 1.1.0 | Apache-2.0/MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cfb](https://github.com/mdsteele/rust-cfb) | 0.14.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cfg-expr](https://github.com/EmbarkStudios/cfg-expr) | 0.15.8 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cfg-if](https://github.com/rust-lang/cfg-if) | 1.0.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cfg_aliases](https://github.com/katharostech/cfg_aliases) | 0.2.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [chacha20](https://github.com/RustCrypto/stream-ciphers) | 0.10.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [chrono](https://github.com/chronotope/chrono) | 0.4.45 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cmake](https://github.com/rust-lang/cmake-rs) | 0.1.58 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [color_quant](https://github.com/image-rs/color_quant.git) | 1.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [combine](https://github.com/Marwes/combine) | 4.6.9 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [concurrent-queue](https://github.com/smol-rs/concurrent-queue) | 2.5.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cookie](https://github.com/SergioBenitez/cookie-rs) | 0.18.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| core-foundation | 0.9.4 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| core-foundation | 0.10.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| core-foundation-sys | 0.8.7 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| core-graphics | 0.25.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| core-graphics-types | 0.2.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| core_detect | 1.0.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [cpufeatures](https://github.com/RustCrypto/utils) | 0.2.17 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| cpufeatures | 0.3.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [crc32fast](https://github.com/srijs/rust-crc32fast) | 1.5.3 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [crossbeam-channel](https://github.com/crossbeam-rs/crossbeam) | 0.5.17 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [crossbeam-utils](https://github.com/crossbeam-rs/crossbeam) | 0.8.23 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [crypto-common](https://github.com/RustCrypto/traits) | 0.1.7 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cssparser](https://github.com/servo/rust-cssparser) | 0.37.0 | MPL-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [cssparser-macros](https://github.com/servo/rust-cssparser) | 0.7.1 | MPL-2.0 | 随附源码；仅宿主构建 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ctor](https://github.com/mmastrac/linktime) | 1.0.13 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [darling](https://github.com/TedDriggs/darling) | 0.24.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [darling_core](https://github.com/TedDriggs/darling) | 0.24.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [darling_macro](https://github.com/TedDriggs/darling) | 0.24.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dbus](https://github.com/diwic/dbus-rs) | 0.9.12 | Apache-2.0/MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [defmt](https://github.com/knurling-rs/defmt) | 1.2.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [defmt-macros](https://github.com/knurling-rs/defmt) | 1.2.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [defmt-parser](https://github.com/knurling-rs/defmt) | 1.1.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [deranged](https://github.com/jhpratt/deranged) | 0.5.9 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [derive_more](https://github.com/JelteF/derive_more) | 2.1.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [derive_more-impl](https://github.com/JelteF/derive_more) | 2.1.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [digest](https://github.com/RustCrypto/traits) | 0.10.7 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dirs](https://codeberg.org/dirs/dirs-rs) | 7.0.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dirs-sys](https://github.com/dirs-dev/dirs-sys-rs) | 0.5.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| dispatch2 | 0.3.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [displaydoc](https://github.com/yaahc/displaydoc) | 0.2.7 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dlopen2](https://github.com/OpenByteDev/dlopen2) | 0.8.2 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [dlopen2_derive](https://github.com/OpenByteDev/dlopen2) | 0.4.3 | MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [dom_query](https://github.com/niklak/dom_query) | 0.28.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dpi](https://github.com/rust-windowing/winit) | 0.1.2 | Apache-2.0 AND MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dtoa](https://github.com/dtolnay/dtoa) | 1.0.11 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dtoa-short](https://github.com/upsuper/dtoa-short) | 0.3.5 | MPL-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dunce](https://gitlab.com/kornelski/dunce) | 1.0.5 | CC0-1.0 OR MIT-0 OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [dyn-clone](https://github.com/dtolnay/dyn-clone) | 1.0.20 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [embed-resource](https://github.com/nabijaczleweli/rust-embed-resource) | 3.0.12 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| embed_plist | 1.2.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [encoding_rs](https://github.com/hsivonen/encoding_rs) | 0.8.44 | (Apache-2.0 OR MIT) AND BSD-3-Clause | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [endi](https://github.com/zeenix/endi) | 1.1.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [enumflags2](https://github.com/meithecatte/enumflags2) | 0.7.12 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [enumflags2_derive](https://github.com/meithecatte/enumflags2) | 0.7.12 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [equivalent](https://github.com/indexmap-rs/equivalent) | 1.0.3 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [erased-serde](https://github.com/dtolnay/erased-serde) | 0.4.11 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [errno](https://github.com/lambda-fairy/rust-errno) | 0.3.14 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [event-listener](https://github.com/smol-rs/event-listener) | 5.4.2 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [event-listener-strategy](https://github.com/smol-rs/event-listener-strategy) | 0.5.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fallible-iterator](https://github.com/sfackler/rust-fallible-iterator) | 0.3.0 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fallible-streaming-iterator](https://github.com/sfackler/fallible-streaming-iterator) | 0.1.9 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fastrand](https://github.com/smol-rs/fastrand) | 2.5.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fdeflate](https://github.com/image-rs/fdeflate) | 0.3.7 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [field-offset](https://github.com/Diggsey/rust-field-offset) | 0.3.6 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [find-msvc-tools](https://github.com/rust-lang/cc-rs) | 0.1.15 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [flate2](https://github.com/rust-lang/flate2-rs) | 1.1.10 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fnv](https://github.com/servo/rust-fnv) | 1.0.7 | Apache-2.0 / MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [foldhash](https://github.com/orlp/foldhash) | 0.2.0 | Zlib | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| foreign-types | 0.5.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| foreign-types-macros | 0.2.4 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| foreign-types-shared | 0.3.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [form_urlencoded](https://github.com/servo/rust-url) | 1.2.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [fs_extra](https://github.com/webdesus/fs_extra) | 1.3.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-channel](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-core](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-executor](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-io](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-lite](https://github.com/smol-rs/futures-lite) | 2.6.1 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-macro](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-sink](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-task](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [futures-util](https://github.com/rust-lang/futures-rs) | 0.3.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdk](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdk-pixbuf](https://github.com/gtk-rs/gtk-rs-core) | 0.18.5 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdk-pixbuf-sys](https://github.com/gtk-rs/gtk-rs-core) | 0.18.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdk-sys](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdkwayland-sys](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdkx11](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gdkx11-sys](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [generic-array](https://github.com/fizyk20/generic-array.git) | 0.14.7 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [getrandom](https://github.com/rust-random/getrandom) | 0.2.17 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [getrandom](https://github.com/rust-random/getrandom) | 0.3.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [getrandom](https://github.com/rust-random/getrandom) | 0.4.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gif](https://github.com/image-rs/image-gif) | 0.13.3 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gio](https://github.com/gtk-rs/gtk-rs-core) | 0.18.4 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gio-sys](https://github.com/gtk-rs/gtk-rs-core) | 0.18.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [glib](https://github.com/gtk-rs/gtk-rs-core) | 0.18.5 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [glib-macros](https://github.com/gtk-rs/gtk-rs-core) | 0.18.5 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [glib-sys](https://github.com/gtk-rs/gtk-rs-core) | 0.18.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [glob](https://github.com/rust-lang/glob) | 0.3.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gobject-sys](https://github.com/gtk-rs/gtk-rs-core) | 0.18.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gtk](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gtk-sys](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [gtk3-macros](https://github.com/gtk-rs/gtk3-rs) | 0.18.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [h2](https://github.com/hyperium/h2) | 0.4.20 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hashbrown](https://github.com/rust-lang/hashbrown) | 0.12.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hashbrown](https://github.com/rust-lang/hashbrown) | 0.14.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hashbrown](https://github.com/rust-lang/hashbrown) | 0.17.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hashlink](https://github.com/kyren/hashlink) | 0.9.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [heck](https://github.com/withoutboats/heck) | 0.4.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [heck](https://github.com/withoutboats/heck) | 0.5.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| hermit-abi | 0.5.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [hex](https://github.com/KokaKiwi/rust-hex) | 0.4.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [homura-reader](https://github.com/Leon-Ning-san/HomuraReader) | 2.3.6 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [html5ever](https://github.com/servo/html5ever) | 0.39.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [http](https://github.com/hyperium/http) | 1.5.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [http-body](https://github.com/hyperium/http-body) | 1.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [http-body-util](https://github.com/hyperium/http-body) | 0.1.5 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [http-range](https://github.com/bancek/rust-http-range.git) | 0.1.6 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [httparse](https://github.com/seanmonstar/httparse) | 1.10.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hyper](https://github.com/hyperium/hyper) | 1.12.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hyper-rustls](https://github.com/rustls/hyper-rustls) | 0.27.10 | Apache-2.0 OR ISC OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [hyper-util](https://github.com/hyperium/hyper-util) | 0.1.21 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [iana-time-zone](https://github.com/strawlab/iana-time-zone) | 0.1.65 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| iana-time-zone-haiku | 0.1.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [ico](https://github.com/mdsteele/rust-ico) | 0.6.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_collections](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_locale_core](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_normalizer](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_normalizer_data](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_properties](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_properties_data](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [icu_provider](https://github.com/unicode-org/icu4x) | 2.4.0 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ident_case](https://github.com/TedDriggs/ident_case) | 1.0.1 | MIT/Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [idna](https://github.com/servo/rust-url/) | 1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [idna_adapter](https://github.com/hsivonen/idna_adapter) | 1.2.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [image](https://github.com/image-rs/image) | 0.25.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [image-webp](https://github.com/image-rs/image-webp) | 0.2.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [indexmap](https://github.com/bluss/indexmap) | 1.9.3 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [indexmap](https://github.com/indexmap-rs/indexmap) | 2.14.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [infer](https://github.com/bojand/infer) | 0.22.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ipnet](https://github.com/krisprice/ipnet) | 2.12.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [is-docker](https://github.com/TheLarkInn/is-docker) | 0.2.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [is-wsl](https://github.com/TheLarkInn/is-wsl) | 0.4.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [itoa](https://github.com/dtolnay/itoa) | 1.0.18 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [javascriptcore-rs](https://github.com/tauri-apps/javascriptcore-rs) | 1.1.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [javascriptcore-rs-sys](https://github.com/tauri-apps/javascriptcore-rs) | 1.1.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jiff](https://github.com/BurntSushi/jiff) | 0.2.38 | Unlicense OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jiff-core](https://github.com/BurntSushi/jiff) | 0.1.1 | Unlicense OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| jiff-static | 0.2.38 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| jiff-tzdb | 0.1.9 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| jiff-tzdb-platform | 0.1.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [jni](https://github.com/jni-rs/jni-rs) | 0.21.1 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jni](https://github.com/jni-rs/jni-rs) | 0.22.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jni-macros](https://github.com/jni-rs/jni-rs) | 0.22.4 | MIT OR Apache-2.0 | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [jni-sys](https://github.com/jni-rs/jni-sys) | 0.3.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jni-sys](https://github.com/jni-rs/jni-sys) | 0.4.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jni-sys-macros](https://github.com/jni-rs/jni-sys) | 0.4.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [jobserver](https://github.com/rust-lang/jobserver-rs) | 0.1.35 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| js-sys | 0.3.106 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [json-patch](https://github.com/idubrov/json-patch) | 4.2.0 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [jsonptr](https://github.com/chanced/jsonptr) | 0.7.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [keyboard-types](https://github.com/rust-windowing/keyboard-types) | 0.8.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [libappindicator](https://crates.io/crates/libappindicator/0.9.0) | 0.9.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| libappindicator-sys | 0.9.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [libc](https://github.com/rust-lang/libc) | 0.2.191 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [libdbus-sys](https://github.com/diwic/dbus-rs) | 0.2.7 | Apache-2.0/MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [libloading](https://github.com/nagisa/rust_libloading/) | 0.7.4 | ISC | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| libredox | 0.1.25 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [libsqlite3-sys](https://github.com/rusqlite/rusqlite) | 0.28.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [linux-raw-sys](https://github.com/sunfishcode/linux-raw-sys) | 0.12.1 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [litemap](https://github.com/unicode-org/icu4x) | 0.8.3 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [lock_api](https://github.com/Amanieu/parking_lot) | 0.4.14 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [log](https://github.com/rust-lang/log) | 0.4.34 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [lru-slab](https://github.com/Ralith/lru-slab) | 0.1.3 | MIT OR Apache-2.0 OR Zlib | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [markup5ever](https://github.com/servo/html5ever) | 0.39.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [memchr](https://github.com/BurntSushi/memchr) | 2.8.3 | Unlicense OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [memoffset](https://github.com/Gilnaa/memoffset) | 0.9.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [mime](https://github.com/hyperium/mime) | 0.3.17 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [miniz_oxide](https://github.com/Frommi/miniz_oxide/tree/master/miniz_oxide) | 0.8.9 | MIT OR Zlib OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [miniz_oxide](https://github.com/Frommi/miniz_oxide/tree/master/miniz_oxide) | 0.9.1 | MIT OR Zlib OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [mio](https://github.com/tokio-rs/mio) | 1.2.4 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [muda](https://github.com/tauri-apps/muda) | 0.20.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [multiversion_no_op](https://github.com/hsivonen/multiversion_no_op) | 1.0.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ndk](https://github.com/rust-mobile/ndk) | 0.9.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ndk-context](https://github.com/rust-windowing/android-ndk-rs) | 0.1.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ndk-sys](https://github.com/rust-mobile/ndk) | 0.6.0+11769913 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [new_debug_unreachable](https://github.com/mbrubeck/rust-debug-unreachable) | 1.0.6 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [num-conv](https://github.com/jhpratt/num-conv) | 0.2.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [num-traits](https://github.com/rust-num/num-traits) | 0.2.19 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [num_enum](https://github.com/illicitonion/num_enum) | 0.7.6 | BSD-3-Clause OR MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [num_enum_derive](https://github.com/illicitonion/num_enum) | 0.7.6 | BSD-3-Clause OR MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| objc2 | 0.6.5 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-app-kit | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-cloud-kit | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-data | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-foundation | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-graphics | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-image | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-location | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-core-text | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-encode | 4.1.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-exception-helper | 0.1.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-foundation | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-io-surface | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-quartz-core | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-ui-kit | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-user-notifications | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| objc2-web-kit | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [once_cell](https://github.com/matklad/once_cell) | 1.21.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [open](https://github.com/Byron/open-rs) | 5.4.5 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [openssl-probe](https://github.com/rustls/openssl-probe) | 0.2.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [option-ext](https://github.com/soc/option-ext.git) | 0.2.0 | MPL-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ordered-stream](https://github.com/danieldg/ordered-stream) | 0.2.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [pango](https://github.com/gtk-rs/gtk-rs-core) | 0.18.3 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [pango-sys](https://github.com/gtk-rs/gtk-rs-core) | 0.18.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [parking](https://github.com/smol-rs/parking) | 2.2.1 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [parking_lot](https://github.com/Amanieu/parking_lot) | 0.12.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [parking_lot_core](https://github.com/Amanieu/parking_lot) | 0.9.12 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [percent-encoding](https://github.com/servo/rust-url/) | 2.3.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [phf](https://github.com/rust-phf/rust-phf) | 0.13.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [phf_codegen](https://github.com/rust-phf/rust-phf) | 0.13.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [phf_generator](https://github.com/rust-phf/rust-phf) | 0.13.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [phf_macros](https://github.com/rust-phf/rust-phf) | 0.13.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [phf_shared](https://github.com/rust-phf/rust-phf) | 0.13.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [pin-project-lite](https://github.com/taiki-e/pin-project-lite) | 0.2.17 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [piper](https://github.com/smol-rs/piper) | 0.2.5 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [pkg-config](https://github.com/rust-lang/pkg-config-rs) | 0.3.34 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [plist](https://github.com/ebarnard/rust-plist/) | 1.10.3 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [png](https://github.com/image-rs/image-png) | 0.17.16 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [png](https://github.com/image-rs/image-png) | 0.18.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [polling](https://github.com/smol-rs/polling) | 3.11.0 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| portable-atomic | 1.15.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| portable-atomic-util | 0.2.8 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [potential_utf](https://github.com/unicode-org/icu4x) | 0.1.6 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [powerfmt](https://github.com/jhpratt/powerfmt) | 0.2.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [precomputed-hash](https://github.com/emilio/precomputed-hash) | 0.1.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro-crate](https://github.com/bkchr/proc-macro-crate) | 1.3.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro-crate](https://github.com/bkchr/proc-macro-crate) | 2.0.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro-crate](https://github.com/bkchr/proc-macro-crate) | 3.5.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro-error](https://gitlab.com/CreepySkeleton/proc-macro-error) | 1.0.4 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro-error-attr](https://gitlab.com/CreepySkeleton/proc-macro-error) | 1.0.4 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [proc-macro2](https://github.com/dtolnay/proc-macro2) | 1.0.107 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quick-error](https://github.com/tailhook/quick-error) | 2.0.1 | MIT/Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quick-xml](https://github.com/tafia/quick-xml) | 0.42.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quinn](https://github.com/quinn-rs/quinn) | 0.11.12 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quinn-proto](https://github.com/quinn-rs/quinn) | 0.11.19 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quinn-udp](https://github.com/quinn-rs/quinn) | 0.5.16 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [quote](https://github.com/dtolnay/quote) | 1.0.47 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| r-efi | 5.3.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| r-efi | 6.0.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [rand](https://github.com/rust-random/rand) | 0.10.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rand_core](https://github.com/rust-random/rand_core) | 0.10.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rand_pcg](https://github.com/rust-random/rngs) | 0.10.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [raw-window-handle](https://github.com/rust-windowing/raw-window-handle) | 0.6.2 | MIT OR Apache-2.0 OR Zlib | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| redox_syscall | 0.5.18 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| redox_users | 0.5.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [ref-cast](https://github.com/dtolnay/ref-cast) | 1.0.27 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ref-cast-impl](https://github.com/dtolnay/ref-cast) | 1.0.27 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [regex](https://github.com/rust-lang/regex) | 1.13.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [regex-automata](https://github.com/rust-lang/regex) | 0.4.18 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [regex-syntax](https://github.com/rust-lang/regex) | 0.8.11 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [reqwest](https://github.com/seanmonstar/reqwest) | 0.13.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rfd](https://github.com/PolyMeilex/rfd) | 0.17.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [ring](https://github.com/briansmith/ring) | 0.17.14 | Apache-2.0 AND ISC | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rusqlite](https://github.com/rusqlite/rusqlite) | 0.31.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustc-hash](https://github.com/rust-lang/rustc-hash) | 2.1.3 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustc_version](https://github.com/djc/rustc-version-rs) | 0.4.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustix](https://github.com/bytecodealliance/rustix) | 1.1.6 | Apache-2.0 WITH LLVM-exception OR Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls](https://github.com/rustls/rustls) | 0.23.46 | Apache-2.0 OR ISC OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls-native-certs](https://github.com/rustls/rustls-native-certs) | 0.8.5 | Apache-2.0 OR ISC OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls-pki-types](https://github.com/rustls/pki-types) | 1.15.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls-platform-verifier](https://github.com/rustls/rustls-platform-verifier) | 0.7.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls-platform-verifier-android](https://github.com/rustls/rustls-platform-verifier) | 0.2.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustls-webpki](https://github.com/rustls/webpki) | 0.103.16 | ISC | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [rustversion](https://github.com/dtolnay/rustversion) | 1.0.23 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [same-file](https://github.com/BurntSushi/same-file) | 1.0.6 | Unlicense/MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| schannel | 0.1.30 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [schemars](https://github.com/GREsau/schemars) | 0.8.22 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [schemars](https://github.com/GREsau/schemars) | 0.9.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [schemars](https://github.com/GREsau/schemars) | 1.2.3 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [schemars_derive](https://github.com/GREsau/schemars) | 0.8.22 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [scopeguard](https://github.com/bluss/scopeguard) | 1.2.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| security-framework | 3.7.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| security-framework-sys | 2.17.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [selectors](https://github.com/servo/stylo) | 0.38.0 | MPL-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [semver](https://github.com/dtolnay/semver) | 1.0.28 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde](https://github.com/serde-rs/serde) | 1.0.229 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde-untagged](https://github.com/dtolnay/serde-untagged) | 0.1.9 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_core](https://github.com/serde-rs/serde) | 1.0.229 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_derive](https://github.com/serde-rs/serde) | 1.0.229 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_derive_internals](https://github.com/serde-rs/serde) | 0.29.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_json](https://github.com/serde-rs/json) | 1.0.154 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_repr](https://github.com/dtolnay/serde-repr) | 0.1.21 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_spanned](https://github.com/toml-rs/toml) | 0.6.9 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_spanned](https://github.com/toml-rs/toml) | 1.1.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_with](https://github.com/jonasbb/serde_with/) | 3.24.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serde_with_macros](https://github.com/jonasbb/serde_with/) | 3.24.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serialize-to-javascript](https://github.com/chippers/serialize-to-javascript) | 0.1.2 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [serialize-to-javascript-impl](https://github.com/chippers/serialize-to-javascript) | 0.1.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [servo_arc](https://github.com/servo/stylo) | 0.4.3 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [sha2](https://github.com/RustCrypto/hashes) | 0.10.9 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [shlex](https://github.com/comex/rust-shlex) | 2.0.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [signal-hook-registry](https://github.com/vorner/signal-hook) | 1.4.8 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [simd-adler32](https://github.com/mcountryman/simd-adler32) | 0.3.10 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [simd_cesu8](https://github.com/seancroach/simd_cesu8) | 1.2.0 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [simdutf8](https://github.com/rusticstuff/simdutf8) | 0.1.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [siphasher](https://github.com/jedisct1/rust-siphash) | 1.0.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [slab](https://github.com/tokio-rs/slab) | 0.4.12 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [smallvec](https://github.com/servo/rust-smallvec) | 1.16.4 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [socket2](https://github.com/rust-lang/socket2) | 0.6.5 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| softbuffer | 0.4.8 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [soup3](https://gitlab.gnome.org/World/Rust/soup3-rs) | 0.5.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [soup3-sys](https://gitlab.gnome.org/World/Rust/soup3-rs) | 0.5.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [stable_deref_trait](https://github.com/storyyeller/stable_deref_trait) | 1.2.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [static_vcruntime](https://github.com/ChrisDenton/static_vcruntime) | 3.0.0 | MIT OR Apache-2.0 OR Zlib | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [string_cache](https://github.com/servo/string-cache) | 0.9.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [string_cache_codegen](https://github.com/servo/string-cache) | 0.6.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [strsim](https://github.com/rapidfuzz/strsim-rs) | 0.11.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [subtle](https://github.com/dalek-cryptography/subtle) | 2.6.1 | BSD-3-Clause | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| swift-rs | 1.0.9 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [syn](https://github.com/dtolnay/syn) | 1.0.109 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [syn](https://github.com/dtolnay/syn) | 2.0.119 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [syn](https://github.com/dtolnay/syn) | 3.0.9 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [sync_wrapper](https://github.com/Actyx/sync_wrapper) | 1.0.2 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [synstructure](https://github.com/mystor/synstructure) | 0.14.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| system-configuration | 0.7.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| system-configuration-sys | 0.6.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [system-deps](https://github.com/gdesmott/system-deps) | 6.2.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tao](https://github.com/tauri-apps/tao) | 0.37.2 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tao-macros](https://github.com/tauri-apps/tao) | 0.1.4 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [target-lexicon](https://github.com/bytecodealliance/target-lexicon) | 0.12.16 | Apache-2.0 WITH LLVM-exception | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri](https://github.com/tauri-apps/tauri) | 2.12.5 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-build](https://github.com/tauri-apps/tauri) | 2.7.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-codegen](https://github.com/tauri-apps/tauri) | 2.7.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-macros](https://github.com/tauri-apps/tauri) | 2.7.4 | Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin](https://github.com/tauri-apps/tauri) | 2.7.2 | Apache-2.0 OR MIT | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [tauri-plugin-android-archive](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-android-installer](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-android-predictive-back](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-android-system-bars](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-android-toast](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-android-volume-keys](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-dialog](https://github.com/tauri-apps/plugins-workspace) | 2.8.4 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-fs](https://github.com/tauri-apps/plugins-workspace) | 2.7.1 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-plugin-opener](https://github.com/tauri-apps/plugins-workspace) | 2.7.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-runtime](https://github.com/tauri-apps/tauri) | 2.12.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-runtime-wry](https://github.com/tauri-apps/tauri) | 2.12.3 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-utils](https://github.com/tauri-apps/tauri) | 2.10.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tauri-winres](https://github.com/tauri-apps/winres) | 0.3.7 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| tempfile | 3.27.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [tendril](https://github.com/servo/html5ever) | 0.5.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [thiserror](https://github.com/dtolnay/thiserror) | 1.0.69 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [thiserror](https://github.com/dtolnay/thiserror) | 2.0.21 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [thiserror-impl](https://github.com/dtolnay/thiserror) | 1.0.69 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [thiserror-impl](https://github.com/dtolnay/thiserror) | 2.0.21 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [time](https://github.com/time-rs/time) | 0.3.55 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [time-core](https://github.com/time-rs/time) | 0.1.9 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [time-macros](https://github.com/time-rs/time) | 0.2.32 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tinystr](https://github.com/unicode-org/icu4x) | 0.8.5 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tinyvec](https://github.com/Lokathor/tinyvec) | 1.13.3 | Zlib OR Apache-2.0 OR MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tokio](https://github.com/tokio-rs/tokio) | 1.54.1 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tokio-rustls](https://github.com/rustls/tokio-rustls) | 0.26.6 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tokio-util](https://github.com/tokio-rs/tokio) | 0.7.20 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml](https://github.com/toml-rs/toml) | 0.8.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml](https://github.com/toml-rs/toml) | 1.1.8+spec-1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_datetime](https://github.com/toml-rs/toml) | 0.6.3 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_datetime](https://github.com/toml-rs/toml) | 1.1.2+spec-1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_edit](https://github.com/toml-rs/toml) | 0.19.15 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_edit](https://github.com/toml-rs/toml) | 0.20.2 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_edit](https://github.com/toml-rs/toml) | 0.25.17+spec-1.1.0 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_parser](https://github.com/toml-rs/toml) | 1.1.5+spec-1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [toml_writer](https://github.com/toml-rs/toml) | 1.1.3+spec-1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tower](https://github.com/tower-rs/tower) | 0.5.3 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tower-http](https://github.com/tower-rs/tower-http) | 0.6.11 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tower-layer](https://github.com/tower-rs/tower) | 0.3.3 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tower-service](https://github.com/tower-rs/tower) | 0.3.3 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tracing](https://github.com/tokio-rs/tracing) | 0.1.44 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tracing-attributes](https://github.com/tokio-rs/tracing) | 0.1.31 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tracing-core](https://github.com/tokio-rs/tracing) | 0.1.36 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [tray-icon](https://github.com/tauri-apps/tray-icon) | 0.25.1 | MIT OR Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [try-lock](https://github.com/seanmonstar/try-lock) | 0.2.5 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [typeid](https://github.com/dtolnay/typeid) | 1.0.3 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [typenum](https://github.com/paholg/typenum) | 1.20.1 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| uds_windows | 1.2.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [unicode-ident](https://github.com/dtolnay/unicode-ident) | 1.0.27 | (MIT OR Apache-2.0) AND Unicode-3.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| unicode-segmentation | 1.13.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [untrusted](https://github.com/briansmith/untrusted) | 0.9.0 | ISC | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [url](https://github.com/servo/rust-url) | 2.5.8 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [urlpattern](https://github.com/denoland/rust-urlpattern) | 0.6.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [utf8_iter](https://github.com/hsivonen/utf8_iter) | 1.0.4 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [uuid](https://github.com/uuid-rs/uuid) | 1.29.0 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [vcpkg](https://github.com/mcgoo/vcpkg-rs) | 0.2.15 | MIT/Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [version-compare](https://gitlab.com/timvisee/version-compare) | 0.2.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [version_check](https://github.com/SergioBenitez/version_check) | 0.9.5 | MIT/Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| vswhom | 0.1.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| vswhom-sys | 0.1.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [walkdir](https://github.com/BurntSushi/walkdir) | 2.5.0 | Unlicense/MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [want](https://github.com/seanmonstar/want) | 0.3.2 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| wasi | 0.11.1+wasi-snapshot-preview1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasip2 | 1.0.4+wasi-0.2.12 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-bindgen | 0.2.129 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-bindgen-futures | 0.4.79 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-bindgen-macro | 0.2.129 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-bindgen-macro-support | 0.2.129 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-bindgen-shared | 0.2.129 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wasm-streams | 0.5.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| web-sys | 0.3.106 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [web-time](https://github.com/daxpedda/web-time) | 1.1.0 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [web_atoms](https://github.com/servo/html5ever) | 0.2.6 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [webkit2gtk](https://github.com/tauri-apps/webkit2gtk-rs) | 2.0.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [webkit2gtk-sys](https://github.com/tauri-apps/webkit2gtk-rs) | 2.0.2 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [webpki-root-certs](https://github.com/rustls/webpki-roots) | 1.0.11 | CDLA-Permissive-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| webview2-com | 0.39.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| webview2-com-macros | 0.8.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| webview2-com-sys | 0.39.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [weezl](https://github.com/image-rs/weezl) | 0.1.12 | MIT OR Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| winapi | 0.3.9 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| winapi-i686-pc-windows-gnu | 0.4.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| winapi-util | 0.1.11 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| winapi-x86_64-pc-windows-gnu | 0.4.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| window-vibrancy | 0.8.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows | 0.62.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-collections | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-core | 0.62.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-future | 0.3.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-implement | 0.60.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-interface | 0.59.3 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-link | 0.2.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-numerics | 0.3.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-registry | 0.6.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-result | 0.4.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-strings | 0.5.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-sys | 0.45.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-sys | 0.52.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-sys | 0.61.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-targets | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-targets | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-threading | 0.2.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows-version | 0.1.7 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_aarch64_gnullvm | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_aarch64_gnullvm | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_aarch64_msvc | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_aarch64_msvc | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_i686_gnu | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_i686_gnu | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_i686_gnullvm | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_i686_msvc | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_i686_msvc | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_gnu | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_gnu | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_gnullvm | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_gnullvm | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_msvc | 0.42.2 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| windows_x86_64_msvc | 0.52.6 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [winnow](https://github.com/winnow-rs/winnow) | 0.5.40 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [winnow](https://github.com/winnow-rs/winnow) | 1.0.4 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| winreg | 0.56.0 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| wit-bindgen | 0.57.1 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [writeable](https://github.com/unicode-org/icu4x) | 0.6.4 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [wry](https://github.com/tauri-apps/wry) | 0.57.1 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [x11](https://github.com/AltF02/x11-rs.git) | 2.21.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [x11-dl](https://github.com/AltF02/x11-rs.git) | 2.21.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [yoke](https://github.com/unicode-org/icu4x) | 0.8.4 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [yoke-derive](https://github.com/unicode-org/icu4x) | 0.8.4 | Unicode-3.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zbus](https://github.com/z-galaxy/zbus/) | 5.19.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zbus_macros](https://github.com/z-galaxy/zbus/) | 5.19.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zbus_names](https://github.com/z-galaxy/zbus/) | 4.3.5 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zcheapstr](https://github.com/z-galaxy/zcheapstr/) | 1.2.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zerocopy](https://github.com/google/zerocopy) | 0.8.63 | BSD-2-Clause OR Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| zerocopy-derive | 0.8.63 | unresolved | 外部/构建/未分发 | 未分发实现；无随包副本 |
| [zerofrom](https://github.com/unicode-org/icu4x) | 0.1.8 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zerofrom-derive](https://github.com/unicode-org/icu4x) | 0.1.8 | Unicode-3.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zeroize](https://github.com/RustCrypto/utils) | 1.9.1 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zerotrie](https://github.com/unicode-org/icu4x) | 0.2.5 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zerovec](https://github.com/unicode-org/icu4x) | 0.11.9 | Unicode-3.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zerovec-derive](https://github.com/unicode-org/icu4x) | 0.11.7 | Unicode-3.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zlib-rs](https://github.com/trifectatechfoundation/zlib-rs) | 0.6.8 | Zlib | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zmij](https://github.com/dtolnay/zmij) | 1.0.23 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zune-core](https://github.com/etemesi254/zune-image/tree/dev/zune-core) | 0.4.12 | MIT OR Apache-2.0 OR Zlib | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zune-jpeg](https://github.com/etemesi254/zune-image/tree/dev/crates/zune-jpeg) | 0.4.21 | MIT OR Apache-2.0 OR Zlib | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zvariant](https://github.com/z-galaxy/zbus/) | 5.15.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zvariant_derive](https://github.com/z-galaxy/zbus/) | 5.15.1 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [zvariant_utils](https://github.com/z-galaxy/zbus/) | 4.2.0 | MIT | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.activity:activity-ktx](https://developer.android.com/jetpack/androidx/releases/activity#1.10.1) | 1.10.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.activity:activity](https://developer.android.com/jetpack/androidx/releases/activity#1.10.1) | 1.10.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.annotation:annotation-experimental](https://developer.android.com/jetpack/androidx/releases/annotation#1.4.1) | 1.4.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.annotation:annotation-jvm](https://developer.android.com/jetpack/androidx/releases/annotation#1.9.1) | 1.9.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.appcompat:appcompat-resources](https://developer.android.com/jetpack/androidx/releases/appcompat#1.7.1) | 1.7.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.appcompat:appcompat](https://developer.android.com/jetpack/androidx/releases/appcompat#1.7.1) | 1.7.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.arch.core:core-common](https://developer.android.com/jetpack/androidx/releases/arch-core#2.2.0) | 2.2.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.arch.core:core-runtime](https://developer.android.com/jetpack/androidx/releases/arch-core#2.2.0) | 2.2.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.browser:browser](https://developer.android.com/jetpack/androidx/releases/browser#1.8.0) | 1.8.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.cardview:cardview](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.collection:collection-jvm](https://developer.android.com/jetpack/androidx/releases/collection#1.4.2) | 1.4.2 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.collection:collection](https://developer.android.com/tools/extras/support-library.html) | 1.1.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.concurrent:concurrent-futures](https://developer.android.com/topic/libraries/architecture/index.html) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.constraintlayout:constraintlayout-core](https://tools.android.com) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.constraintlayout:constraintlayout-solver](https://tools.android.com) | 2.0.1 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.constraintlayout:constraintlayout](https://tools.android.com) | 2.0.1 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.constraintlayout:constraintlayout](https://tools.android.com) | 2.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.coordinatorlayout:coordinatorlayout](https://developer.android.com/jetpack/androidx) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.core:core-ktx](https://developer.android.com/jetpack/androidx/releases/core#1.13.0) | 1.13.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.core:core-ktx](https://developer.android.com/jetpack/androidx/releases/core#1.13.1) | 1.13.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.core:core-viewtree](https://developer.android.com/jetpack/androidx/releases/core#1.0.0) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.core:core](https://developer.android.com/jetpack/androidx/releases/core#1.13.0) | 1.13.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.core:core](https://developer.android.com/jetpack/androidx/releases/core#1.13.1) | 1.13.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.cursoradapter:cursoradapter](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.customview:customview](https://developer.android.com/jetpack/androidx) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.documentfile:documentfile](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.drawerlayout:drawerlayout](https://developer.android.com/jetpack/androidx) | 1.1.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.dynamicanimation:dynamicanimation](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.dynamicanimation:dynamicanimation](https://developer.android.com/jetpack/androidx/releases/dynamicanimation#1.1.0) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.emoji2:emoji2-views-helper](https://developer.android.com/jetpack/androidx/releases/emoji2#1.3.0) | 1.3.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.emoji2:emoji2](https://developer.android.com/jetpack/androidx/releases/emoji2#1.3.0) | 1.3.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.fragment:fragment](https://developer.android.com/jetpack/androidx/releases/fragment#1.5.4) | 1.5.4 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.graphics:graphics-shapes-android](https://developer.android.com/jetpack/androidx/releases/graphics#1.0.1) | 1.0.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.interpolator:interpolator](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.legacy:legacy-support-core-utils](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-common-jvm](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-livedata-core-ktx](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-livedata-core](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-livedata](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-process](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-runtime-android](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-runtime-ktx-android](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-viewmodel-android](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-viewmodel-ktx](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-viewmodel-savedstate-android](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.lifecycle:lifecycle-viewmodel](https://developer.android.com/jetpack/androidx/releases/lifecycle#2.10.0) | 2.10.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.loader:loader](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.localbroadcastmanager:localbroadcastmanager](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.print:print](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.profileinstaller:profileinstaller](https://developer.android.com/jetpack/androidx/releases/profileinstaller#1.4.0) | 1.4.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.recyclerview:recyclerview](https://developer.android.com/jetpack/androidx) | 1.1.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.recyclerview:recyclerview](https://developer.android.com/jetpack/androidx/releases/recyclerview#1.2.1) | 1.2.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.resourceinspection:resourceinspection-annotation](https://developer.android.com/jetpack/androidx/releases/resourceinspection#1.0.1) | 1.0.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.savedstate:savedstate-android](https://developer.android.com/jetpack/androidx/releases/savedstate#1.4.0) | 1.4.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.savedstate:savedstate-ktx](https://developer.android.com/jetpack/androidx/releases/savedstate#1.4.0) | 1.4.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.startup:startup-runtime](https://developer.android.com/jetpack/androidx/releases/startup#1.1.1) | 1.1.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.tracing:tracing](https://developer.android.com/jetpack/androidx/releases/tracing#1.0.0) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.transition:transition](https://developer.android.com/jetpack/androidx/releases/transition#1.5.0) | 1.5.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.vectordrawable:vectordrawable-animated](https://developer.android.com/jetpack/androidx) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.vectordrawable:vectordrawable](https://developer.android.com/jetpack/androidx) | 1.1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.versionedparcelable:versionedparcelable](https://developer.android.com/tools/extras/support-library.html) | 1.1.1 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.viewpager2:viewpager2](https://developer.android.com/jetpack/androidx) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.viewpager:viewpager](https://developer.android.com/tools/extras/support-library.html) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [androidx.webkit:webkit](https://developer.android.com/jetpack/androidx/releases/webkit#1.14.0) | 1.14.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.fasterxml.jackson.core:jackson-annotations](https://github.com/FasterXML/jackson) | 2.15.3 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.fasterxml.jackson.core:jackson-core](https://github.com/FasterXML/jackson-core) | 2.15.3 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.fasterxml.jackson.core:jackson-databind](https://github.com/FasterXML/jackson) | 2.15.3 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.fasterxml.jackson.datatype:jackson-datatype-json-org](https://github.com/FasterXML/jackson-datatypes-misc) | 2.15.3 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.google.android.material:material](https://github.com/material-components/material-components-android) | 1.12.0 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.google.android.material:material](https://github.com/material-components/material-components-android) | 1.13.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.google.errorprone:error_prone_annotations](https://errorprone.info) | 2.15.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.google.guava:listenablefuture](https://github.com/google/guava) | 1.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains.kotlin:kotlin-stdlib](https://kotlinlang.org/) | 2.2.10 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains.kotlinx:kotlinx-coroutines-android](https://github.com/Kotlin/kotlinx.coroutines) | 1.9.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains.kotlinx:kotlinx-coroutines-core-jvm](https://github.com/Kotlin/kotlinx.coroutines) | 1.9.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains.kotlinx:kotlinx-serialization-core-jvm](https://github.com/Kotlin/kotlinx.serialization) | 1.7.3 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains:annotations](https://github.com/JetBrains/java-annotations) | 23.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jspecify:jspecify](https://jspecify.org/) | 1.0.0 | Apache-2.0 | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [FastDoubleParser (embedded in jackson-core)](https://github.com/wrandelshofer/FastDoubleParser) | NOTICE-pinned 522be16e145f43308c43b23094e31d5efcaa580e (embedded snapshot version unresolved) | MIT AND Apache-2.0 AND BSD-2-Clause | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [SQLite (bundled via libsqlite3-sys)](https://www.sqlite.org/) | 3.45.0; Fossil 1066602b2b1976fe58b5150777cced894af1 | Public-Domain (upstream explicit copyright disclaimer) | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-android](https://github.com/tauri-apps/tauri) | 2.12.5 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-archive](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-installer](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-predictive-back](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-system-bars](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-toast](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-android-volume-keys](https://github.com/Leon-Ning-san/HomuraReader) | 0.1.0 | MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-dialog](https://github.com/tauri-apps/plugins-workspace) | 2.8.4 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-fs](https://github.com/tauri-apps/plugins-workspace) | 2.7.1 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [:tauri-plugin-opener](https://github.com/tauri-apps/plugins-workspace) | 2.7.2 | Apache-2.0 OR MIT | 分发候选 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [com.android.tools.build:gradle](https://developer.android.com/studio/build) | 9.3.1 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [org.jetbrains.kotlin:kotlin-gradle-plugin](https://kotlinlang.org/) | 2.2.10 | Apache-2.0 | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |
| [Gradle distribution](https://gradle.org/) | 9.6.1 (wrapper declaration and cached distribution) | Apache-2.0 with bundled dependencies separately licensed; see full distribution LICENSE | 外部/构建/未分发 | [native-NOTICES-1.txt](licenses/native-NOTICES-1.txt) |

## 逐项作者与权利人

作者栏依据包声明、实际许可文本及已记录来源；未指名或未核清的内容如实注明，完整版权以随附许可原文为准。

- HOMURA upstream source and local plugins（2.3.6 local source snapshot; exact upstream base commit not recorded）：Leo NING; AkisameRin; HOMURA contributors
- @alloc/quick-lru（5.3.0）：Sindre Sorhus (package.json作者声明；实际版权人未独立确认)
- @asamuzakjp/css-color（3.2.0）：Copyright (c) 2024 asamuzaK (Kazz)
- @babel/helper-string-parser（7.29.11）：Copyright (c) 2014-present Sebastian McKenzie and other contributors
- @babel/helper-validator-identifier（7.29.7）：Copyright (c) 2014-present Sebastian McKenzie and other contributors
- @babel/parser（7.29.11）：Copyright (C) 2012-2014 by various contributors (see AUTHORS)
- @babel/types（7.29.11）：Copyright (c) 2014-present Sebastian McKenzie and other contributors
- @csstools/color-helpers（5.1.0）：unresolved
- @csstools/css-calc（2.1.4）：Copyright 2022 Romain Menke, Antonio Laguna <antonio@laguna.es
- @csstools/css-color-parser（3.1.0）：Copyright 2022 Romain Menke, Antonio Laguna <antonio@laguna.es
- @csstools/css-parser-algorithms（3.0.5）：Copyright 2022 Romain Menke, Antonio Laguna <antonio@laguna.es
- @csstools/css-tokenizer（3.0.4）：Copyright 2022 Romain Menke, Antonio Laguna <antonio@laguna.es
- @esbuild/aix-ppc64（0.25.12）：unresolved
- @esbuild/android-arm（0.25.12）：unresolved
- @esbuild/android-arm64（0.25.12）：unresolved
- @esbuild/android-x64（0.25.12）：unresolved
- @esbuild/darwin-arm64（0.25.12）：unresolved
- @esbuild/darwin-x64（0.25.12）：unresolved
- @esbuild/freebsd-arm64（0.25.12）：unresolved
- @esbuild/freebsd-x64（0.25.12）：unresolved
- @esbuild/linux-arm（0.25.12）：unresolved
- @esbuild/linux-arm64（0.25.12）：unresolved
- @esbuild/linux-ia32（0.25.12）：unresolved
- @esbuild/linux-loong64（0.25.12）：unresolved
- @esbuild/linux-mips64el（0.25.12）：unresolved
- @esbuild/linux-ppc64（0.25.12）：unresolved
- @esbuild/linux-riscv64（0.25.12）：unresolved
- @esbuild/linux-s390x（0.25.12）：unresolved
- @esbuild/linux-x64（0.25.12）：unresolved
- @esbuild/netbsd-arm64（0.25.12）：unresolved
- @esbuild/netbsd-x64（0.25.12）：unresolved
- @esbuild/openbsd-arm64（0.25.12）：unresolved
- @esbuild/openbsd-x64（0.25.12）：unresolved
- @esbuild/openharmony-arm64（0.25.12）：unresolved
- @esbuild/sunos-x64（0.25.12）：unresolved
- @esbuild/win32-arm64（0.25.12）：unresolved
- @esbuild/win32-ia32（0.25.12）：unresolved
- @esbuild/win32-x64（0.25.12）：unresolved
- @jridgewell/gen-mapping（0.3.13）：Copyright 2024 Justin Ridgewell <justin@ridgewell.name
- @jridgewell/resolve-uri（3.1.2）：Copyright 2019 Justin Ridgewell <jridgewell@google.com
- @jridgewell/sourcemap-codec（1.6.0）：Copyright 2024 Justin Ridgewell <justin@ridgewell.name
- @jridgewell/trace-mapping（0.3.31）：Copyright 2024 Justin Ridgewell <justin@ridgewell.name
- @napi-rs/canvas（1.0.13）：Copyright (c) 2020 lynweklm@gmail.com; Copyright 2015 The Chromium Authors
- @napi-rs/canvas-android-arm64（1.0.13）：unresolved
- @napi-rs/canvas-darwin-arm64（1.0.13）：unresolved
- @napi-rs/canvas-darwin-x64（1.0.13）：unresolved
- @napi-rs/canvas-linux-arm-gnueabihf（1.0.13）：unresolved
- @napi-rs/canvas-linux-arm64-gnu（1.0.13）：unresolved
- @napi-rs/canvas-linux-arm64-musl（1.0.13）：unresolved
- @napi-rs/canvas-linux-riscv64-gnu（1.0.13）：unresolved
- @napi-rs/canvas-linux-x64-gnu（1.0.13）：unresolved
- @napi-rs/canvas-linux-x64-musl（1.0.13）：unresolved
- @napi-rs/canvas-win32-arm64-msvc（1.0.13）：unresolved
- @napi-rs/canvas-win32-x64-msvc（1.0.13）：unresolved
- @napi-rs/lzma-linux-x64-gnu（1.5.1）：unresolved
- @nodelib/fs.scandir（2.1.5）：unresolved
- @nodelib/fs.stat（2.0.5）：unresolved
- @nodelib/fs.walk（1.2.8）：unresolved
- @rollup/rollup-android-arm-eabi（4.65.1）：unresolved
- @rollup/rollup-android-arm64（4.65.1）：unresolved
- @rollup/rollup-darwin-arm64（4.65.1）：unresolved
- @rollup/rollup-darwin-x64（4.65.1）：unresolved
- @rollup/rollup-freebsd-arm64（4.65.1）：unresolved
- @rollup/rollup-freebsd-x64（4.65.1）：unresolved
- @rollup/rollup-linux-arm-gnueabihf（4.65.1）：unresolved
- @rollup/rollup-linux-arm-musleabihf（4.65.1）：unresolved
- @rollup/rollup-linux-arm64-gnu（4.65.1）：Lukas Taegert-Atkinson (package.json作者声明；实际版权人未独立确认)
- @rollup/rollup-linux-arm64-musl（4.65.1）：unresolved
- @rollup/rollup-linux-loong64-gnu（4.65.1）：unresolved
- @rollup/rollup-linux-loong64-musl（4.65.1）：unresolved
- @rollup/rollup-linux-ppc64-gnu（4.65.1）：unresolved
- @rollup/rollup-linux-ppc64-musl（4.65.1）：unresolved
- @rollup/rollup-linux-riscv64-gnu（4.65.1）：unresolved
- @rollup/rollup-linux-riscv64-musl（4.65.1）：unresolved
- @rollup/rollup-linux-s390x-gnu（4.65.1）：unresolved
- @rollup/rollup-linux-x64-gnu（4.65.1）：unresolved
- @rollup/rollup-linux-x64-musl（4.65.1）：unresolved
- @rollup/rollup-openbsd-x64（4.65.1）：unresolved
- @rollup/rollup-openharmony-arm64（4.65.1）：unresolved
- @rollup/rollup-win32-arm64-msvc（4.65.1）：unresolved
- @rollup/rollup-win32-ia32-msvc（4.65.1）：unresolved
- @rollup/rollup-win32-x64-gnu（4.65.1）：unresolved
- @rollup/rollup-win32-x64-msvc（4.65.1）：unresolved
- @tauri-apps/api（2.12.4）：Copyright (c) 2017 - Present Tauri Apps Contributors; PackageCopyrightText: 2019-2025, The Tauri Programme in the Commons Conservancy
- @tauri-apps/cli（2.12.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- @tauri-apps/cli-darwin-arm64（2.12.4）：unresolved
- @tauri-apps/cli-darwin-x64（2.12.4）：unresolved
- @tauri-apps/cli-linux-arm-gnueabihf（2.12.4）：unresolved
- @tauri-apps/cli-linux-arm64-gnu（2.12.4）：unresolved
- @tauri-apps/cli-linux-arm64-musl（2.12.4）：unresolved
- @tauri-apps/cli-linux-riscv64-gnu（2.12.4）：unresolved
- @tauri-apps/cli-linux-x64-gnu（2.12.4）：unresolved
- @tauri-apps/cli-linux-x64-musl（2.12.4）：unresolved
- @tauri-apps/cli-win32-arm64-msvc（2.12.4）：unresolved
- @tauri-apps/cli-win32-ia32-msvc（2.12.4）：unresolved
- @tauri-apps/cli-win32-x64-msvc（2.12.4）：unresolved
- @tauri-apps/plugin-fs（2.7.1）：PackageCopyrightText: 2019-2022, The Tauri Programme in the Commons Conservancy
- @tauri-apps/plugin-opener（2.7.2）：PackageCopyrightText: 2019-2022, The Tauri Programme in the Commons Conservancy
- @types/estree（1.0.9）：unresolved
- @types/node（26.6.6）：unresolved
- @vitejs/plugin-vue（5.2.4）：Copyright (c) 2019-present, Yuxi (Evan) You and Vite contributors
- @volar/language-core（2.4.30）：Copyright (c) 2021-present Johnson Chu
- @volar/language-service（2.4.30）：Copyright (c) 2021-present Johnson Chu
- @volar/source-map（2.4.30）：Copyright (c) 2021-present Johnson Chu
- @volar/typescript（2.4.30）：Copyright (c) 2021-present Johnson Chu
- @vue/compiler-core（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/compiler-dom（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/compiler-sfc（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/compiler-ssr（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/devtools-api（7.7.10）：Copyright (c) 2023 webfansplz
- @vue/devtools-kit（7.7.10）：Copyright (c) 2023 webfansplz
- @vue/devtools-shared（7.7.10）：Copyright (c) 2023 webfansplz
- @vue/language-core（3.3.14）：Copyright (c) 2021-present Johnson Chu
- @vue/reactivity（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/runtime-core（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/runtime-dom（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/server-renderer（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- @vue/shared（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- agent-base（7.1.4）：Copyright (c) 2013 Nathan Rajlich <nathan@tootallnate.net
- alien-signals（3.2.1）：Copyright (c) 2024-present Johnson Chu
- any-promise（1.3.0）：Copyright (C) 2014-2016 Kevin Beaty
- anymatch（3.1.3）：Copyright (c) 2019 Elan Shanker, Paul Miller (https://paulmillr.com)
- picomatch（2.3.2）：Copyright (c) 2017-present, Jon Schlinkert.
- arg（5.0.2）：Copyright (c) 2021 Vercel, Inc.
- autoprefixer（10.6.2）：Copyright 2013 Andrey Sitnik <andrey@sitnik.es
- baseline-browser-mapping（2.11.35）：unresolved
- binary-extensions（2.3.0）：Sindre Sorhus (package.json作者声明；实际版权人未独立确认)
- birpc（2.9.0）：Copyright (c) 2021 Anthony Fu <https://github.com/antfu
- braces（3.0.3）：Copyright (c) 2014-present, Jon Schlinkert.
- browserslist（4.29.5）：Copyright 2014 Andrey Sitnik <andrey@sitnik.es> and other contributors
- camelcase-css（2.0.1）：Steven Vachon <contact@svachon.com> (https://www.svachon.com/) (package.json作者声明；实际版权人未独立确认)
- caniuse-lite（1.0.30001822）：Ben Briggs (package.json作者声明；实际版权人未独立确认)
- chokidar（3.6.0）：Copyright (c) 2012-2019 Paul Miller (https://paulmillr.com), Elan Shanker
- glob-parent（5.1.2）：Copyright (c) 2015, 2019 Elan Shanker
- commander（4.1.1）：Copyright (c) 2011 TJ Holowaychuk <tj@vision-media.ca
- copy-anything（4.1.5）：Copyright (c) 2018 Luca Ban - Mesqueeb
- core-util-is（1.0.3）：Isaac Z. Schlueter <i@izs.me> (http://blog.izs.me/) (package.json作者声明；实际版权人未独立确认)
- cssesc（3.0.0）：Mathias Bynens (package.json作者声明；实际版权人未独立确认)
- cssstyle（4.6.0）：unresolved
- csstype（3.2.3）：Copyright (c) 2017-2018 Fredrik Nicol
- data-urls（5.0.0）：Domenic Denicola <d@domenic.me> (https://domenic.me/) (package.json作者声明；实际版权人未独立确认)
- debug（4.4.3）：Copyright (c) 2014-2017 TJ Holowaychuk <tj@vision-media.ca; Copyright (c) 2018-2021 Josh Junon
- decimal.js（10.6.0）：Copyright (c) 2025 Michael Mclaughlin
- didyoumean（1.2.2）：didYouMean.js copyright (c) 2013 Dave Porter.
- dlv（1.1.3）：Jason Miller <jason@developit.ca> (http://jasonformat.com) (package.json作者声明；实际版权人未独立确认)
- electron-to-chromium（1.5.477）：Copyright 2018 Kilian Valkhof
- entities（7.0.1）：Felix Boehm <me@feedic.com> (package.json作者声明；实际版权人未独立确认)
- es-errors（1.3.0）：Copyright (c) 2024 Jordan Harband
- esbuild（0.25.12）：Copyright (c) 2020 Evan Wallace
- escalade（3.2.0）：Luke Edwards (package.json作者声明；实际版权人未独立确认)
- estree-walker（2.0.2）：Copyright (c) 2015-20 [these people](https://github.com/Rich-Harris/estree-walker/graphs/contributors)
- fast-glob（3.3.3）：Denis Malinochkin (package.json作者声明；实际版权人未独立确认)
- glob-parent（5.1.2）：Copyright (c) 2015, 2019 Elan Shanker
- fastq（1.20.3）：Copyright (c) 2015-2020, Matteo Collina <matteo.collina@gmail.com
- fdir（6.5.0）：Copyright 2023 Abdullah Atta
- fill-range（7.1.1）：Copyright (c) 2014-present, Jon Schlinkert.
- fraction.js（5.3.4）：Copyright (c) 2025 Robert Eisele
- fsevents（2.3.3）：unresolved
- function-bind（1.1.2）：Copyright (c) 2013 Raynos.
- glob-parent（6.0.2）：Copyright (c) 2015, 2019 Elan Shanker, 2021 Blaine Bublitz <blaine.bublitz@gmail.com>, Eric Schoffstall <yo@contra.io> and other contributors
- hasown（2.0.4）：Jordan Harband <ljharb@gmail.com> (package.json作者声明；实际版权人未独立确认)
- hookable（5.5.3）：unresolved
- html-encoding-sniffer（4.0.0）：Domenic Denicola <d@domenic.me> (https://domenic.me/) (package.json作者声明；实际版权人未独立确认)
- http-proxy-agent（7.0.2）：Copyright (c) 2013 Nathan Rajlich <nathan@tootallnate.net
- https-proxy-agent（7.0.6）：Copyright (c) 2013 Nathan Rajlich <nathan@tootallnate.net
- iconv-lite（0.6.3）：Copyright (c) 2011 Alexander Shtuchkin
- immediate（3.0.6）：Copyright (c) 2012 Barnesandnoble.com, llc, Donavon West, Domenic Denicola, Brian Cavalier
- inherits（2.1.0）：unresolved
- is-binary-path（2.1.0）：Copyright (c) 2019 Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com), Paul Miller (https://paulmillr.com)
- is-core-module（2.18.0）：Copyright (c) 2014 Dave Justice
- is-extglob（2.1.1）：Copyright (c) 2014-2016, Jon Schlinkert
- is-glob（4.0.3）：Copyright (c) 2014-2017, Jon Schlinkert.
- is-number（7.0.0）：Copyright (c) 2014-present, Jon Schlinkert.
- is-potential-custom-element-name（1.0.1）：Mathias Bynens (package.json作者声明；实际版权人未独立确认)
- isarray（1.0.0）：Julian Gruber (package.json作者声明；实际版权人未独立确认)
- jiti（1.21.7）：unresolved
- jsdom（26.1.0）：Copyright (c) 2010 Elijah Insua
- jszip（3.10.2）：Copyright (c) 2009-2016 Stuart Knightley, David Duponchel, Franz Buchinger, António Afonso
- lie（3.3.0）：#Copyright (c) 2014-2018 Calvin Metcalf, Jordan Harband
- lilconfig（3.1.4）：Copyright (c) 2022 Anton Kastritskiy
- lines-and-columns（1.2.4）：Copyright (c) 2015 Brian Donovan
- lru-cache（10.4.3）：Copyright (c) 2010-2023 Isaac Z. Schlueter and Contributors
- magic-string（0.30.21）：Copyright 2018 Rich Harris
- marked（18.1.2）：Copyright (c) 2018+, MarkedJS (https://github.com/markedjs/); Copyright (c) 2011-2018, Christopher Jeffrey (https://github.com/chjj/); Copyright © 2004, John Gruber
- merge2（1.4.1）：Copyright (c) 2014-2020 Teambition
- micromatch（4.0.8）：Copyright (c) 2014-present, Jon Schlinkert.
- picomatch（2.3.2）：Copyright (c) 2017-present, Jon Schlinkert.
- mitt（3.0.1）：Copyright (c) 2021 Jason Miller
- ms（2.1.3）：Copyright (c) 2020 Vercel, Inc.
- muggle-string（0.4.1）：Copyright (c) 2022-present Johnson Chu
- mz（2.7.0）：Copyright (c) 2014-2016 Jonathan Ong me@jongleberry.com and Contributors
- nanoid（3.3.20）：Copyright 2017 Andrey Sitnik <andrey@sitnik.ru
- node-releases（2.0.63）：Copyright (c) 2017 Sergey Rubanov (https://github.com/chicoxyzzy)
- normalize-path（3.0.0）：Copyright (c) 2014-2018, Jon Schlinkert.
- nwsapi（2.2.28）：Copyright (c) 2007-2026 Diego Perini (http://www.iport.it/)
- object-assign（4.1.1）：Sindre Sorhus (package.json作者声明；实际版权人未独立确认)
- object-hash（3.0.0）：Copyright (c) 2014 object-hash contributors
- pako（1.0.11）：Vitaly Puzrin; Andrei Tuputcyn/Tupitsin; Jean-loup Gailly; Mark Adler
- parse5（7.3.0）：Copyright (c) 2013-2019 Ivan Nikulin (ifaaan@gmail.com, https://github.com/inikulin)
- entities（6.0.1）：Felix Boehm <me@feedic.com> (package.json作者声明；实际版权人未独立确认)
- path-browserify（1.0.1）：Copyright (c) 2013 James Halliday
- path-parse（1.0.7）：Copyright (c) 2015 Javier Blanco
- pdfjs-dist（6.4.299）：unresolved
- perfect-debounce（1.0.0）：unresolved
- picocolors（1.1.1）：Copyright (c) 2021-2024 Oleksii Raspopov, Kostiantyn Denysov, Anton Verinov
- picomatch（4.0.7）：Copyright (c) 2017-present, Jon Schlinkert.
- pinia（3.0.4）：Copyright (c) 2019-present Eduardo San Martin Morote
- pinyin-pro（3.29.5）：Copyright (c) 2022-present zh-lx
- pirates（4.0.7）：Copyright (c) 2016-2018 Ari Porad
- postcss（8.5.32）：Copyright 2013 Andrey Sitnik <andrey@sitnik.es
- postcss-import（15.1.0）：Copyright (c) 2014 Maxime Thirouin, Jason Campbell & Kevin Mårtensson
- postcss-js（4.1.0）：Copyright 2015 Andrey Sitnik <andrey@sitnik.ru
- postcss-load-config（6.0.1）：Michael Ciniawky <michael.ciniawsky@gmail.com> (package.json作者声明；实际版权人未独立确认)
- postcss-nested（6.2.0）：Copyright 2014 Andrey Sitnik <andrey@sitnik.ru
- postcss-selector-parser（6.1.5）：unresolved
- postcss-value-parser（4.2.0）：Bogdan Chadkin <trysound@yandex.ru> (package.json作者声明；实际版权人未独立确认)
- process-nextick-args（2.0.1）：# Copyright (c) 2015 Calvin Metcalf
- punycode（2.3.1）：Mathias Bynens (package.json作者声明；实际版权人未独立确认)
- queue-microtask（1.2.3）：Feross Aboukhadijeh (package.json作者声明；实际版权人未独立确认)
- read-cache（1.0.2）：Copyright 2016 Bogdan Chadkin <opensource@trysound.io
- readable-stream（2.3.8）：unresolved
- readdirp（3.6.0）：Copyright (c) 2012-2019 Thorsten Lorenz, Paul Miller (https://paulmillr.com)
- picomatch（2.3.2）：Copyright (c) 2017-present, Jon Schlinkert.
- resolve（1.22.14）：Copyright (c) 2012 James Halliday
- reusify（1.1.0）：Copyright (c) 2015-2024 Matteo Collina
- rfdc（1.4.1）：Copyright 2019 "David Mark Clements <david.mark.clements@gmail.com>"
- rollup（4.65.1）：Copyright (c) 2017 [these people](https://github.com/rollup/rollup/graphs/contributors); Copyright 2024 Justin Ridgewell <justin@ridgewell.name; Copyright (c) 2019 RollupJS Plugin Contributors (https://github.com/rollup/plugins/graphs/contributors); Copyright (c) 2019 Elan Shanker, Paul Miller (https://paulmillr.com); Copyright (c) 2014-present, Jon Schlinkert.; Copyright (c) 2012-2019 Paul Miller (https://paulmillr.com), Elan Shanker; Copyright (c) 2015, 2019 Elan Shanker; Copyright (c) 2019 Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com), Paul Miller (https://paulmillr.com); Copyright (c) 2014-2016, Jon Schlinkert; Copyright (c) 2014-2017, Jon Schlinkert.; Copyright 2018 Rich Harris; Copyright (c) 2014-2018, Jon Schlinkert.; Copyright (c) 2021-2024 Oleksii Raspopov, Kostiantyn Denysov, Anton Verinov; Copyright (c) 2017-present, Jon Schlinkert.; Copyright (c) 2012-2019 Thorsten Lorenz, Paul Miller (https://paulmillr.com); Copyright (c) 2015-2023 Benjamin Coe, Isaac Z. Schlueter, and Contributors; Copyright (c) 2015-present, Jon Schlinkert.; Copyright (c) 2016, Contributors
- rrweb-cssom（0.8.0）：Nikita Vasilyev <me@elv1s.ru> (package.json作者声明；实际版权人未独立确认)
- run-parallel（1.2.0）：Feross Aboukhadijeh (package.json作者声明；实际版权人未独立确认)
- safe-buffer（5.1.2）：Feross Aboukhadijeh (package.json作者声明；实际版权人未独立确认)
- safer-buffer（2.1.2）：Copyright (c) 2018 Nikita Skovoroda <chalkerx@gmail.com
- saxes（6.0.0）：Louis-Dominique Dubeau <ldd@lddubeau.com> (package.json作者声明；实际版权人未独立确认)
- setimmediate（1.0.5）：Copyright (c) 2012 Barnesandnoble.com, llc, Donavon West, and Domenic Denicola
- source-map-js（1.2.2）：Copyright (c) 2009-2011, Mozilla Foundation and contributors
- speakingurl（14.0.1）：Copyright (c) 2013-2017 Sascha Droste <pid@posteo.net
- string_decoder（1.1.1）：unresolved
- sucrase（3.35.1）：Copyright (c) 2012-2018 various contributors (see AUTHORS)
- superjson（2.2.6）：Copyright (c) 2020 Simon Knott and superjson contributors
- supports-preserve-symlinks-flag（1.0.0）：Copyright (c) 2022 Inspect JS
- symbol-tree（3.2.4）：Copyright (c) 2015 Joris van der Wel
- tailwindcss（3.4.19）：unresolved
- thenify（3.3.1）：Copyright (c) 2014-2016 Jonathan Ong me@jongleberry.com and contributors
- thenify-all（1.6.0）：Copyright (c) 2014 Jonathan Ong me@jongleberry.com
- tinyglobby（0.2.17）：Copyright (c) 2024 Madeline Gurriarán
- tldts（6.1.86）：Copyright (c) 2017 Thomas Parisot, 2018 Rémi Berson
- tldts-core（6.1.86）：Copyright (c) 2017 Thomas Parisot, 2018 Rémi Berson
- to-regex-range（5.0.1）：Copyright (c) 2015-present, Jon Schlinkert.
- tough-cookie（5.1.2）：Copyright (c) 2015, Salesforce.com, Inc.
- tr46（5.1.1）：Sebastian Mayr <npm@smayr.name> (package.json作者声明；实际版权人未独立确认)
- ts-interface-checker（0.1.13）：Dmitry S, Grist Labs (package.json作者声明；实际版权人未独立确认)
- typescript（6.0.3）：Copyright (c) 1991-2017 Unicode, Inc. All rights reserved.; Copyright © 2018 WHATWG (Apple, Google, Mozilla, Microsoft). This work is licensed under a Creative Commons Attribution 4.0 International License: Attribution 4.0 International; Copyright (c) 2018 The Khronos Group Inc.
- undici-types（8.9.0）：unresolved
- update-browserslist-db（1.3.4）：Copyright 2022 Andrey Sitnik <andrey@sitnik.es> and other contributors
- util-deprecate（1.0.2）：Copyright (c) 2014 Nathan Rajlich <nathan@tootallnate.net
- vite（6.4.5）：Copyright (c) 2019-present, VoidZero Inc. and Vite contributors; Copyright 2022 Justin Ridgewell <jridgewell@google.com; Copyright 2019 Justin Ridgewell <jridgewell@google.com; Copyright (c) 2015 Rich Harris; Copyright 2022 Justin Ridgewell <justin@ridgewell.name; Copyright (c) 2019 RollupJS Plugin Contributors (https://github.com/rollup/plugins/graphs/contributors); Copyright (c) 2019 Elan Shanker, Paul Miller (https://paulmillr.com); Copyright (c) 2020-present, Yuxi (Evan) You; Copyright (c) 2023-present, sapphi-red; Copyright (c) 2014-present, Jon Schlinkert.; Copyright (c) 2012-2019 Paul Miller (https://paulmillr.com), Elan Shanker; Copyright (c) 2013 James Halliday (mail@substack.net); Copyright (c) 2010 Sencha Inc.; Copyright (c) 2011 LearnBoost; Copyright (c) 2011-2014 TJ Holowaychuk; Copyright (c) 2015 Douglas Christopher Wilson; Copyright 2013 Thorsten Lorenz.; Copyright (c) 2013 Troy Goode <troygoode@gmail.com; Copyright (c) 2018 Made With MOXY Lda <hello@moxy.studio; Copyright (c) 2014-2017 TJ Holowaychuk <tj@vision-media.ca; Copyright (c) 2018-2021 Josh Junon; Copyright (c) 2015, Scott Motte; Copyright (c) 2016, Scott Motte; Copyright (c) 2014 Jonathan Ong me@jongleberry.com; Copyright (c) 2016 Douglas Christopher Wilson; Copyright (C) 2018-2022 Guy Bedford; Copyright (c) 2012-2013 TJ Holowaychuk; Copyright (c) 2015 Andreas Lubbe; Copyright (c) 2015 Tiancheng "Timothy" Gu; Copyright (c) 2015-20 [these people](https://github.com/Rich-Harris/estree-walker/graphs/contributors); Copyright (c) 2014-2016 Douglas Christopher Wilson; Copyright (c) 2014 Arnout Kazemier; Copyright (c) 2014-2017 Douglas Christopher Wilson <doug@somethingdoug.com; Copyright 2014–present Olivier Lalonde <olalonde@gmail.com>, James Talmage <james@talmage.io>, Ruben Verborgh; Copyright (c) 2015 Alexey Litvinov; Copyright (c) 2015, 2019 Elan Shanker; Copyright (c) 2010-2016 Charlie Robbins, Jarrett Cruger & the Contributors.; Copyright 2018 Glen Maddern; Copyright (c) 2019 Sindre Sorhus <sindresorhus@gmail.com> (https://sindresorhus.com), Paul Miller (https://paulmillr.com); Copyright (c) 2014-2016, Jon Schlinkert; Copyright (c) 2014-2017, Jon Schlinkert.; Copyright (c) 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024 Simon Lydell; Copyright (c) 2017-present, Yuxi (Evan) You; Copyright (c) 2022 Anton Kastritskiy; Copyright 2018 Rich Harris; Copyright (c) 2020 Vercel, Inc.; Copyright (c) 2014-2018, Jon Schlinkert.; Copyright (c) 2013 Jonathan Ong <me@jongleberry.com; Copyright (c) 2014 Douglas Christopher Wilson <doug@somethingdoug.com; Copyright (c) 2013-2019 Ivan Nikulin (ifaaan@gmail.com, https://github.com/inikulin); Copyright (c) 2014 Jonathan Ong <me@jongleberry.com; Copyright (c) 2019 Rich Harris; Copyright (c) 2021-2024 Oleksii Raspopov, Kostiantyn Denysov, Anton Verinov; Copyright (c) 2014 Maxime Thirouin, Jason Campbell & Kevin Mårtensson; Copyright 2015-present Alexander Madyankin <alexander@madyankin.name; Copyright 2015 Glen Maddern; Copyright 2015 Mark Dalgleish <mark.john.dalgleish@gmail.com; Copyright (c) 2015, Glen Maddern; Copyright (c) 2012-2019 Thorsten Lorenz, Paul Miller (https://paulmillr.com); Copyright (c) 2015 Unshift.io, Arnout Kazemier,  the Contributors.; Copyright (c) 2016 Douglas Christopher Wilson <doug@somethingdoug.com; Copyright (c) 2022 Anthony Fu <https://github.com/antfu; Copyright (c) 2015-present, Jon Schlinkert.; Copyright (c) 2021-present dominikg and [contributors](https://github.com/dominikg/tsconfck/graphs/contributors); Copyright (c) 2015 Douglas Christopher Wilson <doug@somethingdoug.com; Copyright (c) 2014 Nathan Rajlich <nathan@tootallnate.net; Copyright (c) 2013-2017 Jared Hanson; Copyright (c) 2014-2017 Douglas Christopher Wilson; Copyright (c) 2011 Einar Otto Stangvik <einaros@gmail.com; Copyright (c) 2013 Arnout Kazemier and contributors; Copyright (c) 2016 Luigi Pinca and contributors
- vscode-jsonrpc（10.0.0）：Microsoft Corporation (package.json作者声明；实际版权人未独立确认)
- vscode-languageserver-protocol（3.18.5）：Microsoft Corporation (package.json作者声明；实际版权人未独立确认)
- vscode-languageserver-textdocument（1.0.16）：Microsoft Corporation (package.json作者声明；实际版权人未独立确认)
- vscode-languageserver-types（3.18.5）：Microsoft Corporation (package.json作者声明；实际版权人未独立确认)
- vscode-uri（3.2.0）：Microsoft (package.json作者声明；实际版权人未独立确认)
- vue（3.5.44）：Copyright (c) 2018-present, Yuxi (Evan) You
- vue-tsc（3.3.14）：Copyright (c) 2021-present Johnson Chu
- w3c-xmlserializer（5.0.0）：unresolved
- webidl-conversions（7.0.0）：Copyright (c) 2014, Domenic Denicola
- whatwg-encoding（3.1.1）：Domenic Denicola <d@domenic.me> (https://domenic.me/) (package.json作者声明；实际版权人未独立确认)
- whatwg-mimetype（4.0.0）：Domenic Denicola <d@domenic.me> (https://domenic.me/) (package.json作者声明；实际版权人未独立确认)
- whatwg-url（14.2.0）：Sebastian Mayr <github@smayr.name> (package.json作者声明；实际版权人未独立确认)
- ws（8.22.1）：Copyright (c) 2011 Einar Otto Stangvik <einaros@gmail.com; Copyright (c) 2013 Arnout Kazemier and contributors; Copyright (c) 2016 Luigi Pinca and contributors
- xml-name-validator（5.0.0）：Domenic Denicola <d@domenic.me> (https://domenic.me/) (package.json作者声明；实际版权人未独立确认)
- xmlchars（2.2.0）：Louis-Dominique Dubeau <ldd@lddubeau.com> (package.json作者声明；实际版权人未独立确认)
- Adobe CMaps（pdfjs-dist 6.4.299; 子项目精确revision unresolved）：Adobe Systems Incorporated (1990–2009)
- Foxit standard fonts（pdfjs-dist 6.4.299; 子项目精确revision unresolved）：PDFium Authors (2014); Foxit Software Inc. (original code, per upstream README)
- PDF.js JBIG2 codec（pdfjs-dist 6.4.299; 子项目精确revision unresolved）：The PDFium Authors (2014); PDF.js contributors
- PDF.js OpenJPEG codec（pdfjs-dist 6.4.299; 子项目精确revision unresolved）：UCL; Benoit Macq; Antonin Descampe; Francois-Olivier Devaux; Herve Drolon/FreeImage; Yannick Verschueren; David Janssens; CNES; CS Systemes Information; PDF.js contributors
- PDF.js qcms（pdfjs-dist 6.4.299; 子项目精确revision unresolved）：Mozilla Corporation (2009–2024); Marti Maria (1998–2007); PDF.js contributors
- Liberation Sans 1.07.4（1.07.4; release source commit dbeb786b4ede1eaec2ec5cb8d3b75d21641e2a35）：Red Hat, Inc. (2007–2011) and contributors; original designer Steve Matteson/Ascender per AUTHORS
- Compact ICC CGATS001Compat-v2-micro（pdfjs-dist 6.4.299; profile upstream revision unresolved）：unresolved (creator not stated in local CC0 text)
- QuickJS engine in pdfjs wasm（3d5e064e9dd67c70f7962836505a7fa067bf0a4e (PDF.js update commit evidence)）：Fabrice Bellard; Charlie Gordon
- pdf.js.quickjs wrapper and generated runtime（unresolved exact build-fork commit; artifact pinned by pdfjs-dist 6.4.299 hashes）：unresolved (current main LICENSE says Mozilla Foundation, 2026; exact historical fork not proven)
- Tailwind Play CDN vendor bundle（official CDN 3.4.16; SHA256 3f81aa7f6ecdb1acc14c202e513dfee00b6c7703cd81ce1be25bf5215a92e8cb）：Tailwind Labs, Inc.; bundled contributors include Jon Schlinkert, Mathias Bynens; complete bundle authors unresolved
- Material Symbols inline paths（unresolved import commit; local MdIcon.vue SHA256 af14773fd6fcd8ea1daa7813cec79de0efa10278829a4d20d62971825010f6d8）：Google (upstream project); individual path copyright not separately recorded
- Upstream app artwork（upstream 2.3.6 declaration; exact original import commit unresolved）：Leo NING; AkisameRin (repository MIT notices); independent artwork/text creator unresolved
- Upstream flower SVG（upstream 2.3.6 declaration; exact original import commit unresolved）：Leo NING; AkisameRin (repository MIT notices); independent artwork/text creator unresolved
- Upstream demo content（upstream 2.3.6 declaration; exact original import commit unresolved）：Leo NING; AkisameRin (repository MIT notices); independent artwork/text creator unresolved
- System font stacks（runtime platform fonts）：unresolved / platform font vendors
- Uiverse-inspired CSS（local legacy.css snapshot）：upstream MIT repository authors; specific inspiration author unresolved
- adler2（2.0.1）：包声明作者：Jonas Schievink <jonasschievink@gmail.com>; oyvindln <oyvindln@users.noreply.github.com>；许可正文未单列权利人
- ahash（0.8.12）：Copyright (c) 2018 Tom Kaitchuck
- aho-corasick（1.1.5）：Copyright (c) 2015 Andrew Gallant
- alloc-no-stdlib（3.0.0）：Copyright (c) 2016 Dropbox, Inc.
- alloc-stdlib（0.3.0）：Copyright (c) 2016 Dropbox, Inc.
- android_system_properties（0.1.6）：Copyright 2016 Nicolas Silva; Copyright (c) 2013 Nicolas Silva
- anyhow（1.0.104）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- async-broadcast（0.7.2）：Copyright 2020 Yoshua Wuyts; Copyright (c) 2020 Yoshua Wuyts
- async-channel（2.5.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- async-executor（1.14.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>; John Nunley <dev@notgull.net>；许可正文未单列权利人
- async-io（2.6.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- async-lock（3.4.2）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- async-process（2.5.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- async-recursion（1.2.0）：包声明作者：Robert Usher <266585+dcchut@users.noreply.github.com>；许可正文未单列权利人
- async-signal（0.2.14）：包声明作者：John Nunley <dev@notgull.net>；许可正文未单列权利人
- async-task（4.7.1）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- async-trait（0.1.92）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- atk（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- atk-sys（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- atomic-waker（1.1.2）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- autocfg（1.5.1）：Copyright (c) 2018 Josh Stone
- aws-lc-rs（1.19.0）：Copyright Amazon.com, Inc. or its affiliates.
- aws-lc-sys（0.47.0）：Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.; Copyright (c) 2014-2024 Google Inc.; Copyright (c) 2025-2026 Google Inc.; Copyright (c) 1998-2011 The OpenSSL Project. All rights reserved.; Copyright (c) 1995-1998 Eric Young (eay@cryptsoft.com). All rights reserved.; Copyright (c) 2015-2020 the fiat-crypto authors.; Copyright (C) 2017 - 2025, Stephan Mueller <smueller@chronox.de>.; Copyright 2008 Google Inc.; Copyright (c) 2015-2020 the fiat-crypto authors (see
- base64（0.21.7）：unresolved（未指名；不从仓库账号猜测权利人）
- base64（0.22.1）：Copyright (c) 2015 Alice Maz
- base64（0.23.1）：Copyright (c) 2025 Alice Maz, Marshall Pierce
- bit-set（0.8.0）：Copyright (c) 2023 The Rust Project Developers
- bit-vec（0.8.0）：Copyright (c) 2023 The Rust Project Developers
- bitflags（1.3.2）：Copyright (c) 2014 The Rust Project Developers
- bitflags（2.13.2）：Copyright (c) 2014 The Rust Project Developers
- block-buffer（0.10.4）：Copyright (c) 2018-2019 The RustCrypto Project Developers
- block2（0.6.2）：unresolved（未指名；不从仓库账号猜测权利人）
- blocking（1.7.0）：unresolved（未指名；不从仓库账号猜测权利人）
- brotli（9.1.0）：Copyright (c) 2016 Dropbox, Inc.; Copyright (c) 2009, 2010, 2013-2016 by the Brotli Authors.
- brotli-decompressor（6.2.0）：Copyright (c) 2016 Dropbox, Inc.
- bs58（0.5.1）：Copyright (c) 2016 The roaring-rs developers.
- bumpalo（3.20.3）：unresolved（未指名；不从仓库账号猜测权利人）
- bytemuck（1.25.2）：Copyright (c) 2019 Daniel "Lokathor" Gee.
- byteorder（1.5.0）：Copyright (c) 2015 Andrew Gallant
- byteorder-lite（0.1.0）：Copyright (c) 2015 Andrew Gallant
- bytes（1.12.1）：Copyright (c) 2018 Carl Lerche
- cairo-rs（0.18.5）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- cairo-sys-rs（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- camino（1.2.6）：包声明作者：Without Boats <saoirse@without.boats>; Ashley Williams <ashley666ashley@gmail.com>; Steve Klabnik <steve@steveklabnik.com>; Rain <rain@sunshowers.io>；许可正文未单列权利人
- cargo-platform（0.1.9）：unresolved（未指名；不从仓库账号猜测权利人）
- cargo_metadata（0.19.2）：包声明作者：Oliver Schneider <git-spam-no-reply9815368754983@oli-obk.de>；许可正文未单列权利人
- cargo_toml（1.0.1）：包声明作者：Kornel <kornel@geekhood.net>；许可正文未单列权利人
- cc（1.10.0）：Copyright (c) 2014 Alex Crichton
- cesu8（1.1.0）：Copyright (C) 2000-2010 Julian Seward.  All rights; Copyright (c) 2003-2013 University of Illinois at; Copyright (c) 2009-2014 by the contributors listed in; Copyright (C) 2008-2010 Tachyon Technologies.; Copyright (c) 2008, Natacha Porté; Copyright (c) 2011, Vicent Martí; Copyright (c) 2013, Devin Torres and the Hoedown authors; Copyright (C) 2012-2014 Free Software Foundation, Inc.; Copyright (C) 2002-2014 Jason Evans; Copyright (C) 2007-2012 Mozilla Foundation.; Copyright (C) 2009-2014 Facebook, Inc.
- cfb（0.14.0）：Copyright (c) 2017 Matthew D. Steele
- cfg-expr（0.15.8）：Copyright (c) 2019 Embark Studios
- cfg-if（1.0.5）：Copyright (c) 2014 Alex Crichton
- cfg_aliases（0.2.2）：Copyright (c) 2020 Katharos Technology
- chacha20（0.10.2）：Copyright (c) 2019-2026 The RustCrypto Project Developers
- chrono（0.4.45）：Copyright (c) 2014, Kang Seonghoon.
- cmake（0.1.58）：Copyright (c) 2014 Alex Crichton
- color_quant（1.1.0）：Copyright (c) 2016 PistonDevelopers
- combine（4.6.9）：Copyright (c) 2015 Markus Westerlind
- concurrent-queue（2.5.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>; Taiki Endo <te316e89@gmail.com>; John Nunley <dev@notgull.net>；许可正文未单列权利人
- cookie（0.18.2）：Copyright 2017 Sergio Benitez; Copyright 2014 Alex Chricton; Copyright (c) 2017 Sergio Benitez; Copyright (c) 2014 Alex Crichton
- core-foundation（0.9.4）：unresolved（未指名；不从仓库账号猜测权利人）
- core-foundation（0.10.1）：unresolved（未指名；不从仓库账号猜测权利人）
- core-foundation-sys（0.8.7）：unresolved（未指名；不从仓库账号猜测权利人）
- core-graphics（0.25.0）：unresolved（未指名；不从仓库账号猜测权利人）
- core-graphics-types（0.2.0）：unresolved（未指名；不从仓库账号猜测权利人）
- core_detect（1.0.0）：unresolved（未指名；不从仓库账号猜测权利人）
- cpufeatures（0.2.17）：Copyright (c) 2020-2025 The RustCrypto Project Developers
- cpufeatures（0.3.1）：unresolved（未指名；不从仓库账号猜测权利人）
- crc32fast（1.5.3）：Copyright (c) 2018 Sam Rijs, Alex Crichton and contributors
- crossbeam-channel（0.5.17）：Copyright (c) 2019 The Crossbeam Project Developers; Copyright (c) 2009 The Go Authors. All rights reserved.
- crossbeam-utils（0.8.23）：Copyright (c) 2019 The Crossbeam Project Developers
- crypto-common（0.1.7）：Copyright (c) 2021 RustCrypto Developers
- cssparser（0.37.0）：包声明作者：Simon Sapin <simon.sapin@exyr.org>；许可正文未单列权利人
- cssparser-macros（0.7.1）：包声明作者：Simon Sapin <simon.sapin@exyr.org>；许可正文未单列权利人
- ctor（1.0.13）：包声明作者：Matt Mastracci <matthew@mastracci.com>；许可正文未单列权利人
- darling（0.24.1）：Copyright (c) 2017 Ted Driggs
- darling_core（0.24.1）：Copyright (c) 2017 Ted Driggs
- darling_macro（0.24.1）：Copyright (c) 2017 Ted Driggs
- dbus（0.9.12）：Copyright 2014-2018 David Henningsson <diwic@ubuntu.com> and other contributors; Copyright (c) 2014-2018 David Henningsson <diwic@ubuntu.com> and other contributors
- defmt（1.2.0）：包声明作者：The Knurling-rs developers；许可正文未单列权利人
- defmt-macros（1.2.0）：包声明作者：The Knurling-rs developers；许可正文未单列权利人
- defmt-parser（1.1.0）：包声明作者：The Knurling-rs developers；许可正文未单列权利人
- deranged（0.5.9）：Copyright 2024 Jacob Pratt et al.; Copyright (c) 2024 Jacob Pratt et al.
- derive_more（2.1.1）：Copyright (c) 2016 Jelte Fennema
- derive_more-impl（2.1.1）：Copyright (c) 2016 Jelte Fennema
- digest（0.10.7）：Copyright (c) 2017 Artyom Pavlov
- dirs（7.0.0）：Copyright (c) 2018-2019 dirs-rs contributors
- dirs-sys（0.5.0）：Copyright (c) 2018-2019 dirs-rs contributors
- dispatch2（0.3.1）：unresolved（未指名；不从仓库账号猜测权利人）
- displaydoc（0.2.7）：包声明作者：Jane Lusby <jlusby@yaah.dev>；许可正文未单列权利人
- dlopen2（0.8.2）：包声明作者：Szymon Wieloch <szymon.wieloch@gmail.com>; Ahmed Masud <ahmed.masud@saf.ai>; OpenByte <development.openbyte@gmail.com>；许可正文未单列权利人
- dlopen2_derive（0.4.3）：包声明作者：Szymon Wieloch <szymon.wieloch@gmail.com>; OpenByte <development.openbyte@gmail.com>；许可正文未单列权利人
- dom_query（0.28.0）：Copyright (c) 2023 Mykola Humanov
- dpi（0.1.2）：Copyright (c) 2018 Jorge Aparicio; Copyright © 2005-2020 Rich Felker, et al.; Copyright © 1993,2004 Sun Microsystems or; Copyright © 2003-2011 David Schultz or; Copyright © 2003-2009 Steven G. Kargl or; Copyright © 2003-2009 Bruce D. Evans or; Copyright © 2008 Stephen L. Moshier or; Copyright © 2017-2018 Arm Limited
- dtoa（1.0.11）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- dtoa-short（0.3.5）：包声明作者：Xidorn Quan <me@upsuper.org>；许可正文未单列权利人
- dunce（1.0.5）：包声明作者：Kornel <kornel@geekhood.net>；许可正文未单列权利人
- dyn-clone（1.0.20）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- embed-resource（3.0.12）：Copyright (c) 2017 nabijaczleweli
- embed_plist（1.2.2）：unresolved（未指名；不从仓库账号猜测权利人）
- encoding_rs（0.8.44）：包声明作者：Henri Sivonen <hsivonen@hsivonen.fi>；许可正文未单列权利人
- endi（1.1.1）：包声明作者：Zeeshan Ali Khan <zeenix@gmail.com>；许可正文未单列权利人
- enumflags2（0.7.12）：Copyright 2017-2023 Maik Klein, Maja Kądziołka; Copyright (c) 2017-2023 Maik Klein, Maja Kądziołka
- enumflags2_derive（0.7.12）：Copyright (c) 2017 Maik Klein
- equivalent（1.0.3）：Copyright (c) 2016--2023
- erased-serde（0.4.11）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- errno（0.3.14）：Copyright (c) 2014 Chris Wong
- event-listener（5.4.2）：包声明作者：Stjepan Glavina <stjepang@gmail.com>; John Nunley <dev@notgull.net>；许可正文未单列权利人
- event-listener-strategy（0.5.4）：包声明作者：John Nunley <dev@notgull.net>；许可正文未单列权利人
- fallible-iterator（0.3.0）：Copyright (c) 2015 The rust-openssl-verify Developers
- fallible-streaming-iterator（0.1.9）：Copyright (c) 2016 The fallible-streaming-iterator Developers
- fastrand（2.5.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>；许可正文未单列权利人
- fdeflate（0.3.7）：包声明作者：The image-rs Developers；许可正文未单列权利人
- field-offset（0.3.6）：Copyright (c) 2016-2021 Diggory Blake, and other contributors.
- find-msvc-tools（0.1.15）：Copyright (c) 2014 Alex Crichton
- flate2（1.1.10）：Copyright (c) 2014-2026 Alex Crichton
- fnv（1.0.7）：Copyright (c) 2017 Contributors
- foldhash（0.2.0）：Copyright (c) 2024 Orson Peters
- foreign-types（0.5.0）：unresolved（未指名；不从仓库账号猜测权利人）
- foreign-types-macros（0.2.4）：unresolved（未指名；不从仓库账号猜测权利人）
- foreign-types-shared（0.3.1）：unresolved（未指名；不从仓库账号猜测权利人）
- form_urlencoded（1.2.2）：Copyright (c) 2013-2016 The rust-url developers
- fs_extra（1.3.0）：Copyright (c) 2017 Denis Kurilenko
- futures-channel（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-core（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-executor（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-io（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-lite（2.6.1）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-macro（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-sink（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-task（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- futures-util（0.3.34）：Copyright (c) 2016 Alex Crichton; Copyright (c) 2017 The Tokio Authors
- gdk（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdk-pixbuf（0.18.5）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdk-pixbuf-sys（0.18.0）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdk-sys（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdkwayland-sys（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdkx11（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gdkx11-sys（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- generic-array（0.14.7）：Copyright (c) 2015 Bartłomiej Kamiński
- getrandom（0.2.17）：Copyright (c) 2018-2024 The rust-random Project Developers; Copyright (c) 2014 The Rust Project Developers
- getrandom（0.3.4）：Copyright (c) 2018-2025 The rust-random Project Developers; Copyright (c) 2014 The Rust Project Developers
- getrandom（0.4.3）：Copyright (c) 2018-2026 The rust-random Project Developers; Copyright (c) 2014 The Rust Project Developers
- gif（0.13.3）：Copyright (c) 2015 nwin
- gio（0.18.4）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gio-sys（0.18.1）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- glib（0.18.5）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- glib-macros（0.18.5）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- glib-sys（0.18.1）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- glob（0.3.4）：Copyright (c) 2014 The Rust Project Developers
- gobject-sys（0.18.0）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gtk（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gtk-sys（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- gtk3-macros（0.18.2）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- h2（0.4.20）：Copyright (c) 2017 h2 authors
- hashbrown（0.12.3）：Copyright (c) 2016 Amanieu d'Antras
- hashbrown（0.14.5）：Copyright (c) 2016 Amanieu d'Antras
- hashbrown（0.17.1）：Copyright (c) 2016 Amanieu d'Antras
- hashlink（0.9.1）：包声明作者：kyren <kerriganw@gmail.com>；许可正文未单列权利人
- heck（0.4.1）：Copyright (c) 2015 The Rust Project Developers
- heck（0.5.0）：Copyright (c) 2015 The Rust Project Developers
- hermit-abi（0.5.3）：unresolved（未指名；不从仓库账号猜测权利人）
- hex（0.4.3）：Copyright (c) 2013-2014 The Rust Project Developers.; Copyright (c) 2015-2020 The rust-hex Developers
- homura-reader（2.3.6）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- html5ever（0.39.0）：Copyright (c) 2014 The html5ever Project Developers
- http（1.5.0）：Copyright 2017 http-rs authors; Copyright (c) 2017 http-rs authors
- http-body（1.1.0）：Copyright (c) 2019-2026 Sean McArthur & Hyper Contributors
- http-body-util（0.1.5）：Copyright (c) 2019-2026 Sean McArthur & Hyper Contributors
- http-range（0.1.6）：Copyright (c) 2016 Luka Zakrajšek
- httparse（1.10.1）：Copyright (c) 2015-2025 Sean McArthur
- hyper（1.12.0）：Copyright (c) 2014-2026 Sean McArthur
- hyper-rustls（0.27.10）：Copyright (c) 2016, Joseph Birr-Pixton <jpixton@gmail.com>; Copyright (c) 2016 Joseph Birr-Pixton <jpixton@gmail.com>
- hyper-util（0.1.21）：Copyright (c) 2023-2025 Sean McArthur
- iana-time-zone（0.1.65）：Copyright 2020 Andrew Straw; Copyright (c) 2020 Andrew D. Straw
- iana-time-zone-haiku（0.1.2）：unresolved（未指名；不从仓库账号猜测权利人）
- ico（0.6.0）：Copyright (c) 2018 Matthew D. Steele
- icu_collections（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_locale_core（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_normalizer（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_normalizer_data（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_properties（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_properties_data（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- icu_provider（2.4.0）：Copyright © 2020-2024 Unicode, Inc.
- ident_case（1.0.1）：包声明作者：Ted Driggs <ted.driggs@outlook.com>；许可正文未单列权利人
- idna（1.1.0）：Copyright (c) 2013-2025 The rust-url developers
- idna_adapter（1.2.2）：包声明作者：The rust-url developers；许可正文未单列权利人
- image（0.25.5）：包声明作者：The image-rs Developers；许可正文未单列权利人
- image-webp（0.2.4）：unresolved（未指名；不从仓库账号猜测权利人）
- indexmap（1.9.3）：Copyright (c) 2016--2017
- indexmap（2.14.2）：Copyright (c) 2016--2017
- infer（0.22.0）：Copyright (c) 2019 Bojan
- ipnet（2.12.2）：Copyright 2017 Juniper Networks, Inc.
- is-docker（0.2.0）：Copyright (c) 2023 Sean Larkin
- is-wsl（0.4.0）：Copyright (c) 2023 Sean Larkin
- itoa（1.0.18）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- javascriptcore-rs（1.1.2）：Copyright (c) 2013-2021, The Gtk-rs Project Developers.; Copyright (c) 2021, Tauri Programme within The Commons Conservancy.
- javascriptcore-rs-sys（1.1.1）：Copyright (c) 2013-2017, The Gtk-rs Project Developers.
- jiff（0.2.38）：Copyright (c) 2015 Andrew Gallant
- jiff-core（0.1.1）：Copyright (c) 2015 Andrew Gallant
- jiff-static（0.2.38）：unresolved（未指名；不从仓库账号猜测权利人）
- jiff-tzdb（0.1.9）：unresolved（未指名；不从仓库账号猜测权利人）
- jiff-tzdb-platform（0.1.3）：unresolved（未指名；不从仓库账号猜测权利人）
- jni（0.21.1）：Copyright (c) 2016 Prevoty, Inc. and jni-rs contributors
- jni（0.22.4）：Copyright (c) 2016 Prevoty, Inc. and jni-rs contributors
- jni-macros（0.22.4）：unresolved（未指名；不从仓库账号猜测权利人）
- jni-sys（0.3.1）：Copyright (c) 2015 The rust-jni-sys Developers
- jni-sys（0.4.1）：Copyright (c) 2015 The rust-jni-sys Developers
- jni-sys-macros（0.4.1）：包声明作者：Robert Bragg <robert@sixbynine.org>；许可正文未单列权利人
- jobserver（0.1.35）：Copyright (c) 2014 Alex Crichton
- js-sys（0.3.106）：unresolved（未指名；不从仓库账号猜测权利人）
- json-patch（4.2.0）：Copyright (c) 2017 Ivan Dubrov
- jsonptr（0.7.1）：Copyright 2024 Chance Dinkins; Copyright (c) 2022 Chance Dinkins
- keyboard-types（0.8.3）：Copyright (c) 2017 Pyfisch
- libappindicator（0.9.0）：Copyright (c) 2017-2021 qDot; Copyright (c) 2021 Tauri Apps Contributors
- libappindicator-sys（0.9.0）：unresolved（未指名；不从仓库账号猜测权利人）
- libc（0.2.191）：unresolved（未指名；不从仓库账号猜测权利人）
- libdbus-sys（0.2.7）：Copyright 2014-2018 David Henningsson <diwic@ubuntu.com> and other contributors; Copyright (c) 2014-2018 David Henningsson <diwic@ubuntu.com> and other contributors; Copyright (C) 1989, 1991 Free Software Foundation, Inc.
- libloading（0.7.4）：Copyright © 2015, Simonas Kazlauskas
- libredox（0.1.25）：unresolved（未指名；不从仓库账号猜测权利人）
- libsqlite3-sys（0.28.0）：Copyright (c) 2014-2021 The rusqlite developers; Copyright (c) 2008-2020 Zetetic LLC
- linux-raw-sys（0.12.1）：包声明作者：Dan Gohman <dev@sunfishcode.online>；许可正文未单列权利人
- litemap（0.8.3）：Copyright © 2020-2024 Unicode, Inc.
- lock_api（0.4.14）：Copyright (c) 2016 The Rust Project Developers
- log（0.4.34）：Copyright (c) 2014 The Rust Project Developers
- lru-slab（0.1.3）：Copyright (c) 2024 The lru-slab Developers
- markup5ever（0.39.0）：Copyright (c) 2014 The html5ever Project Developers
- memchr（2.8.3）：Copyright (c) 2015 Andrew Gallant
- memoffset（0.9.1）：Copyright (c) 2017 Gilad Naaman
- mime（0.3.17）：Copyright (c) 2014 Sean McArthur
- miniz_oxide（0.8.9）：Copyright 2013-2014 RAD Game Tools and Valve Software; Copyright 2010-2014 Rich Geldreich and Tenacious Software LLC; Copyright (c) 2017 Frommi; Copyright (c) 2017-2024 oyvindln; Copyright (c) 2020 Frommi
- miniz_oxide（0.9.1）：Copyright 2013-2014 RAD Game Tools and Valve Software; Copyright 2010-2014 Rich Geldreich and Tenacious Software LLC; Copyright (c) 2017 Frommi; Copyright (c) 2017-2024 oyvindln; Copyright (c) 2020 Frommi
- mio（1.2.4）：Copyright (c) 2014 Carl Lerche and other MIO contributors
- muda（0.20.0）：Copyright (c) 2022-2022 Tauri Programme within The Commons Conservancy
- multiversion_no_op（1.0.0）：包声明作者：Henri Sivonen <hsivonen@hsivonen.fi>；许可正文未单列权利人
- ndk（0.9.0）：包声明作者：The Rust Mobile contributors；许可正文未单列权利人
- ndk-context（0.1.1）：包声明作者：The Rust Windowing contributors；许可正文未单列权利人
- ndk-sys（0.6.0+11769913）：包声明作者：The Rust Windowing contributors；许可正文未单列权利人
- new_debug_unreachable（1.0.6）：Copyright (c) 2015 Jonathan Reem
- num-conv（0.2.2）：包声明作者：Jacob Pratt <jacob@jhpratt.dev>；许可正文未单列权利人
- num-traits（0.2.19）：Copyright (c) 2014 The Rust Project Developers
- num_enum（0.7.6）：Copyright (c) 2018, Daniel Wagner-Hall
- num_enum_derive（0.7.6）：Copyright (c) 2018, Daniel Wagner-Hall
- objc2（0.6.5）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-app-kit（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-cloud-kit（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-data（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-foundation（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-graphics（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-image（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-location（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-core-text（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-encode（4.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-exception-helper（0.1.1）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-foundation（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-io-surface（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-quartz-core（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-ui-kit（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-user-notifications（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- objc2-web-kit（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- once_cell（1.21.4）：包声明作者：Aleksey Kladov <aleksey.kladov@gmail.com>；许可正文未单列权利人
- open（5.4.5）：包声明作者：Sebastian Thiel <byronimo@gmail.com>；许可正文未单列权利人
- openssl-probe（0.2.2）：Copyright (c) 2014 Alex Crichton
- option-ext（0.2.0）：包声明作者：Simon Ochsenreither <simon@ochsenreither.de>；许可正文未单列权利人
- ordered-stream（0.2.0）：包声明作者：Daniel De Graaf <code@danieldg.net>; Zeeshan Ali Khan <zeeshanak@gnome.org>；许可正文未单列权利人
- pango（0.18.3）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- pango-sys（0.18.0）：包声明作者：The gtk-rs Project Developers；许可正文未单列权利人
- parking（2.2.1）：Copyright 2014-2020 The Rust Project Developers
- parking_lot（0.12.5）：Copyright (c) 2016 The Rust Project Developers
- parking_lot_core（0.9.12）：Copyright (c) 2016 The Rust Project Developers
- percent-encoding（2.3.2）：Copyright (c) 2013-2025 The rust-url developers
- phf（0.13.1）：Copyright (c) 2014-2022 Steven Fackler, Yuki Okushi
- phf_codegen（0.13.1）：Copyright (c) 2014-2022 Steven Fackler, Yuki Okushi
- phf_generator（0.13.1）：Copyright (c) 2014-2022 Steven Fackler, Yuki Okushi
- phf_macros（0.13.1）：Copyright (c) 2014-2022 Steven Fackler, Yuki Okushi
- phf_shared（0.13.1）：Copyright (c) 2014-2022 Steven Fackler, Yuki Okushi
- pin-project-lite（0.2.17）：unresolved（未指名；不从仓库账号猜测权利人）
- piper（0.2.5）：包声明作者：Stjepan Glavina <stjepang@gmail.com>; John Nunley <dev@notgull.net>；许可正文未单列权利人
- pkg-config（0.3.34）：Copyright (c) 2014 Alex Crichton
- plist（1.10.3）：Copyright (c) 2015 Edward Barnard
- png（0.17.16）：Copyright (c) 2015 nwin
- png（0.18.1）：Copyright (c) 2015 nwin
- polling（3.11.0）：包声明作者：Stjepan Glavina <stjepang@gmail.com>; John Nunley <dev@notgull.net>；许可正文未单列权利人
- portable-atomic（1.15.0）：unresolved（未指名；不从仓库账号猜测权利人）
- portable-atomic-util（0.2.8）：unresolved（未指名；不从仓库账号猜测权利人）
- potential_utf（0.1.6）：Copyright © 2020-2024 Unicode, Inc.
- powerfmt（0.2.1）：Copyright 2023 Jacob Pratt et al.; Copyright (c) 2023 Jacob Pratt et al.
- precomputed-hash（0.1.1）：Copyright (c) 2017 Emilio Cobos Álvarez
- proc-macro-crate（1.3.1）：包声明作者：Bastian Köcher <git@kchr.de>；许可正文未单列权利人
- proc-macro-crate（2.0.2）：包声明作者：Bastian Köcher <git@kchr.de>；许可正文未单列权利人
- proc-macro-crate（3.5.0）：包声明作者：Bastian Köcher <git@kchr.de>；许可正文未单列权利人
- proc-macro-error（1.0.4）：Copyright 2019-2020 CreepySkeleton <creepy-skeleton@yandex.ru>; Copyright (c) 2019-2020 CreepySkeleton
- proc-macro-error-attr（1.0.4）：Copyright 2019-2020 CreepySkeleton <creepy-skeleton@yandex.ru>; Copyright (c) 2019-2020 CreepySkeleton
- proc-macro2（1.0.107）：包声明作者：David Tolnay <dtolnay@gmail.com>; Alex Crichton <alex@alexcrichton.com>；许可正文未单列权利人
- quick-error（2.0.1）：Copyright (c) 2015 The quick-error Developers
- quick-xml（0.42.0）：Copyright (c) 2016 Johann Tuffe
- quinn（0.11.12）：Copyright (c) 2018 The quinn Developers
- quinn-proto（0.11.19）：Copyright (c) 2018 The quinn Developers
- quinn-udp（0.5.16）：Copyright (c) 2018 The quinn Developers
- quote（1.0.47）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- r-efi（5.3.0）：unresolved（未指名；不从仓库账号猜测权利人）
- r-efi（6.0.0）：unresolved（未指名；不从仓库账号猜测权利人）
- rand（0.10.3）：Copyright 2018 Developers of the Rand project; Copyright (c) 2014 The Rust Project Developers
- rand_core（0.10.1）：Copyright (c) 2018-2026 The Rand Project Developers
- rand_pcg（0.10.2）：Copyright (c) 2014-2017 Melissa O'Neill and PCG Project contributors; Copyright 2018 Developers of the Rand project
- raw-window-handle（0.6.2）：Copyright (c) 2019 Osspial; Copyright (c) 2020 Osspial
- redox_syscall（0.5.18）：unresolved（未指名；不从仓库账号猜测权利人）
- redox_users（0.5.3）：unresolved（未指名；不从仓库账号猜测权利人）
- ref-cast（1.0.27）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- ref-cast-impl（1.0.27）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- regex（1.13.1）：Copyright (c) 2014 The Rust Project Developers
- regex-automata（0.4.18）：Copyright (c) 2014 The Rust Project Developers
- regex-syntax（0.8.11）：Copyright (c) 2014 The Rust Project Developers; Copyright © 1991-2018 Unicode, Inc. All rights reserved.
- reqwest（0.13.5）：Copyright 2016 Sean McArthur; Copyright (c) 2016-2026 Sean McArthur
- rfd（0.17.2）：Copyright (c) 2022 Bartłomiej Maryńczak; Copyright (c) 2020 Bilal Elmoussaoui
- ring（0.17.14）：Copyright (c) 2009 The Go Authors. All rights reserved.; Copyright 2015 The Chromium Authors. All rights reserved.; Copyright 2015-2025 Brian Smith.; Copyright 2015-2020 the fiat-crypto authors (see the AUTHORS file)
- rusqlite（0.31.0）：Copyright (c) 2014-2021 The rusqlite developers
- rustc-hash（2.1.3）：包声明作者：The Rust Project Developers；许可正文未单列权利人
- rustc_version（0.4.1）：Copyright (c) 2016 The Rust Project Developers
- rustix（1.1.6）：包声明作者：Dan Gohman <dev@sunfishcode.online>; Jakub Konka <kubkon@jakubkonka.com>；许可正文未单列权利人
- rustls（0.23.46）：Copyright (c) 2016, Joseph Birr-Pixton <jpixton@gmail.com>; Copyright (c) 2016 Joseph Birr-Pixton <jpixton@gmail.com>
- rustls-native-certs（0.8.5）：Copyright (c) 2016, Joseph Birr-Pixton <jpixton@gmail.com>; Copyright (c) 2016 Joseph Birr-Pixton <jpixton@gmail.com>
- rustls-pki-types（1.15.1）：Copyright 2023 Dirkjan Ochtman; Copyright (c) 2023 Dirkjan Ochtman <dirkjan@ochtman.nl>
- rustls-platform-verifier（0.7.1）：Copyright (c) 2022 1Password
- rustls-platform-verifier-android（0.2.0）：Copyright (c) 2022 1Password
- rustls-webpki（0.103.16）：Copyright 2015 Brian Smith.
- rustversion（1.0.23）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- same-file（1.0.6）：Copyright (c) 2017 Andrew Gallant
- schannel（0.1.30）：unresolved（未指名；不从仓库账号猜测权利人）
- schemars（0.8.22）：Copyright (c) 2019 Graham Esau
- schemars（0.9.0）：Copyright (c) 2019 Graham Esau
- schemars（1.2.3）：Copyright (c) 2019 Graham Esau
- schemars_derive（0.8.22）：Copyright (c) 2019 Graham Esau
- scopeguard（1.2.0）：Copyright (c) 2016-2019 Ulrik Sverdrup "bluss" and scopeguard developers
- security-framework（3.7.0）：unresolved（未指名；不从仓库账号猜测权利人）
- security-framework-sys（2.17.0）：unresolved（未指名；不从仓库账号猜测权利人）
- selectors（0.38.0）：包声明作者：The Servo Project Developers；许可正文未单列权利人
- semver（1.0.28）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde（1.0.229）：包声明作者：Erick Tryzelaar <erick.tryzelaar@gmail.com>; David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde-untagged（0.1.9）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde_core（1.0.229）：包声明作者：Erick Tryzelaar <erick.tryzelaar@gmail.com>; David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde_derive（1.0.229）：包声明作者：Erick Tryzelaar <erick.tryzelaar@gmail.com>; David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde_derive_internals（0.29.1）：包声明作者：Erick Tryzelaar <erick.tryzelaar@gmail.com>; David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde_json（1.0.154）：unresolved（未指名；不从仓库账号猜测权利人）
- serde_repr（0.1.21）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- serde_spanned（0.6.9）：unresolved（未指名；不从仓库账号猜测权利人）
- serde_spanned（1.1.2）：unresolved（未指名；不从仓库账号猜测权利人）
- serde_with（3.24.0）：Copyright (c) 2015
- serde_with_macros（3.24.0）：Copyright (c) 2015
- serialize-to-javascript（0.1.2）：Copyright (c) 2021 Chip Reed
- serialize-to-javascript-impl（0.1.2）：Copyright (c) 2021 Chip Reed
- servo_arc（0.4.3）：包声明作者：The Servo Project Developers；许可正文未单列权利人
- sha2（0.10.9）：Copyright (c) 2006-2009 Graydon Hoare; Copyright (c) 2009-2013 Mozilla Foundation; Copyright (c) 2016 Artyom Pavlov
- shlex（2.0.1）：Copyright 2015 Nicholas Allegra (comex).; Copyright (c) 2015 Nicholas Allegra (comex).
- signal-hook-registry（1.4.8）：Copyright (c) 2017 tokio-jsonrpc developers
- simd-adler32（0.3.10）：包声明作者：Marvin Countryman <me@maar.vin>；许可正文未单列权利人
- simd_cesu8（1.2.0）：包声明作者：Sean C. Roach <me@seancroach.dev>；许可正文未单列权利人
- simdutf8（0.1.5）：包声明作者：Hans Kratz <hans@appfour.com>；许可正文未单列权利人
- siphasher（1.0.4）：Copyright 2012-2016 The Rust Project Developers.; Copyright 2016-2026 Frank Denis.
- slab（0.4.12）：Copyright (c) 2019 Carl Lerche
- smallvec（1.16.4）：Copyright (c) 2018 The Servo Project Developers
- socket2（0.6.5）：Copyright (c) 2014 Alex Crichton
- softbuffer（0.4.8）：unresolved（未指名；不从仓库账号猜测权利人）
- soup3（0.5.0）：Copyright (c) 2013-2017, The Gtk-rs Project Developers.
- soup3-sys（0.5.0）：Copyright (c) 2013-2017, The Gtk-rs Project Developers.
- stable_deref_trait（1.2.1）：Copyright (c) 2017 Robert Grosse
- static_vcruntime（3.0.0）：Copyright (c) 2021 Chris Denton.
- string_cache（0.9.0）：Copyright (c) 2012-2013 Mozilla Foundation
- string_cache_codegen（0.6.1）：Copyright (c) 2012-2013 Mozilla Foundation
- strsim（0.11.1）：Copyright (c) 2015 Danny Guo; Copyright (c) 2016 Titus Wormer <tituswormer@gmail.com>; Copyright (c) 2018 Akash Kurdekar
- subtle（2.6.1）：Copyright (c) 2016-2017 Isis Agora Lovecruft, Henry de Valence. All rights reserved.; Copyright (c) 2016-2024 Isis Agora Lovecruft. All rights reserved.
- swift-rs（1.0.9）：unresolved（未指名；不从仓库账号猜测权利人）
- syn（1.0.109）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- syn（2.0.119）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- syn（3.0.9）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- sync_wrapper（1.0.2）：包声明作者：Actyx AG <developer@actyx.io>；许可正文未单列权利人
- synstructure（0.14.0）：Copyright 2016 Nika Layzell
- system-configuration（0.7.0）：unresolved（未指名；不从仓库账号猜测权利人）
- system-configuration-sys（0.6.0）：unresolved（未指名；不从仓库账号猜测权利人）
- system-deps（6.2.2）：包声明作者：Guillaume Desmottes <guillaume.desmottes@collabora.com>; Josh Triplett <josh@joshtriplett.org>；许可正文未单列权利人
- tao（0.37.2）：包声明作者：Tauri Programme within The Commons Conservancy; The winit contributors；许可正文未单列权利人
- tao-macros（0.1.4）：Copyright (c) 2022 - Present Tauri Apps Contributors
- target-lexicon（0.12.16）：包声明作者：Dan Gohman <sunfish@mozilla.com>；许可正文未单列权利人
- tauri（2.12.5）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-build（2.7.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-codegen（2.7.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-macros（2.7.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-plugin（2.7.2）：包声明作者：Tauri Programme within The Commons Conservancy；许可正文未单列权利人
- tauri-plugin-android-archive（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-android-installer（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-android-predictive-back（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-android-system-bars（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-android-toast（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-android-volume-keys（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- tauri-plugin-dialog（2.8.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-plugin-fs（2.7.1）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-plugin-opener（2.7.2）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-runtime（2.12.2）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-runtime-wry（2.12.3）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-utils（2.10.2）：Copyright (c) 2017 - Present Tauri Apps Contributors
- tauri-winres（0.3.7）：Copyright (c) 2023 - Present Tauri Apps Contributors; Copyright (c) 2016 Max Resch
- tempfile（3.27.0）：unresolved（未指名；不从仓库账号猜测权利人）
- tendril（0.5.1）：Copyright (c) 2015 Keegan McAllister
- thiserror（1.0.69）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- thiserror（2.0.21）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- thiserror-impl（1.0.69）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- thiserror-impl（2.0.21）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- time（0.3.55）：包声明作者：Jacob Pratt <open-source@jhpratt.dev>; Time contributors；许可正文未单列权利人
- time-core（0.1.9）：包声明作者：Jacob Pratt <open-source@jhpratt.dev>; Time contributors；许可正文未单列权利人
- time-macros（0.2.32）：包声明作者：Jacob Pratt <open-source@jhpratt.dev>; Time contributors；许可正文未单列权利人
- tinystr（0.8.5）：Copyright © 2020-2024 Unicode, Inc.
- tinyvec（1.13.3）：Copyright (c) 2019 Daniel "Lokathor" Gee.
- tokio（1.54.1）：包声明作者：Tokio Contributors <team@tokio.rs>；许可正文未单列权利人
- tokio-rustls（0.26.6）：Copyright 2017 quininer kel; Copyright (c) 2017 quininer kel
- tokio-util（0.7.20）：包声明作者：Tokio Contributors <team@tokio.rs>；许可正文未单列权利人
- toml（0.8.2）：包声明作者：Alex Crichton <alex@alexcrichton.com>；许可正文未单列权利人
- toml（1.1.8+spec-1.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- toml_datetime（0.6.3）：Copyright (c) 2014 Alex Crichton
- toml_datetime（1.1.2+spec-1.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- toml_edit（0.19.15）：包声明作者：Andronik Ordian <write@reusable.software>; Ed Page <eopage@gmail.com>；许可正文未单列权利人
- toml_edit（0.20.2）：包声明作者：Andronik Ordian <write@reusable.software>; Ed Page <eopage@gmail.com>；许可正文未单列权利人
- toml_edit（0.25.17+spec-1.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- toml_parser（1.1.5+spec-1.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- toml_writer（1.1.3+spec-1.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- tower（0.5.3）：Copyright (c) 2019 Tower Contributors
- tower-http（0.6.11）：Copyright (c) 2019-2021 Tower Contributors
- tower-layer（0.3.3）：Copyright (c) 2019 Tower Contributors
- tower-service（0.3.3）：Copyright (c) 2019 Tower Contributors
- tracing（0.1.44）：Copyright (c) 2019 Tokio Contributors
- tracing-attributes（0.1.31）：Copyright (c) 2019 Tokio Contributors
- tracing-core（0.1.36）：Copyright (c) 2019 Tokio Contributors; Copyright (c) 2014 Mathijs van de Nes
- tray-icon（0.25.1）：Copyright (c) 2022-2022 Tauri Programme within The Commons Conservancy
- try-lock（0.2.5）：Copyright (c) 2018-2023 Sean McArthur; Copyright (c) 2016 Alex Crichton
- typeid（1.0.3）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- typenum（1.20.1）：Copyright 2014 Paho Lurie-Gregg; Copyright (c) 2014 Paho Lurie-Gregg
- uds_windows（1.2.1）：unresolved（未指名；不从仓库账号猜测权利人）
- unicode-ident（1.0.27）：Copyright © 1991-2023 Unicode, Inc.
- unicode-segmentation（1.13.3）：unresolved（未指名；不从仓库账号猜测权利人）
- untrusted（0.9.0）：Copyright 2015-2016 Brian Smith.
- url（2.5.8）：Copyright (c) 2013-2025 The rust-url developers
- urlpattern（0.6.0）：Copyright (c) 2021 the Deno authors
- utf8_iter（1.0.4）：包声明作者：Henri Sivonen <hsivonen@hsivonen.fi>；许可正文未单列权利人
- uuid（1.29.0）：Copyright (c) 2014 The Rust Project Developers; Copyright (c) 2018 Ashley Mannix, Christopher Armstrong, Dylan DPC, Hunar Roop Kahlon
- vcpkg（0.2.15）：Copyright (c) 2017 Jim McGrath
- version-compare（0.2.1）：Copyright (c) 2017 Tim Visée
- version_check（0.9.5）：Copyright (c) 2017-2018 Sergio Benitez
- vswhom（0.1.0）：unresolved（未指名；不从仓库账号猜测权利人）
- vswhom-sys（0.1.3）：unresolved（未指名；不从仓库账号猜测权利人）
- walkdir（2.5.0）：Copyright (c) 2015 Andrew Gallant
- want（0.3.2）：Copyright (c) 2018-2019 Sean McArthur
- wasi（0.11.1+wasi-snapshot-preview1）：unresolved（未指名；不从仓库账号猜测权利人）
- wasip2（1.0.4+wasi-0.2.12）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-bindgen（0.2.129）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-bindgen-futures（0.4.79）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-bindgen-macro（0.2.129）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-bindgen-macro-support（0.2.129）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-bindgen-shared（0.2.129）：unresolved（未指名；不从仓库账号猜测权利人）
- wasm-streams（0.5.0）：unresolved（未指名；不从仓库账号猜测权利人）
- web-sys（0.3.106）：unresolved（未指名；不从仓库账号猜测权利人）
- web-time（1.1.0）：Copyright 2023 dAxpeDDa; Copyright (c) 2023 dAxpeDDa
- web_atoms（0.2.6）：Copyright (c) 2014 The html5ever Project Developers
- webkit2gtk（2.0.2）：Copyright (c) 2016 Boucher, Antoni <bouanto@zoho.com>; Copyright (c) 2017-2021, The Gtk-rs Project Developers.; Copyright (c) 2021, Tauri Programme within The Commons Conservancy
- webkit2gtk-sys（2.0.2）：Copyright (c) 2016 Boucher, Antoni <bouanto@zoho.com>
- webpki-root-certs（1.0.11）：unresolved（未指名；不从仓库账号猜测权利人）
- webview2-com（0.39.1）：unresolved（未指名；不从仓库账号猜测权利人）
- webview2-com-macros（0.8.1）：unresolved（未指名；不从仓库账号猜测权利人）
- webview2-com-sys（0.39.1）：unresolved（未指名；不从仓库账号猜测权利人）
- weezl（0.1.12）：包声明作者：The image-rs Developers；许可正文未单列权利人
- winapi（0.3.9）：unresolved（未指名；不从仓库账号猜测权利人）
- winapi-i686-pc-windows-gnu（0.4.0）：unresolved（未指名；不从仓库账号猜测权利人）
- winapi-util（0.1.11）：unresolved（未指名；不从仓库账号猜测权利人）
- winapi-x86_64-pc-windows-gnu（0.4.0）：unresolved（未指名；不从仓库账号猜测权利人）
- window-vibrancy（0.8.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows（0.62.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-collections（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-core（0.62.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-future（0.3.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-implement（0.60.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-interface（0.59.3）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-link（0.2.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-numerics（0.3.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-registry（0.6.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-result（0.4.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-strings（0.5.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-sys（0.45.0）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-sys（0.52.0）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-sys（0.61.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-targets（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-targets（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-threading（0.2.1）：unresolved（未指名；不从仓库账号猜测权利人）
- windows-version（0.1.7）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_aarch64_gnullvm（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_aarch64_gnullvm（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_aarch64_msvc（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_aarch64_msvc（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_i686_gnu（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_i686_gnu（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_i686_gnullvm（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_i686_msvc（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_i686_msvc（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_gnu（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_gnu（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_gnullvm（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_gnullvm（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_msvc（0.42.2）：unresolved（未指名；不从仓库账号猜测权利人）
- windows_x86_64_msvc（0.52.6）：unresolved（未指名；不从仓库账号猜测权利人）
- winnow（0.5.40）：unresolved（未指名；不从仓库账号猜测权利人）
- winnow（1.0.4）：unresolved（未指名；不从仓库账号猜测权利人）
- winreg（0.56.0）：unresolved（未指名；不从仓库账号猜测权利人）
- wit-bindgen（0.57.1）：unresolved（未指名；不从仓库账号猜测权利人）
- writeable（0.6.4）：Copyright © 2020-2024 Unicode, Inc.
- wry（0.57.1）：Copyright (c) 2020-2023 Ngo Iok Ui & Tauri Programme within The Commons Conservancy
- x11（2.21.0）：包声明作者：daggerbot <daggerbot@gmail.com>; Erle Pereira <erle@erlepereira.com>; AltF02 <contact@altf2.dev>；许可正文未单列权利人
- x11-dl（2.21.0）：包声明作者：daggerbot <daggerbot@gmail.com>; Erle Pereira <erle@erlepereira.com>; AltF02 <contact@altf2.dev>；许可正文未单列权利人
- yoke（0.8.4）：Copyright © 2020-2024 Unicode, Inc.
- yoke-derive（0.8.4）：Copyright © 2020-2024 Unicode, Inc.
- zbus（5.19.0）：Copyright (c) 2024 Zeeshan Ali Khan & zbus contributors
- zbus_macros（5.19.0）：Copyright (c) 2024 Zeeshan Ali Khan & zbus contributors
- zbus_names（4.3.5）：Copyright (c) 2024 Zeeshan Ali Khan & zbus contributors
- zcheapstr（1.2.0）：Copyright (c) 2026 Zeeshan Ali Khan & zcheapstr contributors
- zerocopy（0.8.63）：Copyright 2023 The Fuchsia Authors; Copyright 2019 The Fuchsia Authors.
- zerocopy-derive（0.8.63）：unresolved（未指名；不从仓库账号猜测权利人）
- zerofrom（0.1.8）：Copyright © 2020-2024 Unicode, Inc.
- zerofrom-derive（0.1.8）：Copyright © 2020-2024 Unicode, Inc.
- zeroize（1.9.1）：Copyright (c) 2018-2026 The RustCrypto Project Developers
- zerotrie（0.2.5）：Copyright © 2020-2024 Unicode, Inc.
- zerovec（0.11.9）：Copyright © 2020-2024 Unicode, Inc.
- zerovec-derive（0.11.7）：Copyright © 2020-2024 Unicode, Inc.
- zlib-rs（0.6.8）：unresolved（未指名；不从仓库账号猜测权利人）
- zmij（1.0.23）：包声明作者：David Tolnay <dtolnay@gmail.com>；许可正文未单列权利人
- zune-core（0.4.12）：unresolved（未指名；不从仓库账号猜测权利人）
- zune-jpeg（0.4.21）：包声明作者：caleb <etemesicaleb@gmail.com>；许可正文未单列权利人
- zvariant（5.15.1）：Copyright (c) 2024 Zeeshan Ali Khan & zbus contributors
- zvariant_derive（5.15.1）：Copyright (c) 2024 Zeeshan Ali Khan & zbus contributors
- zvariant_utils（4.2.0）：包声明作者：Zeeshan Ali Khan <zeeshanak@gnome.org>; turbocooler <turbocooler@cocaine.ninja>；许可正文未单列权利人
- androidx.activity:activity-ktx（1.10.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.activity:activity（1.10.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.annotation:annotation-experimental（1.4.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.annotation:annotation-jvm（1.9.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.appcompat:appcompat-resources（1.7.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.appcompat:appcompat（1.7.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.arch.core:core-common（2.2.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.arch.core:core-runtime（2.2.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.browser:browser（1.8.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.cardview:cardview（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.collection:collection-jvm（1.4.2）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.collection:collection（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.concurrent:concurrent-futures（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.constraintlayout:constraintlayout-core（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.constraintlayout:constraintlayout-solver（2.0.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.constraintlayout:constraintlayout（2.0.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.constraintlayout:constraintlayout（2.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.coordinatorlayout:coordinatorlayout（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.core:core-ktx（1.13.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.core:core-ktx（1.13.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.core:core-viewtree（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.core:core（1.13.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.core:core（1.13.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.cursoradapter:cursoradapter（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.customview:customview（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.documentfile:documentfile（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.drawerlayout:drawerlayout（1.1.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.dynamicanimation:dynamicanimation（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.dynamicanimation:dynamicanimation（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.emoji2:emoji2-views-helper（1.3.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.emoji2:emoji2（1.3.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.fragment:fragment（1.5.4）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.graphics:graphics-shapes-android（1.0.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.interpolator:interpolator（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.legacy:legacy-support-core-utils（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-common-jvm（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-livedata-core-ktx（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-livedata-core（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-livedata（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-process（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-runtime-android（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-runtime-ktx-android（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-viewmodel-android（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-viewmodel-ktx（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-viewmodel-savedstate-android（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.lifecycle:lifecycle-viewmodel（2.10.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.loader:loader（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.localbroadcastmanager:localbroadcastmanager（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.print:print（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.profileinstaller:profileinstaller（1.4.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.recyclerview:recyclerview（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.recyclerview:recyclerview（1.2.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.resourceinspection:resourceinspection-annotation（1.0.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.savedstate:savedstate-android（1.4.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.savedstate:savedstate-ktx（1.4.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.startup:startup-runtime（1.1.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.tracing:tracing（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.transition:transition（1.5.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.vectordrawable:vectordrawable-animated（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.vectordrawable:vectordrawable（1.1.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.versionedparcelable:versionedparcelable（1.1.1）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.viewpager2:viewpager2（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.viewpager:viewpager（1.0.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- androidx.webkit:webkit（1.14.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- com.fasterxml.jackson.core:jackson-annotations（2.15.3）：Copyright 2007-, Tatu Saloranta (tatu.saloranta@iki.fi)
- com.fasterxml.jackson.core:jackson-core（2.15.3）：Copyright 2007-, Tatu Saloranta (tatu.saloranta@iki.fi); Copyright © 2023 Werner Randelshofer, Switzerland. MIT License.; Copyright © 2023 Werner Randelshofer, Switzerland.; Copyright 2022 Tim Buktu
- com.fasterxml.jackson.core:jackson-databind（2.15.3）：Copyright 2007-, Tatu Saloranta (tatu.saloranta@iki.fi)
- com.fasterxml.jackson.datatype:jackson-datatype-json-org（2.15.3）：POM声明开发者：Tatu Saloranta；许可正文未单列权利人
- com.google.android.material:material（1.12.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- com.google.android.material:material（1.13.0）：POM声明开发者：The Android Open Source Project；许可正文未单列权利人
- com.google.errorprone:error_prone_annotations（2.15.0）：POM声明开发者：Eddie Aftandilian；许可正文未单列权利人
- com.google.guava:listenablefuture（1.0）：POM声明开发者：Kevin Bourrillion；许可正文未单列权利人
- org.jetbrains.kotlin:kotlin-stdlib（2.2.10）：POM声明开发者：Kotlin Team；许可正文未单列权利人
- org.jetbrains.kotlinx:kotlinx-coroutines-android（1.9.0）：POM声明开发者：JetBrains Team；许可正文未单列权利人
- org.jetbrains.kotlinx:kotlinx-coroutines-core-jvm（1.9.0）：POM声明开发者：JetBrains Team；许可正文未单列权利人
- org.jetbrains.kotlinx:kotlinx-serialization-core-jvm（1.7.3）：POM声明开发者：JetBrains Team；许可正文未单列权利人
- org.jetbrains:annotations（23.0.0）：POM声明开发者：JetBrains Team；许可正文未单列权利人
- org.jspecify:jspecify（1.0.0）：POM声明开发者：Kevin Bourrillion；许可正文未单列权利人
- FastDoubleParser (embedded in jackson-core)（NOTICE-pinned 522be16e145f43308c43b23094e31d5efcaa580e (embedded snapshot version unresolved)）：Copyright (c) 2023 Werner Randelshofer, Switzerland.
- SQLite (bundled via libsqlite3-sys)（3.45.0; Fossil 1066602b2b1976fe58b5150777cced894af1）：源码声明作者放弃版权；未据此猜测个人权利人
- :tauri-android（2.12.5）：Copyright (c) 2017 - Present Tauri Apps Contributors
- :tauri-plugin-android-archive（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-android-installer（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-android-predictive-back（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-android-system-bars（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-android-toast（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-android-volume-keys（0.1.0）：Copyright (c) 2026 Leo NING; Copyright (c) 2026 AkisameRin
- :tauri-plugin-dialog（2.8.4）：Copyright (c) 2017 - Present Tauri Apps Contributors
- :tauri-plugin-fs（2.7.1）：Copyright (c) 2017 - Present Tauri Apps Contributors
- :tauri-plugin-opener（2.7.2）：Copyright (c) 2017 - Present Tauri Apps Contributors
- com.android.tools.build:gradle（9.3.1）：POM声明开发者：The Android Open Source Project；许可未单列权利人
- org.jetbrains.kotlin:kotlin-gradle-plugin（2.2.10）：POM声明开发者：Kotlin Team；许可未单列权利人
- Gradle distribution（9.6.1 (wrapper declaration and cached distribution)）：许可/NOTICE注明多个上游；不把Gradle工具链版权归入HOMURA

系统字体机制参考：[Android Open Source Project](https://source.android.com/docs/core/fonts/custom-font-fallback)；字体文件由运行平台提供，不纳入本包分发。

APK 在 `assets/legal/corresponding-sources.zip` 额外提供全部对应源码及说明，保留原始路径、隐藏元数据和文件内容。先把 APK 作为 ZIP 打开，再提取此归档并解压即可得到完整文件；Android 工具可能过滤普通 assets 中的隐藏文件，以该归档为完整副本。前端内嵌资源也保留同一归档。
