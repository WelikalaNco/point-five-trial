export const leadStatuses = ['New', 'Contacted', 'Qualified', 'Converted'];
export const jobStatuses = ['Draft', 'Design', 'In production', 'Quality check', 'Ready for dispatch', 'Completed'];
export const sources = ['Website', 'WhatsApp', 'Email', 'Referral', 'Social media', 'Phone'];
export const quoteStatus = {
  draft: 'Draft', review: 'Awaiting Sales approval', approved: 'Approved', sent: 'Sent',
};
export const quoteLineLimit = 12;

export function quoteTotal(lines) {
  return lines.reduce((total, line) => total + line.quantity * line.unitCents, 0);
}

const leadExamples = [
  ['l5', 'Brand activation booth', 'Ceylon Craft Co.', 'Amani Perera', 'Website', 'New', '2027-01-29', 'Colombo City Centre', 'A compact retail activation booth with a backlit product wall.'],
  ['l4', 'Annual partner summit', 'Lanka Horizon', 'Kevin Dias', 'Referral', 'Contacted', '2027-02-04', 'Shangri-La Colombo', 'Stage branding and clear wayfinding for a 250-person summit.'],
  ['l3', 'Retail launch displays', 'Studio North', 'Hiruni Silva', 'WhatsApp', 'Qualified', '2027-02-08', 'One Galle Face', 'Three freestanding display units with printed product graphics.'],
  ['l2', 'Sports awards stage', 'Island Sports Council', 'Dev Jayasuriya', 'Email', 'New', '2027-02-12', 'Nelum Pokuna', 'Stage backdrop, sponsor panels and lectern signage.'],
  ['l1', 'Product showcase stand', 'Meridian Foods', 'Nila Perera', 'Email', 'Converted', '2027-02-01', 'SLECC, Colombo', 'A product sampling stand and two branded counters.'],
];
const leads = leadExamples.map(([id, title, company, contact, source, status, eventDate, venue, notes], index) => ({
  id, title, company, contact, source, status, eventDate, venue, notes,
  email: id === 'l1' ? 'nila@meridian.example' : '',
  createdAt: `2027-01-${String(12 - index).padStart(2, '0')}T06:00:00.000Z`,
}));

const jobExamples = [
  ['0012', 'Colombo Design Expo', 'Arcform Studio', 'In production', '2027-01-16', 'BMICH, Colombo', 'Nadia Fernando', [
    { name: 'Exhibition stand', status: 'In production', proof: 'Proof v3 approved' },
    { name: 'Entrance banner', status: 'Awaiting approval', proof: 'Proof v2 sent' },
  ]],
  ['0011', 'Ceylon Brand Awards', 'Brand Collective', 'Quality check', '2027-01-19', 'Cinnamon Grand, Colombo', 'Ravi Senanayake', [
    { name: 'Stage backdrop', status: 'Quality check', proof: 'Proof v2 approved' },
    { name: 'Directional signs', status: 'Ready for dispatch', proof: 'Proof v1 approved' },
  ]],
  ['0010', 'Southern Hospitality Fair', 'Coastal Hospitality', 'Design', '2027-01-23', 'Galle Fort, Galle', 'Ishara de Silva', [
    { name: 'Welcome wall', status: 'Awaiting approval', proof: 'Proof v1 sent' },
  ]],
  ['0009', 'New Year Retail Campaign', 'Market Lane', 'Ready for dispatch', '2027-01-26', 'Colombo City Centre', 'Ravi Senanayake', [
    { name: 'Window display panels', status: 'Ready for dispatch', proof: 'Proof v2 approved' },
  ]],
  ['0008', 'Product showcase stand', 'Meridian Foods', 'Draft', '2027-02-01', 'SLECC, Colombo', 'Demo Sales', []],
  ['0007', 'Marine Trade Forum', 'Ocean Reach', 'Completed', '2027-01-09', 'Kingsbury, Colombo', 'Nadia Fernando', [
    { name: 'Registration counter', status: 'Completed', proof: 'Proof v1 approved' },
  ]],
  ['0006', 'Island Makers Market', 'Maker House', 'Design', '2027-01-28', 'Viharamahadevi Park', 'Ishara de Silva', [
    { name: 'Vendor wayfinding boards', status: 'Design', proof: 'Proof v1 in progress' },
  ]],
  ['0005', 'Innovation Showcase', 'Ceylon Tech Forum', 'In production', '2027-01-30', 'Trace Expert City', 'Ravi Senanayake', [
    { name: 'Demo station counters', status: 'In production', proof: 'Proof v2 approved' },
  ]],
  ['0004', 'Garden Lifestyle Fair', 'Green Spaces', 'In production', '2027-02-03', 'Diyatha Uyana', 'Samira Jayasinghe', [
    { name: 'Entry arch', status: 'In production', proof: 'Proof v1 approved' },
  ]],
  ['0003', 'Coastal Design Forum', 'Galle Design Guild', 'Completed', '2027-01-07', 'Galle Fort, Galle', 'Nadia Fernando', [
    { name: 'Event backdrop', status: 'Completed', proof: 'Proof v1 approved' },
  ]],
];
const jobs = jobExamples.map(([number, title, company, status, eventDate, venue, owner, items]) => ({
  id: `PF-2027-${number}`, title, company, status, eventDate, venue, owner, items,
  leadId: number === '0008' ? 'l1' : '', createdAt: '2027-01-08T06:00:00.000Z',
}));

