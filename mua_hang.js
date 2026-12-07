
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. KHAI BÁO CÁC PHẦN TỬ HTML
    // =====================================

    const danhSachSanPham = document.getElementById("checkoutItems");
    const tamTinhElement = document.getElementById("tamTinh");
    const phiVanChuyenElement = document.getElementById("phiShip");
    const tongThanhToanElement = document.getElementById("tongThanhToan");
    const formThanhToan = document.getElementById("form-thanh-toan");

    const PHI_VAN_CHUYEN = 30000;

    // =====================================
    // 2. LẤY DỮ LIỆU TỪ LOCAL STORAGE
    // =====================================

    function docDuLieu(key) {
        try {
            const duLieu = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(duLieu) ? duLieu : [];
        } catch (error) {
            console.error("Lỗi đọc dữ liệu:", key, error);
            return [];
        }
    }

    // Ưu tiên lấy danh sách sản phẩm thanh toán
    let danhSachThanhToan = docDuLieu("sanPhamThanhToan");

    // Nếu chưa có thì lấy trực tiếp từ giỏ hàng
    if (danhSachThanhToan.length === 0) {
        danhSachThanhToan = docDuLieu("gioHang");
    }

    // =====================================
    // 3. CÁC HÀM LẤY THÔNG TIN SẢN PHẨM
    // =====================================

    function layTen(sach) {
        return sach.ten || sach.tenSach || sach.name || "Sách Hanami";
    }

    function layGia(sach) {
        return Number(sach.gia) || 0;
    }

    function laySoLuong(sach) {
        return Math.max(1, Number(sach.soLuong) || 1);
    }

    function layAnh(sach) {
        return sach.anh || sach.hinhAnh || sach.image || "";
    }

    function dinhDangTien(tien) {
        return tien.toLocaleString("vi-VN") + "đ";
    }

    function escapeHTML(noiDung) {
        return String(noiDung).replace(/[&<>"']/g, function (kyTu) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[kyTu];
        });
    }

    // =====================================
    // 4. LƯU LẠI DANH SÁCH THANH TOÁN
    // =====================================

    function luuDanhSachThanhToan() {
        localStorage.setItem(
            "sanPhamThanhToan",
            JSON.stringify(danhSachThanhToan)
        );
    }

    // =====================================
    // 5. HIỂN THỊ DANH SÁCH SẢN PHẨM
    // =====================================

    function hienThiDonHang() {

        if (!danhSachSanPham) return;

        if (danhSachThanhToan.length === 0) {

            danhSachSanPham.innerHTML = `
                <div class="gio-hang-trong">
                    <p>Giỏ hàng của bạn đang trống!</p>
                    <a href="index.html" class="nut-quay-lai">
                        Quay lại cửa hàng
                    </a>
                </div>
            `;

            tamTinhElement.textContent = "0đ";
            phiVanChuyenElement.textContent = "0đ";
            tongThanhToanElement.textContent = "0đ";

            return;
        }

        let html = "";
        let tongTien = 0;

        danhSachThanhToan.forEach(function (sach, index) {

            const ten = layTen(sach);
            const gia = layGia(sach);
            const soLuong = laySoLuong(sach);
            const anh = layAnh(sach);

            const thanhTien = gia * soLuong;

            tongTien += thanhTien;

            html += `
                <div class="san-pham">

                    <img
                        src="${escapeHTML(anh)}"
                        alt="${escapeHTML(ten)}"
                        onerror="this.style.display='none'"
                    >

                    <div class="thong-tin-sach">

                        <h3>${escapeHTML(ten)}</h3>

                        <p class="gia-sach">
                            ${dinhDangTien(gia)}
                        </p>

                        <div class="so-luong">

                            <button type="button"
                                onclick="thayDoiSoLuong(${index}, -1)">
                                -
                            </button>

                            <span>${soLuong}</span>

                            <button type="button"
                                onclick="thayDoiSoLuong(${index}, 1)">
                                +
                            </button>

                        </div>

                        <button type="button"
                            class="xoa-san-pham"
                            onclick="xoaSanPham(${index})">
                            Xóa sản phẩm
                        </button>

                    </div>

                </div>
            `;
        });

        danhSachSanPham.innerHTML = html;

        const phiShip = tongTien > 0 ? PHI_VAN_CHUYEN : 0;
        const tongThanhToan = tongTien + phiShip;

        tamTinhElement.textContent = dinhDangTien(tongTien);
        phiVanChuyenElement.textContent = dinhDangTien(phiShip);
        tongThanhToanElement.textContent = dinhDangTien(tongThanhToan);
    }

    // =====================================
    // 6. THAY ĐỔI SỐ LƯỢNG SẢN PHẨM
    // =====================================

    window.thayDoiSoLuong = function (index, thayDoi) {

        if (!danhSachThanhToan[index]) return;

        const soLuongMoi =
            laySoLuong(danhSachThanhToan[index]) + thayDoi;

        if (soLuongMoi < 1) return;

        danhSachThanhToan[index].soLuong = soLuongMoi;

        luuDanhSachThanhToan();
        hienThiDonHang();
    };

    // =====================================
    // 7. XÓA SẢN PHẨM KHỎI ĐƠN HÀNG
    // =====================================

    window.xoaSanPham = function (index) {

        if (!danhSachThanhToan[index]) return;

        const xacNhan = confirm("Bạn có chắc muốn xóa sản phẩm này?");

        if (!xacNhan) return;

        danhSachThanhToan.splice(index, 1);

        luuDanhSachThanhToan();
        hienThiDonHang();
    };

    // =====================================
    // 8. XỬ LÝ ĐẶT HÀNG
    // =====================================

    if (formThanhToan) {

        formThanhToan.addEventListener("submit", function (event) {

            event.preventDefault();

            if (danhSachThanhToan.length === 0) {
                alert("Giỏ hàng đang trống!");
                return;
            }

            const hoTen = document.getElementById("ho-ten").value.trim();
            const soDienThoai = document.getElementById("so-dien-thoai").value.trim();
            const email = document.getElementById("email").value.trim();
            const diaChi = document.getElementById("dia-chi").value.trim();
            const ghiChu = document.getElementById("ghi-chu").value.trim();

            const phuongThuc = document.querySelector(
                'input[name="phuong-thuc"]:checked'
            ).value;

            if (!hoTen || !soDienThoai || !diaChi) {
                alert("Vui lòng nhập đầy đủ thông tin nhận hàng!");
                return;
            }

            let tongTien = 0;

            danhSachThanhToan.forEach(function (sach) {
                tongTien += layGia(sach) * laySoLuong(sach);
            });

            const phiShip = tongTien > 0 ? PHI_VAN_CHUYEN : 0;

            const donHang = {
                maDonHang: "HANAMI" + Date.now(),
                ngayDat: new Date().toLocaleString("vi-VN"),

                khachHang: {
                    hoTen: hoTen,
                    soDienThoai: soDienThoai,
                    email: email,
                    diaChi: diaChi,
                    ghiChu: ghiChu
                },

                sanPham: danhSachThanhToan,

                tamTinh: tongTien,
                phiVanChuyen: phiShip,
                tongThanhToan: tongTien + phiShip,

                phuongThucThanhToan: phuongThuc,

                trangThai: "Chờ xác nhận"
            };

            // Lưu đơn hàng gần nhất
            localStorage.setItem(
                "donHangGanNhat",
                JSON.stringify(donHang)
            );

            // Lưu lịch sử đơn hàng
            let lichSuDonHang = docDuLieu("lichSuDonHang");
            lichSuDonHang.push(donHang);

            localStorage.setItem(
                "lichSuDonHang",
                JSON.stringify(lichSuDonHang)
            );

            alert(
                "Đặt hàng thành công!\n" +
                "Mã đơn hàng: " + donHang.maDonHang + "\n" +
                "Tổng thanh toán: " +
                dinhDangTien(donHang.tongThanhToan)
            );

            // Xóa giỏ hàng sau khi đặt hàng thành công
            localStorage.removeItem("gioHang");
            localStorage.removeItem("sanPhamThanhToan");

            // Chuyển về trang chủ
            window.location.href = "index.html";
        });
    }

    // =====================================
    // 9. KHỞI CHẠY TRANG THANH TOÁN
    // =====================================

    hienThiDonHang();

});
const sdt = document.getElementById("soDienThoai");

