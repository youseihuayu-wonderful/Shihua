# shihua Yu · Portfolio

Website: <https://shihua-yu-portfolio.vercel.app/>
Source: <https://github.com/youseihuayu-wonderful/Shihua>

A bilingual, black/gold portfolio built with Vite and native HTML, CSS and SVG. Each section owns one part of the story; unavailable media and production-stage instructions are omitted.

## Run

Requires Node.js `^20.19.0` or `>=22.12.0`.

```sh
npm ci
npm run dev
```

Development: `http://127.0.0.1:5178/`.

```sh
npm run build
npm run preview
```

Production preview: `http://127.0.0.1:4178/`. Output: `dist/`.

## Content ownership

Both languages are generated in `src/content.js`.

- `profile`: name, focus, portrait, university mark and original resume link.
- `projects`: Groundline’s workflow and scoped case count; OncoSeg’s measured segmentation results.
- `experience`: four roles, including robotics work and the open-source test-volume chart.
- `research`: two preprints, complete citations and compact method diagrams.
- `education`: degrees with their respective scholarship or Dean’s List recognition.
- `toolbox`: a single technology and spoken-language inventory.
- `contact`: email, public profiles, phone and location.

There is no second biography, results panel, robotics project, honor list or communication résumé. No skill ratings, fabricated benchmarks or unprovided media are displayed.

## Motion and accessibility

`site.js` observes `.reveal` and `[data-animate]`. `.is-visible` retains entrance state; `.is-in-view` controls visible animation. Off-screen and background animation pauses. Reduced-motion preferences show completed, readable graphics.

Language links retain the current hash and use native cross-document transitions where supported. Navigation, citations and the resume remain keyboard accessible.

## Evidence and assets

Figures and dates come from the supplied resume; honors were confirmed by the user. The 139/267 test counts are work-history results, not this website’s own test suite. Research remains labelled as preprints.

`public/assets/Shihua_Yu_Resume.pdf` is unchanged. The supplied portrait retains its facial features. The hero uses the requested [Northeastern wordmark](https://raw.githubusercontent.com/Griffin-OS/cai-qiaofeng-portfolio/main/assets/northeastern-hero.png).

## Publish

```sh
vercel deploy --prod --yes --project shihua-yu-portfolio --scope shihuasy-9907s-projects
```

`vercel.json` runs the Vite build and serves `dist/`. `.vercel` credentials/project binding are excluded from version control. The existing `personal_web` project is untouched.

`draft: true` preserves the existing `noindex` policy only; it does not restrict public access or display editing controls. Change it only when search indexing is desired.
