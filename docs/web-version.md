# Web version

The same React app runs in Electron and in the browser. In the browser, the real
Go 1.25.5 compiler, vet and linker run as WebAssembly in a Web Worker, so learner
code never leaves the page and hosting is static files only.

## Run it

- `npm run dev:web`: http://localhost:1213
- `npm run build:web`, then `npm run preview:web`: http://localhost:1214, served from `dist/web`

The first run builds the Go toolchain into `src/web/public/go/` (not committed).
It needs Go on the build machine and downloads Go 1.25.5 if that is another version.
Learners need nothing installed.

## How it fits together

| Part | Desktop | Web |
| --- | --- | --- |
| `PlatformApi` (`src/renderer/src/types.ts`) | `src/preload` over IPC to `src/main` | `src/web/api.ts` |
| Run tests | `go test` in a temp folder | compile, vet, link in `src/web/toolchain/compiler.worker.ts`, run in `run.worker.ts` |
| Progress | `~/.go-dojo-progress.json` | IndexedDB `go-dojo`, key `progress` |
| Project files | `~/.go-dojo/workspaces/<id>` | IndexedDB, key `workspace:<id>` |
| Open folder, Cmd+R to reset | yes | hidden; Cmd+R reloads the page |

`scripts/build-go-web.mjs` builds the toolchain and precompiled standard library.
It adds `os.Pipe`, which Go's js port lacks and which tests use to capture output.

## Compatibility

Every reference solution was run natively (Go 1.25.5, macOS arm64) and in the browser:

| | Exercises (195) | Project steps (96) |
| --- | --- | --- |
| Pass on native Go | 172 | 84 |
| Pass in the browser | 172 | 84 |

Eight exercises were added after that comparison. All eight pass in the browser: 180 of 203 exercises, 84 of 96 steps.
The same 35 solutions fail in both, so those failures are content problems.
`conc_14_context_basic` fails at random on both (120 of 200 native runs), so a run may show one more failure.
To repeat the browser half: `npm run dev:web`, then open http://localhost:1213/compat.html.

## Alternatives considered

| Option | Runs, of what passes natively | Why not |
| --- | --- | --- |
| Yaegi interpreter | 140/172 exercises, 75/84 steps | fails on generics, `errors.As`, `context`, iterators and more |
| TinyGo | not measured | no documented in-browser compiler; `recover` unsupported on WebAssembly; `encoding/json` and `reflect` incomplete |
| Own server running `go test` | not measured; real Go | must sandbox strangers' code; ongoing cost and operations |
| Go Playground | not measured | third-party use needs the Go team's agreement |
| Judge0 cloud | not measured | from €27/month for 2,000 runs a day |

## Limits

- **Data races stay hidden.** WebAssembly runs on one thread. The mutex exercise with its locks
  removed failed 4 of 5 native runs and passed 5 of 5 in the browser. `-race` is not available.
- Projects with sub-packages, and third-party modules, are not supported. No current project uses sub-packages.
- Progress lives in one browser; there is no sync. The dashboard exports it to a file and imports it in
  another browser. Import also accepts the desktop app's `~/.go-dojo-progress.json`, without project files.
  Import replaces the progress and the projects that are in the file; it does not merge.
- The toolchain is 44 MB compressed in total. A first run downloads about 24 MB, then it is cached.
- On a phone the guide and the editor are separate tabs, and the skill tree is too small to read without zooming.
- The web version serves its own editor and fonts. The desktop app still loads the editor from jsDelivr.

## Browsers tested

| Browser | Result |
| --- | --- |
| Chromium | all exercises and project steps, desktop and phone width |
| Safari on iPhone (iOS 26.5 simulator) | all exercises and project steps; editor, tests and export used by hand |
| Safari on Mac, Firefox, Android | not tested |

## Deployment

`.github/workflows/web.yml` builds the site on every pull request and every push to the main branch, and
keeps it as the `go-dojo-web` artifact. On `master` it also deploys to https://lutif.github.io/go-dojo/.

1. Before the first deploy, set Settings > Pages > Source to "GitHub Actions". Without it the deploy job fails.
2. GitHub Pages has a soft limit of 100 GB a month, about 4,000 first visits. It ignores `dist/web/_headers`;
   the app keeps the Go files in its own browser cache, so they are not downloaded again.
3. To outgrow Pages, move `dist/web` to Cloudflare or Netlify, which read `_headers`.
4. Still to test: Firefox and Safari on a Mac.

`licenses.txt`, linked from the dashboard, holds the licences of Go and the bundled packages.
