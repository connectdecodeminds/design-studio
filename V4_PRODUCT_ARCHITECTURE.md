
# 🧠 DecodeMinds V4 - Founder Product Architecture (FINAL)

This document serves as the **Master Blueprint** for the engineering team. It moves beyond design into full-stack product architecture.

---

## 🏗️ 1. Architecture Overview (The 4 Engines)

The platform is designed as four modular engines:

1.  **Assessment Engine**: Handles test taking, scoring logic, and raw data capture.
2.  **Intelligence Engine**: The "Brain". Handles AI analysis, risk scoring, predictive career mapping, and counselor strategy generation.
3.  **Content Engine (CMS)**: Manages all frontend content, ensuring the app is dynamic and not hardcoded.
4.  **Admin Control Engine (C-Panel)**: The interface for Founders, Counselors, and Admins to operate the business.

---

## 💾 2. Data Models (PostgreSQL Schema)

### `Clients`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | Primary Key |
| `risk_score` | Int | 0-100, AI Calculated via `intelligenceEngine.ts` |
| `career_alignment` | Int | 0-100, Match between interest & aptitude |
| `tags` | JSONB | e.g. ["High Potential", "Exam Anxiety"] |

### `Assessments`
| Field | Type | Description |
| :--- | :--- | :--- |
| `id` | UUID | PK |
| `scoring_logic` | JSONB | Rules for converting answers to Trait Scores |

### `Reports`
| Field | Type | Description |
| :--- | :--- | :--- |
| `type` | Enum | `auto` (single test) or `combined` (multi-test) |
| `ai_summary` | Text | Generated interpretation |
| `pdf_url` | String | S3 Link |

---

## 🤖 3. Intelligence Logic (See `src/services/intelligenceEngine.ts`)

### **Risk Calculation Algorithm**
```typescript
Risk = (Anxiety_Score * 0.7) + ((100 - Emotional_Stability) * 0.3)
```
*Purpose:* Identifies clients needing immediate clinical attention.

### **Predictive Career Mapping**
*Logic:* Weighted matrix multiplication of Trait Scores against Career Profiles.
*Example:* `Engineering_Fit = (Analytical * 0.4) + (ProblemSolving * 0.3) + ...`

---

## 🚀 4. Implementation Roadmap

### Phase 1: Core Engines (Current Status)
- [x] Founder Admin UI (V3 Complete)
- [x] Intelligence Engine Services (Risk & Career Logic Implemented)
- [x] Basic Routing & Layouts

### Phase 2: Data Integration (Next Steps)
- [ ] Connect React Query to `intelligenceEngine.ts`
- [ ] Replace Mock Data in `Dashboard.tsx` with Service Calls
- [ ] Implement PDF Generation Service

### Phase 3: AI Connection
- [ ] Connect OpenAI API for "Natural Language Explanations" of the calculated scores.

---
*Created by Design Studio AI - V4 Architecture*
