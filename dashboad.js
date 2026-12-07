// Kiểm tra quyền Admin
const admin = requireAdmin();
if (admin) {
  document.getElementById('adminName').textContent = 'Xin chào, ' + admin.name;
}

// Dữ liệu thống kê mẫu
const dashboardData = {
  revenue: 128500000,
  orders: 342,
  customers: 186,
  books: 540,
  chart: {
    week: {
      labels: ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'CN'],
      data: [2400000, 3100000, 2850000, 4200000, 5100000, 6800000, 7400000]
    },
    month: {
      labels: ['Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4'],
      data: [26500000, 31200000, 34800000, 36000000]
    },
    year: {
      labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'],
      data: [8500000, 9200000, 10400000, 9800000, 11200000, 10900000, 12500000, 11800000, 13400000, 14100000, 15200000, 16800000]
    }
  },
  topBooks: [
    { name: 'Nhà Giả Kim', sold: 128 },
    { name: 'Cây Cam Ngọt Của Tôi', sold: 114 },
    { name: 'Tư Duy Nhanh Và Chậm', sold: 96 },
    { name: 'Atomic Habits', sold: 89 },
    { name: 'Đắc Nhân Tâm', sold: 77 }
  ],
  newCustomers: [
    { name: 'Trần Minh Thư', date: '05/12/2026' },
    { name: 'Lê Hoàng Nam', date: '04/12/2026' },
    { name: 'Phạm Bảo Trâm', date: '03/12/2026' },
    { name: 'Đỗ Gia Huy', date: '02/12/2026' }
  ],
  pendingOrders: [
    { id: '#DH1045', customer: 'Nguyễn Lan Anh', status: 'Chờ xác nhận' },
    { id: '#DH1046', customer: 'Vũ Quang Khải', status: 'Chờ đóng gói' },
    { id: '#DH1047', customer: 'Bùi Thu Hà', status: 'Chờ xác nhận' }
  ]
};

// Hiển thị 4 thẻ KPI
document.getElementById('kpiRevenue').textContent = dashboardData.revenue.toLocaleString('vi-VN') + 'đ';
document.getElementById('kpiOrders').textContent = dashboardData.orders;
document.getElementById('kpiCustomers').textContent = dashboardData.customers;
document.getElementById('kpiBooks').textContent = dashboardData.books;

// Hiển thị 3 bảng thống kê phụ
document.getElementById('tblTopBooks').innerHTML = dashboardData.topBooks
  .map((b, i) => `<tr><td>${i + 1}</td><td>${b.name}</td><td><strong>${b.sold}</strong> cuốn</td></tr>`)
  .join('');

document.getElementById('tblNewCus').innerHTML = dashboardData.newCustomers
  .map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`)
  .join('');

document.getElementById('tblPending').innerHTML = dashboardData.pendingOrders
  .map(o => `<tr><td><strong>${o.id}</strong></td><td>${o.customer}</td><td><span class="badge-wait">${o.status}</span></td></tr>`)
  .join('');

// Vẽ biểu đồ doanh thu + bộ lọc Tuần / Tháng / Năm
let chartObj = null;
function renderChart(type) {
  const ctx = document.getElementById('revChart').getContext('2d');
  const item = dashboardData.chart[type];
  if (chartObj) chartObj.destroy();

  chartObj = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: item.labels,
      datasets: [{
        label: 'Doanh thu (VNĐ)',
        data: item.data,
        backgroundColor: '#d97706',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { callback: v => (v / 1000000) + 'tr' }
        }
      }
    }
  });
}
renderChart('week');

document.querySelectorAll('.filter-btns button').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btns button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderChart(btn.dataset.type);
  });
});

// Modal Đổi mật khẩu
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