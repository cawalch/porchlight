# Changelog

All notable changes to Porchlight are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## Unreleased

## [0.21.2] - 2026-12-26

### Fixed

- Indicate hidden table columns with scroll-driven edge fades, including in right-to-left layouts. Keep native scrolling in forced colors.
- Tighten toolbar groups inside narrow panes. Clarify alert severity and sort order in the security console.

## [0.21.1] - 2026-12-06

### Fixed

- Keep command shortcuts reachable on short screens and remove dismissed notifications from layout and keyboard navigation. Correct the June calendar preview.
- Scope repeated tooltip anchors, keep hints open across the pointer gap, and respect dismissal with `hidden`.
- Keep dialog actions reachable in short windows, center close icons in RTL, and distinguish keyboard focus from tab selection in forced colors.
- Stack inline labels in narrow desktop panels. Let tag editors and split-pane headers shrink or wrap without clipping controls.
- Keep inline combobox suggestions below the input and show the active option during keyboard navigation. Bound dropdown menus on narrow screens and wrap long options.
- Keep drawer actions reachable while scrolling. Case IDs now open their own details, and the account and case examples support keyboard sorting and synchronized selection.
- Improve unchecked switch contrast in light and dark modes and keep both states visible in forced colors. Show segmented selection independently of keyboard focus, and keep nested badges free of duplicate padding and focus rings.

## [0.21.0] - 2026-12-06

### Added and changed

- Add attached tabs, align description values across rows, and keep tab scroll controls beside the list. Forge uses quieter navigation and table selection.
- Add the optional Forge palette with neutral surfaces, indigo actions and light and dark modes.
- Keep text-only sidebar destinations reachable on small screens and let segmented controls wrap.
- Add inset cards and compact metric groups. Improve table keyboard feedback, cell wrapping and expanded details during horizontal scrolling.
- Simplify enterprise previews, overlays and default card elevation. Treasury bulk actions now follow visible selections.
- Wrap long audit identifiers and timeline headers in narrow panels. Reduce repeated borders in nested replies and preserve accessible labels in collapsed navigation.
- Use distinct navigation icons in the incident examples and quieter Forge selection states in trees and column browsers.

### Upgrading

Forge is optional. Set `data-pl-palette="forge"` on the document root and keep your existing color mode and density settings. The default palette is unchanged. Check custom overrides for card shadows, nested comment spacing and narrow toolbars.

## [0.20.1] - 2026-11-25

### Fixed

- Scope the typed `attr()` swatch enhancement to `.pl-c-swatch[data-color]` and fall back to `--pl-c-swatch-color` before the border color. Token-filled swatches no longer render as dark border chips in browsers that support typed `attr()`.
- Render guide link lists with ordinary Markdown links and a remark base-path plugin, so MDX no longer splits a link and its description into separate block paragraphs.

## [0.20.0] - 2026-11-25

### Highlights

- Desktop app shell with titlebar drag regions for installed PWAs, Electron, and Tauri.
- New app primitives: checklist, undo bar, shortcut sheet, choice cards, diff viewer, data visualization, threads, and AI composer/reasoning/citations.
- Agent-ready component contracts, JSON Schema, the `porchlight contracts` command, and a package `SKILL.md`.
- Docs repositioned around desktop-class SaaS, with a Why Porchlight comparison and framework-only application previews.
- Browser-support and anchor-positioning accuracy fixes, plus logical CSS hygiene.

### Added

- Add `06-components/ai.css` with a prompt composer, reasoning/trust block, and inline citation previews for embedded AI workflows.
- Add `06-components/choice.css` for standalone checkbox/radio rows and selectable radio/checkbox cards with native inputs and `:has(:checked)` selected treatment.
- Add `06-components/diff.css` for unified and split diff surfaces with line numbers, add/remove context rows, and forced-colors cues.
- Add `guides/why-porchlight` with the product positioning, an honest comparison against Bootstrap 6, Tailwind 4 with shadcn/ui, Pico, DaisyUI, Bulma, and Radix Themes, and migration guidance.
- Add a "Why" entry to the docs navigation and a homepage proof section so the framework's zero-runtime, no-build, app-depth positioning is visible on first load.
- Add the missing `swatch` reference page and preview so every component stylesheet has a documented, testable surface.
- Add a docs parity test that fails when a component stylesheet, reference page, or preview is missing.
- Add `.pl-l-desktop-shell` and `.pl-l-desktop-shell__titlebar` for installed PWAs, Electron, and Tauri: `window-drag` with `app-region` fallbacks, automatic no-drag resets for interactive descendants, Window Controls Overlay env padding, and `data-traffic-lights` leading inset.
- Add the `guides/desktop-apps` guide and a `preview/app-desktop` composition with a titlebar, app shell, KPI cards, incident table, and quick-action menu.
- Add `06-components/checklist.css` for persistent setup checklists with native checkboxes, progress, current-step emphasis, and forced-colors support.
- Add an activation variant to `.pl-c-empty` with left-aligned steps and a sample-data slot, plus the corresponding docs and preview.
- Add `06-components/undo.css` for reversible action feedback with inline and floating variants, an optional countdown, and documented pending/saved/error recipes.
- Add `06-components/shortcut-sheet.css` for a native-dialog keyboard reference, plus a command-first desktop workspace example that combines the command palette and shortcut sheet.
- Add `06-components/data-viz.css` with CSS-only sparkline, bar-chart, and heatmap primitives, tokenized tones, and accessible table fallbacks.
- Add `06-components/thread.css` for comment threads, nested replies, mentions, reactions, resolved state, and inline-edit state hooks.
- Add generated `contracts/components.json` and `contracts/components.schema.json`, a `porchlight contracts` CLI command, and a package `SKILL.md` for agent-assisted HTML/CSS generation.
- Add `contracts:generate` / `contracts:check` scripts and a CI drift check, and link the public `components.json` from `llms.txt` and the integrations guide.
- Add the dark-first `data-pl-preset="midnight"` alias (dark theme plus midnight palette) and document the visual language tokens for focus, accent, elevation, motion, and density.
- Add a canonical preview contract (`preview:check`), mark the six application previews' demo-only CSS, replace raw inline letter-spacing/z-index values with tokens, and add a Copy HTML action to the preview toolbar.

### Changed

- Document the disclosure, overlay, key-value, loading, and notification primitive boundaries in the composition recipes and agent cheat sheet, closing the overlap audit without deprecating any public component.
- Replace physical `overflow-x` / `overflow-y` with logical `overflow-inline` / `overflow-block` across scrollers, menus, drawers, command palettes, code blocks, and tab strips.
- Scope the nav section-trigger transition to `background-color` and `color` instead of `transition: all`.
- Drop redundant `-webkit-backdrop-filter` declarations now that `backdrop-filter` is Baseline.
- Rewrite the homepage hero around the desktop SaaS positioning, replace the generic project snapshot with runtime, bundle, examples, and density proof points, and group the guide index into Start, Build, Design system, and CSS layer.
- Align the README and `COMPONENTS.md` component count, bundle sizes, and status explanation with the current build.
- Allow the standard `window-drag` property and the `app-region` compatibility alias in the stylelint configuration.
- Rebuild the dashboard and inbox previews from framework primitives only, removing their demo-only `<style>` blocks and bespoke composition classes.
- Rebuild the customer record and settings console previews with `pl-l-sidebar`, `pl-l-stack`, `pl-l-page`, and token instances; remove their demo-only `<style>` blocks.
- Rebuild the telemetry cockpit and audit studio previews with page headers, banners, KPI cards, split panes, audit streams, property lists, and code blocks; remove their demo-only `<style>` blocks. All six canonical application previews are now framework-only.

### Fixed

- Scope fixed anchor positioning to top-layer `[popover]` surfaces in combobox and date-picker; inline popups use absolute positioning so ancestor transforms, filters, and containment do not trap them in viewport coordinates. Tooltips intentionally remain fixed to escape clipped overflow and stay hoverable.
- Use the current `position-visibility: anchor-visible` value in the enhancement layer, with a gated fallback for Chromium 125-156, and document that Firefox does not implement `position-visibility` yet.
- Document the Safari 26.0-26.3 `@scope` form-control caveat in the browser-support guide so the support floor is accurate for field-heavy screens.

## [0.19.0] - 2026-11-25

### Added

