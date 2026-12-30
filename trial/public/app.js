import { addLead, advanceQuote, convertLead, quoteLineLimit, quoteStatus, readWorkspace, saveQuote, verifyJob } from './data.js';
import { icon } from './icons.js';
import {
  conversionForm, dialogFrame, esc, leadForm, login, quotationMail, quoteDefaults, quoteForm, quoteLineFields,
  quoteMoney, quoteStepForm, renderFilterResults, renderSection, searchMatches, sections, shell, verifyJobForm,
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
  const [, section = '', encoded = '', nested = ''] = location.hash.split('/');
  if (!sections.some(([id]) => id === section)) return { section: 'overview', id: '', detailId: '' };
  try {
    return { section, id: decodeURIComponent(encoded), detailId: decodeURIComponent(nested) };
  } catch {
    return { section, id: '', detailId: '' };
  }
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
  const { section, id, detailId } = activeRoute();
  document.title = `${sections.find(([key]) => key === section)[1]} | Point Five`;
  app.innerHTML = shell(section, renderSection(section, id, workspace, filters[section] || emptyFilters, detailId));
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

function updateQuoteEditor(form) {
  const rows = [...form.querySelectorAll('.quote-line')];
  const total = rows.reduce((sum, row) => {
    const quantity = Number(row.querySelector('[name="quantity"]').value);
    const rate = Number(row.querySelector('[name="unitPrice"]').value);
    return sum + quantity * Math.round(rate * 100);
  }, 0);
  form.querySelector('#quote-form-total').value = Number.isFinite(total) ? quoteMoney(total) : '—';
  form.querySelector('[data-action="add-quote-line"]').disabled = rows.length >= quoteLineLimit;
  for (const row of rows) row.querySelector('[data-action="remove-quote-line"]').disabled = rows.length === 1;
}

function completeChange(result, route, message) {
  workspace = result.workspace;
  updates?.postMessage('saved');
  dialog.close();
  navigate(route);
  notify(message);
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
  if (action === 'show-jobs') dialog.close();
  if (action === 'verify-job') {
    const job = workspace.jobs.find((record) => record.id === id);
    if (job) openDialog(verifyJobForm(job));
  }
  if (action === 'new-quote' || action === 'edit-quote') {
    const quote = action === 'edit-quote' ? workspace.quotes.find((record) => record.id === id) : undefined;
    openDialog(quoteForm(workspace, id, quote));
    const form = dialog.querySelector('#quote-form');
    if (form) updateQuoteEditor(form);
  }
  if (action === 'add-quote-line' || action === 'remove-quote-line') {
    const form = button.form;
    const lines = form.querySelector('#quote-lines');
    if (action === 'add-quote-line') {
      lines.insertAdjacentHTML('beforeend', quoteLineFields());
      lines.lastElementChild.querySelector('input').focus();
    } else {
      button.closest('.quote-line').remove();
      form.querySelector('[data-action="add-quote-line"]').focus();
    }
    updateQuoteEditor(form);
  }
  if (action === 'quote-step') {
    const quote = workspace.quotes.find((record) => record.id === id);
    if (quote) openDialog(quoteStepForm(quote, button.dataset.step));
  }
  if (action === 'print-quote') window.print();
  if (action === 'copy-quote-email') {
    const quote = workspace.quotes.find((record) => record.id === id && record.status === quoteStatus.approved);
    const job = workspace.jobs.find((record) => record.id === quote?.jobId);
    if (job) {
      const { subject, body } = quotationMail(quote, job);
      try {
        await navigator.clipboard.writeText(`To: ${quote.clientEmail}\nSubject: ${subject}\n\n${body}`);
        notify('Quotation email copied.');
      } catch {
        notify('Could not copy the email. Use Open email draft.');
      }
    }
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
  if (!['login-form', 'lead-form', 'conversion-form', 'verify-job-form', 'quote-form', 'quote-step-form'].includes(form.id)) return;
  event.preventDefault();
  if (form.dataset.pending) return;
  form.dataset.pending = 'true';
  const errorMessage = form.querySelector('.form-error');
  const buttons = [...form.querySelectorAll('button')];
  buttons.forEach((button) => { button.disabled = true; });
  errorMessage.hidden = true;

  try {
    const { id, revision, step } = form.dataset;
    if (form.id === 'login-form') {
      await requestSession('POST', Object.fromEntries(new FormData(form)));
      workspace = await readWorkspace();
      signedIn = true;
      if (!location.hash) history.replaceState(null, '', '#/overview');
      render(true);
    } else if (form.id === 'lead-form' || form.id === 'conversion-form') {
      const isLead = form.id === 'lead-form';
      const result = await (isLead ? addLead(new FormData(form)) : convertLead(id));
      completeChange(result, `#/${isLead ? 'sales' : 'jobs'}/${encodeURIComponent(result.record.id)}`,
        isLead ? 'Lead saved to the Sales pipeline.' : `Draft job ${result.record.id} created.`);
    } else if (form.id === 'verify-job-form') {
      const result = await verifyJob(id);
      completeChange(result, `#/jobs/${encodeURIComponent(id)}`, 'Job verified and ready for Finance.');
    } else if (form.id === 'quote-form') {
      const result = await saveQuote(new FormData(form), id, revision);
      completeChange(result, `#/finance/quotations/${encodeURIComponent(result.record.id)}`, 'Quotation draft saved.');
    } else {
      const note = String(new FormData(form).get('note') || '').trim();
      const result = await advanceQuote(id, revision, step, note);
      const messages = {
        submit: 'Quotation submitted to Sales.', return: 'Quotation returned to Finance.',
        approve: 'Quotation approved and ready to send.', sent: 'Client delivery recorded.',
      };
      const destination = step === 'return' ? '#/sales/quotations' : location.hash;
      completeChange(result, destination, messages[step]);
    }
  } catch (error) {
    errorMessage.textContent = error.message || 'Something went wrong. Please try again.';
    errorMessage.hidden = false;
  } finally {
    delete form.dataset.pending;
    buttons.forEach((button) => { button.disabled = false; });
    if (form.id === 'quote-form' && form.isConnected) updateQuoteEditor(form);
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
  const form = event.target.form;
  if (form?.id === 'quote-form' && ['quantity', 'unitPrice'].includes(event.target.name)) updateQuoteEditor(form);
});
document.addEventListener('change', (event) => {
  if (event.target.dataset.filter === 'status') updateFilter(event);
  const form = event.target.form;
  if (form?.id === 'quote-form' && event.target.name === 'jobId') {
    const defaults = quoteDefaults(workspace, event.target.value);
    form.elements.clientEmail.value = defaults.email;
    form.querySelector('#quote-job-context').textContent = defaults.summary;
    form.querySelector('#quote-lines').innerHTML = defaults.lines.map(quoteLineFields).join('');
    updateQuoteEditor(form);
  }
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
