# 100% Juice

Source for [100percent-juice.com](https://100percent-juice.com): stickers, a few side projects, and a donate page.

It's a static site with no build step. Everything served lives in `docs/` and is published with GitHub Pages.

## Running locally

```bash
cd docs
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Layout

```
docs/
  index.html          Home
  products.html       Sticker grid, cart and checkout
  projects.html       Projects (currently Places I've Pooped)
  donate.html         Venmo QR
  rename.html         Unlisted tool for editing sticker names
  css/style.css       All styles
  js/app.js           Nav, cart and checkout
  js/products-data.js Sticker catalog
  js/projects.js      Projects page screen picker
  js/rename.js        Logic for rename.html
  img/                Banner, product images, project screenshots
```

## Stickers

The catalog lives in `docs/js/products-data.js`. Each sticker has a name, a short caption, a size, a price and an image at `img/products/<uuid>.png`. Sizes show on the product card and in the cart, so they don't need to be in the name.

To edit names and captions with the images in front of you, open `rename.html` (it isn't linked from the nav). It generates a new `products-data.js` to paste over the old one.

Orders aren't sent anywhere yet; checkout stores them in the browser.

## Theme

Dark vaporwave. The colors are CSS variables at the top of `css/style.css`:

| Variable      | Value     | Used for                       |
| ------------- | --------- | ------------------------------ |
| `--bg`        | `#0d0221` | Page background                |
| `--text`      | `#f0f0f5` | Body text                      |
| `--pink`      | `#ff2bd6` | Primary accent, buttons        |
| `--pink-soft` | `#ff71ce` | Headings, hover glow           |
| `--cyan`      | `#01cdfe` | Links, borders                 |
| `--purple`    | `#b967ff` | Gradients, card borders        |
| `--yellow`    | `#f5d300` | Badges, totals                 |

Neon colors stay off body text so it remains readable.

## Deployment

GitHub Pages serves `main:/docs` at the custom domain in `docs/CNAME`. Pushing to `main` deploys.