// Chỉ cho phép nhập số
sdt.addEventListener("input", function () {
    this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
    this.setCustomValidity("");
});

// Hiển thị thông báo tiếng Việt
sdt.addEventListener("invalid", function () {
    if (this.value.length !== 10) {
        this.setCustomValidity("Số điện thoại phải đủ 10 chữ số!");
    }
});
const tinhThanh = document.getElementById("tinhThanh");
const xaPhuong = document.getElementById("xaPhuong");

// Lấy danh sách tỉnh/thành phố
fetch("https://provinces.open-api.vn/api/v2/p/")
    .then(response => response.json())
    .then(data => {
        data.forEach(tinh => {
            const option = document.createElement("option");
            option.value = tinh.code;
            option.textContent = tinh.name;
            tinhThanh.appendChild(option);
        });
    })
    .catch(error => {
        console.log("Lỗi tải tỉnh thành:", error);
    });

// Khi chọn tỉnh/thành phố
tinhThanh.addEventListener("change", function () {
    const maTinh = this.value;

    xaPhuong.innerHTML = '<option value="">-- Chọn Xã / Phường --</option>';
    xaPhuong.disabled = true;

    if (maTinh) {
        fetch(`https://provinces.open-api.vn/api/v2/w/?province=${maTinh}`)
            .then(response => response.json())
            .then(data => {
                data.forEach(xa => {
                    const option = document.createElement("option");
                    option.value = xa.code;
                    option.textContent = xa.name;
                    xaPhuong.appendChild(option);
                });

                xaPhuong.disabled = false;
            })
            .catch(error => {
                console.log("Lỗi tải xã phường:", error);
            });
    }
});

