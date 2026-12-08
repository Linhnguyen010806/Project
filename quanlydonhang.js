const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const ORDERS_KEY = 'hanami_orders';
const LEGACY_ORDERS_KEY = 'lichSuDonHang';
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

const MAP_MA_CU_SANG_KHO = {
  S01: 'ngk',
  S02: 'cam',
  S03: 'tdnvc',
  S04: 'dnt',
  S05: 'ngcntb',
  S06: 'tlhtc',
  S07: 'tdn',
  S08: 'mhtn'
};

function parseJSONArray(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    return Array.isArray(raw) ? raw : [];
  } catch (e) {
    return [];
  }
}

function parseJSONObject(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || '{}');
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch (e) {
    return {};
  }
}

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

function parseVNDateObj(dateStr) {
  const parts = onlyDateVN(dateStr).split('/').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[2], parts[1] - 1, parts[0]);
  }
  return new Date(2026, 11, 8);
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

function chuanHoaMaSachKho(rawCode, rawName) {
  const code = String(rawCode || '').trim();
  const upper = code.toUpperCase();
  if (MAP_MA_CU_SANG_KHO[upper]) return MAP_MA_CU_SANG_KHO[upper];

  const lowerCode = code.toLowerCase();
  const byId = SACH_THEO_KHO.find(b => b.id.toLowerCase() === lowerCode);
  if (byId) return byId.id;

  const lowerName = String(rawName || '').trim().toLowerCase();
  const byName = SACH_THEO_KHO.find(b => b.name.toLowerCase() === lowerName);
  if (byName) return byName.id;

  return lowerCode || lowerName;
}

