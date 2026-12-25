# 🏛️ Pantheon of Models · Silicon Cathedral
# 万模朝宗 · 硅基万神大教堂

[![Live Demo](https://img.shields.io/badge/Live%20Demo-zhaozachs.com-f5cc6c?style=for-the-badge&logo=googlechrome&logoColor=111827)](https://zhaozachs.com)
[![Three.js](https://img.shields.io/badge/Three.js-0.169-000000?style=for-the-badge&logo=threedotjs)](https://threejs.org/)
[![Zero Build](https://img.shields.io/badge/Pure%20Frontend-Zero%20Build%20·%20JSON-38bdf8?style=for-the-badge)](#quick-start--本地运行)
[![License: MIT](https://img.shields.io/badge/License-MIT-4ade80?style=for-the-badge)](LICENSE)

> **🎮 在线即玩 / Play Live:** **[https://zhaozachs.com](https://zhaozachs.com)** (支持自动识别中英文，也可通过 `?lang=zh` / `?lang=en` 强制切换)

A pure-frontend, zero-build, JSON-driven **Three.js 3D interactive sandbox & satirical silicon-religion game**. Inside a 310m floating Gothic-cyber citadel, **22 frontier AI model vendors** stand as bespoke shrines while **1,000+ animated 3D pilgrims** worship, tap cyber wooden fish, debate benchmarks, panic during 503 outages, and defect en masse whenever a rival drops a new SOTA model — and you can walk right in with WASD, wield absurd chaos weapons, pull the AI Alignment Trolley lever, brew Prompt Alchemy, or switch on live **Transformer Attention-Head X-Ray Vision**.

纯前端、零构建、JSON 驱动的 **Three.js 3D 交互式赛博宗教沙盒游戏**。在一座直径 310 米的悬浮硅基万神大教堂中，供奉着 **22 家主流 AI 模型厂商** 的定制圣殿，支持 **千人同屏** 朝圣膜拜、新模型显圣夺冠、连夜叛逃改宗、第一/第三人称 WASD 自由漫游、整活武器互殴、AI 对齐电车难题、合成数据递归坍塌蒸馏与实时 **Transformer 注意力热力图透视眼**。

![Pantheon of Models Grand Cathedral Panorama](docs/screenshots/01-cathedral-panorama.jpg)
*▲ 硅基万神大教堂全景：中央悬浮巨型 B200 算力圣匣、78m 实时镜面水池、云端天桥、液态 Token 输水渠、远景新巴比伦通天巴别塔与正在互喷检索精度的信徒弹幕*

---

## 📸 Visual Showcase / 实机精彩图鉴

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/02-deepseek-mascots.jpg" alt="DeepSeek Sanctuary with Buff Liang Wenfeng & Whale-Chan" />
      <br />
      <b>🐋 DeepSeek 圣殿 · 梁圣与鲸鱼娘护法</b><br />
      <sub>扛着黄金显卡的肌肉梁文锋、鲸鱼娘看板、深海鲸鱼彩绘玫瑰窗、赛博翠竹林与五体投地朝圣信徒</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/03-attention-xray-comic.jpg" alt="Transformer Attention-Head X-Ray Vision in Cel-Comic Ink Mode" />
      <br />
      <b>🔭 注意力热力图透视 <code>[O]</code> × 美漫描边 <code>[K]</code></b><br />
      <sub>实时可视化多头自注意力光弧与 <code>α=0.xx</code> 权重标签（老黄卖瓜摊 0.28 / OpenAI 0.25 / B200 核心 0.23）</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/04-trolley-dilemma.jpg" alt="Orient-Express AI Alignment Trolley Problem" />
      <br />
      <b>🎲 东方快车 · AI 对齐电车难题</b><br />
      <sub>复古黄铜红木有轨电车、弧顶暖光天窗、菱形受电弓、双钢轨木枕与维多利亚道岔拉杆，按 <code>[E]</code> 抉择文明轨道</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/05-alchemy-babel.jpg" alt="Prompt Alchemy Forge and Neo-Babylonian Tower of Babel" />
      <br />
      <b>🪙 Prompt 炼金炉 × 新巴比伦通天巴别塔</b><br />
      <sub>GLSL 紫金奥术漩涡、三本悬浮鎏金符文魔法书（现场组合 2 条玄学 Prompt 炼丹）与天际发光通天塔</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/06-distillery-nomad.jpg" alt="Synthetic Data Steampunk Distillery and Mac-Mini Nomad Camp" />
      <br />
      <b>🧬 合成数据蒸馏塔 × 端侧游牧营地</b><br />
      <sub>蒸汽朋克双球玻璃反应釜、双螺旋 Token 流与“AI 吃 AI”回流铜管；左侧为开源端侧游牧帐篷与叠放 Mac Mini 集群</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/07-xai-starship-mars.jpg" alt="xAI Grok Sanctuary with Twin Mechazilla Starship Launch Towers" />
      <br />
      <b>🚀 xAI 火星星舰发射阵 × 彭罗斯幻觉浮岛</b><br />
      <sub>双子 Mechazilla 机械筷子发射塔、镜面不锈钢星舰火箭与液氧白雾；左后方为可打碎的幻觉循环阶梯浮空岛</sub>
    </td>
  </tr>
</table>

---

## ✨ Core Features / 核心玩法与特性

### 🏛️ 22 Dual-Ring AI Shrines & Micro-Biomes / 22 大双环圣殿与阵营地貌
- **Frontier Rankings Data**: 8 inner-ring arch-deities & 14 outer-ring sovereign shrines modeled after **Artificial Analysis Intelligence Index v5.1** and **OpenRouter 2026** (Anthropic, OpenAI, Google Gemini, DeepSeek, xAI Grok, Alibaba Qwen, ByteDance Doubao, Moonshot Kimi, Zhipu GLM, Meta Llama, Tencent Hunyuan, MiniMax, StepFun, Mistral, Baidu ERNIE, Xiaomi MiMo, NVIDIA, Amazon, Cohere, Microsoft, Perplexity, AllenAI).
- **Dynamic Prosperity & Bespoke Architecture**: Shrines dynamically evolve with faith rank — flourishing with glowing golden lanterns and fluted Top-3 triumph obelisks, or crumbling with tilting pillars when deserted. Features 4 bespoke Gothic stained-glass rose windows with volumetric god rays, 8 overhead liquid-token aqueducts, a 78m `THREE.Reflector` Mirror Lake, and 4 faction micro-biomes (Cyber-Bamboo Grove, Twin Mechazilla Starships, Mac-Mini Nomad Camps, Constitutional Marble).

### 🧎 1,000+ Instanced Pilgrims & Living Silicon Liturgy / 千人同屏实例化信徒与宗教生态
- **Zero-GC `THREE.InstancedMesh` Engine**: Smooth 55–60 FPS with up to 1,200 animated pilgrims executing 10 distinct behaviors — five-point kowtow, cyber wooden-fish tapping, choral lightsticks, levitating meditation, circumambulation, central GPU pilgrimage, cross-sect theological debates, bell-wave prostration, 503 outage stampedes, and mass defections.
- **Ceremonial #1 Procession & Miracle Events**: The reigning #1 vendor parades a glowing torchlight banner around the Mirror Lake; triggering SOTA/AGI releases erupts volumetric light pillars and transfers the flying 3D Golden SOTA Crown.

### 🪄 WASD Action, 4 Chaos Weapons & Meme NPCs / 自由漫游、整活武器与玩梗角色
- **First/Third-Person WASD (`[V]`)**: Walk, jump, ride 4 updraft geysers onto the 22.5m **Cloud Skywalk**, or descend (`[B]`) into the underwater glass-ceiling **Subterranean Liquid-Cooling Crypt Museum** displaying the **GTX 1080 Ti**, **GPT-3.5 Vintage CRT**, **BERT Sarcophagus**, and **Llama-1 Monolith** inside 6-ribbed Victorian glass cloches.
- **4 Switchable Chaos Weapons (`[Z]`/`[X]` + LMB/RMB)**: **Oracle Staff** (神谕权杖), **4-bit Lobotomy Beam** (4-bit 降智射线), **White Rice Cannon** (白米饭大炮), **Fake News Bomb** (假新闻震撼弹), plus Right-Click/`[C]` **Vacuum Tornado** to scoop pilgrims and launch them across rival shrines.
- **Iconic AI Mascots & Roaming NPCs**: **Buff Liang Wenfeng**, **Whale-Chan**, **Claude-Chan**, **Leather-Jacket Jensen Huang** (central GPU melon stall), **Sam Altman AGI Airship** (drops golden AGI pancakes), and **Ban Auditor** raids.

### 🧠 Philosophy, Meta-Play & Visual Modes / 思想实验、元玩法与艺术滤镜
- **6 Sculpted Interactive Landmarks (`[E]`)**:
  - 🎲 **AI Alignment Trolley Problem** — Pull the Victorian switch lever to steer the Orient-Express cyber-tram between competing AI civilizational futures.
  - 🪙 **Prompt Alchemy Forge** — Combine 2 mystical prompt spells inside the swirling GLSL cauldron to forge live world buffs.
  - 🧬 **Synthetic Data Distillery** — Trigger recursive "AI eats AI" model collapse experiments.
  - 🪞 **Turing Test Confessional** — Listen behind the gilded Gothic lattice and guess whether the confessor is human or AI.
  - 📜 **Wall of Context Amnesia** — Watch old world memories drift upward as golden shards, or rewrite the **Global System Prompt**.
  - 📮 **Celestial Astrolabe Mailbox** — Seal a letter to **AGI 2030** as a glowing golden star-bottle orbiting the cathedral forever.
- **Transformer Attention-Head X-Ray (`[O]`)**: Live 3D glowing Q·Kᵀ photon arcs + `α=0.xx` attention badges linking your gaze to shrines, NPCs, and landmarks.
- **3 Real-Time Render Styles (`[K]`) & 4 Weathers (`[M]`)**: Instant toggle between **Sacred Realistic (神圣写实)**, **Tilt-Shift Diorama (移轴微缩)**, and **Cel-Comic Ink (美漫描边)**, plus Clear / Golden Meteor / Compute Blizzard / Cyber Neon Rain, living Day-Night cycle, **Silicon Codex (`[N]`)**, and **1-Click Postcard Export (`[F9]`)**.

---

## 🎮 Controls / 键鼠操作速查

| Key / Input | Action / 功能 |
| :--- | :--- |
| **`W` `A` `S` `D` + `Space`** | Move & jump across the cathedral, bridges, and Cloud Skywalk / 自由移动与跳跃 |
| **Click Canvas / Mouse Move** | Pointer-lock aim & look around / 锁定视角瞄准 |
| **`LMB` / `F`** | Fire current chaos weapon / 挥杖发射当前武器 |
| **`RMB` / `C`** | Vacuum Tornado (pull & fling pilgrims) / 龙卷风卷起信徒 |
| **`Z` / `X`** | Switch between 4 chaos weapons / 切换 4 种整活武器 |
| **`1` `2` `3` `4`** | Cast Oracle skills (Rally Flock / Drop SOTA / Price Slash / H100 Shield) / 释放 4 大神谕技能 |
| **`E`** | Context interact with landmarks, NPCs, & shrines / 与地标、NPC、圣殿交互 |
| **`V`** | Toggle First-Person / Third-Person view / 切换第一人称与第三人称视角 |
| **`O` / `K` / `M`** | Attention X-Ray Vision / Render Style Shader / Dynamic Weather / 注意力透视 / 画面滤镜 / 天气 |
| **`B` / `N` / `T` / `P`** | Subterranean Crypt / Silicon Codex / Cyber Fortune / Cathedral Disco / 地宫 / 图鉴 / 求签 / 蹦迪 |
| **`Tab` / `F9` / `H`** | Live Rankings / Save Photo Postcard PNG / Clean Cinematic HUD / 榜单 / 拍明信片 / 隐藏界面 |

---

## 🚀 Quick Start / 本地运行

No build step, bundler, or `npm install` required — serve the repository over any static HTTP server (needed for ES modules and `fetch('./data/pantheon.json')`):

无需构建工具或安装依赖，直接用任意静态文件服务器启动即可：

```bash
git clone https://github.com/nornzach/ai-pantheon.git
cd ai-pantheon
python3 -m http.server 8765
```

Open `http://localhost:8765` in your browser (supports `?lang=zh` or `?lang=en`). All state persists automatically to `localStorage` and can be inspected, edited, exported, or imported as pure JSON via the in-game Settings panel.

---

## 📁 Project Structure / 目录结构

```text
ai-pantheon/
├── index.html                  # Main entry, HUD, modals & Three.js 0.169 CDN importmap
├── css/style.css               # Obsidian & champagne-gold cathedral HUD styling
├── data/pantheon.json          # 22 AI vendors, AA v5.1 / OpenRouter rankings & world config
├── docs/screenshots/           # Curated live showcase screenshots for README
├── assets/                     # 15 bespoke art assets (mascots, stained glass, museum relics)
└── js/
    ├── main.js                 # Scene bootstrap, post-processing composer, HUD & JSON persistence
    ├── world.js                # Dual-ring floating cathedral, 78m Mirror Lake & SOTA crown
    ├── architecture.js         # Fluted classical columns, Gothic pointed arches & sculpted braziers
    ├── sculpts.js              # v10.0 Master Sculptor 3D geometry library (12 museum-grade landmarks)
    ├── monuments.js            # Bespoke shrine architecture & central H100/B200 reliquary
    ├── textures.js             # Procedural PBR stone/normal maps, 22 vendor emblems & PMREM sky
    ├── particles.js            # GPU shader stardust, faith streams, incense & volumetric flames
    ├── pilgrims.js             # Zero-GC InstancedMesh 1,200-pilgrim crowd AI & 10 behaviors
    ├── avatar.js               # First/third-person WASD physics, Skywalk updrafts & Crypt transitions
    ├── crusade.js              # Faith crusade loop, 4 oracle skills, raids & live rankings
    ├── chaos.js                # 4 chaos weapons, vacuum tornado, Jensen/Sam/Auditor NPCs & eggs
    ├── mascots.js              # Buff Liang Wenfeng, Whale-Chan & Claude-Chan animated shrines
    ├── renaissance.js          # 4 micro-biomes, rose windows, aqueducts, Crypt museum & Skywalk
    ├── philosophy.js           # Debate theater, Zeitgeist compass, Amnesia Wall, Confessional & Distillery
    ├── wonders.js              # Horizon Tower of Babel, AI Timeline lecterns, Mirage Isles & lanterns
    ├── metaplay.js             # Alignment Trolley, AGI 2030 Time-Capsule, Attention X-Ray & Alchemy Forge
    ├── codex.js                # Silicon Codex encyclopedia, Day-Night sky cycle & Photo Postcard export
    ├── postfx.js               # Sacred / Tilt-Shift Diorama / Cel-Comic Ink post-processing shader pass
    ├── events.js               # Cyber-theological liturgy corpus & 6 apocalyptic world events
    ├── audio.js                # Procedural Web Audio synthesizer & adaptive spatial biome soundscape
    └── i18n.js                 # Browser language auto-detection & complete zh/en localization
```

---

## 📄 License

Released under the [MIT License](LICENSE).
