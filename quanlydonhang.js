const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const DON_HANG_KEY = 'hanami_orders';
const KH_KEY = 'hanami_customers';

const SAMPLE_BOOKS_DH = [
  { code: 'S01', name: 'Nhà Giả Kim', price: 109000 },
  { code: 'S02', name: 'Cây Cam Ngọt Của Tôi', price: 120000 },
  { code: 'S03', name: 'Tư Duy Nhanh Và Chậm', price: 189000 },
  { code: 'S04', name: 'Đắc Nhân Tâm', price: 86000 },
  { code: 'S05', name: 'Người Giàu Có Nhất Thành Babylon', price: 99000 },
  { code: 'S06', name: 'Tâm Lý Học Thành Công', price: 199000 },
  { code: 'S07', name: 'Tư Duy Ngược', price: 139000 },
  { code: 'S08', name: '60 Đề Minh Họa Tốt Nghiệp THPT 2026', price: 199000 }
];

const SAMPLE_CUSTOMERS_DH = [
  { name: 'Trần Minh Thư', phone: '0977889900', email: 'minhthu@gmail.com', address: '15 Trần Phú, Ba Đình, Hà Nội' },
  { name: 'Lê Hoàng Nam', phone: '0912345678', email: 'hoangnam@gmail.com', address: '102 Hoàng Quốc Việt, Cầu Giấy, Hà Nội' },
  { name: 'Phạm Bảo Trâm', phone: '0988112233', email: 'baotram@gmail.com', address: '29 Láng Hạ, Đống Đa, Hà Nội' },
  { name: 'Đỗ Gia Huy', phone: '0933998877', email: 'giahuy@gmail.com', address: '77 Giải Phóng, Hai Bà Trưng, Hà Nội' },
  { name: 'Nguyễn Lan Anh', phone: '0987654321', email: 'lananh@gmail.com', address: '12 Nguyễn Trãi, Thanh Xuân, Hà Nội' },
  { name: 'Vũ Quang Khải', phone: '0911223344', email: 'quangkhai@gmail.com', address: '45 Cầu Giấy, Cầu Giấy, Hà Nội' },
  { name: 'Bùi Thu Hà', phone: '0933445566', email: 'thuha@gmail.com', address: '88 Lê Văn Lương, Thanh Xuân, Hà Nội' },
  { name: 'Hoàng Minh Đức', phone: '0905112299', email: 'minhduc@gmail.com', address: '201 Kim Mã, Ba Đình, Hà Nội' },
  { name: 'Ngô Khánh Linh', phone: '0966778811', email: 'khanhlinh@gmail.com', address: '54 Thái Hà, Đống Đa, Hà Nội' },
  { name: 'Phan Quốc Bảo', phone: '0922334455', email: 'quocbao@gmail.com', address: '91 Bà Triệu, Hai Bà Trưng, Hà Nội' }
];