export const invoices = [
  { id: 'INV-018', jobId: 'PF-2027-0012', total: 480000, paid: 240000, due: '2027-01-15' },
  { id: 'INV-017', jobId: 'PF-2027-0011', total: 320000, paid: 160000, due: '2027-01-18' },
  { id: 'INV-016', jobId: 'PF-2027-0010', total: 225000, paid: 0, due: '2027-01-22' },
  { id: 'INV-015', jobId: 'PF-2027-0007', total: 285000, paid: 285000, due: '2027-01-09' },
];

export const inventory = [
  { sku: 'MAT-001', name: 'Foam board 5 mm', category: 'Sheet materials', quantity: 48, unit: 'sheets', threshold: 15, location: 'Rack A-01' },
  { sku: 'MAT-002', name: 'Matt vinyl roll', category: 'Print materials', quantity: 8, unit: 'rolls', threshold: 10, location: 'Print store' },
  { sku: 'MAT-003', name: 'MDF 18 mm', category: 'Sheet materials', quantity: 32, unit: 'sheets', threshold: 10, location: 'Rack B-02' },
  { sku: 'MAT-004', name: 'LED strip warm white', category: 'Electrical', quantity: 0, unit: 'reels', threshold: 4, location: 'Bin E-05' },
  { sku: 'MAT-005', name: 'Aluminium frame 2 m', category: 'Hardware', quantity: 26, unit: 'lengths', threshold: 8, location: 'Rack C-01' },
  { sku: 'MAT-006', name: 'Canvas banner media', category: 'Print materials', quantity: 16, unit: 'rolls', threshold: 5, location: 'Print store' },
];

export const employees = [
  { name: 'Nadia Fernando', role: 'Account lead', team: 'Sales', initials: 'NF', status: 'Available' },
  { name: 'Ishara de Silva', role: 'Senior designer', team: 'Design', initials: 'IS', status: 'Assigned' },
  { name: 'Ravi Senanayake', role: 'Workshop supervisor', team: 'Production', initials: 'RS', status: 'Assigned' },
  { name: 'Samira Jayasinghe', role: 'Site lead', team: 'Installation', initials: 'SJ', status: 'On site' },
  { name: 'Maya Gunaratne', role: 'Finance coordinator', team: 'Finance', initials: 'MG', status: 'Available' },
];

const seed = { leads, jobs, quotes: [] };
const workspaceStore = 'workspace';
const stateKey = 'current';
let database;

function restoreWorkspace(record) {
  return record ? { ...record, quotes: record.quotes ?? [] } : structuredClone(seed);
}

function openDatabase() {
  if (!database) database = new Promise((resolve, reject) => {
    const request = indexedDB.open('point-five-trial', 1);
    request.onupgradeneeded = () => request.result.createObjectStore(workspaceStore);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).catch((error) => {
    database = undefined;
    throw error;
  });
  return database;
}

export async function readWorkspace() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(workspaceStore).objectStore(workspaceStore).get(stateKey);
    request.onsuccess = () => resolve(restoreWorkspace(request.result));
    request.onerror = () => reject(request.error);
  });
}

async function writeWorkspace(change) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(workspaceStore, 'readwrite');
    const records = transaction.objectStore(workspaceStore);
    const request = records.get(stateKey);
    let result;
    let failure;
    request.onsuccess = () => {
      const workspace = restoreWorkspace(request.result);
      try {
        result = { workspace, record: change(workspace) };
        records.put(workspace, stateKey);
      } catch (error) {
        failure = error;
        transaction.abort();
      }
    };
    transaction.oncomplete = () => resolve(result);
    transaction.onabort = () => reject(failure || transaction.error || new Error('Changes could not be saved.'));
  });
}

export function addLead(form) {
  const fields = ['title', 'company', 'contact', 'email', 'source', 'eventDate', 'venue', 'notes'];
  const entry = Object.fromEntries(fields.map((field) => [field, String(form.get(field) || '').trim()]));
  if (!entry.title || !entry.company || !entry.contact || !sources.includes(entry.source)) {
    throw new Error('Enter an enquiry title, client, contact name and source.');
  }
  return writeWorkspace((workspace) => {
    const lead = { ...entry, id: crypto.randomUUID(), status: 'New', createdAt: new Date().toISOString() };
    workspace.leads.unshift(lead);
    return lead;
  });
}

