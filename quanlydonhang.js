const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const DON_HANG_KEY = 'hanami_orders';

function layDanhSachKhoSach() {
  const keys = ['hanami_books', 'hanami_inventory', 'hanami_kho', 'quanlykho_books', 'books'];
  for (const key of keys) {
    try {
      const raw = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(raw) && raw.length > 0) {
        return raw;
      }
    } catch (e) {
      // Bỏ qua nếu dữ liệu không phải JSON mảng
    }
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

  if (item && item.bookId) {
    return String(item.bookId).trim();
  }

  return 'S' + String(index + 1).padStart(2, '0');
}

let danhSachDonHang = JSON.parse(localStorage.getItem(DON_HANG_KEY)) || [
  {
    id: 'DH1045',
    customerName: 'Nguyễn Lan Anh',
    phone: '0987654321',
    address: '12 Nguyễn Trãi, Thanh Xuân, Hà Nội',
    date: '07/12/2026',
    paymentMethod: 'Chuyển khoản',
    status: 'Chờ xác nhận',
    items: [
      { bookCode: 'S01', bookName: 'Người giàu có nhất thành Babylon', qty: 2, price: 99000 },
      { bookCode: 'S02', bookName: 'Nhà giả kim', qty: 1, price: 109000 }
    ],
    totalAmount: 307000
  },
  {
    id: 'DH1046',
    customerName: 'Vũ Quang Khải',
    phone: '0912345678',
    address: '45 Cầu Giấy, Cầu Giấy, Hà Nội',
    date: '06/12/2026',
    paymentMethod: 'COD',
    status: 'Đang giao',
    items: [
      { bookCode: 'S03', bookName: 'Đắc nhân tâm', qty: 1, price: 86000 },
      { bookCode: 'S04', bookName: 'Cây cam ngọt của tôi', qty: 2, price: 120000 }
    ],
    totalAmount: 326000
  },
  {
    id: 'DH1047',
    customerName: 'Bùi Thu Hà',
    phone: '0933445566',
    address: '88 Lê Văn Lương, Thanh Xuân, Hà Nội',
    date: '05/12/2026',
    paymentMethod: 'Ví MoMo',
    status: 'Hoàn thành',
    items: [
      { bookCode: 'S05', bookName: '60 đề minh họa Tốt nghiệp THPT 2026', qty: 1, price: 199000 }
    ],
    totalAmount: 199000
  },
  {
    id: 'DH1048',
    customerName: 'Trần Minh Thư',
    phone: '0977889900',
    address: '15 Trần Phú, Ba Đình, Hà Nội',
    date: '04/12/2026',
    paymentMethod: 'Chuyển khoản',
    status: 'Hoàn thành',
    items: [
      { bookCode: 'S06', bookName: 'Tâm lý học thành công', qty: 2, price: 199000 }
    ],
    totalAmount: 398000
  },
  {
    id: 'DH1049',
    customerName: 'Lê Hoàng Nam',
    phone: '0944556677',
    address: '102 Hoàng Quốc Việt, Cầu Giấy, Hà Nội',
    date: '03/12/2026',
    paymentMethod: 'COD',
    status: 'Đã hủy',
    items: [
      { bookCode: 'S07', bookName: 'Tư duy ngược', qty: 1, price: 139000 }
    ],
    totalAmount: 139000
  }
];

function luuDonHang() {
  localStorage.setItem(DON_HANG_KEY, JSON.stringify(danhSachDonHang));
}
luuDonHang();

let donHangDangChon = null;

