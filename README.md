# Blue Atlas Fieldnotes

![Blue Atlas original emblem](site/assets/emblem.svg)

**An independent, browser-native ocean observation journal.** Follow monthly temperature departures through a fixed archive spanning six complete calendar years. Switch between three tropical Pacific regions, compare the same months against a common baseline, examine the exact readings, and follow the original scientific sources rather than relying on unexplained visualizations.

This project is a two-dimensional educational interpretation inspired by the official [NASA Space Apps 2025 Deep Dive: Immersive Data Stories from Ocean to Sky challenge](https://www.spaceappschallenge.org/2025/challenges/deep-dive-immersive-data-stories-from-ocean-to-sky/). The original challenge calls for an immersive VR experience. Blue Atlas adapts its data-storytelling idea to a keyboard-friendly conventional website; it is **not** VR, an official competition entry, a claim of participation, or an affiliated NASA/NOAA product.

## Contents

- [Explore](#explore)
- [Run locally](#run-locally)
- [Data and scientific meaning](#data-and-scientific-meaning)
- [Architecture](#architecture)
- [Verification and deployment](#verification-and-deployment)
- [Contribute and report issues](#contribute-and-report-issues)

## Explore

1. **Choose a region.** Search for a geographic description, label, or bounding coordinates. The search is case- and accent-insensitive, so “Nino 3” finds “Niño 3” and “Niño 3.4”. The search controls which region checkboxes are displayed, but does not destroy earlier selections.
2. **Select a time window.** Start and end controls cover 2020 through 2025, inclusive. If a changed endpoint crosses the other endpoint, the range is adjusted to the changed year. No invalid or reversed intervals are displayed.
3. **Compare the trajectories.** Check any combination of the three regions. The chart uses one common temperature-anomaly scale and a reference line at zero; distinct dash patterns help distinguish the three series.
4. **Read an exact month.** Drag the timeline or focus it and use the arrow keys. Previous/next controls stop at the window boundary. The selected marker, month label, and per-region numeric summaries update together. The range minimum and maximum describe only the selected time window.
5. **Interrogate the ledger.** Choose above, below or exactly at the reference level, and sort by date or value. Filtering the ledger does not change the chart's full window, which preserves context. The row count reports exactly what is visible.
6. **Export the visible subset.** CSV includes period, region key, numerical departure in °C, baseline, product and source. It contains only matching public measurements. It is made as a local Blob on request, without sending filters or data to any server.
7. **Read satellite fieldnotes.** Separate NASA aggregate facts show global average sea-level change during 2024 and 2025. Temperature and height data use different units, and no attempt is made to infer one from the other.

## Run locally

The app has zero runtime dependencies, no login and no API key.

```sh
python3 -m http.server 8000 --directory site
```

Visit http://localhost:8000 in a browser. An HTTP server is necessary because browser security may block module loading and archive fetching from a file URL. The repository root is not the deployment directory: only `site/` is needed for hosting.

If the archive is unavailable or invalid, a retry control appears rather than a fabricated chart. JavaScript-disabled visitors can still follow the bundled JSON link and read the source notes.

## Data and scientific meaning

There are **216 real numeric readings**, not simulations: 72 monthly departures for each of Niño 4, Niño 3.4 and Niño 3, 2020-01 to 2025-12. All three plaintext source headers/footers identify the ERSST V6 product, degrees Celsius, and a 1981–2010 reference climatology. This archive preserves the regional series baseline rather than applying a different NCEI baseline. Source descriptions may change with time; the original data file metadata governs this snapshot.

NOAA's reconstructed temperature products incorporate observations and interpolation. An anomaly is not absolute temperature. It is a difference relative to that region's corresponding reference month. Overlapping regional boxes are not independent samples. The data deliberately have no forecast, inferred ENSO stage, navigation guidance or coastal risk assessment.

For satellite context, NASA's published analysis reports that average global ocean height increased by 0.59 cm during 2024 and 0.08 cm during 2025. These two published aggregates are separate facts, not a downloaded monthly series, and the cited article does not supply their uncertainty. They are never included in the NOAA temperature chart, summary or export.

Read the detailed [provenance and reproducibility notes](docs/DATA.md) for exact source URLs, product citation, boundaries, data transformation and limitations.

## Architecture

```
 NOAA plaintext sources (fixed curated rows)
                  |
       site/data/observations.json
                  |
          validate (model.js)
                  |
  query + selected regions + year window
                  |
      +-----------+------------+
      |                        |
  SVG chart + month         ledger filters
    summaries                 & sorting
      |                        |
   native controls      exact rows + local CSV
```

The model is a small module of pure data transformations. The application uses native HTML controls and creates DOM nodes using textContent, never by concatenating HTML strings from data. The threshold and order logic are shared by ledger and export. The visual globe is a decorative, originally authored vector schematic, not a geographically accurate or satellite-derived map. Architecture and interface boundaries are detailed in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Verification and deployment

```sh
npm test
# optional local browser test, requires Playwright and its Chromium shell:
npm install --no-save --ignore-scripts --package-lock=false playwright@1.62.1
npx --no-install playwright install chromium --only-shell
npm run test:browser
```

The dependency-free Node suite verifies numeric anchors, range validation, search, polarity/order, CSV content in memory, malformed data, internal static references, and runtime safety checks. All ten tests passed in the preparation environment; all 216 numbers were independently compared against the three official plaintext source responses. A real browser runner is included for four widths, keyboard interaction, error/retry and an intercepted in-memory CSV export. Local Chromium was absent, so browser execution was **not verified locally**. The GitHub Pages workflow runs the browser checks before deploying, and should fail closed if browser installation or tests fail.

Only the `site/` directory is deployed. For the setup process select GitHub Actions as the repository's Pages source. The workflow has read-only verification permissions and limits Pages/OIDC write permissions to the main-only deployment job.

Read the [test procedure](docs/TESTING.md) and [accessibility notes](docs/ACCESSIBILITY.md) before asserting a release is fully verified.

## Contribute and report issues

- [Contributing](CONTRIBUTING.md): small reproducible improvements and source preservation.
- [Security](SECURITY.md): threat model and private vulnerability reporting.
- [Support](SUPPORT.md): troubleshooting, data discrepancies and limitations.
- [Notice](NOTICE.md): source attribution and independent status.
- [Privacy](PRIVACY.md): local-only interaction and hosting caveats.

Original source and visual graphics were created for this application. NOAA measurements and NASA reported facts are attributed and not claimed as original work. No official logos, copied participant code, protected multimedia or NASA endorsement appears in the application.


## License and sources

Original software is licensed under [MIT](LICENSE). NOAA observations and the two NASA reported factual aggregates retain their own official source attribution; see [NOTICE](NOTICE.md) and [data provenance](docs/DATA.md). The [live GitHub Pages explorer](https://brajesh31-dev.github.io/blue-atlas-fieldnotes/) was independently verified HTTP 200, its canonical and sitemap match, and the public JSON bytes match the reviewed 216 observations. Hosted [ten width/motion combinations and error recovery](https://github.com/brajesh31-dev/blue-atlas-fieldnotes/actions/runs/52199957894) and [CodeQL](https://github.com/brajesh31-dev/blue-atlas-fieldnotes/actions/runs/52199957702) succeeded at original deployment source `5a4bd849358bbcac89ec80f07317a539126d30d4`. Subsequent source-only documentation changes require their own verification.

The optional versioned GitHub source ZIP is separate from deployment; no npm package or paid hosting is required, and no release is asserted until its contents, tag and checksums are independently verified.
