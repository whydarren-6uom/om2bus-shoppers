# Om2bus + Shoppers

成増のカレー屋 **Om2bus** と、東京をめぐるキッチンカー **Shoppers** の日英バイリンガルサイトです。

A bilingual fan-made website for **Om2bus**, a curry shop in Narimasu, and **Shoppers**, a kitchen car serving Tokyo.

[Website preview](https://whydarren-6uom.github.io/om2bus-shoppers/)

| Page | Content |
| --- | --- |
| [Home](index.html) | A short introduction and links to both pages |
| [Om2bus](om2bus.html) | Menu, hours, directions, Instagram and Uber Eats |
| [Shoppers](shoppers.html) | Weekday stops, map links and Instagram Stories for day-of changes |

## Preview locally

The site uses static HTML, CSS and JavaScript. From the repository root, run:

```sh
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). Use **JP** and **EN** to change language. An English page can also be opened directly with `?lang=en`.

## Updating the site

Edit the HTML file for the relevant page. Shared styles and language switching live in `site.css` and `site.js`. Update the map links on `shoppers.html` when regular stops change. For last-minute changes, the page directs visitors to Shoppers' Instagram Stories.

The GitHub Pages preview publishes from `main`. The intended custom domain is `om2bus.com`.

## Photo sources

The preview references the original image URLs and credits each source on the page. The photos remain with their respective rights holders.

- [Kitchen Car Gourmet Championship](https://kitchencar.jp/kitchencar/105/)
- [Narimasu Channel](https://www.narimasu.tokyo/?p=63937)
- [Om2bus on Demae-can](https://demae-can.com/shop/menu/3261795)
