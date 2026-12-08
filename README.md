# Daymark Interiors

Website for Daymark, an interior design studio in Portland, Maine. Built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.darkroom.engineering).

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

## Replacing placeholder images

Every image slot is the `Media` component (`src/components/Media.astro`). Without a `src` it draws a placeholder and prints what photo belongs there. To use a real photo, put it in `public/images/` and pass `src`:

```astro
<Media tone="oak" label="Kitchen toward harbor window" src={url('/images/bayview-kitchen.jpg')} ratio="4/5" />
```

## Editing content

- Projects: `src/data/projects.ts` (each entry becomes a case study page)
- Team, services, process, materials, FAQs and journal posts: `src/data/content.ts`
- Studio name, address, phone and email: `src/data/site.ts`

## Notes

- Forms are visual only. They validate and show a confirmation but do not send anything. Connect a service such as Formspree to make them live.
- Motion respects `prefers-reduced-motion`. Light and dark themes follow the visitor's system setting and can be switched in the nav.
- Brand files: `public/favicon.svg` (the mark) and `public/brand/`.