function layMaDonTiepTheo(list) {
  let maxNum = 1000;
  list.forEach(o => {
    const m = String(o.id || '').replace(/^#/, '').match(/^DH(\d+)$/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });
  return 'DH' + (maxNum + 1);
}

function chuanHoaDonHang(o) {
  const status = o.status || 'Chờ xác nhận';
  const reviewed = typeof o.reviewed === 'boolean' ? o.reviewed : status !== 'Chờ xác nhận';
  const items = Array.isArray(o.items)
    ? o.items.map(it => {
        const code = chuanHoaMaSachKho(it.bookCode || it.maSach || it.code, it.bookName || it.name);
        const book = SACH_THEO_KHO.find(b => b.id === code);
        const qty = Number(it.qty ?? it.soLuong ?? 1) || 1;
        const price = Number(it.price ?? it.gia ?? book?.price ?? 0) || 0;
        return {
          ...it,
          bookCode: code || it.bookCode,
          bookName: book ? book.name : (it.bookName || it.ten || it.tenSach || 'Sách Hanami'),
          qty,
          price
        };
      })
    : [];

  const totalAmount = Number(
    o.totalAmount ?? items.reduce((s, it) => s + it.qty * it.price, 0)
  );

  return {
    ...o,
    id: String(o.id || '').replace(/^#/, '').trim().toUpperCase(),
    customerId: o.customerId ? String(o.customerId).trim().toUpperCase() : '',
    customerName: String(o.customerName || '').trim(),
    date: onlyDateVN(o.date),
    paymentMethod: mapPaymentMethod(o.paymentMethod),
    status,
    reviewed,
    stockDeducted: Boolean(o.stockDeducted || status === 'Đang giao' || status === 'Hoàn thành'),
    items,
    totalAmount
  };
}

function napDonHangTuHeThong() {
  let list = parseJSONArray(ORDERS_KEY).map(chuanHoaDonHang);
  const legacy = parseJSONArray(LEGACY_ORDERS_KEY);
  let changed = false;

  legacy.forEach(raw => {
    if (!raw || typeof raw !== 'object') return;
    const kh = raw.khachHang || {};
    const cusName = String(kh.hoTen || raw.customerName || '').trim();
    if (!cusName) return;

    const dateStr = onlyDateVN(raw.ngayDat || raw.date);
    const items = Array.isArray(raw.sanPham)
      ? raw.sanPham.map(sp => {
          const code = chuanHoaMaSachKho(sp.bookCode || sp.maSach || sp.id, sp.ten || sp.tenSach || sp.name);
          const book = SACH_THEO_KHO.find(b => b.id === code);
          const qty = Number(sp.soLuong || sp.qty || 1) || 1;
          const price = Number(sp.gia || sp.price || book?.price || 0) || 0;
          return {
            bookCode: code || 'ngk',
            bookName: book ? book.name : (sp.ten || sp.tenSach || sp.name || 'Sách Hanami'),
            qty,
            price
          };
        })
      : [];

    const totalAmount = Number(
      raw.tongThanhToan ?? raw.totalAmount ?? items.reduce((s, it) => s + it.qty * it.price, 0)
    );
    const rawId = String(raw.id || raw.maDon || '').replace(/^#/, '').trim().toUpperCase();
    const candidateId = rawId && /^DH\d+$/i.test(rawId) ? rawId : layMaDonTiepTheo(list);

    const exists = list.some(
      o =>
        (rawId && String(o.id).toUpperCase() === rawId) ||
        (String(o.customerName).toLowerCase() === cusName.toLowerCase() &&
          onlyDateVN(o.date) === dateStr &&
          Number(o.totalAmount) === totalAmount)
    );

    if (!exists) {
      list.unshift(
        chuanHoaDonHang({
          id: candidateId,
          customerId: String(kh.maKhachHang || kh.customerId || raw.customerId || '').trim().toUpperCase(),
          customerName: cusName,
          phone: kh.soDienThoai || raw.phone || '',
          email: kh.email || raw.email || '',
          address: kh.diaChi || raw.address || 'Chưa cập nhật',
          date: dateStr,
          paymentMethod: mapPaymentMethod(raw.phuongThucThanhToan || raw.paymentMethod),
          status: 'Chờ xác nhận',
          reviewed: false,
          stockDeducted: false,
          items,
          totalAmount
        })
      );
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
  }
  return list;
}

let orders = napDonHangTuHeThong();

function saveOrders() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  window.dispatchEvent(new CustomEvent('hanami:orders-updated'));
}

function truKhoNeuCan(order) {
  if (!order || order.stockDeducted) return { ok: true };
  const inv = parseJSONObject(INVENTORY_KEY);

  for (const it of order.items || []) {
    const need = Number(it.qty) || 1;
    const code = chuanHoaMaSachKho(it.bookCode, it.bookName);
    const have = Number(inv[code]) || 0;
    if (have < need) {
      return {
        ok: false,
        message: `Sách "${it.bookName}" hiện có ${have} cuốn trong kho, không đủ ${need} cuốn.`
      };
    }
  }

  for (const it of order.items || []) {
    const need = Number(it.qty) || 1;
    const code = chuanHoaMaSachKho(it.bookCode, it.bookName);
    if (code) {
      inv[code] = Math.max(0, (Number(inv[code]) || 0) - need);
    }
  }

  localStorage.setItem(INVENTORY_KEY, JSON.stringify(inv));
  window.dispatchEvent(new CustomEvent('hanami:inventory-updated'));
  order.stockDeducted = true;
  return { ok: true };
}

function syncCustomersFromOrders() {
  const existing = parseJSONArray(CUSTOMERS_KEY);
  const map = new Map();

  existing.forEach(c => {
    const key = String(c.name || '').trim().toLowerCase();
    if (!key) return;
    map.set(key, {
      id: String(c.id || `KH${101 + map.size}`).trim().toUpperCase(),
      name: c.name,
      phone: c.phone || '—',
      email: c.email || '—',
      address: c.address || 'Chưa cập nhật',
      joinDate: onlyDateVN(c.joinDate),
      totalSpent: 0,
      rank: 'Silver',
      history: []
    });
  });

  orders.forEach(o => {
    if (!o || o.status === 'Đã hủy') return;
    const key = String(o.customerName || '').trim().toLowerCase();
    if (!key) return;

    if (!map.has(key)) {
      map.set(key, {
        id: o.customerId || `KH${101 + map.size}`,
        name: o.customerName,
        phone: o.phone || '—',
        email: o.email || '—',
        address: o.address || 'Chưa cập nhật',
        joinDate: onlyDateVN(o.date),
        totalSpent: 0,
        rank: 'Silver',
        history: []
      });
    } else if (o.customerId && !map.get(key).id) {
      map.get(key).id = o.customerId;
    }

    const hv = map.get(key);
    const amt = Number(o.totalAmount) || 0;
    if (!hv.history.some(h => String(h.orderId) === String(o.id))) {
      hv.history.unshift({ orderId: o.id, date: onlyDateVN(o.date), total: amt });
      hv.totalSpent += amt;
      hv.rank = tinhHangThe(hv.totalSpent);
    }
  });

  const synced = Array.from(map.values());
  localStorage.setItem(CUSTOMERS_KEY, JSON.stringify(synced));
  return synced;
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

function updateKPIs() {
  const choXacNhan = orders.filter(o => o.status === 'Chờ xác nhận' && !o.reviewed).length;
  const dangGiao = orders.filter(o => o.status === 'Đang giao').length;
  const hoanThanh = orders.filter(o => o.status === 'Hoàn thành').length;
  const daHuy = orders.filter(o => o.status === 'Đã hủy').length;
  const daXuLy = dangGiao + hoanThanh + daHuy;

  const doanhThuHopLe = orders
    .filter(o => o.status !== 'Đã hủy')
    .reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  document.getElementById('kpiTongDon').textContent = daXuLy;
  document.getElementById('kpiChoXacNhan').textContent = choXacNhan;
  document.getElementById('kpiDangGiao').textContent = dangGiao;
  document.getElementById('kpiDaHuy').textContent = daHuy;
  document.getElementById('kpiHoanThanh').textContent = hoanThanh;
  document.getElementById('kpiDoanhThuDon').textContent = doanhThuHopLe.toLocaleString('vi-VN') + 'đ';
}

let donHangChartObj = null;
let paymentPieChartObj = null;

function renderCharts() {
  const ctxBar = document.getElementById('donHangChart')?.getContext('2d');
  const ctxPie = document.getElementById('paymentPieChart')?.getContext('2d');

  if (ctxBar) {
    const now = new Date();
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      days.push({
        key: `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`,
        label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
        count: 0
      });
    }

    orders.forEach(o => {
      if (o.status === 'Đã hủy') return;
      const d = parseVNDateObj(o.date);
      const k = `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
      const slot = days.find(item => item.key === k);
      if (slot) slot.count += 1;
    });

    if (donHangChartObj) donHangChartObj.destroy();
    donHangChartObj = new Chart(ctxBar, {
      type: 'bar',
      data: {
        labels: days.map(d => d.label),
        datasets: [
          {
            label: 'Đơn hàng hợp lệ',
            data: days.map(d => d.count),
            backgroundColor: '#d97706',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { precision: 0 }
          }
        }
      }
    });
  }

  if (ctxPie) {
    const validOrders = orders.filter(o => o.status !== 'Đã hủy');
    const bankCount = validOrders.filter(o => mapPaymentMethod(o.paymentMethod) === 'Chuyển khoản').length;
    const codCount = validOrders.filter(o => mapPaymentMethod(o.paymentMethod) === 'COD').length;

    if (paymentPieChartObj) paymentPieChartObj.destroy();
    paymentPieChartObj = new Chart(ctxPie, {
      type: 'doughnut',
      data: {
        labels: ['Chuyển khoản', 'COD'],
        datasets: [
          {
            data: [bankCount, codCount],
            backgroundColor: ['#1d4ed8', '#d97706'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: { legend: { position: 'right' } }
      }
    });
  }
}

function renderOrders() {
  const tbody = document.getElementById('tblDonHang');
  const keyword = (document.getElementById('timKiemDonHang')?.value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('locTrangThaiDon')?.value || 'tat-ca';
  const paymentFilter = document.getElementById('locThanhToan')?.value || 'tat-ca';

  const filtered = orders.filter(o => {
    const matchStatus = statusFilter === 'tat-ca' || o.status === statusFilter;
    const matchPayment = paymentFilter === 'tat-ca' || mapPaymentMethod(o.paymentMethod) === paymentFilter;
    const matchSearch =
      String(o.id || '').toLowerCase().includes(keyword) ||
      String(o.customerName || '').toLowerCase().includes(keyword) ||
      String(o.customerId || '').toLowerCase().includes(keyword);
    return matchStatus && matchPayment && matchSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 20px; color: var(--muted);">Không tìm thấy đơn hàng phù hợp.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map(
      o => `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.customerName}${o.customerId ? ` <small style="color:var(--muted);">(${o.customerId})</small>` : ''}</td>
        <td>${onlyDateVN(o.date)}</td>
        <td>${mapPaymentMethod(o.paymentMethod)}</td>
        <td><strong>${Number(o.totalAmount || 0).toLocaleString('vi-VN')}đ</strong></td>
        <td>${getStatusBadge(o.status)}</td>
        <td><button type="button" class="btn-sm" onclick="xemChiTietDon('${o.id}')">🔍 Chi tiết</button></td>
      </tr>
    `
    )
    .join('');
}

let currentEditingOrderId = null;

window.xemChiTietDon = function (id) {
  const order = orders.find(o => String(o.id) === String(id));
  if (!order) return;

  currentEditingOrderId = order.id;
  document.getElementById('modalTitleDon').textContent = `Chi tiết đơn hàng ${order.id}`;

  const selectEl = document.getElementById('selectTrangThaiModal');
  if (!Array.from(selectEl.options).some(opt => opt.value === order.status)) {
    const opt = document.createElement('option');
    opt.value = order.status;
    opt.textContent = order.status;
    selectEl.prepend(opt);
  }
  selectEl.value = order.status;

  const inv = parseJSONObject(INVENTORY_KEY);
  const items = Array.isArray(order.items) ? order.items : [];
  const itemsHTML = items
    .map(it => {
      const qty = Number(it.qty) || 1;
      const price = Number(it.price) || 0;
      const code = chuanHoaMaSachKho(it.bookCode, it.bookName);
      const stock = Number(inv[code]) || 0;
      return `
        <tr>
          <td>${it.bookName} <small style="color:var(--muted);">(Tồn: ${stock})</small></td>
          <td>${qty}</td>
          <td>${price.toLocaleString('vi-VN')}đ</td>
          <td><strong>${(qty * price).toLocaleString('vi-VN')}đ</strong></td>
        </tr>
      `;
    })
    .join('');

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
};

document.getElementById('btnLuuTrangThaiDon').onclick = () => {
  if (!currentEditingOrderId) return;
  const order = orders.find(o => String(o.id) === String(currentEditingOrderId));
  if (!order) return;

  const nextStatus = document.getElementById('selectTrangThaiModal').value;
  if (nextStatus === 'Đang giao' || nextStatus === 'Hoàn thành') {
    const check = truKhoNeuCan(order);
    if (!check.ok) {
      alert('Không thể cập nhật trạng thái: ' + check.message);
      return;
    }
  }

  order.status = nextStatus;
  order.reviewed = nextStatus !== 'Chờ xác nhận';
  saveOrders();
  syncCustomersFromOrders();
  lamMoiToanBoDonHang();
  document.getElementById('modalChiTietDon').classList.remove('open');
  alert(`Đã cập nhật trạng thái đơn ${order.id} thành "${order.status}"!`);
};

document.getElementById('btnDongChiTietDon').onclick = () => {
  document.getElementById('modalChiTietDon').classList.remove('open');
};

function lamMoiToanBoDonHang() {
  orders = napDonHangTuHeThong();
  syncCustomersFromOrders();
  updateKPIs();
  renderOrders();
  renderCharts();
}

document.getElementById('timKiemDonHang')?.addEventListener('input', renderOrders);
document.getElementById('locTrangThaiDon')?.addEventListener('change', renderOrders);
document.getElementById('locThanhToan')?.addEventListener('change', renderOrders);

window.addEventListener('storage', function (e) {
  if ([ORDERS_KEY, LEGACY_ORDERS_KEY, CUSTOMERS_KEY, INVENTORY_KEY].includes(e.key)) {
    lamMoiToanBoDonHang();
  }
});
window.addEventListener('hanami:orders-updated', lamMoiToanBoDonHang);
window.addEventListener('hanami:inventory-updated', renderOrders);

const passModal = document.getElementById('passModal');
document.getElementById('btnOpenPass').onclick = () => passModal.classList.add('open');
document.getElementById('btnClosePass').onclick = () => passModal.classList.remove('open');
document.getElementById('passForm').onsubmit = e => {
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

lamMoiToanBoDonHang();