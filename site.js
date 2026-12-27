const languageButtons = document.querySelectorAll('[data-language]');
const pageLinks = document.querySelectorAll('[data-page-link]');
const currentUrl = new URL(location.href);

function setLanguage(language) {
  document.documentElement.lang = language;
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  for (const link of pageLinks) {
    const target = new URL(link.getAttribute('href'), location.href);
    if (language === 'en') target.searchParams.set('lang', 'en');
    else target.searchParams.delete('lang');
    link.href = target.href;
  }
}

const language = currentUrl.searchParams.get('lang') === 'en' ? 'en' : 'ja';
setLanguage(language);
for (const button of languageButtons) {
  button.addEventListener('click', () => {
    const choice = button.dataset.language;
    setLanguage(choice);
    const url = new URL(location.href);
    if (choice === 'en') url.searchParams.set('lang', 'en');
    else url.searchParams.delete('lang');
    try {
      history.replaceState(null, '', url);
    } catch {
      // Language switching also works in local file previews.
    }
  });
}

if (document.body.classList.contains('page-home')) {
  const oldSections = new Map([
    ['#route', 'shoppers.html'], ['#menu', 'om2bus.html'],
    ['#food-title', 'om2bus.html'], ['#kitchen', 'om2bus.html'],
  ]);
  const page = oldSections.get(currentUrl.hash);
  if (page) location.replace(page + currentUrl.search + currentUrl.hash);
}

// Cabinet Office fallback: https://www8.cao.go.jp/chosei/shukujitsu/syukujitsu.csv
const holidays = {
  "2026-01-01": "元日",
  "2026-01-12": "成人の日",
  "2026-02-11": "建国記念の日",
  "2026-02-23": "天皇誕生日",
  "2026-03-20": "春分の日",
  "2026-04-29": "昭和の日",
  "2026-05-03": "憲法記念日",
  "2026-05-04": "みどりの日",
  "2026-05-05": "こどもの日",
  "2026-05-06": "休日",
  "2026-07-20": "海の日",
  "2026-08-11": "山の日",
  "2026-09-21": "敬老の日",
  "2026-09-22": "休日",
  "2026-09-23": "秋分の日",
  "2026-10-12": "スポーツの日",
  "2026-11-03": "文化の日",
  "2026-11-23": "勤労感謝の日",
  "2027-01-01": "元日",
  "2027-01-11": "成人の日",
  "2027-02-11": "建国記念の日",
  "2027-02-23": "天皇誕生日",
  "2027-03-21": "春分の日",
  "2027-03-22": "休日",
  "2027-04-29": "昭和の日",
  "2027-05-03": "憲法記念日",
  "2027-05-04": "みどりの日",
  "2027-05-05": "こどもの日",
  "2027-07-19": "海の日",
  "2027-08-11": "山の日",
  "2027-09-20": "敬老の日",
  "2027-09-23": "秋分の日",
  "2027-10-11": "スポーツの日",
  "2027-11-03": "文化の日",
  "2027-11-23": "勤労感謝の日"
};

