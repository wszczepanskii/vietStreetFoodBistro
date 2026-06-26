# Viet Street Food Bistro

Premium marketing website for **Viet Street Food Bistro** — authentic Vietnamese street food restaurant in Warsaw's Saska Kępa district.

## Tech Stack

- React 19 (functional components + hooks)
- Vite 8
- Tailwind CSS 4
- GitHub Pages deployment via GitHub Actions

## Development

```bash
npm install
npm run dev
```

## Build

```bash
# Local preview build
npm run build

# GitHub Pages build (base path matches repository name)
GITHUB_PAGES=true GITHUB_REPOSITORY_NAME=vietStreetFoodBistro npm run build:pages
```

## Deployment

1. Push this repository to GitHub
2. Go to **Settings → Pages → Build and deployment**
3. Set source to **GitHub Actions**
4. Push to `main` or `master` — the workflow in `.github/workflows/deploy.yml` handles the rest

> **Note:** For local Pages builds, set `GITHUB_REPOSITORY_NAME` to your GitHub repo name (e.g. `vietStreetFoodBistro`). CI sets this automatically from `github.event.repository.name`.

## Restaurant Info

- **Address:** ul. Królowej Aldony 5/2, 03-928 Warszawa (Saska Kępa)
- **Hours:** Mon–Sun 12:00–21:00
- **Phone:** +48 512 512 654
- **Website:** [vietstreetfood.pl](https://vietstreetfood.pl/)
- **Instagram:** [@vietstreetfoodpl](https://www.instagram.com/vietstreetfoodpl/)
