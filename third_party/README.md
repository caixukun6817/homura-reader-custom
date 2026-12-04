# 随附第三方源码

这里保留发行物中需要提供的对应源码，许可和版本分别沿用各组件的原始声明。它们与 HOMURA 自身的 MIT 代码分别授权；没有把这些组件改称原创或重新许可为 MIT。

## Liberation Fonts 1.07.4

- 来源：[liberationfonts/liberation-1.7-fonts](https://github.com/liberationfonts/liberation-1.7-fonts/tree/dbeb786b4ede1eaec2ec5cb8d3b75d21641e2a35)。
- 精确提交：`dbeb786b4ede1eaec2ec5cb8d3b75d21641e2a35`，Makefile 的版本为 `1.07.4`。
- 官方提交归档 SHA-256：`05a8cc739f41d33fbc6d18f83f597cbebb91725bba028d7f1e36f7a211173abd`。
- 完整保留 29 个文件，包括 FontForge SFD、Makefile、导出脚本、COPYING、License.txt、AUTHORS 和辅助资料。源码没有修改，也没有在本次准备中执行字体重建。
- PDF.js 6.4.299 说明其随附 LiberationSans 字体为未修改的 1.07.4；对应字体按 GPLv2 加原始字体例外提供，并非采用 Liberation 2.x 的 OFL。

这些源码同时作为 APK 的普通 `assets/legal/third_party/liberation-fonts-1.07.4/` 文件保留，用 ZIP 工具解压 APK 即可取得；仓库源码也提供相同文件。前端内嵌资源另保留一份相同副本。开发时直接使用此目录，无需从原生库还原源码。

原始 Makefile 和 README 描述 FontForge 构建。需要修改字体时，遵守 License.txt 的命名、商标与源码提供要求，将生成字体接入本地 pdf.js 标准字体资源后重新构建、使用自己的维护签名安装；没有要求使用原维护者的私钥。此处提供的是上游构建材料，未宣称字体输出可逐字节复现。

## MPL 2.0 Rust 组件

`mpl/` 保存以下精确 Cargo 包的对应源码；除下文注明的发布元数据调整外，Rust 实现、锁文件和许可文本均保持原样：

- cssparser 0.37.0
- dtoa-short 0.3.5
- selectors 0.38.0
- option-ext 0.2.0
- cssparser-macros 0.7.1（构建侧）

源码由匹配当前 Cargo 锁定版本的 registry 缓存复制，保留原有文件和声明。Cargo 下载链接、锁定 SHA-256、许可全文和用途记录在根目录 [THIRD_PARTY.json](../THIRD_PARTY.json)；MPL 的文件级义务继续适用。此目录及所需许可也随 APK 的 `legal/` 资源保留。

cssparser 0.37.0 的 `.gitignore` 追加了带 HOMURA 标记的 `!/Cargo.lock` 规则，使完整对应源码可连同随包锁文件一起提交。修改仅涉及 Git 发布元数据；全部 Rust 源文件、锁文件和许可正文仍与原 registry 包一致。原始 `.gitignore` 的 SHA-256 为 `0b944a5f5edfe3dca4796907e63f537a0e919630df66dca7945d51ba4e3c8051`，发布副本的变更记录见根机器清单。

本目录的源码副本不意味着整个应用都采用 GPL 或 MPL，也不改变对应组件的条款。修改后重新分发时应分别满足各组件的实际义务。

APK 在 `assets/legal/corresponding-sources.zip` 额外提供全部对应源码及说明，保留目录路径、隐藏元数据及所注明的发布元数据调整。先把 APK 作为 ZIP 打开，再提取此归档并解压即可得到完整文件；Android 工具可能过滤普通 assets 中的隐藏文件，以该归档为完整副本。前端内嵌资源也保留同一归档。
