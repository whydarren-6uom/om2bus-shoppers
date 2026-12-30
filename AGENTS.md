# Om2bus + Shoppers

Maintain https://om2bus.com/ as a small Japanese and English static site.
GitHub Pages serves the repository root on main. Treat all tracked files as public.
Keep credentials, private notes, and local preview files out of Git.

## Cloud handoff

- Work from the whydarren-6uom/om2bus-shoppers checkout. Check branch, status
  and current main before editing. Preserve unrelated work. Use the language
  of the request for progress reports. Website copy stays Japanese and English.
- Run `python3 tools/check.py` on arrival and after regenerating production.
  It checks tracked output and rebuilds the ignored preview offline.
- In Codex Cloud use private HTTP port 3000. After building, serve only the
  preview with `python3 -m http.server 3000 --bind 0.0.0.0 --directory work/preview`.
  Use the Cloud preview launcher if available. Check /, /om2bus.html and
  /shoppers.html. Rebuild after changes and reload the browser.
- For a requested release, verify GitHub Pages deployed the intended commit
  on main and compare the affected live pages and versioned assets with the
  build. If push is blocked, preserve the commit and report the blocker.
  No deployment tokens belong in this repository.

## Schedule updates

- Interpret relative dates in Asia/Tokyo. Regular hours and routes live in the
  templates. Put temporary overrides in site.js with explicit expiry dates.
  Change only the named brand. Keep its banner and hours or route notes aligned.
- A Japanese public holiday prompts an Instagram check. Mark a closure only
  when confirmed. Keep the offline calendar and the Holidays JP fetch.
  Link Om2bus to @om2bus and Shoppers to @shoppers_ny Stories.
- Winter 2026–27 only: Om2bus served through Dec 27 and closed Dec 28–Jan 4.
  Shoppers closed Dec 28–Jan 3 and referred visitors to Stories on Jan 4.
  Both returned to regular display Jan 5. Never repeat these dates annually.
- Test the day before, first and last day, and day after any exception in
  both languages. Verify a normal holiday and unavailable calendar feed too.

## Edit and verify

- Edit tools/templates/{index,om2bus,shoppers}.html.in for page content.
  Edit site.css and site.js directly. Root HTML, robots.txt and sitemap.xml
  are generated. Change tools/build.py for shared generation rules.
- Use Python 3.8+ with the standard library. No installation or network is
  needed to build. External photos and fonts need internet when viewing.
- Run `python3 tools/build.py` then `python3 -m http.server 3000 --bind 127.0.0.1 --directory work/preview`.
  Preview HTML contains noindex. Never copy preview pages to production.
- Run `python3 tools/sync_repo.py` to render production files, then
  `python3 tools/sync_repo.py --check` and `git diff --check`.
  Review the diff and commit templates and generated changes together.
- For visual edits check all three pages in Japanese and with ?lang=en at
  320px, 390px and desktop widths. Check line wrapping, tap targets, JP/EN
  switching across pages, and CSS arrows on external links. Avoid emoji arrows.
- Preserve CNAME and .nojekyll. Keep canonical URLs, social metadata, sitemap
  and robots.txt consistent. Home and Om2bus use the Om2bus Instagram icon.
  Shoppers uses its own. Keep three distinct 1200×630 share images.
- Follow the requested publication workflow. For a PR, explain that deployment
  follows merge to main. For an authorized release verify the Pages run and
  affected live URLs before reporting success. Report any checks you cannot run.

## Editorial and visual conventions

- Home introduces both brands briefly. Keep details on their respective pages.
  Use the names Om2bus and Shoppers in navigation. Keep the footer removed.
- Om2bus uses warm browns inspired by the shop. Preserve hours, directions,
  prominent Instagram and Uber Eats links. Keep the detailed menu lists removed.
- Shoppers uses the blue of the kitchen car. Use “kitchen car” and キッチンカー.
  Keep the Instagram Stories notice for day-of changes and cancellations.
- Pair natural Japanese with concise English. Preserve intentional Japanese
  breaks. Use real food photography with source credits. Avoid synthetic food,
  generic marketing copy and unverified prices or hours.
- Keep regular stops separate from one-off closures. Check both languages,
  weekday highlighting in Tokyo time, and map destinations after route changes.
  Monday has two stops. The first is Institute of Science Tokyo, Ookayama Campus.
  Project map links in weekday order are listed below. Update together
  with the template when permanent stops change.

| Day | Stop | Map |
| --- | --- | --- |
| Mon | 大岡山 | https://maps.app.goo.gl/h1XvczD7HL9ZzvMK7 |
| Mon | 原宿 | https://maps.app.goo.gl/1V198Dp5FsWwHUtj6 |
| Tue | 秋葉原 | https://maps.app.goo.gl/Q1WJCcawUJSCgGwA9 |
| Wed | 西新宿 | https://maps.app.goo.gl/KWmZ4EBCYKKkhmo56 |
| Thu | 東京国際フォーラム | https://maps.app.goo.gl/NMu9NVhk8TiZhBK67 |
| Fri | 恵比寿 | https://maps.app.goo.gl/ek4YHwtCLowbV5bZ9 |
