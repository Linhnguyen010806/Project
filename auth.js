/* =========================================================
   AUTH: đăng ký / đăng nhập cho Hanami BookStore
   - Tài khoản lưu trong localStorage key "bs_users" (mảng)
   - Người đang đăng nhập lưu ở key "hanami_currentUser"
   ========================================================= */

const USERS_KEY = "bs_users";
const SESSION_KEY = "hanami_currentUser";

function getUsers() {
    try {
        const list = JSON.parse(localStorage.getItem(USERS_KEY));
        return Array.isArray(list) ? list : [];
    } catch (e) {
        return [];
    }
}

function saveUsers(list) {
    localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

// Trang đang chạy trong iframe popup của trang chủ?
const inPopup = window.parent !== window;

function goTo(page) {
    // Trong popup: đổi trang ngay trong iframe (đăng nhập <-> đăng ký)
    window.location.href = page;
}

/* ---------------- Đăng nhập ---------------- */
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        const user = getUsers().find(function (u) {
            return String(u.email || "").toLowerCase() === email && u.password === password;
        });

        if (!user) {
            alert("Email hoặc mật khẩu không đúng!");
            return;
        }

        // Lưu phiên đăng nhập (không lưu mật khẩu)
        const session = Object.assign({}, user);
        delete session.password;
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));

        alert("Đăng nhập thành công!");

        if (inPopup) {
            // Đang trong popup: chuyển cả trang chủ (trang cha) sang trang tài khoản
            try {
                window.parent.location.href = "taikhoan.html";
            } catch (e) {
                // Không truy cập được trang cha -> nhờ trang cha tự chuyển
                window.parent.postMessage({ type: "loginSuccess", redirect: "taikhoan.html" }, "*");
            }
        } else {
            window.location.href = "taikhoan.html";
        }
    });
}


/* ---------------- Đăng ký ---------------- */
const registerForm = document.getElementById("registerForm");

if (registerForm) {

    const passwordInput = document.getElementById("registerPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    // Tìm các ô nhập theo nhiều cách để không phụ thuộc id cụ thể
    function pick(selectors) {
        for (const s of selectors) {
            const el = registerForm.querySelector(s);
            if (el) return el;
        }
        return null;
    }

    const nameInput  = pick(["#fullName", "#registerName", "#hoTen", "#name", "#username", "input[name='name']", "input[type='text']"]);
    const emailInput = pick(["#registerEmail", "#email", "input[type='email']"]);
    const phoneInput = pick(["#phone", "#sdt", "#registerPhone", "input[type='tel']"]);

    // Kiểm tra mật khẩu xác nhận
    function checkPassword() {
        if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordInput.setCustomValidity("Mật khẩu xác nhận không trùng khớp!");
        } else {
            confirmPasswordInput.setCustomValidity("");
        }
    }

    passwordInput.addEventListener("input", checkPassword);
    confirmPasswordInput.addEventListener("input", checkPassword);

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        checkPassword();

        if (!registerForm.checkValidity()) {
            registerForm.reportValidity();
            return;
        }

        const email = emailInput ? emailInput.value.trim().toLowerCase() : "";
        const users = getUsers();

        if (users.some(function (u) { return String(u.email || "").toLowerCase() === email; })) {
            alert("Email này đã được đăng ký!");
            return;
        }

        users.push({
            id: "U" + Date.now(),
            hoTen: nameInput ? nameInput.value.trim() : "",
            email: email,
            sdt: phoneInput ? phoneInput.value.trim() : "",
            diaChi: "",
            password: passwordInput.value,
            ngayTao: new Date().toISOString()
        });
        saveUsers(users);

        alert("Đăng ký thành công!");

        goTo("dangnhap.html");
    });
}