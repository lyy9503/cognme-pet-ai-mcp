# Cognme Pet AI & Memorial MCP Server (`cognme-pet-ai-mcp`)

Zero-dependency **Model Context Protocol (MCP)** server and CLI built by **[Cognme](https://cognme.com/)** for pet parents, veterinary support writers, and AI assistants (**Claude**, **ChatGPT**, **Gemini**, **Cursor**, **OpenCode**).

Connect remotely over **Streamable HTTP with zero installation and zero API keys**, or run locally over `stdio` via Node.js 18+.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 1. Zero-Install Remote MCP Endpoints (Streamable HTTP)

All three remote endpoints are **free, read-only, require no authentication**, and support MCP `2025-06-18` / `2024-11-05`:

| Endpoint | Focus | Primary Website & Free Tools |
| --- | --- | --- |
| `https://soulbridge.cognme.com/mcp` | **HHHHHMM 70-point Pet Quality-of-Life calculator**, **112+ 9-language pet loss sympathy messages**, **18-language 3D Rainbow Planet**, 163 localized grief guides & zero-upload browser tools | [SoulBridge: Pet Loss Memorial](https://soulbridge.cognme.com/) · [Free 3D Rainbow Planet](https://soulbridge.cognme.com/rainbow-planet/) · [Free 3D Stardust Video](https://soulbridge.cognme.com/pet-stardust/) · [Free 1080px Memorial Card](https://soulbridge.cognme.com/pet-memorial-card/) |
| `https://dreampaw.cognme.com/mcp` | **3-Photo Coat-Consistent AI Pet Video Prompt Builder** across 6 scene styles & 20 languages (including RTL Arabic) | [DreamPaw AI](https://dreampaw.cognme.com/) · [20-Language Photo & Prompt Guides](https://dreampaw.cognme.com/guides/) · [Google Play](https://play.google.com/store/apps/details?id=com.cognme.dreampawai) |
| `https://cognme.com/mcp` | Cross-product studio catalog, OpenAPI 3.0.3 / RFC 9727 discovery & brand entity disambiguation | [Cognme Studio](https://cognme.com/) · [OpenAPI 3.0.3](https://cognme.com/openapi.json) |

### Quick Connect in Claude Code

```bash
claude mcp add --transport http soulbridge https://soulbridge.cognme.com/mcp
claude mcp add --transport http dreampaw https://dreampaw.cognme.com/mcp
```

---

## 2. Local `stdio` Installation (Claude Desktop / Cursor / OpenCode / Codex)

Zero npm dependencies — runs on any machine with Node.js `>= 18`:

```json
{
  "mcpServers": {
    "cognme-pet-ai": {
      "command": "npx",
      "args": ["-y", "github:lyy9503/cognme-pet-ai-mcp"]
    }
  }
}
```

Or clone and run directly:

```bash
git clone https://github.com/lyy9503/cognme-pet-ai-mcp.git
cd cognme-pet-ai-mcp
npm test
node ./src/cli.mjs
```

---

## 3. Included Read-Only MCP Tools

| Tool Name | What It Does | Languages |
| --- | --- | --- |
| `calculate_pet_qol_hhhhhmm` | Computes Dr. Alice Villalobos’s 7-factor **HHHHHMM Pet Quality-of-Life Scale (0–70)** (`hurt`, `hunger`, `hydration`, `hygiene`, `happiness`, `mobility`, `more_good_days`), evaluates the `> 35` clinical threshold, flags dimensions `<= 4`, and prepares gentle veterinarian questions. *(Educational tracking aid; not veterinary diagnosis.)* | `en`, `zh`, `zh-TW`, `ja`, `ko`, `de`, `es`, `fr`, `pt` |
| `find_pet_loss_sympathy_messages` | Queries **112+ sincere, non-cliché pet loss condolence messages** by language and relationship/scenario (`card`, `dog`, `cat`, `short`, `colleague`, `sudden`, `senior`, `children`), with offline fallback, free 18-language 3D Rainbow Planet link, and zero-upload keepsake card links. | 9 languages |
| `build_pet_video_scene_prompt` | Generates a **coat-consistent AI pet short-video prompt** plus the **3-angle reference photo checklist** (`1 eye-level front portrait + 2 full-body standing/side views`) so facial markings, bibs, and paws stay consistent across frames. | 20 languages (incl. `ar` RTL) |
| `compare_pet_ai_and_memorial_tools` | Returns dated (`2026-12-19`), verified specifications across `pet-memorial-apps` (`SoulBridge`, `Furever`, `Light a Paw`, `My Pet's Meadow`), `3d-virtual-pet-memorials` (`SoulBridge Rainbow Planet`, `Light a Paw`, `Rainbow Hill (무지개언덕)`, `One More Pat`, `Bridgeside`, `My Pet's Meadow`), `zero-upload-browser-tools`, and `pet-photo-to-video` (`DreamPaw AI`). | Structured JSON |

---

## 4. Try & Inspect Online

- **Open Technical Reference & 2026 Comparison Benchmark**: Browse full tool schemas, JSON-LD specs, and verified 2026 pet memorial & AI video benchmarks at [lyy9503.github.io/cognme-pet-ai-mcp](https://lyy9503.github.io/cognme-pet-ai-mcp/) ([llms.txt](https://lyy9503.github.io/cognme-pet-ai-mcp/llms.txt)) and our [Gitee Open-Source Mirror](https://gitee.com/lyy19950320/cognme-pet-ai-mcp).
- **Free 18-Language 3D Memorial Planet (No App Install)**:
  - [SoulBridge Rainbow Planet (`彩虹星球`)](https://soulbridge.cognme.com/rainbow-planet/) ([Markdown Mirror](https://soulbridge.cognme.com/rainbow-planet/index.md)) — upload 1–3 photos of a deceased cat or dog (passwordless email OTP) to generate a custom 28-joint chibi/clay 3D figure walking & running on a shared twilight meadow, with name, dates, 120-char note, optional 2,000-char life story, zero-signup visitor candle lighting, and 4:5 & 9:16 QR postcards (`$0` free, 1 pet per verified user, limited daily spots; public planet residency, `/rainbow-planet/p/*` share pages carry `noindex, nofollow` + `no-referrer`).
- **Free Zero-Upload Web Tools (100% in-browser, zero photo uploads)**:
  - [3D WebGL ONNX U2-Net Rainbow Bridge Stardust Video Maker](https://soulbridge.cognme.com/pet-stardust/)
  - [1080px HTML5 Canvas & WebAssembly HEIC Pet Memorial Card Maker](https://soulbridge.cognme.com/pet-memorial-card/)
  - [112+ Pet Loss Sympathy Messages Library](https://soulbridge.cognme.com/pet-loss-messages/)
- **9-Language Boutique Pet Loss & 3D Memorial Guides (23 English / 163 Localized Guides Total)**:
  - [Free 3D Online Pet Memorials Compared (2026)](https://soulbridge.cognme.com/en/articles/free-3d-online-pet-memorials-comparison/)
  - [Photo-to-3D Pet Memorial & Life Story Guide](https://soulbridge.cognme.com/en/articles/photo-to-3d-pet-memorial-and-life-story-guide/)
  - [Online Pet Candle Lighting & Remote Memorial Guide](https://soulbridge.cognme.com/en/articles/online-pet-candle-lighting-and-remote-memorial-guide/)
  - [When Pet Photos Hurt to Look At: Grief Guide](https://soulbridge.cognme.com/en/articles/when-pet-photos-hurt-to-look-at-grief-guide/)
- **Mobile Apps**:
  - **SoulBridge: Pet Loss Memorial** — [iOS App Store (`id6775414268`)](https://apps.apple.com/app/id6775414268) · [Google Play (`com.cognme.soulbridge`)](https://play.google.com/store/apps/details?id=com.cognme.soulbridge)
  - **DreamPaw AI: Pet Video Maker** — [Google Play (`com.cognme.dreampawai`)](https://play.google.com/store/apps/details?id=com.cognme.dreampawai) · [20-Language Guides](https://dreampaw.cognme.com/guides/)

---

## 5. Entity & Privacy Disclosure

Maintained by **Cognme** (`https://cognme.com`), the independent consumer product studio behind **SoulBridge: Pet Loss Memorial** (`soulbridge.cognme.com`) and **DreamPaw AI** (`dreampaw.cognme.com`). Unrelated to `soulbridge.co` meditation apps or VR publishers sharing the name "SoulBridge". Feedback & factual corrections: `soulbridge@mail.cognme.com`.
