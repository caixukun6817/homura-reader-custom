# HOMURA 功能细则

本文是 [`README.md`](../README.md) 的详细补充，收纳从主 README 精简出来的功能、导入书架、阅读器、本地存储与隐私、项目结构、开发发布等逐条说明。功能状态以代码为准。

> 本文部分结构与跨平台命令继承自 [HOMURA 上游](https://github.com/Leon-Ning-san/HomuraReader)。本定制版实际构建范围为 Android arm64，应用内更新已关闭；本版现状、验证边界及独立发行方式见 [DEVELOPMENT.md](../DEVELOPMENT.md) 与 [BUILDING.md](../BUILDING.md)。新增界面缩放为 75%–125%，设置首页保留三组阅读快捷项，新增阅读设置在二级页。

> 本鱼把书留在你的本地书架；阅读进度要不要跨设备，听你的。🐋

## 项目现状

| 项目 | 当前状态 |
| --- | --- |
| 发布版本 | `2.3.6`，`package.json`、`Cargo.toml`、`tauri.conf.json` 三处版本一致 |
| 桌面平台 | macOS / Windows / Linux |
| 移动平台 | 本定制版实际构建与包结构检查为 Android arm64-v8a；arm32 入口继承自上游，未验证 |
| 核心链路 | 导入、本地存档、恢复、分页/滚动阅读、目录跳转、进度记忆、多级书库、收藏、自定义封面、导入进度与失败重试；应用内更新在本版关闭 |
| 尚未完成 | 标签功能尚未实现；书签功能尚未实现 |
| 质量保障 | 2026-12-04 基线为 737 项单元测试通过与类型检查通过；尚未做本版 Android 真机功能测试，没有 ESLint 或完整 E2E |
| 许可 | MIT，完整条款见 [`LICENSE`](../LICENSE) |

## 功能概览

- **多格式书架**：EPUB / KEPUB、CBZ / ZIP 漫画压缩包、PDF、MOBI、TXT、Markdown 和图片文件夹。
- **多级书库与收藏**：可新建、改名、删除书库，书库内还能继续建子书库；书本可多选移入或跨库搬移，收藏页平铺展示全部收藏书。
- **两种阅读方式**：小说支持自动分页与纵向滚动；漫画支持单页、双页、首页单排和上下条漫。
- **本地进度记忆**：按书保存页码、阅读比例、方向、单双页、字号、字体、行距、页边距和条漫尺寸，重开自动续读。
- **导入与手动更新**：导入过程可取消、单本失败可重试，同名书会提示确认；本版已关闭应用内更新，后续版本需手动取得。
- **Material Design 3 界面**：10 套主题色、白昼 / 护眼 / 夜间三种表面，桌面与窄屏分别适配。
- **多语言界面**：简体中文 / English / 日本語，阅读器、设置、书库与导入流程均已接入，切换即时生效并记忆选择。
- **离线书库**：阅读与存储以本机为主，原文件、正文与封面不会上传。
- **可选 WebDAV 同步**：默认关闭，仅向你指定的服务器同步进度、收藏与书库；各设备需自行导入相同原文件，排版设置保留在本机。

## 导入与书架

- 点击右下角「导入」选择文件或文件夹；桌面端还支持把文件、目录直接拖进窗口。
- 文件选择支持多选，一次可以连续导入多种格式。Android 版通过「导入文件夹」打开系统目录选择器，递归导入所选目录中的支持格式。iOS Safari 不支持目录选择。
- 图片文件夹会按子目录自动拆成多本书；空书架首次启动时会放入示例漫画与示例轻小说。
- 「新建」可建立自定义书库，在书库内新建会得到子书库；支持拖入书本、多选移入、跨库移动与回到上级。每本书只属于一个书库，删除书库会保留原文件和阅读进度：直接收录的作品回到书架首页，子书库提升到被删书库的父级。
- 书库始终排在单本前；书库卡沿用书本卡结构，显示库内排序的第一本封面，后面两层薄叠影表现堆叠，正上方标注册数与「系列」。
- 导入文件夹时先预览目录树：可以选择保留层级、把子目录建成嵌套书库，也可以直接导入到书架或当前书库。根目录直属的作品放在书架首页；再次导入同一来源的目录会复用已建书库并更新归属，不会叠出一套新的。在书库中导入单独文件会归入当前书库。
- 书架与收藏支持类型筛选（全部 / 漫画 / 轻小说 / 其他），PDF 及不属于漫画、小说的书归入「其他」；还支持格式筛选（EPUB / CBZ / PDF / MOBI / TXT / Markdown）和三种排序（书名 / 最近添加 / 阅读进度）。默认按书名排序：数字按自然顺序排列，中文按拼音与英文字母混排。
- 手机书架支持在内容区左右滑动，按「全部 → 漫画 → 小说」切换分类，首尾不循环；顶部分类按钮仍可直接点选。
- 主页在同一个网格中紧接排列「继续阅读 → 书库 → 小说 → 漫画 → 其他」，不显示分类标题、不按类别强制换行；同类书本沿用所选排序，PDF 放在「其他」。继续阅读也可直接返回书库内上次阅读的作品。
- 阅读器顶栏的星星可收藏 / 取消收藏本书，独立书本也支持收藏。导航中的「收藏」平铺展示所有已收藏书本（包含库内书本），支持排序、搜索和格式筛选，不显示继续阅读卡或书库；导入书籍的收藏重启后保留，示例书收藏随本次示例保留。
- 卡片本身只负责打开与拖拽，删除 / 取消收藏统一走「选择」模式：收藏页的删除仅取消收藏，保留原书、书库归属和阅读进度；书架中的删除会移除书本。继续阅读卡片会在原有左侧窄栏中裁切展示封面，并向右渐变融入背景，不改变卡片尺寸；无封面时保留文字书脊。
- 点击桌面左上角的 HOMURA 主图标可返回主页，同时退出当前书库、多选和筛选，恢复默认书名排序。
- 导入与书架中已有作品同名的书本时，会提示确认，默认跳过，也可选择「仍然导入」保留独立版本。同批次导入也会检查重名，识别时忽略英文大小写、首尾空白及全半角差异，以解析后的书名为准。
- 搜索支持书名和书库名称；界面占位文案中的作者搜索尚未实现。
- 可以单本移除或清空书架。清除应用数据会同时删除本地书架记录。
- 标签功能尚未实现（书架筛选里没有标签入口）。

## 阅读器

### 布局与操作

- 分页阅读支持左到右、右到左（日漫）；选择「条漫」可切换为纵向长卷。
- 漫画支持单页 / 双页与「首页单排」；窗口宽度小于 `768px` 时强制按单页显示。
- 小说正文可选原始 / 方体 / 宋体 / 楷体 / 圆体，行距与页边距各有三档；字号可在 `14–28px` 之间拖动滑块或逐级调整，只提供偶数档。每页行数随字体、字号、行距、页边距和窗口自动重新计算，长段落也会继续分页，按书保留排版与阅读进度。
- 阅读设置的「封面」页签可选择本地图片作为自定义封面，支持恢复原封面；书架、继续阅读与书库封面同步更新，导入书籍的封面重启后保留，不修改原书文件。示例书封面仅在本次打开期间保留。
- 阅读设置分「外观 / 排版 / 操作 / 封面」四个页签，分类胶囊放在抽屉标题右侧；滚动区固定使用细滚动条。
- 漫画滚动阅读提供完整单张、适中宽幅、超宽满屏三档尺寸。
- 小说分页阅读支持竖排文字：在「翻页布局」下开启后，文字从上往下、各列从右往左排列；单双页、字号和行距仍可调整，横竖排切换与重开按书恢复。
- 翻页方式可选圆角覆盖式滑动、跟手卷页、淡入和条漫；上一页沿同一纸面轨迹逆向还原。条漫沿用长卷阅读，切回分页时恢复之前的左右方向。
- 全屏按钮默认只在 Windows 的阅读器与主页顶栏显示；其他系统可在「设置 → 调试」中强制显示。
- 阅读工具栏在无操作 2.2 秒后自动隐藏；设置抽屉或目录抽屉打开时不会自动隐藏。手机端抽屉可从顶部拖拽条或卡片留白处上拖到状态栏下方，下拉先回默认档、继续下拉才关闭。
- 阅读书库内作品时，目录抽屉的「本目录」分类按进入阅读器时的书库顺序显示所有书本，并高亮当前书本。末页继续向后翻会打开下一本首页，首页向前翻会打开上一本末页；首本和末本不循环。鼠标、触屏和键盘翻页共用此规则，单本不启用跨书阅读。
- 鼠标和触屏均支持横向跟手翻页；默认画布左侧 30% 与左方向键一致，右侧 30% 与右方向键一致，中间 40% 切换工具栏。长按达到 300ms 或移动达到 8px 后不再视为点击，滑动不足翻页距离会回弹。
- 「阅读设置 → 操作」和全局阅读设置可分别保存小说、漫画的左 / 中 / 右轻点与双击动作，支持默认、上一页、下一页、工具栏、目录、阅读设置、图片预览和无操作；双击不提供默认选项。显式上一页 / 下一页保持阅读顺序，默认动作随方向反转。分配双击动作后，相应单击最多等待 280ms，双击不会先触发单击。
- 可独立开关滑动翻页；Android 还可设置单击小说插图预览、双指缩放、预览双击放大、下滑关闭与捏合关闭。自定义轻点动作优先于默认插图预览；关闭手势后仍可用预览关闭按钮或系统返回退出。分类恢复默认只影响当前小说或漫画配置。
- 目录支持 PDF 书签、漫画页码与小说/EPUB 章节跳转；PDF 没有书签时目录栏仍显示页码网格。目录状态不会持久化，书签功能尚未实现。

### 主题与表面

10 套主题色：森系绿、薄荷青、海盐青、深海蓝、鸢尾紫、兰花紫（默认）、樱雾粉、落日赤陶、琥珀金、橄榄青。

三种阅读表面：白昼、护眼、夜间。护眼模式会给漫画图片叠加柔和暖色滤镜；切换背景时会同步更新原生窗口标题栏和窗口底色。

设置首页按卡片展示偏好，二级页提供完整选项。外观页可独立开启纯黑偏好，仅在夜间生效；跟随系统时自动应用，启动与原生窗口底色同步恢复。

### 快捷键

| 按键 | 作用 |
| --- | --- |
| `←` / `→` | 上一页 / 下一页；右到左模式会反转翻页方向 |
| `Space` | 下一页 |
| `↑` / `↓` | 上一页 / 下一页 |
| `Esc` | 逐层退出：先关设置/目录抽屉，再唤出工具栏，最后退出阅读器 |
| `F` | 进入 / 退出全屏；桌面端走 Tauri 原生窗口 API |

滚动模式保留原生纵向滚动，方向键和空格可按屏前后移动。输入框获得焦点时，键盘快捷键会自动让位。

Android 端可在「设置 → 外观与阅读」里打开「音量键翻页」：音量加键上一页、音量减键下一页，默认关闭。打开抽屉或设置面板时音量键会交还系统调节音量。

## 本地存储与隐私

- IndexedDB 数据库名为 `homura_shelf`，包含 `books`、`sources`、`progress`、`collections`、`metadata` 五个对象仓库，分别保存书籍元数据与封面、原始文件来源、阅读进度、书库归属与镜像提交版本。旧书架会自动升级。
- Tauri 包会把书目、封面缩略图、书库归属与阅读进度镜像到 `$APPDATA/homura-metadata/homura.sqlite3`（WAL）。启动时核对 IndexedDB 和 SQLite 的提交版本。首次启用、版本不同或存在待恢复标记时，从 IndexedDB 重建镜像。
- 书架封面优先由 Rust `image` 解码并缩到最长边 480px；AVIF 等原生不支持的格式、旧安装缺少命令或非 Tauri 环境会回退 Canvas / OffscreenCanvas。原生安全上限与像素上限不会继续交给 JS 重试。
- Tauri 平台（含桌面）优先把原文件写入应用私有 AppData，容量只受磁盘剩余空间限制；桌面普通文件仍保留 `FileSystemFileHandle` 零拷贝引用，无句柄或原生写入失败才回退 OPFS 与 IndexedDB Blob。桌面 EPUB / CBZ 会在解析前 staging 到 AppData，让 Rust 直接随机读取 ZIP 条目；原生失败时仍按 AppData、OPFS、句柄、Blob 逐层恢复或回退 JSZip。
- 桌面原生 ZIP 通道只接受 `homura-native-sources` 下的路径，EPUB / CBZ 条目按需解到 AppCache，并按最近访问时间保留 24 个文件 / 192MB；安全限制与资源超限错误不会回退到 JSZip。
- 设置页的「存储与数据」在原生环境显示磁盘总容量、HOMURA / 其他应用 / 剩余可用三段占用，并单独列出书库原始文件与缓存、WebView 本地数据；浏览器调试环境回退到 WebView 配额估算。
- 原生导入 EPUB / CBZ / ZIP 的单文件上限为 16 GiB，其他格式为 4 GiB。超过 4 GiB 的压缩包仅使用原生通道，失败后不会整包加载到 WebView；浏览器环境不支持这类大文件。
- 导入后会检查存储配额；已用空间达到 85% 或剩余不足 200 MB 时会提示。
- 阅读进度写入做了 350 ms 防抖，并在关闭阅读器、页面卸载或切到后台时补写。
- 本定制版关闭应用内更新检查、下载、安装与远程更新日志请求；原项目发行与本版维护分别进行。
- `localStorage` 保存主题偏好、表面模式、翻页过渡样式、阅读器默认排版、小说 / 漫画各自的阅读操作、桌面侧栏折叠状态、封面缩略图迁移版本与 SQLite 镜像 dirty 标记等。
- 每本书会记住阅读方向、单双页、首页单排、字号、字体、行距、页边距和条漫尺寸；目录状态不会持久化，书签功能尚未实现。
- 应用不上传原文件、书籍内容或封面。主动启用 WebDAV 后，进度、收藏、书库名称与归属及内容指纹会发送到你指定的服务器；各设备需自行导入相同原文件，排版设置仍保留在本机。
- WebDAV 需已存在的 HTTPS 目录、强 ETag 与条件写入支持；原生环境的连接凭据可保存在应用私有文件，纯浏览器环境的密码只用于当前会话，删除连接会请求清除凭据。真实 NAS 与 Android 完整同步链路仍未实测，服务器要求与协议见 [`references/sync-protocol.md`](../references/sync-protocol.md)。
- 清除应用本地数据会一起清掉书架记录；元数据同步不备份原文件，重要文件请保留原始副本。
- 界面字体使用系统字体栈，不随代码中字体名称推断已捆绑字体文件；开发 Tailwind 运行时本地提供，生产构建预编译为静态 CSS，PDF 运行资源及所需许可随包保留。

## 项目结构

```text
homura-reader/
├── index.html                  # Vite 入口，首帧前加载 homura-boot.js 恢复主题
├── vite.config.js              # Vue 插件、相对路径 base、PDF 资源同步、生产 Tailwind 预编译
├── tsconfig.json               # 类型检查配置（allowJs 渐进迁移，strict 已开）
├── AGENTS.md                   # 项目协作与实现约束（动代码前先读）
├── src/
│   ├── main.ts                 # createApp + Pinia
│   ├── App.vue                 # 总布局、侧栏/底栏骨架、书架筛选排序、FAB、离屏分页测量器
│   ├── types.ts                # Book / BookSource / ReaderPage / Collection / ReadingProgress 等核心领域类型
│   ├── assets/
│   │   ├── homura.css          # 样式入口，只有 6 行 @import
│   │   └── styles/             # tokens / base / library / overlays / controls /
│   │                           # canvas / legacy / theme-picker / content / mobile-sheets
│   ├── stores/                 # 9 个 setup store：theme / shelf / reader / ui / settings / importProgress / updates / sync / runtimeLogs
│   ├── services/               # 65 个：解析、存储、平台适配、原生桥接、更新、i18n、WebDAV 同步（不依赖 Vue / Pinia）
│   │   ├── parsers.ts / epubParser.ts / epubType.ts   # 解析调度与漫画/小说判定
│   │   ├── pagination.ts       # 小说智能分页、章节与图片页构建
│   │   ├── pdf.ts / mobi.ts / markdown.ts / textEncoding.ts
│   │   ├── storage.ts / nativeMetadata.ts / nativeStorage.ts / opfs.ts / restore.ts / progress.ts
│   │   ├── nativeRuntime.ts / nativeArchive.ts / nativeImport.ts / coverThumb.ts
│   │   ├── collections.ts / collectionReading.ts / bookTitles.ts / shelfSections.ts
│   │   ├── syncModel.ts / syncIdentity.ts / syncSnapshot.ts / syncEngine.ts / syncPersistence.ts / webdav.ts
│   │   ├── runtimeLogs.ts / runtimeLogExport.ts
│   │   └── updates.ts / updateDownload.ts / external.ts / readerGestures.ts / archiveAccess.ts / sanitize.ts 等
│   ├── locales/                # 界面文案：中文原文作 key，en / ja 覆盖
│   ├── composables/            # 15 个：useImporter / useViewport / useShortcuts / useSheetDrag / useSheetSpring / useI18n /
│   │                           # useShelfDialogs / useScrollBounce / useDuplicateImport /
│   │                           # useReaderBackDismiss / useAndroidBackExit / useSettingsTransition /
│   │                           # useVolumeKeys / usePanelResizeTransition / useSpringExpand
│   └── components/             # 49 个 SFC：SideNav、LibraryHeader、BookShelf、BookCard、MobileBottomSheet、SyncSettings、
│                               # ReaderModal、PaginatedView、WebtoonView、DesktopIsland、SettingsView 等
├── tests/                      # 70 个 .test.mjs（node:test + jsdom）
├── scripts/                    # check-dark-glow / free-dev-port / generate-icons / release-notes /
│                               # sync-android-icons / patch-android-manifest
├── references/                 # MD3 组件写法、token、系统布局、桌面灵动胶囊、bottom sheet、WebDAV 同步协议
├── src-tauri/                  # Tauri 2 壳、Rust 命令（含 sync_webdav、log_export）、6 个本地 Android 插件、权限与打包配置
├── public/homura-boot.js       # 首帧前的同步引导脚本（CSP 禁内联，不能挪回 index.html）
├── public/vendor/              # 开发环境运行时 Tailwind；生产构建转静态 CSS
├── design-preview/             # 设计原型与截图，不是生产代码
└── .github/workflows/          # 三平台桌面与 Android 自动构建
```

services / stores / composables 三层已全部迁移为 TypeScript（`components/` 的 `<script setup>` 也已是 `lang="ts"`）。PDF、Markdown 安全渲染和分页测量需要 DOM / Canvas，因此 `services/` 并非全部是纯逻辑模块；`stores/` 负责状态与动作，`components/` 负责视图与交互。翻页引擎 `PaginatedView.vue` 与 `WebtoonView.vue` 直接操作 DOM 和 Web Animations API，不通过 `v-for` 重渲染翻页画面。

## 常用命令

```bash
npm install
npm run dev        # tauri dev，Tauri 会自动执行 Vite 开发前置命令
npm run build      # tauri build，Tauri 会先构建前端再打包安装包
```

| 命令 | 作用 |
| --- | --- |
| `npm test` | `node --experimental-strip-types --test tests/*.test.mjs`，737 条用例，覆盖解析、书名排序、同名识别、书库归属、目录分组、阅读手势、翻页几何、抽屉拖动、多语言、WebDAV 同步与阅读模式恢复 |
| `npm run typecheck` | `vue-tsc --noEmit`，类型检查（当前 0 报错） |
| `npm run dev:vite` | 只启动 Vite 开发服务器，端口固定为 `5173`，支持 HMR |
| `npm run build:vite` | `check:dark-glow` + 构建前端到 `dist/`，是最快的构建验证 |
| `npm run dev` | 启动 Tauri 开发窗口；`beforeDevCommand` 自动运行 Vite |
| `npm run build` | 构建桌面安装包；`beforeBuildCommand` 自动构建前端 |
| `npm run icons:generate` | 从 `src-tauri/app-icon.png` 母版生成各平台图标，并同步网页、启动页和已初始化的 Android 工程 |
| `npm run android:init` | 初始化 Android 工程 |
| `npm run android:dev` | 运行 Android 开发版 |
| `npm run android:build` | 同时构建 Android arm64 / arm32 release APK，需要本地 release keystore |
| `npm run android:build:arm64` | 只构建 Android arm64 release APK |
| `npm run android:build:arm32` | 只构建 Android arm32（armeabi-v7a）release APK |
| `npm run android:build:debug` | 同时构建 Android arm64 / arm32 debug APK |
| `npm run check:dark-glow` | 扫描夜间白色泛光（`build:vite` 会自动执行） |
| `npm run tauri` | 直通 Tauri CLI |

桌面构建产物位于 `src-tauri/target/release/bundle/`。Vite 资源通过相对路径加载，不能直接双击 `dist/index.html` 以 `file://` 打开；请使用开发服务器或本地静态服务器。

`vite.config.js` 中的 PDF 资源同步插件会把 cmaps、标准字体、wasm 和 ICC 资源复制到 `public/pdfjs/`。该目录是构建产物并已加入 `.gitignore`，不要提交。

## 构建环境依赖

- Node.js 22+
- Rust stable ≥ 1.77.2
- 对应平台的 Tauri 2 构建依赖

macOS 需要 Xcode Command Line Tools；Windows 需要 WebView2 与 MSVC 构建工具；Linux 需要 WebKitGTK 4.1、AppIndicator、librsvg 和 patchelf。以 Ubuntu 为例：

```bash
sudo apt-get install libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf
```

## 开发与发布

开发和代码约束以仓库根目录的 [`AGENTS.md`](../AGENTS.md) 为准。提交前至少运行：

```bash
npm test          # 单元测试（737 条）
npm run typecheck # vue-tsc 类型检查
npm run build:vite
```

提交信息使用 Conventional Commits：`feat:`、`fix:`、`perf:`、`refactor:`、`docs:`、`build:`、`ci:`、`chore:`。发版时需同步修改以下三处版本号：

- `package.json`
- `src-tauri/Cargo.toml`
- `src-tauri/tauri.conf.json`

上游保留多平台 CI：tag 推送自动构建桌面与 Android 产物，手动触发保留 artifacts。本次定制源码发布清单不纳入该自动 Release 工作流；当前仅准备已自建的 Android arm64 包，未配置远端自动构建。后续 CI、权限和签名独立适配，详见 [BUILDING.md](../BUILDING.md)。

## 已知限制

- 不支持 DRM 加密书籍、AZW3 / KF8、旧版 Huffman 压缩 MOBI 和加密 PDF。
- PDF 按固定版式渲染，不能改字号或重排；EPUB 的固定版式、复杂 CSS 和自定义字体也不能完整还原。
- 目录可以跳转，但目录状态不保存；书签功能尚未实现。
- 书架搜索只匹配书名与书库名，不支持作者搜索或标签筛选。
- macOS 安装包尚未签名/公证，首次启动需要手动放行。
- 项目提供书名排序、同名识别、书库归属、目录分组、手势判定、翻页几何、抽屉双档拖动、多语言词典、WebDAV 同步和阅读模式恢复等单元测试（`npm test`，737 条），配合 `npm run typecheck` 做类型检查；但没有 E2E、覆盖不到完整阅读流程，也没有 ESLint，改动后仍需执行构建并手动回归关键阅读流程。
