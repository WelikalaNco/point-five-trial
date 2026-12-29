import { addLead, convertLead, readWorkspace } from './data.js';
import { icon } from './icons.js';
import {
  conversionForm, dialogFrame, esc, leadForm, login, renderFilterResults, renderSection, searchMatches, sections, shell,
} from './views.js';

const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const notice = document.querySelector('#notice');
const filters = { sales: { search: '', status: '' }, jobs: { search: '', status: '' } };
const emptyFilters = { search: '', status: '' };
const updates = typeof BroadcastChannel === 'function' ? new BroadcastChannel('point-five-workspace') : null;
let workspace;
let signedIn = false;
let showDemoCredentials = false;
let noticeTimer;

function activeRoute() {
  const [, section = '', encoded = ''] = location.hash.split('/');
  if (!sections.some(([id]) => id === section)) return { section: 'overview', id: '' };
  let id = '';
  try { id = decodeURIComponent(encoded); } catch { /* Treat an invalid record URL as the section list. */ }
  return { section, id };
}

async function requestSession(method = 'GET', credentials) {
  const response = await fetch('/api/session', {
    method,
    headers: credentials ? { 'Content-Type': 'application/json' } : undefined,
    body: credentials ? JSON.stringify(credentials) : undefined,
    cache: 'no-store',
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || 'Unable to connect to the sign-in service.');
  return result;
}

function render(focusHeading = false) {
  if (!signedIn) {
    document.title = 'Sign in | Point Five';
    app.innerHTML = login(showDemoCredentials);
    return;
  }
  const { section, id } = activeRoute();
  document.title = `${sections.find(([key]) => key === section)[1]} | Point Five`;
  app.innerHTML = shell(section, renderSection(section, id, workspace, filters[section] || emptyFilters));
  if (focusHeading) {
    const heading = app.querySelector('h1');
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function navigate(path) {
  if (location.hash !== path) location.hash = path;
  else render(true);
}

function notify(message) {
  notice.textContent = message;
  notice.classList.add('visible');
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => notice.classList.remove('visible'), 4200);
}

function openDialog(contents) {
  dialog.innerHTML = contents;
  dialog.setAttribute('aria-labelledby', 'dialog-title');
  dialog.showModal();
}

function searchDialog() {
  openDialog(dialogFrame('Search workspace', `<div class="workspace-search">
    <label class="filter-search">${icon('search', 19)}<input type="search" id="workspace-query" placeholder="Job number, lead, or client" aria-label="Search jobs or leads" autofocus></label>
    <div id="workspace-results">${searchMatches(workspace, '')}</div></div>`));
}

function toggleNav(force) {
  const shell = app.querySelector('.shell');
  const isOpen = shell?.classList.toggle('nav-open', force ?? !shell.classList.contains('nav-open'));
  const toggle = app.querySelector('.menu-toggle');
  toggle?.setAttribute('aria-expanded', String(Boolean(isOpen)));
  if (isOpen) app.querySelector('.sidebar .active')?.focus();
  else if (force === undefined) toggle?.focus();
}

async function start() {
  try {
    const session = await requestSession();
    showDemoCredentials = session.showDemoCredentials;
    if (session.signedIn) workspace = await readWorkspace();
    signedIn = session.signedIn;
    render();
  } catch (error) {
    app.innerHTML = `<main class="startup-error"><h1>Workspace unavailable</h1>
      <p>${esc(error.message || 'The trial workspace could not be opened.')}</p>
      <button class="button primary" type="button" data-action="retry">Try again</button></main>`;
  }
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) {
    if (event.target.closest('.search-result')) dialog.close();
    if (event.target.closest('.nav-link, .brand')) toggleNav(false);
    return;
  }
  const { action, id } = button.dataset;
  if (action === 'toggle-password') {
    const input = document.querySelector('input[name="password"]');
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    button.setAttribute('aria-label', hidden ? 'Hide password' : 'Show password');
    button.innerHTML = icon(hidden ? 'eye-off' : 'eye', 18);
  }
  if (action === 'fill-demo') {
    const form = document.querySelector('#login-form');
    form.elements.email.value = 'demo@pointfive.example';
    form.elements.password.value = 'PointFive2027!';
    form.querySelector('[type="submit"]').focus();
  }
  if (action === 'retry') await start();
  if (action === 'toggle-nav') toggleNav();
  if (action === 'new-lead') openDialog(leadForm());
  if (action === 'close-dialog') dialog.close();
  if (action === 'search') searchDialog();
  if (action === 'confirm-conversion') {
    const lead = workspace.leads.find((record) => record.id === id);
    if (lead) openDialog(conversionForm(lead));
  }
  if (action === 'sign-out') {
    button.disabled = true;
    try {
      await requestSession('DELETE');
      signedIn = false;
      workspace = undefined;
      for (const sectionFilters of Object.values(filters)) Object.assign(sectionFilters, emptyFilters);
      history.replaceState(null, '', location.pathname);
      render();
    } catch (error) {
      button.disabled = false;
      notify(error.message);
    }
  }
});

