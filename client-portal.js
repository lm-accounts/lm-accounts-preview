document.addEventListener('DOMContentLoaded', () => {
  const buttons = document.querySelectorAll('.mode-btn');
  const client = document.getElementById('client-view');
  const admin = document.getElementById('admin-view');
  buttons.forEach(button => button.addEventListener('click', () => {
    const isClient = button.dataset.mode === 'client';
    buttons.forEach(item => item.classList.toggle('active', item === button));
    client.classList.toggle('hidden', !isClient);
    admin.classList.toggle('hidden', isClient);
  }));

  // Demo access-level switch: both tiers use the same underlying records model,
  // but only the Full tier exposes transaction-level bookkeeping and MTD tracking.
  const accessButtons = document.querySelectorAll('.access-btn');
  const fullNotes = document.getElementById('full-access-note');
  const basicNotes = document.getElementById('basic-access-note');
  const fullOnly = document.querySelectorAll('.full-access-only');
  const basicOnly = document.querySelectorAll('.basic-access-only');
  function setAccess(level) {
    const isFull = level === 'full';
    accessButtons.forEach(button => {
      const active = button.dataset.access === level;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    fullOnly.forEach(element => element.classList.toggle('hidden', !isFull));
    basicOnly.forEach(element => element.classList.toggle('hidden', isFull));
    fullNotes.classList.toggle('hidden', !isFull);
    basicNotes.classList.toggle('hidden', isFull);
  }
  accessButtons.forEach(button => button.addEventListener('click', () => setAccess(button.dataset.access)));
  setAccess('full');

  const entryForm = document.getElementById('entry-form');
  const showForm = document.getElementById('show-entry-form');
  const cancel = document.getElementById('cancel-entry');
  const rows = document.getElementById('transaction-rows');
  const incomeValue = document.querySelector('.stat-grid .stat:nth-child(1) strong');
  const expenseValue = document.querySelector('.stat-grid .stat:nth-child(2) strong');
  const profitValue = document.querySelector('.stat-grid .stat:nth-child(3) strong');
  const incomeBar = document.querySelector('.income-bar');
  const expenseBar = document.querySelector('.expense-bar');
  let income = 18450, expenses = 4280;
  const money = value => '£' + value.toLocaleString('en-GB', {minimumFractionDigits:2, maximumFractionDigits:2});
  const dateText = value => new Date(value + 'T12:00:00').toLocaleDateString('en-GB', {day:'2-digit',month:'short',year:'numeric'});
  showForm.addEventListener('click', () => { entryForm.classList.toggle('hidden'); if (!entryForm.classList.contains('hidden')) document.getElementById('entry-description').focus(); });
  cancel.addEventListener('click', () => { entryForm.reset(); entryForm.classList.add('hidden'); });
  entryForm.addEventListener('submit', event => {
    event.preventDefault();
    const type = document.getElementById('entry-type').value;
    const description = document.getElementById('entry-description').value.trim();
    const category = document.getElementById('entry-category').value;
    const date = document.getElementById('entry-date').value;
    const amount = Number(document.getElementById('entry-amount').value);
    if (!description || !date || !Number.isFinite(amount) || amount <= 0) return;
    if (type === 'income') income += amount; else expenses += amount;
    const tr = document.createElement('tr');
    tr.dataset.type = type; tr.dataset.amount = String(amount);
    const values = [description, category, dateText(date)];
    values.forEach(value => { const td=document.createElement('td'); td.textContent=value; tr.appendChild(td); });
    const amountCell=document.createElement('td');
    amountCell.className='right ' + (type === 'income' ? 'positive' : '');
    amountCell.textContent=(type === 'income' ? '+' : '−') + money(amount);
    tr.appendChild(amountCell); rows.prepend(tr);
    incomeValue.textContent=money(income); expenseValue.textContent=money(expenses); profitValue.textContent=money(income-expenses);
    const scale=Math.max(income,expenses,1);
    incomeBar.style.width=(income/scale*100)+'%'; expenseBar.style.width=(expenses/scale*100)+'%';
    entryForm.reset(); entryForm.classList.add('hidden');
    document.getElementById('entry-date').value='2026-12-30';
    window.alert('Demo entry added to this page only. It has not been saved to a secure account.');
  });

  const picker = document.getElementById('document-picker');
  const selected = document.getElementById('selected-documents');
  const uploadLabel = document.querySelector('label[for="document-picker"]');
  picker.addEventListener('change', () => {
    selected.replaceChildren();
    if (!picker.files || picker.files.length === 0) {
      const note=document.createElement('span'); note.className='footnote'; note.textContent='No file selected.'; selected.appendChild(note);
      uploadLabel.textContent='＋ Choose document to upload';
      return;
    }
    uploadLabel.textContent='＋ Choose another document';
    Array.from(picker.files).forEach(file => {
      const item=document.createElement('div'); item.className='selected-file';
      const name=document.createElement('span'); name.textContent=file.name;
      const size=document.createElement('small'); size.textContent=(file.size/1024).toFixed(0)+' KB · selected locally only';
      item.append(name,size); selected.appendChild(item);
    });
    window.alert('File selected for this preview only. It has not been uploaded or stored. Do not select real client documents.');
  });
  // Admin client-management demo: rows and edits exist only for this page session.
  const clientForm = document.getElementById('client-form');
  const clientFormToggle = document.getElementById('toggle-client-form');
  const clientFormCancel = document.getElementById('cancel-client-form');
  const managedRows = document.getElementById('managed-client-rows');
  if (clientForm && clientFormToggle && managedRows) {
    clientFormToggle.addEventListener('click', () => {
      clientForm.classList.toggle('hidden');
      if (!clientForm.classList.contains('hidden')) document.getElementById('client-name').focus();
    });
    clientFormCancel.addEventListener('click', () => {
      clientForm.reset();
      clientForm.classList.add('hidden');
    });
    clientForm.addEventListener('submit', event => {
      event.preventDefault();
      const name = document.getElementById('client-name').value.trim();
      const email = document.getElementById('client-email').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      const pack = document.getElementById('client-package').value;
      const payment = document.getElementById('client-payment').value;
      const status = document.getElementById('client-status').value;
      if (!name || !email || !phone) return;
      const tr = document.createElement('tr');
      const contact = document.createElement('td');
      const strong = document.createElement('strong'); strong.textContent = name;
      const small = document.createElement('small'); small.textContent = email + ' · ' + phone;
      contact.append(strong, small);
      const packageCell = document.createElement('td');
      const packageSelect = document.createElement('select'); packageSelect.className = 'row-package';
      packageSelect.innerHTML = '<option value="basic">Self Assessment · Basic</option><option value="full">MTD / Full</option>';
      packageSelect.value = pack; packageCell.appendChild(packageSelect);
      const paymentCell = document.createElement('td');
      const paymentSelect = document.createElement('select'); paymentSelect.className = 'row-payment';
      ['Paid','Unpaid','Part-paid','Refunded'].forEach(value => { const option=document.createElement('option'); option.textContent=value; paymentSelect.appendChild(option); });
      paymentSelect.value=payment; paymentCell.appendChild(paymentSelect);
      const statusCell = document.createElement('td');
      const statusSelect = document.createElement('select'); statusSelect.className = 'row-status';
      ['Active','Awaiting documents','On hold','Completed'].forEach(value => { const option=document.createElement('option'); option.textContent=value; statusSelect.appendChild(option); });
      statusSelect.value=status; statusCell.appendChild(statusSelect);
      const actionCell = document.createElement('td');
      const viewButton = document.createElement('button'); viewButton.type='button'; viewButton.className='text-btn view-client-btn'; viewButton.textContent='View file'; actionCell.appendChild(viewButton);
      tr.append(contact, packageCell, paymentCell, statusCell, actionCell);
      managedRows.prepend(tr);
      clientForm.reset(); clientForm.classList.add('hidden');
      window.alert('Demo client added to this page only. The record has not been saved to a secure client database.');
    });
  }

  // Individual client file preview. All displayed records are fictional demo data.
  const detailPanel = document.getElementById('client-detail-panel');
  const closeDetail = document.getElementById('close-client-detail');
  if (managedRows && detailPanel) {
    managedRows.addEventListener('click', event => {
      const button = event.target.closest('.view-client-btn');
      if (!button) return;
      const row = button.closest('tr');
      const name = row.querySelector('td strong')?.textContent || 'Client';
      const contact = row.querySelector('td small')?.textContent || 'No contact details';
      const packageValue = row.querySelector('.row-package')?.selectedOptions[0]?.textContent || 'Not set';
      const paymentValue = row.querySelector('.row-payment')?.value || 'Not set';
      const statusValue = row.querySelector('.row-status')?.value || 'Not set';
      document.getElementById('detail-client-name').textContent = name;
      document.getElementById('detail-client-contact').textContent = contact;
      document.getElementById('detail-package').textContent = packageValue;
      document.getElementById('detail-payment').textContent = paymentValue;
      document.getElementById('detail-status').textContent = statusValue;
      document.getElementById('detail-payment-history').textContent = paymentValue + ' · Demo';
      document.getElementById('detail-outstanding').textContent = statusValue === 'Awaiting documents' ? 'Documents are outstanding. Follow up with the client.' : statusValue === 'On hold' ? 'Account is on hold. Review the reason before proceeding.' : statusValue === 'Completed' ? 'Account marked completed. Check that all filing and payment tasks are closed.' : 'No specific follow-up is recorded in this demo file.';
      document.getElementById('detail-note').value = '';
      detailPanel.classList.remove('hidden');
      detailPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
    });
    closeDetail?.addEventListener('click', () => detailPanel.classList.add('hidden'));
  }

});
