# Contributing

Changes should improve evidence, usability, accessibility, reliability or maintainability rather than enlarge the file count. Start from an observed problem and describe the intended result. Keep runtime source original and dependency-free. Do not add logos, third-party competition work, unlicensed imagery, tracking, credentials, API keys, feeds that require an account, or unrelated media.

For a scientific change, specify the official source, exact edition, units, dates, reference period and transformation. Check source file metadata independently of landing-page headings. Cite DOI and data-use guidance where applicable. Preserve raw precision, distinguish observations from aggregates or reconstructions, and reject missing data rather than silently manufacturing values. Overlapping areas and different baselines need explicit interpretation.

For a code change, separate pure data behavior from rendering. Use native controls and accessible names. Do not implement interactions exclusively through hover or pointer movement. Add or update actual behavior tests, use the same transformation for ledger and export, and inspect layout at narrow widths. Run `npm test`, then `npm run test:browser` with a working local browser; report any unavailable verification. Read [the runbook](docs/TESTING.md).

Keep commits meaningful and focused. Describe the rationale and actual verification. Do not create artificial PRs, issues, branches or commits for statistics. New release/deployment claims require verified hosted checks and an actual reachable site.
