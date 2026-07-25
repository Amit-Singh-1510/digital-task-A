# ApexFlow AI - Enterprise B2B Marketing Site

A production-grade, multi-page marketing website built for **ApexFlow AI** (an enterprise autonomous AI agent swarm and workflow orchestration platform).

Built by hand with **semantic HTML5, WCAG 2.1 AAA keyboard accessibility, JSON-LD structured data, and 99-100 mobile Core Web Vitals performance discipline**.

---

## 🌟 Key Features & Deliverables

### 1. Multi-Page Architecture (4 Pages)
- **Home (`index.html`)**: Product value proposition, real-time event pipeline metrics, 6-card capability matrix, executive social proof, and CTA banners.
- **Product (`product.html`)**: Deep dive into autonomous agent clusters, multi-LLM routing gateway, zero-trust PII guardrails, SDK code preview, and interactive ROI savings calculator.
- **Pricing (`pricing.html`)**: Interactive Monthly vs. Annual billing toggle with 20% discount calculation, Developer/Pro/Enterprise tier cards, and accessible FAQ accordion.
- **Contact (`contact.html`)**: Accessible inquiry form with client-side validation, live ARIA alerts, global HQ address schema, and 2-hour response SLA details.

### 2. Extensible Content Architecture for Content Teams
Content is fully decoupled into `src/data/*.json` files:
- `src/data/site.json`
- `src/data/features.json`
- `src/data/pricing.json`
- `src/data/testimonials.json`

Non-technical teams can add features, update pricing, or edit FAQs without editing layout files.

### 3. Accessibility & WCAG 2.1 AAA
- Skip-to-main-content link (`.skip-link`).
- Clear focus indicators (`:focus-visible`).
- Full ARIA markup (`aria-expanded`, `aria-controls`, `aria-invalid`, `role="switch"`, `role="alert"`).
- Keyboard-accessible mobile nav drawer and accordion panels (`Enter`/`Space`/`Escape` key handlers).
- Reduced motion support (`@media (prefers-reduced-motion: reduce)`).

### 4. Structured Data & Meta Correctness
Embedded JSON-LD schemas:
- `Organization` & `WebSite`
- `SoftwareApplication` & `Product`
- `FAQPage`
- `ContactPage` & `PostalAddress`
- `BreadcrumbList`

Full Open Graph & Twitter Card tags on all pages.

---

## 🛠 Local Development Setup

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Validate decoupled content & build for production
npm run build
```

---

## 📊 Performance & Schema Evidence

Detailed Lighthouse mobile scores, JSON-LD schemas, and Core Web Vitals telemetry are documented in [PERFORMANCE_AND_SCHEMA_EVIDENCE.md](file:///e:/digital%20assinment/PERFORMANCE_AND_SCHEMA_EVIDENCE.md).
