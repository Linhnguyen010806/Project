
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. KHAI BÁO CÁC PHẦN TỬ HTML
    // =====================================

    const danhSachSanPham = document.getElementById("checkoutItems");
    const tamTinhElement = document.getElementById("tamTinh");
    const phiVanChuyenElement = document.getElementById("phiShip");
    const tongThanhToanElement = document.getElementById("tongThanhToan");
    const formThanhToan = document.getElementById("checkoutForm");

    const sdt = document.getElementById("soDienThoai");
    const tinhThanh = document.getElementById("tinhThanh");
    const xaPhuong = document.getElementById("xaPhuong");

    const maGiamGia = document.getElementById("maGiamGia");
    const btnApDung = document.getElementById("btnApDungMa");
    const thongBao = document.getElementById("thongBaoMa");
    const tienGiam = document.getElementById("tienGiam");

    const PHI_VAN_CHUYEN = 30000;

    // Trạng thái mã giảm giá
    let daApDungFreeship = false;
    let maGiamGiaKhac = "";
    let soTienGiam = 0;

    // =====================================
    // 2. HÀM ĐỌC DỮ LIỆU LOCAL STORAGE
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

    // Lấy thông tin tài khoản đang đăng nhập
    function layTaiKhoan() {
        try {
            return JSON.parse(
                localStorage.getItem("hanami_currentUser") || "{}"
            );
        } catch (error) {
            return {};
        }
    }

    // Ưu tiên lấy danh sách sản phẩm thanh toán
    let danhSachThanhToan = docDuLieu("sanPhamThanhToan");

    // Nếu chưa có thì lấy từ giỏ hàng
    if (danhSachThanhToan.length === 0) {
        danhSachThanhToan = docDuLieu("gioHang");
    }

    // =====================================
    // 3. CÁC HÀM XỬ LÝ SẢN PHẨM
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
        return Number(tien).toLocaleString("vi-VN") + "đ";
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

    function luuDanhSachThanhToan() {
        localStorage.setItem(
            "sanPhamThanhToan",
            JSON.stringify(danhSachThanhToan)
        );
    }

    // =====================================
    // 4. TÍNH TIỀN VÀ MÃ GIẢM GIÁ
    // =====================================

    function layTamTinh() {
        return Number(
            tamTinhElement.textContent.replace(/[^\d]/g, "")
        ) || 0;
    }

    function laDonHangDauTien() {
        return localStorage.getItem("daDatHang") !== "true";
    }

    function hienThongBao(noiDung, thanhCong) {
        if (!thongBao) return;

        thongBao.textContent = noiDung;
        thongBao.className = thanhCong
            ? "voucher-message success"
            : "voucher-message error";
    }

    function capNhatThanhToan() {
        const tamTinh = layTamTinh();

        // Tính số tiền được giảm
        soTienGiam = 0;

        if (maGiamGiaKhac === "HANAMI20K") {
            soTienGiam = 20000;
        } else if (maGiamGiaKhac === "HANAMI50") {
            soTienGiam = Math.round(tamTinh * 0.5);
        }

        // Tính phí vận chuyển
        const phiShip = tamTinh > 0
            ? (daApDungFreeship ? 0 : PHI_VAN_CHUYEN)
            : 0;

        // Cập nhật tiền giảm
        if (tienGiam) {
            tienGiam.textContent = dinhDangTien(soTienGiam);
        }

        // Cập nhật phí vận chuyển
        if (phiVanChuyenElement) {
            phiVanChuyenElement.textContent = dinhDangTien(phiShip);
        }

        // Tổng thanh toán
        const tongTien = Math.max(
            0,
            tamTinh + phiShip - soTienGiam
        );

        if (tongThanhToanElement) {
            tongThanhToanElement.textContent = dinhDangTien(tongTien);
        }
    }

    // Khi nhấn nút áp dụng mã
    if (btnApDung) {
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
                    hienThongBao(
                        "Đơn hàng phải từ 200.000đ để dùng mã này!",
                        false
                    );
                    return;
                }

                daApDungFreeship = true;
                hienThongBao("Áp dụng FREESHIP thành công!", true);
            }

            // Mã giảm giá sản phẩm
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
                        hienThongBao(
                            "Đơn hàng phải từ 150.000đ!",
                            false
                        );
                        return;
                    }

                    maGiamGiaKhac = ma;
                    hienThongBao("Giảm thành công 20.000đ!", true);
                }

                if (ma === "HANAMI50") {

                    if (!laDonHangDauTien()) {
                        hienThongBao(
                            "HANAMI50 chỉ dành cho đơn hàng đầu tiên!",
                            false
                        );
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
            capNhatThanhToan();

            return;
        }

        let html = "";
        let tongTien = 0;

        danhSachThanhToan.forEach(function (sach, index) {

            const ten = layTen(sach);
            const gia = layGia(sach);
            const soLuong = laySoLuong(sach);
            const anh = layAnh(sach);

            tongTien += gia * soLuong;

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

        tamTinhElement.textContent = dinhDangTien(tongTien);

        // Cập nhật lại tổng tiền khi số lượng thay đổi
        capNhatThanhToan();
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
    // 7. XÓA SẢN PHẨM
    // =====================================

    window.xoaSanPham = function (index) {

        if (!danhSachThanhToan[index]) return;

        const xacNhan = confirm(
            "Bạn có chắc muốn xóa sản phẩm này?"
        );

        if (!xacNhan) return;

        danhSachThanhToan.splice(index, 1);

        luuDanhSachThanhToan();
        hienThiDonHang();
    };

    // =====================================
    // 8. XỬ LÝ SỐ ĐIỆN THOẠI
    // =====================================

    if (sdt) {

        sdt.addEventListener("input", function () {
            this.value = this.value
                .replace(/[^0-9]/g, "")
                .slice(0, 10);

            this.setCustomValidity("");
        });

        sdt.addEventListener("invalid", function () {
            if (this.value.length !== 10) {
                this.setCustomValidity(
                    "Số điện thoại phải đủ 10 chữ số!"
                );
            }
        });
    }

    // =====================================
    // 9. TẢI TỈNH THÀNH VÀ XÃ PHƯỜNG
    // =====================================

    if (tinhThanh) {

        fetch("https://provinces.open-api.vn/api/v2/p/")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Không tải được tỉnh thành");
                }
                return response.json();
            })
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

        tinhThanh.addEventListener("change", function () {

            const maTinh = this.value;

            if (!xaPhuong) return;

            xaPhuong.innerHTML =
                '<option value="">-- Chọn Xã / Phường --</option>';

            xaPhuong.disabled = true;

            if (maTinh) {

                fetch(`https://provinces.open-api.vn/api/v2/w/?province=${maTinh}`)
                    .then(response => {
                        if (!response.ok) {
                            throw new Error("Không tải được xã phường");
                        }
                        return response.json();
                    })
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
    }

    // =====================================
    // 10. XỬ LÝ ĐẶT HÀNG
    // =====================================

    if (formThanhToan) {

        formThanhToan.addEventListener("submit", function (event) {

            event.preventDefault();
            // Kiểm tra đăng nhập trước khi đặt hàng
            const userDangNhap = layTaiKhoan();

            if (!userDangNhap || !userDangNhap.email) {
                alert("Hãy đăng nhập trước khi thanh toán bạn nhé!");
                return;
            }

            if (danhSachThanhToan.length === 0) {
                alert("Giỏ hàng đang trống!");
                return;
            }

            const hoTenElement = document.getElementById("hoTen");
            const sdtElement = document.getElementById("soDienThoai");
            const emailElement = document.getElementById("email");
            const diaChiElement = document.getElementById("diaChi");
            const ghiChuElement = document.getElementById("ghiChu");

            const hoTen = hoTenElement ? hoTenElement.value.trim() : "";
            const soDienThoai = sdtElement ? sdtElement.value.trim() : "";
            const diaChi = diaChiElement ? diaChiElement.value.trim() : "";
            const ghiChu = ghiChuElement ? ghiChuElement.value.trim() : "";

            const user = layTaiKhoan();

            const email = (
                emailElement ? emailElement.value.trim() : ""
            ) || user.email || user.mail || "";

            if (!hoTen || !soDienThoai || !diaChi) {
                alert("Vui lòng nhập đầy đủ thông tin nhận hàng!");
                return;
            }

            if (!/^\d{10}$/.test(soDienThoai)) {
                alert("Số điện thoại phải đủ 10 chữ số!");
                if (sdtElement) sdtElement.focus();
                return;
            }

            const phuongThucChon = document.querySelector(
                'input[name="payment"]:checked'
            );

            if (!phuongThucChon) {
                alert("Vui lòng chọn phương thức thanh toán!");
                return;
            }

            const phuongThuc = phuongThucChon.value;

            // Tính tạm tính sản phẩm
            let tongTien = 0;

            danhSachThanhToan.forEach(function (sach) {
                tongTien += layGia(sach) * laySoLuong(sach);
            });

            // Lấy phí ship và tổng tiền thực tế sau mã giảm giá
            const phiShipThucTe = Number(
                phiVanChuyenElement.textContent.replace(/[^\d]/g, "")
            ) || 0;

            const tongThanhToanThucTe = Number(
                tongThanhToanElement.textContent.replace(/[^\d]/g, "")
            ) || 0;

            // Tạo đơn hàng
            const donHang = {

                maDonHang: "HANAMI" + Date.now(),

                ngayDat: new Date().toLocaleString("vi-VN"),

                email: email,

                khachHang: {
                    hoTen: hoTen,
                    soDienThoai: soDienThoai,
                    email: email,
                    diaChi: diaChi,
                    ghiChu: ghiChu
                },

                sanPham: danhSachThanhToan.map(function (sach) {
                    return {
                        ten: layTen(sach),
                        gia: layGia(sach),
                        soLuong: laySoLuong(sach),
                        hinhAnh: layAnh(sach)
                    };
                }),

                tamTinh: tongTien,
                phiVanChuyen: phiShipThucTe,
                tongThanhToan: tongThanhToanThucTe,

                phuongThucThanhToan: phuongThuc,

                trangThai: "Chờ xác nhận"
            };

            // Lưu đơn hàng gần nhất
            localStorage.setItem(
                "donHangGanNhat",
                JSON.stringify(donHang)
            );

            // Lưu lịch sử đơn hàng
            const lichSuDonHang = docDuLieu("lichSuDonHang");

            lichSuDonHang.push(donHang);

            localStorage.setItem(
                "lichSuDonHang",
                JSON.stringify(lichSuDonHang)
            );

            // Đánh dấu đã đặt đơn hàng đầu tiên
            localStorage.setItem("daDatHang", "true");

            // Thông báo thành công
            alert(
                "Đặt hàng thành công!\n" +
                "Mã đơn hàng: " + donHang.maDonHang + "\n" +
                "Tổng thanh toán: " +
                dinhDangTien(donHang.tongThanhToan)
            );

            // Xóa giỏ hàng sau khi đặt hàng
            localStorage.removeItem("gioHang");
            localStorage.removeItem("sanPhamThanhToan");

            // Quay về trang chủ
            window.location.href = "index.html";
        });
    }

    // =====================================
    // 11. KHỞI CHẠY TRANG THANH TOÁN
    // =====================================

    hienThiDonHang();

});
