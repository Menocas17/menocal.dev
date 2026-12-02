---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home (menocal.dev)

Scope: the single-page portfolio. Mode: Experience (recruiter skim, engineer deep-dive).
Audience/job: US recruiters decide in seconds; engineers verify architecture. Action: open FSY case study, résumé, email.
Proof: FSY outcomes (check-in 3h→30min for ~700 people; rooms 1 day→<1 min; 121 staff), AG Software (#1 of team, 96% score; 76+ tasks in 3–4 months), FitShare.
Constraints: no invented claims; FSY repo private, production is login-only; screenshots use fake demo data only.
Unresolved: FSY fake-data public demo (later); updated CV PDF.

## Direction contract

THESIS: The developer rendered as a live entity-relationship diagram. Every section is a table of records joined by relations; refuses the hero-plus-project-card-grid portfolio.

OWN-WORLD: Cool blue-grey drafting ground with a faint dot grid (light) or deep slate (dark); ink text; one cobalt accent reserved for relations, links and live state; green only for the open-to-work status. Schibsted Grotesk for voice; JetBrains Mono only for data (field names, values, dates, stack, metrics). Hairline 1px tables, 4px radius, tinted header band with table name and row count. Orthogonal relation lines with crow's-foot ends. No cards, shadows, gradients, eyebrows.

STORY: Visitor reads name, role and stack, sees the schema assemble, understands "builds from database to interface", then follows a relation into FSY (problem, architecture, outcomes), AG Software, stack, about, contact.

FIRST VIEWPORT: Nav top (wordmark, Work, Experience, Stack, About, theme toggle). Left ~40%: name at display scale, one-sentence role, Get in touch + Résumé buttons, location/lang meta. Right ~55%: schema SVG — developer table plus experience, projects, stack tables, joined by relations.

FORM: Database schema / ER notation, position 3 of 7 on the ordered list, seed key 66731448.
Signature interaction: developer fields fill row by row, relations draw, related tables resolve; hovering or focusing a relation lights its path; each table links to its section.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
