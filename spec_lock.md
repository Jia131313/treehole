# spec_lock.md｜执行锁（匿名树洞 PPT）

## canvas
- format: PPT
- ratio: 16:9
- pages: 12

## visual_system
- chosen_style_direction: 方案 A（纸张感 · 编辑部），目录/正文与封面同字体体系（不走“过软”）
- user_confirmed_deck_wide_liked_elements:
  - keep_thin_gold_dividers: true
  - keep_cover_typography_anchor: true
- deck_level_continuity_anchor:
  - brightness_world: high-key warm paper
  - background_tendency: warm paper texture, subtle grain; no cold-tech gradients; no dark pages
  - palette_roles: cream/beige base; deep-brown text; thin gold lines for structure; warm orange only as tiny accent
  - lighting_model: soft natural light; mild shadow; no heavy contrast
  - material_language: paper + light emboss vibe; no plastic/glass HUD
  - container_grammar: clean cards/blocks + thin dividers; avoid bubble/pill containers
  - emphasis_tone: calm, readable, trustworthy
  - allowed_variation: cover/closing can be more airy; flow pages can include real screenshots framed as paper cards; overall must stay in the same paper world
- cover_body_continuity_rules:
  - same title typography family across deck
  - same paper background mood across deck
  - thin gold divider line is the primary structural ornament across deck

## typography
- direction:
  - headings: elegant high-contrast Chinese serif (matching cover)
  - body: clean Chinese sans, high legibility
- avoid:
  - overly rounded/cute fonts

## rhythm
- global:
  - 1–2 main focus blocks per slide
  - keep generous whitespace
  - do not let inner pages become sparse/empty; maintain balanced density

## brand_constraints
- strictness: light
- mandatory:
  - product name: 匿名树洞
- flexible:
  - no company/school branding required

## content_grounding
- basis: `content_report.md`
- allowed_claim_types:
  - describe existing features and user flows
  - describe anonymity mechanism as “设备匿名钥匙 + 服务端不可逆哈希” in user-friendly terms
- forbidden_claim_types:
  - precise growth metrics, DAU/MAU, conversion rates, rankings, awards
  - unverified security guarantees phrased as absolute/legally binding
- uncertain_claim_policy:
  - avoid absolute wording like “永久/绝对无法”；改为“尽可能/在产品层面/不会要求…”

## forbidden
- no dark theme pages
- no neon/HUD sci-fi style
- no excessive decorative doodles/stickers
- no bubble/pill UI containers as the main body grammar
- no unapproved post-generation overlay text boxes (default overlay = 0)
- do not introduce new deck-wide ornaments beyond the thin gold divider without explicit user confirmation

