const applicationTypes = {
  new: { title: 'Your first passport', short: 'First passport', summary: ['Review the adult new-application requirements', 'Prepare your identity and supporting documents', 'Book your visit through the official DFA system'], items: ['Read the complete DFA requirements for a new adult application.', 'Gather the identity and civil registry documents specified by DFA.', 'Check whether your circumstances require additional supporting documents.', 'Have access to your email for appointment instructions.', 'Review your details carefully before submitting on the DFA website.'] },
  renew: { title: 'Renew your passport', short: 'Renewal', summary: ['Check the renewal rules for your passport type', 'Prepare your current passport and documents', 'Review any name or personal-detail changes'], items: ['Read the DFA renewal requirements for your current passport type.', 'Prepare your current passport and the copies required by DFA.', 'Check additional requirements if personal details have changed.', 'If your passport is lost or damaged, review the specific DFA guidance.', 'Have access to your email for appointment instructions.'] },
  minor: { title: 'A passport for a minor', short: 'For a minor', summary: ['Review the requirements for the child’s age', 'Check parent or guardian attendance rules', 'Prepare the required supporting documents'], items: ['Read the DFA requirements for the child’s age and application type.', 'Confirm who must accompany the child to the appointment.', 'Prepare the child’s and accompanying adult’s documents as specified by DFA.', 'Check for additional consent or guardianship requirements.', 'Review the child’s application details carefully before submission.'] }
};
const officialRequirements = 'https://consular.dfa.gov.ph/services/passport/requirements';
let selectedType = 'new';
const checkedItems = { new: new Set(), renew: new Set(), minor: new Set() };
const dialog = document.querySelector('#service-dialog');
const dialogContent = document.querySelector('#dialog-content');
let dialogOpener;
function updateSummary(type) {
  selectedType = type;
  document.querySelectorAll('.type-tabs button').forEach(button => {
    const selected = button.dataset.type === type;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('#checklist-summary').innerHTML = applicationTypes[type].summary.map(text => `<div class="summary-line"><span class="check-circle" aria-hidden="true">✓</span><span>${text}</span></div>`).join('');
}
function renderPreparation() {
  const type = applicationTypes[selectedType];
  dialogContent.innerHTML = `<h2 id="dialog-title">A good journey starts prepared.</h2><p>Choose your application to build a preparation checklist. No personal details needed.</p><div class="dialog-options" role="group" aria-label="Choose application type">${Object.entries(applicationTypes).map(([key, value]) => `<button data-dialog-type="${key}" class="${selectedType === key ? 'selected' : ''}" aria-pressed="${selectedType === key}">${value.short}</button>`).join('')}</div><h3>${type.title}</h3><div>${type.items.map((text, index) => `<label class="preparation-item"><input type="checkbox" data-check="${index}" ${checkedItems[selectedType].has(index) ? 'checked' : ''}><span>${text}</span></label>`).join('')}</div><div class="check-progress" role="status" aria-live="polite">${checkedItems[selectedType].size} of ${type.items.length} preparation steps checked</div><p class="dialog-source">This is a planning guide. <a href="${officialRequirements}" target="_blank" rel="noopener">Confirm the complete, current requirements with DFA</a></p><div class="dialog-actions"><a class="button button-primary" href="https://www.passport.gov.ph/appointment" target="_blank" rel="noopener">Continue to official DFA booking</a><button class="button button-outline" id="download-checklist">Save checklist</button></div><p class="panel-footnote">Booking and payments happen on passport.gov.ph. Nothing is submitted here.</p>`;
}
const modalPages = {
  manage: `<h2 id="dialog-title">Your appointment, in one place.</h2><p>View or manage an existing appointment securely on the official DFA website.</p><h3>Have these ready</h3><ul class="dialog-list"><li>Your appointment code</li><li>The email address used for your booking</li></ul><p class="dialog-note"><strong>Planning to reschedule?</strong> Do not cancel first. DFA advises that cancelled appointments cannot be restored or rescheduled. Check the options available for your booking.</p><div class="dialog-actions"><a class="button button-primary" href="https://www.passport.gov.ph/appointment/view" target="_blank" rel="noopener">Manage on the DFA website</a></div><p class="panel-footnote">Enter your appointment details only on the official website.</p>`,
  visit: `<h2 id="dialog-title">Make your visit a little easier.</h2><p>Use the instructions in your official appointment confirmation as your guide.</p><ul class="dialog-list"><li>Check your consular office, date, and appointment time.</li><li>Follow the payment instructions and deadlines provided by DFA.</li><li>Bring your required originals, copies, and appointment documents.</li><li>Review the office’s entry instructions before you travel.</li></ul><div class="dialog-actions"><a class="button button-primary" href="${officialRequirements}" target="_blank" rel="noopener">Review DFA requirements</a></div>`,
  release: `<h2 id="dialog-title">The final step of your journey.</h2><p>Follow the passport release or delivery instructions given for your application. Your release location may differ from your appointment location.</p><p class="dialog-note">Wait until your passport is in your possession before purchasing outbound travel tickets.</p><p>For passport and consular inquiries, contact DFA at <a href="tel:+63286519400"><strong>(02) 8651 9400</strong></a>.</p><div class="dialog-actions"><a class="button button-primary" href="https://www.passport.gov.ph/" target="_blank" rel="noopener">View official DFA information</a></div>`,
  privacy: `<h2 id="dialog-title">A clearer passport experience.</h2><p>This independent design concept reimagines passport.gov.ph. It is not affiliated with or endorsed by the Department of Foreign Affairs.</p><h3>Your privacy</h3><p>This site has no application database and does not collect identity information, appointment codes, or payment details. Checklist selections are kept only in this page’s memory and reset when you reload. You can save a text copy to your device.</p><p>Fonts load from Google Fonts. Official service links open external DFA websites, which have their own privacy policies.</p><h3>Official sources</h3><p class="dialog-source"><a href="https://www.passport.gov.ph/" target="_blank" rel="noopener">DFA Passport Appointment System</a><br><a href="${officialRequirements}" target="_blank" rel="noopener">DFA passport requirements</a><br><a href="https://www.passport.gov.ph/sites/site" target="_blank" rel="noopener">DFA office directory</a></p><p class="panel-footnote">Source pages reviewed on 1 December 2026. Verify current guidance with DFA.</p>`
};
function openModal(name, opener) {
  dialogOpener = opener;
  if (name === 'prepare') renderPreparation(); else dialogContent.innerHTML = modalPages[name];
  dialog.showModal();
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
  document.querySelector('.close-dialog').focus();
}
document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.modal, button)));
document.querySelectorAll('[data-type]').forEach(button => button.addEventListener('click', () => updateSummary(button.dataset.type)));
document.querySelector('#open-checklist').addEventListener('click', event => openModal('prepare', event.currentTarget));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => { document.body.style.overflow = ''; dialogOpener?.focus(); });
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialogContent.addEventListener('click', event => {
  const typeButton = event.target.closest('[data-dialog-type]');
  if (typeButton) { updateSummary(typeButton.dataset.dialogType); renderPreparation(); dialogContent.querySelector(`[data-dialog-type="${selectedType}"]`).focus(); }
  if (event.target.closest('#download-checklist')) {
    const type = applicationTypes[selectedType];
    const text = `PASSPORT PHILIPPINES — PREPARATION CHECKLIST\nIndependent design concept; not a DFA service.\n\n${type.title}\n\n${type.items.map((item, index) => `[${checkedItems[selectedType].has(index) ? 'x' : ' '}] ${item}`).join('\n')}\n\nConfirm the complete, current requirements: ${officialRequirements}\nOfficial booking: https://www.passport.gov.ph/appointment\nThis planning list is not a complete document requirement list.\n`;
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `passport-${selectedType}-checklist.txt`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});
dialogContent.addEventListener('change', event => { if (event.target.matches('[data-check]')) { const index = Number(event.target.dataset.check); if (event.target.checked) checkedItems[selectedType].add(index); else checkedItems[selectedType].delete(index); dialogContent.querySelector('.check-progress').textContent = `${checkedItems[selectedType].size} of ${applicationTypes[selectedType].items.length} preparation steps checked`; } });
const offices = [
  { name: 'DFA NCR Central', city: 'Pasig', region: 'metro', label: 'Metro Manila', address: '1st Floor, Lingkod Pinoy Center, Robinsons Galleria, West Lane, EDSA corner Ortigas Avenue, Pasig City' },
  { name: 'DFA NCR East', city: 'Mandaluyong', region: 'metro', label: 'Metro Manila', address: '7th Floor, SM Megamall Building C, EDSA corner Julia Vargas Avenue, Mandaluyong City' },
  { name: 'DFA NCR Northeast', city: 'Quezon City Cubao', region: 'metro', label: 'Metro Manila', address: 'Level 2, Ali Mall, Araneta Center, Cubao, Quezon City' },
  { name: 'DFA Pampanga', city: 'San Fernando', region: 'luzon', label: 'Luzon', address: '2nd Floor, Robinsons StarMills, San Fernando City, Pampanga' },
  { name: 'DFA Cebu', city: 'Mandaue', region: 'visayas', label: 'Visayas', address: '4th Floor, Pacific Mall–Metro Mandaue, UN Avenue corner MC Briones Street, Mandaue City, Cebu' },
  { name: 'DFA Davao', city: 'Davao City', region: 'mindanao', label: 'Mindanao', address: '3rd Floor, SM City Davao, Quimpo Boulevard, Ecoland Subdivision, Matina, Davao City' }
];
function renderOffices() {
  const query = document.querySelector('#office-search').value.trim().toLocaleLowerCase();
  const region = document.querySelector('#office-region').value;
  const matches = offices.filter(office => (region === 'all' || office.region === region) && `${office.name} ${office.city} ${office.address}`.toLocaleLowerCase().includes(query));
  document.querySelector('#office-count').textContent = `${matches.length} ${matches.length === 1 ? 'office' : 'offices'}`;
  document.querySelector('#office-results').innerHTML = matches.length ? matches.map(office => `<article class="office-card"><div class="office-card-top"><svg aria-hidden="true"><use href="#i-pin"/></svg><span>${office.label}</span></div><h3>${office.name}</h3><p>${office.address}</p><a href="https://www.passport.gov.ph/sites/site" target="_blank" rel="noopener" aria-label="Confirm ${office.name} in the official DFA directory">Confirm in DFA directory</a></article>`).join('') : '<div class="no-results"><h3>No matching offices in this selection.</h3><p>Try another city, clear your filters, or explore the full DFA directory above.</p><button class="button button-outline" id="reset-offices">Clear filters</button></div>';
}
document.querySelector('#office-search').addEventListener('input', renderOffices);
document.querySelector('#office-region').addEventListener('change', renderOffices);
document.querySelector('#office-results').addEventListener('click', event => { if (event.target.closest('#reset-offices')) { document.querySelector('#office-search').value = ''; document.querySelector('#office-region').value = 'all'; renderOffices(); document.querySelector('#office-search').focus(); } });
const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
function closeMenu() { mainNav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open menu'); }
menuButton.addEventListener('click', () => { const open = mainNav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && mainNav.classList.contains('open')) { closeMenu(); menuButton.focus(); } });
const navLinks = [...mainNav.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) navLinks.forEach(link => { const active = link.hash === `#${entry.target.id}`; link.classList.toggle('active', active); if (active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); } }, { rootMargin: '-15% 0px -60% 0px' });
navLinks.forEach(link => observer.observe(document.querySelector(link.hash)));
updateSummary(selectedType); renderOffices();
