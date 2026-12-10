# Migration inventory

## Scope and source baseline

- Repository/package: `F:\khalilbiriyani` (`foodies-next`).
- Source units: seven HTML homepage templates, `index-5.html` through
  `index-11.html`, originally under `src/templates/foodies/` (1,314,501 bytes).
- Target: Native Next.js App Router TSX pages, preserving existing client-side
  script behavior; API data modeling is outside this conversion.
- Routes in scope: `/`, `/index-5`, `/index-6`, `/index-7`, `/index-8`,
  `/index-9`, `/index-10`, `/index-11`. `/` and `/index-9` share variant 9.
- Routes `/index-1` through `/index-4` and the other 40 application routes
  already use Next.js route components and are outside this conversion.
- Shared stylesheet, images, fonts, and animation libraries are in
  `public/assets/`. The user-renamed legacy archive under `public/` is not part
  of the target runtime.
- Package commands: `npm run dev`, `npm run build`, `npm run start`,
  `npm run lint`. No test script is defined.
- Framework baseline: Next.js 16.5.0, React 19.3.1, TypeScript 5.

The source baseline is the working transitional tree, not a pristine source
checkout. Before this conversion, `npm run build` generated all 48 routes.
Browser checks for `/index-5` through `/index-11` reported zero broken images,
GSAP loaded on each route, and zero `/foodies/` asset requests. The root route
reported 239 images, zero broken images, and GSAP loaded.

## Converted state and verification

- `/` and `/index-5` through `/index-11` render native React components from
  `src/components/home-variants/index-{5..11}/`; the root route shares variant 9.
- Runtime template reads, the seven source HTML files under `src/templates/`,
  and `html-react-parser` have been removed. No homepage route requests assets
  from a `foodies` directory.
- `public/assets/` remains required for shared CSS, images, fonts, and legacy
  animation scripts. The renamed original folder is not used by the app.
- Homepage text and content are currently static JSX. No API connection has
  been added; a typed API data model should be based on the eventual API
  contract rather than guessed now.
- `npm run build` succeeds and generates all 48 routes. `npm run lint` exits
  successfully with zero errors; Next.js `<img>` optimization warnings remain.
- Browser checks of all eight routes report zero broken images, GSAP loaded,
  and zero `foodies` URL requests.
- The dedicated `typescript_validate_runtime` tool was not exposed in this
  environment; verification used the repository build/lint commands and the
  integrated browser instead.

## Source behavior

The seven templates contained static homepage markup plus ordered scripts for
jQuery, GSAP/ScrollTrigger/ScrollSmoother, Swiper, WOW, and template-specific
interactions. They use shared template CSS and images. Before conversion, route
code read the HTML files at runtime, parsed them into React elements, rewrote
links and asset paths, and injected original scripts. The conversion preserves
the markup in native TSX and removes runtime HTML-template reads and parser
dependencies. API-driven content remains future work.

## Contract changes

| Contract | Source value | Target value | Why required | Alternatives considered | Validation evidence | Approval status |
|---|---|---|---|---|---|---|
| Homepage route paths | `/`, `/index-5` through `/index-11` | Preserved | Avoid breaking existing links | Redirect or rename routes | Build route table and browser route probes | preserved |
| Static asset URLs | `/assets/...` | Preserved | Existing CSS, images, fonts, and animation libraries live there | Copy assets into a new tree | Browser resource probes | preserved |
| Animation behavior | Existing ordered template scripts | Same visible behavior, initialized by Next Client Components | Preserve design/interaction parity | Replace with new animation implementation | Browser checks for animation initialization and route flow | preserved |
| Package commands | `dev`, `build`, `start`, `lint` | Preserved | User/developer contract | Rename scripts | Build, lint, and dev-server checks | preserved |
| Runtime floor | No `engines` declaration | No change | No runtime upgrade is required | Add an `engines` floor | Existing Node 22.13.0 environment only; no floor declared | preserved |
| HTML parser dependency | `html-react-parser` transitional dependency | Removed | Static JSX components must not parse HTML at runtime | Keep runtime parsing | Dependency graph and production build | approved change |

No CI, deployment, or repository consumer for the legacy HTML source was found
in the inspected project scope.
