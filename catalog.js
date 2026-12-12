'use strict';
async function showCatalog() {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw Error();
    const { presets } = await response.json();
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
      (isEvent ? events : regular).append(card);
    }
    const regularGrid = document.querySelector('#presets');
    const eventGrid = document.querySelector('#events');
    regularGrid.replaceChildren(regular);
    eventGrid.replaceChildren(events);
    const filters = document.querySelector('.catalog-filters');
    const buttons = filters.querySelectorAll('[data-filter]');
    const empty = document.querySelector('#filter-empty');
    function filter(active) {
      const selected = active.dataset.filter;
      for (const button of buttons) button.setAttribute('aria-pressed', String(button === active));
      for (const grid of [eventGrid, regularGrid]) {
        for (const card of grid.children) {
          const matches = selected === 'event' ? grid === eventGrid : selected === 'all' || card.dataset.layout === selected;
          card.hidden = !matches;
        }
        grid.parentElement.hidden = !grid.querySelector('article:not([hidden])');
      }
      empty.hidden = !eventGrid.parentElement.hidden || !regularGrid.parentElement.hidden;
    }
    for (const button of buttons) button.onclick = () => filter(button);
    filter(buttons[0]);
    filters.hidden = false;
    status.hidden = true;
  } catch {
    status.textContent = 'カタログを読み込めませんでした。ページを再読み込みしてください。';
  }
}
showCatalog();
