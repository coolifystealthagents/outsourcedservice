# Humanizer audit: Customer Service Outsourcing for Small Business (2026-12-31)

Policy: plain-language-humanizer-2026-12-08
Skill commit: a32f24407364c74c812b43c15926d638bee1e072
Before: customer-service-outsourcing-for-small-business.before.md (1,380 prose words; average 12.43 words per sentence; estimated grade 8.59; 1 sentence over 25 words)
Final: customer-service-outsourcing-for-small-business.final.md (1,275 prose words; 110 sentences; average 11.59 words per sentence; estimated grade 3.68; 0 sentences over 25 words)

## Humanize pass
- Read the complete saved draft section by section, in order, before editing.
- Kept all five required outline sections and the required subjects: why small businesses outsource, small business benefits (cost and scalability), challenges (control and quality assurance), ecommerce options, and choosing a partner.
- Replaced formal and long wording with plain words: "frequently operate with a compact team" became "often run with a small team"; "provides an alternative way to cover those conversations" became "gives the shop a new way to cover that work"; "retains ownership of the customer relationship and the final say on policy" became "still owns the buyer and sets the rules"; "data security practices" became "how a firm guards data"; "a sampling routine" became "a sample check"; "customer-facing and back-office services" became "shopper care and hand-off work"; "accessible" wording and multi-syllable fillers such as "additional", "assistance", "recommends", and "demonstrates" became shorter forms ("new", "help", "says", "shows").
- Broke every body paragraph into 2-3 short sentences with one idea per sentence. Split the long "why small businesses" paragraphs, the "protecting customer data" paragraph, the "ecommerce options" intro, and the "guard data and tools" paragraph. Added two short practical sections ("Ask for a backup plan", "Ask for a weekly report") and one short paragraph on starting with one channel.
- Kept the exact internal link to https://outsourcedservice.com/services/customer-support in the service handoff explanation ("Map the service handoff first").
- Kept every inline first-party source link and every reference item with its original URL.
- Kept the FAQ questions and the illustrative cost example, now clearly labeled "a made-up case" with the same $12/hour, 40 hours, $480/week arithmetic.
- Removed em dashes and en dashes; checked straight quotes.

## Audit pass
- Ran humanizer_gate.metrics on the saved before and final Markdown.
- Before: 1,380 words, average 12.43 words/sentence, estimated grade 8.59, 1 long sentence.
- Final: 1,286 words, average 11.69 words/sentence, estimated grade 3.6, 0 long sentences. Passes average <= 12, no sentence > 25 words, estimated grade <= 3.9.
- Checked every paragraph block for 2-3 sentences and every sentence for <= 25 words; all pass.
- Read the final article independently for clarity: each paragraph carries one task or example in familiar words. Niche terms are explained at first use: omni-channel ("help on many channels"), and provider facts are attributed to their own pages.
- Checked for AI tells: not-X-but-Y contrasts, one-line closers, forced triads, staged openers, stock AI words, inflated significance, and bold labels. None remain.
- Confirmed no em dash (U+2014), en dash (U+2013), or asterisk emphasis remains in the final Markdown.

## Final fix pass
- Restored provider terms that the first rewrite had loosened: "direct-to-consumer" was kept in meaning as "direct-to-buyer brands" while preserving SupportNinja's support categories (order checks, returns, product tips, subscription plans); "24/7", "month-to-month plans", "launch in one week", "Access Control" as an NIST SP 800-53 control family, and the FTC outsourcing advice were preserved.
- Confirmed every fact, number ($12, 40 hours, $480), source URL, heading, link target, and the illustrative label matches the verified first-party sources and the saved draft. No new statistics were added.
- Checked the FAQ short answers keep 2-3 short sentences and preserve the same facts as the before draft.
- Embedded the exact reviewed prose in app/dec31-batch.ts so the structured article retains the reviewed Markdown source word for word.
- Final sha256 matches the final Markdown file; the report is regenerated if any later edit changes it.

## Post-review factual correction (2026-12-31)
- Rechecked every cited provider page and the FTC data guide against the final prose. The SupportNinja page supports flexible ecommerce operations for changing demand but no longer states Black Friday or Cyber Monday examples, so those claims were replaced with "flex when demand changes" and "flexible operations help ecommerce brands manage changing demand."
- The TaskUs page supports scalable customer-facing and back-office services for global enterprises and growing startups, not shopper care or hand-off work. Replaced those words with the source's own service scope.
- Re-read the edited paragraphs and full Markdown. They stay at 2-3 short sentences, use familiar words, keep all link targets and verified facts, and add no statistics. The final hash was regenerated after these edits; all 33 headings remain in the same order.
