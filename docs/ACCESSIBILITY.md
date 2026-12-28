# Accessibility and inclusive exploration

The application uses HTML landmarks, a primary-navigation label, a skip link, descriptive headings, fieldset/legend for region selection, native search and select controls, standard labels and keyboard-operated range input. Controls keep normal browser focus semantics. The interactive chart is supplementary to the exact value ledger rather than the only source of information.

The timeline output shows a readable YYYY-MM month, while aria-valuetext communicates that same month for assistive technology. Previous and next buttons stop at the date-range bounds. The selected month's readings also appear as text with region labels and exact signed values; the range minimum and maximum describe the chosen period. The SVG has an accessible name describing its window and selected series. Its dashed, dotted and solid paths reduce reliance on hue; the legend labels the patterns. The decorative globe is marked aria-hidden and visibly identified as a schematic.

The data table has column headers and an accessible caption. Its scrollable container can receive keyboard focus. The reset control restores the full archive, and the empty-state reset returns focus to the search field. Errors are announced with role=alert, while count changes use status announcements. No account, device orientation, audio, swipe or pointer-only action is required.

## Manual evaluation plan

Start with keyboard alone. From the top of the page, Tab to the skip link, then activate it to reach the explorer. Confirm visible focus throughout and use the search, date selects, region checkbox labels, timeline, sign and order filters, export and reset. Use arrow keys on the range input; verify values and card labels stay in sync. Confirm focus remains predictable after clearing search or resetting an empty state.

Test at desktop and 768, 390, 320 CSS-pixel widths. The page should have no horizontal scrolling; the ledger may scroll within its own labelled container. At 200% zoom and with larger default text, check for clipped controls, heading overlap and meaningful content ordering. Verify the path legend distinguishes series without color. Confirm reduced-motion preference disables smooth scrolling. No autoplay or time-limited task is used.

With a screen reader, check heading and landmark navigation, announced region checkbox descriptions, date-range labels, chart alternative, cursor value and error/empty-state messages. Confirm repeated updates are useful rather than excessively verbose.

## Verification status

Static tests verify unique IDs and label/fragment targets. The included browser test checks actual keyboard movement and overflow at four widths once a Chromium shell is available. In the preparation environment Chromium was missing, so neither the browser interaction suite nor a screen-reader or contrast audit was completed locally. These are documented verification tasks, not a conformance claim. We do not claim WCAG certification or universal browser/assistive-technology compatibility. Report concrete barriers through the repository's normal support channels.
