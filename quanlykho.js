// KIỂM TRA QUYỀN ADMIN
const admin = requireAdmin();

if (admin) {
    document.getElementById("adminName").textContent =
        "Xin chào, " + admin.name;
}

// ==========================================
// ĐỔI MẬT KHẨU ADMIN
// ==========================================

const btnOpenPass = document.getElementById("btnOpenPass");
const btnClosePass = document.getElementById("btnClosePass");
const passModal = document.getElementById("passModal");
const passForm = document.getElementById("passForm");

if (btnOpenPass) {
    btnOpenPass.addEventListener("click", function () {
        passModal.classList.add("open");
    });
}

if (btnClosePass) {
    btnClosePass.addEventListener("click", function () {
        passModal.classList.remove("open");
    });
}

if (passForm) {
    passForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const oldPass = document.getElementById("oldPass").value;
        const newPass = document.getElementById("newPass").value;
        const confPass = document.getElementById("confPass").value;
        const passMsg = document.getElementById("passMsg");

        const result = changeAdminPass(oldPass, newPass, confPass);

        passMsg.textContent = result.message;
        passMsg.style.color = result.success ? "green" : "red";

        if (result.success) {
            passForm.reset();
        }
    });
}

const danhSachSachKho = [
    { id: "dnt", name: "Đắc Nhân Tâm", author: "Dale Carnegie", category: "PHÁT TRIỂN BẢN THÂN" },
    { id: "ttbt", name: "Thiên tài bên trái, kẻ điên bên phải", author: "Alain de Botton", category: "PHÁT TRIỂN BẢN THÂN" },
    { id: "tlhtc", name: "Tâm lý học thành công", author: "Carol S. Dweck", category: "PHÁT TRIỂN BẢN THÂN" },
    { id: "tdnvc", name: "Tư duy nhanh và chậm", author: "Daniel Kahneman", category: "PHÁT TRIỂN BẢN THÂN" },
    { id: "tdn", name: "Tư duy ngược", author: "Nguyễn Anh Dũng", category: "PHÁT TRIỂN BẢN THÂN" },
    { id: "dbg", name: "Dám bị ghét", author: "Ichiro Kishimi", category: "PHÁT TRIỂN BẢN THÂN" },

    { id: "ove", name: "Người đàn ông mang tên Ove", author: "Fredrik Backman", category: "TIỂU THUYẾT" },
    { id: "cam", name: "Cây cam ngọt của tôi", author: "José Mauro de Vasconcelos", category: "TIỂU THUYẾT" },
    { id: "ngk", name: "Nhà giả kim", author: "Paulo Coelho", category: "TIỂU THUYẾT" },
    { id: "sd", name: "Số đỏ", author: "Vũ Trọng Phụng", category: "TIỂU THUYẾT" },
    { id: "td", name: "Tắt đèn", author: "Ngô Tất Tố", category: "TIỂU THUYẾT" },
    { id: "bsv", name: "Bông sen vàng", author: "Nhiều tác giả", category: "TIỂU THUYẾT" },

    { id: "ehln", name: "Em học lễ nghĩa", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "ttgt", name: "Tự tin giao tiếp", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "cd1", name: "Tư duy cho bé - Câu đố", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "cd2", name: "Tư duy cho bé - Đồng dao", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "cd3", name: "Tư duy cho bé - Thơ", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "cd4", name: "Tư duy cho bé - Truyện", author: "Nhiều tác giả", category: "THIẾU NHI" },
    { id: "ttdd", name: "Tuổi thơ dữ dội", author: "Phùng Quán", category: "THIẾU NHI" },
    { id: "dm", name: "Dế mèn phiêu lưu ký", author: "Tô Hoài", category: "THIẾU NHI" },
    { id: "mhbtl", name: "Mẹ hỏi bé trả lời", author: "Nhiều tác giả", category: "THIẾU NHI" },

    { id: "48nt", name: "48 nguyên tắc chủ chốt của quyền lực", author: "Robert Greene", category: "KINH DOANH" },
    { id: "ngcntb", name: "Người giàu có nhất thành Babylon", author: "George S. Clason", category: "KINH DOANH" },
    { id: "ttdvd", name: "Từ tốt đến vĩ đại", author: "Jim Collins", category: "KINH DOANH" },
    { id: "tdqld", name: "Peter Drucker - Tư duy đúng quản lý đúng", author: "Peter Drucker", category: "KINH DOANH" },
    { id: "nttdcl", name: "Nghệ thuật tư duy chiến lược", author: "Avinash K. Dixit và Barry J. Nalebuff", category: "KINH DOANH" },
    { id: "lskthll", name: "Lược sử kinh tế học lầy lội", author: "Đang cập nhật", category: "KINH DOANH" },

    { id: "hsk1", name: "Giáo trình chuẩn HSK 1", author: "Đang cập nhật", category: "NGOẠI NGỮ" },
    { id: "hsk2", name: "Giáo trình chuẩn HSK 2", author: "Đang cập nhật", category: "NGOẠI NGỮ" },
    { id: "hsk3", name: "Giáo trình chuẩn HSK 3", author: "Đang cập nhật", category: "NGOẠI NGỮ" },
    { id: "hsk4", name: "Giáo trình chuẩn HSK 4", author: "Đang cập nhật", category: "NGOẠI NGỮ" },
    { id: "b1", name: "Tiếng Nhật sơ cấp cho người mới bắt đầu", author: "Đang cập nhật", category: "NGOẠI NGỮ" },
    { id: "b11", name: "Grammar And Vocabulary With Answer Key (Tái Bản 2025)", author: "Đang cập nhật", category: "NGOẠI NGỮ" },

    { id: "vhth", name: "Vui học tin học 2", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" },
    { id: "al", name: "Sách Atlat Địa lý", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" },
    { id: "tcthqt", name: "Tăng cường tin học quốc tế - IC3 GS6", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" },
    { id: "mhtn", name: "60 đề minh họa Tốt nghiệp THPT 2026", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" },
    { id: "mhtn2", name: "100 đề minh họa Tốt nghiệp THPT 2026", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" },
    { id: "dptd", name: "Đột phá tư duy kỳ thi Tốt nghiệp THPT", author: "Đang cập nhật", category: "SÁCH THAM KHẢO" }
];

// Tên các khóa lưu trong localStorage
const KHO_KEY = "hanami_inventory";
const KHO_HISTORY_KEY = "hanami_inventory_history";

// Đọc dữ liệu đã lưu
function docDuLieuKho(key, giaTriMacDinh) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : giaTriMacDinh;
    } catch (error) {
        console.error("Không đọc được dữ liệu:", error);
        return giaTriMacDinh;
    }
}

// Khởi tạo tồn kho
// Chỉ thêm sách chưa có, không ghi đè số lượng đã nhập
let duLieuKho = docDuLieuKho(KHO_KEY, {});

danhSachSachKho.forEach(function(sach) {
    if (duLieuKho[sach.id] === undefined) {
        duLieuKho[sach.id] = 0;
    }
});

localStorage.setItem(KHO_KEY, JSON.stringify(duLieuKho));

let lichSuKho = docDuLieuKho(KHO_HISTORY_KEY, []);
let loaiGiaoDichKho = "nhap";

// Chuyển mã thể loại trong HTML thành tên thể loại trong dữ liệu sách
const mapTheLoaiKho = {
    "phat-trien-ban-than": "PHÁT TRIỂN BẢN THÂN",
    "tieu-thuyet": "TIỂU THUYẾT",
    "thieu-nhi": "THIẾU NHI",
    "kinh-doanh": "KINH DOANH",
    "sach-hoc-ngoai-ngu": "NGOẠI NGỮ",
    "sach-tham-khao": "SÁCH THAM KHẢO"
};

// Lấy trạng thái tồn kho
function layTrangThaiKho(soLuong) {
    if (soLuong === 0) {
        return {
            ten: "Hết hàng",
            ma: "het-hang"
        };
    }

    if (soLuong <= 5) {
        return {
            ten: "Sắp hết",
            ma: "sap-het"
        };
    }

    return {
        ten: "Còn hàng",
        ma: "con-hang"
    };
}

// Tránh lỗi khi tên sách có ký tự đặc biệt
function escapeHTMLKho(text) {
    return String(text).replace(/[&<>"']/g, function(char) {
        const kyTu = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return kyTu[char];
    });
}

// Cập nhật các chỉ số thống kê kho
function capNhatThongKeKho() {
    const tongDauSach = danhSachSachKho.length;

    let tongSoLuong = 0;
    let sapHet = 0;
    let hetHang = 0;

    danhSachSachKho.forEach(function(sach) {
        const soLuong = Number(duLieuKho[sach.id]) || 0;

        tongSoLuong += soLuong;

        if (soLuong > 0 && soLuong <= 5) {
            sapHet++;
        }

        if (soLuong === 0) {
            hetHang++;
        }
    });

    const elDauSach = document.getElementById("khoTongDauSach");
    const elSoLuong = document.getElementById("khoTongSoLuong");
    const elSapHet = document.getElementById("khoSapHet");
    const elHetHang = document.getElementById("khoHetHang");

    if (elDauSach) elDauSach.textContent = tongDauSach;
    if (elSoLuong) elSoLuong.textContent = tongSoLuong;
    if (elSapHet) elSapHet.textContent = sapHet;
    if (elHetHang) elHetHang.textContent = hetHang;

    // Đồng bộ KPI tổng số đầu sách ở Dashboard cũ
    const kpiBooks = document.getElementById("kpiBooks");
    if (kpiBooks) {
        kpiBooks.textContent = tongDauSach;
    }
}

// Hiển thị danh sách sách trong kho
function hienThiDanhSachKho() {
    const bangKho = document.getElementById("tblKhoSach");

    if (!bangKho) return;

    const tuKhoa = (
        document.getElementById("timKiemKho")?.value || ""
    ).trim().toLowerCase();

    const theLoaiChon = document.getElementById("locTheLoaiKho")?.value || "all";
    const trangThaiChon = document.getElementById("locTrangThaiKho")?.value || "all";

    const theLoaiCanTim = mapTheLoaiKho[theLoaiChon] || theLoaiChon;

    const danhSachLoc = danhSachSachKho.filter(function(sach) {
        const soLuong = Number(duLieuKho[sach.id]) || 0;
        const trangThai = layTrangThaiKho(soLuong);

        const khopTuKhoa =
            sach.id.toLowerCase().includes(tuKhoa) ||
            sach.name.toLowerCase().includes(tuKhoa) ||
            sach.author.toLowerCase().includes(tuKhoa);

        const khopTheLoai =
            theLoaiChon === "all" || sach.category === theLoaiCanTim;

        const khopTrangThai =
            trangThaiChon === "all" || trangThai.ma === trangThaiChon;

        return khopTuKhoa && khopTheLoai && khopTrangThai;
    });

    if (danhSachLoc.length === 0) {
        bangKho.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    Không tìm thấy sách phù hợp
                </td>
            </tr>
        `;
        return;
    }

    bangKho.innerHTML = danhSachLoc.map(function(sach) {
        const soLuong = Number(duLieuKho[sach.id]) || 0;
        const trangThai = layTrangThaiKho(soLuong);

        return `
            <tr>
                <td>${escapeHTMLKho(sach.id)}</td>
                <td>${escapeHTMLKho(sach.name)}</td>
                <td>${escapeHTMLKho(sach.author)}</td>
                <td>${escapeHTMLKho(sach.category)}</td>
                <td>${soLuong}</td>
                <td>
                    <span class="trang-thai-kho ${trangThai.ma}">
                        ${trangThai.ten}
                    </span>
                </td>
                <td>
                    <button type="button"
                        class="btn-kho-nhap"
                        data-action="nhap"
                        data-id="${sach.id}">
                        Nhập
                    </button>

                    <button type="button"
                        class="btn-kho-xuat"
                        data-action="xuat"
                        data-id="${sach.id}">
                        Xuất
                    </button>
                </td>
            </tr>
        `;
    }).join("");
}

// Hiển thị lịch sử nhập xuất
function hienThiLichSuKho() {
    const bangLichSu = document.getElementById("tblLichSuKho");

    if (!bangLichSu) return;

    if (lichSuKho.length === 0) {
        bangLichSu.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    Chưa có giao dịch nhập xuất nào
                </td>
            </tr>
        `;
        return;
    }

    bangLichSu.innerHTML = lichSuKho.slice().reverse().map(function(item) {
        const thoiGian = new Date(item.thoiGian).toLocaleString("vi-VN");

        return `
            <tr>
                <td>${thoiGian}</td>
                <td>${escapeHTMLKho(item.id)}</td>
                <td>${escapeHTMLKho(item.ten)}</td>
                <td>${escapeHTMLKho(item.loai)}</td>
                <td>${item.soLuong}</td>
                <td>${escapeHTMLKho(item.ghiChu || "")}</td>
            </tr>
        `;
    }).join("");
}

// Cập nhật toàn bộ giao diện kho

// Biến lưu biểu đồ kho
let bieuDoKho = null;

// Vẽ biểu đồ thống kê nhập - xuất
function veBieuDoKho() {
    const canvas = document.getElementById("khoChart");

    if (!canvas) return;

    // Lấy 6 tháng gần nhất
    const homNay = new Date();
    const danhSachThang = [];

    for (let i = 5; i >= 0; i--) {
        const ngay = new Date(
            homNay.getFullYear(),
            homNay.getMonth() - i,
            1
        );

        danhSachThang.push({
            thang: ngay.getMonth(),
            nam: ngay.getFullYear(),
            nhap: 0,
            xuat: 0,
            nhan: "Tháng " + (ngay.getMonth() + 1)
        });
    }

    // Thống kê từ lịch sử giao dịch
    lichSuKho.forEach(function(giaoDich) {
        const ngay = new Date(giaoDich.thoiGian);

        if (isNaN(ngay.getTime())) return;

        const thangDuLieu = danhSachThang.find(function(item) {
            return item.thang === ngay.getMonth() &&
                   item.nam === ngay.getFullYear();
        });

        if (!thangDuLieu) return;

        if (giaoDich.loai === "Nhập kho") {
            thangDuLieu.nhap += Number(giaoDich.soLuong) || 0;
        }

        if (giaoDich.loai === "Xuất kho") {
            thangDuLieu.xuat += Number(giaoDich.soLuong) || 0;
        }
    });

    const nhanThang = danhSachThang.map(item => item.nhan);
    const duLieuNhap = danhSachThang.map(item => item.nhap);
    const duLieuXuat = danhSachThang.map(item => item.xuat);

    // Nếu biểu đồ đã tồn tại thì cập nhật dữ liệu
    if (bieuDoKho) {
        bieuDoKho.data.labels = nhanThang;
        bieuDoKho.data.datasets[0].data = duLieuNhap;
        bieuDoKho.data.datasets[1].data = duLieuXuat;
        bieuDoKho.update();
        return;
    }

    // Tạo biểu đồ lần đầu
    bieuDoKho = new Chart(canvas, {
        type: "bar",

        data: {
            labels: nhanThang,

            datasets: [
                {
                    label: "Nhập kho",
                    data: duLieuNhap,
                    backgroundColor: "#A9876B",
                    borderRadius: 6,
                    barThickness: 25
                },
                {
                    label: "Xuất kho",
                    data: duLieuXuat,
                    backgroundColor: "#D8BDA5",
                    borderRadius: 6,
                    barThickness: 25
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    position: "top",
                    align: "end",

                    labels: {
                        usePointStyle: true,
                        pointStyle: "circle",
                        padding: 20,
                        color: "#6B5545",
                        font: {
                            size: 12,
                            family: "Arial"
                        }
                    }
                },

                tooltip: {
                    backgroundColor: "#6B4935",
                    titleColor: "#FFF9F2",
                    bodyColor: "#FFF9F2",
                    padding: 12,
                    cornerRadius: 8,

                    callbacks: {
                        label: function(context) {
                            return context.dataset.label +
                                ": " + context.parsed.y + " cuốn";
                        }
                    }
                }
            },

            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: "#806B59"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0,
                        color: "#806B59"
                    },
                    grid: {
                        color: "#F0E7DC",
                        drawBorder: false
                    },
                    title: {
                        display: true,
                        text: "Số lượng sách",
                        color: "#806B59"
                    }
                }
            }
        }
    });
}

