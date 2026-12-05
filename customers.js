// Kiểm tra quyền Admin
const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

// Dữ liệu khách hàng mẫu lưu vào localStorage
if (!localStorage.getItem('bs_customers')) {
  localStorage.setItem('bs_customers', JSON.stringify([
    { id: 'KH001', name: 'Nguyễn Lan Anh', email: 'lananh@gmail.com', phone: '0912345678', totalSpent: 8200000 },
    { id: 'KH002', name: 'Trần Minh Thư', email: 'minhthu@gmail.com', phone: '0987654321', totalSpent: 3650000 },
    { id: 'KH003', name: 'Lê Hoàng Nam', email: 'hoangnam@gmail.com', phone: '0905112233', totalSpent: 1450000 },
    { id: 'KH004', name: 'Phạm Bảo Trâm', email: 'baotram@gmail.com', phone: '0938445566', totalSpent: 520000 },
    { id: 'KH005', name: 'Đỗ Gia Huy', email: 'giahuy@gmail.com', phone: '0977889900', totalSpent: 5100000 }
  ]));
}

// Tính hạng thẻ dựa trên tổng chi tiêu
function getMemberRank(spent) {
  const amount = Number(spent || 0);
  if (amount >= 7000000) return { label: '💎 Kim cương', bg: '#dbeafe', color: '#1d4ed8' };
  if (amount >= 3000000) return { label: '🥇 Vàng', bg: '#fef3c7', color: '#b45309' };
  if (amount >= 1000000) return { label: '🥈 Bạc', bg: '#f1f5f9', color: '#334155' };
  return { label: '🌱 Thành viên', bg: '#dcfce7', color: '#15803d' };
}

function getCustomers() {
  return JSON.parse(localStorage.getItem('bs_customers')) || [];
}

function saveCustomers(list) {
  localStorage.setItem('bs_customers', JSON.stringify(list));
}

// Render danh sách khách hàng (có hỗ trợ tìm kiếm)
function renderCustomers(keyword = '') {
  const key = keyword.trim().toLowerCase();
  const list = getCustomers().filter(c =>
    c.name.toLowerCase().includes(key) ||
    c.email.toLowerCase().includes(key) ||
    c.phone.toLowerCase().includes(key) ||
    c.id.toLowerCase().includes(key)
  );

  const tbody = document.getElementById('customerTableBody');
  if (list.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:#64748b;">Không tìm thấy khách hàng phù hợp.</td></tr>';
    return;
  }

  tbody.innerHTML = list.map(c => {
    const rank = getMemberRank(c.totalSpent);
    return `
      <tr>
        <td><strong>${c.id}</strong></td>
        <td>${c.name}</td>
        <td>${c.email}</td>
        <td>${c.phone}</td>
        <td><strong>${Number(c.totalSpent).toLocaleString('vi-VN')}đ</strong></td>
        <td>
          <span class="badge-rank" style="background:${rank.bg}; color:${rank.color};">
            ${rank.label}
          </span>
        </td>
        <td>
          <button type="button" class="btn-sm" onclick="openEditCustomer('${c.id}')">✏️ Sửa</button>
        </td>
      </tr>
    `;
  }).join('');
}

// Tìm kiếm trực tiếp khi gõ
document.getElementById('searchInput').addEventListener('input', function (e) {
  renderCustomers(e.target.value);
});

// Mở modal sửa thông tin
const editModal = document.getElementById('editCusModal');
const editMsg = document.getElementById('editMsg');

window.openEditCustomer = function (id) {
  const cus = getCustomers().find(item => item.id === id);
  if (!cus) return;

  editMsg.style.display = 'none';
  document.getElementById('editId').value = cus.id;
  document.getElementById('editName').value = cus.name;
  document.getElementById('editEmail').value = cus.email;
  document.getElementById('editPhone').value = cus.phone;
  document.getElementById('editSpent').value = cus.totalSpent;
  editModal.classList.add('open');
};

document.getElementById('btnCloseEdit').onclick = () => editModal.classList.remove('open');

// Lưu chỉnh sửa & tự cập nhật hạng thẻ
document.getElementById('editCusForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const id = document.getElementById('editId').value;
  const list = getCustomers();
  const idx = list.findIndex(item => item.id === id);
  if (idx === -1) return;

  list[idx].name = document.getElementById('editName').value.trim();
  list[idx].email = document.getElementById('editEmail').value.trim();
  list[idx].phone = document.getElementById('editPhone').value.trim();
  list[idx].totalSpent = Number(document.getElementById('editSpent').value) || 0;

  saveCustomers(list);
  renderCustomers(document.getElementById('searchInput').value);

  editMsg.textContent = 'Đã cập nhật thông tin và hạng thẻ!';
  editMsg.style.display = 'block';
  setTimeout(() => editModal.classList.remove('open'), 800);
});

renderCustomers();