function capNhatKPI() {
  const tongDon = danhSachDonHang.length;
  const choXacNhan = danhSachDonHang.filter(o => o.status === 'Chờ xác nhận').length;
  const dangGiao = danhSachDonHang.filter(o => o.status === 'Đang giao').length;
  const hoanThanh = danhSachDonHang.filter(o => o.status === 'Hoàn thành').length;

  const validOrders = danhSachDonHang.filter(o => o.status === 'Hoàn thành' || o.status === 'Đang giao');
  const doanhThu = validOrders.reduce((sum, o) => sum + o.totalAmount, 0);

  document.getElementById('kpiTongDon').textContent = tongDon;
  document.getElementById('kpiChoXacNhan').textContent = choXacNhan;
  document.getElementById('kpiDangGiao').textContent = dangGiao;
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

  const filtered = danhSachDonHang.filter(order => {
    const matchStatus = statusFilter === 'tat-ca' || order.status === statusFilter;
    const matchPayment = paymentFilter === 'tat-ca' || (order.paymentMethod || 'COD') === paymentFilter;
    const matchSearch =
      order.id.toLowerCase().includes(keyword) ||
      order.customerName.toLowerCase().includes(keyword);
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
      <td>${o.date}</td>
      <td>${o.paymentMethod || 'COD'}</td>
      <td><strong>${o.totalAmount.toLocaleString('vi-VN')}đ</strong></td>
      <td>${getStatusBadge(o.status)}</td>
      <td><button type="button" class="btn-sm" onclick="xemChiTietDon('${o.id}')">🔍 Chi tiết</button></td>
    </tr>
  `).join('');
}

let chartDonHang = null;
let chartPie = null;

function renderCharts() {
  const ctxLine = document.getElementById('donHangChart').getContext('2d');
  if (chartDonHang) chartDonHang.destroy();

  chartDonHang = new Chart(ctxLine, {
    type: 'line',
    data: {
      labels: ['01/12', '02/12', '03/12', '04/12', '05/12', '06/12', '07/12'],
      datasets: [{
        label: 'Số đơn hàng',
        data: [4, 6, 7, 5, 9, 11, 8],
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

  const ctxPie = document.getElementById('paymentPieChart').getContext('2d');
  if (chartPie) chartPie.destroy();

  chartPie = new Chart(ctxPie, {
    type: 'doughnut',
    data: {
      labels: ['Chuyển khoản', 'COD', 'Ví MoMo'],
      datasets: [{
        data: [55, 35, 10],
        backgroundColor: ['#1e293b', '#d97706', '#64748b'],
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
  donHangDangChon = danhSachDonHang.find(o => o.id === id);
  if (!donHangDangChon) return;

  document.getElementById('modalTitleDon').textContent = `Chi tiết đơn hàng ${donHangDangChon.id}`;
  document.getElementById('selectTrangThaiModal').value = donHangDangChon.status;

  const itemsHTML = donHangDangChon.items.map((item, idx) => `
    <tr>
      <td><strong>${layMaSach(item, idx)}</strong></td>
      <td><strong>${item.bookName}</strong></td>
      <td>${item.qty}</td>
      <td>${item.price.toLocaleString('vi-VN')}đ</td>
      <td><strong>${(item.qty * item.price).toLocaleString('vi-VN')}đ</strong></td>
    </tr>
  `).join('');

  document.getElementById('noidungChiTietDon').innerHTML = `
    <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 13px; line-height: 1.7;">
      <div><strong>Khách hàng:</strong> ${donHangDangChon.customerName} — <strong>SĐT:</strong> ${donHangDangChon.phone || '—'}</div>
      <div><strong>Ngày đặt:</strong> ${donHangDangChon.date} — <strong>Thanh toán:</strong> ${donHangDangChon.paymentMethod || 'COD'}</div>
      <div><strong>Địa chỉ:</strong> ${donHangDangChon.address}</div>
    </div>

    <table>
      <thead>
        <tr><th>Mã sách</th><th>Tên sách</th><th>SL</th><th>Đơn giá</th><th>Thành tiền</th></tr>
      </thead>
      <tbody>${itemsHTML}</tbody>
    </table>

    <div style="text-align: right; font-size: 15px; margin-top: 12px;">
      Tổng tiền: <strong style="color: var(--accent);">${donHangDangChon.totalAmount.toLocaleString('vi-VN')}đ</strong>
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
  luuDonHang();
  capNhatKPI();
  renderDanhSachDon();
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