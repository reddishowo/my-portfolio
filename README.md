# my-portfolio

Personal portfolio of **Farriel Arrianta** — Software Engineer, Malang, Indonesia.

Built with [Astro](https://astro.build) + Tailwind CSS. Zero framework JavaScript — only the theme toggle, a subtle scroll reveal, and the contact form ship any script at all.

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Start the dev server at `localhost:4321`   |
| `npm run build`   | Build the production site to `./dist/`     |
| `npm run preview` | Preview the production build locally       |
| `npm run check`   | Run Astro + TypeScript diagnostics         |

## Structure

- `src/data/site.ts` — all content (identity, disciplines, projects, timeline, links). Edit this file to update the site.
- `src/components/` — one Astro component per section.
- `src/styles/global.css` — two-theme design tokens (Light + Dark) and all styling.

## Contact email (optional)

Create a `.env` file with `PUBLIC_CONTACT_EMAIL=you@example.com` to enable the email-draft flow in the contact form. Without it, the form falls back to opening LinkedIn.

## Theme

Exactly two themes — Light and Dark — remembered via `localStorage` under the key `portfolio-theme`. Default on first visit: Light.
