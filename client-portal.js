(() => {
  const buttons = document.querySelectorAll('.mode-btn');
  const client = document.getElementById('client-view');
  const admin = document.getElementById('admin-view');
  buttons.forEach(button => button.addEventListener('click', () => {
    const isClient = button.dataset.mode === 'client';
    buttons.forEach(item => item.classList.toggle('active', item === button));
    client.classList.toggle('hidden', !isClient);
    admin.classList.toggle('hidden', isClient);
  }));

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
  picker.addEventListener('change', () => {
    selected.replaceChildren();
    if (!picker.files.length) {
      const note=document.createElement('span'); note.className='footnote'; note.textContent='No file selected.'; selected.appendChild(note); return;
    }
    Array.from(picker.files).forEach(file => {
      const item=document.createElement('div'); item.className='selected-file';
      const name=document.createElement('span'); name.textContent=file.name;
      const size=document.createElement('small'); size.textContent=(file.size/1024).toFixed(0)+' KB · selected locally only';
      item.append(name,size); selected.appendChild(item);
    });
    window.alert('Files are selected locally for this preview only. Nothing has been uploaded or stored. Do not select real client documents.');
  });
})();