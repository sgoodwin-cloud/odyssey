// The Voyage, Cards, Topics and Settings tabs.
const $ = (id) => document.getElementById(id);
const TABS = ['voyage', 'cards', 'topics', 'settings'];

let current = 'voyage';

// Shows a tab, or hides them all while a stop is on.
export function showTab(tab = current) {
  current = tab;
  for (const name of TABS) $(name).hidden = name !== tab;
  for (const button of $('tabs').querySelectorAll('button')) {
    if (button.dataset.tab === tab) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  }
  $('content').scrollTo(0, 0);
}

export function hideTabs() {
  for (const name of [...TABS, 'tabs']) $(name).hidden = true;
}

export function startTabs() {
  $('tabs').addEventListener('click', (event) => {
    const tab = event.target.closest('button')?.dataset.tab;
    if (tab) showTab(tab);
  });
}