const maGiamGia = document.getElementById("maGiamGia");
const btnApDung = document.getElementById("btnApDungMa");
const thongBao = document.getElementById("thongBaoMa");
const tienGiam = document.getElementById("tienGiam");

const PHI_VAN_CHUYEN = 30000;

let daApDungFreeship = false;
let maGiamGiaKhac = "";
let soTienGiam = 0;

// Lấy tiền tạm tính
function layTamTinh() {
    return Number(
        document.getElementById("tamTinh")
            .textContent.replace(/[^\d]/g, "")
    );
}

// Kiểm tra đơn đầu tiên
function laDonHangDauTien() {
    return localStorage.getItem("daDatHang") !== "true";
}

// Áp dụng mã
btnApDung.addEventListener("click", function () {
    const ma = maGiamGia.value.trim().toUpperCase();
    const tamTinh = layTamTinh();

    if (!ma) {
        hienThongBao("Vui lòng nhập mã giảm giá!", false);
        return;
    }

    // Mã miễn phí vận chuyển
    if (ma === "HANAMIFS") {
        if (daApDungFreeship) {
            hienThongBao("Bạn đã áp dụng mã FREESHIP!", false);
            return;
        }

        if (tamTinh < 200000) {
            hienThongBao("Đơn hàng phải từ 200.000đ để dùng mã này!", false);
            return;
        }

        daApDungFreeship = true;
        hienThongBao("Áp dụng FREESHIP thành công!", true);
    }

    // Mã giảm giá khác
    else if (ma === "HANAMI20K" || ma === "HANAMI50") {

        if (maGiamGiaKhac !== "") {
            hienThongBao(
                "Bạn chỉ được sử dụng một mã giảm giá sản phẩm!",
                false
            );
            return;
        }

        if (ma === "HANAMI20K") {
            if (tamTinh < 150000) {
                hienThongBao("Đơn hàng phải từ 150.000đ!", false);
                return;
            }

            maGiamGiaKhac = ma;
            hienThongBao("Giảm thành công 20.000đ!", true);
        }

        else if (ma === "HANAMI50") {
            if (!laDonHangDauTien()) {
                hienThongBao("HANAMI50 chỉ dành cho đơn hàng đầu tiên!", false);
                return;
            }

            if (tamTinh <= 0) {
                hienThongBao("Đơn hàng không hợp lệ!", false);
                return;
            }

            maGiamGiaKhac = ma;
            hienThongBao("Giảm thành công 50%!", true);
        }
    }

    else {
        hienThongBao("Mã giảm giá không tồn tại!", false);
        return;
    }

    capNhatThanhToan();
});

// Hiển thị thông báo
function hienThongBao(noiDung, thanhCong) {
    thongBao.textContent = noiDung;
    thongBao.className = thanhCong
        ? "voucher-message success"
        : "voucher-message error";
}

// Cập nhật tiền
function capNhatThanhToan() {
    const tamTinh = layTamTinh();

    // Tính tiền giảm
    soTienGiam = 0;

    if (maGiamGiaKhac === "HANAMI20K") {
        soTienGiam = 20000;
    }

    else if (maGiamGiaKhac === "HANAMI50") {
        soTienGiam = Math.round(tamTinh * 0.5);
    }

    // Tính phí ship
    const phiShip = daApDungFreeship ? 0 : PHI_VAN_CHUYEN;

    // Hiển thị tiền
    tienGiam.textContent =
        soTienGiam.toLocaleString("vi-VN") + "đ";

    document.getElementById("phiShip").textContent =
        phiShip.toLocaleString("vi-VN") + "đ";

    // Tổng thanh toán
    const tongTien = Math.max(
        0,
        tamTinh + phiShip - soTienGiam
    );

    document.getElementById("tongThanhToan").textContent =
        tongTien.toLocaleString("vi-VN") + "đ";
}
document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault();

    // Thông báo đặt hàng thành công
    alert("Đặt hàng thành công!");
    // Quay về trang chủ
    window.location.href = "index.html";
    // Xóa thông tin nhận hàng
    document.querySelector("form").reset();

    // Xóa dữ liệu giỏ hàng trong LocalStorage
    localStorage.removeItem("gioHang");

    // Xóa sản phẩm trên trang mua hàng
    document.getElementById("checkoutItems").innerHTML = "";

    // Đưa các khoản tiền về 0
    document.getElementById("tamTinh").textContent = "0đ";
    document.getElementById("tongThanhToan").textContent = "0đ";

    // Cập nhật số lượng giỏ hàng
    capNhatGioHang();
    
});