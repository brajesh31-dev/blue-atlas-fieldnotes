# Test and release runbook

## Local automated checks

Run `npm test` from the repository root. No dependency installation is needed: Node's built-in test runner checks original data anchors, numeric shape, accent-insensitive search, valid date windows, polarity, stable ordering, exact summary values, CSV bytes in a synthetic Blob, rejection of malformed data and sentinel values, local relative asset references, unique IDs, matching labels/anchors and absence of selected unsafe runtime constructs. These static checks are targeted regression guards, not a complete security audit.

Run the browser suite with Playwright 1.62.1 and its Chromium headless shell. The script starts a temporary localhost-only server on an ephemeral port, then visits each viewport (1280, 768, 390, and 320). It verifies loaded data rows, no document-level horizontal overflow, actual region search and selection, empty-state reset, date window restriction, previous-month control, keyboard movement, sorted positive results, CSV content, and no uncaught runtime errors. A second scenario makes the data route fail, verifies the explicit error UI, restores the route and retries. The browser test intercepts the object URL's Blob and prevents a real download. It never writes a CSV to disk.

At preparation, ten Node/static tests passed. Chromium could not launch because the executable was absent. No browser cases passed locally and installation was not retried around an access restriction. The hosted Pages workflow is explicitly gated on browser QA, and a failed browser setup must stop deployment, not turn into a silent skip.

## Review checklist before deploying

1. Verify official source files retain the same data product, baseline, region and units. Independently compare all selected values and record the access date.
2. Inspect the app with both all regions and one region selected. Confirm the visual legend and accessible ledger make the same data clear.
3. Inspect keyboard and responsive scenarios in ACCESSIBILITY.md, including a deliberately empty filter and a failed archive request.
4. Confirm the static site artifact contains only runtime files, not tests, local screenshots, private data, credentials or node_modules.
5. Confirm the Pages source is GitHub Actions and the deployment job requires the verification job. The workflow uses a pinned QA package in CI only. No registry package is published by this workflow.
6. After successful deployment, verify the exact public URL, assets and a functioning interaction. Report local-only and hosted status separately.

## Troubleshooting

A direct file URI may block modules or fetch: use the development server in README. If browser installation fails, inspect the exact failure and use the normal documented installation process only where authorized; never bypass network or permission restrictions. If values differ from the source, do not blindly change test expectations: identify whether source revision, baseline mismatch, transcription or parsing caused the discrepancy. Reproduce the issue with a narrow value or date range. For UI regressions add an assertion through the visible user controls rather than merely testing private implementation details.

The hosted browser matrix additionally covers 930 pixels and both normal and reduced-motion modes, across 1280/930/768/390/320 widths; local browser execution remains unverified until hosted completion.
