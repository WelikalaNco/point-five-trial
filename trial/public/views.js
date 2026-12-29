import { icon } from './icons.js';
import { employees, inventory, invoices, jobStatuses, leadStatuses, sources } from './data.js';

export const sections = [
  ['overview', 'Overview', 'layout-dashboard'],
  ['sales', 'Sales', 'target'],
  ['jobs', 'Jobs', 'briefcase-business'],
  ['finance', 'Finance', 'wallet'],
  ['inventory', 'Inventory', 'package'],
  ['hr', 'HR', 'users-round'],
];

export function esc(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value ?? '').replace(/[&<>"']/g, (character) => entities[character]);
}

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const monthFormat = new Intl.DateTimeFormat('en-GB', { month: 'short', timeZone: 'UTC' });
const numberFormat = new Intl.NumberFormat('en-LK');
const date = (value) => value ? dateFormat.format(new Date(value)) : '—';
const money = (amount) => `LKR ${numberFormat.format(amount)}`;
const route = (section, id = '') => `#/${section}${id ? '/' + encodeURIComponent(id) : ''}`;

function brand() {
  return '<span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><b></b></span><span class="brand-word">Point Five<small>GLOBAL EVENTS</small></span>';
}

export function login(showCredentials) {
  return `<main class="login">
    <section class="login-form-area">
      <div class="login-brand">${brand()}</div>
      <div class="login-content">
        <h1>Welcome back</h1>
        <p>Sign in to the Point Five workspace.</p>
        <form id="login-form" class="login-form">
          <label>Email address<input type="email" name="email" placeholder="name@example.com" autocomplete="username" required></label>
          <label>Password<span class="password-wrap"><input type="password" name="password" placeholder="Enter your password" autocomplete="current-password" required>
            <button type="button" class="icon-button password-toggle" data-action="toggle-password" aria-label="Show password">${icon('eye', 18)}</button>
          </span></label>
          <p class="form-error" role="alert" hidden></p>
          <button class="button primary login-submit" type="submit">Sign in ${icon('arrow-right', 18)}</button>
        </form>
        ${showCredentials ? `<div class="demo-help">
          <div><strong>Try the demo</strong><span>Use the sample account to explore the workspace.</span></div>
          <button type="button" class="button small subtle" data-action="fill-demo">Fill demo login</button>
        </div>` : ''}
      </div>
      <div class="login-footer">Point Five Global Events <span>·</span> CRM &amp; ERP trial</div>
    </section>
    <section class="login-image" aria-label="An exhibition stand illuminated inside a convention centre">
      <div class="login-caption"><span>POINT FIVE GLOBAL EVENTS</span><h2>From enquiry<br>to event day.</h2></div>
    </section>
  </main>`;
}

export function shell(section, content) {
  const current = sections.find(([id]) => id === section);
  return `<div class="shell">
    <aside class="sidebar" id="sidebar" aria-label="Workspace sidebar">
      <a class="brand" href="#/overview" aria-label="Point Five overview">${brand()}</a>
      <div class="nav-label">WORKSPACE</div>
      <nav aria-label="Workspace navigation">
        ${sections.map(([id, label, symbol]) => `<a href="${route(id)}" class="nav-link${id === section ? ' active' : ''}" ${id === section ? 'aria-current="page"' : ''}>
          ${icon(symbol, 19)}<span>${label}</span>${id === section ? icon('chevron-right', 15) : ''}</a>`).join('')}
      </nav>
      <div class="sidebar-bottom">
        <div class="trial-indicator"><span></span> Trial workspace</div>
        <div class="account-row"><div class="avatar account-avatar">DS</div><div class="account-text"><strong>Demo Sales</strong><small>Sales team</small></div>
          <button class="icon-button logout" type="button" aria-label="Sign out" title="Sign out" data-action="sign-out">${icon('log-out', 17)}</button>
        </div>
      </div>
    </aside>
    <button type="button" class="mobile-scrim" data-action="toggle-nav" aria-label="Close navigation"></button>
    <div class="main-area">
      <header class="topbar">
        <button class="icon-button menu-toggle" type="button" data-action="toggle-nav" aria-label="Open navigation" aria-controls="sidebar" aria-expanded="false">${icon('menu', 23)}</button>
        <div class="breadcrumb"><span>Workspace</span>${icon('chevron-right', 14)}<strong>${current[1]}</strong></div>
        <button class="search-trigger" type="button" data-action="search" aria-label="Search workspace">${icon('search', 17)} <span>Search workspace</span><kbd>⌘ / Ctrl K</kbd></button>
      </header>
      <main id="main" class="workspace">${content}</main>
    </div>
  </div>`;
}

function heading(title, description, action = '') {
  return `<div class="page-heading"><div><h1>${esc(title)}</h1><p>${esc(description)}</p></div>${action ? `<div class="heading-actions">${action}</div>` : ''}</div>`;
}

function newLeadButton() {
  return `<button class="button primary" type="button" data-action="new-lead">${icon('plus', 18)} New lead</button>`;
}

const tones = {
  New: 'blue', Contacted: 'amber', Qualified: 'purple', Converted: 'green',
  Draft: 'neutral', Design: 'purple', 'In production': 'blue', 'Quality check': 'amber',
  'Ready for dispatch': 'green', Completed: 'green', 'Awaiting approval': 'amber',
  Unpaid: 'rose', Partial: 'amber', Paid: 'green', 'Low stock': 'amber', 'Out of stock': 'rose',
  'In stock': 'green', Available: 'green', Assigned: 'blue', 'On site': 'purple',
};

function badge(status) {
  return `<span class="badge ${tones[status] || 'neutral'}"><i></i>${esc(status)}</span>`;
}

function metric(label, value, detail, symbol, color) {
  return `<article class="metric"><div class="metric-top"><span class="metric-icon ${color}">${icon(symbol, 19)}</span><span>${esc(label)}</span></div>
  <div class="metric-value">${esc(value)}</div><div class="metric-detail">${esc(detail)}</div></article>`;
}

function panel(title, subtitle, action, body, extraClass = '') {
  return `<section class="panel ${extraClass}"><div class="panel-heading"><div><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div>${action || ''}</div>${body}</section>`;
}

function link(label, section, id) {
  return `<a class="text-link" href="${route(section, id)}">${esc(label)} ${icon('arrow-right', 15)}</a>`;
}

function table(columns, rows, empty = 'No matching records.', extraClass = '') {
  return `<div class="table-wrap ${extraClass}"><table><thead><tr>${columns.map((column) => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead>
    <tbody>${rows.length ? rows.join('') : `<tr><td colspan="${columns.length}"><div class="empty-row">${icon('inbox', 22)}${esc(empty)}</div></td></tr>`}</tbody></table></div>`;
}

function leadRows(leads) {
  return leads.map((lead) => `<tr><td><a class="record-link" href="${route('sales', lead.id)}">${esc(lead.title)}</a><small>${esc(lead.company)}</small></td>
    <td>${esc(lead.contact)}</td><td>${esc(lead.source)}</td><td>${badge(lead.status)}</td><td class="nowrap">${date(lead.eventDate)}</td>
    <td class="row-arrow"><a href="${route('sales', lead.id)}" aria-label="Open ${esc(lead.title)}">${icon('chevron-right', 17)}</a></td></tr>`);
}

const leadColumns = ['Enquiry', 'Contact', 'Source', 'Status', 'Event date', ''];
const countLabel = (count, single, plural = single + 's') => `${count} ${count === 1 ? single : plural}`;

export function overview({ leads, jobs }) {
  const nextEvent = jobs.find((job) => job.id === 'PF-2027-0012');
  const openJobs = jobs.filter((job) => job.status !== 'Completed');
  const events = openJobs.filter((job) => job.eventDate).sort((a, b) => a.eventDate.localeCompare(b.eventDate)).slice(0, 3);
  const maximum = Math.max(1, ...jobStatuses.map((status) => jobs.filter((job) => job.status === status).length));
  const stages = jobStatuses.map((status, index) => {
    const count = jobs.filter((job) => job.status === status).length;
    return `<div class="stage-row"><span>${status}</span><span class="bar-track"><i class="stage-${index}" style="width:${count / maximum * 100}%"></i></span><strong>${count}</strong></div>`;
  }).join('');
  const eventList = events.map((job) => `<a class="event-row" href="${route('jobs', job.id)}">
    <span class="event-date"><small>${monthFormat.format(new Date(job.eventDate))}</small><strong>${job.eventDate.slice(8, 10)}</strong></span>
    <span class="event-info"><strong>${esc(job.title)}</strong><small>${esc(job.venue || job.company)}</small></span>${icon('chevron-right', 17)}
  </a>`).join('');
  const awaitingApproval = jobs.flatMap((job) => job.items).filter((item) => item.status === 'Awaiting approval').length;
  const outstanding = invoices.reduce((total, invoice) => total + invoice.total - invoice.paid, 0);
  const newLeads = leads.filter((lead) => lead.status === 'New').length;
  const draftJobs = jobs.filter((job) => job.status === 'Draft').length;
  const openInvoices = invoices.filter((invoice) => invoice.total > invoice.paid).length;

  return `${heading('Overview', 'Track enquiries, event jobs, and what needs attention.', `<span class="period">${icon('calendar-days', 17)} January 2027</span>${newLeadButton()}`)}
    <section class="spotlight" aria-label="Featured event">
      <div class="spotlight-content"><span class="spotlight-label"><i></i> EVENT SPOTLIGHT</span><h2>${esc(nextEvent.title)}</h2>
        <p>${icon('calendar-days', 16)} ${date(nextEvent.eventDate)} <span>·</span> ${esc(nextEvent.venue)}</p>
        <a href="${route('jobs', nextEvent.id)}" class="spotlight-link">View job ${icon('arrow-up-right', 15)}</a>
      </div>
    </section>
    <div class="metrics four">
      ${metric('Open leads', leads.filter((lead) => lead.status !== 'Converted').length, countLabel(newLeads, 'new enquiry', 'new enquiries'), 'target', 'mint')}
      ${metric('Active jobs', openJobs.filter((job) => job.status !== 'Draft').length, countLabel(draftJobs, 'draft job'), 'briefcase-business', 'sky')}
      ${metric('Awaiting approval', awaitingApproval, 'Artwork proofs pending', 'layers', 'sand')}
      ${metric('Outstanding', money(outstanding), countLabel(openInvoices, 'open invoice'), 'wallet', 'lavender')}
    </div>
    <div class="dashboard-grid">
      ${panel('Jobs by stage', 'Current workflow across all jobs', link('View jobs', 'jobs'), `<div class="stages">${stages}</div>`)}
      ${panel('Upcoming events', 'Next three event dates', '', `<div class="events">${eventList}</div>`)}
    </div>
    ${panel('Recent leads', '', link('View sales', 'sales'), table(leadColumns, leadRows(leads.slice(0, 4)), undefined, 'lead-table'))}`;
}

function filterBar(placeholder, search, options, status) {
  return `<div class="filters">
    <label class="filter-search">${icon('search', 18)}<input data-filter="search" type="search" aria-label="${esc(placeholder)}" placeholder="${esc(placeholder)}" value="${esc(search)}"></label>
    ${options ? `<label class="filter-select">${icon('list-filter', 17)}<select data-filter="status" aria-label="Filter by status">
      <option value="">All statuses</option>${options.map((option) => `<option ${option === status ? 'selected' : ''}>${esc(option)}</option>`).join('')}
    </select></label>` : ''}
  </div>`;
}

function filtered(entries, filters, fields) {
  const query = filters.search.trim().toLowerCase();
  return entries.filter((entry) => (!filters.status || filters.status === entry.status) &&
    fields.some((field) => String(entry[field] || '').toLowerCase().includes(query)));
}

function sales({ leads }, filters) {
  return `${heading('Sales', 'Capture enquiries and turn opportunities into jobs.', newLeadButton())}
    <div class="metrics four">${leadStatuses.map((status, index) => metric(status, leads.filter((lead) => lead.status === status).length,
      ['Awaiting first contact', 'In conversation', 'Ready to progress', 'Draft jobs created'][index],
      ['inbox', 'mail', 'target', 'circle-check'][index], ['sky', 'sand', 'lavender', 'mint'][index])).join('')}</div>
    ${panel('Lead pipeline', `${leads.length} enquiries`, '', `${filterBar('Search leads', filters.search, leadStatuses, filters.status)}
      <div id="filter-results">${renderFilterResults('sales', { leads }, filters)}</div>`)}`;
}

function jobRows(jobs) {
  return jobs.map((job) => `<tr>
    <td><a class="record-link" href="${route('jobs', job.id)}">${esc(job.title)}</a><small>${esc(job.id)}</small></td>
    <td>${esc(job.company)}</td><td>${badge(job.status)}</td><td>${esc(job.owner)}</td><td class="nowrap">${date(job.eventDate)}</td>
    <td class="row-arrow"><a href="${route('jobs', job.id)}" aria-label="Open ${esc(job.title)}">${icon('chevron-right', 17)}</a></td>
  </tr>`);
}

function jobsList({ jobs }, filters) {
  return `${heading('Jobs', 'Follow each event from its first draft through handover.')}
    ${panel('All jobs', `${jobs.length} jobs`, '', `${filterBar('Search jobs', filters.search, jobStatuses, filters.status)}
      <div id="filter-results">${renderFilterResults('jobs', { jobs }, filters)}</div>`)}`;
}

function details(values) {
  return `<dl class="details">${values.map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value || '—')}</dd></div>`).join('')}</dl>`;
}

function back(section, label) {
  return `<a class="back-link" href="${route(section)}">${icon('arrow-left', 16)} ${label}</a>`;
}

function leadDetail({ leads, jobs }, id) {
  const lead = leads.find((item) => item.id === id);
  if (!lead) return `${back('sales', 'Back to Sales')}${heading('Lead unavailable', 'This lead is not in this browser’s trial workspace.')}`;
  const job = jobs.find((item) => item.leadId === id);
  const action = job
    ? `<a class="button primary" href="${route('jobs', job.id)}">View draft job ${icon('arrow-right', 17)}</a>`
    : `<button class="button primary" type="button" data-action="confirm-conversion" data-id="${esc(id)}">Convert to draft job ${icon('arrow-right', 17)}</button>`;
  return `${back('sales', 'Back to Sales')}${heading(lead.title, lead.company, action)}
    <div class="detail-grid">
      ${panel('Enquiry details', '', badge(lead.status), details([
        ['Client', lead.company], ['Contact', lead.contact], ['Email', lead.email], ['Source', lead.source],
        ['Event date', date(lead.eventDate)], ['Venue', lead.venue],
      ]))}
      ${panel('Enquiry notes', '', '', `<p class="body-copy">${esc(lead.notes || 'No notes added.')}</p>`)}
    </div>${job ? panel('Linked draft job', job.id, link('Open job', 'jobs', job.id), '') : ''}`;
}

function jobDetail({ leads, jobs }, id) {
  const job = jobs.find((item) => item.id === id);
  if (!job) return `${back('jobs', 'Back to Jobs')}${heading('Job unavailable', 'This job is not in this browser’s trial workspace.')}`;
  const lead = leads.find((item) => item.id === job.leadId);
  const items = job.items.map((item) => `<tr><td><strong>${esc(item.name)}</strong></td><td>${esc(item.proof)}</td><td>${badge(item.status)}</td></tr>`);
  return `${back('jobs', 'Back to Jobs')}${heading(job.title, `${job.id} · ${job.company}`, badge(job.status))}
    <div class="detail-grid">
      ${panel('Job overview', '', '', details([
        ['Job number', job.id], ['Client', job.company], ['Owner', job.owner],
        ['Event date', date(job.eventDate)], ['Venue', job.venue],
        ...(lead ? [['Contact', lead.contact], ['Source', lead.source]] : []),
      ]))}
      ${panel('Job brief', '', lead ? link('View source lead', 'sales', lead.id) : '', `<p class="body-copy">${esc(lead?.notes || (job.items.length ? 'See deliverables for the current artwork and production stages.' : 'No brief added.'))}</p>`)}
    </div>
    ${panel('Deliverables', job.items.length ? `${countLabel(job.items.length, 'item')} on this job` : '', '',
      table(['Item', 'Artwork', 'Stage'], items, 'No deliverables have been added to this draft.'))}`;
}

function finance({ jobs }) {
  const billed = invoices.reduce((total, invoice) => total + invoice.total, 0);
  const paid = invoices.reduce((total, invoice) => total + invoice.paid, 0);
  const rows = invoices.map((invoice) => `<tr><td><strong>${invoice.id}</strong></td>
    <td><a class="record-link" href="${route('jobs', invoice.jobId)}">${esc(jobs.find((job) => job.id === invoice.jobId)?.title)}</a><small>${invoice.jobId}</small></td>
    <td class="nowrap">${date(invoice.due)}</td><td class="nowrap">${money(invoice.total)}</td><td class="nowrap">${money(invoice.paid)}</td>
    <td class="nowrap">${money(invoice.total - invoice.paid)}</td><td>${badge(invoice.paid === invoice.total ? 'Paid' : invoice.paid ? 'Partial' : 'Unpaid')}</td></tr>`);
  return `${heading('Finance', 'View sample invoices, receipts, and payment balances.')}
    <div class="metrics three">${metric('Invoiced', money(billed), 'Total sample invoices', 'file-text', 'sky')}
    ${metric('Received', money(paid), 'Payments recorded', 'banknote', 'mint')}
    ${metric('Outstanding', money(billed - paid), 'Remaining balance', 'wallet', 'sand')}</div>
    ${panel('Invoices', '', '', table(['Invoice', 'Job', 'Due date', 'Invoiced', 'Received', 'Balance', 'Status'], rows))}`;
}

function inventoryPage() {
  const rows = inventory.map((item) => `<tr><td><strong>${esc(item.name)}</strong><small>${item.sku}</small></td>
    <td>${esc(item.category)}</td><td>${item.quantity} ${item.unit}</td><td>${esc(item.location)}</td>
    <td>${badge(!item.quantity ? 'Out of stock' : item.quantity <= item.threshold ? 'Low stock' : 'In stock')}</td></tr>`);
  return `${heading('Inventory', 'Check sample material quantities and storage locations.')}
    <div class="metrics three">${metric('Stock items', inventory.length, 'Tracked materials', 'package', 'sky')}
    ${metric('Low stock', inventory.filter((item) => item.quantity > 0 && item.quantity <= item.threshold).length, 'At or below reorder level', 'circle-alert', 'sand')}
    ${metric('Out of stock', inventory.filter((item) => !item.quantity).length, 'No units on hand', 'inbox', 'lavender')}</div>
    ${panel('Stock list', '', '', table(['Material', 'Category', 'On hand', 'Location', 'Status'], rows))}`;
}

function hr() {
  const rows = employees.map((person, index) => `<tr><td><div class="person"><span class="avatar avatar-${index}">${person.initials}</span><strong>${esc(person.name)}</strong></div></td>
    <td>${esc(person.role)}</td><td>${esc(person.team)}</td><td>${badge(person.status)}</td></tr>`);
  return `${heading('HR', 'View sample staff, departments, and current assignments.')}
    <div class="metrics three">${metric('Team members', employees.length, 'Staff in the directory', 'users-round', 'mint')}
    ${metric('Departments', new Set(employees.map((person) => person.team)).size, 'Sales, office, and operations', 'building-2', 'sky')}
    ${metric('Assigned or on site', employees.filter((person) => person.status !== 'Available').length, 'Currently on jobs', 'calendar-check', 'sand')}</div>
    ${panel('Team directory', '', '', table(['Name', 'Role', 'Department', 'Availability'], rows))}`;
}

export function renderSection(section, id, data, filters) {
  if (section === 'sales') return id ? leadDetail(data, id) : sales(data, filters);
  if (section === 'jobs') return id ? jobDetail(data, id) : jobsList(data, filters);
  if (section === 'finance') return finance(data);
  if (section === 'inventory') return inventoryPage();
  if (section === 'hr') return hr();
  return overview(data);
}

export function renderFilterResults(section, data, filters) {
  if (section === 'sales') {
    const results = filtered(data.leads, filters, ['title', 'company', 'contact', 'source']);
    return table(leadColumns, leadRows(results), 'No leads match your filters.', 'lead-table');
  }
  const results = filtered(data.jobs, filters, ['title', 'id', 'company', 'owner', 'venue']);
  return table(['Job', 'Client', 'Stage', 'Owner', 'Event date', ''], jobRows(results), 'No jobs match your filters.');
}

export function dialogFrame(title, body, wide = false) {
  return `<div class="dialog-inner${wide ? ' wide' : ''}"><div class="dialog-heading"><h2 id="dialog-title">${esc(title)}</h2>
    <button type="button" class="icon-button" aria-label="Close dialog" data-action="close-dialog">${icon('x', 21)}</button></div>${body}</div>`;
}

export function leadForm() {
  return dialogFrame('New lead', `<form id="lead-form" class="dialog-form">
    <div class="form-grid">
      <label class="span-two">Enquiry title <span>*</span><input name="title" placeholder="e.g. Exhibition stand for a trade fair" maxlength="100" autofocus required></label>
      <label>Client or company <span>*</span><input name="company" maxlength="100" required></label>
      <label>Contact name <span>*</span><input name="contact" maxlength="100" required></label>
      <label>Contact email<input name="email" type="email" maxlength="150"></label>
      <label>Source <span>*</span><select name="source" required><option value="">Choose a source</option>${sources.map((source) => `<option>${source}</option>`).join('')}</select></label>
      <label>Event date<input name="eventDate" type="date" min="2000-01-01" max="2099-12-31"></label>
      <label>Venue<input name="venue" maxlength="100"></label>
      <label class="span-two">Enquiry notes<textarea name="notes" rows="3" maxlength="1500" placeholder="Requirements, dimensions, or next steps"></textarea></label>
    </div>
    <p class="form-error" role="alert" hidden></p>
    <div class="dialog-actions"><button type="button" class="button secondary" data-action="close-dialog">Cancel</button><button type="submit" class="button primary">Save lead ${icon('arrow-right', 17)}</button></div>
  </form>`, true);
}

export function conversionForm(lead) {
  return dialogFrame('Convert to draft job', `<form id="conversion-form" class="dialog-form" data-id="${esc(lead.id)}">
    <p class="conversion-copy">Create a draft job for <strong>${esc(lead.title)}</strong>. The client, event details, and enquiry notes will carry over.</p>
    <p class="form-error" role="alert" hidden></p>
    <div class="dialog-actions"><button type="button" class="button secondary" data-action="close-dialog" autofocus>Cancel</button>
      <button type="submit" class="button primary">Create draft job ${icon('arrow-right', 17)}</button></div>
  </form>`);
}

export function searchMatches(data, query) {
  const filters = { search: query, status: '' };
  const leadMatches = filtered(data.leads, filters, ['title', 'company', 'contact']).map((lead) => [lead, 'sales', 'Lead']);
  const jobMatches = filtered(data.jobs, filters, ['title', 'company', 'id', 'venue']).map((job) => [job, 'jobs', job.id]);
  const entries = (query.trim() ? [...jobMatches, ...leadMatches] : [...jobMatches.slice(0, 3), ...leadMatches.slice(0, 2)]).slice(0, 8);
  return entries.length ? entries.map(([record, section, type]) => `<a class="search-result" href="${route(section, record.id)}">
    ${icon(section === 'jobs' ? 'briefcase-business' : 'target', 18)}<span><strong>${esc(record.title)}</strong><small>${esc(type)} · ${esc(record.company)}</small></span>${icon('chevron-right', 16)}</a>`).join('')
    : '<p class="empty-row">No jobs or leads match your search.</p>';
}