const banner = document.querySelector('.holiday-banner');
if (banner) {
  const shop = document.querySelector('#hours-notice');
  const rows = document.querySelectorAll('.route[data-day]');
  const defaultCopy = [...banner.querySelectorAll('[lang]')].map(el => el.textContent);
  const tokyo = new Intl.DateTimeFormat('sv-SE', {timeZone: 'Asia/Tokyo'});
  const dateKey = date => date.toISOString().slice(0, 10);
  const closed = day => day >= '2026-12-28' && day <= '2027-01-03';
  const check = '2027-01-04';
  let lastDay;

  function notice(parent, ja, en) {
    const link = document.createElement('a');
    link.href = banner.href;
    link.className = 'holiday-note';
    for (const [lang, text] of [['ja', ja], ['en', en]]) {
      const span = document.createElement('span');
      span.lang = lang;
      span.textContent = text;
      link.append(span);
    }
    parent.append(link);
  }

  function update(today) {
    lastDay = today;
    // UTC arithmetic on Tokyo calendar dates, independent of the visitor's timezone.
    const start = Date.parse(today + 'T00:00:00Z');
    const dayAt = offset => dateKey(new Date(start + offset * 86400000));
    const weekday = new Date(start).getUTCDay();
    const winterNotice = today >= '2026-12-26' && today <= (shop ? check : '2027-01-03');
    let copy = defaultCopy;
    if (winterNotice) {
      const newYear = today >= '2027-01-01';
      const ja = newYear ? 'あけましておめでとうございます！' : 'よいお年を！';
      const en = newYear ? 'Happy New Year!' : 'Happy holidays!';
      copy = shop ? [
        ja + ' 年内は12月27日（日）まで、年始は1月5日（火）から営業します。',
        en + ' Our last day of the year is Sun, Dec 27. We reopen Tue, Jan 5.'
      ] : [
        ja + ' 12月28日〜1月3日はお休みです。年始の予定はInstagramストーリーズで。',
        en + ' Closed Dec 28–Jan 3. Check Instagram Stories for reopening updates.'
      ];
    } else if (!shop && today === check) {
      copy = ['本日1月4日の出店はInstagramストーリーズでご確認ください。',
        'Please check Instagram Stories for today’s stops.'];
    }
    banner.querySelectorAll('[lang]').forEach((el, i) => el.textContent = copy[i]);
    document.querySelectorAll('.holiday-note').forEach(el => el.remove());
    if (shop) {
      if (winterNotice) {
        notice(shop, '12月27日（日）年内最終営業日', 'Dec 27 · Last day of the year');
        notice(shop, '12月28日〜1月4日　年末年始休業', 'Dec 28–Jan 4 · Closed');
        notice(shop, '1月5日（火）営業再開', 'Jan 5 · We reopen');
      }
      for (let i = 0; i <= 7 - (weekday || 7); i++) {
        const day = dayAt(i);
        if (!holidays[day] || closed(day)) continue;
        const [, m, d] = day.split('-').map(Number);
        notice(shop, m+'月'+d+'日（'+holidays[day]+'）の営業時間はInstagramでご確認ください。',
          m+'/'+d+' · Public holiday. Check Instagram for hours.');
      }
    }
    // On weekends show the coming Monday's schedule.
    const monday = closed(today) ? 1 - (weekday || 7) : weekday === 6 ? 2 : 1 - weekday;
    for (const row of rows) {
      const day = dayAt(monday + Number(row.dataset.day) - 1);
      const current = day === today && !closed(day);
      row.classList.toggle('is-today', current);
      if (current) row.setAttribute('aria-current', 'date');
      else row.removeAttribute('aria-current');
      const venues = row.querySelector('.venues');
      const [, m, d] = day.split('-').map(Number);
      const label = m + '/' + d;
      if (closed(day)) {
        notice(venues, label + (holidays[day] ? '（'+holidays[day]+'）' : '') + ' 年末年始休業', label + ' · Closed for New Year');
      } else if (day === check && today <= check) {
        notice(venues, '1/4 出店はストーリーズでご確認ください', 'Jan 4 · Check Instagram Stories');
      } else if (holidays[day]) {
        notice(venues, label+'（'+holidays[day]+'）出店はストーリーズでご確認ください',
          label+' · Public holiday. Check Instagram Stories.');
      }
    }
  }

  function refresh() {
    const today = tokyo.format(new Date());
    if (today === lastDay) return;
    update(today);
    fetch('https://holidays-jp.github.io/api/v1/date.json', {referrerPolicy: 'no-referrer'})
      .then(response => {
        if (!response.ok) throw new Error('Holiday feed unavailable');
        return response.json();
      })
      .then(data => {
        for (const [key, name] of Object.entries(data)) {
          if (/^\d{4}-\d{2}-\d{2}$/.test(key) && typeof name === 'string' && name.length <= 32) {
            holidays[key] = name;
          }
        }
        update(lastDay);
      })
      .catch(() => { /* Keep the bundled calendar. */ });
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  document.addEventListener('visibilitychange', refresh);
  setInterval(refresh, 60000);
}
