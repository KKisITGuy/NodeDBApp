
// public/js/index.js
(async function(){
  const tbody = document.getElementById('customers-tbody');

  async function load() {
    tbody.innerHTML = `<tr><td colspan="4">Loading...</td></tr>`;
    const res = await fetch(`${API_BASE}/customers`);
    const data = await res.json();

    if (!Array.isArray(data) || data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4">No customers found.</td></tr>`;
      return;
    }

    tbody.innerHTML = '';
    data.forEach((row, idx) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td>${row.fullname ?? ''}</td>
        <td>${row.addressline ?? ''}</td>
        <td>
          <a class="btn" href="./view.html?id=${row.customerid}">View</a>
          <a class="btn" href="./edit.html?id=${row.customerid}">Edit</a>
          <button class="btn danger" data-del="${row.customerid}">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });

    tbody.querySelectorAll('button[data-del]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-del');
        if (confirm('Delete this customer?')) {
          const res = await fetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' });
          if (res.ok) {
            await load();
          } else {
            alert('Delete failed.');
          }
        }
      });
    });
  }

  await load();
})();
