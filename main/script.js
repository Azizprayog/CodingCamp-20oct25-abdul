// main/script.js
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('nameModal');
  const visitorInput = document.getElementById('visitorName');
  const saveBtn = document.getElementById('saveName');
  const heroTitle = document.getElementById('heroTitle');

  const contactForm = document.getElementById('contactForm');
  const contactName = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const fillBtn = document.getElementById('fillSample');
  const sent = document.getElementById('sentMessages');
  const formStatus = document.getElementById('formStatus');

  function showModal(){
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(()=> visitorInput.focus(), 80);
  }
  function hideModal(){
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // restore if already saved
  const stored = (localStorage.getItem('visitorName') || '').trim();
  if (stored){
    heroTitle.textContent = `Hi ${stored}, Welcome To Website`;
    if (contactName) contactName.value = stored;
    hideModal();
  } else {
    showModal();
  }

  // save name when click
  saveBtn.addEventListener('click', ()=>{
    const v = (visitorInput.value || '').trim();
    if (!v){
      alert('Silakan isi nama terlebih dahulu');
      visitorInput.focus();
      return;
    }
    localStorage.setItem('visitorName', v);
    heroTitle.textContent = `Hi ${v}, Welcome To Website`;
    if (contactName) contactName.value = v;
    hideModal();
  });

  // enter triggers save
  visitorInput.addEventListener('keydown', (e)=>{
    if (e.key === 'Enter'){
      e.preventDefault();
      saveBtn.click();
    }
  });

  // fill example
  fillBtn.addEventListener('click', ()=>{
    if (contactName) contactName.value = 'Harf Example';
    if (emailInput) emailInput.value = 'harf@example.com';
    if (messageInput) messageInput.value = 'Halo, saya tertarik dengan layanan Anda.';
  });

  // submit contact form (simulate sending)
  contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    formStatus.textContent = '';
    const name = (contactName && contactName.value || '').trim();
    const email = (emailInput && emailInput.value || '').trim();
    const msg = (messageInput && messageInput.value || '').trim();
    if (!name || !email || !msg){
      formStatus.style.color = 'crimson';
      formStatus.textContent = 'Mohon isi semua field yang wajib.';
      return;
    }
    // add to sent messages
    const wrap = document.createElement('div');
    wrap.className = 'msg';
    wrap.innerHTML = `<strong>${escapeHtml(name)}</strong><div class="kecil">${escapeHtml(email)}</div><p>${escapeHtml(msg)}</p>`;
    const empty = sent.querySelector('.empty');
    if (empty) empty.remove();
    sent.prepend(wrap);

    formStatus.style.color = 'green';
    formStatus.textContent = 'Pesan berhasil dikirim (simulasi).';
    // clear message and email
    emailInput.value = '';
    messageInput.value = '';
  });

  function escapeHtml(s){
    return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  }
});
