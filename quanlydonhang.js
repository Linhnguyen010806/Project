const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const ORDERS_KEY = 'hanami_orders';
const CUSTOMERS_KEY = 'hanami_customers';
const INVENTORY_KEY = 'hanami_inventory';

const SACH_THEO_KHO = [
  { id: 'ngk', name: 'Nhà giả kim', price: 109000 },
  { id: 'cam', name: 'Cây cam ngọt của tôi', price: 120000 },
  { id: 'tdnvc', name: 'Tư duy nhanh và chậm', price: 189000 },
  { id: 'dnt', name: 'Đắc Nhân Tâm', price: 86000 },
  { id: 'ngcntb', name: 'Người giàu có nhất thành Babylon', price: 99000 },
  { id: 'tlhtc', name: 'Tâm lý học thành công', price: 199000 },
  { id: 'tdn', name: 'Tư duy ngược', price: 139000 },
  { id: 'mhtn', name: '60 đề minh họa Tốt nghiệp THPT 2026', price: 199000 },
  { id: 'td', name: 'Tắt đèn', price: 75000 },
  { id: 'ove', name: 'Người đàn ông mang tên Ove', price: 145000 }
];

const CUSTOMERS_25 = [
  { name: 'Trần Minh Thư', phone: '0977889900', email: 'minhthu@gmail.com', address: '15 Trần Phú, Ba Đình, Hà Nội' },
  { name: 'Lê Hoàng Nam', phone: '0912345678', email: 'hoangnam@gmail.com', address: '102 Hoàng Quốc Việt, Cầu Giấy, Hà Nội' },
  { name: 'Phạm Bảo Trâm', phone: '0988112233', email: 'baotram@gmail.com', address: '29 Láng Hạ, Đống Đa, Hà Nội' },
  { name: 'Đỗ Gia Huy', phone: '0933998877', email: 'giahuy@gmail.com', address: '77 Giải Phóng, Hai Bà Trưng, Hà Nội' },
  { name: 'Nguyễn Lan Anh', phone: '0987654321', email: 'lananh@gmail.com', address: '12 Nguyễn Trãi, Thanh Xuân, Hà Nội' },
  { name: 'Vũ Quang Khải', phone: '0911223344', email: 'quangkhai@gmail.com', address: '45 Cầu Giấy, Cầu Giấy, Hà Nội' },
  { name: 'Bùi Thu Hà', phone: '0933445566', email: 'thuha@gmail.com', address: '88 Lê Văn Lương, Thanh Xuân, Hà Nội' },
  { name: 'Hoàng Minh Đức', phone: '0905112299', email: 'minhduc@gmail.com', address: '201 Kim Mã, Ba Đình, Hà Nội' },
  { name: 'Ngô Khánh Linh', phone: '0966778811', email: 'khanhlinh@gmail.com', address: '54 Thái Hà, Đống Đa, Hà Nội' },
  { name: 'Phan Quốc Bảo', phone: '0922334455', email: 'quocbao@gmail.com', address: '91 Bà Triệu, Hai Bà Trưng, Hà Nội' },
  { name: 'Đặng Phương Thảo', phone: '0904112233', email: 'phuongthao@gmail.com', address: '23 Phan Đình Phùng, Ba Đình, Hà Nội' },
  { name: 'Trịnh Anh Tuấn', phone: '0916778899', email: 'anhtuan@gmail.com', address: '68 Xuân Thủy, Cầu Giấy, Hà Nội' },
  { name: 'Võ Ngọc Mai', phone: '0983224466', email: 'ngocmai@gmail.com', address: '19 Chùa Bộc, Đống Đa, Hà Nội' },
  { name: 'Lý Thanh Tùng', phone: '0945667788', email: 'thanhtung@gmail.com', address: '114 Minh Khai, Hai Bà Trưng, Hà Nội' },
  { name: 'Đinh Mỹ Duyên', phone: '0971223388', email: 'myduyen@gmail.com', address: '42 Khuất Duy Tiến, Thanh Xuân, Hà Nội' },
  { name: 'Mai Hữu Nghĩa', phone: '0938119922', email: 'huunghia@gmail.com', address: '79 Nguyễn Chí Thanh, Đống Đa, Hà Nội' },
  { name: 'Hồ Thảo Vy', phone: '0962445577', email: 'thaovy@gmail.com', address: '11 Đội Cấn, Ba Đình, Hà Nội' },
  { name: 'Dương Đức Anh', phone: '0919336699', email: 'ducanh@gmail.com', address: '156 Trần Duy Hưng, Cầu Giấy, Hà Nội' },
  { name: 'Tạ Kim Ngân', phone: '0985661144', email: 'kimngan@gmail.com', address: '37 Tôn Đức Thắng, Đống Đa, Hà Nội' },
  { name: 'Hà Văn Lâm', phone: '0909887766', email: 'vanlam@gmail.com', address: '83 Lò Đúc, Hai Bà Trưng, Hà Nội' },
  { name: 'Chu Hải Yến', phone: '0974553311', email: 'haiyen@gmail.com', address: '52 Ngụy Như Kon Tum, Thanh Xuân, Hà Nội' },
  { name: 'Cao Minh Khoa', phone: '0931772266', email: 'minhkhoa@gmail.com', address: '205 Giảng Võ, Ba Đình, Hà Nội' },
  { name: 'Kiều Bích Ngọc', phone: '0968115599', email: 'bichngoc@gmail.com', address: '94 Ô Chợ Dừa, Đống Đa, Hà Nội' },
  { name: 'Lâm Thành Đạt', phone: '0927448800', email: 'thanhdat@gmail.com', address: '129 Bạch Mai, Hai Bà Trưng, Hà Nội' },
  { name: 'Phùng Tú Linh', phone: '0981993377', email: 'tulin@gmail.com', address: '61 Lê Trọng Tấn, Thanh Xuân, Hà Nội' }
];