// Cập nhật toàn bộ giao diện kho
function capNhatGiaoDienKho() {
    capNhatThongKeKho();
    hienThiDanhSachKho();
    hienThiLichSuKho();
    veBieuDoKho();
}


// Mở cửa sổ nhập hoặc xuất kho
function moModalKho(loai, maSach) {
    const modal = document.getElementById("khoModal");
    const tieuDe = document.getElementById("khoModalTitle");
    const chonSach = document.getElementById("khoChonSach");
    const nutXacNhan = document.getElementById("btnXacNhanKho");

    if (!modal || !chonSach) return;

    loaiGiaoDichKho = loai;

    chonSach.innerHTML = danhSachSachKho.map(function(sach) {
        return `
            <option value="${sach.id}">
                ${sach.name} (${sach.id})
            </option>
        `;
    }).join("");

    if (maSach) {
        chonSach.value = maSach;
    }

    if (tieuDe) {
        tieuDe.textContent = loai === "nhap"
            ? "Nhập kho sách"
            : "Xuất kho sách";
    }

    if (nutXacNhan) {
        nutXacNhan.textContent = loai === "nhap"
            ? "Xác nhận nhập kho"
            : "Xác nhận xuất kho";
    }

    const soLuong = document.getElementById("khoSoLuong");
    const ghiChu = document.getElementById("khoGhiChu");

    if (soLuong) soLuong.value = "";
    if (ghiChu) ghiChu.value = "";

    modal.classList.add("open");
}

