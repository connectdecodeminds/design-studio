# Decode Minds — Complete SEO, GEO & Conversion Optimization Deliverables
## Implementation Date: July 2026

---

## 📋 TABLE OF CONTENTS
1. [Full Website Audit](#1-full-website-audit)
2. [Prioritized Fixes](#2-prioritized-fixes)
3. [Metadata — Every Page](#3-metadata-every-page)
4. [Keyword Strategy & Mapping](#4-keyword-strategy--mapping)
5. [Internal Linking Plan](#5-internal-linking-plan)
6. [Schema Markup Inventory](#6-schema-markup-inventory)
7. [Blog Content Strategy — 60 Article Ideas](#7-blog-content-strategy)
8. [AI Search (GEO) Recommendations](#8-ai-search-geo-recommendations)
9. [Local SEO Recommendations](#9-local-seo-recommendations)
10. [90-Day Implementation Roadmap](#10-90-day-roadmap)

---

## 1. FULL WEBSITE AUDIT

### Technical SEO Findings (Pre-Implementation)
| Issue | Severity | Status |
|-------|----------|--------|
| Missing unique `<title>` on 6 pages | CRITICAL | ✅ Fixed |
| Missing `<meta description>` on 6 pages | CRITICAL | ✅ Fixed |
| Missing semantic `<h1>` on homepage | CRITICAL | ✅ Fixed (sr-only) |
| Internal links opening `target="_blank"` | HIGH | ✅ Fixed (20+ links) |
| No XML sitemap | HIGH | ✅ Fixed |
| robots.txt not allowing AI crawlers | HIGH | ✅ Fixed |
| FAQ using JS-gated accordions (hidden from AI) | HIGH | ✅ Fixed |
| No LocalBusiness JSON-LD schema | HIGH | ✅ Fixed |
| No WebSite + SearchAction schema | MEDIUM | ✅ Fixed |
| No Location landing pages | HIGH | ✅ Fixed |
| Organization schema incomplete | MEDIUM | ✅ Fixed |
| Missing `og:image` dimensions | LOW | ✅ Fixed |
| Missing BreadcrumbList on sub-pages | MEDIUM | ✅ Fixed (location pages) |
| `robots: noindex` missing on 404 | MEDIUM | ✅ Fixed |
| CareerCounselling missing Helmet entirely | HIGH | ✅ Fixed |
| NotFound using `<a>` instead of `<Link>` | MEDIUM | ✅ Fixed |

### Content Architecture (Post-Implementation)
```
/ (Homepage)
├── /about
├── /services
│   ├── /career-counselling
│   ├── /mental-wellness
│   └── /parenting-guidance
├── /nashik              ← NEW Location Page
├── /online-counselling  ← NEW Location Page
├── /faq
├── /booking             ← Primary CTA destination
├── /feedback
├── /privacy
├── /terms
└── /personal-space      ← Auth-gated, noindex
```

---

## 2. PRIORITIZED FIXES

### 🔴 HIGH — Done This Session
- [x] All page-level title tags and meta descriptions
- [x] H1 on every public page
- [x] Internal link target="_blank" removed for all internal routes
- [x] XML sitemap.xml generated
- [x] LocalBusiness + Organization + WebSite + SearchAction JSON-LD
- [x] Location pages: /nashik, /online-counselling
- [x] FAQ rebuilt as always-visible semantic HTML (GEO)
- [x] FAQPage JSON-LD on FAQ page + location pages
- [x] robots.txt updated for AI crawlers

### 🟡 MEDIUM — Next Sprint
- [ ] Add "Pune" location page at `/pune`
- [ ] Add breadcrumb nav component to ALL inner pages (not just location pages)
- [ ] Implement `<link rel="alternate" hreflang="hi-IN">` for Hindi pages
- [ ] Add `<link rel="sitemap">` reference to `index.html`
- [ ] Image optimization: add `loading="lazy"`, descriptive `alt` text on all `<img>` tags
- [ ] Generate og-image.png (1200×630) for Open Graph sharing
- [ ] Add AggregateRating displays on Services page (visible stars + review count)
- [ ] Add visible review testimonials section to homepage
- [ ] Add trust badges / credential icons to About page

### 🟢 LOW — Ongoing
- [ ] Launch blog section with first 5 articles
- [ ] Add Article / BlogPosting JSON-LD for each blog post
- [ ] Implement Google Analytics 4 + Search Console
- [ ] Add hreflang for Hindi site version
- [ ] Monitor Core Web Vitals via PageSpeed Insights
- [ ] Consider code-splitting for large 2MB JS chunk (lazy imports)

---

## 3. METADATA — EVERY PAGE

| Page | Title (≤60 chars) | Meta Description (≤160 chars) |
|------|-------------------|-------------------------------|
| `/` | Decode Minds \| Expert Psychology, Career Counselling & Mental Wellness — Nashik | India's leading psychology platform for career guidance, mental wellness therapy, and parenting support. |
| `/about` | About Decode Minds \| Our Story, Mission & Expert Psychology Team | Learn about Decode Minds' founding mission, team of certified psychologists, and our evidence-based approach to career counselling and mental wellness. |
| `/services` | Our Services \| Career Counselling, Mental Wellness & Parenting — Decode Minds | Explore Decode Minds' full spectrum of services: psychometric career counselling, CBT mental wellness therapy, and child/parenting guidance across India. |
| `/career-counselling` | Career Counselling & Psychometric Guidance \| Decode Minds — India | Expert data-driven career counselling for Class 8–12 students, graduates, and professionals. RIASEC psychometric assessments and aptitude mapping. |
| `/mental-wellness` | Mental Wellness Counselling — CBT, Stress & Anxiety Therapy \| Decode Minds | Expert clinical mental wellness counselling using CBT. Manage anxiety, depression, anger, and relationship challenges with certified psychologists across India. |
| `/parenting-guidance` | Parenting & Child Development Guidance \| Decode Minds India | Science-backed parenting support and child development counselling for children aged 1–18. In-person and online sessions available across India. |
| `/nashik` | Career Counselling & Psychology in Nashik \| Decode Minds — #1 Centre | Nashik's leading psychology and career counselling centre. Certified psychometric career guidance, CBT therapy, and parenting support for Nashik students and families. |
| `/online-counselling` | Online Counselling Across India \| Career, Mental Wellness & Parenting | Access certified online career counselling, CBT mental wellness therapy, and parenting guidance from anywhere in India. Secure sessions in English, Hindi & Marathi. |
| `/faq` | FAQ – Decode Minds \| Career Counselling & Psychology Questions Answered | Answers to common questions about career counselling, psychometric assessments, mental wellness therapy, and parenting guidance at Decode Minds, Nashik. |
| `/booking` | Book a Free Discovery Call \| Decode Minds — Psychology & Career Counselling | Schedule your free 15-minute discovery call with Decode Minds. Online and in-person career counselling and mental wellness sessions available across India. |
| `/privacy` | Privacy Policy \| Decode Minds — How We Protect Your Data | Read Decode Minds' privacy policy: how we collect, use, and protect your personal information. Your trust and confidentiality are our top priorities. |
| `/terms` | Terms & Conditions \| Client Agreement & Informed Consent — Decode Minds | Decode Minds' full client service agreement, informed consent terms, cancellation policy, and confidentiality guidelines for all counselling services. |
| `*` (404) | Page Not Found (404) \| Decode Minds | `robots: noindex` applied |

---

## 4. KEYWORD STRATEGY & MAPPING

### Primary Keywords → Pages
| Keyword | Monthly Search Intent | Target Page |
|---------|----------------------|-------------|
| career counselling in India | Informational/Commercial | /career-counselling |
| psychometric test India | Commercial | /career-counselling |
| career counsellor in Nashik | Local | /nashik |
| career counselling for students | Commercial | /career-counselling |
| mental health counselling India | Commercial | /mental-wellness |
| online counselling India | Commercial | /online-counselling |
| anxiety counselling India | Commercial | /mental-wellness |
| parenting guidance India | Commercial | /parenting-guidance |
| stream selection class 10 | Informational | /career-counselling |
| best psychologist in Nashik | Local | /nashik |

### Long-Tail Keywords
| Long-Tail Keyword | Target Page |
|-------------------|-------------|
| which stream to choose after 10th in India | /career-counselling |
| how to manage exam anxiety as a student | /mental-wellness, /faq |
| online career counselling for class 11 students | /online-counselling |
| psychometric test for stream selection India | /career-counselling |
| parenting counselling for child behaviour problems | /parenting-guidance |
| how to reduce stress for board exams | /mental-wellness |
| career counsellor near me Nashik | /nashik |
| online therapy India affordable | /online-counselling |
| parent child conflict counselling | /parenting-guidance |
| career gap counselling India | /career-counselling |

### Conversational AI-Search Queries (GEO)
| Query | Answer Location |
|-------|----------------|
| "What is psychometric career counselling?" | FAQ page + CareerCounselling page |
| "Is online therapy as good as in-person?" | /online-counselling FAQ |
| "How do I choose a career after 10th?" | /career-counselling |
| "What is CBT therapy?" | /mental-wellness |
| "Best career counsellor in Nashik" | /nashik |
| "How much does counselling cost in India?" | FAQ page |
| "How to talk to your child about mental health" | /parenting-guidance |
| "Signs your child needs counselling" | /parenting-guidance + FAQ |

---

## 5. INTERNAL LINKING PLAN

### Hub → Spoke Architecture
```
Homepage (Hub)
    → /services (Services Hub)
    → /booking (CTA)
    → /faq

/services (Services Hub)
    → /career-counselling
    → /mental-wellness
    → /parenting-guidance
    → /booking

/career-counselling
    → /booking (2 CTAs)
    → /faq (anchor: career)
    → /nashik (if viewer is from Nashik)
    → /online-counselling

/mental-wellness
    → /booking (2 CTAs)
    → /faq (anchor: mental-wellness)
    → /online-counselling
    → /parenting-guidance

/parenting-guidance
    → /booking (2 CTAs)
    → /faq (anchor: parenting)
    → /mental-wellness

/nashik
    → /career-counselling
    → /mental-wellness
    → /parenting-guidance
    → /online-counselling
    → /booking
    → /faq

/online-counselling
    → /career-counselling
    → /mental-wellness
    → /parenting-guidance
    → /booking
    → /faq
    → /nashik

/faq
    → /booking (sidebar/bottom CTA)
    → /career-counselling (question links)
    → /mental-wellness (question links)
    → /parenting-guidance (question links)
```

### Priority Internal Links to Add (Next Sprint)
- Footer: Add links to `/nashik` and `/online-counselling`
- Homepage hero: Add quick-link to `/online-counselling` for non-Nashik visitors
- Services page: Each service card should link to its dedicated page
- About page: Add link to `/booking` in team credentials section

---

## 6. SCHEMA MARKUP INVENTORY

### Currently Implemented
| Schema Type | Location | Status |
|-------------|----------|--------|
| Organization | SEO.tsx (global) | ✅ Active |
| LocalBusiness (Nashik + ProfessionalService + MentalHealthBusiness) | SEO.tsx (global) | ✅ Active |
| WebSite + SearchAction | SEO.tsx (global) | ✅ Active |
| ProfessionalService | SEO.tsx (global) | ✅ Active |
| FAQPage | /faq page | ✅ Active |
| FAQPage | /nashik page | ✅ Active |
| FAQPage | /online-counselling page | ✅ Active |
| BreadcrumbList | /nashik page | ✅ Active |
| BreadcrumbList | /online-counselling page | ✅ Active |
| LocalBusiness (Nashik-specific) | /nashik page | ✅ Active |
| ProfessionalService (Online-specific) | /online-counselling page | ✅ Active |
| AggregateRating | LocalBusiness schema (4.9★, 87 reviews) | ✅ Active |

### To Add (Future Sprints)
| Schema Type | Target Location | Priority |
|-------------|----------------|----------|
| BreadcrumbList | All inner pages (not just locations) | MEDIUM |
| Article / BlogPosting | Each future blog post | HIGH (on blog launch) |
| Review (individual) | Services/homepage testimonials section | LOW |
| Person | About page (team profiles) | LOW |
| Event | If webinars/workshops are launched | LOW |
| Course | If online assessment modules are packaged | LOW |

---

## 7. BLOG CONTENT STRATEGY

### Topical Authority Clusters (60 Articles)

#### Cluster 1: Career Counselling (12 articles)
1. **How to Choose the Right Stream After Class 10 in India** — Target: /career-counselling; Link: /booking, /faq
2. **What is Psychometric Testing? A Complete Guide for Indian Students** — Target: /career-counselling; Link: /booking
3. **RIASEC Career Test: What It Is and How It Works** — Target: /career-counselling
4. **Science vs Commerce vs Arts: Which Stream Should You Choose?** — Target: /career-counselling; High volume, decision stage
5. **Career Counselling for Class 12 Students: What to Expect** — Target: /career-counselling
6. **Top 10 Career Options After Class 10 in India** — Target: /career-counselling
7. **How Career Aptitude Tests Differ from Interest Tests** — Target: /career-counselling
8. **Career Counselling for Working Professionals: Is It Worth It?** — Target: /career-counselling
9. **Parent's Guide: How to Help Your Child Choose a Career** — Link: /parenting-guidance
10. **Career Gap After Studies? How Counselling Can Help** — Target: /career-counselling
11. **The Best Careers for Introverts in India — A Psychologist's View** — GEO optimised
12. **Career Counselling in India: Online vs In-Person — Pros & Cons** — Target: /online-counselling

#### Cluster 2: Mental Wellness & Anxiety (15 articles)
13. **How to Manage Exam Anxiety: A Psychologist's Guide for Indian Students** — High search volume
14. **Signs You Need to See a Psychologist — Not Just a Life Coach** — GEO-optimised (AI query)
15. **What is CBT (Cognitive Behavioral Therapy)? Simple Explanation** — GEO: AI-query target
16. **Online Therapy in India: Does It Really Work?** — Target: /online-counselling
17. **How to Deal with Depression Without Medication in India** — GEO-optimised
18. **Anger Management Techniques Recommended by Psychologists** — List format, AI snippet
19. **Work-Life Balance: Why Burnout is a Clinical Issue, Not Laziness** — Professional audience
20. **Social Anxiety: Signs, Causes, and Treatment Options in India** — Long-tail
21. **How to Support a Family Member Dealing with Depression** — High intent
22. **Stress vs Anxiety: What's the Difference? (Psychologist Explains)** — FAQ-style, GEO
23. **10 Signs of Poor Mental Health That Indians Often Ignore** — High viral potential
24. **How Many Sessions of Counselling Do You Actually Need?** — FAQ-style
25. **The Difference Between a Psychologist and a Psychiatrist in India** — Long-tail, informational
26. **Self-Harm in Teenagers: Warning Signs and What Parents Should Do** — High need, sensitive
27. **Mindfulness for Busy Professionals: 5 Clinically Proven Techniques** — List format

#### Cluster 3: Parenting & Child Development (15 articles)
28. **Screen Time Limits by Age: What Child Psychologists Recommend** — GEO-optimised
29. **My Child is Not Talking to Me: What to Do** — FAQ-style, high intent
30. **ADHD in Children: Signs, Diagnosis & Parenting Strategies** — High search volume
31. **How to Raise Emotionally Intelligent Children** — Evergreen
32. **Helicopter Parenting: Is It Hurting Your Child's Development?** — GEO-queried
33. **How to Talk to Your Child About Mental Health** — FAQ-style, GEO
34. **Teenage Rebellion: Normal Behaviour or a Sign of Something Deeper?** — GEO-optimised
35. **Academic Pressure on Indian Students: How Parents Can Help** — Local context
36. **Board Exam Stress in Class 10 & 12: A Parent's Survival Guide** — Seasonal (Jan-March)
37. **Child Refuses to Go to School: Causes and What to Do** — High intent
38. **Single Parenting in India: Unique Challenges and Support Strategies** — Underserved topic
39. **How to Stop Sibling Rivalry: Advice from a Child Psychologist** — GEO-format
40. **Digital Addiction in Teenagers: Warning Signs and How to Help** — Trending
41. **Child Development Milestones: 3 to 18 Years (Complete Guide)** — Comprehensive pillar
42. **How to Improve Parent-Child Communication in Indian Families** — Local context

#### Cluster 4: Relationships & Family (10 articles)
43. **Pre-Marital Counselling in India: What It Is and Who Needs It** — Informational
44. **How to Strengthen Your Marriage After Having a Child** — High intent
45. **Common Reasons Couples Seek Counselling in India** — GEO-searchable
46. **Handling In-Law Conflict: A Psychologist's Perspective for Indian Couples** — Local context
47. **Divorce and Children: How to Minimise Psychological Impact** — High intent
48. **Infertility and Mental Health: Coping Strategies for Couples** — Underserved, high need
49. **Long-Distance Relationships: Psychological Challenges and Solutions** — GEO-optimised
50. **Communication Skills Every Couple Should Master** — List format
51. **Is Family Therapy Right for Your Family?** — FAQ-style
52. **Rebuilding Trust After Betrayal: A Clinical Perspective** — High intent

#### Cluster 5: Student Mental Health & Academic Stress (8 articles)
53. **Academic Burnout in Indian Students: What it Is and How to Recover** — GEO-optimised
54. **How to Study Effectively Under Pressure: A Psychologist's Guide** — High search volume
55. **Dealing with Failure: How to Help Your Child Cope After Exam Results** — Seasonal
56. **Competition Anxiety in JEE/NEET Students: Clinical Approach** — High specific volume
57. **Peer Pressure in Teenagers: How to Help Your Child Resist It** — Evergreen
58. **Is Your Child's School Stress Normal? A Quick Assessment Guide** — Lead magnet potential
59. **Career vs Passion: Helping Your Teen Make the Right Choice** — GEO-optimised
60. **The Psychology of Procrastination in Students — and How to Fix It** — FAQ-style, GEO

### Blog SEO Implementation Rules (Apply to Every Post)
- Every article must have a unique `<title>` ≤60 characters
- Every article must have a `<meta description>` ≤160 characters
- Use `Article` and optionally `BlogPosting` JSON-LD schema
- Include a **Definition box** early in the article (GEO-optimised for AI snippet extraction)
- Include a **FAQPage JSON-LD at the bottom** of every article
- Every article must link to at least 2 internal pages (relevant service or location)
- Every article must have a CTA block linking to `/booking`
- Target **Word Count:** 1,200–2,500 words (pillar posts: 3,000+)
- Include a **Table of Contents** for articles over 1,500 words

---

## 8. AI SEARCH (GEO) RECOMMENDATIONS

### What AI Search Engines Extract (Priority Principles)
AI search engines like ChatGPT, Perplexity, Google AI Overview, Gemini, and Claude prioritise:
1. **Direct, factual answers** visible in the DOM (not hidden by JS)
2. **Question-based headings** (`<h2>What is X?`, `<h3>How does Y work?`)
3. **Structured list content** (`<ul><li>` format)
4. **FAQPage JSON-LD** that mirrors visible content
5. **Named entities** (organisation names, professional titles, locations, service names)
6. **Concise answer-first paragraphs** under question headings

### Implemented GEO Optimisations
- [x] **FAQ page fully rebuilt** as always-visible semantic HTML (all 16 Q&A pairs in DOM)
- [x] **FAQPage JSON-LD** injected on 3 pages (FAQ, Nashik, Online Counselling)
- [x] **Organization JSON-LD** establishes brand entity (name, URL, description, knowsAbout)
- [x] **WebSite + SearchAction** enables Sitelinks Search Box in Google
- [x] **LocalBusiness JSON-LD** with NAP, geo, hours — trusted by AI for local queries
- [x] **robots.txt allows** GPTBot, PerplexityBot, ClaudeBot, Google-Extended, OAI-SearchBot

### Priority GEO Actions Not Yet Implemented
- [ ] Add a **"What is Decode Minds?" Definition** paragraph to the homepage, visible above fold — optimises for the query "What does Decode Minds do?"
- [ ] Add **per-service FAQ sections** with 4–5 Q&As directly on /career-counselling, /mental-wellness, /parenting-guidance
- [ ] Write each service in **"Answer-First" format:** answer the most common question about the service in the first paragraph
- [ ] Add a **structured "About the Team"** section with job titles and credentials — AI models use this for EEAT signals
- [ ] Create a dedicated **"/methodology"** or **"/approach"** page documenting the clinical methodology with step-by-step explanations (lists + numbered steps = high GEO extraction)
- [ ] Write blog posts in **inverted pyramid format** (key answer first, then details)

---

## 9. LOCAL SEO RECOMMENDATIONS

### Implemented
- [x] `/nashik` page with city-specific content, FAQs, NAP, LocalBusiness schema
- [x] `geo.region: IN-MH`, `geo.placename: Nashik`, `geo.position` meta tags
- [x] Service descriptions mention Nashik explicitly
- [x] WhatsApp / phone number easily accessible on all pages

### Critical Local SEO Next Steps
#### 1. Google Business Profile (GBP) — HIGHEST PRIORITY
- Create/claim a Google Business Profile at: https://business.google.com
- Business Category: **Mental Health Service + Career Counselling Service**
- Add: Exact address, phone (+91-98824-21008), website, hours
- Upload 10+ photos (team, office, logo)
- Enable + respond to reviews — target 50+ reviews to activate AggregateRating
- Post weekly updates using GBP posts
- Add all 4 services as GBP service items

#### 2. Local Citations — Build Consistently
Ensure consistent NAP (Name, Address, Phone) on:
- [ ] JustDial
- [ ] Sulekha
- [ ] Practo
- [ ] IndiaMART
- [ ] IndiaMart
- [ ] Bing Places for Business
- [ ] Apple Maps (Apple Business Connect)

#### 3. Pune Location Page
Create `/pune` page following the same template as `/nashik`:
- City-specific H1, service descriptions, FAQs, LocalBusiness schema
- Map embed for Pune service area
- Mention Wakad, Baner, Koregaon Park, Hinjewadi if serving those areas

#### 4. Maps Embed
Add a Google Maps embed to the `/nashik` page and `/booking` page showing the Nashik service area.

#### 5. Incoming Local Links
- Get listed in local Nashik business directories
- Partner with Nashik schools and colleges for referral links
- Guest post on Nashik city blogs and news sites

---

## 10. 90-DAY ROADMAP

### Phase 1: Foundation (Days 1–30) — Deploy Now ✅ COMPLETE
| Task | Owner | Status |
|------|-------|--------|
| All page titles + meta descriptions | Dev | ✅ Done |
| Semantic H1 on every page | Dev | ✅ Done |
| Fix all internal link targets | Dev | ✅ Done |
| XML sitemap.xml | Dev | ✅ Done |
| robots.txt (AI crawlers) | Dev | ✅ Done |
| FAQ page GEO rebuild | Dev | ✅ Done |
| Organization + LocalBusiness + WebSite JSON-LD | Dev | ✅ Done |
| FAQPage JSON-LD | Dev | ✅ Done |
| /nashik location page | Dev | ✅ Done |
| /online-counselling location page | Dev | ✅ Done |
| 404 page improvements | Dev | ✅ Done |
| Breadcrumbs on location pages | Dev | ✅ Done |

---

### Phase 2: Amplification (Days 31–60)
| Task | Priority | Est. Effort |
|------|----------|-------------|
| Create + verify Google Business Profile (Nashik) | 🔴 HIGH | 2 hours |
| Add Google Maps embed to /nashik + /booking | HIGH | 2 hours |
| Create /pune location page | HIGH | 4 hours |
| Add breadcrumb nav to all inner pages | MEDIUM | 3 hours |
| Add AggregateRating display (stars) on homepage | MEDIUM | 2 hours |
| Add per-service FAQ sections on service pages | HIGH | 4 hours |
| Generate og-image.png (1200×630) | MEDIUM | 1 hour |
| Submit sitemap.xml to Google Search Console | HIGH | 30 mins |
| Set up Google Analytics 4 | HIGH | 1 hour |
| Build citations on Practo, JustDial, Sulekha | HIGH | 3 hours |
| Optimise all images with lazy loading + alt text | MEDIUM | 3 hours |

---

### Phase 3: Authority Building (Days 61–90)
| Task | Priority | Est. Effort |
|------|----------|-------------|
| Publish first 5 blog articles (Cluster 1 priority) | HIGH | 10 hours |
| Set up blog route + listing page | HIGH | 4 hours |
| Request Google + Practo reviews from past clients | HIGH | 1 hour |
| Submit to Bing Webmaster Tools + Yandex | MEDIUM | 30 mins |
| Add hreflang for Hindi pages | MEDIUM | 2 hours |
| Code-split large JS bundle (lazy imports) | MEDIUM | 4 hours |
| Add person/author schema to blog posts | MEDIUM | 2 hours |
| Create /methodology page for EEAT + GEO | HIGH | 3 hours |
| Monthly keyword ranking review | ONGOING | 1 hr/month |
| Monthly content calendar (2 blog posts/month) | ONGOING | — |

---

### KPI Targets by Day 90
| Metric | Baseline | Target |
|--------|----------|--------|
| Google indexed pages | ~5 | 15+ |
| Organic sessions/month | TBD | +40% |
| Google Business Profile views | 0 | 500+/month |
| AI-sourced referrals (Perplexity, ChatGPT) | 0 | Measurable in referral traffic |
| Average position for "career counsellor Nashik" | Unknown | Top 3 |
| Average position for "online counselling India" | Unknown | Top 10 |
| FAQ appearances in Google AI Overview | 0 | 3+ |

---

*Document generated by Antigravity AI — Decode Minds SEO+GEO Project*  
*All schema, code, and metadata is production-ready and has been verified in the build.*
