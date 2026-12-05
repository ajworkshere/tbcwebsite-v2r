# BadgerFit Website Content Brief & Redesign Guide (First Version)

> **Document:** Website Content Brief & Homepage Launch Plan  
> **Target File:** `WEBCONTENT.MD` (Repository Root)  
> **Status:** Revised Draft for First Website Version (November 2026)  
> **Governing Repository Files:** [`docs/PRD.md`](docs/PRD.md), [`docs/SAFETY.md`](docs/SAFETY.md), [`docs/DESIGN.md`](docs/DESIGN.md), [`my-camera-app/src/lib/problemSolver.js`](my-camera-app/src/lib/problemSolver.js), [`my-camera-app/src/lib/footCheckModel.js`](my-camera-app/src/lib/footCheckModel.js), [`my-camera-app/src/lib/badgerChatKb.js`](my-camera-app/src/lib/badgerChatKb.js), [`website-staged/privacy.html`](website-staged/privacy.html), and [`website-staged/account-deletion.html`](website-staged/account-deletion.html).

---

## Executive Overview & Redesign Rules

This brief provides a truthful, simple foundation for the first release of **The Badger Co.** website (`thebadgerco.in`). 

The primary goal of this first website version is to clearly explain the **live BadgerFit beta web app**, with the primary focus on **Fit Check** (shoe-specific discomfort) and **Foot Check** (general everyday foot comfort).

### Essential Rules for All Public Website Copy
1. **Focus on the live beta:** Focus on what users can do in the app today: question-based Fit Check and Foot Check.
2. **Soften all claims:** Never claim the app "pinpoints causes," "knows why," "fixes shoe pain," or "guarantees fit." Use honest, probabilistic phrasing: *"Your answers suggest this may be contributing,"* *"Consider testing one practical adjustment at a time,"* and *"General comfort guidance based on footwear fit principles."*
3. **No medical claims:** BadgerFit is an educational footwear-fit companion, not a medical device. Never use diagnostic or curative words (*diagnose*, *treatment*, *cure*, *pain relief*, *clinical validation*).
4. **Safety is a boundary, not marketing:** Diabetes, neuropathy, numbness, and other medical flags belong strictly in a cautious safety section. **Do not market BadgerFit to people with diabetes or clinical foot conditions.**
5. **No unverified claims about cost, privacy, or security:** Clearly mark any statements regarding pricing, privacy, security, and legal compliance that cannot be independently confirmed from repository source code alone.
6. **Feature status labels:** Every feature is marked with one of three explicit labels:
   * `[Confirmed]` — verified fully active in current source code.
   * `[Needs Verification]` — partial, draft, or dependent on unverified live infrastructure.
   * `[Unavailable in Beta]` — disabled in code or deferred to future roadmap; **do not name or promote on the public website.**

---

## 1. What BadgerFit Is

### One-Sentence Description
> **"BadgerFit is an educational footwear-fit companion that helps adults explore why a pair of shoes may feel uncomfortable, test practical everyday adjustments, and build a personal record of what works for their feet."**

### Purpose & Problem Addressed
Shoe discomfort is common, personal, and difficult to interpret:
* Standard shoe sizing relies almost exclusively on length, ignoring variations in foot width, instep volume, toe splay, and heel width.
* When shoes slip, pinch, or rub, people typically resort to unguided trial and error—buying random insoles, pulling laces tighter, or assuming shoes simply need a painful "break-in" period.
* Generic fit advice rarely considers whether the shoe has laces, what socks or insoles are being used, when the discomfort starts, or where friction occurs.

BadgerFit addresses this by providing structured, question-based guidance:
* **Explores contributing factors:** Considers shoe category, closure type (laces vs. slip-on), specific discomfort location, and timing to suggest factors that may be contributing to friction or pressure.
* **Suggests practical, reversible adjustments:** Guides users through low-effort changes (such as alternate lacing methods, testing factory footbeds, or adjusting sock thickness) before they spend money on new gear.
* **Screens for red flags:** Distinguishes routine footwear fit friction from symptoms that warrant medical attention (such as persistent numbness, severe swelling, or open skin).
* **Maintains personal fit history:** Allows users to save shoes and checks to keep track of what they have already tested.

