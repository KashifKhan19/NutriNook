# NutriNook

Blog about cooking, fitness, technology and everyday life. It is a static site built with Astro, with 32 posts written in Markdown.

**Live site:** https://nutri-nook.vercel.app

![Home page](docs/screenshots/home.png)

## Features

- Posts in four categories, with a table of contents on each one
- Search that runs in the browser from a JSON index made at build time
- Dark and light mode, saved between visits
- Sitemap, canonical links, Open Graph tags and structured data on every page

| All posts | A post |
|---|---|
| ![Blog](docs/screenshots/blog.png) | ![Post](docs/screenshots/post.png) |

## Built with

Astro, Tailwind CSS and Markdown content collections. Hosted on Vercel.

## Running it

You need Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # static files in dist/
npm run preview    # check the build locally
```

## Adding a post

Create a Markdown file in `src/content/posts/`. The header fields are checked against `src/content/config.ts` when the site builds:

| Field | Notes |
|---|---|
| `title`, `description`, `date`, `author` | Shown on the page and in search results |
| `category`, `categorySlug` | The slug is `cooking`, `fitness`, `tech` or `lifestyle` |
| `tags`, `readingTime` | |
| `hero`, `alt` | Main image and its description |

The home page, blog list, category page and search index pick up the new post on the next build.

## Setting up your own copy

- Change `site` in `astro.config.mjs` to your domain. The sitemap and canonical links use it.
- The contact form posts to Formspree. Put your form ID in `src/pages/contact.astro`.
- Replace the analytics, AdSense and Search Console IDs in `src/layouts/BaseLayout.astro`.
