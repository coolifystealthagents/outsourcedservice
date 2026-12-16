# Humanizer audit: Customer Service Outsourcing (2026-12-15 revision)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Before: customer-service-outsourcing.before.md (sha256 19c7c741be7c9d4789ddccad0978dce996ade3cfed3471e214a1ac2c0b19bcdc, exact saved article before this revision)
Final: customer-service-outsourcing.final.md

## Humanize pass (tells marked and rewritten)
- Repeated conclusion sentence (§2): the final section said the partner "can become part of your team" and then repeated "That partner becomes part of your team." Merged the two paragraphs into one three-sentence paragraph that keeps the point once and ends on the care point.
- Repeated stock openers (§12 and §24): removed "The key is" in the small-firm and languages paragraphs, and changed the handoff paragraph opener "The handoff is key here" to a direct definition of a handoff. Changed "Think about what an owner does all day" to the concrete action sentence "An owner spends the day fixing login snags...".
- Staged/meta phrasing (§4 and §25): changed "Here is a simple example" plus three short lines to the labelled two-sentence example "This is an illustrative case, not a real company. A small shoe shop sells online..." and made the guide roadmap a direct topic sentence.
- Not-X contrast and comparison (§1): changed "Outsourcing is not the same as buying software" to "Buying software is different from outsourcing"; changed "Make changes based on facts, not guesses" to "Use facts to guide your changes."
- Vague filler and repeated wording: changed "from a new angle" to "makes a similar point", "shock snags" to "surprise problems", "aligned" to "on the same page", "touchy" to "sensitive", "many channels as one" to "several channels as one service", and "The rise should come over the next two years, per McKinsey as cited by Answer4u" to a direct sentence with the linked attribution kept.
- One-line acknowledgment (§2): merged "That is a fair concern" into the same sentence as the worry about seeing client chats instead of leaving it as a closer.
- Paragraph shape: the old humanized Markdown file left several 4-to-9-sentence blocks joined by single newlines even though the site source treated them as separate paragraphs. Every body paragraph is now a blank-line-separated 2-3 sentence paragraph matching the structured article source, with no 4-sentence paragraph and no one-sentence body fragment.
- Plain-language additions without new factual claims: added short practical check sentences ("You still set the rules for client care.", "Ask how often the team can meet live.", "Put the access list in writing.", "Ask for a sample bill too.") and explained CX at first use as "customer experience (CX) leaders".
- Dashes: no em dashes, en dashes, or double-hyphen dashes in the final prose.

## Audit pass (full read of final article)
- Facts preserved: 2024 McKinsey report figures (55% of companies outsource part of client care; 47% of those firms expect to increase that share over the next two years), attributed as cited by Answer4u; 2024 Zendesk guide citing the Zendesk Customer Experience Trends Report (80% of customers expect support reps to help with everything they need; just over half of CX leaders had a data breach or cyber attack in the past year). The shoe-shop scenario remains labelled as an illustrative case, not a real company. No prices, offers, or other statistics were added or changed.
- Links preserved exactly: McKinsey report, Answer4u, Zendesk guide (two body citations plus reference), customer support services https://outsourcedservice.com/services/customer-support (two body uses, including The Service Handoff and Your Link subsection), and the Zendesk/McKinsey/Answer4u reference links.
- Heading structure unchanged: 29 Markdown headings reviewed in order (1 H1, 8 H2, 15 H3 body subsections, 5 H3 FAQ questions), including the six required outline headings and both required FAQ questions. No heading added or removed.
- Plain-language read: short sentences, familiar words, direct verbs, contractions where natural, one idea per sentence, no bold labels, no forced triads, no sales language, and no unreviewed sections.
- Metrics from humanizer_gate.metrics on final.md: 2,759 total prose words; main content through FAQ 2,721 words; average sentence 9.75 words; estimated grade 3.78; 0 sentences over 25 words. Paragraph check: every body paragraph has 2 or 3 sentences.

## Final fix pass
- Corrected the Hidden Costs paragraph back to three sentences after adding the sample-bill check, then reran the full metrics, sentence-length, paragraph-shape, heading-order, and link-target checks. Regenerated the repository structured article source app/dec15-batch.ts from this final Markdown so the reviewed prose, links, FAQ, list and references match the rendered article. humanizer_gate.review_errors returned [].
