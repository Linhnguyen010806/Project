document.addEventListener("DOMContentLoaded", function () {
    const VOUCHER_KEY = "hanamiVouchers";
    const CART_KEY = "gioHang";
    const PAGE_SIZE = 6;

    const VOUCHER_INFO = {
        HANAMI20K: "Giảm 20K cho đơn từ 150.000đ",
        HANAMIFS: "Freeship tối đa 30K cho đơn từ 200K",
        HANAMI50: "Giảm 50% cho đơn hàng đầu tiên",
        HANAMI100K: "Giảm 100.000đ cho đơn đầu từ 499.000đ"
    };

    const chuanHoaMa = (code) => String(code || "").replace(/\s+/g, "").toUpperCase();
    const docJSON = (key, fallback) => {
        try {
            const val = JSON.parse(localStorage.getItem(key));
            return val ?? fallback;
        } catch (e) {
            return fallback;
        }
    };
    const ghiJSON = (key, val) => localStorage.setItem(key, JSON.stringify(val));
    const notify = (fn, arg) => {
        if (window.hanami && typeof window.hanami[fn] === "function") {
            window.hanami[fn](arg);
        }
    };

    if (typeof window.goToDetail !== "function") {
        window.goToDetail = (id) => {
            location.href = "chitietsp.html?id=" + encodeURIComponent(id);
        };
    }

    // 1. Đồng hồ đếm ngược
    const countdownBox = document.querySelector(".countdown-wireframe-box");
    const dEl = document.getElementById("days");
    const hEl = document.getElementById("hours");
    const mEl = document.getElementById("minutes");
    const sEl = document.getElementById("seconds");

    if (countdownBox && dEl && hEl && mEl && sEl) {
        const endTime = new Date(countdownBox.dataset.deadline || "2026-12-12T23:59:59+07:00").getTime();
        const pad2 = (n) => String(n).padStart(2, "0");

        function updateTimer() {
            const diff = Math.max(0, endTime - Date.now());
            const totalSec = Math.floor(diff / 1000);
            dEl.textContent = pad2(Math.floor(totalSec / 86400));
            hEl.textContent = pad2(Math.floor((totalSec % 86400) / 3600));
            mEl.textContent = pad2(Math.floor((totalSec % 3600) / 60));
            sEl.textContent = pad2(totalSec % 60);
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // 1b. Pháo giấy rơi 2 lần lúc mở trang rồi dừng hẳn
    const cfCanvas = document.getElementById("flashSaleConfetti");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (cfCanvas && countdownBox && !reduceMotion) {
        const ctx = cfCanvas.getContext("2d");
        const colors = ["#d4708a", "#f3c677", "#e69a52", "#9a5700", "#e88b9c"];
        const pieces = [];
        let width = 0;
        let height = 0;
        let animId = 0;

        function resizeCf() {
            const rect = countdownBox.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = Math.max(1, Math.floor(rect.width));
            height = Math.max(1, Math.floor(rect.height));
            cfCanvas.width = width * dpr;
            cfCanvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        function addConfettiBatch(count) {
            for (let i = 0; i < count; i++) {
                pieces.push({
                    x: Math.random() * width,
                    y: -12 - Math.random() * 40,
                    w: 6 + Math.random() * 5,
                    h: 4 + Math.random() * 4,
                    vx: (Math.random() - 0.5) * 1.4,
                    vy: 1.4 + Math.random() * 1.8,
                    angle: Math.random() * Math.PI * 2,
                    spin: (Math.random() - 0.5) * 0.14,
                    alpha: 1,
                    color: colors[Math.floor(Math.random() * colors.length)]
                });
            }
        }

        function drawConfetti() {
            ctx.clearRect(0, 0, width, height);

            for (let i = pieces.length - 1; i >= 0; i--) {
                const p = pieces[i];
                p.x += p.vx + Math.sin(p.angle) * 0.35;
                p.y += p.vy;
                p.angle += p.spin;

                if (p.y > height * 0.72) {
                    p.alpha -= 0.04;
                }

                if (p.y > height + 16 || p.alpha <= 0) {
                    pieces.splice(i, 1);
                    continue;
                }

                ctx.save();
                ctx.globalAlpha = Math.max(0, p.alpha);
                ctx.translate(p.x, p.y);
                ctx.rotate(p.angle);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                ctx.restore();
            }

            if (pieces.length > 0) {
                animId = requestAnimationFrame(drawConfetti);
            } else {
                ctx.clearRect(0, 0, width, height);
            }
        }

        resizeCf();
        window.addEventListener("resize", resizeCf);

        addConfettiBatch(26);
        animId = requestAnimationFrame(drawConfetti);

        setTimeout(() => {
            addConfettiBatch(24);
            cancelAnimationFrame(animId);
            animId = requestAnimationFrame(drawConfetti);
        }, 650);
    }

    // 2. Ví voucher
    const walletEl = document.getElementById("savedVouchers");
    const clearBtn = document.getElementById("clearVouchers");

    function getSavedVouchers() {
        const list = docJSON(VOUCHER_KEY, []);
        return Array.isArray(list) ? list.map(chuanHoaMa).filter(Boolean) : [];
    }

    function renderWallet() {
        const saved = getSavedVouchers();
        if (walletEl) {
            walletEl.innerHTML = saved.length
                ? `<div class="saved-voucher-list">${saved.map(code =>
                    `<button type="button" class="saved-voucher" data-copy="${code}" title="Bấm để sao chép mã">${code}<span>${VOUCHER_INFO[code] || "Voucher Hanami"}</span></button>`
                ).join("")}</div>`
                : `<p class="empty-message">Bạn chưa lưu voucher nào.</p>`;
        }
        if (clearBtn) clearBtn.hidden = saved.length === 0;

        document.querySelectorAll(".get-voucher").forEach(btn => {
            const code = chuanHoaMa(btn.dataset.code);
            btn.dataset.code = code;
            const isSaved = saved.includes(code);
            btn.disabled = isSaved;
            btn.innerHTML = isSaved ? '<i class="fas fa-check"></i> Đã lưu' : "Lưu mã";
        });
    }

    document.addEventListener("click", function (e) {
        const saveBtn = e.target.closest(".get-voucher");
        if (saveBtn && !saveBtn.disabled) {
            const code = chuanHoaMa(saveBtn.dataset.code);
            const saved = getSavedVouchers();
            if (code && !saved.includes(code)) {
                saved.push(code);
                ghiJSON(VOUCHER_KEY, saved);
                renderWallet();
                notify("voucherSaved", code);
            }
            return;
        }

        const copyBtn = e.target.closest(".saved-voucher");
        if (copyBtn) {
            const code = chuanHoaMa(copyBtn.dataset.copy);
            navigator.clipboard?.writeText(code).catch(() => {});
            const oldText = copyBtn.innerHTML;
            copyBtn.textContent = "Đã sao chép " + code;
            setTimeout(() => { copyBtn.innerHTML = oldText; }, 1200);
            return;
        }

        if (e.target.closest("#clearVouchers")) {
            ghiJSON(VOUCHER_KEY, []);
            renderWallet();
        }
    });

    renderWallet();

    // 3. Lọc, sắp xếp & xem thêm sách deal hot
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const products = Array.from(grid.querySelectorAll(".promo-product"));
    const tabs = Array.from(document.querySelectorAll(".tab-btn"));
    const sortSelect = document.getElementById("sortProducts");
    const moreBtn = document.getElementById("moreDeals");
    const emptyMsg = document.getElementById("emptyMessage");

    let currentCat = "all";
    let currentSort = "featured";
    let shownCount = PAGE_SIZE;

    tabs.forEach(tab => {
        const cat = tab.dataset.category;
        const count = cat === "all"
            ? products.length
            : products.filter(p => p.dataset.genre === cat).length;
        tab.insertAdjacentHTML("beforeend", ` <span class="tab-count">(${count})</span>`);
    });

    function renderProducts() {
        const sorted = products.slice().sort((a, b) => {
            const priceA = Number(a.dataset.price) || 0;
            const priceB = Number(b.dataset.price) || 0;
            const orderA = Number(a.dataset.order) || 0;
            const orderB = Number(b.dataset.order) || 0;
            if (currentSort === "low") return priceA - priceB || orderA - orderB;
            if (currentSort === "high") return priceB - priceA || orderA - orderB;
            return orderA - orderB;
        });

        sorted.forEach(item => grid.appendChild(item));

        const matched = sorted.filter(item => currentCat === "all" || item.dataset.genre === currentCat);
        products.forEach(item => { item.hidden = true; });
        matched.slice(0, shownCount).forEach(item => { item.hidden = false; });

        if (emptyMsg) emptyMsg.hidden = matched.length > 0;
        if (moreBtn) {
            moreBtn.parentElement.hidden = matched.length <= PAGE_SIZE;
            const left = matched.length - shownCount;
            moreBtn.textContent = left > 0 ? `Xem thêm ${Math.min(PAGE_SIZE, left)} cuốn` : "Thu gọn";
        }
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            currentCat = tab.dataset.category || "all";
            shownCount = PAGE_SIZE;
            tabs.forEach(t => t.classList.toggle("active", t === tab));
            renderProducts();
        });
    });

    sortSelect?.addEventListener("change", () => {
        currentSort = sortSelect.value;
        renderProducts();
    });

    moreBtn?.addEventListener("click", () => {
        const total = products.filter(p => currentCat === "all" || p.dataset.genre === currentCat).length;
        shownCount = shownCount < total ? Math.min(total, shownCount + PAGE_SIZE) : PAGE_SIZE;
        renderProducts();
    });

    // 4. Thêm vào giỏ hàng
    grid.addEventListener("click", function (e) {
        const addBtn = e.target.closest(".add-cart");
        if (!addBtn) return;
        e.stopPropagation();

        const card = addBtn.closest(".promo-product");
        const id = addBtn.dataset.cart;
        if (!card || !id) return;

        const nameEl = card.querySelector("h3 a");
        const imgEl = card.querySelector(".khung-anh img");
        const name = nameEl ? nameEl.textContent.trim() : "Sách Hanami";
        const price = Number(card.dataset.price) || 0;
        const img = imgEl ? imgEl.getAttribute("src") || "" : "";

        const cart = docJSON(CART_KEY, []);
        const found = cart.find(item => item && item.id === id);
        if (found) {
            found.soLuong = (Number(found.soLuong) || 1) + 1;
        } else {
            cart.push({ id, ten: name, gia: price, anh: img, soLuong: 1 });
        }

        ghiJSON(CART_KEY, cart);
        window.dispatchEvent(new Event("gioHangUpdated"));

        const oldHtml = addBtn.innerHTML;
        addBtn.classList.add("added");
        addBtn.innerHTML = 'Đã thêm vào giỏ <i class="fas fa-check"></i>';
        setTimeout(() => {
            addBtn.classList.remove("added");
            addBtn.innerHTML = oldHtml;
        }, 1200);
    }, true);

    renderProducts();
});