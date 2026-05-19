function showTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  window.scrollTo({ top: document.querySelector('.tabs-bar').offsetTop - 60, behavior: 'smooth' });
}

function toggleAcc(head) {
  const item = head.parentElement;
  const isOpen = item.classList.contains('open');
  item.closest('.accordion').querySelectorAll('.acc-item').forEach(a => a.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}