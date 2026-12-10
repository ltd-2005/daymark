# Northlight Interiors

**Live site: https://ltd-2005.github.io/northlight/**

Website for Northlight, an interior design studio in Portland, Maine. Built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering).

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Deploy to GitHub Pages

1. Push this project to the `main` branch of a GitHub repository.
2. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. It sets the base path from the repository name, so links work at `https://<user>.github.io/<repo>/` and at `https://<user>.github.io/`.

For a custom domain, add `public/CNAME` with the domain, and set `SITE_URL` to it and `BASE_PATH` to `/` in the workflow.

## Adding photos

Every photo slot is the `Media` component (`src/components/Media.astro`). Each slot has a file name, numbered to match its prompt (the number is ignored when building), listed with its prompt in `docs/image-prompts.md`. Until a photo exists the slot draws a designed placeholder.

1. Generate the photos from `docs/image-prompts.md` and save each one under its numbered file name (for example `36-kitchen-toward-harbor-window.jpg`) in one folder.
2. Run `python3 tools/make-photos.py <that folder>`. It crops and sizes each photo for its slot (`tools/photo-slots.json`) and writes AVIF and WebP files to `public/photos/`: the largest size each original can give (never enlarged, quality 80+), 480 and 960 px steps for `srcset`, and a `manifest.json` that `Media.astro` reads. The generator's corner logo is cropped out (`LOGO_ZONE` in the script).
3. Build or push. The site serves AVIF with a WebP fallback, loads photos ahead of the scroll and fades each one in once it has decoded.

Small photos set inline in headings (the pills) use `PillImage` and a separate crop. Save the photo under the same base name and `make-photos.py` also writes a `<name>-pill` 600x400 crop for each name listed in `tools/pill-photos.json`. Without it the pill shows a tinted stand-in.

When you replace a photo that is already live, give the new file a new name (and update the slot) or returning visitors may see the cached one once.

## Editing content

- Projects: `src/data/projects.ts` (each entry becomes a case study page; `showcase` holds each project's history, before and after, style and story)
- Project page details (client, brief, numbers, rooms, timeline, specification, team and partners): `src/data/details.ts`. Rooms are listed in the same order as each project's images.
- Paragraphs marked `data-type` type themselves in as they scroll into view. Wrap a phrase in `**double asterisks**` in a project story (or use `<strong class="hl">` in a page) to set it bold in the highlight color.
- Team, services, process, materials, FAQs and journal posts: `src/data/content.ts`
- Studio name, address, phone and email: `src/data/site.ts`

## Notes

- Forms are visual only. They validate and show a confirmation but do not send anything. Connect a service such as Formspree to make them live.
- Motion respects `prefers-reduced-motion`. Light and dark themes follow the visitor's system setting and can be switched in the nav.
- No faces or portraits: photos with people show them far away or facing away, never blurred.
- Corner rule: 6 px panels and photos, 12 px buttons and chips; the arched window is the brand shape and keeps its curve.
- Motion: sections reveal in the manner of Halvard Studio. Heading lines rise from a mask, text fades up, photos wipe open from varying sides, hairlines draw and quotes slide in word by word. Selecting a photo that links to a project grows it into that project's header.
- Brand files: `public/favicon.svg` (the mark) and `public/brand/`.
