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
  document.getElementById('upload-demo').addEventListener('click', () => {
    window.alert('Document upload is not connected in this preview. Please do not select or submit real client documents.');
  });
})();