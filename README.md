# The Curiosity Canvas — Learning Lab

A static, browser-based collection of interactive maths, science, logic and AI-literacy activities for children and families.

## How the site works

- `index.html` is the project catalogue and homepage.
- `projects.js` contains the site settings and the project registry used to render cards and filters.
- `projects/<project-folder>/index.html` contains an individual interactive activity and its parent guide.
- `assets/progress.js` stores completed steps and the last viewed step in the visitor's browser using local storage.
- `projects/_template/index.html` is the starting point for new projects.
- `scripts/validate-projects.js` checks the registry, project files and progress identifiers.

There is no account or server-side progress database. Progress remains in the browser on the device where the activity is used. Clearing browser data or switching devices may remove or hide saved progress.

## Run locally

From the repository root, start a local web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). A local server is recommended over opening files directly, especially for activities that load external libraries.

## Add a project

1. Copy `projects/_template/` to a new folder under `projects/`.
2. Set the page's `PROJECT.slug` to the same stable identifier used in the registry. Use a lowercase slug such as `shape-garden`.
3. Update the project title, subtitle, activity, parent-guide steps and print guide.
4. Add an entry to `window.PROJECTS` in `projects.js`. Set `slug`, `path`, and `thumb` to match the new folder and files. Keep `steps` equal to the number of parent-guide steps.
5. Run the validation script and test the activity on desktop and mobile.

Example registry entry:

```js
{
  slug: "shape-garden",
  title: "Shape Garden",
  grade: "All ages",
  subject: "Math",
  topic: "2D shapes",
  description: "Find and compare shapes in a garden.",
  path: "projects/shape-garden/index.html",
  thumb: "projects/shape-garden/thumb.svg",
  steps: 5,
  minutes: 20,
  tags: ["Shapes", "Explore", "Parent guide"]
}
```

## Validate project registration

Run:

```sh
node scripts/validate-projects.js
```

The validator checks that every registered project page exists, that the embedded project slug matches the registry (including the legacy `All ages-` alias still present in older pages), and that registered step counts match the page's guide data where it can be detected.

## Progress tracking

The homepage registry currently uses `grade2-...` identifiers while older project pages use `All ages-...`. The shared progress helper now normalises both forms to one canonical key and migrates older saved entries when possible. This means the homepage and project page can display the same progress without rewriting every existing project page.

Progress is local to the visitor's browser. It is not synchronised across devices and is not sent to a server.

## Before publishing changes

- Open the homepage and test search, subject filters and project cards.
- Open each project and test its main activity, parent-guide navigation and print view.
- Confirm that progress updates on both the project page and homepage.
- Test narrow mobile widths and keyboard navigation.
- Check external dependencies and provide a useful fallback if an activity cannot load.
- Avoid collecting children's personal information. Do not add child accounts, public profiles or chat without a careful privacy and safety review.

## Hosting

This is a static site and can be hosted by GitHub Pages, Netlify, Cloudflare Pages or another static host. Configure the host to publish the repository root, where `index.html` lives.
