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

  // Interactive individual client files. Demo data is held in memory for this page session only.
  const detailPanel = document.getElementById('client-detail-panel');
  const closeDetail = document.getElementById('close-client-detail');
  let currentClientRow = null;
  const clientRecords = new WeakMap();
  const today = '2026-12-30';
  const getRecord = row => {
    if (!clientRecords.has(row)) {
      const name = row.querySelector('td strong')?.textContent || 'Client';
      const contactText = row.querySelector('td small')?.textContent || '';
      const split = contactText.split(' · ');
      const packageValue = row.querySelector('.row-package')?.value || 'basic';
      const paymentValue = row.querySelector('.row-payment')?.value || 'Unpaid';
      const statusValue = row.querySelector('.row-status')?.value || 'Active';
      clientRecords.set(row, {
        name, email: split[0] || '', phone: split.slice(1).join(' · ') || '',
        documents: [{name:'Income records',status:'Received'},{name:'Expense evidence',status:'Received'},{name:'Bank summary',status:'Requested'}], uploadedFiles: [],
        transactions: [{description:'Sample driving income',type:'income',category:'Driving income',date:today,amount:18450},{description:'Sample business costs',type:'expense',category:'Business expenses',date:today,amount:4280}],
        payments: paymentValue === 'Paid' ? [{amount:packageValue==='basic'?80:160,date:today,reference:'Sample payment'}] : [],
        notes: [], paymentStatus:paymentValue, packageValue, statusValue
      });
    }
    return clientRecords.get(row);
  };
  const fmtMoney = value => '£' + Number(value).toLocaleString('en-GB',{minimumFractionDigits:2,maximumFractionDigits:2});
  const fmtDate = value => value ? new Date(value+'T12:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}) : '—';
  const safeCell = (row, value, className) => { const td=document.createElement('td'); if(className)td.className=className; td.textContent=value; row.appendChild(td); return td; };
  function renderClientFile(row) {
    const data=getRecord(row); currentClientRow=row;
    const packageValue=row.querySelector('.row-package')?.value || data.packageValue;
    const paymentValue=row.querySelector('.row-payment')?.value || data.paymentStatus;
    const statusValue=row.querySelector('.row-status')?.value || data.statusValue;
    data.packageValue=packageValue; data.paymentStatus=paymentValue; data.statusValue=statusValue;
    document.getElementById('detail-client-name').textContent=data.name;
    document.getElementById('detail-client-contact').textContent=[data.email,data.phone].filter(Boolean).join(' · ');
    document.getElementById('detail-contact-display').textContent=[data.email,data.phone].filter(Boolean).join(' · ');
    document.getElementById('detail-package').textContent=packageValue==='basic'?'Self Assessment · Basic':'MTD / Full';
    document.getElementById('detail-payment').textContent=paymentValue;
    document.getElementById('detail-status').textContent=statusValue;
    const paymentHistorySummary = document.getElementById('detail-payment-history');
    if (paymentHistorySummary) paymentHistorySummary.textContent=paymentValue+' · Demo';
    document.getElementById('detail-outstanding').textContent=statusValue==='Awaiting documents'?'Documents are outstanding. Follow up with the client.':statusValue==='On hold'?'Account is on hold. Review the reason before proceeding.':statusValue==='Completed'?'Account marked completed. Check that all filing and payment tasks are closed.':'Review the document checklist for any outstanding items.';
    const docList=document.getElementById('detail-document-list'); docList.replaceChildren();
    data.documents.forEach(doc=>{const li=document.createElement('li');const name=document.createElement('span');name.textContent=doc.name;const select=document.createElement('select');select.className='detail-doc-status';['Requested','Received','Not required'].forEach(v=>{const o=document.createElement('option');o.textContent=v;select.appendChild(o)});select.value=doc.status;select.addEventListener('change',()=>{doc.status=select.value;});li.append(name,select);docList.appendChild(li)});

    const uploadedRows=document.getElementById('client-uploaded-doc-rows');
    const uploadedCount=document.getElementById('uploaded-doc-count');
    if(uploadedRows){
      uploadedRows.replaceChildren();
      if(!data.uploadedFiles.length){const empty=document.createElement('tr');const cell=document.createElement('td');cell.colSpan=5;cell.className='muted';cell.textContent='No documents added to this demo client.';empty.appendChild(cell);uploadedRows.appendChild(empty)}
      data.uploadedFiles.forEach((fileRecord,index)=>{
        const tr=document.createElement('tr');
        const fileCell=document.createElement('td');const fileName=document.createElement('strong');fileName.textContent=fileRecord.name;const fileSize=document.createElement('small');fileSize.textContent=(fileRecord.size/1024).toFixed(1)+' KB';fileCell.append(fileName,fileSize);
        const categoryCell=document.createElement('td');categoryCell.textContent=fileRecord.category;
        const statusCell=document.createElement('td');const statusSelect=document.createElement('select');statusSelect.className='uploaded-review-status';['Awaiting review','Reviewed','Needs clarification'].forEach(value=>{const option=document.createElement('option');option.textContent=value;statusSelect.appendChild(option)});statusSelect.value=fileRecord.reviewStatus;statusSelect.addEventListener('change',()=>{fileRecord.reviewStatus=statusSelect.value});statusCell.appendChild(statusSelect);
        const noteCell=document.createElement('td');const noteInput=document.createElement('input');noteInput.className='uploaded-doc-note';noteInput.maxLength=160;noteInput.placeholder='Add note…';noteInput.value=fileRecord.note||'';noteInput.addEventListener('change',()=>{fileRecord.note=noteInput.value.trim()});noteCell.appendChild(noteInput);
        const actionCell=document.createElement('td');const view=document.createElement('button');view.type='button';view.className='text-btn uploaded-view-btn';view.textContent='View';view.addEventListener('click',()=>{if(fileRecord.url){const opened=window.open(fileRecord.url,'_blank','noopener');if(!opened){const link=document.createElement('a');link.href=fileRecord.url;link.download=fileRecord.name;link.click()}}});actionCell.appendChild(view);
        tr.append(fileCell,categoryCell,statusCell,noteCell,actionCell);uploadedRows.appendChild(tr);
      });
      uploadedCount.textContent=data.uploadedFiles.length+' file'+(data.uploadedFiles.length===1?'':'s');
    }
    const txRows=document.getElementById('detail-transaction-rows');txRows.replaceChildren();
    let inc=0,exp=0;data.transactions.forEach(tx=>{if(tx.type==='income')inc+=tx.amount;else exp+=tx.amount;const tr=document.createElement('tr');safeCell(tr,tx.description);safeCell(tr,tx.type==='income'?'Income':'Expense');safeCell(tr,fmtDate(tx.date));safeCell(tr,(tx.type==='income'?'+':'−')+fmtMoney(tx.amount),'right '+(tx.type==='income'?'positive':''));txRows.appendChild(tr)});
    document.getElementById('detail-total-income').textContent=fmtMoney(inc);document.getElementById('detail-total-expenses').textContent=fmtMoney(exp);document.getElementById('detail-total-profit').textContent=fmtMoney(inc-exp);
    const payList=document.getElementById('detail-payment-list');payList.replaceChildren();let paid=0;data.payments.forEach(pay=>{paid+=pay.amount;const li=document.createElement('li');const label=document.createElement('span');label.textContent=fmtDate(pay.date)+' · '+(pay.reference||'Payment');const amount=document.createElement('strong');amount.textContent=fmtMoney(pay.amount);li.append(label,amount);payList.appendChild(li)});if(!data.payments.length){const li=document.createElement('li');li.textContent='No payments recorded yet.';payList.appendChild(li)}document.getElementById('detail-paid-total').textContent=fmtMoney(paid);
    const notes=document.getElementById('detail-notes-list');notes.replaceChildren();if(!data.notes.length){const p=document.createElement('p');p.className='muted';p.textContent='No notes added yet.';notes.appendChild(p)}else data.notes.forEach(note=>{const p=document.createElement('p');p.className='saved-note';const time=document.createElement('strong');time.textContent=fmtDate(note.date)+' · ';p.append(time,document.createTextNode(note.text));notes.appendChild(p)});
    document.getElementById('detail-contact-form').classList.add('hidden');document.getElementById('detail-note').value='';detailPanel.classList.remove('hidden');detailPanel.scrollIntoView({behavior:'smooth',block:'nearest'});
  }
  if(managedRows&&detailPanel){
    managedRows.addEventListener('click',event=>{const button=event.target.closest('.view-client-btn');if(button)renderClientFile(button.closest('tr'))});
    managedRows.addEventListener('change',event=>{const row=event.target.closest('tr');if(!row)return;const d=getRecord(row);if(event.target.classList.contains('row-package'))d.packageValue=event.target.value;if(event.target.classList.contains('row-payment'))d.paymentStatus=event.target.value;if(event.target.classList.contains('row-status'))d.statusValue=event.target.value;if(row===currentClientRow)renderClientFile(row)});
    closeDetail?.addEventListener('click',()=>detailPanel.classList.add('hidden'));
    document.getElementById('edit-client-contact').addEventListener('click',()=>{const d=getRecord(currentClientRow);document.getElementById('detail-edit-name').value=d.name;document.getElementById('detail-edit-email').value=d.email;document.getElementById('detail-edit-phone').value=d.phone;document.getElementById('detail-contact-form').classList.remove('hidden')});
    document.getElementById('cancel-contact-edit').addEventListener('click',()=>document.getElementById('detail-contact-form').classList.add('hidden'));
    document.getElementById('detail-contact-form').addEventListener('submit',e=>{e.preventDefault();if(!currentClientRow)return;const d=getRecord(currentClientRow);d.name=document.getElementById('detail-edit-name').value.trim();d.email=document.getElementById('detail-edit-email').value.trim();d.phone=document.getElementById('detail-edit-phone').value.trim();currentClientRow.querySelector('td strong').textContent=d.name;currentClientRow.querySelector('td small').textContent=[d.email,d.phone].join(' · ');document.getElementById('detail-contact-form').classList.add('hidden');renderClientFile(currentClientRow)});

    document.getElementById('client-upload-form').addEventListener('submit',e=>{
      e.preventDefault();
      if(!currentClientRow)return;
      const picker=document.getElementById('client-upload-file');
      const file=picker.files&&picker.files[0];
      if(!file){window.alert('Choose a file first.');return}
      if(file.size>10*1024*1024){window.alert('Please choose a file smaller than 10 MB for this demo.');return}
      const allowed=/\.(pdf|jpe?g|png|docx?|xlsx?|csv)$/i;
      if(!allowed.test(file.name)){window.alert('This file type is not supported in the demo.');return}
      const url=URL.createObjectURL(file);
      getRecord(currentClientRow).uploadedFiles.push({name:file.name,size:file.size,type:file.type,category:document.getElementById('client-upload-category').value,reviewStatus:'Awaiting review',note:'',url});
      e.target.reset();
      renderClientFile(currentClientRow);
    });
    document.getElementById('add-document-form').addEventListener('submit',e=>{e.preventDefault();if(!currentClientRow)return;const input=document.getElementById('new-document-name');const name=input.value.trim();if(!name)return;getRecord(currentClientRow).documents.push({name,status:'Requested'});input.value='';renderClientFile(currentClientRow)});
    document.getElementById('detail-transaction-form').addEventListener('submit',e=>{e.preventDefault();if(!currentClientRow)return;const d=getRecord(currentClientRow);const type=document.getElementById('detail-entry-type').value;const description=document.getElementById('detail-entry-description').value.trim();const category=document.getElementById('detail-entry-category').value.trim();const date=document.getElementById('detail-entry-date').value;const amount=Number(document.getElementById('detail-entry-amount').value);if(!description||!category||!date||!Number.isFinite(amount)||amount<=0)return;d.transactions.push({type,description,category,date,amount});e.target.reset();document.getElementById('detail-entry-date').value=today;renderClientFile(currentClientRow)});
    document.getElementById('detail-payment-form').addEventListener('submit',e=>{e.preventDefault();if(!currentClientRow)return;const amount=Number(document.getElementById('detail-payment-amount').value);const date=document.getElementById('detail-payment-date').value;const reference=document.getElementById('detail-payment-reference').value.trim();if(!Number.isFinite(amount)||amount<=0||!date)return;getRecord(currentClientRow).payments.push({amount,date,reference});e.target.reset();document.getElementById('detail-payment-date').value=today;renderClientFile(currentClientRow)});
    document.getElementById('detail-note-form').addEventListener('submit',e=>{e.preventDefault();if(!currentClientRow)return;const input=document.getElementById('detail-note');const text=input.value.trim();if(!text)return;getRecord(currentClientRow).notes.push({text,date:today});renderClientFile(currentClientRow)});
  }

});
