# Features page: content plan (version 8, current)

**H1:** "The fastest way to automate warranty claims processing with AI"

**Layout:** same as the home page.
- Hero: copy on the left, a photo with a moving card on the right.
- Eight feature panels, each with:
  - a pill
  - a plain-language heading
  - a collapsed list of 3 to 5 full-sentence items
  - a moving card scene
- Then the platform grid, the rules-based vs AI agent comparison, the FAQ and the CTA.

**Photos:** only `customer-phone` and `laundry-room`, which the home page does not use.

---

# Features page: content plan (version 6, current)

The copy comes from the owner's brief: 8 sections (Report, Troubleshoot, Validate, Decide, Fraud checks, Review, Resolve, Analyse), a platform grid, a comparison of rules-based automation and an AI agent, 10 FAQs and a demo CTA. Content lives in `src/content/features.ts`.

**Changes from the brief, to follow the site rules:**
- Removed "customers can ask for a person".
- Removed "no claim needed".
- Removed the bracketed placeholders.
- Replaced "Trained on warranty claims data" with "Built for warranty claims".
- Replaced the languages item with "Consumer rights come first".

**Visuals:** simple generic diagrams with no example values, one entrance motion each, and no home page images.

---

# Features page: content plan (version 4, current)

Version 3 was rejected because it read like the home page, used a 3-column comparison table, and its visuals needed the description to make sense. Version 4 is a feature catalogue.

**H1:** "Features of the most advanced AI agent for warranty claims"

**Format:**
- Hero: a feature map with Tara at the centre and 8 named features around it.
- Five feature groups, each with:
  - a pill and a heading
  - one static diagram you can read without the text
  - a grid of feature cards, each with an icon, a name and one sentence
- "Built in" list: 8 warranty features a generic AI tool leaves your team to build.
- No tables, no motion inside cards, no home images.

**Groups:**
1. Claim intake: channels go to Tara, then to a completed claim.
2. AI warranty fraud detection: two claims share a serial, so the claim is sent to your team.
3. Automated claim decisions: claims meet a $400 guardrail, then are either approved or sent to the team.
4. Warranty service automation: an approved claim becomes a shipment, a repair or a return.
5. Claims analytics: claims by fault.

After the groups come the FAQ (5 questions) and the demo call to action. Content lives in `src/content/features.ts`.

The keyword map is unchanged, and so is the list of claims to confirm below.

---

## Version 3 notes (superseded)

Version 2 was rejected: the visuals were busy motion cards, the content was too thin and the H1 was too long. Version 3 goes back to the version 1 panel format.

**Format:** each panel has a pill, a heading, a full paragraph, four checklist points and one still example card. Each card has a title and 2 to 4 short lines, and there is no motion inside cards. The H1 is "Automate warranty claims processing with AI".

**Sections:**
1. Hero
2. Generic AI tool vs Tara: an 8-step claim-processing table
3. Intake and evidence: claim intake, evidence by fault, proof of purchase
4. AI fraud detection: a flagged-claim card and 6 signals
5. Coverage and decisions: eligibility checks and guardrails
6. Resolution and analytics
7. FAQ: 6 questions
8. Demo call to action

The keyword map is unchanged, and so is the list of claims to confirm below.

---

# Features page: content plan (version 2)

URL: `/features`

## Why version 1 was rejected

- The hero had an "On this page" jump row.
- It reused the home page's photo scenes.
- It used red and orange icons.
- It repeated home content.
- It compared Tara with doing claims by hand.
- It had a long process table and ten similar image-and-text panels.

## Idea behind version 2

The home page says *what* Tara does. This page shows **the checks a warranty claim goes through before it is decided**, and the warranty checks a helpdesk AI agent leaves for the brand to build.

Each capability gets its own section, its own layout and its own example product. None of these products appear on the home page.

## Keyword map

The home page owns "AI agent for warranty claims processing".

| Keyword | Placement |
|---|---|
| automated warranty claims processing | Meta title, FAQ H2, FAQ 1 |
| automate warranty claims processing | H1 |
| warranty claims automation | Hero pill, meta description, FAQ pill |
| warranty claims processing automation | Validation pill, FAQ 2 |
| AI warranty fraud detection | Fraud H2 |
| warranty claims fraud detection using AI | Fraud pill, FAQ 4 |

## Sections (backgrounds alternate)

| # | Section | Background | Visual |
|---|---|---|---|
| 1 | Hero: "Automate warranty claims processing with an AI agent that checks every claim first" | Tint | Checkpoint rail: video call ended → evidence → coverage → history → repair approved inside a named guardrail (looping) |
| 2 | Helpdesk AI agents vs Tara (3 rows that the home comparison does not cover) | White | Mirrored comparison, same pattern as home |
| 3 | Evidence requests change with the fault | Grey | 4 fault cards, each showing the two things Tara asks for |
| 4 | Receipt matched to rating plate, term started from the policy's date | White | Receipt, rating-plate and coverage-window drawings |
| 5 | AI warranty fraud detection across claim history | Grey | "Already replaced" serial match → flagged, not approved, not rejected; 3 more signals |
| 6 | One guardrail, three claims, three outcomes | Boxed block | Guardrail spec → one approval and two hand-offs, each with its reason |
| 7 | FAQ (5 questions, none repeated from home) | Grey | — |
| 8 | CTA: "Bring one claim type you want to automate" | White | — |

## Claims for the owner to confirm (not on the home page before)

1. Evidence requests vary by fault type (noise, won't switch on, broken part, leak).
2. The retailer is read from the receipt.
3. The model and serial are read from a rating-plate photo, and the model is matched to the receipt.
4. The coverage term starts from the date the brand's policy uses, for example the delivery date.
5. Unreadable receipts or plates go to the team, noting what could not be verified.
6. Serials, receipts and photos are looked up across the whole claim history, including reused-photo detection.
7. A flagged claim is held, neither approved nor rejected, with the earlier claim attached.
8. A guardrail can require verified evidence, not just product, claim type and value.
9. Inside the guardrails, a claim is decided as soon as the call ends.
10. The comparison frames helpdesk AI agents as needing warranty procedures that the brand builds and maintains. This is based on public vendor material: those tools now take calls and some read images.

## Notes

- The example products, dates, serials and the retailer "Hartwell Home" are illustrative.
- The home comparison rows "Text chat only" and "Cannot decide a claim" are now dated, because helpdesk AI agents take calls. Consider rewording them.
- The /how-it-works, /security and /compare links in the nav point to pages that do not exist yet.
