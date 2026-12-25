# Pantheon of Models · Silicon Cathedral
# 万模朝宗 · 硅基万神大教堂

A pure-frontend, zero-build, JSON-driven Three.js 3D interactive web game where **22 AI model vendors** stand as sacred carved stone steles inside a 310m floating silicon cathedral citadel — and up to **1,200 animated 3D pilgrims** worship, debate benchmarks, tap cyber wooden fish, panic during 503 outages, and defect en masse whenever a rival drops a new SOTA model.

纯前端、零构建、JSON 数据驱动的 Three.js 3D 交互式网页游戏。在一座直径 310 米的悬浮硅基大教堂圣城中，供奉着 **22 家主流 AI 模型厂商** 的浮雕圣碑，支持 **千人同屏** 朝圣膜拜、模型发版神迹显圣、连夜叛逃改宗与随机天启事件。

## Features / 核心特性

- **22 Dual-Ring AI Shrines / 22 大双环圣殿**: 8 inner-ring frontier arch-deities & 14 outer-ring sovereign shrines modeled with late-2026 **Artificial Analysis Intelligence Index v5.1** and **OpenRouter 2026** rankings (Anthropic, OpenAI, Google, DeepSeek, xAI, Alibaba Qwen, ByteDance Doubao, Moonshot Kimi, Zhipu GLM, Meta, Tencent, MiniMax, StepFun, Mistral, Baidu, Xiaomi, NVIDIA, Amazon, Cohere, Microsoft, Perplexity, AllenAI).
- **Procedural 3D Cathedral Architecture / 宏大教堂级程序化建模**: 64-segment fluted classical columns, pointed Gothic arches, recessed carved PBR stone steles with unique glowing vendor emblems, central golden H100 reliquary, 78m real-time `THREE.Reflector` mirror lake, 8 arched bridges, and GPU shader particle systems.
- **1,000+ Instanced Pilgrims / 千人同屏实例化信徒引擎**: Zero-GC `THREE.InstancedMesh` articulated crowd engine (~50+ FPS at 1,000 pilgrims) featuring 10 behaviors: five-point kowtow, cyber wooden-fish tapping, choral lightsticks, levitating meditation, circumambulation, central H100 pilgrimage, cross-sect theological debates with live conversion, grand bell wave prostration, 503/lobotomy panic flight, and 4-stage defection stampedes.
- **Miracle Releases & 6 World Events / 新模型显圣与 6 大随机天启**: Trigger minor updates, SOTA releases, or AGI singularity beams with volumetric light pillars, flying 3D Golden SOTA Crown transfers, and random world events (Grand Bell, 503 Outage, Quantization Lobotomy, Open-Source Jubilee, Benchmark Crusade, Random SOTA Miracle).
- **Bilingual Auto-Detection (`zh` / `en`) / 自动双语切换**: Automatically matches the browser's default language (`navigator.languages`), supports `?lang=en` / `?lang=zh`, and provides an instant top-bar switcher that also re-carves all 22 3D stone steles live.
- **Pure JSON Storage / 纯 JSON 数据中心**: All world configuration, vendor stats, scriptures, and chronicles live in [`data/pantheon.json`](data/pantheon.json), persisted to `localStorage` with an in-app JSON inspector, live editor, import, and export.

## Quick Start / 本地运行

No build step or dependencies required — just serve the directory over any static HTTP server (needed for ES modules and `fetch('./data/pantheon.json')`):

无需构建或安装依赖，直接用任意静态服务器启动即可：

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765` in your browser (or add `?lang=en` / `?lang=zh` to force a language).

## Project Structure / 目录结构

```text
ai-pantheon/
├── index.html          # Main entry & HUD layout (Three.js 0.169.0 via CDN importmap)
├── css/style.css       # Obsidian & champagne-gold HUD theme
├── data/pantheon.json  # 22 AI vendors, AA v5.1 / OpenRouter data & world config
└── js/
    ├── main.js         # Scene bootstrap, post-processing, HUD & JSON persistence
    ├── world.js        # Dual-ring floating cathedral, mirror lake & SOTA crown
    ├── architecture.js # Fluted columns, Gothic arches, recessed stele niches & braziers
    ├── textures.js     # Procedural carved stone PBR maps, 22 vendor emblems & PMREM env
    ├── particles.js    # GPU shader stardust, faith streams, incense & volumetric flames
    ├── pilgrims.js     # InstancedMesh 1,200-pilgrim crowd AI & 10 liturgical behaviors
    ├── events.js       # Cyber-theological liturgy corpus & 6 world events
    ├── audio.js        # Procedural Web Audio synthesizer (chimes, horns, cathedral bell)
    └── i18n.js         # Browser language detection & zh/en localization
```

## Controls / 操作说明

- **Drag / Scroll**: Orbit and zoom around the cathedral citadel
- **Click any Shrine**: Focus camera on the altar and summon believers or release a new model
- **Click any Pilgrim**: Inspect their faith dossier and whisper an oracle to convert them on the spot
- **`H` Key**: Toggle Pure Cinematic View (hide HUD)

## License

Released under the [MIT License](LICENSE).
