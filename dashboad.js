const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const ORDERS_KEY = 'hanami_orders';
const LEGACY_ORDERS_KEY = 'lichSuDonHang';
const CUSTOMERS_KEY = 'hanami_customers';
const INVENTORY_KEY = 'hanami_inventory';
const INVENTORY_HISTORY_KEY = 'hanami_inventory_history';
const BOOK_STORAGE_KEYS = ['hanami_books', 'hanami_kho', 'quanlykho_books', 'books'];

const SAMPLE_BOOKS_DASH = [
  { code: 'S01', name: 'Nhà Giả Kim', price: 109000, stock: 25 },
  { code: 'S02', name: 'Cây Cam Ngọt Của Tôi', price: 120000, stock: 12 },
  { code: 'S03', name: 'Tư Duy Nhanh Và Chậm', price: 189000, stock: 2 },
  { code: 'S04', name: 'Đắc Nhân Tâm', price: 86000, stock: 0 },
  { code: 'S05', name: 'Người Giàu Có Nhất Thành Babylon', price: 99000, stock: 18 },
  { code: 'S06', name: 'Tâm Lý Học Thành Công', price: 199000, stock: 8 },
  { code: 'S07', name: 'Tư Duy Ngược', price: 139000, stock: 14 },
  { code: 'S08', name: '60 Đề Minh Họa Tốt Nghiệp THPT 2026', price: 199000, stock: 10 }
];