document.addEventListener('submit', async (event) => {
  const form = event.target;
  if (!['login-form', 'lead-form', 'conversion-form'].includes(form.id)) return;
  event.preventDefault();
  if (form.dataset.pending) return;
  form.dataset.pending = 'true';
  const errorMessage = form.querySelector('.form-error');
  const buttons = [...form.querySelectorAll('button')];
  buttons.forEach((button) => { button.disabled = true; });
  errorMessage.hidden = true;

  try {
    if (form.id === 'login-form') {
      await requestSession('POST', Object.fromEntries(new FormData(form)));
      workspace = await readWorkspace();
      signedIn = true;
      if (!location.hash) history.replaceState(null, '', '#/overview');
      render(true);
    } else {
      const isLead = form.id === 'lead-form';
      const { workspace: next, record } = await (isLead ? addLead(new FormData(form)) : convertLead(form.dataset.id));
      workspace = next;
      updates?.postMessage('saved');
      dialog.close();
      navigate(`#/${isLead ? 'sales' : 'jobs'}/${encodeURIComponent(record.id)}`);
      notify(isLead ? 'Lead saved to the Sales pipeline.' : `Draft job ${record.id} created.`);
    }
  } catch (error) {
    errorMessage.textContent = error.message || 'Something went wrong. Please try again.';
    errorMessage.hidden = false;
  } finally {
    delete form.dataset.pending;
    buttons.forEach((button) => { button.disabled = false; });
  }
});

function updateFilter(event) {
  const field = event.target.dataset.filter;
  if (!field) return;
  const { section } = activeRoute();
  const results = document.querySelector('#filter-results');
  if (!filters[section] || !results) return;
  filters[section][field] = event.target.value;
  results.innerHTML = renderFilterResults(section, workspace, filters[section]);
}

document.addEventListener('input', (event) => {
  if (event.target.id === 'workspace-query') {
    dialog.querySelector('#workspace-results').innerHTML = searchMatches(workspace, event.target.value);
  }
  if (event.target.dataset.filter === 'search') updateFilter(event);
});
document.addEventListener('change', (event) => {
  if (event.target.dataset.filter === 'status') updateFilter(event);
});
document.addEventListener('keydown', (event) => {
  if (signedIn && !dialog.open && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchDialog();
  }
  if (event.key === 'Escape' && app.querySelector('.nav-open')) toggleNav();
});
dialog.addEventListener('cancel', (event) => {
  if (dialog.querySelector('[data-pending]')) event.preventDefault();
});
dialog.addEventListener('click', (event) => {
  if (event.target === dialog && !dialog.querySelector('[data-pending]')) dialog.close();
});
window.addEventListener('hashchange', () => {
  if (!signedIn) return;
  if (dialog.open) dialog.close();
  render(true);
  window.scrollTo(0, 0);
});
updates?.addEventListener('message', async () => {
  if (!signedIn) return;
  try {
    const data = await readWorkspace();
    if (signedIn) {
      workspace = data;
      if (!dialog.open) render();
    }
  } catch {
    notify('Could not refresh the workspace.');
  }
});

await start();
