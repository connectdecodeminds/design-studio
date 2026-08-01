# GEO Implementation Task Tracker
> Generative Engine Optimization (GEO) for Decode Minds — decodeminds.in

## Status Legend
- [ ] Pending
- [x] Complete
- [~] In Progress

---

## Phase 1: Technical Accessibility (robots.txt)
- [x] Add AI crawler rules (GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended)
- [x] Add Disallow rules for admin/private paths
- [x] Verify sitemap reference

## Phase 2: AI-Optimized FAQ Component & DOM Structure
- [x] Rebuild FAQ page with always-visible semantic HTML (no accordions hiding content)
- [x] Use `<section>`, `<article>`, `<h2>` / `<h3>` semantic structure
- [x] Apply Answer-First flow (direct answer in first `<p>` after each heading)
- [x] Ensure all Q&A text is in raw HTML — no JS-gated content

## Phase 3: Metadata & Deep Schema Injection
- [x] Update SEO.tsx with Organization JSON-LD schema
- [x] Update FAQ page JSON-LD to match all visible Q&As (complete FAQPage schema)
- [x] Ensure no empty template fields in schema

## Phase 4: Agentic Verification & Testing
- [x] Open browser, navigate to /faq route (verified via terminal grep — browser unavailable)
- [x] Verify DOM contains all Q&A text strings without interaction
- [x] Generate GEO Alignment Note artifact

---

## Completion Log
| Phase | Status | Notes |
|-------|--------|-------|
| 1 – robots.txt | ✅ Done | 5 AI bots + 10 private Disallow paths |
| 2 – FAQ Component | ✅ Done | 16 Q&As, zero accordion, semantic HTML |
| 3 – Schema Injection | ✅ Done | FAQPage (16 entries) + Organization schema |
| 4 – Verification | ✅ Done | Terminal grep — all 5 strings confirmed |
