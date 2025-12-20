
// public/js/add.js
(function(){
  const form = document.getElementById('form');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      fullname: $('#fullname').value.trim(),
      addressline: $('#addressline').value.trim() || null,
      emailaddress: $('#emailaddress').value.trim() || null,
      mobilephoneno: $('#mobilephoneno').value.trim() || null,
      birthdate: $('#birthdate').value || null
    };

    if (!payload.fullname) {
      alert('Full Name is required.');
      return;
    }

    const res = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      window.location.href = './index.html';
    } else {
      const err = await res.json().catch(() => ({}));
      alert(err.error || 'Save failed.');
    }
  });
})();
