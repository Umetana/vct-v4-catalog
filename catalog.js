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
      card.querySelector('h2').textContent = preset.name;
      card.querySelector('.description').textContent = preset.description;
      card.querySelector('.version').textContent = '必要なV4の版 ' + preset.minVersion + ' 以降';
      card.querySelector('a').href = preset.path;
      cards.append(card);
    }
    document.querySelector('#presets').replaceChildren(cards);
    status.hidden = true;
  } catch {
    status.textContent = 'カタログを読み込めませんでした。ページを再読み込みしてください。';
  }
}
showCatalog();