function onlyDateVN(input) {
  if (!input) return new Date().toLocaleDateString('vi-VN');
  const str = String(input).trim();
  if (str.includes(',')) {
    const parts = str.split(',');
    return parts[parts.length - 1].trim();
  }
  const spaceIdx = str.indexOf(' ');
  return spaceIdx > -1 ? str.slice(spaceIdx + 1).trim() : str;
}

function mapPaymentMethod(method) {
  if (method === 'bank' || method === 'Chuyển khoản') return 'Chuyển khoản';
  return 'COD';
}

function tinhHangThe(totalSpent) {
  const spent = Number(totalSpent) || 0;
  if (spent > 5000000) return 'Diamond';
  if (spent >= 2000000) return 'Gold';
  return 'Silver';
}

function tao57DonMau() {
  const list = [];
  for (let i = 0; i < 57; i++) {
    const orderNum = 1001 + i;
    const cus = CUSTOMERS_25[i % CUSTOMERS_25.length];
    const b1 = SACH_THEO_KHO[i % SACH_THEO_KHO.length];
    const b2 = SACH_THEO_KHO[(i + 3) % SACH_THEO_KHO.length];
    const qty1 = (i % 3) + 1;
    const qty2 = (i % 2) + 1;
    const items = i % 2 === 0
      ? [{ bookCode: b1.id, bookName: b1.name, qty: qty1, price: b1.price }]
      : [
          { bookCode: b1.id, bookName: b1.name, qty: qty1, price: b1.price },
          { bookCode: b2.id, bookName: b2.name, qty: qty2, price: b2.price }
        ];
    const totalAmount = items.reduce((s, it) => s + it.qty * it.price, 0);
    const day = String((i % 28) + 1).padStart(2, '0');
    const month = i < 20 ? '11' : '12';
    const paymentMethod = i % 2 === 0 ? 'Chuyển khoản' : 'COD';

    let status = 'Hoàn thành';
    let reviewed = true;
    if (i >= 54) {
      status = 'Chờ xác nhận';
      reviewed = false;
    } else if (i % 9 === 0) {
      status = 'Đã hủy';
    } else if (i % 4 === 0) {
      status = 'Đang giao';
    }

    list.push({
      id: 'DH' + orderNum,
      customerName: cus.name,
      phone: cus.phone,
      email: cus.email,
      address: cus.address,
      date: `${day}/${month}/2026`,
      paymentMethod,
      status,
      reviewed,
      items,
      totalAmount
    });
  }
  return list.reverse();
}