*Repository Evidence:* [`docs/PRD.md`](docs/PRD.md#L5-L25), [`docs/SAFETY.md`](docs/SAFETY.md#L6-L26), [`my-camera-app/src/lib/badgerChatKb.js`](my-camera-app/src/lib/badgerChatKb.js#L45-L51).

---

## 2. Who It Is For (Audience Hypotheses)

> [!NOTE]
> **Audience Disclaimer:** The user groups below are **design hypotheses** based on product flows in [`docs/PRD.md`](docs/PRD.md#L26-L38). They have not been validated by commercial market research or cohort analytics. They represent common footwear situations, not verified demographic facts.

### Hypothesis 1: Pair-Specific Troubleshooters ("My Shoes Rub or Pinch")
* **Situation:** Adults who wear everyday walking shoes, dress shoes, loafers, or boots that cause localized rubbing, heel slip, or tight toes.
* **Frustrations:** Unsure whether the issue is a normal break-in symptom, an incorrect fastening, or a fundamental mismatch with the shoe's shape.
* **What they may want:** A quick, structured way to see if a simple, reversible adjustment (like re-lacing or sock choice) will help before giving up on the pair.

### Hypothesis 2: Habitual Footwear Modifiers ("Testing Insoles & Pads")
* **Situation:** Wearers who actively experiment with aftermarket insoles, heel grips, or tongue pads.
* **Frustrations:** Adding thick cushioned inserts that crowd the shoe across the instep or toes, accidentally making comfort worse; losing track of what adjustments were tried on which pair.
* **What they may want:** Methodical, step-by-step guidance that tests one change at a time (e.g., verifying fit with the factory footbed first).

### Hypothesis 3: High-Standing Workers & Daily Commuters ("Daily Foot Fatigue")
* **Situation:** Adults who spend long hours on their feet (such as retail, hospitality, healthcare, or daily transit commuters) experiencing generalized foot tiredness or ball-of-foot soreness.
* **Frustrations:** Daily fatigue that builds up across multiple shoes; difficulty telling whether fatigue is from footwear lack of cushioning or daily standing hours.
* **What they may want:** Non-shoe-specific comfort observations (Foot Check) that take daily standing hours into account.

### Hypothesis 4: Footwear Wardrobe Planners ("Tracking Fit Across Pairs")
* **Situation:** Thoughtful shoe buyers who want to avoid repeating the same sizing and shape mistakes when purchasing future footwear.
* **Frustrations:** Inconsistent fit across different brands and models; forgetting why a previous pair felt uncomfortable.
* **What they may want:** A saved shoe collection and fit history to help identify recurring patterns over time.

*(Note: Users with medical conditions such as diabetes are explicitly excluded from marketing personas; see Section 7 for safety handling).*

---

## 3. Feature Inventory & Verification Status

Every feature in the repository is audited and assigned a strict status label below.

```mermaid
flowchart TD
    subgraph ConfirmedFeatures["[Confirmed] Available in Live Beta"]
        FC["Fit Check (Shoe Discomfort)"]
        FTC["Foot Check (Everyday Foot Comfort)"]
        MS["My Shoes (Collection & Detail)"]
        MF["My Foot (Comfort Hub)"]
        PI["Personal Patterns & Shoe Intelligence"]
        LH["Learn Hub & Anatomy Viewers"]
        TH["Appearance (Dark/Light Theme)"]
        KB["In-App Support KB & Bug Reporting"]
    end

    subgraph NeedsVerificationFeatures["[Needs Verification] Partial or Deployment-Dependent"]
        NPG["Next Pair Guide (Shopper Deck UI)"]
        SC["Shoe Comparison (No dedicated tool)"]
        FRO["Foot Check Offline Retry Queue"]
        AE["18+ Age Gate Server Hook Enforcement"]
        AD["Complete Multi-Table Account Deletion"]
        AN["Privacy-Isolated Analytics Delivery"]
        FREE["Commercial Model / Free Access Terms"]
    end

    subgraph UnavailableFeatures["[Unavailable in Beta] Suppressed or Disabled"]
        SCN["Optical Foot Scanning (Camera/A4 Paper)"]
        STR["Store / Shopping Cart / In-App Checkout"]
        AFF["Affiliate Links (e.g., Amazon Associates)"]
    end
```

### Feature Details

| Feature | Status | What the User Does | What the User Receives | Code Citation |
|:---|:---:|:---|:---|:---|
| **Fit Check** | `[Confirmed]` | Selects/adds a shoe; chooses up to 3 discomfort areas; details specific symptoms; answers safety check; reports timing, socks, and insole context. | Structured plan: **Try First** (practical adjustment), **Why This** (rationale), **What to Avoid** (cautions), **Try Next**, and visual **Fit Discomfort Map**. | [`my-camera-app/src/lib/problemSolver.js`](my-camera-app/src/lib/problemSolver.js#L58-L358), [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L9625-L9680) |
| **Foot Check** | `[Confirmed]` | Opens check without a shoe; selects discomfort zones on foot graphic; reports daily standing hours; answers diabetes/sensitivity context and red-flag screening. | 5-part overview: **Your Answers**, **What We Noticed**, **Try First**, **What to Avoid**, and **Safety Guidance**. Saves to My Foot history. | [`my-camera-app/src/lib/footCheckModel.js`](my-camera-app/src/lib/footCheckModel.js#L16-L281), [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L6825-L7010) |
| **My Shoes (Collection)** | `[Confirmed]` | Adds shoes (brand, model, type, subtype, nickname); taps pair to run checks; deletes retired shoes (preserves check history). | Digital footwear collection; shoe-specific check history and logged outcomes. | [`my-camera-app/src/SavedShoes.jsx`](my-camera-app/src/SavedShoes.jsx#L1-L150), [`my-camera-app/src/lib/shoeStore.js`](my-camera-app/src/lib/shoeStore.js#L1-L80) |
| **My Foot** | `[Confirmed]` | Navigates to My Foot tab; reviews past Foot Checks and standing load context over time. | Centralized personal foot history and comfort baseline. | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L2370-L2415) |
| **Shoe Intelligence & Personal Patterns** | `[Confirmed]` | Reviews Insights after completing multiple checks across shoes. | Derived recurring patterns across pairs; strictly shows empty states when data is insufficient (never fabricates patterns). | [`my-camera-app/src/lib/fitIntelligence.js`](my-camera-app/src/lib/fitIntelligence.js#L1-L120), [`my-camera-app/src/lib/shoePattern.js`](my-camera-app/src/lib/shoePattern.js#L1-L90) |
| **Learn Hub & Anatomy Viewers** | `[Confirmed]` | Explores interactive shoe anatomy (upper, toe box, outsole, heel) and foot anatomy; reads glossary terms and myth-busting articles. | Plain-language footwear education and contextual definitions linked directly to results. | [`my-camera-app/src/BadgerFitLanding.jsx`](my-camera-app/src/BadgerFitLanding.jsx#L30-L170), [`my-camera-app/src/FootAnatomy.jsx`](my-camera-app/src/FootAnatomy.jsx#L1-L60) |
| **Theme Switching & In-App Help** | `[Confirmed]` | Switches appearance between Dark, Light, or System; accesses support FAQ and bug reporting. | Instant interface adaptation; direct access to in-app knowledge base. | [`my-camera-app/src/ThemeContext.jsx`](my-camera-app/src/ThemeContext.jsx#L1-L80), [`my-camera-app/src/lib/badgerChatKb.js`](my-camera-app/src/lib/badgerChatKb.js#L40-L370) |
| **Next Pair Guide** | `[Needs Verification]` | Views shopper guidance based on saved patterns. | Guidance cards suggest what shoe last shapes to look for; contains visual placeholders in the shopper deck; not a live marketplace. | [`docs/PRD.md`](docs/PRD.md#L69), [`docs/DESIGN.md`](docs/DESIGN.md#L60) |
| **Shoe Comparison** | `[Needs Verification]` | Advised in copy to compare pairs. | No dedicated side-by-side comparison tool currently exists in code. | [`docs/PRD.md`](docs/PRD.md#L70), [`docs/DESIGN.md`](docs/DESIGN.md#L82) |
| **Foot Check Offline Queue** | `[Needs Verification]` | Completes Foot Check offline. | Saves to Supabase cloud, but lacks the durable local-first retry queue of Fit Check. | [`docs/PRD.md`](docs/PRD.md#L80), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md#L55) |
| **18+ Age Gate Server Enforcement** | `[Needs Verification]` | Confirms adult eligibility (18+) on registration. | Frontend UI gate and SQL exist, but live production Supabase Auth hook enforcement is unverified by repo alone. | [`docs/PRD.md`](docs/PRD.md#L79), [`my-camera-app/src/lib/ageGate.js`](my-camera-app/src/lib/ageGate.js) |
| **Full Account Deletion Coverage** | `[Needs Verification]` | Requests deletion in Profile → Manage Data (types `DELETE`). | Backend endpoint and SQL exist, but live production multi-table purge verification remains required. | [`my-camera-app/src/ui/ManageDataScreen.jsx`](my-camera-app/src/ui/ManageDataScreen.jsx#L1-L100), [`docs/PRD.md`](docs/PRD.md#L108) |
| **Commercial Terms ("Free")** | `[Needs Verification]` | Accesses beta without paywall. | Currently no checkout is active, but long-term free access or pricing terms are unconfirmed business decisions. | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L367) |
| **Camera Foot Scanning** | `[Unavailable in Beta]` | *Disabled in production.* | Optical camera scanning with A4 paper is compiled out in production (`SCAN_AVAILABLE = false`). | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L356-L359), [`docs/SAFETY.md`](docs/SAFETY.md#L46-L49) |
| **Store & Checkout** | `[Unavailable in Beta]` | *Disabled in beta.* | In-app checkout, carts, pricing, and product purchasing are completely suppressed (`BETA_COMMERCE_ENABLED = false`). | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L367), [`my-camera-app/src/betaCopyTruthfulness.test.js`](my-camera-app/src/betaCopyTruthfulness.test.js#L22-L33) |
| **Affiliate Links (e.g., Amazon)** | `[Unavailable in Beta]` | *Disabled in beta.* | All affiliate tracking, commission CTAs, and merchant links are suppressed. | [`my-camera-app/src/betaCopyTruthfulness.test.js`](my-camera-app/src/betaCopyTruthfulness.test.js#L48-L53) |

---

## 4. How It Works (Accurate User Journeys)

### Journey 1: Fit Check (Shoe Discomfort)
1. **Shoe Details:** The user chooses a saved pair or adds a new shoe. The app asks for the shoe category (Sneaker, Walking, Formal, Boot, Other). For formal shoes, it asks for the subtype (Loafer, Derby, Oxford) and confirms whether it has laces or is a slip-on. *(Shoes without laces are never shown lacing advice).*
2. **Problem Area (Where?):** The user selects up to 3 areas: Heel, Toes/Forefoot, Top of foot, Arch, Ball of foot, or Whole shoe.
3. **Specific Friction (What?):**
   * *Heel:* e.g., "It lifts or slips out as I walk" or "It rubs or catches at the back."
   * *Toes:* e.g., "Squeezed or cramped across the toes" or "Rubbing on the outer edge or little toe."
   * *Top of foot:* "Pressure or tightness" or "Numbness or tingling."
4. **Safety Check:** Explicitly screens for red flags: severe pain regardless of shoe, numbness that stays with shoe off, persistent swelling, open skin, difficulty walking, bleeding, or infection signs. Users must select "None of these" or the applicable flag.
5. **Context Questions:** Timing (immediately, within 30 min, after a few hours, end of day), socks worn (thin, thick), and insole type (factory, added insole).
6. **Result Hierarchy:**
   * **If a red flag is reported:** Routine fit advice is suppressed. Escalation guidance displays: *"Stop using the shoe for now and consider speaking with a qualified healthcare professional."*
   * **If no red flags:**
     * **Try First:** One practical, reversible adjustment (e.g., *"Try heel-lock lacing using the top eyelets to secure your heel without over-tightening the rest of the shoe"* or *"Try thinner socks and see whether the pressure changes"*).
     * **Why This:** Plain-English explanation connecting the recommendation to reported answers.
     * **What to Avoid:** Cautions (e.g., *"Avoid tightening the laces further to hold the foot back — that usually adds pressure across the instep"*).
     * **Other Things You Can Try:** Secondary suggestions (e.g., trying a shoe with a rounder toe box).
     * **Fit Discomfort Map:** Visual graphic showing where the selected issue sits on the shoe.
7. **Save & Follow-up:** The user saves the check to their shoe history and can later record an outcome (whether the adjustment helped).

*Evidence:* [`my-camera-app/src/lib/problemSolver.js`](my-camera-app/src/lib/problemSolver.js#L193-L358), [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L10850-L10875).

---

### Journey 2: Foot Check (Everyday Foot Comfort)
1. **Entry:** User starts Foot Check (no shoe required).
2. **Discomfort Zones:** Taps zones on an interactive foot graphic: Toes, Ball of foot, Arch (inner midfoot), Outer midfoot, Heel, Top/instep, or selects no specific discomfort.
3. **Daily Standing Hours:** Selects daily time on feet (<2h, 2–6h, 6–8h, 8+ hours).
4. **Health & Sensitivity Context:** Reports diabetes or foot sensation status.
5. **Safety Check:** Confirms whether red-flag symptoms are present.
6. **Insole Experience:** Notes whether past insoles helped, made no difference, made discomfort worse, or unsure. *(If an insole made discomfort worse, the app advises testing with the factory footbed only to verify whether insert volume was crowding the shoe).*
7. **The 5-Card Result Deck:**
   * **Your Answers:** Summary of reported areas, standing hours, and context.
   * **What We Noticed:** Summary of load factors (e.g., cumulative load from 8+ hours on daily surfaces).
   * **Try First:** General footwear comfort practices (e.g., checking that the widest part of the foot aligns with the shoe).
   * **What to Avoid:** Clear cautions (e.g., avoiding rigid arch supports that create sharp pressure points).
   * **Safety Guidance:** Explicit non-medical reminder and clinical escalation instructions.

*Evidence:* [`my-camera-app/src/lib/footCheckModel.js`](my-camera-app/src/lib/footCheckModel.js#L16-L281), [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L6940-L7010).

---

## 5. Homepage-First Launch Plan & Concise Copy

### Strategic Recommendation: Homepage-First Launch
Rather than building an extensive multi-page website initially, **launch with a single, clear, high-quality homepage (`index.html`)** alongside the verified compliance pages (`privacy.html` and `account-deletion.html`).

**Why this is the best approach for the first version:**
1. **Focus:** Directs all attention to the live beta and its two working core features (Fit Check and Foot Check).
2. **Speed & Reliability:** The live marketing site is hosted externally on Hostinger (`thebadgerco.in`), while the web app runs on Vercel/Render. A concise homepage minimizes deployment complexity and eliminates empty or placeholder subpages.
3. **Compliance Safety:** Prevents compliance drift by keeping marketing claims tightly aligned with verified app capabilities.

---

### Ready-to-Use Homepage Copy (`index.html`)

```text
[NAVIGATION BAR]
Brand: The Badger Co.
Links: Fit Check · Foot Check · How It Works · Safety · FAQ
CTA Button: Open BadgerFit ↗

[HERO SECTION]
Eyebrow: BADGERFIT BETA · WEB APPLICATION
Headline: Practical footwear guidance. One adjustment at a time.
Subheadline: BadgerFit is an educational companion that helps you explore why a pair of shoes may feel uncomfortable, test practical everyday adjustments, and build a personal record of what works for your feet.
Primary CTA: Open BadgerFit ↗
Secondary CTA: Learn How It Works ↓
Microcopy: Educational footwear guidance · Non-diagnostic · Question-based checks. No camera or paper required.

[THE PROBLEM]
Headline: Why shoes feel wrong—and why guessing doesn't work.
Body: Most shoe sizing relies on a single number: length. But real footwear comfort depends on instep volume, toe splay, heel width, and how many hours you spend on your feet. When a pair rubs or pinches, buying random insoles or pulling laces tighter often makes the problem worse. BadgerFit gives you a structured, question-based way to test simple adjustments before giving up on a pair.

[TWO CORE CHECKS]
Card 1: Shoe Fit Check
Tag: FOR A SPECIFIC PAIR
Headline: Troubleshoot a shoe you already own.
Body: Have a shoe that pinches your toes, rubs your heel, or presses across your instep? Select your shoe type, identify where friction occurs, and explore practical, reversible adjustments—such as targeted lacing or sock choices—tailored to that shoe.
Button: Start Fit Check in App ↗

Card 2: Foot Check
Tag: FOR EVERYDAY COMFORT
Headline: Understand everyday foot comfort.
Body: No specific shoe in hand? Report where your feet feel tired, your daily standing hours, and past insole experiences to receive general comfort guidance and learn what footwear features to consider.
Button: Start Foot Check in App ↗

[HOW IT WORKS]
Headline: How BadgerFit works
Step 1: Tell us what you notice
Select your shoe type and point to where it feels uncomfortable. Fit Check and Foot Check use structured questions. No camera or paper required.
Step 2: Instant safety screening
We screen for red-flag symptoms upfront. If discomfort suggests a medical issue rather than a shoe adjustment, we advise pausing wear and consulting a healthcare professional.
Step 3: Test practical, reversible changes
Receive simple steps to try first—from heel-lock lacing to testing factory footbeds—along with clear guidance on common habits to avoid.

[HONEST BOUNDARIES BANNER]
Headline: Built on clear boundaries.
• Educational, not medical: BadgerFit provides footwear comfort guidance, not medical diagnosis, treatment, or clinical foot evaluations.
• Camera Scan: Not available in the public beta. All current guidance is based entirely on your reported answers.
• Unbiased guidance: We do not sell footwear, run an in-app store, or earn affiliate commissions. Recommendations are purely educational.

[FREQUENTLY ASKED QUESTIONS]
Q: What is BadgerFit?
A: BadgerFit is a web application developed by The Badger Co. It helps adults explore why specific shoes feel uncomfortable, review everyday foot comfort habits, and test practical adjustments like lacing techniques or sock choices.

Q: Can I scan my foot with my phone camera?
A: No. Foot scanning using a camera is unavailable in the current beta. BadgerFit relies entirely on structured questions about your shoe and comfort observations. Fit Check and Foot Check use structured questions. No camera or paper required. Camera Scan is not available in the public beta.

Q: Does BadgerFit diagnose foot conditions or guarantee a fit?
A: No. BadgerFit is an educational footwear companion, not a medical device. It does not diagnose, treat, or cure medical conditions, nor does it guarantee a fit. If you have severe pain, lingering numbness, spreading swelling, or open wounds, or if you manage diabetes, consult a qualified healthcare professional.

Q: Can I buy shoes or insoles through BadgerFit?
A: No. The beta does not provide an in-app cart, checkout, or affiliate purchase links. Any product types mentioned (such as thin footbeds or heel grips) are general, unbranded category examples provided for informational purposes.

Q: Is BadgerFit free to use?
A: The current beta is accessible without payment. Future pricing or feature access terms have not been finalized.

Q: How is my data handled?
A: Data collection is limited to operating your fit guidance. You can delete individual saved shoes or permanently delete your account and all associated records directly in the app under Profile → Manage Data.

[FOOTER]
Operator: The Badger Co., Kanpur, Uttar Pradesh, India.
Contact: support@thebadgerco.in
Compliance Links: Privacy Policy · Account Deletion · Terms of Use
Disclaimer: BadgerFit is an educational shoe-fit and comfort tool, not a medical device. Intended for adults aged 18 and older.
```

---

## 6. Visual Suggestions & Screen Recommendations

To explain BadgerFit honestly on the marketing website, use authentic UI elements from the application rather than generic lifestyle footwear stock imagery.

| Priority | Recommended App Screen | Repository Source | Why It Explains the Product |
|:---:|:---|:---|:---|
| **1** | **Fit Check: Discomfort Selection ("Where does it hurt?")** | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L9625-L9680) | **Highest Value.** Visually demonstrates that BadgerFit is an intuitive, question-based tool where users point to familiar shoe zones (Heel, Toes, Instep, Arch). Camera Scan remains unavailable in the public beta. |
| **2** | **Fit Check: Result Plan Screen** | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L10850-L10875) | Shows the practical hierarchy of the guidance: **Try First** (one reversible experiment), **Why this** (transparent reasoning), and **What to avoid** (preventing damage). |
| **3** | **Interactive Shoe Anatomy Viewer** | [`my-camera-app/src/BadgerFitLanding.jsx`](my-camera-app/src/BadgerFitLanding.jsx#L30-L170), [`my-camera-app/public/images/home/shoe-anatomy-v1.jpg`](my-camera-app/public/images/home/shoe-anatomy-v1.jpg) | Demonstrates The Badger Co.'s footwear craft authority with clean line diagrams illustrating the upper, toe box, outsole, and shoe last. |
| **4** | **Foot Check: 5-Card Overview** | [`my-camera-app/src/App.jsx`](my-camera-app/src/App.jsx#L6940-L6975) | Clearly shows the 5-card structure: Your Answers, What We Noticed, Try First, What to Avoid, and Safety Guidance. |
| **5** | **Collection / My Shoes Rack** | [`my-camera-app/src/SavedShoes.jsx`](my-camera-app/src/SavedShoes.jsx#L1-L150) | Shows how users save their everyday shoes, dress shoes, and sneakers to track fit notes over time. |

### Evaluation of the First Question Screens
* **Shoe Type & Fastening Selection (Step 1):** **Recommended.** Showing the screen where users select shoe type (Formal, Loafer, Sneaker, Boot) and fastening (laces vs. slip-on) immediately communicates that recommendations are tailored to shoe construction (e.g., loafers do not receive lacing advice).
* **Area Selection (Step 2):** **Highly Recommended.** Highlights how fast and simple it is to point to friction areas.
* **Safety Screening Screen:** **Recommended as a callout illustration.** Demonstrates ethical responsibility by showing the app's upfront safety screening.

---

## 7. Safety, Red Flags & Boundaries (Non-Marketing Section)

> [!IMPORTANT]
> **Strict Regulatory & Ethical Boundary:** The safety guidelines below must **never** be framed as marketing features or used to target clinical cohorts. They exist strictly as conservative safeguards to protect users.

### 1. Handling Diabetes & Reduced Foot Sensation
* **Why it is asked in the app:** Diabetes and peripheral neuropathy can impair foot sensation. A person with reduced sensation might not feel chafing, pressure, or blister formation that could lead to serious skin breakdown.
* **What the app does when diabetes/reduced sensation is reported:**
  * Routine suggestions for over-the-counter toe spacers, pads, or rigid inserts are **suppressed** ([`my-camera-app/src/lib/footCheckModel.js`](my-camera-app/src/lib/footCheckModel.js#L208-L214)).
  * The user is shown explicit advice to inspect their feet daily for redness, pressure marks, or skin changes.
  * The app explicitly directs the user to consult a healthcare professional or podiatrist before using footwear inserts.
* **Website Marketing Rule:** **Never market BadgerFit to individuals with diabetes.** Never claim that BadgerFit provides "diabetic shoe fitting" or "diabetic foot protection." Keep diabetes mentions strictly inside the safety boundary copy.

### 2. Red-Flag Symptoms & Recommendation Suppression
The app screens for clinical red flags across both Fit Check and Foot Check:
* Pain severe enough to stop walking regardless of the shoe.
* Numbness or tingling that does not resolve after the shoe is removed.
* Swelling that persists after resting, or swelling localized to only one foot.
* Open, broken, or bleeding skin, or signs of infection (hot, spreading, or leaking fluid).
* Inability to walk normally even with shoes off.

**When any red flag is reported:**
* Routine fit experimentation is completely **suppressed** (`plan.escalated = true`, `plan.stopWear = true`).
* The user is shown prominent safety advice: *"Stop using the shoe for now and consider speaking with a qualified healthcare professional."* ([`my-camera-app/src/lib/problemSolver.js`](my-camera-app/src/lib/problemSolver.js#L357-L358), [`docs/SAFETY.md`](docs/SAFETY.md#L43-L45)).

### 3. Claims Integrity & Phrasing Standards
* **Do not use:** *diagnose*, *treatment*, *cure*, *prevent*, *injury prevention*, *pain relief*, *orthopedic fix*, *clinically proven*, or *guaranteed fit*.
* **Preferred phrasing:** *"Your answers suggest this may be contributing,"* *"Consider testing one change at a time,"* *"General footwear comfort guidance,"* and *"Stop wearing the shoe and seek qualified professional advice if discomfort persists."*

### 4. Privacy, Security & Legal Claims Requiring Operational Verification
Before publishing claims regarding privacy, security, and data handling on the live website, the following items must be verified:
* `[Needs Verification]` **Adult Age Eligibility (18+):** The frontend gate and SQL exist, but live production Supabase Auth hook enforcement must be operationally verified.
* `[Needs Verification]` **Account Deletion Completeness:** While in-app self-service deletion is implemented in code ([`my-camera-app/src/ui/ManageDataScreen.jsx`](my-camera-app/src/ui/ManageDataScreen.jsx#L1-L100)), live end-to-end purge across all Supabase production tables requires operational confirmation before claiming complete data eradication.
* `[Needs Verification]` **Data Hosting & Privacy Regulations:** Staged policies cite India's DPDP Act 2023 and infrastructure hosted on Supabase, Vercel, Render, and Hostinger ([`website-staged/privacy.html`](website-staged/privacy.html)). Live operational compliance must be confirmed by the product owner before publishing.
* `[Confirmed]` **Optical Camera Scanning Status:** Confirmed paused in production code (`SCAN_AVAILABLE = false`). The website can truthfully state that camera scanning is not used in the live beta.
* `[Confirmed]` **Commercial Neutrality:** Confirmed disabled in code (`BETA_COMMERCE_ENABLED = false`). The website can truthfully state that BadgerFit does not earn affiliate commissions or sell footwear in the beta.

---

## 8. Open Questions & Stakeholder Decisions

The following product and operational questions require decisions from the product owner before website launch:

1. **Brand Architecture:**
   * Should the public website be branded as **The Badger Co.** featuring BadgerFit as its digital tool, or should **BadgerFit** be the primary brand on the domain?
2. **Access Model (Guest Check vs. Mandatory Registration):**
   * The live app currently requires user authentication (`user?.id`) and adult age confirmation for all features. Should the website provide an ungated, interactive "Demo Fit Check" for marketing visitors, or link directly to the app sign-in screen?
3. **Footwear Scope Messaging:**
   * The current rule engine explicitly supports dress shoes, loafers/slip-ons, casual/dress boots, everyday sneakers, and walking shoes, while explicitly deferring running gait analysis, specialist athletic footwear, and open sandals ([`my-camera-app/src/lib/badgerChatKb.js`](my-camera-app/src/lib/badgerChatKb.js#L127-L142)). Should the homepage explicitly state these supported footwear types to manage visitor expectations?
4. **Future Optical Scanning Narrative:**
   * Should future foot scanning be mentioned as "In Development / Planned for Future Release," or omitted entirely from the public website? *(Recommendation: Omit entirely from the initial homepage to keep focus 100% on active question-based features).*
5. **Hosting & Deployment Synchronization:**
   * The marketing site is staged in `website-staged/` and hosted via Hostinger (`thebadgerco.in`), while the web app runs on Vercel/Render. What is the deployment process for publishing this homepage copy to Hostinger?


   
  Based on the codebase, architecture, and product documentation (docs/PRD.md and WEBCONTENT.MD), BadgerFit is an educational
  footwear-fit companion designed to take the guesswork out of shoe discomfort.

  Here are the top 5 problems BadgerFit solves:
  ──────
  1. One-Dimensional Sizing vs. Real 3D Foot Anatomy

  • The Problem: Traditional footwear sizing is almost entirely based on a single number: length (e.g., US 10 / UK 9 / EU 43). It
  ignores critical anatomical dimensions such as instep volume, toe splay, heel width, and arch shape. Consequently, users
  frequently buy their "correct" size, only to find the shoe pinches their toes, presses their instep, or slips at the heel.
  • How BadgerFit Solves It: Through Fit Check, BadgerFit moves beyond length. It evaluates localized friction zones (toes, heel,
  ball of foot, instep, arch) and pairs them with shoe construction details (closure type, formal subtype like Loafer vs. Oxford,
  and last shape) to identify why a pair feels wrong.
  ──────
  2. Unguided, Counterproductive Trial-and-Error Modifications

  • The Problem: When shoes hurt, users typically guess at solutions: pulling laces tighter (which often causes instep compression
  or numbness), suffering through painful and unnecessary "break-in" periods, or buying generic aftermarket insoles and heel grips
  that crowd the interior volume and make discomfort worse.
  • How BadgerFit Solves It: BadgerFit provides structured, low-effort, and reversible adjustments (e.g., heel-lock lacing,
  testing with the factory footbed first, adjusting sock thickness, or skipping eyelets). Crucially, every recommendation includes
  an explicit "What to Avoid" section to prevent users from compounding their discomfort or damaging their footwear.
  ──────
  3. Confusion Between Routine Shoe Friction and Medical Red Flags

  • The Problem: Users often struggle to tell whether discomfort is benign footwear friction (e.g., a stiff heel counter or narrow
  toe box) or an underlying issue requiring clinical attention (e.g., nerve compression, circulation issues, or diabetic
  complications).
  • How BadgerFit Solves It: BadgerFit enforces an upfront Safety Screening Gate (docs/SAFETY.md). If a user reports clinical red
  flags—such as pain severe enough to stop walking regardless of the shoe, numbness that lingers after taking the shoe off,
  persistent or asymmetric swelling, open skin, or diabetes/neuropathy—the app suppresses routine fit advice, prioritizes safety,
  and directs the user to consult a healthcare professional.
  ──────
  4. Blaming the Shoe for Cumulative Daily Fatigue (Shoe vs. Foot Discomfort)

  • The Problem: People who spend long hours on their feet (such as commuters, retail, or hospitality workers) often blame a
  specific pair of shoes when the true cause is cumulative standing load or hard surfaces. Conversely, people may assume they have
  "bad feet" when the issue is isolated to a single ill-fitting pair.
  • How BadgerFit Solves It: BadgerFit splits the problem space into two clear pathways:
      • Fit Check: For troubleshooting a specific pair of shoes.
      • Foot Check: A shoe-independent check that assesses daily weight-bearing hours, sensitivity, and surface load to provide
      non-diagnostic baseline comfort guidance.

  ──────
  5. "Fit Amnesia" and Repeating Costly Sizing Mistakes

  • The Problem: Sizing and lasts vary drastically across brands and models. People rarely keep track of what adjustments worked
  on past shoes or why a previous pair failed, leading them to repeat the same buying mistakes (e.g., continually purchasing
  tapered toe boxes when they need a wide forefoot last).
  • How BadgerFit Solves It: With My Shoes (Collection), saved checks, and Personal Patterns & Shoe Intelligence, BadgerFit builds
  a longitudinal history of a user's footwear wardrobe. It highlights recurring discomfort patterns across multiple pairs and
  translates those lessons into actionable insights (via the Next Pair Guide) so users know what shoe shapes and features to look
  for in future purchases.


---

*End of Revised Content Brief (`WEBCONTENT.MD`)*
