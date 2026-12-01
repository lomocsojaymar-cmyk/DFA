(() => {
  'use strict';
  const key = 'dfa-display-preferences';
  const root = document.documentElement;
  const dialog = document.querySelector('#display-dialog');
  const trigger = document.querySelector('#display-trigger');
  const sizeInputs = [...document.querySelectorAll('input[name="text-size"]')];
  const themeInputs = [...document.querySelectorAll('input[name="color-theme"]')];
  const contrastInput = document.querySelector('#high-contrast');
  const status = document.querySelector('#display-status');
  const themes = ['republic', 'islands', 'sunrise', 'night'];
  const defaults = { size: 'standard', contrast: false, theme: 'republic' };
  let preferences = { ...defaults };
  let persisted = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || 'null');
    if (saved && ['standard','large','largest'].includes(saved.size) && typeof saved.contrast === 'boolean') preferences = {size:saved.size,contrast:saved.contrast,theme:themes.includes(saved.theme) ? saved.theme : defaults.theme};
  } catch { persisted = false; }
  function apply() {
    root.dataset.textSize = preferences.size;
    root.dataset.theme = preferences.theme;
    themeInputs.forEach(input => {input.checked = input.value === preferences.theme;});
    if (preferences.contrast) root.dataset.contrast = 'high'; else delete root.dataset.contrast;
    sizeInputs.forEach(input => {input.checked = input.value === preferences.size;});
    contrastInput.checked = preferences.contrast;
  }
  function save(message) {
    apply();
    try { localStorage.setItem(key,JSON.stringify(preferences)); persisted = true; } catch { persisted = false; }
    status.textContent = `${message} ${persisted ? 'Saved on this device.' : 'Applied for this visit; device storage is unavailable.'}`;
  }
  trigger.addEventListener('click',() => {
    apply(); status.textContent = persisted ? 'Display preferences are saved only on this device.' : 'Display preferences apply for this visit.';
    dialog.showModal(); document.body.style.overflow = 'hidden';
    document.querySelector('#display-title').focus();
  });
  sizeInputs.forEach(input => input.addEventListener('change',() => { if (input.checked) {preferences.size = input.value; save('Text size updated.');} }));
  themeInputs.forEach(input => input.addEventListener('change',() => { if (input.checked && themes.includes(input.value)) { preferences.theme = input.value; save(`${input.value[0].toUpperCase() + input.value.slice(1)} theme selected.`); } }));
  contrastInput.addEventListener('change',() => {preferences.contrast = contrastInput.checked; save(`Higher contrast ${preferences.contrast ? 'enabled' : 'disabled'}.`);});
  document.querySelector('#reset-display').addEventListener('click',() => {preferences = {...defaults}; save('Default display restored.');});
  document.querySelectorAll('[data-close-display]').forEach(button => button.addEventListener('click',() => dialog.close()));
  dialog.addEventListener('close',() => {document.body.style.overflow = '';trigger.focus();});
  dialog.addEventListener('click',event => { if (event.target === dialog) {const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();} });
  apply();
})();
