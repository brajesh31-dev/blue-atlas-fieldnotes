# Architecture and data flow

The browser runtime is deliberately build-free: index.html establishes semantic structure; style.css supplies responsive layout and print-independent visual language; model.js contains pure functions; app.js performs validated loading, native event wiring, state ownership and rendering. observations.json is the immutable data boundary. All paths are relative, enabling a project-prefix Pages site without environment configuration.

## Data flow and state

At initialization, the year controls are populated from the six allowed years. The app fetches a single same-origin JSON file, validates its structure, and derives a flattened 72-entry chronological list for each region. Invalid data is rejected before an interactive workspace is shown. Loading, error and retry states are distinct. Each successful load resets the view to the full archive, all regions and December 2023 as a suggested starting point. The selection set is local to the page; it never leaves the browser and is not persisted.

Search normalizes case and combining accent characters, then matches fixed textual metadata. Search does not uncheck hidden regions. The intersection of visible matches and checked regions is the data selection. The user's date range is inclusive. Date-endpoint changes maintain a non-reversed interval; the month cursor is clamped into this interval. A render without any matching selected region hides the chart and ledger and presents a reset. These invariants prevent empty Math.min/max reductions and malformed chart geometry.

The chart maps each date index onto a horizontal position and calculates one shared vertical extent enclosing the visible readings and zero. Paths are direct polylines; solid, dashed and dotted strokes differentiate regions. The vertical cursor is drawn from the same index that produces the numeric cards. There is no mouse-only hover requirement or approximate read-off dependency.

The ledger independently applies signed-value predicates and stable ordering. Zero is its own category; ties order by date then the defined region order. The CSV formatter receives exactly this row set. Its fixed provider/product/baseline and machine identifiers reduce risks from arbitrary spreadsheet formulas or untrusted text. The Blob is created only on explicit export, using an object URL revoked after initiation. There is no file upload or server-side export.

## Boundary and extension

Keep scientific metadata with measurements. Never silently substitute an incompatible baseline, change units, insert a missing sentinel or conflate an absolute quantity with its anomaly. Additional scientific products may use a separate notebook, separate model or explicitly different chart with its own baseline and attribution. Do not simply append unrelated units to the present chart.

A future version could include data from a verified NASA collection and a dedicated sea-level time-series viewer; it must confirm the collection license, access, date conventions, corrections, units, uncertainty and transformations. The current version presents only the two verified published aggregates. Source links are normal outbound links, not embedded scripts or API requests.

## Performance

The entire temperature archive is 216 numbers and fixed metadata, and the largest ledger contains 216 rows. A single SVG can render all three trajectories at this scale. No charting package, map library, external fonts, animation library, telemetry, service worker, bundled JavaScript framework or audio pipeline is needed. A larger archive would justify pagination or incremental rendering and separate data ingestion review; the current app makes no performance claims from unrun browser benchmarks.

## Hosting

Serve the contents of site/ over HTTP. The project uses a meta Content Security Policy limiting scripts, styles, images and network requests to its own origin, and blocking object and form actions. GitHub Pages response headers are controlled by the host; no claim is made about headers the app does not set. CI runs model, static and browser checks; it uploads only site/ and permits deployment only from main. No shared data store, API keys, registry package, backend or account permission is needed.
