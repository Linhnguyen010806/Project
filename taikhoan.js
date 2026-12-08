
/* =========================================================
   TRANG TÀI KHOẢN HANAMI BOOKSTORE
   ========================================================= */

const CONFIG = {

    LOGIN_PAGE: 'dangnhap.html',
    HOME_PAGE: 'index.html',
    SHOP_PAGE: 'index.html',

    // Các key lưu tài khoản đăng nhập
    USER_KEYS: [
        'hanami_currentUser',
        'currentUser',
        'user',
        'loggedInUser',
        'nguoiDung',
        'userLogin'
    ],

    // Key lưu danh sách tài khoản
    USERS_LIST_KEY: 'bs_users',

    // Các key lưu lịch sử đơn hàng
    ORDER_KEYS: [
        'lichSuDonHang',
        'hanami_orders',
        'orders',
        'donHang',
        'lichSuMua',
        'orderHistory'
    ],

    // Hạng thành viên
    TIERS: [
        { key: 'silver', name: 'Silver', min: 0, max: 2000000 },
        { key: 'gold', name: 'Gold', min: 2000000, max: 5000000 },
        { key: 'diamond', name: 'Diamond', min: 5000000, max: Infinity }
    ]
};


/* =========================================================
   1. CÁC HÀM TIỆN ÍCH
   ========================================================= */

const $ = (id) => document.getElementById(id);

function formatMoney(n) {
    return (Number(n) || 0).toLocaleString('vi-VN') + 'đ';
}

function escapeHTML(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[c]));
}

function readJSON(storage, key) {
    try {
        const raw = storage.getItem(key);

        if (raw === null) return null;

        try {
            return JSON.parse(raw);
        } catch {
            return raw;
        }

    } catch {
        return null;
    }
}

function parseMoney(v) {
    if (typeof v === 'number') return v;

    return Number(
        String(v ?? '').replace(/[^\d]/g, '')
    ) || 0;
}


/* =========================================================
   2. LẤY THÔNG TIN NGƯỜI DÙNG
   ========================================================= */

function findUserStorage() {

    for (const storage of [localStorage, sessionStorage]) {

        for (const key of CONFIG.USER_KEYS) {

            const data = readJSON(storage, key);

            if (!data) continue;

            // Nếu chỉ lưu email hoặc username
            if (typeof data === 'string') {

                const list = readJSON(
                    localStorage,
                    CONFIG.USERS_LIST_KEY
                );

                if (Array.isArray(list)) {

                    const found = list.find((u) =>
                        u.email === data ||
                        u.username === data ||
                        u.sdt === data
                    );

                    if (found) {
                        return {
                            user: found,
                            storage,
                            key,
                            asString: true
                        };
                    }
                }

                continue;
            }

            if (typeof data === 'object') {

                return {
                    user: data,
                    storage,
                    key,
                    asString: false
                };
            }
        }
    }

    return null;
}


// Chuẩn hóa thông tin người dùng
function normalizeUser(u) {

    return {
        hoTen:
            u.hoTen ||
            u.hoten ||
            u.fullName ||
            u.fullname ||
            u.name ||
            u.ten ||
            u.username ||
            '',

        email: u.email || u.mail || '',

        sdt:
            u.sdt ||
            u.soDienThoai ||
            u.phone ||
            u.tel ||
            '',

        diaChi: u.diaChi || u.address || ''
    };
}


// Lấy các thông tin dùng để nhận diện tài khoản
function userIdentifiers(u) {

    return [
        u.email,
        u.mail,
        u.username,
        u.sdt,
        u.phone,
        u.soDienThoai,
        u.id,
        u.userId
    ]
    .filter((v) =>
        v !== undefined &&
        v !== null &&
        v !== ''
    )
    .map(v => String(v).trim().toLowerCase());
}


/* =========================================================
   3. CHUẨN HÓA ĐƠN HÀNG
   ========================================================= */

