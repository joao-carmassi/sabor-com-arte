# Sabor com Arte

Restaurant in São Bento do Sapucaí, SP, known for flambéed trout, weekend buffet and a view of Pedra do Baú.

![Sabor com Arte screenshot](docs/screenshot.webp)

**Live:** <https://restaurantesaborcomarte.com.br>

## Features

- Browse the full menu, rendered from a PDF with PDF.js on the Cardápio page (`public/cardapio.pdf`)
- Order through WhatsApp with one-tap links from the navbar and the hero
- Read the blog with local dining guides and restaurant tips (MDX posts, linked from the footer)
- Find the restaurant on an embedded Google Maps map, plus a FAQ section
- Edit texts, lists and SEO in [Stacki](https://stacki.build) without touching components
- Search-friendly pages with JSON-LD structured data, sitemap and robots.txt

## Tech stack

- Astro 6 (static pages, React islands, content collections)
- React 19, Tailwind CSS 4, shadcn/ui on Radix UI
- GSAP and Framer Motion for animations
- MDX for blog posts, Inter and Cormorant Garamond fonts via Astro's font API
- Hosted on GitHub Pages, deployed by GitHub Actions

## Getting started

### Prerequisites

- Node.js 22.12.0 or newer

### Install

```sh
git clone https://github.com/joao-carmassi/sabor-com-arte.git
cd sabor-com-arte
npm install
npm run dev
```

Open http://localhost:4321 in your browser. `.env.local` is committed with the production values, so no setup is needed.

To check the production build locally:

```sh
npm run build
npm run preview
```

## Configuration

`.env.local` holds these variables (`.env.example` lists them empty). The build fails if any of them is empty, except `PUBLIC_EMAIL`: the e-mail card is hidden when it is empty.

| Variable | Purpose |
| :--- | :--- |
| `PUBLIC_BASE_PATH` | Public site URL, used for canonical links, sitemap and structured data |
| `PUBLIC_CARDAPIO_PDF_URL` | URL of the menu PDF shown on the Cardápio page (`/cardapio.pdf`) |
| `PUBLIC_ZAP_NUMBER` | WhatsApp number used by the order links (country code and area code, digits only) |
| `PUBLIC_PHONE_NUMBER` | Phone number shown on the site, with country code (`+55...`) |
| `PUBLIC_EMAIL` | Contact e-mail shown on the site (optional) |

## Editing content

Site content lives in `src/conteudo/` as JSON files with Portuguese names, validated by `src/content.config.ts` (each field has a comment explaining it). Texts that appear once (section titles and paragraphs) are written in the `.astro` files and can be edited by clicking them in Stacki.

| Path | What it changes |
| :--- | :--- |
| `geral/empresa.json` | Name, address, opening hours, map, rating and social links |
| `geral/menu-e-rodape.json` | Navbar and footer links (`mostrarNoTopo: false` keeps a link in the footer only) and button labels |
| `inicio/*.json` | Home page lists: highlights, amenities, events, FAQ and testimonials |
| `blog/artigos/*.mdx` | Blog posts (title, summary, category, date, keywords, FAQ and text) |
| `blog/vantagens.json` | Checklist in the box at the end of each blog post |
| `seo/*.json` | Title, description and share texts of the home, Cardápio and Blog pages |

Blog posts are the `artigos` collection: one `.mdx` file per post in `src/conteudo/blog/artigos/`. The file name is the URL (`farofa-de-pinhao.mdx` is served at `/blog/farofa-de-pinhao`), and a post shows on the live site only with `publicado: true`.

To update the menu, replace `public/cardapio.pdf` with the new file, keeping the name. Keep it small (the current one is about 5 MB), since visitors download it.

## Deployment

Every push to `main` runs `.github/workflows/jekyll-gh-pages.yml`, which builds the site with `withastro/action` and publishes it to GitHub Pages. The custom domain `restaurantesaborcomarte.com.br` is set in the repository's Pages settings, with HTTPS enforced. `www` redirects to the root domain.

## License

No license specified.

---
Made by [João Carmassi](https://github.com/joao-carmassi)
