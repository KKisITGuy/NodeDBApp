
// public/js/view.js
(async function(){
  const id = getParam('id');
  if (!id) {
    alert('Missing id'); history.back(); return;
  }
  const res = await fetch(`${API_BASE}/customers/${id}`);
  if (!res.ok) { alert('Not found'); history.back(); return; }
  const c = await res.json();

  $('#customerid').value = c.customerid ?? '';
  $('#fullname').value = c.fullname ?? '';
  $('#addressline').value = c.addressline ?? '';
  $('#emailaddress').value = c.emailaddress ?? '';
  $('#mobilephoneno').value = c.mobilephoneno ?? '';
  $('#birthdate').value = formatDateForInput(c.birthdate);
})();
