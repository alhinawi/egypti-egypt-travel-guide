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
export function sourceLabel(url: string): string {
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
    if (host === suffix || host.endsWith('.' + suffix)) return name;
  }
  return host;
}
