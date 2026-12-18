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

const tokyoDay = new Intl.DateTimeFormat('en-US', {
  weekday: 'short',
  timeZone: 'Asia/Tokyo',
}).format(new Date());
const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(tokyoDay);
const todayRoute = document.querySelector('[data-day="' + weekday + '"]');
if (todayRoute) {
  todayRoute.classList.add('is-today');
  todayRoute.setAttribute('aria-current', 'date');
}
