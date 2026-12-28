# Data provenance, meaning and verification

## Frozen observations, not a live feed

The archive is a fixed extract of three NOAA Physical Sciences Laboratory (PSL) standard-format files. The source responses were inspected on 2026-12-28 UTC. A six-calendar-year window (2020–2025) avoids incomplete data from the then-current year. We retained the exact monthly numeric values; no smoothing, interpolation or extrapolation is done by this application. Signed zero from the plaintext file is normalized to numeric zero in JSON. ERSST itself is a reconstruction: NOAA's own processing may fill gaps in observed data, so do not mistake a region-month mean for an individual sensor reading.

| Archive ID | Region | Bounding box | Source |
|---|---|---|---|
| nino4 | Niño 4, western tropical Pacific | 5°N–5°S, 160°E–150°W | [plain text](https://psl.noaa.gov/data/correlation/nina4.anom.data) |
| nino34 | Niño 3.4, central tropical Pacific | 5°N–5°S, 170°W–120°W | [plain text](https://psl.noaa.gov/data/correlation/nina34.anom.data) |
| nino3 | Niño 3, eastern tropical Pacific | 5°N–5°S, 150°W–90°W | [plain text](https://psl.noaa.gov/data/correlation/nina3.anom.data) |

The source plaintext metadata states ERSST V6, anomaly from 1981–2010, units degrees Celsius. Some older description pages still label those file links ERSST V5. PSL's [data notices](https://www.psl.noaa.gov/data/notices/) describe the transition to ERSST V6. For this extract we follow the actual file metadata, not the older title. NOAA NCEI's general ERSST V6 gridded product may provide anomalies relative to a different baseline; the PSL file baseline is preserved explicitly.

Primary product citation: NOAA National Centers for Environmental Information, NOAA Extended Reconstructed Sea Surface Temperature (ERSST), Version 6, [DOI 10.25921/z7cw-es89](https://doi.org/10.25921/z7cw-es89). See [NCEI product documentation](https://www.ncei.noaa.gov/products/extended-reconstructed-sst) and [PSL monthly indices](https://psl.noaa.gov/data/timeseries/month/). Data provided by NOAA PSL, Boulder, Colorado, USA.

## Reproduction procedure

Download or view all three publicly served plaintext files using the URLs above. Each data line begins with the four-digit year and then January to December values. Select the six lines starting with 2020 through 2025; retain each value without rounding beyond its original two decimal places. Verify the footer indicates the expected product, reference climatology, units, and location. Reject a missing-value sentinel (e.g. -99.99) or incomplete year rather than converting it to zero. Preserve ascending year and month order. Compare the resulting numeric matrix against `site/data/observations.json`.

A separate reread of the official plaintext responses mechanically extracted the 18 selected lines (six in each of three sources) and compared all 216 data values with the bundled JSON. All matched, including zero equivalence. No credentials, external SDK or paid API were used. Upstream files change as historic analysis is revised; a future mismatch can be a legitimate upstream revision. Do not silently update a fixed archive or claim it is current. A new edition needs the new access date, metadata check, independent comparison and reviewed scientific explanation.

The bundled JSON schema comprises title, provider, product, baseline, unit, period and exactly three series. Each series has a stable machine ID, display label, regional description, bounds, official source URL and six arrays of twelve finite numbers. Source validation rejects mismatched product or climate reference, unknown/missing regions, nonfinite values, wrong lengths, implausibly large sentinel values and incorrect source URLs.

## Interpretation

The reference climatology describes typical temperatures for each month and region of an earlier period. Positive departures mean the region is warmer than its corresponding reference month; negative departures mean cooler. A +1 degree anomaly is not an absolute sea temperature of 1°C. Two regions may have different absolute temperatures despite similar anomalies. Their geographical boxes overlap, so differences and similarities cannot be interpreted as statistically independent measurements.

The chart shows monthly points connected by straight line segments for readability. No intermediate daily readings are inferred, and no smoothing is applied. The ledger and export preserve exact month/value pairs. Range minima/maxima describe only displayed months. The polarity filter applies only to the ledger and export, not to the chart. The zero line is the reference departure, not freezing temperature. Reported source precision is two decimal places; it is not an uncertainty estimate.

## NASA satellite context

NASA's [2025 global sea-level analysis](https://www.nasa.gov/earth/nasa-analysis-shows-la-nina-limited-sea-level-rise-in-2025/) reports an estimated increase in global average ocean height of 0.08 cm during 2025, compared with 0.59 cm during 2024. These numbers are also consistent with the earlier [March 13, 2025 NASA announcement about 2024](https://www.jpl.nasa.gov/news/nasa-analysis-shows-unexpected-amount-of-sea-level-rise-in-2024/). They are different measurements from temperature anomalies. We display them as two separate published aggregate facts, not a NASA downloaded time series, and do not use them in temperature calculations. The cited news article does not provide quantitative uncertainty for the two annual changes; no confidence interval is invented.

The [NASA PO.DAAC global mean sea-level indicator](https://podaac.jpl.nasa.gov/dataset/NASA_SSH_GMSL_INDICATOR), DOI 10.5067/NSIND-GMSV1, describes a source suitable for future study and global mean heights based on satellite altimetry. We did not retrieve the underlying machine-readable series; links are included for further reading rather than claiming raw data integration. Global mean levels and local relative sea level differ; see [NASA sea-level context](https://science.nasa.gov/earth/climate-change/sea-level-101-part-two-all-sea-level-is-local/).

This site does not classify El Niño/La Niña, project climate trends, assess a coastline, give emergency or navigation advice, or assert causal relationships. Consult the relevant scientific source for such work.

## Reuse guidance

[NOAA PSL's data citation guidance](https://psl.noaa.gov/data/obs/download/Citation.html) describes government material as public-domain unless otherwise annotated, with attribution and no implied endorsement. No restriction was shown for the three numeric files. The NOAA data are separately attributed, not covered by the app's original-code copyright. No NASA imagery, logos, video, audio, participant project or protected source is included.

An optional offline comparison command accepts local copies of those exact three official files in west-to-east order:

```sh
node tools/verify-upstream.mjs nina4.anom.data nina34.anom.data nina3.anom.data
```

It checks metadata, row coverage, value count, and exact numeric agreement without requesting any data from the network.
