<div align="center">

# ONGIKAN

**编译器 · 实时图形 · 开发者工具 —— 一个人的多线程实验室**

![public repos](https://img.shields.io/badge/public%20repos-37-1f6feb?style=flat-square) &nbsp; ![perfmon](https://img.shields.io/github/v/release/ONGIKAN/perfmon?style=flat-square&label=perfmon&color=3fb9cc) &nbsp; ![lua-node-studio](https://img.shields.io/github/v/release/ONGIKAN/lua-node-studio?style=flat-square&label=lua-node-studio&color=2fbfa0)

37 个公开仓库 ｜ 12 个能直接打开的线上页面 ｜ 23 个有正式 Release 的仓库（Rust / Dart / TypeScript）

[主线项目](#-主线项目有正式-release) ・ [在研与演示](#-在研与演示无-release有页面) ・ [Fork 与存档](#-fork-与存档) ・ [全部仓库索引](#-全部-37-个仓库)

</div>

---

> **最新交付 · 2027-01-02**　新仓 [`crppe`](https://github.com/ONGIKAN/crppe)（three.js 的 WebGPU 路径追踪器，官网即实时演示）・ `rayon-path-tracer-wasm` 线上 CPU 渲染修复（Service Worker 补跨源隔离头，Pages 上不再是"点了没反应"）・ `lumen v0.24.0`　—— 本页版本号与索引已按 2027-01-02 的 GitHub API 实测重核。

## 🚀 主线项目（有正式 Release）

| 项目 | 是什么 | 最新版本 | 入口 |
|:--|:--|:--|:--|
| **[perfmon](https://github.com/ONGIKAN/perfmon)** | 零依赖的 Windows 悬浮系统性能监视器。Rust 手写 win32，无渲染循环、无后台线程、无第三方库，单 exe 约 359.5 KiB，盯 CPU / 内存 / GPU / 磁盘 / 网络 / 进程；网卡速率被误报时按多帧证据放行（连续 3 帧超上限才判不可信），不可信状态直接在主界面出提示行（不再只在诊断文本里）；右键菜单「诊断信息」可查版本 / 构建 / DPI 感知 / 显示器 DPI / 刷新间隔，并能一键复制成纯文本 | `v1.0.18` | [官网](https://ongikan.github.io/perfmon/) ・ [Release](https://github.com/ONGIKAN/perfmon/releases/tag/v1.0.18) ・ 资产 `PerfMon.exe` |
| **[cobbox](https://github.com/ONGIKAN/cobbox)** | 轻量 2D 积木游戏创作平台：Blockly 积木 → IR 编译 → Phaser 4 运行时。Web 优先，触屏可玩，中英双语 | `v0.17.3` | [官网](https://ongikan.github.io/cobbox/) ・ [Release](https://github.com/ONGIKAN/cobbox/releases/tag/v0.17.3) |
| **[lua-node-studio](https://github.com/ONGIKAN/lua-node-studio)** | Flutter 可视化节点式 Lua 编程器：拖拽节点生成 Lua 代码，内置 Lua 5.3 运行时、算法模块节点与 AI 对话生成节点图；工程文件原子写（tmp + flush + rename，写一半崩了旧档仍可读）；工程列表元数据的读-改-写进串行链（并发登记/删除/改名不再互相覆盖条目）；首页入口在后台 isolate 判存档可用性（检查中不可点）；165 个自动化测试 | `v1.7.18` | [官网](https://ongikan.github.io/lua-node-studio/) ・ [Release](https://github.com/ONGIKAN/lua-node-studio/releases/tag/v1.7.18) |
| **[lumen](https://github.com/ONGIKAN/lumen)** | 自举的小语言编译器：Rust 后端 + C 代码生成 + Cranelift JIT，覆盖 P0–P6 工程能力，带 9 内核 × 11 语言基准 | `v0.24.0` | [官网](https://ongikan.github.io/lumen/) ・ [Release](https://github.com/ONGIKAN/lumen/releases/tag/v0.24.0) |
| **[FluentL](https://github.com/ONGIKAN/FluentL)** + **[FluentL-releases](https://github.com/ONGIKAN/FluentL-releases)** + **[FluentL-site](https://github.com/ONGIKAN/FluentL-site)** | FluentL 本地 LBM 流体仿真桌面工具（Rust）：STEP/STL 几何 → 均匀笛卡尔格点 → CPU/GPU 求解，同一工作台看切片云图、体云图、壁面云图、流线与迹线；`FluentL` 是源码仓（Rust，27 MB，无 Release），`FluentL-releases` 只托管 MSI / APK 附件，`FluentL-site` 是官网静态站，下载入口全部回指 Release | `V0.1.45`（安装包仓） | [官网](https://ongikan.github.io/FluentL-site/) ・ [Release](https://github.com/ONGIKAN/FluentL-releases/releases) |

## 🧪 在研与演示（无 Release，有页面）

这些仓没有打正式版本，只有能直接点开的演示页，或仍是源码形态 —— 版本号一律不编。

| 项目 | 是什么 | 状态 | 打开 |
|:--|:--|:--|:--|
| **[crppe](https://github.com/ONGIKAN/crppe)** | 给 three.js 用的 WebGPU 路径追踪渲染器：零构建单文件 ES module，`import { createPathTracer }` 即把任意 `THREE.Scene` 从光栅化切到真路径追踪。CPU 侧 SAH 分箱 BVH、WGSL compute megakernel、MIS、à-trous 降噪、瓦片自适应采样。官网首屏右侧就是它的实时渲染 | 新仓（2027-01-02），演示页 | [官网/在线体验](https://ongikan.github.io/crppe/) |
| **[ai-tank-arena](https://github.com/ONGIKAN/ai-tank-arena)** | AI 坦克大乱斗：单文件 17 台坦克混战，含神经网络策略 NEURO 迭代版 | 演示页 | [试玩](https://ongikan.github.io/ai-tank-arena/) |
| **[lua-mindscape](https://github.com/ONGIKAN/lua-mindscape)** | 把 Lua 求值过程看成一条活的 AST 轨迹，可交互原型、双语、可装成 PWA | 原型 | [打开](https://ongikan.github.io/lua-mindscape/) |
| **[lua-wasm-editor](https://github.com/ONGIKAN/lua-wasm-editor)** | 浏览器内 Lua 学习编辑器：纯 Rust 的 Lua 5.4 解释器编译成 WASM，零后端 | 演示页 | [打开](https://ongikan.github.io/lua-wasm-editor/) |
| **[super-moyu](https://github.com/ONGIKAN/super-moyu)** | 超级墨影 28 号赛车 · three.js 结构交互展示（安徽理工大学方程式赛车队） | 展示页 | [打开](https://ongikan.github.io/super-moyu/) |
| **[E31-race-car](https://github.com/ONGIKAN/E31-race-car)** | E31 赛车 · three.js 结构交互演示页（华汽车队 FSEC） | 展示页 | [打开](https://ongikan.github.io/E31-race-car/) |
| **[rayon-path-tracer-wasm](https://github.com/ONGIKAN/rayon-path-tracer-wasm)** | Rust + rayon 多核 CPU 路径追踪渲染器的 WASM 网页版，同仓还带 GPU 双模式编辑器。Pages 上没有 COOP/COEP 响应头，页面用 Service Worker 自己补齐（首次访问自动重载一次），拿不到隔离时退化为单线程渲染而不是拒绝启动 | 演示页（入口在子路径） | [CPU 经典渲染页](https://ongikan.github.io/rayon-path-tracer-wasm/web/index.html) ・ [编辑器](https://ongikan.github.io/rayon-path-tracer-wasm/web/editor.html) |
| **[rayon-path-tracer-gpu-wasm](https://github.com/ONGIKAN/rayon-path-tracer-gpu-wasm)** | 上一项的 GPU 后端独立 crate：cubecl 0.10 / WebGPU，刻意不带 `atomics`，让 wgpu 的 non-atomic 特性直接生效 | 库（无页面） | 看[源码](https://github.com/ONGIKAN/rayon-path-tracer-gpu-wasm) |
| **[inkleaf](https://github.com/ONGIKAN/inkleaf)** | InkLeaf 0.6：Rust + Tauri 2 + wasm 重写的安卓触屏 / 触控笔矢量绘图编辑器，优先适配小米平板 9 Pro Max（MITNC-1.0） | 开发中（未发版、暂无页面） | 看[源码](https://github.com/ONGIKAN/inkleaf) |

## 🍴 Fork 与存档

| 仓库 | 来源 | 说明 |
|:--|:--|:--|
| **[argkit](https://github.com/ONGIKAN/argkit)** | **fork 自** [minimistjs/minimist](https://github.com/minimistjs/minimist) | 上游 v1.2.8（MIT）的 ONGIKAN 变体，**不是原创项目**：加了可选 `camelCase` 选项与入参防御性归一化，178 条测试全绿，版本 `v1.2.8-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[color-convert-ongikan](https://github.com/ONGIKAN/color-convert-ongikan)** | **fork 自** [Qix-/color-convert](https://github.com/Qix-/color-convert) | 上游 3.1.3（MIT）的变体，**不是原创项目**：新增 WCAG 2.1 相对亮度与对比度两个 helper（`contrast.js`）、具名导出 `contrast`、TypeScript 声明与 tsd 断言、`NOTICE` 署名；`npm test`（xo + tsd + 两套断言）通过，版本 `3.1.3-ongikan.1` |
| **[slugify-ongikan](https://github.com/ONGIKAN/slugify-ongikan)** | **fork 自** [sindresorhus/slugify](https://github.com/sindresorhus/slugify) | 上游 v4.0.1（MIT）的 ONGIKAN 变体，**不是原创项目**：新增 `preserveTrailingUnderscore` / `preserveLeadingDash` 两个选项与 `slugifyMany` 批量 helper，87 条测试通过，版本 `v4.0.1-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[yocto-queue-ongikan](https://github.com/ONGIKAN/yocto-queue-ongikan)** | **fork 自** [sindresorhus/yocto-queue](https://github.com/sindresorhus/yocto-queue) | 上游 v1.2.2（MIT）的变体，**不是原创项目**：新增 `last()`、`contains()`、`toArray()` 三个队列方法，补 `index.d.ts` 类型声明与 tsd 类型断言，`npm test`（ava + tsd）10 tests 通过，版本 `v1.2.2-ongikan.1`。上游 LICENSE 与 `NOTICE` 署名原样保留 |
| **[onetime-ongikan](https://github.com/ONGIKAN/onetime-ongikan)** | **fork 自** [sindresorhus/onetime](https://github.com/sindresorhus/onetime) | 上游 v8.0.0（MIT）的变体，**不是原创项目**：新增 `isWrapped()` 谓词与 `reset()` 复位一次性状态，并把 `callCount()` 的入参校验提前成明确的 `TypeError`，`npm test`（xo + ava + tsd）10 tests 通过，版本 `v8.0.0-ongikan.1`。上游 LICENSE 与 `NOTICE` 署名原样保留 |
| **[uint8array-extras-ongikan](https://github.com/ONGIKAN/uint8array-extras-ongikan)** | **fork 自** [sindresorhus/uint8array-extras](https://github.com/sindresorhus/uint8array-extras) | 上游 v1.6.0（MIT）的变体，**不是原创项目**：新增小端序读取器 `getUintLE()`、`indexOf()` / `includes()` 的 `fromIndex` 搜索起点、`uint8ArrayToHex()` 的 `delimiter` 分隔符选项；同步 `index.d.ts` 类型声明，`npm test`（xo + ava + tsc）52 tests 通过，版本 `v1.6.0-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[filter-obj-ongikan](https://github.com/ONGIKAN/filter-obj-ongikan)** | **fork 自** [sindresorhus/filter-obj](https://github.com/sindresorhus/filter-obj) | 上游 v6.1.0（MIT）的变体，**不是原创项目**：谓词除函数与键名集合外新增 RegExp 支持，新增 `{deep: true}` 递归过滤嵌套纯对象 / 数组（WeakMap 守循环引用）与 `{includeNonEnumerable: true}` 保留不可枚举自有属性；同步 `index.d.ts`，`npm test`（xo + ava + tsd）28 tests 通过，版本 `v6.1.0-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[round-to-ongikan](https://github.com/ONGIKAN/round-to-ongikan)** | **fork 自** [sindresorhus/round-to](https://github.com/sindresorhus/round-to) | 上游 v8.0.1（MIT）的变体，**不是原创项目**：在按小数位四舍五入之外新增 `roundToSignificant()`（按有效数字位数）、`roundToMultiple()`（按最近倍数）与 `roundTo()` 的数组映射；同步 `index.d.ts`，`npm test`（xo + node --test）20 tests 通过，版本 `v8.0.1-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[algorithms-in-dart-ongikan](https://github.com/ONGIKAN/algorithms-in-dart-ongikan)** | **fork 自** [code-shoily/algorithms-in-dart](https://github.com/code-shoily/algorithms-in-dart) | 上游 1.0.0（MIT，纯 Dart、零运行时依赖）的变体，**不是原创项目**：新增 Shell 排序（`lib/sorts/shell_sort.dart`）、双调鸡尾酒排序（`lib/sorts/cocktail_sort.dart`）与并查集 `UnionFind`（`lib/graph/union_find.dart`，路径压缩 + 按秩合并），包名统一为 `algorithms_ongikan`（既有文件仅改导入路径）；`dart test` 218 → 225 tests 全绿，`dart analyze` 无问题，版本 `v1.0.0-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[ndarray-fft-ongikan](https://github.com/ONGIKAN/ndarray-fft-ongikan)** | **fork 自** [scijs/ndarray-fft](https://github.com/scijs/ndarray-fft) | 上游 v1.0.3（MIT，ndarray 的 FFT，纯 JS）的变体，**不是原创项目**：新增频谱辅助 `magnitude()`（逐元素复幅度）、`powerSpectrum()`（功率谱 `x²+y²`）、`phase()`（`atan2(y,x)`），支持复用调用方输出数组，挂在原 `fft` 工厂上且不动原有调用签名；另修 `package.json` 的测试脚本（原 `node test/*.js` 在 Node 下只跑第一个文件，改为逐文件循环）。`npm test` 1538 → 1551 tests 全绿，版本 `1.0.3-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[robust-point-in-polygon-ongikan](https://github.com/ONGIKAN/robust-point-in-polygon-ongikan)** | **fork 自** [mikolalysenko/robust-point-in-polygon](https://github.com/mikolalysenko/robust-point-in-polygon) | 上游 1.0.3（MIT，2D 点在多边形内判定，纯 JS）的变体，**不是原创项目**：新增退化输入守卫（顶点 < 3、坐标含 NaN/Infinity 的点统一判为外部）、包围盒前置裁剪（严格落在多边形包围盒外的点直接判外部，判定结果与旧实现逐例一致）、批量接口 `classifyMany(points, polygon)` 返回 `Int8Array`、以及逐文件独立进程的测试脚本（原 `tape a b c` 同进程跑多个文件时从第二个起会 `test exited without ending`）。`npm test` 69 → 87 用例全绿，版本 `1.0.3-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[shaderkit-ongikan](https://github.com/ONGIKAN/shaderkit-ongikan)** | **fork 自** [CodyJasonBennett/shaderkit](https://github.com/CodyJasonBennett/shaderkit) | 上游 v0.8.0（MIT，GLSL/WGSL 工具与 IntelliSense 库）的变体，**不是原创项目**：新增只读分析辅助 `collectIdentifiers()`（按首次出现顺序去重标识符）、`countTokens()`（可开关纳入空白 / 注释）、`collectExternals()`（列出 uniform / attribute / varying / in / out 声明与具名接口块实例名），并经 `src/index.ts` 重新导出；不改上游 tokenizer / parser / minifier 与公共 API 语义。`npm test`（vitest）142 → 149 tests 全绿，`tsc` 类型检查通过，版本 `0.8.0-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[fuzzy-matcher-ongikan](https://github.com/ONGIKAN/fuzzy-matcher-ongikan)** | **fork 自** [skim-rs/fuzzy-matcher](https://github.com/skim-rs/fuzzy-matcher) | 上游 0.3.7（MIT，原 `lotabout/fuzzy-matcher` 已更名归档）的变体，**不是原创项目**：新增 `candidate::Candidate` / `rank`（批量排名，分数降序、同分按字典序确定性破平）、`rank_top_k`（Top-N，`limit=0` 返回空）与 trait 方法 `fuzzy_match_ratio`（命中模式字符占比），不改上游核心打分；`cargo test` 9 → 13 tests 全绿（含 `compact` 特性），版本 `v0.3.7-ongikan.1`。上游 LICENSE 与署名原样保留 |
| **[earcut-ongikan](https://github.com/ONGIKAN/earcut-ongikan)** | **fork 自** [mapbox/earcut](https://github.com/mapbox/earcut) | 上游 3.3.0（ISC，2D 多边形三角剖分，零运行时依赖）的变体，**不是原创项目**：新增 `bounds(data, dim=2)`（平面包围盒）、`toTriples(triangles)`（扁平索引 → 三元组数组）、`polygonArea(data, holeIndices, dim=2)`（外环面积减各洞面积，复用同一套 signed-area 公式但返回普通面积而非倍面积）三个加法导出，不改既有调用签名与三角剖分输出；`node --test` 262 → 273 tests 全绿，版本 `3.3.0-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[maxrects-packer-ongikan](https://github.com/ONGIKAN/maxrects-packer-ongikan)** | **fork 自** [soimy/maxrects-packer](https://github.com/soimy/maxrects-packer) | 上游 3.0.0（MIT，精灵表 / 图集打包器，MaxRects 装箱）的变体，**不是原创项目**：新增四个只读指标 `count` / `occupiedArea()` / `binArea()` / `utilization()`（占用面积 ÷ 容量面积，空仓返回 0），不改打包与放置语义、不动 `RUNTIME_EXPORTS` 契约；`npx vitest run` 227 → 233 tests 全绿，版本 `3.0.0-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[rust-lapper-ongikan](https://github.com/ONGIKAN/rust-lapper-ongikan)** | **fork 自** [sstadick/rust-lapper](https://github.com/sstadick/rust-lapper) | 上游 2.0.1（MIT，Rust 区间重叠索引，`Lapper` 结构）的变体，**不是原创项目**：新增两个只读访问器 `contains_point(p)`（半开 `[start, stop)` 覆盖判定，口径与上游 `Interval::overlap` 一致）与 `span()`（整体外接 `(min start, max stop)`，空集合 `None`，O(1) 取 `starts.first()` / `stops.last()`），不改既有方法签名与字段；`cargo test` 47 → 55 passed 全绿（含 doctest 11 → 13），版本 `v2.0.1-ongikan.1`。上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[kurbo-ongikan](https://github.com/ONGIKAN/kurbo-ongikan)** | **fork 自** [linebender/kurbo](https://github.com/linebender/kurbo) | 上游 0.13.2（Apache-2.0 / MIT 双许可，2D 曲线与几何，零系统依赖）的变体，**不是原创项目**：新增三个只读访问器 `Rect::corners()`（四角点，顺序与宽高正负无关）、`Rect::diagonal()`（`√(w²+h²)`，走 `f64::hypot` 防中间溢出）、`Circle::diameter()`（`2 * radius`，符号随 radius），不改上游既有签名、字段与行为；`cargo test` 301 → 303 passed 全绿，版本 `v0.13.2-ongikan.1`。两份上游 LICENSE 逐字节未改，另加 `NOTICE` |
| **[CoronaEngine](https://github.com/ONGIKAN/CoronaEngine)** | **fork 自** [CoronaEngine/CoronaEngine](https://github.com/CoronaEngine/CoronaEngine) | 纯镜像 fork，**无 ONGIKAN 改动**（不带自有提交，落后上游 9 个提交），仅作跟读上游用 |
| **[awesome-lua](https://github.com/ONGIKAN/awesome-lua)** | **fork**（上游为 Lua 资源清单项目） | 收藏 / 索引类仓库，**非自研** |
| **[argkit-prefork-legacy](https://github.com/ONGIKAN/argkit-prefork-legacy)** | 本账号自建后弃用 | ⚠️ **已废弃存档**：argkit 改成真 fork 之前的旧普通仓副本，内容与 fork 同源。保留只为不断链，新代码一律看 [argkit](https://github.com/ONGIKAN/argkit) |

## 📇 全部 37 个仓库

<details open>
<summary><b>完整索引（37 行，含上面已列出的项目）</b></summary>

| # | 仓库 | 最新 Release | 线上页面 |
|:--|:--|:--|:--|
| 1 | [perfmon](https://github.com/ONGIKAN/perfmon) | `v1.0.18` | [官网](https://ongikan.github.io/perfmon/) |
| 2 | [cobbox](https://github.com/ONGIKAN/cobbox) | `v0.17.3` | [官网](https://ongikan.github.io/cobbox/) |
| 3 | [lua-node-studio](https://github.com/ONGIKAN/lua-node-studio) | `v1.7.18` | [官网](https://ongikan.github.io/lua-node-studio/) |
| 4 | [lumen](https://github.com/ONGIKAN/lumen) | `v0.24.0` | [官网](https://ongikan.github.io/lumen/) |
| 5 | [crppe](https://github.com/ONGIKAN/crppe) | 无 | [官网](https://ongikan.github.io/crppe/) |
| 6 | [FluentL](https://github.com/ONGIKAN/FluentL) | 无（源码仓） | 无 |
| 7 | [FluentL-releases](https://github.com/ONGIKAN/FluentL-releases) | `V0.1.45` | 安装包托管仓 |
| 8 | [FluentL-site](https://github.com/ONGIKAN/FluentL-site) | 无（官网仓） | [官网](https://ongikan.github.io/FluentL-site/) |
| 9 | [argkit](https://github.com/ONGIKAN/argkit) | `v1.2.8-ongikan.1` | fork |
| 10 | [argkit-prefork-legacy](https://github.com/ONGIKAN/argkit-prefork-legacy) | `v1.2.8-ongikan.1` | 废弃存档 |
| 11 | [ai-tank-arena](https://github.com/ONGIKAN/ai-tank-arena) | 无 | [演示页](https://ongikan.github.io/ai-tank-arena/) |
| 12 | [lua-mindscape](https://github.com/ONGIKAN/lua-mindscape) | 无 | [演示页](https://ongikan.github.io/lua-mindscape/) |
| 13 | [lua-wasm-editor](https://github.com/ONGIKAN/lua-wasm-editor) | 无 | [演示页](https://ongikan.github.io/lua-wasm-editor/) |
| 14 | [super-moyu](https://github.com/ONGIKAN/super-moyu) | 无 | [演示页](https://ongikan.github.io/super-moyu/) |
| 15 | [E31-race-car](https://github.com/ONGIKAN/E31-race-car) | 无 | [演示页](https://ongikan.github.io/E31-race-car/) |
| 16 | [rayon-path-tracer-wasm](https://github.com/ONGIKAN/rayon-path-tracer-wasm) | 无 | [CPU 渲染页](https://ongikan.github.io/rayon-path-tracer-wasm/web/index.html) |
| 17 | [rayon-path-tracer-gpu-wasm](https://github.com/ONGIKAN/rayon-path-tracer-gpu-wasm) | 无 | 无（库） |
| 18 | [inkleaf](https://github.com/ONGIKAN/inkleaf) | 无 | 无（开发中） |
| 19 | [awesome-lua](https://github.com/ONGIKAN/awesome-lua) | 无 | fork，无 |
| 20 | [color-convert-ongikan](https://github.com/ONGIKAN/color-convert-ongikan) | `3.1.3-ongikan.1` | fork |
| 21 | [slugify-ongikan](https://github.com/ONGIKAN/slugify-ongikan) | `v4.0.1-ongikan.1` | fork |
| 22 | [yocto-queue-ongikan](https://github.com/ONGIKAN/yocto-queue-ongikan) | `v1.2.2-ongikan.1` | fork |
| 23 | [CoronaEngine](https://github.com/ONGIKAN/CoronaEngine) | 无（镜像 fork） | fork，无 |
| 24 | [onetime-ongikan](https://github.com/ONGIKAN/onetime-ongikan) | `v8.0.0-ongikan.1` | fork |
| 25 | [uint8array-extras-ongikan](https://github.com/ONGIKAN/uint8array-extras-ongikan) | `v1.6.0-ongikan.1` | fork |
| 26 | [filter-obj-ongikan](https://github.com/ONGIKAN/filter-obj-ongikan) | `v6.1.0-ongikan.1` | fork |
| 27 | [round-to-ongikan](https://github.com/ONGIKAN/round-to-ongikan) | `v8.0.1-ongikan.1` | fork |
| 28 | [fuzzy-matcher-ongikan](https://github.com/ONGIKAN/fuzzy-matcher-ongikan) | `v0.3.7-ongikan.1` | fork |
| 29 | [algorithms-in-dart-ongikan](https://github.com/ONGIKAN/algorithms-in-dart-ongikan) | `v1.0.0-ongikan.1` | fork |
| 30 | [shaderkit-ongikan](https://github.com/ONGIKAN/shaderkit-ongikan) | `0.8.0-ongikan.1` | fork |
| 31 | [ndarray-fft-ongikan](https://github.com/ONGIKAN/ndarray-fft-ongikan) | `1.0.3-ongikan.1` | fork |
| 32 | [robust-point-in-polygon-ongikan](https://github.com/ONGIKAN/robust-point-in-polygon-ongikan) | `1.0.3-ongikan.1` | fork |
| 33 | [earcut-ongikan](https://github.com/ONGIKAN/earcut-ongikan) | `3.3.0-ongikan.1` | fork |
| 34 | [maxrects-packer-ongikan](https://github.com/ONGIKAN/maxrects-packer-ongikan) | `3.0.0-ongikan.1` | fork |
| 35 | [rust-lapper-ongikan](https://github.com/ONGIKAN/rust-lapper-ongikan) | `v2.0.1-ongikan.1` | fork |
| 36 | [kurbo-ongikan](https://github.com/ONGIKAN/kurbo-ongikan) | `v0.13.2-ongikan.1` | fork |
| 37 | [ONGIKAN](https://github.com/ONGIKAN/ONGIKAN) | 无 | 就是你现在看的这页 |

</details>

---

<div align="center">
<p><sub>数据口径：版本号只取各仓 Release 里真实存在的 tag；无 Release 的写「无 / 开发中 / 演示页」；不写星标数、不写下载量、不挂第三方统计。<br>本页最后一次核对：2027-01-02（仓库数 / Release / 版本号均取自 GitHub API 实测）。</sub></p>
</div>