let orders = [];
try {
  orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
} catch (e) {
  orders = [];
}

if (!Array.isArray(orders) || orders.length === 0) {
  orders = tao57DonMau();
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function syncCustomersFromOrders() {
  let existing = [];
  try {
    existing = JSON.parse(localStorage.getItem(CUSTOMERS_KEY) || '[]');
  } catch (e) {
    existing = [];
  }

  const map = new Map();
  CUSTOMERS_25.forEach((c, idx) => {
    map.set(c.name.trim().toLowerCase(), {
      id: `KH${101 + idx}`,
      name: c.name,
      phone: c.phone,
      email: c.email,
      address: c.address,
      joinDate: '01/12/2026',
      totalSpent: 0,
      rank: 'Silver',
      history: []
    });
  });

  existing.forEach(c => {
    const key = String(c.name || '').trim().toLowerCase();
    if (!key) return;
    if (!map.has(key)) {
      map.set(key, {
        id: c.id || `KH${101 + map.size}`,
        name: c.name,
        phone: c.phone || '—',
        email: c.email || '—',
        address: c.address || 'Chưa cập nhật',
        joinDate: onlyDateVN(c.joinDate),
        totalSpent: 0,
        rank: 'Silver',
        history: []
      });
    } else {
      map.get(key).joinDate = onlyDateVN(c.joinDate || map.get(key).joinDate);
    }
  });

  orders.forEach(o => {
    if (!o || o.status === 'Đã hủy') return;
    const key = String(o.customerName || '').trim().toLowerCase();
    if (!key) return;

    if (!map.has(key)) {
      map.set(key, {
        id: `KH${101 + map.size}`,
        name: o.customerName,
        phone: o.phone || '—',
        email: o.email || '—',
        address: o.address || 'Chưa cập nhật',
        joinDate: onlyDateVN(o.date),
        totalSpent: 0,
        rank: 'Silver',
        history: []
      });
    }

    const hv = map.get(key);
    const amt = Number(o.totalAmount) || 0;
    if (!hv.history.some(h => String(h.orderId) === String(o.id))) {
      hv.history.unshift({ orderId: o.id, date: onlyDateVN(o.date), total: amt });
      hv.totalSpent += amt;
      hv.rank = tinhHangThe(hv.totalSpent);
    }
  });

  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(Array.from(map.values())));
}

function getStatusBadge(status) {
  switch (status) {
    case 'Chờ xác nhận':
      return `<span class="badge" style="background:#fef3c7;color:#b45309;">Chờ xác nhận</span>`;
    case 'Đang giao':
      return `<span class="badge" style="background:#dbeafe;color:#1d4ed8;">Đang giao</span>`;
    case 'Hoàn thành':
      return `<span class="badge" style="background:#dcfce7;color:#15803d;">Hoàn thành</span>`;
    case 'Đã hủy':
      return `<span class="badge" style="background:#fee2e2;color:#b91c1c;">Đã hủy</span>`;
    default:
      return `<span class="badge">${status}</span>`;
  }
}

