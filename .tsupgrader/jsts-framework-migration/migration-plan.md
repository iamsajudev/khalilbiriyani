# Migration plan

Source-to-target: HTML homepage templates rendered by a Next.js compatibility
component -> native Next.js App Router React components. No pair-specific
framework guide exists for static HTML-to-Next.js conversion; this plan follows
the installed Next.js App Router guidance for Server Components, pages, and
client boundaries.

| ID | Work item | Source evidence | Target design | Dependencies | Validation | Status |
|---|---|---|---|---|---|---|
| H-1 | Convert variants 5–11 | Seven source HTML files originally in `src/templates/foodies/` | Create native TSX page components and preserve the original markup/content; defer API data modeling until an API contract exists | Shared asset URLs and reusable section patterns | Build and inspect all eight rendered routes and their images | done |
| H-2 | Replace legacy animation bootstrapping | `OriginalHomeScripts` previously injected scripts extracted from templates | Keep ordered animation script loading in a Next.js Client Component, with no HTML-template reads | H-1 markup and shared client boundary | Confirm GSAP initializes on all variants and inspect rendered page behavior | done; comprehensive interaction parity remains a manual follow-up |
| H-3 | Remove template runtime and parser | `OriginalHomePage` previously read `src/templates/foodies/*.html`; `html-react-parser` was a temporary dependency | Remove `OriginalHomePage`, `html-react-parser`, the seven source templates, and obsolete loader code | H-1 and H-2 | Search for runtime template references and build without source templates | done |
| H-4 | Preserve route contracts and verify | Root route maps to variant 9; `/index-5` through `/index-11` map to matching variants | Keep route entry points and shared assets under `public/assets/` | H-1–H-3 | Build, lint, and browser route/image/animation-library checks | done |

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Homepage paths | `/`, `/index-5`…`/index-11` | Same paths | Preserve current public routes | New route names | Build and browser probes | preserved |
| Static assets | `/assets/...` | Same URLs | Preserve current asset behavior | New asset paths | HTTP and browser resource checks | preserved |
| Animations | Existing template scripts | Next client-side integration with equivalent visible behavior | Remove HTML dependency without losing motion/interaction | Leave runtime HTML parser | Browser behavior checks | preserved |
| npm scripts/runtime | Existing scripts; no `engines` floor | No change | Not required for markup conversion | Change commands/runtime | Build/lint/dev checks | preserved |
| Parser dependency | Transitional `html-react-parser` dependency | Removed | Native TSX replaces runtime parsing | Keep parser | Final package graph/build | approved change |

## Progress

- H-1 through H-4 are complete. Native Next.js pages no longer load the
  homepage HTML templates, and the original shared `public/assets/` resources
  still load.
- Homepage content is static JSX today. API-driven content is not implemented
  because no API contract was provided.
- `npm run build`, `npm run lint`, and browser checks completed. All eight
  routes had zero broken images and loaded GSAP; no `foodies` asset URL
  requests were observed. Lint reports Next.js image optimization warnings.
- The dedicated runtime-validation MCP tool was unavailable, so no persisted
  eval-plan run is claimed. Browser checks did not exhaustively replay every
  slider, reveal, counter, or navigation interaction.
