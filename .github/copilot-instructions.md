# Copilot instructions

## Project context

<!-- TODO:
- The requested photon-web-gallery title is **Photon Web Gallry**; the product documents use **Photon Web Gallery**. The intended domain is `https://photonphoto.app`. -->
- The repository currently contains product documentation only. [README.md](../README.md) describes the mission and proposed provenance approach; the [PRD](../.stitch/photon_web_gallery_product_requirements_document_prd.md) describes the intended product, routes, and phased roadmap, not implemented behavior. <!-- The PRD has been moved to .stitch for now and it's permanent home is to be determined. README is in a state of flux as well. -->

## Planned architecture

- Photon Web Gallery is the public web surface for photos captured by the Photon Photo Android app. The planned ingestion flow uses a single-use upload URL to send selected photos directly to Cloudflare Images; the photon-web-gallery is intended to run on Cloudflare. JPEG and PNG are initial formats; RAW and WebP are planned later.
- Public visitors browse the stream, creator profiles, photo details, and slideshows. Google OAuth-authenticated creators also manage their library, albums, favorites, and profile. The PRD specifies the routes for these experiences.
- Only validated Photon Photo captures should be public. Private photos belong to their authenticated owner: enforce visibility in search, photo access, and media delivery, not only in the UI. A missing or mismatched integrity check makes a photo private rather than deleting it.
- The README proposes capture-time SHA-256 metadata in EXIF and device-backed keys, but does not define a complete verification protocol. Treat provenance verification as design work; an EXIF hash alone does not prove authenticity or non-AI origin.

## Product constraints

- Preserve original files, EXIF metadata, and color profiles. Generate separate display renditions for progressive loading and blur-hash placeholders; do not automatically sharpen or adjust contrast. The product excludes ad trackers and algorithmic feed ranking.
- Photo information, including EXIF and location, is hidden by default and revealed through the detail view's information control. Visitors can search and sort public content; creators can also search their own private content.
- The roadmap starts with the desktop feed, profiles, detail view, and slideshow; mobile layouts follow, then direct cloud sync. Mobile supports one-column feed, two-column masonry, and three-column compact layouts. Slideshows use four-second transitions and arrow-key navigation.
- Target WCAG 2.1 AA and keyboard navigation. The PRD specifies a high-contrast dark theme with `#0B0F12` background and `#F1F5F9` text.

<!--VITE PLUS START-->

## Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->
