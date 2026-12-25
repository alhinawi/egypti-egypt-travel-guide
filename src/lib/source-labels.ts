const publisherNames: [string, string][] = [
  ['sis.gov.eg', 'State Information Service'],
  ['ahram.org.eg', 'Al-Ahram'],
  ['nodc.noaa.gov', 'NOAA NODC'],
  ['experienceegypt.eg', 'Experience Egypt'],
  ['fondazioneslowfood.com', 'Slow Food Foundation'],
  ['citypopulation.de', 'City Population'],
  ['whc.unesco.org', 'UNESCO World Heritage Centre'],
  ['ich.unesco.org', 'UNESCO Intangible Cultural Heritage'],
  ['gov.uk', 'GOV.UK travel advice'],
  ['almasryalyoum.com', 'Al-Masry Al-Youm'],
  ['elwatannews.com', 'El Watan News'],
  ['cairo24.com', 'Cairo 24'],
  ['middleeasteye.net', 'Middle East Eye'],
  ['dakahliya.gov.eg', 'Dakahliya Governorate'],
  ['tourism.minya.gov.eg', 'Minya tourism'],
];

/**
 * A readable label derived only from the URL itself.
 *
 * For Wikipedia the article path is the title, so it is used as the label.
 * For publishers whose name is stated by the domain, the publisher name is used.
 * Everything else falls back to the bare hostname: a guessed title is worse than
 * a domain, so nothing here infers a headline from a path it does not recognise.
 */
export function sourceLabel(url: string, lang: string = 'en'): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  const host = parsed.hostname.replace(/^www\./, '');
  if (/(^|\.)wikipedia\.org$/.test(host) && parsed.pathname.startsWith('/wiki/')) {
    let title = parsed.pathname.slice('/wiki/'.length);
    try {
      title = decodeURIComponent(title);
    } catch {
      // keep the raw path segment when it is not valid percent-encoding
    }
    title = title.replace(/_/g, ' ').trim();
    if (!title) return 'Wikipedia';
    // File:, Special:, Talk: and other namespaces are not article titles.
    if (title.includes(':')) return 'Wikipedia';
    return title + ' \u00b7 Wikipedia';
  }
  for (const [suffix, name] of publisherNames) {
    if (host === suffix || host.endsWith('.' + suffix)) {
      const descriptor = pathDescriptor(parsed, lang);
      return (descriptor ? name + ': ' + descriptor : name) + foreignLanguageMark(parsed, lang, url);
    }
  }
  return host + foreignLanguageMark(parsed, lang, url);
}


/** Arabic names for the place slugs used in Experience Egypt URLs. */
const cityNames: Record<string, string> = {
  luxor: 'الأقصر',
  alexandria: 'الإسكندرية',
  dahab: 'دهب',
  hurghada: 'الغردقة',
  'sharm-al-sheikh': 'شرم الشيخ',
  'charm-el-cheikh': 'شرم الشيخ',
  'cairo-giza': 'القاهرة والجيزة',
  'cairo-e-giza': 'القاهرة والجيزة',
  'aswan-abu-simbel': 'أسوان وأبو سمبل',
  'el-gouna': 'الجونة',
  'marsa-alam-': 'مرسى علم',
  'marsa-alam': 'مرسى علم',
  'oasis-de-bahariya': 'الواحات البحرية',
  'the-red-sea': 'البحر الأحمر',
  'the-luxor-museum': 'متحف الأقصر',
  'the-oasis': 'الواحة',
};

const languageNames: Record<string, string> = { en: 'إنجليزي', it: 'إيطالي', fr: 'فرنسي', de: 'ألماني', es: 'إسباني' };

/** The Arabic page for a source that has one, so an Arabic block does not send readers to English. */
export function localizedSourceUrl(url: string, lang: string): string {
  if (lang !== 'ar') return url;
  if (url === 'https://www.experienceegypt.eg/en/home/culture') return 'https://www.experienceegypt.eg/ar/home/culture';
  return url;
}

/** A label that tells two links from the same publisher apart, and marks a foreign-language page. */
function pathDescriptor(parsed: URL, lang: string): string {
  const all = parsed.pathname.split('/').filter(Boolean);
  const seg = languageNames[all[0]] ? all.slice(1) : all;
  const ar = lang === 'ar';
  if (/^\/files\/.+\.pdf$/i.test(parsed.pathname)) {
    const rawStem = seg[seg.length - 1].replace(/\.pdf$/i, '').split('-')[0];
    const stem = rawStem.toLowerCase();
    const name = cityNames[stem];
    if (ar) return name ? `ملف ${name} (PDF)` : 'ملف PDF';
    const english = rawStem.charAt(0).toUpperCase() + rawStem.slice(1).toLowerCase();
    return `${english} file (PDF)`;
  }
  const englishOf = (slug: string) => slug.replace(/-+$/, '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  if (seg[0] === 'city' && seg[2]) {
    const name = cityNames[seg[2]];
    if (ar) return name ? `صفحة ${name}` : 'صفحة مدينة';
    return `${englishOf(seg[2])} page`;
  }
  if (seg[0] === 'region' && seg[2]) {
    const name = cityNames[seg[2]];
    if (ar) return name ? `صفحة إقليم ${name}` : 'صفحة إقليم';
    return `${englishOf(seg[2])} region page`;
  }
  if (seg[0] === 'attraction-details') return ar ? 'صفحة معلم' : 'attraction page';
  if (seg[0] === 'home' && seg[1] === 'culture') return ar ? 'صفحة الثقافة' : 'culture page';
  if (seg[0] === 'usefulinfo') return ar ? 'معلومات السفر' : 'travel information';
  return '';
}

function foreignLanguageMark(parsed: URL, lang: string, original: string): string {
  if (lang !== 'ar') return '';
  if (localizedSourceUrl(original, 'ar') !== original) return '';
  const seg = parsed.pathname.split('/').filter(Boolean);
  const code = seg[0];
  if (!code || code === 'ar') return '';
  const name = languageNames[code];
  return name ? ` (${name})` : '';
}
