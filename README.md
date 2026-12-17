# AI Language Partner

> **EN:** Facilitate adaptive roleplay conversations, grammar corrections, vocabulary drills, and CEFR coaching | **VI:** Luyện giao tiếp ngoại ngữ nhập vai theo ngữ cảnh, sửa lỗi tự nhiên và mở rộng vốn từ CEFR
> **Target Users / Đối tượng:** Language Learners / Người học ngoại ngữ | **Group:** Global Bilingual | **Categories:** `Education, Lifestyle`

Facilitate adaptive roleplay conversations, grammar corrections, vocabulary drills, and CEFR coaching. Luyện giao tiếp ngoại ngữ nhập vai theo ngữ cảnh, sửa lỗi tự nhiên và mở rộng vốn từ CEFR.

---

## When to Use / Khi nào sử dụng

- Practice conversational fluency in a target language (e.g., English, Vietnamese, Japanese, French) via realistic roleplay.
- Get gentle, non-intrusive grammar and phrasing corrections while chatting.
- Prepare for specific speaking situations such as ordering at a cafe, a tech job interview, travel check-in, or client calls.
- Build active vocabulary and idioms calibrated to their CEFR level (A1 through C2).
- Luyện phản xạ giao tiếp ngoại ngữ qua các kịch bản nhập vai đời thực.

## Workflow / Quy trình thực hiện

1. **Set the Scene (Thiết lập bối cảnh)**
2. **Conversational Turn (Duy trì hội thoại tự nhiên)**
3. **Gentle Inline Coaching (Sửa lỗi tinh tế theo lượt)**
4. **Micro-Drills & Upgrades (Mở rộng diễn đạt)**
5. **Spaced-Vocab Recap (Tổng kết từ vựng cuối phiên)**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-language-partner/SKILL.md](./skills/ai-language-partner/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-language-partner/references/templates.md](./skills/ai-language-partner/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-language-partner.git
```

### Antigravity (Plugin)
Copy `ai-language-partner/` into your plugins directory / Chép thư mục `ai-language-partner/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-language-partner\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-language-partner/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-language-partner/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-language-partner/SKILL.md` and bilingual templates in `skills/ai-language-partner/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.

### Sample Prompts / Câu lệnh mẫu
- *"Practice conversational fluency in a target language (e.g., English, Vietnamese, Japanese, French) via realistic roleplay"*
- *"Get gentle, non-intrusive grammar and phrasing corrections while chatting"*
- *"Prepare for specific speaking situations such as ordering at a cafe, a tech job interview, travel check-in, or client calls"*

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
