const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

const KH_KEY = 'hanami_customers';

let danhSachHoiVien = JSON.parse(localStorage.getItem(KH_KEY)) || [
  {
    id: 'KH101',
    name: 'Trần Minh Thư',
    phone: '0977889900',
    email: 'minhthu@gmail.com',
    address: '15 Trần Phú, Ba Đình, Hà Nội',
    joinDate: '05/12/2026',
    totalSpent: 6200000,
    rank: 'Diamond',
    history: [
      { orderId: 'DH1030', date: '10/11/2026', total: 3200000 },
      { orderId: 'DH1040', date: '25/11/2026', total: 3000000 }
    ]
  },
  {
    id: 'KH102',
    name: 'Lê Hoàng Nam',
    phone: '0912345678',
    email: 'hoangnam@gmail.com',
    address: '102 Hoàng Quốc Việt, Cầu Giấy, Hà Nội',
    joinDate: '04/12/2026',
    totalSpent: 3500000,
    rank: 'Gold',
    history: [
      { orderId: 'DH1022', date: '15/11/2026', total: 1500000 },
      { orderId: 'DH1046', date: '04/12/2026', total: 2000000 }
    ]
  },
  {
    id: 'KH103',
    name: 'Phạm Bảo Trâm',
    phone: '0988112233',
    email: 'baotram@gmail.com',
    address: '29 Láng Hạ, Đống Đa, Hà Nội',
    joinDate: '03/12/2026',
    totalSpent: 1200000,
    rank: 'Silver',
    history: [
      { orderId: 'DH1015', date: '01/12/2026', total: 1200000 }
    ]
  },
  {
    id: 'KH104',
    name: 'Đỗ Gia Huy',
    phone: '0933998877',
    email: 'giahuy@gmail.com',
    address: '77 Giải Phóng, Hai Bà Trưng, Hà Nội',
    joinDate: '02/12/2026',
    totalSpent: 2800000,
    rank: 'Gold',
    history: [
      { orderId: 'DH1008', date: '20/11/2026', total: 2800000 }
    ]
  }
];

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
      hv.name.toLowerCase().includes(keyword) ||
      hv.id.toLowerCase().includes(keyword) ||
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
      <td>${hv.joinDate || '—'}</td>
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
  const hv = danhSachHoiVien.find(h => h.id === id);
  if (!hv) return;

  document.getElementById('modalTitleHoiVien').textContent = `Hồ sơ độc giả ${hv.id}`;

  const history = Array.isArray(hv.history) ? hv.history : [];
  const historyHTML = history.map(item => `
    <tr>
      <td><strong>${item.orderId}</strong></td>
      <td>${item.date}</td>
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
      <div><strong>Ngày tham gia:</strong> ${hv.joinDate || '—'} — <strong>Tổng chi tiêu:</strong> <strong style="color: var(--accent);">${Number(hv.totalSpent || 0).toLocaleString('vi-VN')}đ</strong></div>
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