function normalizeOrder(o, idx) {

    const itemsRaw =
        o.items ||
        o.sanPham ||
        o.products ||
        o.cart ||
        [];

    const items = (
        Array.isArray(itemsRaw) ? itemsRaw : []
    ).map((it) => ({

        ten:
            it.ten ||
            it.tenSach ||
            it.name ||
            it.title ||
            'Sản phẩm',

        gia: parseMoney(
            it.gia ??
            it.price ??
            it.giaSach ??
            0
        ),

        soLuong:
            Number(
                it.soLuong ??
                it.quantity ??
                it.qty ??
                1
            ) || 1,

        hinh:
            it.hinh ||
            it.hinhAnh ||
            it.anh ||
            it.img ||
            it.image ||
            ''
    }));

    // Tính tổng tiền sản phẩm
    const tinhTong = items.reduce(
        (s, it) => s + it.gia * it.soLuong,
        0
    );

    // Ưu tiên tổng thanh toán đã lưu ở trang checkout
    const tong = parseMoney(
        o.tongThanhToan ??
        o.tongTien ??
        o.total ??
        o.tongCong ??
        o.thanhTien ??
        tinhTong
    ) || tinhTong;

    return {

        id:
            o.id ||
            o.maDon ||
            o.maDonHang ||
            o.orderId ||
            ('DH' + String(idx + 1).padStart(4, '0')),

        ngay:
            o.ngay ||
            o.ngayDat ||
            o.date ||
            o.createdAt ||
            '',

        trangThai:
            o.trangThai ||
            o.status ||
            'Đã đặt hàng',

        tong: tong,

        items: items
    };
}


/* =========================================================
   4. ĐỌC LỊCH SỬ ĐƠN HÀNG CỦA TÀI KHOẢN
   ========================================================= */

function loadOrders(rawUser) {

    const ids = userIdentifiers(rawUser);

    let all = [];

    // Đơn hàng lưu trực tiếp trong tài khoản
    const own =
        rawUser.orders ||
        rawUser.donHang ||
        rawUser.lichSuMua;

    if (Array.isArray(own)) {
        all = all.concat(own);
    }

    // Đọc lịch sử đơn hàng từ Local Storage
    for (const key of CONFIG.ORDER_KEYS) {

        const data = readJSON(localStorage, key);

        if (!Array.isArray(data) || data.length === 0) {
            continue;
        }

        // Lọc đơn hàng theo tài khoản đang đăng nhập
        const mine = data.filter((o) => {

            const owner = [

                o.email,
                o.khachHang?.email,
                o.userEmail,
                o.username,
                o.sdt,
                o.khachHang?.soDienThoai,
                o.phone,
                o.userId,
                o.user

            ]
            .filter((v) =>
                v !== undefined &&
                v !== null &&
                v !== ''
            )
            .map(v => String(v).trim().toLowerCase());

            // Chỉ hiển thị đơn hàng có thông tin người mua
            // trùng với tài khoản đang đăng nhập
            return owner.some(v => ids.includes(v));
        });

        all = all.concat(mine);

        // Đã tìm thấy danh sách đơn hàng chính
        break;
    }

    // Đưa đơn hàng mới nhất lên đầu
    return all
        .map((o, index) => normalizeOrder(o, index))
        .reverse();
}


/* =========================================================
   5. XÁC ĐỊNH TRẠNG THÁI ĐƠN HÀNG
   ========================================================= */

function statusClass(status) {

    const s = String(status).toLowerCase();

    if (/hủy|huy|cancel/.test(s)) {
        return 'cancel';
    }

    if (
        /hoàn thành|hoan thanh|đã giao|da giao|thành công|thanh cong|done|completed|delivered/.test(s)
    ) {
        return 'done';
    }

    return 'pending';
}


// Định dạng ngày tháng
function formatDate(d) {

    if (!d) return '';

    const date = new Date(d);

    return isNaN(date)
        ? String(d)
        : date.toLocaleDateString('vi-VN');
}


