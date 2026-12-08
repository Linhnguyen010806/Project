const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const ORDERS_KEY = 'hanami_orders';
const LEGACY_ORDERS_KEY = 'lichSuDonHang';
const CUSTOMERS_KEY = 'hanami_customers';
const INVENTORY_KEY = 'hanami_inventory';
const INVENTORY_HISTORY_KEY = 'hanami_inventory_history';

const KHO_SACH_CHUAN = [
  { id: 'ngk', name: 'Nhà giả kim', price: 109000, defaultStock: 0 },
  { id: 'cam', name: 'Cây cam ngọt của tôi', price: 120000, defaultStock: 0 },
  { id: 'tdnvc', name: 'Tư duy nhanh và chậm', price: 189000, defaultStock: 0 },
  { id: 'dnt', name: 'Đắc Nhân Tâm', price: 86000, defaultStock: 0 },
  { id: 'ngcntb', name: 'Người giàu có nhất thành Babylon', price: 99000, defaultStock: 0 },
  { id: 'tlhtc', name: 'Tâm lý học thành công', price: 199000, defaultStock: 0 },
  { id: 'tdn', name: 'Tư duy ngược', price: 139000, defaultStock: 0 },
  { id: 'mhtn', name: '60 đề minh họa Tốt nghiệp THPT 2026', price: 199000, defaultStock: 0 },
  { id: 'td', name: 'Tắt đèn', price: 75000, defaultStock: 0 },
  { id: 'ove', name: 'Người đàn ông mang tên Ove', price: 145000, defaultStock: 0 }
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

function chuanHoaMaSachKho(rawCode, rawName) {
  const code = String(rawCode || '').trim();
  const upper = code.toUpperCase();
  if (MAP_MA_CU_SANG_KHO[upper]) return MAP_MA_CU_SANG_KHO[upper];

  const lowerCode = code.toLowerCase();
  const byId = KHO_SACH_CHUAN.find(b => b.id.toLowerCase() === lowerCode);
  if (byId) return byId.id;

  const lowerName = String(rawName || '').trim().toLowerCase();
  const byName = KHO_SACH_CHUAN.find(b => b.name.toLowerCase() === lowerName);
  if (byName) return byName.id;

  return lowerCode || lowerName;
}

function layKhoObjChuan() {
  const invObj = parseJSONObject(INVENTORY_KEY);
  const nextObj = { ...invObj };
  KHO_SACH_CHUAN.forEach(b => {
    if (nextObj[b.id] === undefined) {
      nextObj[b.id] = Number(b.defaultStock) || 0;
    }
  });
  return nextObj;
}

function layTongSoSachKho() {
  const invObj = layKhoObjChuan();
  return Object.values(invObj).reduce((sum, v) => sum + (Number(v) || 0), 0);
}

function layTonKhoCuaItem(item) {
  const invObj = layKhoObjChuan();
  const khoId = chuanHoaMaSachKho(item.bookCode || item.maSach || item.code, item.bookName || item.name);
  if (khoId && invObj[khoId] !== undefined) {
    return Number(invObj[khoId]) || 0;
  }
  return 0;
}

function truTonKhoKhiDuyet(order) {
  const invObj = layKhoObjChuan();
  (order.items || []).forEach(it => {
    const qty = Number(it.qty) || 1;
    const khoId = chuanHoaMaSachKho(it.bookCode || it.maSach || it.code, it.bookName || it.name);
    if (khoId) {
      invObj[khoId] = Math.max(0, (Number(invObj[khoId]) || 0) - qty);
    }
  });
  localStorage.setItem(INVENTORY_KEY, JSON.stringify(invObj));
  window.dispatchEvent(new CustomEvent('hanami:inventory-updated'));
}

function layMaDonTiepTheo(orders) {
  let maxNum = 1000;
  orders.forEach(o => {
    const m = String(o.id || '').replace(/^#/, '').match(/^DH(\d+)$/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });
  return 'DH' + (maxNum + 1);
}

function taoChuKyDon(order) {
  const cus = String(order.customerName || '').trim().toLowerCase();
  const dt = onlyDateVN(order.date);
  const amt = Number(order.totalAmount) || 0;
  const rawId = String(order.id || '').replace(/^#/, '').trim().toUpperCase();
  return rawId ? `ID:${rawId}` : `SIG:${cus}|${dt}|${amt}`;
}

function layMaKhachHang(customerName, customers = []) {
  const key = String(customerName || '').trim().toLowerCase();
  if (!key) return '—';
  const found = customers.find(c => String(c.name || '').trim().toLowerCase() === key);
  if (found && found.id) return String(found.id).toUpperCase();
  return 'KH_MOI';
}

function dongBoDonHangMoi() {
  let orders = parseJSONArray(ORDERS_KEY).map(o => {
    const status = o.status || 'Chờ xác nhận';
    const reviewed = typeof o.reviewed === 'boolean' ? o.reviewed : status !== 'Chờ xác nhận';
    const normalizedItems = (o.items || []).map(it => {
      const khoId = chuanHoaMaSachKho(it.bookCode || it.maSach || it.code, it.bookName || it.name);
      const bookObj = KHO_SACH_CHUAN.find(b => b.id === khoId);
      return {
        ...it,
        bookCode: khoId || it.bookCode,
        bookName: bookObj ? bookObj.name : (it.bookName || 'Sách Hanami')
      };
    });

    return {
      ...o,
      id: String(o.id || '').replace(/^#/, '').trim().toUpperCase(),
      customerId: o.customerId ? String(o.customerId).trim().toUpperCase() : '',
      date: onlyDateVN(o.date),
      paymentMethod: mapPaymentMethod(o.paymentMethod),
      status,
      reviewed,
      items: normalizedItems
    };
  });

  // Loại bỏ trùng lặp sẵn có trong orders
  const seen = new Set();
  orders = orders.filter(o => {
    const sig = taoChuKyDon(o);
    if (seen.has(sig)) return false;
    seen.add(sig);
    return true;
  });

  const legacyOrders = parseJSONArray(LEGACY_ORDERS_KEY);
  let changed = false;

  legacyOrders.forEach(rawOrder => {
    if (!rawOrder || typeof rawOrder !== 'object') return;
    const kh = rawOrder.khachHang || {};
    const cusName = String(kh.hoTen || rawOrder.customerName || '').trim();
    if (!cusName) return;

    const orderDate = onlyDateVN(rawOrder.ngayDat || rawOrder.date);
    const items = Array.isArray(rawOrder.sanPham)
      ? rawOrder.sanPham.map(sp => {
          const khoId = chuanHoaMaSachKho(sp.bookCode || sp.maSach || sp.id, sp.ten || sp.tenSach || sp.name);
          const bookObj = KHO_SACH_CHUAN.find(b => b.id === khoId);
          return {
            bookCode: khoId || 'ngk',
            bookName: bookObj ? bookObj.name : (sp.ten || sp.tenSach || sp.name || 'Sách Hanami'),
            qty: Number(sp.soLuong || sp.qty || 1),
            price: Number(sp.gia || sp.price || bookObj?.price || 0)
          };
        })
      : [];

    const totalAmount = Number(
      rawOrder.tongThanhToan ?? rawOrder.totalAmount ?? items.reduce((s, it) => s + it.qty * it.price, 0)
    );
    const rawId = String(rawOrder.id || rawOrder.maDon || '').replace(/^#/, '').trim().toUpperCase();
    const candidateId = rawId && /^DH\d+$/i.test(rawId) ? rawId : layMaDonTiepTheo(orders);

    const byId = rawId && orders.some(o => String(o.id).toUpperCase() === rawId);
    const byContent = orders.some(
      o =>
        String(o.customerName || '').trim().toLowerCase() === cusName.toLowerCase() &&
        onlyDateVN(o.date) === orderDate &&
        (Number(o.totalAmount) || 0) === totalAmount
    );

    if (!byId && !byContent) {
      const newOrder = {
        id: candidateId,
        customerId: String(kh.maKhachHang || kh.customerId || rawOrder.customerId || '').trim().toUpperCase(),
        customerName: cusName,
        phone: kh.soDienThoai || rawOrder.phone || '',
        email: kh.email || rawOrder.email || '',
        address: kh.diaChi || rawOrder.address || 'Chưa cập nhật',
        note: kh.ghiChu || rawOrder.note || '',
        date: orderDate,
        paymentMethod: mapPaymentMethod(rawOrder.phuongThucThanhToan || rawOrder.paymentMethod),
        status: 'Chờ xác nhận',
        reviewed: false,
        items,
        totalAmount
      };
      orders.unshift(newOrder);
      seen.add(taoChuKyDon(newOrder));
      changed = true;
    }
  });

  if (changed) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }
  return orders;
}

function dongBoKhachHang(orders) {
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

function parseVNDateObj(dateStr) {
  const parts = onlyDateVN(dateStr).split('/').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) return new Date(parts[2], parts[1] - 1, parts[0]);
  return new Date(2026, 11, 8);
}

let currentChartType = 'week';
let chartObj = null;

function renderChart(type, orders) {
  currentChartType = type;
  const ctx = document.getElementById('revChart').getContext('2d');
  const validOrders = orders.filter(o => o.status !== 'Đã hủy');

  let labels = [];
  let data = [];

  if (type === 'week') {
    labels = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'];
    data = [620000, 1840000, 410000, 2350000, 780000, 2920000, 950000];
    validOrders.forEach(o => {
      const d = parseVNDateObj(o.date);
      data[(d.getDay() + 6) % 7] += Math.round((Number(o.totalAmount) || 0) * 0.25);
    });
  } else if (type === 'month') {
    labels = ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'];
    data = [1850000, 4620000, 1290000, 5140000];
    validOrders.forEach(o => {
      const d = parseVNDateObj(o.date);
      data[Math.min(3, Math.floor((d.getDate() - 1) / 7))] += Math.round((Number(o.totalAmount) || 0) * 0.25);
    });
  } else {
    labels = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
    data = [920000, 2480000, 650000, 3150000, 1120000, 3890000, 740000, 2760000, 1340000, 4210000, 1680000, 4950000];
    validOrders.forEach(o => {
      const d = parseVNDateObj(o.date);
      data[Math.min(11, Math.max(0, d.getMonth()))] += Math.round((Number(o.totalAmount) || 0) * 0.25);
    });
  }

  if (chartObj) chartObj.destroy();
  chartObj = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{ label: 'Doanh thu (VNĐ)', data, backgroundColor: '#d97706', borderRadius: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: v => v >= 1000000 ? (v / 1000000).toFixed(1).replace(/\.0$/, '') + 'tr' : v >= 1000 ? Math.round(v / 1000) + 'k' : v + 'đ'
          }
        }
      }
    }
  });
}

function ensureOrderCheckModal() {
  if (document.getElementById('orderCheckModal')) return;
  const wrap = document.createElement('div');
  wrap.id = 'orderCheckModal';
  wrap.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(15,23,42,0.5);z-index:9999;align-items:center;justify-content:center;padding:16px;';
  wrap.innerHTML = `
    <div style="background:#fff;border-radius:12px;max-width:540px;width:100%;padding:20px;box-shadow:0 20px 40px rgba(0,0,0,0.2);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <h3 id="ocTitle" style="margin:0;font-size:17px;">Chi tiết đơn chờ duyệt</h3>
        <button id="ocClose" type="button" style="border:none;background:#f1f5f9;border-radius:6px;padding:4px 10px;cursor:pointer;font-weight:700;">✕</button>
      </div>
      <div id="ocBody" style="font-size:13px;line-height:1.6;"></div>
      <div id="ocActions" style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;"></div>
    </div>
  `;
  document.body.appendChild(wrap);
  document.getElementById('ocClose').onclick = () => { wrap.style.display = 'none'; };
  wrap.addEventListener('click', e => { if (e.target === wrap) wrap.style.display = 'none'; });
}

window.xemVaKiemTraDon = function (orderId) {
  ensureOrderCheckModal();
  const orders = dongBoDonHangMoi();
  const customers = dongBoKhachHang(orders);
  const order = orders.find(o => String(o.id) === String(orderId));
  if (!order) return;

  const cusCode = order.customerId || layMaKhachHang(order.customerName, customers);
  const totalInventoryNow = layTongSoSachKho();
  const items = Array.isArray(order.items) ? order.items : [];
  let allEnough = true;

  const rowsHtml = items.map(it => {
    const need = Number(it.qty) || 1;
    const stock = layTonKhoCuaItem(it);
    const enough = stock >= need;
    if (!enough) allEnough = false;
    const badge = enough
      ? `<span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:99px;font-weight:700;font-size:12px;">Đủ hàng</span>`
      : `<span style="background:#fee2e2;color:#b91c1c;padding:2px 8px;border-radius:99px;font-weight:700;font-size:12px;">${stock === 0 ? 'Hết hàng' : 'Thiếu ' + (need - stock)}</span>`;

    return `
      <tr>
        <td style="padding:6px;border-bottom:1px solid #e2e8f0;"><strong>${it.bookName}</strong></td>
        <td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:center;">${need}</td>
        <td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:center;">${stock}</td>
        <td style="padding:6px;border-bottom:1px solid #e2e8f0;text-align:center;">${badge}</td>
      </tr>
    `;
  }).join('');

  const summaryBox = allEnough
    ? `<div style="background:#f0fdf4;border:1px solid #86efac;color:#166534;padding:8px 12px;border-radius:8px;margin-top:10px;">
         <strong>Đủ hàng trong kho:</strong> Có thể chấp nhận đơn ngay.
       </div>`
    : `<div style="background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;padding:8px 12px;border-radius:8px;margin-top:10px;">
         <strong>Không đủ hàng trong kho:</strong> Nên từ chối đơn hoặc nhập thêm kho trước khi duyệt.
       </div>`;

  document.getElementById('ocTitle').textContent = `Đơn ${order.id} — ${cusCode} - ${order.customerName}`;
  document.getElementById('ocBody').innerHTML = `
    <div style="background:#f8fafc;padding:10px 12px;border-radius:8px;margin-bottom:10px;">
      <div><strong>Mã KH:</strong> <strong>${cusCode}</strong> — <strong>Khách hàng:</strong> ${order.customerName}</div>
      <div><strong>Ngày đặt:</strong> ${onlyDateVN(order.date)} — <strong>Thanh toán:</strong> ${mapPaymentMethod(order.paymentMethod)}</div>
      <div><strong>Tổng tồn kho hệ thống:</strong> <strong>${totalInventoryNow}</strong> cuốn — <strong>Tổng tiền:</strong> <strong>${Number(order.totalAmount || 0).toLocaleString('vi-VN')}đ</strong></div>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="background:#f1f5f9;">
          <th style="padding:6px;text-align:left;">Sách</th>
          <th style="padding:6px;text-align:center;">Đặt</th>
          <th style="padding:6px;text-align:center;">Tồn kho</th>
          <th style="padding:6px;text-align:center;">Trạng thái</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
    ${summaryBox}
  `;

  document.getElementById('ocActions').innerHTML = `
    <button type="button" onclick="xuLyDonDashboard('${order.id}', 'reject', true)" style="background:#fee2e2;color:#b91c1c;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;font-weight:700;">✕ Từ chối đơn</button>
    <button type="button" onclick="xuLyDonDashboard('${order.id}', 'accept', true)" ${allEnough ? '' : 'disabled'} style="background:${allEnough ? '#15803d' : '#cbd5e1'};color:#fff;border:none;padding:8px 14px;border-radius:8px;cursor:${allEnough ? 'pointer' : 'not-allowed'};font-weight:700;">✓ Chấp nhận đơn</button>
  `;

  document.getElementById('orderCheckModal').style.display = 'flex';
};

window.xuLyDonDashboard = function (orderId, decision, closeModal = false) {
  const orders = dongBoDonHangMoi();
  const idx = orders.findIndex(o => String(o.id).replace(/^#/, '') === String(orderId).replace(/^#/, ''));
  if (idx === -1) return;

  if (decision === 'accept') {
    const canAccept = (orders[idx].items || []).every(it => layTonKhoCuaItem(it) >= (Number(it.qty) || 1));
    if (!canAccept) {
      xemVaKiemTraDon(orderId);
      return;
    }
    truTonKhoKhiDuyet(orders[idx]);
    orders[idx].status = 'Đang giao';
    orders[idx].reviewed = true;
  } else if (decision === 'reject') {
    orders[idx].status = 'Đã hủy';
    orders[idx].reviewed = true;
  }

  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  dongBoKhachHang(orders);
  if (closeModal && document.getElementById('orderCheckModal')) {
    document.getElementById('orderCheckModal').style.display = 'none';
  }
  renderAllDashboard();
};

function renderAllDashboard() {
  const orders = dongBoDonHangMoi();
  const customers = dongBoKhachHang(orders);
  const totalBooks = layTongSoSachKho();

  const validOrders = orders.filter(o => o.status !== 'Đã hủy');
  const totalRevenue = validOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  document.getElementById('kpiRevenue').textContent = totalRevenue.toLocaleString('vi-VN') + 'đ';
  document.getElementById('kpiOrders').textContent = orders.length;
  document.getElementById('kpiCustomers').textContent = customers.length;
  document.getElementById('kpiBooks').textContent = totalBooks;

  const bookSalesMap = {};
  validOrders.forEach(o => {
    (o.items || []).forEach(it => {
      const name = it.bookName || 'Sách Hanami';
      bookSalesMap[name] = (bookSalesMap[name] || 0) + (Number(it.qty) || 1);
    });
  });

  const topBooks = Object.keys(bookSalesMap)
    .map(name => ({ name, sold: bookSalesMap[name] }))
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  document.getElementById('tblTopBooks').innerHTML = topBooks.length === 0
    ? `<tr><td colspan="3" style="text-align:center;color:#64748b;padding:12px;">Chưa có dữ liệu bán sách</td></tr>`
    : topBooks.map((b, i) => `<tr><td>${i + 1}</td><td>${b.name}</td><td><strong>${b.sold}</strong> cuốn</td></tr>`).join('');

  const sortedCus = [...customers]
    .sort((a, b) => parseVNDateObj(b.joinDate) - parseVNDateObj(a.joinDate))
    .slice(0, 4);

  document.getElementById('tblNewCus').innerHTML = sortedCus.length === 0
    ? `<tr><td colspan="3" style="text-align:center;color:#64748b;padding:12px;">Chưa có khách hàng mới</td></tr>`
    : sortedCus.map(c => `<tr><td><strong>${c.id}</strong></td><td>${c.name}</td><td>${onlyDateVN(c.joinDate)}</td></tr>`).join('');

  const pendingList = orders.filter(o => !o.reviewed && o.status === 'Chờ xác nhận');
  document.getElementById('tblPending').innerHTML = pendingList.length === 0
    ? `<tr><td colspan="4" style="text-align:center;color:#64748b;padding:12px;">Không có đơn chờ duyệt</td></tr>`
    : pendingList.map(o => {
        const cusCode = o.customerId || layMaKhachHang(o.customerName, customers);
        return `
          <tr>
            <td style="white-space:nowrap;"><strong>${o.id}</strong></td>
            <td style="white-space:nowrap;"><strong>${cusCode}</strong></td>
            <td>${o.customerName}</td>
            <td style="white-space:nowrap;">
              <button type="button" title="Xem & kiểm tra kho" style="background:#e2e8f0;color:#0f172a;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xemVaKiemTraDon('${o.id}')">👁️</button>
              <button type="button" title="Chấp nhận" style="background:#dcfce7;color:#15803d;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xuLyDonDashboard('${o.id}', 'accept')">✓</button>
              <button type="button" title="Từ chối" style="background:#fee2e2;color:#b91c1c;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xuLyDonDashboard('${o.id}', 'reject')">✕</button>
            </td>
          </tr>
        `;
      }).join('');

  renderChart(currentChartType, orders);
}

window.addEventListener('storage', function (e) {
  if ([INVENTORY_KEY, INVENTORY_HISTORY_KEY, ORDERS_KEY, CUSTOMERS_KEY, LEGACY_ORDERS_KEY].includes(e.key)) {
    renderAllDashboard();
  }
});

window.addEventListener('hanami:inventory-updated', renderAllDashboard);

document.querySelectorAll('.filter-btns button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btns button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAllDashboard();
  });
});

const passModal = document.getElementById('passModal');
const passMsg = document.getElementById('passMsg');
const passForm = document.getElementById('passForm');

document.getElementById('btnOpenPass').onclick = () => {
  passMsg.style.display = 'none';
  passForm.reset();
  passModal.classList.add('open');
};
document.getElementById('btnClosePass').onclick = () => passModal.classList.remove('open');

passForm.onsubmit = function (e) {
  e.preventDefault();
  const res = changeAdminPass(
    document.getElementById('oldPass').value,
    document.getElementById('newPass').value,
    document.getElementById('confPass').value
  );
  passMsg.textContent = res.msg;
  passMsg.className = 'alert ' + (res.ok ? 'alert-ok' : 'alert-err');
  passMsg.style.display = 'block';
  if (res.ok) setTimeout(() => passModal.classList.remove('open'), 1000);
};

renderAllDashboard();