// Đóng cửa sổ nhập xuất kho
function dongModalKho() {
    const modal = document.getElementById("khoModal");

    if (modal) {
        modal.classList.remove("open");
    }
}

// Xử lý nhập xuất kho
function xuLyGiaoDichKho(event) {
    event.preventDefault();

    const chonSach = document.getElementById("khoChonSach");
    const soLuongInput = document.getElementById("khoSoLuong");
    const ghiChuInput = document.getElementById("khoGhiChu");

    if (!chonSach || !soLuongInput) return;

    const maSach = chonSach.value;
    const soLuong = Number(soLuongInput.value);
    const ghiChu = ghiChuInput ? ghiChuInput.value.trim() : "";

    const sach = danhSachSachKho.find(function(item) {
        return item.id === maSach;
    });

    if (!sach) {
        alert("Không tìm thấy sách!");
        return;
    }

    if (!Number.isInteger(soLuong) || soLuong <= 0) {
        alert("Vui lòng nhập số lượng là số nguyên lớn hơn 0!");
        return;
    }

    const tonKhoHienTai = Number(duLieuKho[maSach]) || 0;

    if (loaiGiaoDichKho === "xuat" && soLuong > tonKhoHienTai) {
        alert(
            "Số lượng xuất vượt quá tồn kho!\n" +
            "Số lượng hiện có: " + tonKhoHienTai
        );
        return;
    }

    if (loaiGiaoDichKho === "nhap") {
        duLieuKho[maSach] = tonKhoHienTai + soLuong;
    } else {
        duLieuKho[maSach] = tonKhoHienTai - soLuong;
    }

    // Lưu tồn kho
    localStorage.setItem(KHO_KEY, JSON.stringify(duLieuKho));

    // Lưu lịch sử giao dịch
    lichSuKho.push({
        thoiGian: new Date().toISOString(),
        id: sach.id,
        ten: sach.name,
        loai: loaiGiaoDichKho === "nhap" ? "Nhập kho" : "Xuất kho",
        soLuong: soLuong,
        ghiChu: ghiChu
    });

    localStorage.setItem(KHO_HISTORY_KEY, JSON.stringify(lichSuKho));

    dongModalKho();
    capNhatGiaoDienKho();

    alert(
        loaiGiaoDichKho === "nhap"
            ? "Nhập kho thành công!"
            : "Xuất kho thành công!"
    );
}