// Tính tổng tiền đã chi tiêu
function totalSpent(orders) {

    return orders
        .filter((o) => statusClass(o.trangThai) !== 'cancel')
        .reduce((s, o) => s + o.tong, 0);
}


/* =========================================================
   6. HẠNG THÀNH VIÊN
   ========================================================= */

function getTier(spent) {

    if (spent > 5000000) {
        return CONFIG.TIERS[2];
    }

    if (spent >= 2000000) {
        return CONFIG.TIERS[1];
    }

    return CONFIG.TIERS[0];
}


function renderRank(spent) {

    const tier = getTier(spent);

    const next =
        CONFIG.TIERS[CONFIG.TIERS.indexOf(tier) + 1];

    $('rankCard').className = 'rank-card rank-' + tier.key;

    $('rankName').textContent = tier.name;

    $('rankSpent').textContent = formatMoney(spent);

    let percent = 100;

    let hint =
        'Bạn đã đạt hạng cao nhất. Cảm ơn bạn đã đồng hành cùng cửa hàng!';

    if (next) {

        const range = tier.max - tier.min;

        percent = Math.min(
            100,
            Math.max(
                0,
                ((spent - tier.min) / range) * 100
            )
        );

        hint =
            'Mua thêm ' +
            formatMoney(next.min - spent) +
            ' để lên hạng ' +
            next.name +
            '.';
    }

    $('rankBarFill').style.width =
        percent.toFixed(1) + '%';

    $('rankHint').textContent = hint;

    const rangeText = {

        silver: 'Dưới 2 triệu',

        gold: '2 – 5 triệu',

        diamond: 'Trên 5 triệu'
    };

    $('rankList').innerHTML = CONFIG.TIERS.map((t) =>

        '<li class="' +
        (t.key === tier.key ? 'current' : '') +
        '">' +

            '<span class="rank-dot rank-' +
            t.key +
            '"></span>' +

            escapeHTML(t.name) +

            '<span class="rank-range">' +
            rangeText[t.key] +
            '</span>' +

        '</li>'

    ).join('');
}


/* =========================================================
   7. HIỂN THỊ THÔNG TIN TÀI KHOẢN
   ========================================================= */

function renderUser(user) {

    const info = normalizeUser(user);

    const display =
        info.hoTen ||
        info.email ||
        'Khách hàng';

    $('userAvatar').textContent =
        display.trim().charAt(0).toUpperCase() || '?';

    $('userName').textContent = display;

    $('userEmail').textContent =
        info.email || info.sdt || '';

    $('inpHoTen').value = info.hoTen;

    $('inpEmail').value = info.email;

    $('inpSdt').value = info.sdt;

    $('inpDiaChi').value = info.diaChi;
}


/* =========================================================
   8. HIỂN THỊ LỊCH SỬ MUA HÀNG
   ========================================================= */

function renderOrders(orders) {

    const box = $('orderList');

    if (!orders.length) {

        box.innerHTML =

            '<div class="empty-orders">' +

                '<p>Bạn chưa có đơn hàng nào.</p>' +

                '<a href="' +
                CONFIG.SHOP_PAGE +
                '">Khám phá sách mới</a>' +

            '</div>';

        return;
    }

    box.innerHTML = orders.map((o) => {

        const products = o.items.map((it) =>

            '<div class="order-product">' +

                (
                    it.hinh
                    ? '<img src="' +
                        escapeHTML(it.hinh) +
                        '" alt="' +
                        escapeHTML(it.ten) +
                    '">'
                    : ''
                ) +

                '<div class="order-product-info">' +

                    '<h3>' +
                    escapeHTML(it.ten) +
                    '</h3>' +

                    '<div class="quantity">' +
                    'Số lượng: ' +
                    it.soLuong +
                    '</div>' +

                '</div>' +

                '<div class="order-product-price">' +
                formatMoney(it.gia * it.soLuong) +
                '</div>' +

            '</div>'

        ).join('');


        return (

            '<article class="order-item">' +

                '<div class="order-head">' +

                    '<span class="order-code">' +
                    'Đơn ' +
                    escapeHTML(o.id) +
                    '</span>' +

                    (
                        o.ngay
                        ? '<span class="order-date">' +
                            escapeHTML(formatDate(o.ngay)) +
                          '</span>'
                        : ''
                    ) +

                    '<span class="order-status ' +
                    statusClass(o.trangThai) +
                    '">' +
                    escapeHTML(o.trangThai) +
                    '</span>' +

                '</div>' +

                '<div class="order-products">' +
                products +
                '</div>' +

                '<div class="order-foot">' +

                    '<span>Tổng tiền:</span>' +

                    '<strong>' +
                    formatMoney(o.tong) +
                    '</strong>' +

                '</div>' +

            '</article>'

        );

    }).join('');
}


