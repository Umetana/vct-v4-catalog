'use strict';
async function showCatalog() {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('./catalog.json');
    if (!response.ok) throw Error();
    const { presets } = await response.json();
    const cards = document.createDocumentFragment();
    const template = document.querySelector('#preset');
    for (const preset of presets) {
      const card = template.content.cloneNode(true);
      card.querySelector('article').dataset.preset = preset.id;
      if (typeof preset.thumbnail === 'string' && /^thumbnails\/[a-z0-9-]+\.webp$/.test(preset.thumbnail)) {
        const image = document.createElement('img');
        image.alt = '';
        image.loading = 'lazy';
        image.onload = () => { image.classList.add('is-loaded'); };
        image.src = preset.thumbnail;
        card.querySelector('.preview').append(image);
      }
      card.querySelector('h2').textContent = preset.name;
      card.querySelector('.ai-badge').hidden = preset.aiAssets !== true;
      card.querySelector('.description').textContent = preset.description;
      card.querySelector('.version').textContent = '必要なV4の版 ' + preset.minVersion + ' 以降';
      card.querySelector('a').href = preset.path;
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
      cards.append(card);
    }
    document.querySelector('#presets').replaceChildren(cards);
    status.hidden = true;
  } catch {
    status.textContent = 'カタログを読み込めませんでした。ページを再読み込みしてください。';
  }
}
showCatalog();
