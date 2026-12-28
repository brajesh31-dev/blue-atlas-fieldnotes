# Security

Blue Atlas is a static, local-data educational application. It has no login, paid service, secret, server-side state, data upload, third-party runtime dependency, analytics, tracking identifier, remote data fetch or user account. Neither a scientific result nor a security result is represented as safety-critical guidance.

## Threat model and controls

The main boundaries are the same-origin archive, user-entered search text, DOM rendering, local CSV export, dependencies for browser testing, and the static hosting workflow.

- **Data integrity:** The loader validates expected series IDs, exact source links, reference period, product, units, dimensions and bounded finite values. Reject invalid archives; do not create fallback measurements.
- **DOM injection:** User search input remains text and is only used for matching; data labels are written with textContent. SVG geometry uses numeric coordinates and fixed stroke values. There is no HTML evaluation.
- **CSV:** Export contains a fixed schema, validated region IDs, YYYY-MM dates, finite numeric values and fixed metadata. No arbitrary user-entered search text is exported. The CSV is a local Blob; the object URL is revoked. Tests inspect bytes without triggering an actual filesystem download.
- **Network and assets:** Content Security Policy restricts core runtime sources to the same origin, disallows plugin objects/forms and base rewrites. Source links are ordinary navigable HTTPS references. GitHub Pages may supply additional headers; the project cannot assert controls outside its hosting configuration.
- **Workflow:** Verification has read-only repository access and avoids persisted checkout credentials. Only the main-branch deployment job receives Pages and OIDC permissions. Browser QA installs one explicitly versioned tool and runs against a localhost server. The runtime has no npm libraries. No package is published.
- **Availability:** A failed or malformed archive produces an explicit retry state. Static prose remains available. There is no failover that invents measurements.

The Node tests and source review do not establish comprehensive vulnerability coverage. Hosted browser execution is required, and dependency advisory review must be distinguished from static checks. Meta CSP cannot provide a frame-ancestors restriction; if hosting conditions require framing controls, configure them at the serving layer.

## Reporting

For suspected vulnerabilities, use the repository's private vulnerability reporting if enabled. If it is unavailable, do not publicly disclose exploitable details or real personal data; open a minimal request for a private contact route instead. Describe affected revision, reproduction steps, impact and a minimal safe proof. Do not test against systems you are not authorized to use. Public issue templates are suitable for ordinary rendering or data issues, not secret disclosure. No guaranteed response time is promised.
