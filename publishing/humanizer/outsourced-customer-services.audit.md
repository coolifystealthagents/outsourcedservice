# Humanizer audit: Outsourced Customer Services (2026-12-30)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Before: outsourced-customer-services.before.md (9,394 bytes; 1,265 prose words)
Final: outsourced-customer-services.final.md (1,222 prose words)

## Humanize pass
- Read the complete saved draft, section by section, before editing.
- Kept the five required sheet headings in order and kept every H3 subsection.
- Replaced formal or long wording with plain words: "recruits and trains" became "hires and trains"; "documented with a named owner" became "write down each task and name the person who owns it"; "meaningful drawbacks as well" became "the downsides are real too"; "unexpected fees" became "fees you did not plan for"; "protect the business" became "keep you safe"; "introduce long waits, incorrect answers" became "bring long waits, wrong facts".
- Shortened the intro and every body paragraph to 2-3 short sentences with one idea per sentence.
- Preserved the required internal link to https://outsourcedservice.com/services/customer-support in the service handoff paragraph.
- Preserved the inline source links, the required FAQ question, the illustrative label on the plan example, and the reference list.

## Audit pass
- Ran humanizer_gate.metrics on the saved before and final Markdown.
- Before: 1,265 prose words, 103 sentences, average 12.28 words per sentence, estimated grade 6.76, 1 sentence over 25 words.
- Final: 1,222 prose words, 109 sentences, average 11.21 words per sentence, estimated grade 3.85, 0 sentences over 25 words.
- Checked every body paragraph for 2-3 sentences. Repaired two four-sentence paragraphs: the data-risk paragraph now has 3 sentences, and the made-up plan example now has 3 sentences.
- Checked for em dashes, en dashes, stock AI words, staged openers, one-line closers, and not-X-but-Y patterns. None remain.
- Confirmed the reference bullets end with periods so each citation is a short sentence.

## Final fix pass
- Restored provider terms that the first rewrite had loosened: "customer care", "voice of the customer", "shopper help", "back-office work", "1,500 agents", "launch in one week", "ecommerce brands", and "AI-enabled customer experience work".
- Confirmed every fact, number ($10, $13, 1,500 agents, 24/7, four weeks, one week, SOC 2 Type 2, PCI-DSS 4.0), source URL, heading, and the illustrative label matches the verified sources and the saved draft.
- Embedded the exact reviewed prose in app/dec30-batch.ts so the structured article retains the reviewed Markdown source word for word.
- Final sha256 matches the final Markdown file and will be regenerated if any later edit changes it.
- Synced the structured article wording to the reviewed final ("data safety issues" for the TalkForce risk list; "controls for access rules" for the NIST catalog) and regenerated the recorded final sha256 for publishing/humanizer/outsourced-customer-services.final.md.