export function convertLead(id) {
  return writeWorkspace((workspace) => {
    const lead = workspace.leads.find((entry) => entry.id === id);
    if (!lead) throw new Error('That lead could not be found.');
    const existing = workspace.jobs.find((job) => job.leadId === id);
    if (existing) return existing;

    const year = (lead.eventDate || new Date().toISOString()).slice(0, 4);
    const prefix = `PF-${year}-`;
    const next = 1 + Math.max(0, ...workspace.jobs
      .filter((job) => job.id.startsWith(prefix)).map((job) => Number(job.id.slice(prefix.length))));
    const job = {
      id: prefix + String(next).padStart(4, '0'), title: lead.title, company: lead.company,
      eventDate: lead.eventDate, venue: lead.venue, owner: 'Demo Sales', items: [], status: 'Draft',
      leadId: lead.id, createdAt: new Date().toISOString(),
    };
    workspace.jobs.unshift(job);
    lead.status = 'Converted';
    return job;
  });
}

export function verifyJob(id) {
  return writeWorkspace((workspace) => {
    const job = workspace.jobs.find((record) => record.id === id);
    if (!job || job.status !== 'Draft') throw new Error('Only draft jobs can be verified for quotation.');
    job.verifiedAt ||= new Date().toISOString();
    return job;
  });
}

export function jobReadyForQuote(job) {
  return job.status === 'Draft' && Boolean(job.verifiedAt);
}

function quoteLines(form) {
  const descriptions = form.getAll('description');
  const quantities = form.getAll('quantity');
  const rates = form.getAll('unitPrice');
  if (!descriptions.length || descriptions.length > quoteLineLimit ||
    descriptions.length !== quantities.length || descriptions.length !== rates.length) {
    throw new Error(`A quotation needs 1 to ${quoteLineLimit} line items.`);
  }

  return descriptions.map((entry, index) => {
    const description = String(entry).trim();
    const quantity = Number(quantities[index]);
    const rate = String(rates[index]).trim();
    const unitCents = Math.round(Number(rate) * 100);
    if (!description || description.length > 120 || !Number.isInteger(quantity) || quantity < 1 || quantity > 10000 ||
      !/^\d+(?:\.\d{1,2})?$/.test(rate) || unitCents > 1000000000) {
      throw new Error('Enter a description, a whole quantity, and a valid LKR unit price for each line.');
    }
    return { description, quantity, unitCents };
  });
}

const quoteSteps = {
  submit: { from: quoteStatus.draft, to: quoteStatus.review, label: 'Submitted for approval', team: 'Finance' },
  return: { from: quoteStatus.review, to: quoteStatus.draft, label: 'Returned for changes', team: 'Sales' },
  approve: { from: quoteStatus.review, to: quoteStatus.approved, label: 'Approved', team: 'Sales' },
  sent: { from: quoteStatus.approved, to: quoteStatus.sent, label: 'Sent to client', team: 'Sales' },
};

const quoteEmailPattern = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

export function saveQuote(form, id = '', revision = '') {
  const jobId = String(form.get('jobId') || '');
  const clientEmail = String(form.get('clientEmail') || '').trim();
  const terms = String(form.get('terms') || '').trim();
  const lines = quoteLines(form);
  if (!quoteEmailPattern.test(clientEmail) || clientEmail.length > 150) throw new Error('Enter a valid client email address.');
  if (terms.length > 400) throw new Error('Keep quotation terms within 400 characters.');
  if (quoteTotal(lines) <= 0) throw new Error('The quotation total must be greater than zero.');

  return writeWorkspace((workspace) => {
    const job = workspace.jobs.find((record) => record.id === jobId);
    if (!job || !jobReadyForQuote(job)) throw new Error('Verify this draft job before preparing its quotation.');
    const existing = workspace.quotes.find((quote) => quote.jobId === jobId);
    const now = new Date().toISOString();
    if (id) {
      if (existing?.id !== id || existing.status !== quoteStatus.draft || String(existing.revision) !== revision) {
        throw new Error('The quotation changed. Reopen it to make further edits.');
      }
      Object.assign(existing, { clientEmail, terms, lines, revision: existing.revision + 1 });
      existing.history.push({ label: 'Draft updated', team: 'Finance', at: now });
      return existing;
    }
    if (existing) throw new Error('Finance already has a quotation for this job.');

    const quote = {
      id: job.id.replace(/^PF-/, 'QT-'), jobId, clientEmail, terms, lines, status: quoteStatus.draft, revision: 1,
      history: [{ label: 'Draft created', team: 'Finance', at: now }],
    };
    workspace.quotes.unshift(quote);
    return quote;
  });
}

export function advanceQuote(id, revision, step, note = '') {
  if (!Object.hasOwn(quoteSteps, step)) throw new Error('This quotation action is unavailable.');
  const change = quoteSteps[step];
  if (step === 'return' && (!note || note.length > 300)) throw new Error('Enter a reason for returning the quotation.');
  return writeWorkspace((workspace) => {
    const quote = workspace.quotes.find((record) => record.id === id);
    if (!quote || String(quote.revision) !== revision || quote.status !== change.from) {
      throw new Error('The quotation changed. Reopen it and check its current status.');
    }
    quote.status = change.to;
    quote.revision += 1;
    quote.history.push({ label: change.label, team: change.team, at: new Date().toISOString(), ...(note ? { note } : {}) });
    return quote;
  });
}
