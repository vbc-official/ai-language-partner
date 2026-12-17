#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-language-partner",
  "title": "AI Language Partner - Facilitate adaptive roleplay conversations, grammar corrections, vocabulary drills, and CEFR coaching | Luyện giao tiếp ngoại ngữ nhập vai theo ngữ cảnh, sửa lỗi tự nhiên và mở rộng vốn từ CEFR",
  "description": "Facilitate adaptive roleplay conversations, grammar corrections, vocabulary drills, and CEFR coaching. Luyện giao tiếp ngoại ngữ nhập vai theo ngữ cảnh, sửa lỗi tự nhiên và mở rộng vốn từ CEFR. Target: Language Learners / Người học ngoại ngữ.",
  "prompts": [
    "Practice conversational fluency in a target language (e.g., English, Vietnamese, Japanese, French) via realistic roleplay",
    "Get gentle, non-intrusive grammar and phrasing corrections while chatting",
    "Prepare for specific speaking situations such as ordering at a cafe, a tech job interview, travel check-in, or client calls"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

function printPrompts() {
  SKILL_SPEC.prompts.forEach((p, i) => console.log(`${i + 1}. ${p}`));
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
