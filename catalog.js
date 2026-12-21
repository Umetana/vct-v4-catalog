'use strict';
const creditRoles = {
  'preset-design': 'プリセット制作', 'image-generation': '画像生成', 'svg-code': 'SVG制作', editing: '調整'
};
const shortText = (value, max) => typeof value === 'string' && value.trim() && value.length <= max;
function showCredits(container, preset) {
  if (!Array.isArray(preset.credits)) return;
  const list = document.createElement('ul');
  for (const credit of preset.credits.slice(0, 8)) {
    if (!shortText(credit?.name, 80) || !Object.hasOwn(creditRoles, credit.role)) continue;
    const asset = credit.asset && Array.isArray(preset.assets) && preset.assets.find(a => a?.path === credit.asset);
    if (credit.asset !== undefined && !asset) continue;
    const row = document.createElement('li');
    row.textContent = creditRoles[credit.role] + ' · ' + credit.name +
      (asset && shortText(asset.name, 100) ? '（' + asset.name + '）' : '') +
      (shortText(credit.attribution, 240) ? ' — ' + credit.attribution : '') +
      (shortText(credit.license, 120) ? '（' + credit.license + '）' : '');
    if (shortText(credit.sourceUrl, 500) && /^https:\/\//i.test(credit.sourceUrl)) {
      try {
        const url = new URL(credit.sourceUrl);
        if (url.protocol === 'https:') {
          const link = document.createElement('a');
          link.href = url.href;
          link.textContent = '出典';
          row.append(' ', link);
        }
      } catch { /* 読み取れない出典URLは省略する。 */ }
    }
    list.append(row);
  }
  if (!list.children.length) return;
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '制作クレジット';
  details.append(summary, list);
  container.append(details);
}
async function showCatalog() {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw Error();
    const { presets, themeLabels } = await response.json();
    const labels = new Map(Object.entries(themeLabels ?? {}).slice(0, 100).filter(([id, label]) =>
      /^[a-z0-9-]{1,48}$/.test(id) && shortText(label, 48)));
    const theme = document.querySelector('#catalog-theme');
    const query = document.querySelector('#catalog-query');
    const normalize = value => value.normalize('NFKC').toLowerCase();
    const metadata = new Map();
    const regular = document.createDocumentFragment();
    const events = document.createDocumentFragment();
    const template = document.querySelector('#preset');
    for (const preset of presets) {
      const card = template.content.cloneNode(true);
      const article = card.querySelector('article');
      article.dataset.preset = preset.id;
      if (typeof preset.layout === 'string') article.dataset.layout = preset.layout;
      if (typeof preset.thumbnail === 'string' && /^thumbnails\/[a-z0-9-]+\.webp$/.test(preset.thumbnail)) {
        const image = document.createElement('img');
        image.alt = '';
        image.loading = 'lazy';
        image.onload = () => { image.classList.add('is-loaded'); };
        image.src = preset.thumbnail;
        card.querySelector('.preview').append(image);
      }
      card.querySelector('h3').textContent = preset.name;
      card.querySelector('.ai-badge').hidden = preset.aiAssets !== true;
      const eventLabel = card.querySelector('.event-label');
      const isEvent = typeof preset.event === 'string' && preset.event.trim();
      if (isEvent) {
        eventLabel.textContent = preset.event;
        eventLabel.hidden = false;
      }
      card.querySelector('.description').textContent = preset.description;
      card.querySelector('.version').textContent = '必要なV4の版 ' + preset.minVersion + ' 以降';
      card.querySelector('a[download]').href = preset.path;
      if (typeof preset.source?.name === 'string' && typeof preset.source.url === 'string' &&
          /^https:\/\//i.test(preset.source.url)) {
        const source = card.querySelector('.source');
        const link = source.querySelector('a');
        link.href = preset.source.url;
        link.textContent = preset.source.name;
        source.hidden = false;
      }
      if (Array.isArray(preset.assets) && preset.assets.length) {
        const assets = document.createElement('div');
        assets.className = 'asset-downloads';
        for (const asset of preset.assets) {
          const link = document.createElement('a');
          link.href = asset.path;
          link.download = '';
          link.textContent = asset.name + 'をダウンロード';
          assets.append(link);
        }
        card.querySelector('.detail').append(assets);
      }
      const themes = Array.isArray(preset.themes)
        ? [...new Set(preset.themes.slice(0, 3).filter(id => labels.has(id)))] : [];
      if (themes.length) {
        const tags = document.createElement('p');
        tags.className = 'version';
        tags.textContent = themes.map(id => labels.get(id)).join(' · ');
        card.querySelector('.detail').append(tags);
      }
      showCredits(card.querySelector('.detail'), preset);
      metadata.set(article, { themes, search: normalize([preset.name, preset.description, preset.event,
        ...themes.map(id => labels.get(id))].filter(v => typeof v === 'string').join(' ')) });
      (isEvent ? events : regular).append(card);
    }
    const regularGrid = document.querySelector('#presets');
    const eventGrid = document.querySelector('#events');
    regularGrid.replaceChildren(regular);
    eventGrid.replaceChildren(events);
    const filters = document.querySelector('.catalog-filters');
    const buttons = filters.querySelectorAll('[data-filter]');
    const empty = document.querySelector('#filter-empty');
    const usedThemes = new Set([...metadata.values()].flatMap(item => item.themes));
    for (const [id, label] of labels) if (usedThemes.has(id)) theme.add(new Option(label, id));
    function filter(active) {
      const selected = active.dataset.filter;
      for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
      for (const grid of [eventGrid, regularGrid]) {
        for (const card of grid.children) {
          const matches = selected === 'event' ? grid === eventGrid : selected === 'all' || card.dataset.layout === selected;
          const meta = metadata.get(card);
          card.hidden = !matches || (theme.value !== '' && !meta.themes.includes(theme.value)) ||
            !normalize(query.value.trim()).split(/\s+/).every(word => meta.search.includes(word));
        }
        grid.parentElement.hidden = !grid.querySelector('article:not([hidden])');
      }
      empty.hidden = !eventGrid.parentElement.hidden || !regularGrid.parentElement.hidden;
    }
    for (const button of buttons) button.onclick = () => filter(button);
    query.oninput = theme.onchange = () => filter(filters.querySelector('[aria-pressed="true"]'));
    document.querySelector('#catalog-discovery').hidden = false;
    filter(buttons[0]);
    filters.hidden = false;
    status.hidden = true;
  } catch {
    status.textContent = 'カタログを読み込めませんでした。ページを再読み込みしてください。';
  }
}
showCatalog();