function tao57DonMauDH() {
  const list = [];
  for (let i = 0; i < 57; i++) {
    const orderNum = 1001 + i;
    const cus = SAMPLE_CUSTOMERS_DH[i % SAMPLE_CUSTOMERS_DH.length];
    const b1 = SAMPLE_BOOKS_DH[i % SAMPLE_BOOKS_DH.length];
    const b2 = SAMPLE_BOOKS_DH[(i + 3) % SAMPLE_BOOKS_DH.length];
    const qty1 = (i % 3) + 1;
    const qty2 = (i % 2) + 1;
    const items = i % 2 === 0
      ? [{ bookCode: b1.code, bookName: b1.name, qty: qty1, price: b1.price }]
      : [
          { bookCode: b1.code, bookName: b1.name, qty: qty1, price: b1.price },
          { bookCode: b2.code, bookName: b2.name, qty: qty2, price: b2.price }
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

const DEFAULT_ORDERS_DH = tao57DonMauDH();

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

function normalizePayment(method) {
  return method === 'Chuyển khoản' || method === 'bank' ? 'Chuyển khoản' : 'COD';
}

function layDanhSachKhoSach() {
  const keys = ['hanami_books', 'hanami_inventory', 'hanami_kho', 'quanlykho_books', 'books'];
  for (const key of keys) {
    try {
      const raw = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(raw) && raw.length > 0) return raw;
    } catch (e) {}
  }
  return [];
}

function layMaSach(item, index) {
  if (item && (item.bookCode || item.maSach || item.code)) {
    return String(item.bookCode || item.maSach || item.code).trim();
  }

  const khoSach = layDanhSachKhoSach();
  const tenCanTim = String(item && (item.bookName || item.name || item.title) || '').trim().toLowerCase();

  if (tenCanTim && khoSach.length > 0) {
    const found = khoSach.find(b => {
      const tenKho = String(b.name || b.bookName || b.title || '').trim().toLowerCase();
      return tenKho && (tenKho === tenCanTim || tenKho.includes(tenCanTim) || tenCanTim.includes(tenKho));
    });
    if (found) {
      return String(found.id || found.code || found.maSach || found.sku || '').trim();
    }
  }

  return 'S' + String(index + 1).padStart(2, '0');
}

function chuanHoaDanhSachDon(list) {
  let maxNum = 1057;
  list.forEach(o => {
    const m = String(o.id || '').replace(/^#/, '').match(/^DH(\d+)$/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });

  return list.map(o => {
    let id = String(o.id || '').replace(/^#/, '').trim();
    if (!/^DH\d+$/i.test(id)) {
      maxNum += 1;
      id = 'DH' + maxNum;
    } else {
      id = id.toUpperCase();
    }
    return {
      ...o,
      id,
      date: onlyDateVN(o.date),
      paymentMethod: normalizePayment(o.paymentMethod)
    };
  });
}

let rawOrders = null;
try {
  rawOrders = JSON.parse(localStorage.getItem(DON_HANG_KEY) || 'null');
} catch (e) {
  rawOrders = null;
}

let danhSachDonHang = chuanHoaDanhSachDon(
  Array.isArray(rawOrders) && rawOrders.length > 0
    ? rawOrders
    : JSON.parse(JSON.stringify(DEFAULT_ORDERS_DH))
);

function luuDonHang() {
  localStorage.setItem(DON_HANG_KEY, JSON.stringify(danhSachDonHang));
}
luuDonHang();

function tinhHangThe(totalSpent) {
  const spent = Number(totalSpent) || 0;
  if (spent > 5000000) return 'Diamond';
  if (spent >= 2000000) return 'Gold';
  return 'Silver';
}

function dongBoKhachHangTuDon(order) {
  if (!order || order.status === 'Đã hủy') return;

  let customers = [];
  try {
    customers = JSON.parse(localStorage.getItem(KH_KEY) || '[]');
    if (!Array.isArray(customers)) customers = [];
  } catch (e) {
    customers = [];
  }

  const nameKey = String(order.customerName || '').trim().toLowerCase();
  const phoneKey = String(order.phone || '').trim();
  const emailKey = String(order.email || '').trim().toLowerCase();
  const orderDate = onlyDateVN(order.date);

  let hv = customers.find(c =>
    (phoneKey && String(c.phone || '').trim() === phoneKey) ||
    (emailKey && String(c.email || '').trim().toLowerCase() === emailKey) ||
    (nameKey && String(c.name || '').trim().toLowerCase() === nameKey)
  );

  if (!hv) {
    hv = {
      id: `KH${101 + customers.length}`,
      name: order.customerName || 'Khách hàng mới',
      phone: order.phone || '—',
      email: order.email || '—',
      address: order.address || 'Chưa cập nhật',
      joinDate: orderDate,
      totalSpent: 0,
      rank: 'Silver',
      history: []
    };
    customers.push(hv);
  } else {
    hv.joinDate = onlyDateVN(hv.joinDate);
  }

  hv.history = Array.isArray(hv.history) ? hv.history.map(h => ({ ...h, date: onlyDateVN(h.date) })) : [];
  if (!hv.history.some(h => String(h.orderId) === String(order.id))) {
    hv.history.unshift({
      orderId: order.id,
      date: orderDate,
      total: Number(order.totalAmount) || 0
    });
    hv.totalSpent = (Number(hv.totalSpent) || 0) + (Number(order.totalAmount) || 0);
    hv.rank = tinhHangThe(hv.totalSpent);
  }

  localStorage.setItem(KH_KEY, JSON.stringify(customers));
}

let donHangDangChon = null;

function getDonDaXuLy() {
  return danhSachDonHang.filter(o => o.reviewed === true || o.status !== 'Chờ xác nhận');
}

function capNhatKPI() {
  const choXacNhan = danhSachDonHang.filter(o => !o.reviewed && o.status === 'Chờ xác nhận').length;
  const daXuLy = getDonDaXuLy();
  const dangGiao = daXuLy.filter(o => o.status === 'Đang giao').length;
  const hoanThanh = daXuLy.filter(o => o.status === 'Hoàn thành').length;
  const daHuy = daXuLy.filter(o => o.status === 'Đã hủy').length;

  const validOrders = daXuLy.filter(o => o.status === 'Hoàn thành' || o.status === 'Đang giao');
  const doanhThu = validOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  document.getElementById('kpiTongDon').textContent = daXuLy.length;
  document.getElementById('kpiChoXacNhan').textContent = choXacNhan;
  document.getElementById('kpiDangGiao').textContent = dangGiao;
  document.getElementById('kpiDaHuy').textContent = daHuy;
  document.getElementById('kpiHoanThanh').textContent = hoanThanh;
  document.getElementById('kpiDoanhThuDon').textContent = doanhThu.toLocaleString('vi-VN') + 'đ';
}

function getStatusBadge(status) {
  if (status === 'Hoàn thành') {
    return `<span class="badge-rank" style="background:#dcfce7;color:#15803d;">Hoàn thành</span>`;
  }
  if (status === 'Đang giao') {
    return `<span class="badge-rank" style="background:#e0f2fe;color:#0369a1;">Đang giao</span>`;
  }
  if (status === 'Đã hủy') {
    return `<span class="badge-rank" style="background:#fee2e2;color:#b91c1c;">Đã hủy</span>`;
  }
  return `<span class="badge-rank" style="background:#fef3c7;color:#b45309;">Chờ xác nhận</span>`;
}

function renderDanhSachDon() {
  const tbody = document.getElementById('tblDonHang');
  const keyword = document.getElementById('timKiemDonHang').value.trim().toLowerCase();
  const statusFilter = document.getElementById('locTrangThaiDon').value;
  const paymentFilter = document.getElementById('locThanhToan').value;

  const daXuLy = getDonDaXuLy();
  const filtered = daXuLy.filter(order => {
    const pm = normalizePayment(order.paymentMethod);
    const matchStatus = statusFilter === 'tat-ca' || order.status === statusFilter;
    const matchPayment = paymentFilter === 'tat-ca' || pm === paymentFilter;
    const matchSearch =
      String(order.id).toLowerCase().includes(keyword) ||
      String(order.customerName || '').toLowerCase().includes(keyword);
    return matchStatus && matchPayment && matchSearch;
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
      <td>${normalizePayment(o.paymentMethod)}</td>
      <td><strong>${Number(o.totalAmount || 0).toLocaleString('vi-VN')}đ</strong></td>
      <td>${getStatusBadge(o.status)}</td>
      <td><button type="button" class="btn-sm" onclick="xemChiTietDon('${o.id}')">🔍 Chi tiết</button></td>
    </tr>
  `).join('');
}

let chartDonHang = null;
let chartPie = null;

function renderCharts() {
  const daXuLy = getDonDaXuLy();
  const defaultIds = new Set(DEFAULT_ORDERS_DH.map(o => o.id));
  const extraCount = daXuLy.filter(o => !defaultIds.has(o.id)).length;
  const baseSeries = [6, 8, 7, 9, 8, 7, 7 + extraCount];

  const ctxLine = document.getElementById('donHangChart').getContext('2d');
  if (chartDonHang) chartDonHang.destroy();

  chartDonHang = new Chart(ctxLine, {
    type: 'line',
    data: {
      labels: ['01/12', '02/12', '03/12', '04/12', '05/12', '06/12', '07/12'],
      datasets: [{
        label: 'Số đơn hàng',
        data: baseSeries,
        borderColor: '#d97706',
        backgroundColor: 'rgba(217, 119, 6, 0.12)',
        borderWidth: 2,
        fill: true,
        tension: 0.35
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
    }
  });

  const ckCount = daXuLy.filter(o => normalizePayment(o.paymentMethod) === 'Chuyển khoản').length;
  const codCount = daXuLy.filter(o => normalizePayment(o.paymentMethod) === 'COD').length;

  const ctxPie = document.getElementById('paymentPieChart').getContext('2d');
  if (chartPie) chartPie.destroy();

  chartPie = new Chart(ctxPie, {
    type: 'doughnut',
    data: {
      labels: ['Chuyển khoản', 'COD'],
      datasets: [{
        data: [ckCount, codCount],
        backgroundColor: ['#1e293b', '#d97706'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

function xemChiTietDon(id) {
  donHangDangChon = danhSachDonHang.find(o => String(o.id) === String(id));
  if (!donHangDangChon) return;

  document.getElementById('modalTitleDon').textContent = `Chi tiết đơn hàng ${donHangDangChon.id}`;
  document.getElementById('selectTrangThaiModal').value =
    donHangDangChon.status === 'Chờ xác nhận' ? 'Đang giao' : donHangDangChon.status;

  const items = Array.isArray(donHangDangChon.items) ? donHangDangChon.items : [];
  const itemsHTML = items.map((item, idx) => `
    <tr>
      <td><strong>${layMaSach(item, idx)}</strong></td>
      <td><strong>${item.bookName}</strong></td>
      <td>${item.qty}</td>
      <td>${Number(item.price || 0).toLocaleString('vi-VN')}đ</td>
      <td><strong>${Number((item.qty || 0) * (item.price || 0)).toLocaleString('vi-VN')}đ</strong></td>
    </tr>
  `).join('');

  document.getElementById('noidungChiTietDon').innerHTML = `
    <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 13px; line-height: 1.7;">
      <div><strong>Khách hàng:</strong> ${donHangDangChon.customerName} — <strong>SĐT:</strong> ${donHangDangChon.phone || '—'}</div>
      <div><strong>Email:</strong> ${donHangDangChon.email || '—'} — <strong>Thanh toán:</strong> ${normalizePayment(donHangDangChon.paymentMethod)}</div>
      <div><strong>Ngày đặt:</strong> ${onlyDateVN(donHangDangChon.date)} — <strong>Địa chỉ:</strong> ${donHangDangChon.address}</div>
      ${donHangDangChon.note ? `<div><strong>Ghi chú:</strong> ${donHangDangChon.note}</div>` : ''}
    </div>

    <table>
      <thead>
        <tr><th>Mã sách</th><th>Tên sách</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr>
      </thead>
      <tbody>${itemsHTML}</tbody>
    </table>

    <div style="text-align: right; font-size: 15px; margin-top: 12px;">
      Tổng tiền: <strong style="color: var(--accent);">${Number(donHangDangChon.totalAmount || 0).toLocaleString('vi-VN')}đ</strong>
    </div>
  `;

  document.getElementById('modalChiTietDon').classList.add('open');
}

document.getElementById('btnDongChiTietDon').onclick = () => {
  document.getElementById('modalChiTietDon').classList.remove('open');
};

document.getElementById('btnLuuTrangThaiDon').onclick = () => {
  if (!donHangDangChon) return;
  donHangDangChon.status = document.getElementById('selectTrangThaiModal').value;
  donHangDangChon.reviewed = true;
  luuDonHang();
  dongBoKhachHangTuDon(donHangDangChon);
  capNhatKPI();
  renderDanhSachDon();
  renderCharts();
  document.getElementById('modalChiTietDon').classList.remove('open');
};

document.getElementById('timKiemDonHang').addEventListener('input', renderDanhSachDon);
document.getElementById('locTrangThaiDon').addEventListener('change', renderDanhSachDon);
document.getElementById('locThanhToan').addEventListener('change', renderDanhSachDon);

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

capNhatKPI();
renderDanhSachDon();
renderCharts();