/* =========================================================
   9. LƯU THAY ĐỔI THÔNG TIN
   ========================================================= */

function showMessage(text, type) {

    const el = $('tkMessage');

    el.textContent = text;

    el.className = 'tk-message ' + (type || '');
}


function saveProfile(session) {

    const hoTen = $('inpHoTen').value.trim();

    const sdt = $('inpSdt').value.trim();

    const diaChi = $('inpDiaChi').value.trim();

    if (!hoTen) {
        return showMessage(
            'Vui lòng nhập họ và tên.',
            'error'
        );
    }

    if (
        sdt &&
        !/^(0|\+84)\d{9}$/.test(sdt.replace(/\s/g, ''))
    ) {
        return showMessage(
            'Số điện thoại chưa đúng. Ví dụ: 0912345678.',
            'error'
        );
    }

    const updates = {
        hoTen,
        sdt,
        diaChi
    };

    const oldIds = userIdentifiers(session.user);

    // Cập nhật tài khoản hiện tại
    const updatedUser = {
        ...session.user,
        ...updates
    };

    session.user = updatedUser;

    if (!session.asString) {

        session.storage.setItem(
            session.key,
            JSON.stringify(updatedUser)
        );
    }

    // Cập nhật danh sách tài khoản
    const list = readJSON(
        localStorage,
        CONFIG.USERS_LIST_KEY
    );

    if (Array.isArray(list)) {

        const idx = list.findIndex((u) =>
            userIdentifiers(u).some((id) =>
                oldIds.includes(id)
            )
        );

        if (idx !== -1) {

            list[idx] = {
                ...list[idx],
                ...updates
            };

            localStorage.setItem(
                CONFIG.USERS_LIST_KEY,
                JSON.stringify(list)
            );
        }
    }

    renderUser(updatedUser);

    showMessage(
        'Đã lưu thay đổi.',
        'success'
    );
}


/* =========================================================
   10. ĐĂNG XUẤT
   ========================================================= */

function logout(session) {

    session.storage.removeItem(session.key);

    window.location.href = CONFIG.HOME_PAGE;
}


/* =========================================================
   11. KHỞI CHẠY TRANG TÀI KHOẢN
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

    const session = findUserStorage();

    // Kiểm tra đăng nhập
    if (!session) {

        if (window.parent !== window) {

            window.parent.postMessage(
                'openLoginPopup',
                '*'
            );

        } else {

            alert(
                'Vui lòng đăng nhập để xem tài khoản.'
            );

            window.location.href = CONFIG.HOME_PAGE;
        }

        return;
    }

    // Hiển thị trang tài khoản
    $('taikhoanPage').hidden = false;

    // Hiển thị thông tin người dùng
    renderUser(session.user);

    // Lấy lịch sử đơn hàng
    const orders = loadOrders(session.user);

    // Hiển thị lịch sử mua hàng
    renderOrders(orders);

    // Cập nhật hạng thành viên
    renderRank(totalSpent(orders));

    // Lưu thông tin tài khoản
    $('formThongTin').addEventListener('submit', (e) => {

        e.preventDefault();

        saveProfile(session);
    });

    // Đăng xuất
    $('btnDangXuat').addEventListener('click', () => {

        logout(session);
    });

});