function renderOrders() {
  const tbody = document.getElementById('tblDonHang');
  const keyword = document.getElementById('timKiemDon').value.trim().toLowerCase();
  const statusFilter = document.getElementById('locTrangThai').value;

  const filtered = orders.filter(o => {
    const matchStatus = statusFilter === 'all' || o.status === statusFilter;
    const matchSearch =
      String(o.id || '').toLowerCase().includes(keyword) ||
      String(o.customerName || '').toLowerCase().includes(keyword);
    return matchStatus && matchSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 20px; color: var(--muted);">Không tìm thấy đơn hàng phù hợp.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.customerName}</td>
      <td>${onlyDateVN(o.date)}</td>
      <td><strong>${Number(o.totalAmount || 0).toLocaleString('vi-VN')}đ</strong></td>
      <td>${mapPaymentMethod(o.paymentMethod)}</td>
      <td>${getStatusBadge(o.status)}</td>
      <td><button type="button" class="btn-sm" onclick="xemChiTietDon('${o.id}')">🔍 Chi tiết</button></td>
    </tr>
  `).join('');
}

let currentEditingOrderId = null;

function xemChiTietDon(id) {
  const order = orders.find(o => String(o.id) === String(id));
  if (!order) return;

  currentEditingOrderId = order.id;
  document.getElementById('modalTitleDon').textContent = `Chi tiết đơn hàng ${order.id}`;
  document.getElementById('selectTrangThaiDon').value = order.status;

  const items = Array.isArray(order.items) ? order.items : [];
  const itemsHTML = items.map(it => {
    const qty = Number(it.qty) || 1;
    const price = Number(it.price) || 0;
    return `
      <tr>
        <td>${it.bookName}</td>
        <td>${qty}</td>
        <td>${price.toLocaleString('vi-VN')}đ</td>
        <td><strong>${(qty * price).toLocaleString('vi-VN')}đ</strong></td>
      </tr>
    `;
  }).join('');

  document.getElementById('noidungChiTietDon').innerHTML = `
    <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 13px; line-height: 1.75;">
      <div><strong>Khách hàng:</strong> ${order.customerName} — <strong>SĐT:</strong> ${order.phone || '—'}</div>
      <div><strong>Ngày đặt:</strong> ${onlyDateVN(order.date)} — <strong>Thanh toán:</strong> ${mapPaymentMethod(order.paymentMethod)}</div>
      <div><strong>Địa chỉ:</strong> ${order.address || 'Chưa cập nhật'}</div>
    </div>

    <div class="card-head" style="margin-bottom: 8px;">
      <h3 style="font-size: 16px;">Danh sách sản phẩm</h3>
    </div>
    <table>
      <thead>
        <tr><th>Tên sách</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr>
      </thead>
      <tbody>
        ${itemsHTML || '<tr><td colspan="4" style="text-align:center; color: var(--muted);">Không có sản phẩm</td></tr>'}
      </tbody>
    </table>

    <div style="text-align: right; margin-top: 12px; font-size: 15px;">
      <strong>Tổng thanh toán: <span style="color: var(--accent);">${Number(order.totalAmount || 0).toLocaleString('vi-VN')}đ</span></strong>
    </div>
  `;

  document.getElementById('modalChiTietDon').classList.add('open');
}

document.getElementById('btnLuuTrangThai').onclick = () => {
  if (!currentEditingOrderId) return;
  const order = orders.find(o => String(o.id) === String(currentEditingOrderId));
  if (!order) return;

  order.status = document.getElementById('selectTrangThaiDon').value;
  order.reviewed = order.status !== 'Chờ xác nhận';
  saveOrders();
  syncCustomersFromOrders();
  renderOrders();
  document.getElementById('modalChiTietDon').classList.remove('open');
  alert(`Đã cập nhật trạng thái đơn ${order.id} thành "${order.status}"!`);
};

document.getElementById('btnDongChiTietDon').onclick = () => {
  document.getElementById('modalChiTietDon').classList.remove('open');
};

document.getElementById('timKiemDon').addEventListener('input', renderOrders);
document.getElementById('locTrangThai').addEventListener('change', renderOrders);

const passModal = document.getElementById('passModal');
document.getElementById('btnOpenPass').onclick = () => passModal.classList.add('open');
document.getElementById('btnClosePass').onclick = () => passModal.classList.remove('open');
document.getElementById('passForm').onsubmit = (e) => {
  e.preventDefault();
  const res = changeAdminPass(
    document.getElementById('oldPass').value,
    document.getElementById('newPass').value,
    document.getElementById('confPass').value
  );
  const msg = document.getElementById('passMsg');
  msg.textContent = res.msg;
  msg.className = 'alert ' + (res.ok ? 'alert-ok' : 'alert-err');
  msg.style.display = 'block';
  if (res.ok) setTimeout(() => passModal.classList.remove('open'), 1000);
};

syncCustomersFromOrders();
renderOrders();