const SAMPLE_CUSTOMERS_25 = [
  { id: 'KH101', name: 'Trần Minh Thư', phone: '0977889900', email: 'minhthu@gmail.com', address: '15 Trần Phú, Ba Đình, Hà Nội', joinDate: '05/12/2026' },
  { id: 'KH102', name: 'Lê Hoàng Nam', phone: '0912345678', email: 'hoangnam@gmail.com', address: '102 Hoàng Quốc Việt, Cầu Giấy, Hà Nội', joinDate: '04/12/2026' },
  { id: 'KH103', name: 'Phạm Bảo Trâm', phone: '0988112233', email: 'baotram@gmail.com', address: '29 Láng Hạ, Đống Đa, Hà Nội', joinDate: '03/12/2026' },
  { id: 'KH104', name: 'Đỗ Gia Huy', phone: '0933998877', email: 'giahuy@gmail.com', address: '77 Giải Phóng, Hai Bà Trưng, Hà Nội', joinDate: '02/12/2026' },
  { id: 'KH105', name: 'Nguyễn Lan Anh', phone: '0987654321', email: 'lananh@gmail.com', address: '12 Nguyễn Trãi, Thanh Xuân, Hà Nội', joinDate: '01/12/2026' },
  { id: 'KH106', name: 'Vũ Quang Khải', phone: '0911223344', email: 'quangkhai@gmail.com', address: '45 Cầu Giấy, Cầu Giấy, Hà Nội', joinDate: '30/11/2026' },
  { id: 'KH107', name: 'Bùi Thu Hà', phone: '0933445566', email: 'thuha@gmail.com', address: '88 Lê Văn Lương, Thanh Xuân, Hà Nội', joinDate: '29/11/2026' },
  { id: 'KH108', name: 'Hoàng Minh Đức', phone: '0905112299', email: 'minhduc@gmail.com', address: '201 Kim Mã, Ba Đình, Hà Nội', joinDate: '28/11/2026' },
  { id: 'KH109', name: 'Ngô Khánh Linh', phone: '0966778811', email: 'khanhlinh@gmail.com', address: '54 Thái Hà, Đống Đa, Hà Nội', joinDate: '27/11/2026' },
  { id: 'KH110', name: 'Phan Quốc Bảo', phone: '0922334455', email: 'quocbao@gmail.com', address: '91 Bà Triệu, Hai Bà Trưng, Hà Nội', joinDate: '26/11/2026' },
  { id: 'KH111', name: 'Đặng Phương Thảo', phone: '0904112233', email: 'phuongthao@gmail.com', address: '23 Phan Đình Phùng, Ba Đình, Hà Nội', joinDate: '25/11/2026' },
  { id: 'KH112', name: 'Trịnh Anh Tuấn', phone: '0916778899', email: 'anhtuan@gmail.com', address: '68 Xuân Thủy, Cầu Giấy, Hà Nội', joinDate: '24/11/2026' },
  { id: 'KH113', name: 'Võ Ngọc Mai', phone: '0983224466', email: 'ngocmai@gmail.com', address: '19 Chùa Bộc, Đống Đa, Hà Nội', joinDate: '23/11/2026' },
  { id: 'KH114', name: 'Lý Thanh Tùng', phone: '0945667788', email: 'thanhtung@gmail.com', address: '114 Minh Khai, Hai Bà Trưng, Hà Nội', joinDate: '22/11/2026' },
  { id: 'KH115', name: 'Đinh Mỹ Duyên', phone: '0971223388', email: 'myduyen@gmail.com', address: '42 Khuất Duy Tiến, Thanh Xuân, Hà Nội', joinDate: '21/11/2026' },
  { id: 'KH116', name: 'Mai Hữu Nghĩa', phone: '0938119922', email: 'huunghia@gmail.com', address: '79 Nguyễn Chí Thanh, Đống Đa, Hà Nội', joinDate: '20/11/2026' },
  { id: 'KH117', name: 'Hồ Thảo Vy', phone: '0962445577', email: 'thaovy@gmail.com', address: '11 Đội Cấn, Ba Đình, Hà Nội', joinDate: '19/11/2026' },
  { id: 'KH118', name: 'Dương Đức Anh', phone: '0919336699', email: 'ducanh@gmail.com', address: '156 Trần Duy Hưng, Cầu Giấy, Hà Nội', joinDate: '18/11/2026' },
  { id: 'KH119', name: 'Tạ Kim Ngân', phone: '0985661144', email: 'kimngan@gmail.com', address: '37 Tôn Đức Thắng, Đống Đa, Hà Nội', joinDate: '17/11/2026' },
  { id: 'KH120', name: 'Hà Văn Lâm', phone: '0909887766', email: 'vanlam@gmail.com', address: '83 Lò Đúc, Hai Bà Trưng, Hà Nội', joinDate: '16/11/2026' },
  { id: 'KH121', name: 'Chu Hải Yến', phone: '0974553311', email: 'haiyen@gmail.com', address: '52 Ngụy Như Kon Tum, Thanh Xuân, Hà Nội', joinDate: '15/11/2026' },
  { id: 'KH122', name: 'Cao Minh Khoa', phone: '0931772266', email: 'minhkhoa@gmail.com', address: '205 Giảng Võ, Ba Đình, Hà Nội', joinDate: '14/11/2026' },
  { id: 'KH123', name: 'Kiều Bích Ngọc', phone: '0968115599', email: 'bichngoc@gmail.com', address: '94 Ô Chợ Dừa, Đống Đa, Hà Nội', joinDate: '13/11/2026' },
  { id: 'KH124', name: 'Lâm Thành Đạt', phone: '0927448800', email: 'thanhdat@gmail.com', address: '129 Bạch Mai, Hai Bà Trưng, Hà Nội', joinDate: '12/11/2026' },
  { id: 'KH125', name: 'Phùng Tú Linh', phone: '0981993377', email: 'tulin@gmail.com', address: '61 Lê Trọng Tấn, Thanh Xuân, Hà Nội', joinDate: '11/11/2026' }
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

function parseJSONArray(key) {
  try {
    const raw = JSON.parse(localStorage.getItem(key) || 'null');
    return Array.isArray(raw) ? raw : null;
  } catch (e) {
    return null;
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

function layTonKhoTungSach() {
  const invObj = parseJSONObject(INVENTORY_KEY);
  const hasInv = Object.keys(invObj).length > 0;
  const bookList = BOOK_STORAGE_KEYS.map(k => parseJSONArray(k)).find(arr => Array.isArray(arr) && arr.length > 0) || [];

  const mapByCode = {};
  const mapByName = {};

  SAMPLE_BOOKS_DASH.forEach(b => {
    const qty = hasInv ? Number(invObj[b.code] ?? invObj[b.name] ?? b.stock) : Number(b.stock);
    mapByCode[b.code.toUpperCase()] = qty;
    mapByName[b.name.toLowerCase()] = qty;
  });

  bookList.forEach(b => {
    const code = String(b.code || b.id || b.maSach || '').trim().toUpperCase();
    const name = String(b.name || b.bookName || b.title || '').trim().toLowerCase();
    const qty = hasInv && code && invObj[code] !== undefined
      ? Number(invObj[code])
      : Number(b.stock ?? b.quantity ?? b.soLuong ?? b.tonKho ?? 10);
    if (code) mapByCode[code] = qty;
    if (name) mapByName[name] = qty;
  });

  return { mapByCode, mapByName, hasInv, invObj };
}

function layTonKhoCuaItem(item) {
  const { mapByCode, mapByName } = layTonKhoTungSach();
  const code = String(item.bookCode || item.maSach || '').trim().toUpperCase();
  const name = String(item.bookName || item.name || '').trim().toLowerCase();
  if (code && mapByCode[code] !== undefined) return Number(mapByCode[code]) || 0;
  if (name && mapByName[name] !== undefined) return Number(mapByName[name]) || 0;
  return 10;
}

function truTonKhoKhiDuyet(order) {
  const { invObj } = layTonKhoTungSach();
  const nextInv = { ...invObj };
  SAMPLE_BOOKS_DASH.forEach(b => {
    if (nextInv[b.code] === undefined) nextInv[b.code] = b.stock;
  });

  (order.items || []).forEach(it => {
    const qty = Number(it.qty) || 1;
    let code = String(it.bookCode || it.maSach || '').trim().toUpperCase();
    if (!code) {
      const found = SAMPLE_BOOKS_DASH.find(b => b.name.toLowerCase() === String(it.bookName || '').trim().toLowerCase());
      if (found) code = found.code;
    }
    if (code) {
      nextInv[code] = Math.max(0, (Number(nextInv[code]) || 0) - qty);
    }
  });

  localStorage.setItem(INVENTORY_KEY, JSON.stringify(nextInv));
  window.dispatchEvent(new CustomEvent('hanami:inventory-updated'));
}

function tao57DonMauDash() {
  const list = [];
  for (let i = 0; i < 57; i++) {
    const orderNum = 1001 + i;
    const cus = SAMPLE_CUSTOMERS_25[i % SAMPLE_CUSTOMERS_25.length];
    const b1 = SAMPLE_BOOKS_DASH[i % SAMPLE_BOOKS_DASH.length];
    const b2 = SAMPLE_BOOKS_DASH[(i + 3) % SAMPLE_BOOKS_DASH.length];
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

    // 4 đơn chờ duyệt với các tình huống dễ test:
    // DH1054: Đủ hàng (1 món)
    // DH1055: Đủ hàng (2 món)
    // DH1056: Thiếu hàng (đặt 5 Tư Duy Nhanh Và Chậm, kho chỉ có 2)
    // DH1057: Hết hàng (đặt 2 Đắc Nhân Tâm, kho có 0)
    if (i === 53) {
      status = 'Chờ xác nhận';
      reviewed = false;
      items.splice(0, items.length, { bookCode: 'S01', bookName: 'Nhà Giả Kim', qty: 2, price: 109000 });
    } else if (i === 54) {
      status = 'Chờ xác nhận';
      reviewed = false;
      items.splice(0, items.length,
        { bookCode: 'S02', bookName: 'Cây Cam Ngọt Của Tôi', qty: 1, price: 120000 },
        { bookCode: 'S05', bookName: 'Người Giàu Có Nhất Thành Babylon', qty: 2, price: 99000 }
      );
    } else if (i === 55) {
      status = 'Chờ xác nhận';
      reviewed = false;
      items.splice(0, items.length,
        { bookCode: 'S03', bookName: 'Tư Duy Nhanh Và Chậm', qty: 5, price: 189000 }
      );
    } else if (i === 56) {
      status = 'Chờ xác nhận';
      reviewed = false;
      items.splice(0, items.length,
        { bookCode: 'S04', bookName: 'Đắc Nhân Tâm', qty: 2, price: 86000 }
      );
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
      totalAmount: items.reduce((s, it) => s + it.qty * it.price, 0)
    });
  }
  return list.reverse();
}

function xayDungKhachHang25TuDon(orders, existingCustomers = []) {
  const map = new Map();
  SAMPLE_CUSTOMERS_25.forEach(c => {
    map.set(c.name.trim().toLowerCase(), { ...c, totalSpent: 0, rank: 'Silver', history: [] });
  });

  existingCustomers.forEach(c => {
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
      hv.history.push({ orderId: o.id, date: onlyDateVN(o.date), total: amt });
      hv.totalSpent += amt;
      hv.rank = tinhHangThe(hv.totalSpent);
    }
  });

  return Array.from(map.values()).map(hv => ({ ...hv, history: [...hv.history].reverse() }));
}

const DEFAULT_ORDERS = tao57DonMauDash();
const DEFAULT_CUSTOMERS = xayDungKhachHang25TuDon(DEFAULT_ORDERS);

function layTongSoSachKho() {
  const { mapByCode } = layTonKhoTungSach();
  return Object.values(mapByCode).reduce((sum, v) => sum + (Number(v) || 0), 0);
}

function laySoLuongXuatKho() {
  const history = parseJSONArray(INVENTORY_HISTORY_KEY) || [];
  return history
    .filter(item => item && item.loai === 'Xuất kho')
    .reduce((sum, item) => sum + (Number(item.soLuong) || 0), 0);
}

function layMaDonTiepTheo(orders) {
  let maxNum = 1057;
  orders.forEach(o => {
    const m = String(o.id || '').replace(/^#/, '').match(/^DH(\d+)$/i);
    if (m) {
      const n = parseInt(m[1], 10);
      if (!Number.isNaN(n) && n > maxNum) maxNum = n;
    }
  });
  return 'DH' + (maxNum + 1);
}

function dongBoDonHangMoi() {
  let orders = parseJSONArray(ORDERS_KEY);
  if (!orders || orders.length === 0) {
    orders = JSON.parse(JSON.stringify(DEFAULT_ORDERS));
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  orders = orders.map(o => {
    const status = o.status || 'Chờ xác nhận';
    const reviewed = typeof o.reviewed === 'boolean' ? o.reviewed : status !== 'Chờ xác nhận';
    return {
      ...o,
      id: String(o.id || '').replace(/^#/, '').toUpperCase(),
      date: onlyDateVN(o.date),
      paymentMethod: mapPaymentMethod(o.paymentMethod),
      status,
      reviewed
    };
  });

  const legacyOrders = parseJSONArray(LEGACY_ORDERS_KEY) || [];
  let changed = false;

  legacyOrders.forEach((rawOrder, idx) => {
    const kh = rawOrder.khachHang || {};
    const cusName = kh.hoTen || rawOrder.customerName || 'Khách hàng mới';
    const orderDate = onlyDateVN(rawOrder.ngayDat || rawOrder.date);
    const items = Array.isArray(rawOrder.sanPham)
      ? rawOrder.sanPham.map((sp, i) => ({
          bookCode: sp.bookCode || sp.maSach || `S${String(i + 1).padStart(2, '0')}`,
          bookName: sp.ten || sp.tenSach || sp.name || 'Sách Hanami',
          qty: Number(sp.soLuong || sp.qty || 1),
          price: Number(sp.gia || sp.price || 0)
        }))
      : [];

    const totalAmount = Number(
      rawOrder.tongThanhToan ?? rawOrder.totalAmount ?? items.reduce((s, it) => s + it.qty * it.price, 0)
    );
    const rawId = String(rawOrder.id || rawOrder.maDon || '').replace(/^#/, '').trim().toUpperCase();

    const isDup = orders.some(
      o =>
        (rawId && String(o.id).toUpperCase() === rawId) ||
        (String(o.customerName).toLowerCase() === String(cusName).toLowerCase() &&
          o.date === orderDate &&
          Number(o.totalAmount) === totalAmount &&
          idx < 5)
    );

    if (!isDup) {
      orders.unshift({
        id: rawId && /^DH\d+$/i.test(rawId) ? rawId : layMaDonTiepTheo(orders),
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
      });
      changed = true;
    }
  });

  if (changed) localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return orders;
}

function dongBoKhachHang(orders) {
  const existing = parseJSONArray(CUSTOMERS_KEY) || DEFAULT_CUSTOMERS;
  const synced = xayDungKhachHang25TuDon(orders, existing);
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

// Modal xem chi tiết đơn + kiểm tra tồn kho trước khi duyệt/từ chối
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
  const order = orders.find(o => String(o.id) === String(orderId));
  if (!order) return;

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

  document.getElementById('ocTitle').textContent = `Đơn ${order.id} — ${order.customerName}`;
  document.getElementById('ocBody').innerHTML = `
    <div style="background:#f8fafc;padding:10px 12px;border-radius:8px;margin-bottom:10px;">
      <div><strong>Ngày đặt:</strong> ${onlyDateVN(order.date)} — <strong>Thanh toán:</strong> ${mapPaymentMethod(order.paymentMethod)}</div>
      <div><strong>SĐT:</strong> ${order.phone || '—'} — <strong>Tổng tiền:</strong> <strong>${Number(order.totalAmount || 0).toLocaleString('vi-VN')}đ</strong></div>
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
  const exportedQty = laySoLuongXuatKho();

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

  if (exportedQty > 0 && Object.keys(bookSalesMap).length > 0) {
    const firstKey = Object.keys(bookSalesMap)[0];
    bookSalesMap[firstKey] += exportedQty;
  }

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
    ? `<tr><td colspan="2" style="text-align:center;color:#64748b;padding:12px;">Chưa có khách hàng mới</td></tr>`
    : sortedCus.map(c => `<tr><td>${c.name}</td><td>${onlyDateVN(c.joinDate)}</td></tr>`).join('');

  const pendingList = orders.filter(o => !o.reviewed && o.status === 'Chờ xác nhận');
  document.getElementById('tblPending').innerHTML = pendingList.length === 0
    ? `<tr><td colspan="3" style="text-align:center;color:#64748b;padding:12px;">Không có đơn chờ duyệt</td></tr>`
    : pendingList.map(o => `
        <tr>
          <td style="white-space:nowrap;"><strong>${o.id}</strong></td>
          <td>${o.customerName}</td>
          <td style="white-space:nowrap;">
            <button type="button" title="Xem & kiểm tra kho" style="background:#e2e8f0;color:#0f172a;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xemVaKiemTraDon('${o.id}')">👁️</button>
            <button type="button" title="Chấp nhận" style="background:#dcfce7;color:#15803d;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xuLyDonDashboard('${o.id}', 'accept')">✓</button>
            <button type="button" title="Từ chối" style="background:#fee2e2;color:#b91c1c;border:none;padding:3px 7px;border-radius:5px;cursor:pointer;font-weight:700;" onclick="xuLyDonDashboard('${o.id}', 'reject')">✕</button>
          </td>
        </tr>
      `).join('');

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