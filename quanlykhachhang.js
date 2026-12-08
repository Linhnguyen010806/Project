const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const KH_KEY = 'hanami_customers';
const ORDERS_KEY = 'hanami_orders';

const SAMPLE_BOOKS_KH = [
  { code: 'S01', name: 'Nhà Giả Kim', price: 109000 },
  { code: 'S02', name: 'Cây Cam Ngọt Của Tôi', price: 120000 },
  { code: 'S03', name: 'Tư Duy Nhanh Và Chậm', price: 189000 },
  { code: 'S04', name: 'Đắc Nhân Tâm', price: 86000 },
  { code: 'S05', name: 'Người Giàu Có Nhất Thành Babylon', price: 99000 },
  { code: 'S06', name: 'Tâm Lý Học Thành Công', price: 199000 },
  { code: 'S07', name: 'Tư Duy Ngược', price: 139000 },
  { code: 'S08', name: '60 Đề Minh Họa Tốt Nghiệp THPT 2026', price: 199000 }
];

const SAMPLE_CUSTOMERS_KH_25 = [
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

function tinhHangThe(totalSpent) {
  const spent = Number(totalSpent) || 0;
  if (spent > 5000000) return 'Diamond';
  if (spent >= 2000000) return 'Gold';
  return 'Silver';
}

function tao57DonMauKH() {
  const list = [];
  for (let i = 0; i < 57; i++) {
    const orderNum = 1001 + i;
    const cus = SAMPLE_CUSTOMERS_KH_25[i % SAMPLE_CUSTOMERS_KH_25.length];
    const b1 = SAMPLE_BOOKS_KH[i % SAMPLE_BOOKS_KH.length];
    const b2 = SAMPLE_BOOKS_KH[(i + 3) % SAMPLE_BOOKS_KH.length];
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

function xayDung25KhachHang(orders) {
  const map = new Map();

  SAMPLE_CUSTOMERS_KH_25.forEach((c, idx) => {
    map.set(c.name.trim().toLowerCase(), {
      ...c,
      totalSpent: (idx % 3 === 0 ? 2200000 : 450000),
      rank: (idx % 3 === 0 ? 'Gold' : 'Silver'),
      history: []
    });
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
    const orderDate = onlyDateVN(o.date);

    if (!hv.history.some(h => String(h.orderId) === String(o.id))) {
      hv.history.unshift({
        orderId: o.id,
        date: orderDate,
        total: amt
      });
      hv.totalSpent += amt;
      hv.rank = tinhHangThe(hv.totalSpent);
    }
  });

  return Array.from(map.values());
}

let rawOrders = [];
try {
  rawOrders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  if (!Array.isArray(rawOrders) || rawOrders.length === 0) {
    rawOrders = tao57DonMauKH();
  }
} catch (e) {
  rawOrders = tao57DonMauKH();
}

let danhSachHoiVien = xayDung25KhachHang(rawOrders);

function luuHoiVien() {
  localStorage.setItem(KH_KEY, JSON.stringify(danhSachHoiVien));
}
luuHoiVien();

function getRankBadge(rank) {
  if (rank === 'Gold') {
    return `<span class="badge-rank" style="background:#fef3c7;color:#b45309;">Gold</span>`;
  }
  if (rank === 'Diamond') {
    return `<span class="badge-rank" style="background:#1e293b;color:#fbbf24;">Diamond</span>`;
  }
  return `<span class="badge-rank" style="background:#f1f5f9;color:#334155;">Silver</span>`;
}

function capNhatKPIHoiVien() {
  const tongHV = danhSachHoiVien.length;
  const hoiVienMoi = danhSachHoiVien.filter(h => h.joinDate && h.joinDate.includes('12/2026')).length;
  const goldHV = danhSachHoiVien.filter(h => h.rank === 'Gold').length;
  const vipHV = danhSachHoiVien.filter(h => h.rank === 'Gold' || h.rank === 'Diamond').length;
  const tongChiTieu = danhSachHoiVien.reduce((sum, h) => sum + (Number(h.totalSpent) || 0), 0);
  const ltvTB = tongHV > 0 ? Math.round(tongChiTieu / tongHV) : 0;
  const tyLeVIP = tongHV > 0 ? ((vipHV / tongHV) * 100).toFixed(1) : '0.0';

  document.getElementById('kpiTongHoiVien').textContent = tongHV;
  document.getElementById('kpiHoiVienMoi').textContent = hoiVienMoi;
  document.getElementById('kpiHoiVienGold').textContent = goldHV;
  document.getElementById('kpiKhachThanThiet').textContent = vipHV;
  document.getElementById('kpiTyLeVIP').textContent = tyLeVIP + '%';
  document.getElementById('kpiLTV').textContent = ltvTB.toLocaleString('vi-VN') + 'đ';
  document.getElementById('kpiDoanhThuHoiVien').textContent = tongChiTieu.toLocaleString('vi-VN') + 'đ';
}

function renderDanhSachHoiVien() {
  const tbody = document.getElementById('tblHoiVien');
  const keyword = document.getElementById('timKiemHoiVien').value.trim().toLowerCase();
  const rankFilter = document.getElementById('locHangThe').value;

  const filtered = danhSachHoiVien.filter(hv => {
    const matchRank = rankFilter === 'all' || hv.rank === rankFilter;
    const matchSearch =
      String(hv.name || '').toLowerCase().includes(keyword) ||
      String(hv.id || '').toLowerCase().includes(keyword) ||
      String(hv.phone || '').includes(keyword);
    return matchRank && matchSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 20px; color: var(--muted);">Không tìm thấy hội viên phù hợp.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(hv => `
    <tr>
      <td><strong>${hv.id}</strong></td>
      <td>${hv.name}</td>
      <td>${hv.phone || '—'}</td>
      <td>${onlyDateVN(hv.joinDate)}</td>
      <td><strong>${Number(hv.totalSpent || 0).toLocaleString('vi-VN')}đ</strong></td>
      <td>${getRankBadge(hv.rank)}</td>
      <td><button type="button" class="btn-sm" onclick="xemChiTietHoiVien('${hv.id}')">🔍 Chi tiết</button></td>
    </tr>
  `).join('');
}

let chartRankPie = null;

function renderRankChart() {
  const ctx = document.getElementById('rankPieChart').getContext('2d');
  if (chartRankPie) chartRankPie.destroy();

  const silverCount = danhSachHoiVien.filter(h => h.rank === 'Silver').length;
  const goldCount = danhSachHoiVien.filter(h => h.rank === 'Gold').length;
  const diamondCount = danhSachHoiVien.filter(h => h.rank === 'Diamond').length;

  chartRankPie = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['Silver', 'Gold', 'Diamond'],
      datasets: [{
        data: [silverCount, goldCount, diamondCount],
        backgroundColor: ['#94a3b8', '#d97706', '#1e293b'],
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      plugins: { legend: { position: 'right' } }
    }
  });
}

function xemChiTietHoiVien(id) {
  const hv = danhSachHoiVien.find(h => String(h.id) === String(id));
  if (!hv) return;

  document.getElementById('modalTitleHoiVien').textContent = `Hồ sơ độc giả ${hv.id}`;

  const history = Array.isArray(hv.history) ? hv.history : [];
  const historyHTML = history.map(item => `
    <tr>
      <td><strong>${item.orderId}</strong></td>
      <td>${onlyDateVN(item.date)}</td>
      <td><strong>${Number(item.total || 0).toLocaleString('vi-VN')}đ</strong></td>
    </tr>
  `).join('');

  document.getElementById('noidungChiTietHV').innerHTML = `
    <div style="background: #f8fafc; border: 1px solid var(--border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 13px; line-height: 1.75;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
        <strong>${hv.name}</strong>
        ${getRankBadge(hv.rank)}
      </div>
      <div><strong>Số điện thoại:</strong> ${hv.phone || '—'} — <strong>Email:</strong> ${hv.email || '—'}</div>
      <div><strong>Ngày tham gia:</strong> ${onlyDateVN(hv.joinDate)} — <strong>Tổng chi tiêu:</strong> <strong style="color: var(--accent);">${Number(hv.totalSpent || 0).toLocaleString('vi-VN')}đ</strong></div>
      <div><strong>Địa chỉ:</strong> ${hv.address || 'Chưa cập nhật'}</div>
    </div>

    <div class="card-head" style="margin-bottom: 8px;">
      <h3 style="font-size: 16px;">Lịch sử đơn hàng</h3>
    </div>
    <table>
      <thead>
        <tr><th>Mã đơn</th><th>Ngày đặt</th><th>Tổng tiền</th></tr>
      </thead>
      <tbody>
        ${historyHTML || '<tr><td colspan="3" style="text-align:center; color: var(--muted);">Chưa có lịch sử mua hàng.</td></tr>'}
      </tbody>
    </table>
  `;

  document.getElementById('modalChiTietHoiVien').classList.add('open');
}

document.getElementById('btnDongChiTietHV').onclick = () => {
  document.getElementById('modalChiTietHoiVien').classList.remove('open');
};

document.getElementById('timKiemHoiVien').addEventListener('input', renderDanhSachHoiVien);
document.getElementById('locHangThe').addEventListener('change', renderDanhSachHoiVien);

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

capNhatKPIHoiVien();
renderDanhSachHoiVien();
renderRankChart();