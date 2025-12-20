
// public/js/edit.js
(async function(){
  const id = getParam('id');
  if (!id) { alert('Missing id'); history.back(); return; }

  // Load current values
  const res = await fetch(`${API_BASE}/customers/${id}`);
  if (!res.ok) { alert('Not found'); history.back(); return; }
  const c = await res.json();
  $('#customerid').value = c.customerid ?? '';
  $('#fullname').value = c.fullname ?? '';
  $('#addressline').value = c.addressline ?? '';
  $('#emailaddress').value = c.emailaddress ?? '';
  $('#mobilephoneno').value = c.mobilephoneno ?? '';
  $('#birthdate').value = formatDateForInput(c.birthdate);

  // Save
  document.getElementById('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const payload = {
      fullname: $('#fullname').value.trim() || null,
      addressline: $('#addressline').value.trim() || null,
      emailaddress: $('#emailaddress').value.trim() || null,
      mobilephoneno: $('#mobilephoneno').value.trim() || null,
      birthdate: $('#birthdate').value || null
    };

    const putRes = await fetch(`${API_BASE}/customers/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });

    if (putRes.ok) {
      window.location.href = './index.html';
    } else {
      const err = await putRes.json().catch(() => ({}));
      alert(err.error || 'Update failed.');
    }
  });
})();