// Gắn sự kiện cho giao diện kho
function khoiTaoQuanLyKho() {
    const btnNhap = document.getElementById("btnNhapKho");
    const btnXuat = document.getElementById("btnXuatKho");
    const btnDong = document.getElementById("btnDongKho");
    const formKho = document.getElementById("khoForm");
    const bangKho = document.getElementById("tblKhoSach");

    if (btnNhap) {
        btnNhap.addEventListener("click", function() {
            moModalKho("nhap");
        });
    }

    if (btnXuat) {
        btnXuat.addEventListener("click", function() {
            moModalKho("xuat");
        });
    }

    if (btnDong) {
        btnDong.addEventListener("click", dongModalKho);
    }

    if (formKho) {
        formKho.addEventListener("submit", xuLyGiaoDichKho);
    }

    // Nút nhập/xuất ngay trên từng dòng sách
    if (bangKho) {
        bangKho.addEventListener("click", function(event) {
            const nut = event.target.closest("button[data-action]");

            if (!nut) return;

            const loai = nut.dataset.action;
            const maSach = nut.dataset.id;

            moModalKho(loai, maSach);
        });
    }

    // Tìm kiếm
    const oTimKiem = document.getElementById("timKiemKho");

    if (oTimKiem) {
        oTimKiem.addEventListener("input", hienThiDanhSachKho);
    }

    // Lọc thể loại
    const locTheLoai = document.getElementById("locTheLoaiKho");

    if (locTheLoai) {
        locTheLoai.addEventListener("change", hienThiDanhSachKho);
    }

    // Lọc trạng thái
    const locTrangThai = document.getElementById("locTrangThaiKho");

    if (locTrangThai) {
        locTrangThai.addEventListener("change", hienThiDanhSachKho);
    }

    capNhatGiaoDienKho();
}

// Khởi chạy khi trang đã tải xong
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiTaoQuanLyKho);
} else {
    khoiTaoQuanLyKho();
}
