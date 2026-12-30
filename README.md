# Om2bus + Shoppers

成増のカレー屋 **Om2bus** と、東京をめぐるキッチンカー **Shoppers** の日英バイリンガルサイトです。

A bilingual fan-made website for **Om2bus**, a curry shop in Narimasu, and **Shoppers**, a kitchen car serving Tokyo.

[Website](https://om2bus.com/)

| Page | Content |
| --- | --- |
| [Home](index.html) | A short introduction and links to both pages |
| [Om2bus](om2bus.html) | Menu, hours, directions, Instagram and Uber Eats |
| [Shoppers](shoppers.html) | Weekday stops, map links and Instagram Stories for day-of changes |

## Preview locally

The site uses static HTML, CSS and JavaScript. From the repository root, run:

```sh
python3 tools/check.py
python3 -m http.server 3000 --bind 127.0.0.1 --directory work/preview
```

Open [localhost:3000](http://localhost:3000/). Use **JP** and **EN** to change language. An English page can also be opened directly with `?lang=en`.

## Codex Cloud

Use the private om2bus-shoppers environment with the main branch. Run the
offline check above from the repository root. In Cloud only, replace
`127.0.0.1` with `0.0.0.0` to use the configured HTTP preview on port 3000.
Serve only work/preview. See [AGENTS.md](AGENTS.md) for schedule changes,
mobile testing and release checks.
`tools/check.py` does not modify production pages.

## Updating the site

Use Python 3.8+ with no third-party dependencies. Edit the relevant `tools/templates/*.html.in` file. Shared styles and language switching live in `site.css` and `site.js`. Update the map links in `tools/templates/shoppers.html.in` when regular stops change. For last-minute changes, the page directs visitors to Shoppers' Instagram Stories.

Run `python3 tools/sync_repo.py` to regenerate production HTML, sitemap and robots.txt. Verify with `python3 tools/sync_repo.py --check`. Commit source and output together. See [AGENTS.md](AGENTS.md) for release checks.

GitHub Pages publishes the site from `main` at `om2bus.com`.

## Photo sources

The site references the original image URLs and credits each source on the page. The photos remain with their respective rights holders.

- [Kitchen Car Gourmet Championship](https://kitchencar.jp/kitchencar/105/)
- [Narimasu Channel](https://www.narimasu.tokyo/?p=63937)
- [Om2bus on Demae-can](https://demae-can.com/shop/menu/3261795)

## Holiday notices

Both brand pages fetch the [Holidays JP calendar](https://holidays-jp.github.io/api/v1/date.json) on page load and Tokyo date changes. A bundled [Cabinet Office calendar](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html) in site.js covers 2026–2027 offline. Public holidays prompt visitors to check Instagram. Only confirmed closures should override the regular schedule. For winter 2026–2027, Om2bus opens through December 27 and reopens January 5. Shoppers has a separate January 4 Instagram notice.
