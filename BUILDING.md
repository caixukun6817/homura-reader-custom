# 构建说明

本仓库基于 [HOMURA 上游](https://github.com/Leon-Ning-san/HomuraReader) 2.3.6。应用版本保持 `2.3.6`，独立发行标签标记定制构建。锁文件随源码保留，生成工程、依赖缓存和签名私钥不随仓库提供。

## 已使用的环境

| 项目 | 已使用版本 |
| --- | --- |
| 宿主 | Android ARM64 上的 Ubuntu 24.04 / proot |
| Node.js / npm | 24.22.1 / 11.19.1 |
| Rust / Cargo | 1.100.1 / 1.100.1 |
| Java | OpenJDK 21 |
| Android NDK | 29.0.14206865 |
| Android build-tools | 36.0.0 |
| 输出 | Android arm64-v8a release APK |
| APK SDK | minSdk 24，targetSdk 37 |

上游声明 Node.js 22+、Rust 1.77.2+；当前锁定依赖的最低工具链兼容性没有逐一回测。proot 环境使用了本地可运行的 Android 构建工具，尚未完成无缓存新环境的独立复现，因此不承诺所有平台照抄版本即可得到逐字节相同产物。

## 安装依赖和前端

```bash
npm ci
npm run dev:vite
```

Vite 固定使用 5173 端口；`dev:vite` 会先校验本机开发用 Tailwind 3.4.16。该缓存文件不随源码分发，缺失时从官方 `https://cdn.tailwindcss.com/3.4.16` 获取并核对固定大小和 SHA-256；已有匹配文件时无需联网，也可单独执行 `npm run dev:vendor` 准备它。生产构建直接使用锁定的 Tailwind 编译器，不需要这份 CDN 运行时。桌面开发使用 `npm run dev`，它会自行启动前端。不要直接用 `file://` 打开构建后的页面。

按改动范围执行检查：

```bash
npm run typecheck
npm test
npm run build:vite
```

生产构建会预编译 Tailwind 并同步 pdf.js 的 CMap、字体、WASM 和 ICC 资源；不得删除这些资源或相应许可文件。项目许可与第三方声明需要与发行物一同保留。

## Android

准备 JDK、Android SDK / NDK、Rust Android target 与 Tauri Android 构建依赖，再生成本机工程：

```bash
rustup target add aarch64-linux-android
npm run android:init
```

按照本机 SDK / NDK 位置设置 `JAVA_HOME`、`ANDROID_HOME`、`ANDROID_NDK_HOME` 和相应链接器。生成的工程位于 `src-tauri/gen/android`，不应加入源码发布清单。

签名须在生成的 Gradle 工程配置 release keystore；私钥、别名和密码通过本地安全配置或环境变量注入，不写入公开源码。`android:init` 可能重新生成工程，重新初始化后需要复核 release 签名配置。当前维护私钥不会提供；其他人构建的包默认不能冒充本维护签名。

```bash
npm run android:build:arm64
```

典型输出位置为 `src-tauri/gen/android/app/build/outputs/apk/arm64/release/app-arm64-release.apk`。打包后用 Android build-tools 核对签名、包名、SDK、ABI 和 16 KB ZIP / ELF 对齐，并核对实际内嵌前端与许可资源。构建记录中的 SHA-256 应从最终签名 APK 计算。

## 桌面与 CI

上游保留 `npm run build` 作为桌面入口，需安装对应系统的 Tauri 依赖。本定制发行未构建或验证 Windows、macOS、Linux 或 Android arm32 包。

本次源码发布清单不包含上游自动 Release 工作流。后续 CI 将分别配置构建目标、权限和签名，避免标签推送产生未经核对的发行资产。

## 发布证明与限制

Release 的每个自建资产都记录实际文件大小、SHA-256、应用版本和独立发行标签。公开构建证明不含密钥、绝对本机路径或完整构建日志。

2026-12-04 的功能测试与浏览器检查属于已记录的基线；文档和许可资源整理不会被描述为新一轮真机验收。尚未做的测试及后续计划见 [DEVELOPMENT.md](DEVELOPMENT.md)。
