# Improved Megaminx Patterns

A collection of **334 Megaminx patterns**, revisited one by one to find shorter
algorithms. The catalogue compares each result with the previously published
algorithm and includes an interactive Alpha Twizzle preview, a personal best,
and a personal FTM-optimised solution.

The pattern collection and previously published algorithms are sourced from
Walter Randelshofer's **[Pretty Patterns for the Megaminx](https://www.randelshofer.ch/rubik/megaminx/)**
catalogue. This project adds the new personal solutions, comparisons, searchable
interface, and Alpha Twizzle integration.

**[Open the interactive Megaminx Patterns catalogue](https://ananasclassic.github.io/improved_megaminx_patterns/)**

## Results

| | Result |
| --- | ---: |
| Patterns improved | **232 / 334 (69.5%)** |
| Patterns tied | 83 / 334 (24.9%) |
| Patterns longer than the reference | 19 / 334 (5.7%) |
| Total catalogue length | **10,250 → 8,109 BTM** |
| Net moves saved | **2,141 BTM (20.9%)** |
| Median saving among improved patterns | **7 BTM** |
| Average saving among improved patterns | **9.7 BTM** |

The 232 shorter algorithms save 2,243 moves. The 19 longer algorithms add
102 moves, bringing the net saving to 2,141 moves across the catalogue.

### Improvement histogram

The table groups the 232 improvements by the number of BTM moves saved.

```text
Moves saved   Patterns
 1–2          █████████                29
 3–5          ████████████████         51
 6–10         ████████████████████████ 77
11–20         ███████████████          47
21+           █████████                28
```

### Highlights

- [**Superflip**](https://ananasclassic.github.io/improved_megaminx_patterns/?pattern=U300.01)
  (`U300.01`) drops from **49 to 42 BTM**. Two more algorithms solve it in
  **46 FTM** or **51 QTM**. All three flip every edge in place and leave
  the corners solved.
- **4 Propellers** (`N500.03` and `N500.04`) drops from **58 to 22 BTM**,
  the largest saving at 36 moves.
- **12 Chessboards** (`A840.07`) drops from **69 to 34 BTM**.
- **Superfliptwist** (`V500.01`) drops from **76 to 42 BTM**.
- **2 Stars** (`A850.01`) takes exactly half as many moves, **17 instead of 34**.
- 52 of the 62 Simple Patterns were improved (**83.9%**).
- For 95 patterns, the personal best and the FTM-focused solution are the same
  algorithm after whitespace normalisation.

### Improving algorithms that were already short

Of the 104 published solutions that were **20 BTM or shorter**, 33 were
improved (31.7%), saving 70 moves across that subset.

| Pattern | Code | Previous | New | Saving |
| --- | --- | ---: | ---: | ---: |
| 3 Bricks (cw / ccw) | `N600.01–02` | 11 BTM | **10 BTM** | 1 |
| 5 Ties (±144°) | `I680.03–04` | 16 BTM | **14 BTM** | 2 |
| 5 C's (±144°) | `A430.03–04` | 18 BTM | **14 BTM** | 4 |
| Color Windmill | `N480.03–04` | 18 BTM | **15 BTM** | 3 |
| Equator Bricks (±144°) | `I630.03–04`, `I630.07–08` | 20 BTM | **17 BTM** | 3 |

The two 10-move Bricks solutions are especially notable: their previous
algorithms were only 11 BTM, leaving very little obvious room for improvement.

The statistics above are calculated from `public/patterns.json`. “Improved”
means that `new_solution_length` is lower than `old_solution_length`; aggregate
figures use the BTM lengths stored in those fields.

### How the algorithms were shortened

We searched for Superflip separately in each metric. In FTM a face turn of
either 72° or 144° counts as one move. In QTM a 144° turn counts as two
72° turns. BTM also allows an inner-layer turn as one move.

| Superflip solution | Beam width | Forward moves | Reverse moves |
| --- | ---: | ---: | ---: |
| 42 BTM | 2²⁷ | 37 | 5 |
| 46 FTM | 2²⁸ | 41 | 5 |
| 51 QTM | 2²⁸ | 45 | 6 |

Local optimisation removed two inner-layer turns from the 42 BTM solution
without increasing its length.

For the full catalogue, we split inner-layer moves into opposite face turns,
commuted independent turns, combined powers modulo five and paired compatible
turns again. We also tested replacements at separated positions, looked up
equivalent subsequences across rotations, reflections and inverses, and
joined trajectories with short bridges. The [CayleyPy 4×4×4 write-up by
zoli801](https://github.com/zoli801/cayley444-46296-solution/blob/main/README_RU.md)
inspired the bridge and local search passes.

We also checked longer windows against the catalogue of earlier solutions,
allowing two extra turns at the ends and checking three extra turns on a
smaller sample. We ran beam search in both directions on 2,011 distinct
windows of 15 to 30 turns using a beam width of 8,192. This included all 865
distinct 24-turn windows after accounting for symmetries and inverses.
Each replacement was checked on the complete pattern before publication.

For the 23 patterns that still took more moves than the reference, we
searched 246 of those windows again in both directions with a beam width
of 262,144. Three overlapping windows of 18 or 20 moves yielded the same
one-move saving across four patterns. `I720.01` and `I720.02` now take 21
moves each, and `I760.01` and `I760.02` take 20 each. All four match the
reference lengths using face turns alone.

Among equally short BTM solutions, we prefer fewer inner-layer turns. Each
candidate must reproduce the visible pattern. These are personal bests with
no claim of global optimality.

## Explore the catalogue

Each pattern page provides the old published algorithm alongside the new
solutions, a live 3D Megaminx, direct Alpha Twizzle editor links, search, and
navigation through the complete collection. Individual patterns can be linked
with a query such as `?pattern=A200.01`.

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local URL in the terminal. A production build is created with:

```bash
npm run build
npm run preview
```

The generated `dist/` directory uses relative asset URLs, so it can be deployed
at a domain root or a subdirectory such as a GitHub Pages project site.

## Free hosting with GitHub Pages

The repository includes `.github/workflows/deploy-pages.yml`, which tests,
builds, and publishes the site after every push to `main`.

1. Create a new **public** repository on GitHub.
2. Unpack this project and push all files to the repository's `main` branch.
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment → Source**, select **GitHub Actions**.
5. Open the **Actions** tab and wait for “Deploy to GitHub Pages” to finish.

GitHub will show the public URL in the completed deployment and under
**Settings → Pages**. A custom domain can be attached there later.

If you do not want to use Git, run `npm run build` and upload the contents of
`dist/` to a static host such as Netlify or Cloudflare Pages.

## Data

The pattern names, catalogue structure, and previously published solutions were
collected from Walter Randelshofer's
**[Pretty Patterns for the Megaminx](https://www.randelshofer.ch/rubik/megaminx/)**.
The complete enriched collection is available as a machine-readable JSON dataset:
**[`public/patterns.json`](public/patterns.json)**. It contains all 334 patterns
and can be viewed directly, downloaded, or reused in other Megaminx tools.

Each record includes:

- the pattern name and unique catalogue code;
- the previous published algorithm, length, author, and publication date;
- the new personal-best algorithm and its BTM length;
- a separate FTM-focused solution and length;
- ready-to-open Alpha Twizzle links for all solution variants;
- a Twizzle-compatible version of the legacy published algorithm used by the
  interactive preview.

Superflip also includes `minimal_qtm_solution`, its raw moves, length and
Twizzle link. The QTM fields are optional for other patterns.

The website loads this JSON file directly, so the interface and the downloadable
dataset always describe the same collection. The original input data is kept in
**[`data/patterns-source.json`](data/patterns-source.json)** for provenance.

The `code` field controls navigation: its first letter identifies the section
and its first four characters identify the pattern group. Individual pages are
linkable with the `?pattern=A200.01` URL parameter.

If `new_solution` and `minimal_ftm_solution` are identical after whitespace is
normalised, the interface displays one combined personal-solution block.

The original Randelshofer algorithms use a legacy notation that Alpha Twizzle
cannot always parse. `npm run refresh-data` rebuilds `public/patterns.json` from
the source JSON and enriches each record with the Twizzle-compatible preview
algorithm published on its matching Randelshofer page.

## Checks

```bash
npm test
```

The tests verify catalogue integrity, Twizzle links, comparison states, and all
1,003 Megaminx algorithms. They also check that each personal algorithm
reproduces the published pattern, including corner and edge orientations
and centre positions. Centre rotations are invisible on a standard Megaminx.
Whole-puzzle rotations do not count as moves.