- Add `06-components/swatch.css` with base `.pl-c-swatch` geometry, border, and token-derived fallback background (`--pl-c-swatch-size`, `--pl-c-swatch-color`), keeping the typed `attr(data-color type(<color>))` upgrade in `08-enhancements.css` (#230).
- Add `--pl-color-text-disabled` semantic token in `02-tokens.css`, applied to disabled field controls and mapped to `GrayText` (with `--pl-opacity-disabled: 1`) under `@media (forced-colors: active)` (#232).
- Add `data-pl-sidebar="autohide"` (and `data-sidebar="autohide"`) opt-in on `.pl-l-app-shell__sidebar` for narrow viewports below `60rem` (#227).
- Add `data-pl-transition-scope="clip"` opt-in on `.pl-u-transition-scope` for `isolation: isolate; overflow: clip;` (#234).
- Add `@layer porchlight.print` baseline rule in `04-base.css` and `@media (prefers-reduced-transparency: reduce)` frosted-surface fallback in `03-themes.css` (#236).
- Add bare `[data-*]` attribute selector allow-list enforcement in `scripts/check-namespace.mjs` so new unprefixed `data-*` attributes in framework CSS fail CI (#237).
- Add keyboard navigation and selection to the tree preview.
- Add a working assignee lookup to the combobox docs with copyable source and a keyboard test covering selection, cancellation, and the submitted person ID.
- Add audit coverage tests: `reduced-motion.spec.ts`, `layout-utilities-fixes.spec.ts`, `audit-liveness.spec.ts`, symmetric density nesting matrix in `density.spec.ts`, 500px app-shell navigation in `sidebar-container.spec.ts`, and `accent-hover`/`accent-subtle`/`--pl-focus-color` assertions in `contrast.spec.ts` (#238).

### Changed

- Promote `@supports (grid-template-rows: masonry)` for `.pl-l-columns` in `05-layout.css` so supporting browsers get row-major reading order with CSS multi-column as the fallback (#231).
- Consolidate `--pl-density` style container queries into `03-themes.css` alongside `[data-pl-density]` and have `[data-pl-density]` set `--pl-density`, so attribute and custom-property nesting resolve symmetrically (#226).
- Remove dead tokens (`--pl-space-0`, `--pl-radius-3xl`, `--pl-ease-emphasized`, `--pl-color-border-overlay`), move `@property --pl-gauge-value` into `06-components/gauge.css`, give `--pl-z-fixed` its own `500` step, drop Inter-private `cv02`/`cv11` from `--pl-font-feature-code`, collapse duplicate card subgrid rules, use `--pl-backdrop-blur`/`--pl-backdrop-saturate` on the glass topbar, and fix overbroad `[data-reading-flow]` selectors (#236).
- Replace em-dashes with `:`/`,`/`.` per context across framework CSS comments, docs guides, preview pages, test comments, and repo meta files (~145 lines in 59 files), closing the punctuation style debt flagged in project memory. Docs search index section titles change from `Page — Section` to `Page: Section`, with the command-palette detail heuristic (`includes(" — ")`) updated to match; the guides index separator and the layout preview's "not applicable" table cell change accordingly (`: `, `n/a`).
- Bump dev dependencies to current minor/patch releases: `astro` 7.4.13, `@astrojs/mdx` 8.1.6, `@playwright/test` 1.65.1, `prettier` 3.10.1, `@biomejs/biome` 2.6.8 (including the `biome.json` `$schema` pin), `stylelint-declaration-strict-value` 1.13.0, and `stylelint-plugin-defensive-css` 2.10.0. TypeScript intentionally stays on 5.x; semver-major updates are ignored per the existing dependabot policy. Lint, format, build, and the QC suite all pass on the new versions.
- Raise the CI Playwright browser-install step timeout (6 → 12 minutes) and the Playwright Tests job timeout (15 → 25 minutes). Each Playwright version bump invalidates the version-keyed browser cache and forces a one-time cold install, which a slow apt mirror can push past the old 6-minute cap.

### Fixed

- Stop smooth scrolling on all elements (including `.pl-c-tabs__list` and `.pl-c-miller-columns`) under `@media (prefers-reduced-motion: reduce)` (#225).
- Collapse `.pl-l-app-shell__sidebar` to the `3.5rem` icon rail below `60rem` instead of hiding it with `display: none` (#227).
- Use `light-dark()` for `--pl-color-accent-hover` so dark mode lightens away from the surface instead of darkening toward it (#228).
- Derive `--pl-focus-color` from `--pl-brand-6`/`--pl-brand-4` on `:where(:root, [data-pl-palette])` so palette presets no longer keep the amber focus ring (#229).
- Drop the dead `.pl-c-calendar__popover` selector from `08-enhancements.css` (#230).
- Compute `.pl-l-page > .pl-u-full-bleed` and `.pl-l-container > .pl-u-full-bleed` from `--pl-l-container-pad` without `100vi` so classic scrollbars do not cause horizontal overflow (#233).
- Gate `view-transition-scope: all` and its pseudo-element rules behind `@supports (view-transition-scope: all)`, remove default `overflow: clip` from `.pl-u-transition-scope`, and drop the redundant reduced-motion override (#234).
- Reset `overflow: visible !important` on `.pl-u-focusable-sr-only` / `.pl-u-visually-hidden` focus reveal (#235).

## [0.18.0] - 2026-11-11

### Added

- Add `.pl-c-toolbar__chips` in `toolbar.css` for standardized active filter chip sub-strips (both as an internal toolbar row and an adjacent sub-bar with surface-2 fill).
- Add `.pl-c-field--search` modifier in `field.css` with responsive inline sizing for data-region search inputs.
- Add seamless search input group support (`.pl-c-input-group--search`, `.pl-c-input-group--seamless`, `data-variant="seamless"`) in `form.css` to eliminate divider lines and tinting for integrated icon + input + shortcut layouts.
- Add comprehensive Modern SaaS & LLM Design Guide (`docs/src/content/guides/saas-app-design.mdx`) with 2026 UI/UX patterns (GitHub PR readiness summaries, Linear quiet chrome, 4-zone responsive toolbar structure, and component decision matrix).
- Add `AGENTS.md` at project root with anti-hallucination guardrails and copy-pasteable canonical archetypes for AI coding assistants.
- Add `audit:modern-web` script using `@latest modern-web-guidance legacy-scan` to automate web platform modernization checks.

### Fixed

- Prevent background page scroll chaining under open modal dialogs, drawers, and command palettes by setting `overscroll-behavior: contain` on open modal surfaces and `overflow: hidden; overscroll-behavior: contain;` on `::backdrop` in `dialog.css`, `drawer.css`, and `command-palette.css`.
- Restore active tab indicator visibility under Windows High Contrast / Forced Colors Mode by specifying `outline: 2px solid Highlight; outline-offset: -2px;` in `tabs.css`, replacing `box-shadow` which is stripped by forced-colors mode.
- Ensure tooltips remain hoverable when moused over directly (`pointer-events: auto`) to satisfy WCAG 2.1 SC 1.4.13 in `tooltip.css`.
- Add IME composition guard (`e.isComposing || e.keyCode === 229`) to tag-input Enter keydown handler to prevent premature tag creation during CJK text input.
- Add declarative `closedby="any"` to docs search dialog, and guard imperative close listeners behind feature checks (`commandForElement`, `closedBy`).

## [0.17.1] - 2026-11-09

### Fixed

- Define `--pl-color-accent-subtle` in `02-tokens.css` and apply the relative-color `--pl-color-accent-hover` / `--pl-color-accent-subtle` enhancements at `:root`, so both tokens resolve without requiring a `data-pl-palette` attribute. Scoped palettes still recompute both values from their own `--pl-color-accent`.
- Define missing `--pl-color-danger-border` and `--pl-shadow-4` tokens; replace undefined `--pl-radius-full` references with `--pl-radius-pill`; and point the brand tone style query at `--pl-color-accent` / `--pl-color-accent-text` instead of undefined `--pl-color-brand-*` tokens.
- Re-declare `--pl-shadow-glow` on `[data-pl-palette]` so scoped palettes get an accent-matched focus glow, and remap `--pl-color-text-faint` per palette plus in forced-colors mode.
- Add a build-time token reference check that fails when a `var(--pl-*)` without a fallback has no matching definition.
- Derive the `prefers-contrast: more` surface and border tokens from the active palette instead of hardcoded warm hues, so global and scoped palette presets keep their color identity in high-contrast mode.
- Re-derive `--pl-menu-row-padding-inline` inside dense density contexts (attribute and style-query paths) so menu rows follow the compressed spacing scale.
- Restore a visible focus ring on the command palette search input, which previously removed its outline without a replacement.
- Replace the remaining `100vw` size caps in tooltip and action-bar with logical `100vi` units.
- Correct stale documentation for palette presets, control sizing tokens, the brand theme example, and the reveal preview line-height token.

## [0.17.0] - 2026-11-07

### Added

- Add three new enterprise domain palettes in `03-themes.css`:
  - `amethyst` (OKLCH hue 305°): AI / LLM Observability / Data Science, full purple brand ramp across `light-dark()` surfaces.
  - `crimson` (OKLCH hue 25°): Security / Incident Response / High-Risk SOC, full ruby brand ramp across `light-dark()` surfaces.
  - `cyan` (OKLCH hue 195°): Cloud Infrastructure / Kubernetes / Telemetry, electric cyan ramp across `light-dark()` surfaces.
- Add CSS Relative Color Syntax enhancements via `@supports (color: oklch(from red l c h))` to dynamically compute `--pl-color-accent-hover` and `--pl-color-accent-subtle` across all palettes.
- Add Display-P3 wide-gamut accents (`@media (color-gamut: p3)`) for high-vibrancy display environments.
- Add HTML Invoker Commands (`commandfor` and `command="show-modal" / "close" / "toggle-popover"`) and declarative modal architecture (`<dialog closedby="any">`) for Command Palette (`command-palette.css`) and Drawer (`drawer.css`).
- Add CSS Anchor Positioning auto-sizing (`inline-size: anchor-size(self-inline)`) and boundary flip-fallbacks (`position-try-fallbacks: flip-block, flip-inline`) for Combobox (`combobox.css`), Dropdown (`dropdown.css`), and Split Button (`split-button.css`).
- Add typographic line balancing:
  - `text-wrap: balance` on all headings (`h1`–`h6`) in `04-base.css` and empty state titles in `empty-state.css`.
  - `text-wrap: pretty` on paragraphs, list items, alert descriptions (`alert.css`), and empty states (`empty-state.css`) to eliminate single-word typographic orphans across responsive breakpoints.
- Add anti-jitter tabular figures (`font-variant-numeric: tabular-nums`, `font-feature-settings: var(--pl-font-feature-numeric)`) systematically on `.pl-c-kpi-card__value`, `.pl-c-kpi-card__delta`, `.pl-c-stat__value`, `.pl-c-stat__delta`, `.pl-c-gauge__value`, `.pl-c-gauge__label`, and `.pl-c-timeline__time`.
- Add optical cap-height centering (`text-box: trim-both cap alphabetic`) on chip tags (`chip.css`).
- Add CSS Subgrid (`grid-row: span 4; display: grid; grid-template-rows: subgrid;`) on `.pl-l-grid[data-subgrid] > .pl-c-card` for row-aligned card decks in `card.css`.
- Add CSS Carousel & Scroll Markers (`scroll-marker-group: after;` and `::scroll-marker`) for mobile Kanban lane swipe pagination on `.pl-c-workflow-board__lanes` in `08-enhancements.css`.
- Add pure-CSS scroll buttons (`::scroll-button(inline-start / inline-end)`) for horizontally overflowing tab lists on `.pl-c-tabs__list` in `08-enhancements.css`.
- Add scroll-state sticky elevation shadow on `.pl-c-table` headers in `09-experimental.css`.
- Add Featured Application Archetypes showcase gallery in `preview/index.astro`.

### Fixed

- Add missing `--pl-z-fixed: var(--pl-z-overlay)` (1000) token to `02-tokens.css`.
- Reparent floating action bar outside card layout containment to prevent table sticky column slicing.
- Replace invalid token `var(--pl-space-7)` with `var(--pl-space-8)` (2rem / 32px) in preview toolbar selects, guaranteeing a 12px breathing buffer before the caret.
- Rebind preview toolbar controls on Astro view transition `astro:page-load` events.
- Fix Stylelint 18 / `stylelint-config-standard` 41 `selector-no-unmatchable` errors by extracting pseudo-elements (`::selection`, `::before`, `::after`) outside `:where()`.
- Add `tabindex="0" role="region" aria-label="IAM Policy Document JSON"` to scrollable code block in `app-asset-inventory.astro` for WCAG compliance.

## [0.16.1] - 2026-11-05

### Fixed

- Add `isolation: isolate` to `.pl-c-scroll-region` and `.pl-c-sticky-shell`, preventing internal sticky headers and pseudo-element stuck indicators from bleeding out into outer parent layers.
- Elevate documentation `.site-header` to `z-index: 500` and isolate `#main` / `#docs-article`, preventing in-page sticky demo bars from overlapping global site navigation on page scroll.

## [0.16.0] - 2026-11-05

### Added

- Add modern CSS Level 4/5 enhancements for visual navigation, anchor placement, and dynamic sequence delays:
  - Add Reading Flow (`reading-flow: grid-rows`, `reading-flow: grid-columns`, and `reading-flow: flex-visual`, Chrome 137+) to `.pl-l-grid`, `.pl-l-cluster`, and `.pl-c-workflow-board__lanes`, reconciling visual order with keyboard focus order (<kbd>Tab</kbd> navigation) when items are visually placed or wrapped.
  - Add Pure-CSS Dynamic Stagger via `sibling-index()` & `sibling-count()` (Chrome 138+ Baseline) for `[data-stagger]`, generating dynamic staggered animation delays without runtime JavaScript or hardcoded `:nth-child` loops.
  - Add Anchor Fallback Space Maximization (`position-try-order: most-block-size`, Chrome 129+) across anchored surfaces (`.pl-c-dropdown__menu`, `.pl-c-menu__popover`, `.pl-c-tooltip__body`, `.pl-c-split__menu`, `.pl-c-calendar__popover`, `.pl-c-date-picker__popover`), choosing the position fallback that affords the most vertical block-size to avoid truncated menus in cramped viewports.
  - Add Intrinsic Math (`calc-size()`, Chrome 129+) on expandable surfaces (`[data-calc-size="intrinsic"]`, `.pl-c-banner`, `.pl-c-drawer__panel`, `.pl-c-reveal`, `.pl-c-accordion__item`), enabling mathematical expressions directly on intrinsic keywords (`auto`, `max-content`).
  - Add Batch View Transition Classes (`view-transition-class: pl-c-card`, Chrome 125+) for `.pl-c-card[data-transition]` and `.pl-c-workflow-card[data-transition]`, allowing unified multi-element page and layout transitions without per-element name enumeration.
  - Add Native CSS Grid Masonry (`grid-template-rows: masonry`) to `experimental.css` on `.pl-l-grid[data-masonry="true"]`.
- Support modern HTML platform enhancements and zero-JS declarative component contracts:
  - Add HTML Invoker Commands (`commandfor` and `command="show-modal"` / `command="close"`) and declarative light-dismiss (`<dialog closedby="any">`) to `.pl-c-dialog`.
  - Add progressive enhancement for `::details-content` to `.pl-c-accordion`, eliminating the need for intermediate `.pl-c-accordion__panel` wrapper elements in modern browsers (Chrome 131+, Safari 18.4+).
  - Add top-layer `popover="hint"` and Interest Invokers (`interestfor`) support to `.pl-c-tooltip__body`, preventing container overflow clipping without auto-dismissing active popovers or dialogs.
  - Add support for custom `<button>` and `<selectedcontent>` inside `select.pl-c-field__control--select`, enabling rich option faces (icons, badges, avatars) with native accessibility.
  - Add zero-JS carousel arrow navigation (`::scroll-button(inline-start)` and `::scroll-button(inline-end)`) to `.pl-c-panel-deck[data-controls="buttons"]`.
  - Add native switch attribute support (`<input type="checkbox" switch>`) to `.pl-c-switch`.

### Changed

- Parallelize CI pipeline into concurrent `Lint & Typecheck` (~30s) and `Playwright Tests` jobs in `.github/workflows/ci.yml`, consolidating Playwright browser/system dependency installation into a single run to prevent Ubuntu mirror apt hangs.
- Streamline Stylelint configuration in `.stylelintrc.json` using native RegExp patterns for modern CSS properties and values, eliminating inline disable comments across all components.
- Upgrade Astro content collection schema definitions in `docs/src/content.config.ts` to `astro/zod`, eliminating deprecation warnings.

## [0.15.0] - 2026-11-02

### Added

- Add modern data grid primitives to `.pl-c-table`:
  - Dual-axis horizontal frozen columns (`[data-frozen="start"]` and `[data-frozen="end"]`, `.pl-c-table__col--frozen-start`, `.pl-c-table__col--frozen-end`) with sticky positioning, elevated `z-index`, trailing/leading shadow dividers, and high-contrast borders.
  - CSS Subgrid column track alignment via `[data-subgrid="columns"]` and `.pl-c-table--subgrid`.
  - Large dataset virtualization primitive via `content-visibility: auto` with configurable `--pl-c-table-virtual-size`.
- Add four pre-baked enterprise theme palettes (`data-pl-palette="slate"`, `"zinc"`, `"midnight"`, `"emerald"`) in `03-themes.css`, providing full WCAG AA contrast color ramps across light and dark modes.
- Add dedicated documentation guides addressing client integration readiness:
  - `guides/size-budget`: Complete raw, gzip, and brotli tables for all 59 components and core + N recipes (4.9 KB – 6.8 KB gzip).
  - `guides/dialog-and-popover`: Architectural reference comparing `<dialog>` and the Popover API, focus trapping, top layer mechanics, and anchor positioning.
  - `guides/layering`: In-depth cascade layering model and coexistence recipes for Tailwind CSS, Bootstrap, and CSS Modules.
  - `guides/deprecation-policy`: SemVer guarantees, public API scope, 2-minor/6-month deprecation grace periods, and automated migration commitments.
- Add explicit Browser Support Matrix table to `guides/browser-support` detailing minimum versions (Chrome 120+, Safari 17.4+, Firefox 146+, Edge 120+, Bun 1.4.4+) and CSS capability fallbacks.
- Inline 4 copy-pasteable production HTMX 2.0+ recipes directly in `guides/integrations` (inline row edit, debounced filter builder, infinite scroll sentinel, modal drawer with out-of-band toasts).
- Clarify Bun 1.4.4 and `enhancements.css` compatibility in `getting-started.mdx` and `README.md`, confirming `full.css` and `porchlight.css` build cleanly without excluding enhancements.
- Add pure-CSS floating batch action bar component (`.pl-c-action-bar`) with liquid glass styling, responsive pill geometry, and zero-JS reactive auto-reveal via `:has(:checked)`.
- Add pure-CSS circular and radial KPI dial gauge component (`.pl-c-gauge`) using `conic-gradient()` and registered `@property --pl-gauge-value { syntax: '<percentage>'; }` for GPU-accelerated value transitions.
- Add Enterprise SaaS typography scale tokens (`--pl-text-2xs` for micro-type), letter-spacing tracking tokens (`--pl-tracking-tighter`, `--pl-tracking-tight`, `--pl-tracking-normal`, `--pl-tracking-wide`, `--pl-tracking-wider`), and OpenType numeric disambiguation (`--pl-font-feature-numeric: "tnum" 1, "lnum" 1, "zero" 1`).
- Add tabular lining numbers utility class (`.pl-u-num-tabular`) ensuring rock-solid tabular data alignment without digit shifting.
- Add component size budget registry (`@cawalch/porchlight/size-budget.json` and `COMPONENTS.md`) documenting Raw, Gzip, and Brotli sizes for all 59 components and bundles.
- Add documented "Core + N Components" production recipes demonstrating application payloads between 4.9 KB and 6.8 KB gzip (-52% to -65% smaller than monolithic 14 KB stylesheets).
- Add comprehensive Enterprise Integration & Upstream Recipes guide (`docs/src/content/guides/upstream-integration.mdx`) with 4 complete HTMX 2.0+ production patterns, cascade layer coexistence specifications, dialog/popover references, and bundler content-hashing recipes.
- Add package exports for `./full.css`, `./full.min.css`, `./experimental.css`, `./experimental.min.css`, and `./size-budget.json`.
- Add CSS Anchor Positioning `anchor-size(self-inline)` trigger-width auto-matching to `.pl-c-dropdown__menu` and `.pl-c-popover-menu[data-match-trigger]`.
- Add `position-visibility: anchors-visible` tethered auto-hiding to `.pl-c-dropdown__menu`.
- Add preview routes and component documentation for `action-bar` and `gauge`.

### Changed

- Total component catalog expanded from 57 components in published v0.14.0 to **59 components** in v0.15.0 with the addition of `action-bar` and `gauge`.
- Decouple bleeding-edge `scroll-state(...)` queries from `08-enhancements.css` into dedicated `09-experimental.css` (`@cawalch/porchlight/experimental.css`), enabling `porchlight.css`, `porchlight.min.css`, `full.css`, and `compat.css` to build cleanly under Bun 1.4.4 with exit code 0.
- Regenerate `COMPONENTS.md` with full Raw, Gzip, and Brotli size columns and recipe budgets.

### Fixed

- Fix popover-menu contrast degradation and translucent backdrop bleed across light and dark modes: replaced translucent fills with solid elevated surfaces (`--pl-color-surface`), adjusted active rail indicators to respect high-contrast and dark modes, and eliminated hover latency.

## [0.14.0] - 2026-11-01

### Added

- Add 2-line title clamping (`-webkit-line-clamp: 2`, `line-clamp: 2`, `overflow: hidden`, `--pl-leading-snug`) to `.pl-c-kpi-card__label`, allowing executive metric titles to wrap naturally without premature single-line character truncation (#194).
- Realign `.pl-c-kpi-card__header` to `align-items: flex-start`, ensuring status badges and indicators pin cleanly to the top-right corner of multi-line titles (#194).
- Add automated Vision & Visual Integrity Auditor tool (`pnpm audit:vision` / `docs/scripts/audit-vision.mjs`) supporting headless high-resolution viewport captures (desktop, tablet, mobile), cascade metrics extraction, and `--dark`, `--rtl`, and `--dense` modifier suites (#193, #195).
- Add Concentric Corner Curvature Invariant ($R_{\text{inner}} \le \max(0, R_{\text{outer}} - P)$) asserting `0px` radius on nested children inside flush containers in CI (#193).
- Add Multi-Viewport Silent Text Truncation Scanner asserting explicit `text-overflow: ellipsis` on all overflowing headings, labels, and table cells in CI (#193).
- Add automated regression invariant asserting 2-line clamping, hidden overflow, and top-aligned accessories on all KPI cards repository-wide (#194).

### Changed

- Decouple design system integrity and styleguide contract audits across all 86 preview routes dynamically via `readdirSync` (#192).
- Enforce `page.emulateMedia({ reducedMotion: "reduce" })` during automated snapshot audits, ensuring full visibility of below-the-fold content using scroll-driven reveal animations (#194).
- Align marketing recipe cards (`.marketing-testimonial-columns`) to 3-column distribution for symmetry with the feature grid above (#194).
- Upgrade CI workflow and `.nvmrc` to Node 24 for Astro 5 compatibility (#191).
- Update component catalog documentation across `README.md` and `packages/porchlight/README.md` to reflect all 57 components.

### Fixed

- Eliminate nested corner radius bleed, redundant borders, and background clipping inside flush card and split-pane containers (#191, #193).
- Restore missing styling to `.pl-c-chart__table` by scoping `.pl-c-table` rules under `@scope (.pl-c-table-wrap, .pl-c-chart__table)` (#191).
- Remove global `text-decoration: underline` from `.pl-c-panel-deck__panel::scroll-marker` and `.pl-c-section-nav__link:target-current`, reserving underlines strictly for Windows High Contrast Mode under `@media (forced-colors: active)` (#191, #192).
- Replace ad-hoc unstyled `<table>` elements with standard `.pl-c-table-wrap` and `.pl-c-table` across documentation preview pages (#192).

## [0.13.1] - 2026-10-31

### Changed

- Point default package export (`.` and `style`) to `dist/porchlight.min.css` instead of unminified CSS, delivering an immediate ~23% minified (and ~27% brotli) bundle size improvement out of the box for bundlers, CDNs, and Bundlephobia (#166).
- Re-minify and strip redundant CSS comments, banner duplicates, and declaration redundancies across all production distribution bundles (#166).

### Fixed

- Resolve WCAG 2.5.3 (Label in Name) mismatches across documentation layouts and preview templates flagged by axe-core 4.14 (#165).

## [0.13.0] - 2026-10-31

### Added

- Add `porchlight init` CLI command to scaffold accessible starter HTML templates
  configured with `@layer` ordering, CDN/local CSS links, and responsive SaaS layout (#154).
- Add `porchlight tokens` CLI command to inspect, filter by query, and explore design
  tokens grouped by category in terminal output or structured JSON (#154).
- Generate offline `COMPONENTS.md` reference documenting all 51 components (primary selectors,
  modular import paths, dependencies, descriptions) and include in npm package files (#154).
- Add style container queries (`@container style(--pl-density: dense|compact)` and
  `@container style(--pl-tone: brand|success|warning|danger)`) in `08-enhancements.css`
  for ancestor token inheritance without DOM attribute duplication (#153).
- Add CSS scroll marker enhancements (`::scroll-marker` and `::scroll-marker-group`)
  for carousel dot markers in `.pl-c-panel-deck[data-markers="dots"]` and scroll-driven
  tab panels in `.pl-c-tabs[data-markers="scroll"]` (#153).
- Add native `<progress class="pl-c-progress">` support with tone inheritance, indeterminate
  animations, and forced-colors integration (#152).
- Add opt-in `:user-valid` positive form feedback via `[data-feedback="valid"]` on fields
  and auto-expanding textareas (#152).
- Add `@starting-style` and discrete opacity transitions to `::backdrop` on `.pl-c-dialog`,
  `.pl-c-drawer`, and `.pl-c-command` for smooth scrim entrances and exits (#151).
- Add first-class support and documentation for native exclusive accordions using
  `<details class="pl-c-accordion__item" name="...">` with zero JavaScript (#151).
- Add CSS Subgrid support for card decks (`.pl-l-grid[data-subgrid="rows"]`) and multi-row
  aligned forms (`.pl-c-form[data-layout="aligned"]` / `[data-subgrid="columns"]`), enabling
  shared header/body/footer row baselines and dynamic label track alignment (#147).
- Ship minified modular CSS exports (`core.min.css`, `layout.min.css`, `utilities.min.css`,
  `enhancements.min.css`, `components.min.css`, and individual `components/*.min.css`),
  support minified modular copies in `porchlight copy --min`, and include minified targets
  in the package manifest (#145).
- Add `text-wrap: pretty` to body paragraphs and `text-box-trim` / `text-box-edge` longhands
  for Safari 18.2+ optical centering (#146).

### Changed

- Simplify the documentation layout with stable navigation, complete page
  contents, readable examples, and search for CSS classes and token names.
- Generate token reference values from the framework source, standardize
  documentation headings, and repair preview spacing and overflow.

### Fixed

- Prevent Astro 7 preview detachment from causing early exit errors in Playwright
  webServer test runs by setting `ASTRO_PREVIEW_BACKGROUND=1` (#144).
- Follow rounded surface corners with logical accent borders on alerts, accent
  cards, workflow lanes, and selected work cards. Selection preserves text
  alignment, and accent borders remain visible with hover and focus shadows.
- Reduce toast shadow elevation and let static preview shadows fade naturally.
- Keep documentation page padding out of nested split panes and clip preview
  header backgrounds to their rounded frames.

## [0.12.1] - 2026-10-25

### Fixed

- Include required button CSS when copying only the split-button component,
  and style split-menu dividers without the popover-menu stylesheet.
- Preserve scroll-driven reveal and progress animations in built CSS, and keep
  reveal content visible when reduced motion is requested.
- Anchor repeated popover menus, dropdowns, split buttons, and date pickers to
  their own triggers without per-instance CSS anchor names. Explicit named
  anchors remain available for custom placements.

### Added

- Integration guidance for server-rendered HTML, HTMX fragments, Alpine state,
  and optional CSS Modules, with a live module-based customization preview.

## [0.12.0] - 2026-09-27

### Added

- Section navigation with native scroll-position highlighting and a complete
  record-detail example, retaining ordinary fragment links as the fallback.
- Add a native entity inspector popover with per-invoker anchoring, viewport
  fallback, rich record actions, and an interactive asset inventory sample.

- Opt-in scoped transition utility and an approvals inbox with app-owned filtering,
  approval/undo, focus handling, and reduced-motion/unsupported-browser fallbacks.

- Opt-in customizable native select picker for fields, with themed options,
  native form behavior, density support, and an ordinary-select fallback.
- Opt-in scroll regions with logical overflow-edge indicators and stuck table
  header/column separators; base styles remain available in the Bun-compatible bundle.

- Experimental native panel deck with labeled CSS scroll-marker tabs, density-aware
  spacing, keyboard navigation in Chrome 154, and readable stacked fallback.

### Fixed

- Observe the sticky bar itself so sticky-shell shadows activate while stuck.

- Correct installation, Bun/static-asset setup, contributor build instructions,
  browser coverage claims, and layout/cascade guidance.

- Correct page insets, heading and section gaps, mobile hero gutters, metadata
  alignment, and settings form spacing across the sample apps.

- Restore standard stack spacing between queue-triage sections and detail-panel
  cards in the sample app.

## [0.11.1] - 2026-09-27

### Fixed

- Style standalone field controls in docs search and composed interfaces while
  preserving disabled affordance, input-group chrome, RTL select arrows, and
  keyboard focus in forced colors.
- Normalize card body margins and stack gaps, preserve natural badge widths in
  narrow card headers, and align toolbar and heading spacing in sample apps.
- Keep full-page preview app bars, sticky table cells, and pane headers from
  covering the docs header; let mobile Settings navigation scroll with the form.
- Correct RTL accents, shadows, directional controls, and panel motion across
  navigation, tables, cards, trees, timelines, workflow boards, and overlays.
- Make split-pane stacking respond consistently to ancestor container width.
- Restore square icon-only button sizing, visible keyboard focus on dialog close
  buttons, and the navigation line-height token. Make sample table scroll regions
  keyboard accessible and improve docs code and theme-token readability.

## [0.11.0] - 2026-08-08

### Added

- Added a new `miller-columns` cascading component and interactive IAM Permission Explorer preview page for multi-level hierarchical drill-down data exploration.
- Added a framework-neutral inline loading spinner and width-stable busy-button
  contract using native `aria-busy` and `disabled` semantics, with reduced-motion
  and forced-colors fallbacks.
- Added framework-neutral bulk-selection toolbar and inline-edit recipes with a
  working data-table preview and focus-management coverage.

### Changed

- Separated CSS component contracts from composed SaaS patterns in docs counts,
  navigation, search, preview grouping, and generated model guidance.
- Clarified that popover menus are non-modal disclosures, while dropdowns that
  opt into ARIA menu roles must provide the full menu-button keyboard and focus
  contract. Command palettes now document their grouped combobox/listbox model.

### Tooling

- Generated accessibility coverage from preview routes, added docs type-checking
  to CI, introduced targeted visual baselines, and added narrow Firefox/WebKit
  smoke coverage for representative application surfaces.

## [0.10.0] - 2026-06-30

### Added

- Added modular package artifacts for smaller CSS installs: `core.css`,
  `compat.css`, `layout.css`, `components.css`, per-component CSS files,
  `utilities.css`, and `enhancements.css`. The npm package also now ships a
  static-copy manifest plus generated token metadata in JSON, ESM, and
  TypeScript declaration forms. (#82)
- Added a zero-dependency `porchlight copy --out <dir>` helper so Bun,
  Go/server-rendered, and static-asset pipelines can copy full, compat, or
  selected component CSS without writing their own `cp node_modules/...`
  scripts. (#82)

### Changed

- Simplified package exports around canonical CSS and token entry points,
  replacing duplicate aliases with readable `.css` subpaths and clearer
  Vite, Bun, and static-asset setup docs. (#82)

## [0.9.0] - 2026-06-30

### Added

- Added six app composition kits for the next wave of product surfaces:
  list/detail workspace, queue triage, process builder/admin shell, settings
  console, reporting dashboard, and command-driven workspace. Each ships with
  component guidance, a preview route, generated model-pack links, and smoke
  coverage.

### Fixed

- Corrected component `since` metadata so docs point to the release that first
  shipped each public component, including the `0.8.0` modern app contracts.
- Updated the README release note to describe current pre-1.0 npm tags.

### Tooling

- Serialized docs and PR-preview deployments that push to `gh-pages`, avoiding
  the non-fast-forward race seen when a PR preview cleanup overlaps a main docs
  deploy.
- Migrated Biome config to the current `preset` field, normalized the package
  repository URL for npm publish, and removed remaining local lint/check hints.

## [0.8.0] - 2026-06-29

### Added

- **Modern app component contracts.** Added CSS-only, framework-agnostic
  contracts for calendar/date picker/time picker, combobox, tree view, split
  pane, filter builder/query chips/saved views, workflow board, and chart shell.
  These are wired into the packaged `porchlight.css` entrypoint with matching
  docs, previews, and Playwright coverage. (#80)
- **Form-field contract hardening.** Fields and forms now support optional
  required markers, toned field hints, stacked field messages, choice-group hint
  tones, and copyable framework-agnostic examples for plain HTML, SSR fragments,
  hypermedia swaps, and component renderers. (#77)
- **Generated LLM guidance assets.** Added `docs/scripts/generate-llms.mjs` as
  the source of truth for `llms.txt` and `llms-full.txt`, including component
  and preview references derived from the docs tree. (#78)

### Changed

- **Dropdown docs now describe a button-triggered option menu.** The component
  guidance no longer overclaims native-select replacement behavior, and the
  preview syncs `aria-expanded` and `aria-checked` state for copied examples.
  (#79)
- **Command palette docs and preview use stronger dialog, combobox, and listbox
  semantics.** The preview now demonstrates keyboard handling for arrow keys,
  Enter, and Escape while keeping the CSS package runtime-agnostic. (#79)
- **Toolbar, field, and form previews expanded around app-like usage.** The docs
  now show denser operational layouts and emitted HTML contracts instead of only
  isolated primitives. (#77, #80)

### Fixed

- **Tag input examples no longer wrap removable chip buttons inside labels.**
  This keeps the copied markup safer for assistive tech and form behavior. (#79)
- **Calendar range and picker overlays stay bounded.** Date-picker popovers now
  remain viewport-bounded with internal scrolling where needed, and range joins
  render smoothly across selected start/end/in-range days. (#80)
- **Modern component accessibility gaps closed.** Added fixes and tests for
  calendar rows, combobox listbox status rows, focusable split panes, workflow
  selected-card state, dropdown checked state, and command-palette interaction
  contracts. (#79, #80)

### Tooling

- **CI now checks generated LLM docs.** GitHub Actions runs the generator in
  check mode so committed model guidance cannot drift from the source of truth.
  (#78)

## [0.7.0] - 2026-06-26

### Added

- **`prefers-contrast` support.** A new `@media (prefers-contrast: more)`
  block in the themes layer responds to the OS "increase contrast" setting by
  deepening `--pl-color-surface-2` and `--pl-color-border`, and thickening the
  focus ring (`--pl-focus-size: 3px`, tighter `--pl-focus-glow-opacity`). It
  strengthens boundaries and focus affordances without changing component
  contracts or forcing a new palette. (#75)

### Changed

- **Focused-invalid fields keep the calmer focus glow.** A focused invalid
  field previously re-showed the danger-colored halo, which reads as a harsh
  red ring around the active typing target. It now keeps the danger border
  and hint text but uses the standard `--pl-focus-color` glow while focused,
  so the error state stays visible without shouting at someone mid-correction.
  Applies to both `.c-field` and `.c-input-group`. (#73)

### Fixed

- **Forced-colors focus rings were invisible on buttons and cards.** The
  primary button's accent-glow focus ring and the interactive card's
  box-shadow lift both relied on `outline: none` + `box-shadow`, which Windows
  High Contrast suppresses entirely. Both now declare a transparent outline
  that renders as a system-color focus indicator in Forced Colors. (#76)
- **Skip-link used `:focus` instead of `:focus-visible`.** Switched so the
  skip-link only reveals on keyboard focus, not on mouse click. (#76)
- **Deprecated CSS modernized.** `word-break: break-word` →
  `overflow-wrap: break-word` (data-table wrap modes, docs prose), and the
  deprecated `clip` property → `clip-path: inset(50%)` (file-upload,
  segmented, switch sr-only helpers). Behavior-preserving. (#76)

### Tooling

- **Stylelint stack upgraded** (16→17, config-standard 36→40) with three
  new plugins: `stylelint-use-logical` (regression guard, 0 violations),
  `declaration-strict-value` (enforces token usage on colors, 0 violations),
  and a curated subset of `stylelint-plugin-defensive-css`
  (`require-forced-colors-focus`, `require-focus-visible`, the rules that
  surfaced the focus fixes above). (#76)
- **Biome 2.5 added** as a JS/TS/JSON linter (CSS stays stylelint's domain).
  Prettier kept as formatter, enforced in CI; it had been drifting 25 files
  unenforced. (#76)

### Docs

- **Preview index auto-generated from docs** (no more hand-maintained list).
  (#72)
- **Model composition recipes** added to the docs. (#74)

## [0.6.0] - 2026-06-25

### Added

- **Screen-reader utilities `.u-sr-only` and `.u-focusable-sr-only`.**
  `.u-sr-only` is always hidden (for native inputs/labels whose focus is
  handled by a styled control); `.u-focusable-sr-only` reappears on
  focus/active for skip links and other keyboard targets. `.u-visually-hidden`
  is retained as a backwards-compatible alias of `.u-focusable-sr-only`, and
  `.c-field--inline` now collapses to one column when it contains any of the
  three. (#71)
- **`.c-badge-group`.** A wrapping flex container for laying out multiple
  compact badges with consistent spacing. (#71)
- **Layout utilities.** `.u-min-0` (let a flex/grid child shrink below its
  content width, pair with `.u-truncate`), `.u-wrap-anywhere` (break long
  tokens like UUIDs, paths, or URLs before they blow out a container),
  `.u-marginless` (zero block margins for dense chrome), `.u-muted-sm` (small
  muted caption text), and `.u-icon-title` (leading-icon + title that keeps
  the icon on the first line while the text truncates or wraps). (#71)
- **Toast-stack corner placement.** `.c-toast-stack[data-placement]` accepts
  `bottom-start`, `top-end`, and `top-start`; the default remains `bottom-end`.
  (#71)

### Changed

- **Menu-row hover is now accent-tinted.** `--pl-menu-row-hover-bg` mixes 10%
  accent into `--pl-color-surface-2`, so `c-menu`, `c-dropdown`, and
  `c-split-button` rows read as interactive rather than a plain surface swap.
  (#69)
- **Split-button segments are fused into a single composite.** Segment
  selectors are now `:scope > .c-button.c-split__primary` / `__toggle`, and the
  toggle gets a negative `margin-inline-start` equal to the border width so the
  two segments share one crisp divider instead of a double border. A
  higher-specificity duplicate of these rules lives outside `@scope` as a
  defensive fallback for consuming apps whose own scoped form/card rules would
  otherwise split the composite. (#69, #71)

### Fixed

- **`.u-truncate` overflowed inside flex/grid.** Added `min-inline-size: 0` so
  truncation actually takes effect when the element is itself a flex or grid
  child. (#71)

## [0.5.0] - 2026-06-25

### Added

- **`c-form` component.** SaaS form layout helpers built on native
  `<form>` / `<fieldset>` / `<legend>`: Porchlight handles layout and chrome
  only, never the semantics. Sections (`.c-form__section`), header + body
  slots, an auto-fitting `.c-form__grid` (tunable via `--c-form-grid-min`),
  wrapping `.c-form__row`, and a right-aligned `.c-form__actions` bar. (#66)
- **`c-choice-group` / `c-choice-list` / `c-choice`.** A fieldset+legend
  pattern for checkbox and radio groups. Supports per-choice descriptions
  (`.c-choice__description`) and a `[data-layout="inline"]` variant; disabled
  choices are muted via `:has()`. (#66)
- **`c-input-group`.** Prefix/suffix addons (`.c-input-group__addon`) and
  trailing action buttons (`__action`) around a `.c-field__control`. Focus,
  invalid, and disabled state are hoisted to the group with `:has()` so the
  ring/border wraps the whole composite control. Includes a forced-colors
  mapping. (#66)
- **`c-field--inline` modifier.** A two-column label/control layout via grid
  (`--c-field-inline-label-size`, default 10rem) that collapses to a stack
  below 40rem, and drops to a single column when the label is
  `.u-visually-hidden`. (#66)
- **Nav footer metadata and compact actions.** Generic `.c-nav__meta*`,
  `.c-nav__actions`, and `.c-nav__action*` selectors for a sidebar footer
  (avatar/icon + truncated label + description, plus compact sign-out-style
  action buttons). All hidden appropriately under the icon-rail variant.
  (#67)
- **Nav groups and menu flyouts.** `.c-nav__group`, `.c-nav__group-label`,
  `.c-nav__divider` for desktop sidebar grouping, and `.c-nav__menu` for
  nesting a `.c-menu` flyout inside a nav row. (#67, #68)
- **Richer menu item anatomy and sidebar placement.** `.c-menu__item*`
  (icon / body / label / description / shortcut), an `[aria-current]` /
  `[aria-selected="true"]` / `[data-selected]` affordance on menu rows, and
  `.c-menu[data-placement="inline-end"]` for flyouts opening from a
  sidebar or icon rail (distinct `position-area` + try-fallbacks). (#68)

### Changed

- **`[aria-invalid="true"]` now matches `:user-invalid`.** `.c-field__control`
  and `.c-input-group` treat an explicit `aria-invalid="true"` identically to
  the native `:user-invalid` pseudo, so server-side / post-submit validation
  state renders without waiting for UA validation. (#66)
- **Shared menu-row and overlay tokens.** New `--pl-menu-row-*` (min-block-
  size, padding-inline, radius, hover-bg, icon-size) and
  `--pl-overlay-popover-bg`; `c-menu`, `c-dropdown`, and `c-split-button` now
  consume them instead of duplicated literals, so the three popover surfaces
  stay in lockstep. (#68)

### Fixed

- **Data-table sticky-column cells leaked row state.** Sticky cells used
  `background: inherit`, so the translucent hover/selection wash let
  horizontally-scrolled cells show through underneath. They now get opaque
  `color-mix()` fills for both hover and `aria-selected`, and selected rows
  map to `Highlight` / `HighlightText` under forced-colors. (#67)

### Note

- The nav footer metadata/action selectors are new since `0.4.0`; no `0.4.0`
  public selector is removed or renamed. The generic `.c-nav__meta*` API
  replaces account-specific names that existed only on the unreleased branch.

## [0.4.0] - 2026-06-25

### Added

- **Data-table cell overflow modes.** `[data-overflow="wrap"]` and
  `[data-overflow="truncate"]` on `.c-table-wrap` (table-wide) or on
  individual `<td>`/`<th>` (per-cell override), plus a `--c-table-col-min`
  token for per-column minimum widths. (#62)
- **Card and page-header truncation.** `[data-truncate]` on `.c-card` /
  `.c-card__title` and `.c-page-header` / `.c-page-header__title` for
  single-line ellipsis in fixed-width slots. (#62)
- **Tab width cap.** New `--c-tabs-tab-max` token caps tab width so long
  labels truncate instead of stretching the scrollable tab list. (#62)

### Changed

- **Container-query responsiveness for wide containers.** Data tables widen
  cell padding past 56rem; cards bump padding to `space-6` past 40rem;
  `.c-page-header` stacks cleanly at narrow widths; and `.c-stat__value`
  font-size now scales by the tile's actual width (shrinks <16rem, enlarges
  > 32rem) instead of viewport units. (#62)
- **Modern `text-wrap` across components.** `text-wrap: stable` on `<th>`
  headers, `balance` on page-header titles, and `pretty` (orphan prevention)
  on card body, description-list details, and dialog body. (#62)
- **Control corner radius joins the radius scale.** The `--pl-radius-control`
  `@property` initial-value changed from `0.5rem` to `8px`, and `:root` now
  sets `--pl-radius-control: var(--pl-radius-md)` so density and theme
  overrides cascade correctly. (#63)
- **New card `[data-surface="app"]` variant** with tighter corners
  (`--pl-radius-lg`) for dense desktop products where the default 24px radius
  reads too soft. Keeps the default elevation and composes with status rings
  or accent variants. (#63)
- **Close/remove glyphs are now CSS-drawn.** `.c-chip__remove`,
  `.c-dialog__close`, and `.c-toast__close` render their ✕ via
  `::before`/`::after` pseudo-elements instead of relying on a literal "✕"
  character supplied by markup, giving consistent geometry across fonts and
  themes. (#64)
- **(Internal) GitHub Actions bumped** off the deprecated Node 20 runtime:
  `actions/checkout` v4→v7, `actions/setup-node` v4→v6, `actions/cache`
  v4→v6, `pnpm/action-setup` v4→v6. Runtime-only; no `with:` input changes.
  (#61)

### Fixed

- **Collapsed data-table detail row leaked a visible strip.** The detail
  cell inherited `min-block-size` (~3rem) from the base cell rule, preventing
  full collapse during the `0fr`→`1fr` grid animation and leaving a sliver of
  the accent bar / surface background visible when collapsed. Added
  `min-block-size: 0` to `.c-table__detail td`. (#62)
- **Forced-colors coverage for overlay components.** Command-palette, dialog,
  and drawer now declare a full `border: 1px solid ButtonBorder` (plus
  `background: Canvas` where it was missing) on `:scope` inside their
  `@scope`, instead of only overriding `border-color` on a loose `:where()`
  selector outside the scope. (#64)

## [0.3.0] - 2026-06-25

### Added

- **`c-split-button` component.** A primary action button with a dropdown
  toggle. Both segments share the same `data-variant` for visual consistency
  across the seam. Uses anchor positioning for popover tethering; each
  instance requires a unique `--c-split-anchor` name. Includes chevron
  rotation on open. (#54)
- **`c-description-list` component.** A key-value grid for detail panels
  (account info, case metadata, user profiles). Responsive columns via
  container queries with a `--c-description-min` token. (#53)
- **`c-page-header` component.** A bare title + actions row for use inside
  padded containers. Unlike `.c-toolbar`, it has no chrome (no padding,
  border, or surface background). Includes optional subtitle and actions
  slots. (#53)
- **Data-dense density tier.** A fourth `[data-density="dense"]` preset
  (1.75rem controls) that also compresses the spacing scale (~30%) and
  small text sizes. Designed for SIEM dashboards, analytics consoles, and
  trading terminals. Includes a full SIEM console preview page. (#58)
- **`.u-line-clamp` utility.** Multi-line text truncation via the standard
  `line-clamp` property with `-webkit-box` fallback. Accepts a
  `--u-line-clamp` variable (default 2 lines). (#57)

### Changed

- **`scrollbar-color` standard property** added to tabs alongside the
  existing `scrollbar-width: none`. (#57)
- **`content-visibility: auto`** on data-table rows for lazy rendering of
  large tables, with `contain-intrinsic-size` to prevent scrollbar jitter.
  (#57)
- **`isolation: isolate`** on the toast stack for a clean stacking context
  without opacity hacks. (#57)
- **Browser-support guide updated** with CSS Snapshot 2026 status column,
  missing `@property` in the feature matrix, and corrected test counts.
  (#56)

### Fixed

- **App-siem a11y violation.** Scrollable `<ol>` in the SIEM console lacked
  `tabindex="0"` and `aria-label`, failing the `scrollable-region-focusable`
  rule. Added both; removed erroneous `role="region"` that broke the
  implicit `list` role. (#55)

## [0.2.0] - 2026-06-25

### Fixed

- **View Transitions default to `navigation: none`.** MPA View Transitions
  (`@view-transition { navigation: auto }`) broke silently in JS-heavy apps:
  the browser's page-capture snapshot phase conflicts with component
  initialisation (Alpine `x-init`, React hydration, Stimulus), causing
  `AbortError: Transition was skipped` on every navigation with no visible
  error. The default is now `navigation: none`; apps that have tested their
  JS compatibility can opt in via `@layer app`. (#51 §1.1)
- **`l-app-shell` definite height.** Changed `min-block-size: 100dvb` to
  `block-size: 100dvb`. `1fr` grid rows require a definite container height;
  `min-block-size` is not definite, so Firefox and Safari treated the main
  row as `auto`, making `.l-app-shell__main { overflow: auto }` behaviour
  inconsistent across browsers. (#51 §1.2)
- **`c-stat__value` now responds to `data-tone`.** Added `success`, `warning`,
  and `danger` tone variants on `.c-stat__value`, consistent with `c-badge`,
  `c-alert`, and `c-toast`. Previously tone colouring required app-layer CSS.
  (#51 §2.2)
- **Table row height derives from `--pl-control-block-size`.** Changed
  `--c-table-row-min-block-size` from a hardcoded `3rem` to
  `calc(var(--pl-control-block-size) + 0.5rem)`, so setting
  `data-density="compact"` on `<body>` now cascades to table rows automatically.
  (#51 §2.3)

### Added

- **`c-page-header` component.** A bare title + actions row for use inside
  `.l-container` and other padded regions. Unlike `.c-toolbar` (which has
  padding, border, and a surface background for shell-level bars),
  `.c-page-header` has no chrome. Includes optional `.c-page-header__subtitle`
  and `.c-page-header__actions` slots. (#51 §3.1)

### Changed

- **Docs: toast `@starting-style` timing requirement.** Documented that
  `data-visible` must be set on the next animation frame/microtask after the
  toast element is inserted into the DOM, or the browser batches the
  insertion and the attribute change, skipping the enter animation entirely.
  Includes vanilla JS and Alpine.js examples. (#51 §1.3)
- **Docs: data-table density cascade, row selection, responsive columns.**
  Added sections on how body-level density now cascades to table rows, the
  `aria-selected="true"` row selection pattern, responsive column hiding via
  container queries, and cell truncation via `.u-truncate`. (#51 §2.4, §2.3)
- **Docs: advanced brand theming recipe.** Added a full brand ramp recipe to
  the Theming guide, covering the 9-step `--pl-brand-*` ramp, the
  `--pl-focus-color` token (separate from the brand ramp), the danger hue
  collision issue (when the brand is red/orange), and `--pl-radius-xl` /
  `--pl-radius-2xl` for corporate vs. consumer feel. (#51 §2.5)
- **Docs: `@scope` + `@layer` override model.** Added a section to the
  Architecture guide explaining that layer order takes precedence over
  `@scope` proximity, so component token overrides work from plain selectors
  in `@layer app` without specificity hacks. (#51 §4.3)

### Already addressed (no changes needed)

- **`c-timeline`** and **`c-skeleton`** components already exist in the
  framework. (#51 §3.2, §3.4)
- **Dark-mode test utility** (`<html data-theme="dark">`) already exists in
  `03-themes.css`. (#51 §4.4)

## [0.1.0] - 2026-06-23

### Added

- **Enhancements** (Tier B, `@supports`-gated). All in
  `@layer porchlight.enhancements`, each degrading cleanly where unsupported:
  `interpolate-size: allow-keywords` on `:root` (enables auto-size
  animation); a scroll-state `.c-sticky-shell` that gains a shadow + blurred
  scrim when stuck (no JS scroll listener); `text-box: trim-both cap
alphabetic` on buttons/badges (optical centering); CSS Gap Decorations on
  `.l-grid[data-dividers="true"]` (purely visual dividers); and a typed
  `attr()` `.c-swatch` that reads color from a `data-color` attribute.
- **Utilities** (`.u-*`). A small, finite set of single-purpose helpers in
  `@layer porchlight.utilities`: `.u-visually-hidden` (the canonical sr-only
  pattern, one of the few `!important` allow-list spots, restored on
  focus/active), `.u-truncate` (one-line ellipsis), `.u-flow` (prose rhythm via
  sibling selector, tunable via `--u-flow-space`), `.u-surface` (ad-hoc panel
  styling), `.u-muted` (secondary text), and `.u-full-bleed` (break out to
  viewport edges inside a constrained container).
- **Data table** (`.c-table-wrap` + `.c-table`). An enterprise data table:
  sticky headers, horizontal scroll with a stable `scrollbar-gutter`, container-
  query padding, row hover (`surface-2` wash), numeric column alignment
  (`[data-align="end"]` + `tabular-nums`), and `aria-selected` row selection.
  Wraps a native `<table>`. Closes Phase 3.
- **Dialog** (`.c-dialog`). A modal dialog using the native `<dialog>` element
  with `showModal()` (top-layer, modal focus trap, Esc to close). The
  `::backdrop` provides a dimmed, blurred scrim. Enter/exit animation via
  `@starting-style` (opacity + scale) with `transition-behavior: allow-discrete`.
  Header + body + footer slots; a `.c-dialog__close` ✕ button; responsive
  sizing (`min(100% - 2rem, --c-dialog-size)` + scrollable max height).
- **Popover menu** (`.c-menu`). First overlay component, a dropdown menu
  anchored to its trigger via the native Popover API (top-layer, light-dismiss,
  focus management, no JS) and CSS anchor positioning (`position-anchor` /
  `position-area`, `@supports`-gated). Enter/exit animation via `@starting-style`
  - `transition-behavior: allow-discrete` on `overlay`/`display`. Menu items are
    real `<a>`/`<button>` (full-width, keyboard-focusable); `[data-tone="danger"]`
    for destructive items; `.c-menu__divider` for groups. Multiple menus need
    unique `--c-menu-anchor` values.
- **Badge** (`.c-badge`). A compact inline label for statuses, counts, and
  tags. Tones via `[data-tone]` (`accent`/`success`/`warning`/`danger`, plus a
  neutral default) consume the WCAG-AA `-bg`/`-text` token pairs, so they're
  legible in both themes by construction. Optional `.c-badge__dot` status pip.
- **Card** (`.c-card`). A raised surface for grouping related content
  (header + body + optional footer). Elevation comes from a soft shadow, not a
  bg contrast. The header collapses to a stack via a container query when the
  card is narrow (&lt; 28rem). An interactive variant (`data-interactive` or
  `<a.c-card>`) gets a hover lift + focus ring. First component to exercise
  the `--pl-shadow-*` elevation tokens.
- **Field** (`.c-field`). A labeled form control wrapping native
  `<input>`/`<select>`/`<textarea>`: label, control, and hint. State is driven
  by native pseudos and reflected onto the border/hint via `:has()`: focus
  draws a token-colored border **plus a 2px ring** (a 1px border swap alone is
  below the perceptual affordance threshold); invalid uses `:user-invalid`
  (Baseline 2024); disabled mutes the field. Native checkbox/radio/color inputs
  themed via `accent-color`.
- **Button** (`.c-button`). First component, the canonical action control,
  native `<button>`/`<a>`, in `@layer porchlight.components` via `@scope`.
  Variants `primary` / `secondary` / `ghost`; theme-aware `color-mix()` hover,
  `translateY` active, `aria-pressed`, disabled/`aria-disabled`, an inset
  top-highlight on filled variants, `text-box` optical alignment behind
  `@supports`, and forced-colors fallback. Sizing flows from the control
  tokens, so `[data-density]` just works. Sets the component-authoring pattern
  (component-local `--c-*` tokens, a `.mdx` reference page, a kitchen-sink
  preview) every subsequent component follows.
- **App shell** (`.l-app-shell`). Desktop SaaS grid: sticky topbar,
  persistent sidebar, scrolling main work area. `.l-app-shell__main` is a
  query container, so any `.l-sidebar` nested inside it collapses at narrow
  app widths without a manual wrapper. The sidebar supports an explicit
  `data-sidebar="collapsed"` toggle (icon rail) in addition to the viewport
  fallback (hidden below 60rem). Completes the layout layer.
- **Single-file distributable build**. `pnpm --filter @cawalch/porchlight
build` bundles the source `porchlight.css` (@imports inlined) into
  `dist/porchlight.css` (readable) and `dist/porchlight.min.css` via Lightning
  CSS, targeting Chrome 149+. No consumer bundler required: a no-build app can
  `<link>` the dist file directly. Source stays available for bundler users via
  the `.` export; dist is exposed at `@cawalch/porchlight/dist/porchlight.min.css`.
- **Token WCAG + status pairs** (fix). `--pl-color-accent` is now theme-aware
  (`light-dark(brand-7, brand-4)`) with a paired `--pl-color-accent-text`
  (`white` in light, near-black in dark) so both link-as-text and button-label
  uses clear WCAG 2.2 AA (>=4.5:1) in **both** themes; the prior fixed
  `brand-6` + `white` pairing sat at 4.38:1. `success` and `warning` gain
  `-bg`/`-text` pairs mirroring `danger`, and `warning` is darkened so its
  solid form clears the >=3:1 non-text threshold. `.l-sidebar` no longer
  declares `container-type` on itself (an element can't query its own size);
  the collapse correctly targets an ancestor container.

### Fixed

- **A11y contrast fixes (axe-found).** A new axe-core scan caught three
  issues the token-pair contrast tests missed: the ghost-button pressed state
  (accent text on an accent-tint can't clear AA; same hue family. Now uses
  the accent TINT as the selection signal with default high-contrast text),
  the layout KPI deltas (used `--pl-color-success` directly as text; now uses
  the AA `--pl-color-success-text` pair), and the demo scroll region/handle.
- **Button hover collapsed to transparent.** The hover rule reassigned
  `--c-button-bg` to `color-mix(... var(--c-button-bg) ...)`, a self-
  referential custom-property cycle that CSS resolves to guaranteed-invalid,
  making every button's fill transparent on hover. Rewritten to set the
  `background-color` longhand instead. Ghost hover (which mixed text into
  transparent → a near-invisible veil) now gets a real accent wash.
- **`--pl-color-surface-2` too close to `--pl-color-bg` in light** (ΔL 0.02):
  secondary buttons and raised panels disappeared into the page. Widened to
  ΔL 0.04 (light-mode surface-2 96%→94%).
- **Pressed ghost/secondary tint too faint** (12% alpha): bumped to 20% so the
  selected state reads.

### Added (tooling)

- **Deterministic perceptual color checks.** A reusable `tests/lib/color.ts`
  (parses resolved `oklch`/`oklab`/`rgb`, computes luminance, contrast, ΔL,
  alpha, source-over composite) plus three guards: WCAG text contrast (refactored
  to the lib), adjacent-surface distinguishability (ΔL ≥ 0.03, catches the
  surface-2 bug), and interactive-state affordance (hover/pressed ΔL + an alpha
  floor that catches faint-veil hovers). These read resolved colors from the
  browser, so a token/component edit that reintroduces an invisible affordance
  fails CI.

- **Layer architecture & reset** (`@cawalch/porchlight`). First framework CSS:
  every rule lives inside one top-level `@layer porchlight { … }` with nine
  deterministic sub-layers; a minimal `:where()`-based reset replaces any
  normalize.css dependency. Consumers override via `@layer porchlight, app;`.
- **Primitive tokens** (`--pl-*`). Registered `@property` tokens
  (motion-scale, radius-control, focus-size) plus raw scales: fonts, fluid
  type, leading, spacing, radius, motion, z-index, a 9-step OKLCH brand ramp,
  control sizing, focus geometry, and shadows. Semantic colors and theme /
  density / forced-colors machinery follow in the next release.
- **Semantic tokens & themes**. Semantic foreground/background color pairs via
  `light-dark()` (bg/surface/text/border/accent/danger/success/warning), plus
  the themes layer: `[data-theme]` drives `color-scheme`; `[data-density]`
  (compact/comfortable/touch) resizes controls; `prefers-reduced-motion` zeroes
  the motion scale; `forced-colors` remaps semantic tokens to Windows system
  colors.
- **Base layer**. On-token element defaults for bare HTML: `html`/`body` font
  and color, link color and underline geometry, `:focus-visible` outline,
  tight-balanced headings, zeroed block margins, monospace code, and an
  accent-tinted `::selection`. All `:where()` (zero specificity).
- **Layout primitives** (`.l-*`). Composable regions for desktop SaaS / web-app
  surfaces: `.l-stack` (vertical flow), `.l-cluster` (wrapping action bar),
  `.l-grid` (auto-fitting dashboard widgets), `.l-sidebar` (panel-driven
  master/detail that collapses under 48rem via a container query), `.l-page`
  (centered readable column), and `.l-scroll-area` (independent scroll pane
  with a stable gutter). Each exposes `--l-*` instance-config tokens.

## [0.0.0] - in development

Project scaffolding. Nothing is published; token names, class contracts, and
the layer structure are not yet stable.
