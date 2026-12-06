(function () {
    if (document.getElementById("hanamiCbRoot")) return;
    const path = window.location.pathname;
    const isHomePage = path === "/" || path.endsWith("/index.html") || path.endsWith("index.html");
    if (!isHomePage) return;

    // Nhập /key AIza... ngay trong khung chat nếu muốn bật thêm Gemini AI
    let GEMINI_API_KEY = localStorage.getItem("hanami_gemini_key") || "";
    const MODEL_NAME = "gemini-2.5-flash";

    // =========================================================================
    // DỮ LIỆU CỬA HÀNG, CHÍNH SÁCH & TOÀN BỘ DANH MỤC SÁCH
    // =========================================================================
    const STORE_DATA = {
        brandName: "Hanami Bookstore",
        address: "12 Chùa Bộc, Đống Đa, Hà Nội",
        promoPage: "trang Khuyến mãi",
        contactPage: "trang Liên hệ",
        openingHours: "",
        paymentAndShipping: "",
        orderSteps: [
            "Chọn cuốn sách mong muốn và thêm vào giỏ hàng.",
            "Kiểm tra danh sách sản phẩm và số lượng trong giỏ hàng.",
            "Nhập đầy đủ thông tin người nhận và chọn hình thức thanh toán.",
            "Xác nhận đơn hàng để hoàn tất."
        ],
        returnPolicy:
            "Hỗ trợ đổi trả trong vòng 7 ngày kể từ khi nhận hàng nếu giao nhầm sản phẩm, lỗi in ấn hoặc hư hỏng trong quá trình vận chuyển. Sách cần còn nguyên vẹn, chưa viết vẽ, gấp mép hay dính nước.",
        warrantyPolicy:
            "Hỗ trợ bảo hành và đổi mới đối với các lỗi kỹ thuật bản in (mờ chữ, thiếu trang, mất trang, lặp trang, bung gáy) hoặc lỗi từ nhà sản xuất.",
        books: [
            {
                id: "hsk1",
                title: "Giáo trình Hán ngữ HSK 1",
                author: "",
                category: "Sách học ngoại ngữ",
                price: 89000,
                badge: "",
                summary: "Giáo trình hỗ trợ làm quen từ vựng, ngữ pháp và luyện thi HSK cấp độ 1."
            },
            {
                id: "tnhk",
                title: "Tiếng Nhật sơ cấp cho người mới bắt đầu",
                author: "",
                category: "Sách học ngoại ngữ",
                price: 99000,
                badge: "",
                summary: "Sách học ngoại ngữ hỗ trợ làm quen tiếng Nhật cơ bản dễ hiểu."
            },
            {
                id: "dnt",
                title: "Đắc nhân tâm",
                author: "Dale Carnegie",
                category: "Phát triển bản thân",
                price: 86000,
                badge: "BÁN CHẠY",
                summary: "Sách kinh điển về giao tiếp, thấu cảm và xây dựng mối quan hệ hài hòa."
            },
            {
                id: "ttbt",
                title: "Thiên tài bên trái kẻ điên bên phải",
                author: "Alain de Botton",
                category: "Phát triển bản thân",
                price: 179000,
                badge: "",
                summary: "Góc nhìn sâu sắc về tâm lý, sự sáng tạo và những trạng thái tinh thần."
            },
            {
                id: "tlhtc",
                title: "Tâm lý học thành công",
                author: "Carol S. Dweck",
                category: "Phát triển bản thân",
                price: 199000,
                badge: "MỚI",
                summary: "Phân tích tư duy cố định và tư duy phát triển giúp bền bỉ trước thử thách."
            },
            {
                id: "tdnvc",
                title: "Tư duy nhanh và chậm",
                author: "Daniel Kahneman",
                category: "Phát triển bản thân",
                price: 269000,
                badge: "",
                summary: "Khám phá hai hệ thống tư duy và các thiên kiến nhận thức khi ra quyết định."
            },
            {
                id: "tdn",
                title: "Tư duy ngược",
                author: "Nguyễn Anh Dũng",
                category: "Phát triển bản thân",
                price: 139000,
                badge: "MỚI",
                summary: "Cách tiếp cận vấn đề từ góc nhìn ngược chiều để tránh lối mòn suy nghĩ."
            },
            {
                id: "dbg",
                title: "Dám bị ghét",
                author: "Ichiro Kishimi",
                category: "Phát triển bản thân",
                price: 129000,
                badge: "",
                summary: "Đối thoại về tâm lý học Adler, giúp sống tự chủ và bớt áp lực kỳ vọng."
            },
            {
                id: "ove",
                title: "Người đàn ông mang tên Ove - Tái bản",
                author: "Fredrik Backman",
                category: "Tiểu thuyết",
                price: 160000,
                badge: "BÁN CHẠY",
                summary: "Câu chuyện hài hước và ấm áp về ông Ove nguyên tắc nhưng giàu lòng trắc ẩn."
            },
            {
                id: "cam",
                title: "Cây cam ngọt của tôi",
                author: "José Mauro de Vasconcelos",
                category: "Tiểu thuyết",
                price: 120000,
                badge: "",
                summary: "Tác phẩm nhân văn về tuổi thơ giàu trí tưởng tượng và sự trưởng thành của Zezé."
            },
            {
                id: "ngk",
                title: "Nhà giả kim",
                author: "Paulo Coelho",
                category: "Tiểu thuyết",
                price: 109000,
                badge: "BÁN CHẠY",
                summary: "Hành trình theo đuổi ước mơ và lắng nghe tiếng gọi bên trong."
            },
            {
                id: "sd",
                title: "Số đỏ",
                author: "Vũ Trọng Phụng",
                category: "Tiểu thuyết",
                price: 99000,
                badge: "",
                summary: "Tiểu thuyết trào phúng đặc sắc khắc họa xã hội đầu thế kỷ XX."
            },
            {
                id: "td",
                title: "Tắt đèn",
                author: "Ngô Tất Tố",
                category: "Tiểu thuyết",
                price: 99000,
                badge: "",
                summary: "Tác phẩm hiện thực về cuộc sống người nông dân và hình ảnh chị Dậu kiên cường."
            },
            {
                id: "bsv",
                title: "Bông sen vàng",
                author: "",
                category: "Tiểu thuyết",
                price: 169000,
                badge: "",
                summary: "Đầu sách văn học trên danh mục Hanami Bookstore."
            },
            {
                id: "ehln",
                title: "Em học lễ nghĩa",
                author: "",
                category: "Thiếu nhi",
                price: 99000,
                badge: "",
                summary: "Giúp trẻ nhỏ làm quen với cách chào hỏi, lễ phép và thói quen tốt."
            },
            {
                id: "ttgt",
                title: "Tự tin giao tiếp",
                author: "",
                category: "Thiếu nhi",
                price: 59000,
                badge: "",
                summary: "Hỗ trợ trẻ rèn sự dạn dĩ và diễn đạt suy nghĩ rõ ràng hơn."
            },
            {
                id: "cd1",
                title: "Tư duy cho bé",
                author: "",
                category: "Thiếu nhi",
                price: 29000,
                badge: "",
                summary: "Bài tập và câu đố rèn tư duy logic, quan sát cơ bản cho trẻ."
            },
            {
                id: "ttdd",
                title: "Tuổi thơ dữ dội",
                author: "Phùng Quán",
                category: "Thiếu nhi",
                price: 59000,
                badge: "BÁN CHẠY",
                summary: "Câu chuyện về những thiếu niên dũng cảm, hồn nhiên và giàu tình đồng đội."
            },
            {
                id: "dm",
                title: "Dế mèn phiêu lưu ký",
                author: "Tô Hoài",
                category: "Thiếu nhi",
                price: 49000,
                badge: "MỚI",
                summary: "Chuyến phiêu lưu nhiều bài học trưởng thành của chú Dế Mèn."
            },
            {
                id: "mhbtl",
                title: "Mẹ hỏi bé trả lời",
                author: "",
                category: "Thiếu nhi",
                price: 49000,
                badge: "",
                summary: "Sách tương tác thiếu nhi giúp bé khám phá kiến thức xung quanh."
            },
            {
                id: "vht2",
                title: "Vui học tin học 2",
                author: "",
                category: "Sách tham khảo",
                price: 39000,
                badge: "",
                summary: "Sách tham khảo hỗ trợ làm quen tin học cơ bản một cách trực quan, dễ hiểu."
            },
            {
                id: "atlat",
                title: "Sách Atlat Địa lý",
                author: "",
                category: "Sách tham khảo",
                price: 59000,
                badge: "",
                summary: "Tài liệu tra cứu bản đồ và kiến thức địa lý phục vụ học tập, ôn luyện."
            },
            {
                id: "ic3gs6",
                title: "Tăng cường tin học quốc tế - IC3 GS6",
                author: "",
                category: "Sách tham khảo",
                price: 79000,
                badge: "",
                summary: "Tài liệu ôn luyện kiến thức và kỹ năng tin học quốc tế IC3 GS6."
            }
        ]
    };

    const CATEGORY_SLUG_MAP = {
        "phat-trien-ban-than": "Phát triển bản thân",
        "tieu-thuyet": "Tiểu thuyết",
        "thieu-nhi": "Thiếu nhi",
        "kinh-doanh": "Kinh doanh",
        "sach-hoc-ngoai-ngu": "Sách học ngoại ngữ",
        "sach-tham-khao": "Sách tham khảo"
    };

    const CATEGORY_FILTERS = [
        { regex: /(phat trien ban than|tam ly|ky nang|tu duy)/, key: "phat trien ban than", label: "Phát triển bản thân" },
        { regex: /(tieu thuyet|van hoc)/, key: "tieu thuyet", label: "Tiểu thuyết" },
        { regex: /(thieu nhi|tre em|cho be)/, key: "thieu nhi", label: "Thiếu nhi" },
        { regex: /(kinh doanh|kinh te|khoi nghiep|tai chinh)/, key: "kinh doanh", label: "Kinh doanh" },
        { regex: /(ngoai ngu|tieng anh|tieng trung|tieng nhat|tieng han|hsk|toeic|ielts)/, key: "sach hoc ngoai ngu", label: "Sách học ngoại ngữ" },
        { regex: /(tham khao|on thi|luyen thi|luyen de|thpt)/, key: "sach tham khao", label: "Sách tham khảo" }
    ];

    // =========================================================================
    // HÀM TIỆN ÍCH & ĐỌC DỮ LIỆU TỪ DOM + STORE_DATA
    // =========================================================================
    function fixSpelling(text) {
        return (text || "")
            .replace(/\s+/g, " ")
            .replace(/\bngươi\b/gi, (m) => (m[0] === m[0].toUpperCase() ? "Người" : "người"))
            .trim();
    }

    function normalizeText(text) {
        return fixSpelling(text)
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");
    }

    function parsePrice(val) {
        if (typeof val === "number" && !Number.isNaN(val)) return val;
        const digits = String(val || "").replace(/[^\d]/g, "");
        return digits ? Number(digits) : null;
    }

    function formatPrice(price) {
        const num = parsePrice(price);
        return num !== null ? `${num.toLocaleString("vi-VN")}đ` : "";
    }

    function inferCategoryFromContainer(el) {
        let cur = el;
        while (cur && cur !== document.body) {
            const attrCat = cur.getAttribute && cur.getAttribute("data-the-loai");
            if (attrCat) return CATEGORY_SLUG_MAP[attrCat] || fixSpelling(attrCat);

            const heading = cur.querySelector && cur.querySelector("h2, h3");
            const hNorm = normalizeText(heading ? heading.textContent : "");
            if (hNorm.includes("ngoai ngu")) return "Sách học ngoại ngữ";
            if (hNorm.includes("tham khao")) return "Sách tham khảo";
            if (hNorm.includes("kinh doanh")) return "Kinh doanh";
            if (hNorm.includes("thieu nhi")) return "Thiếu nhi";
            if (hNorm.includes("tieu thuyet")) return "Tiểu thuyết";
            if (hNorm.includes("phat trien")) return "Phát triển bản thân";
            cur = cur.parentElement;
        }
        return "";
    }

    function getCurrentDetailPageBook() {
        if (!/chitietsp/i.test(window.location.pathname) && !window.location.search.includes("id=")) {
            return null;
        }
        const titleEl = document.querySelector(
            ".ten-san-pham, .tieu-de-sach, .book-title, .product-title, main h1, main h2"
        );
        const title = fixSpelling(titleEl ? titleEl.textContent : "");
        if (!title || title.length < 2 || normalizeText(title) === "hanami bookstore") return null;

        const priceEl = document.querySelector(".gia-ban, .gia, .price");
        const authorEl = document.querySelector(".tac-gia, .author");
        const descEl = document.querySelector(".mo-ta, .tom-tat, .description, .chi-tiet-mo-ta");

        return {
            title,
            author: fixSpelling(authorEl ? authorEl.textContent : ""),
            category: inferCategoryFromContainer(titleEl || document.body),
            price: parsePrice(priceEl ? priceEl.textContent : ""),
            badge: "",
            summary: fixSpelling(descEl ? descEl.textContent : "").slice(0, 240)
        };
    }

    function getAllBooks() {
        const map = new Map();

        STORE_DATA.books.forEach((b) => {
            const title = fixSpelling(b.title);
            if (!title) return;
            map.set(normalizeText(title), {
                title,
                author: fixSpelling(b.author || ""),
                category: fixSpelling(b.category || "Khác"),
                price: parsePrice(b.price),
                badge: fixSpelling(b.badge || ""),
                isNew: false,
                summary: fixSpelling(b.summary || "")
            });
        });

        const cards = document.querySelectorAll(".san-pham, .book-card, .product-card, .sach-item");
        cards.forEach((card) => {
            const titleEl = card.querySelector("h3 a, h3, h4, .ten-sach, .book-title, .product-title");
            const imgEl = card.querySelector("img");
            const title = fixSpelling(titleEl ? titleEl.textContent : imgEl ? imgEl.alt : "");
            if (!title || title.length < 2) return;

            const key = normalizeText(title);
            const rawCat = card.getAttribute("data-the-loai") || "";
            const category =
                CATEGORY_SLUG_MAP[rawCat] ||
                fixSpelling(rawCat) ||
                inferCategoryFromContainer(card) ||
                "Khác";
            const price =
                parsePrice(card.getAttribute("data-gia")) ??
                parsePrice(card.querySelector(".gia-ban, .gia, .price")?.textContent);
            const author = fixSpelling(card.querySelector("h3 + p, .tac-gia, .author")?.textContent || "");
            const badge = fixSpelling(card.querySelector(".nhan-sach")?.textContent || "");
            const isNew = card.getAttribute("data-moi") === "true" || normalizeText(badge) === "moi";

            const prev = map.get(key);
            map.set(key, {
                title,
                author: author || (prev ? prev.author : ""),
                category: category || (prev ? prev.category : "Khác"),
                price: price ?? (prev ? prev.price : null),
                badge: badge || (prev ? prev.badge : ""),
                isNew: isNew || Boolean(prev && prev.isNew),
                summary: prev ? prev.summary : ""
            });
        });

        const detailBook = getCurrentDetailPageBook();
        if (detailBook) {
            const key = normalizeText(detailBook.title);
            const prev = map.get(key);
            map.set(key, {
                title: detailBook.title,
                author: detailBook.author || (prev ? prev.author : ""),
                category: detailBook.category || (prev ? prev.category : "Khác"),
                price: detailBook.price ?? (prev ? prev.price : null),
                badge: prev ? prev.badge : "",
                isNew: Boolean(prev && prev.isNew),
                summary: detailBook.summary || (prev ? prev.summary : "")
            });
        }

        return Array.from(map.values());
    }

    function formatBookCard(book) {
        const lines = [`• ${book.title}`];
        if (book.author) lines.push(`  Tác giả: ${book.author}`);
        if (book.category) lines.push(`  Thể loại: ${book.category}`);
        if (book.price !== null) lines.push(`  Giá bán: ${formatPrice(book.price)}`);
        if (book.badge) lines.push(`  Nhãn: ${book.badge}`);
        if (book.summary) lines.push(`  Tóm tắt: ${book.summary}`);
        return lines.join("\n");
    }

    function formatFullCatalog(books) {
        const groups = new Map();
        books.forEach((b) => {
            const cat = b.category || "Khác";
            if (!groups.has(cat)) groups.set(cat, []);
            groups.get(cat).push(b);
        });

        const sections = [];
        groups.forEach((items, cat) => {
            const rows = items
                .map((b) => {
                    const parts = [b.title];
                    if (b.author) parts.push(b.author);
                    if (b.price !== null) parts.push(formatPrice(b.price));
                    return `  - ${parts.join(" | ")}`;
                })
                .join("\n");
            sections.push(`[${cat}]\n${rows}`);
        });

        return `Danh mục đầy đủ (${books.length} đầu sách):\n\n${sections.join("\n\n")}`;
    }

    function searchBooks(question) {
        const qNorm = normalizeText(question);
        const books = getAllBooks();

        const directHits = books.filter((b) => {
            const tNorm = normalizeText(b.title);
            return tNorm.length >= 2 && (qNorm.includes(tNorm) || tNorm.includes(qNorm));
        });
        if (directHits.length > 0) return directHits;

        const ignoreWords = new Set([
            "minh", "muon", "hoi", "ve", "cuon", "sach", "nao", "co", "khong",
            "gia", "bao", "nhieu", "tim", "xem", "cho", "toi", "ban", "mua",
            "dat", "noi", "dung", "ra", "sao", "the", "nao", "tac", "gia", "cua",
            "vua", "tien", "re", "mem", "tot", "quyen", "bo", "tap", "cach",
            "quy", "trinh", "don", "hang", "doi", "tra", "bao", "hanh", "dia", "chi",
            "tua", "truyen", "tieu", "thuyet", "giao", "trinh", "ngoai", "ngu",
            "tham", "khao", "thieu", "nhi", "kinh", "doanh", "phat", "trien",
            "dat", "cao", "cap", "cam", "on"
        ]);

        const tokens = qNorm
            .replace(/[^a-z0-9\s]/g, " ")
            .split(/\s+/)
            .filter((t) => t.length >= 3 && !ignoreWords.has(t));

        if (tokens.length === 0) return [];

        return books
            .map((book) => {
                const hay = `${normalizeText(book.title)} ${normalizeText(book.author)}`;
                const hits = tokens.filter((tk) => hay.includes(tk)).length;
                return { book, hits };
            })
            .filter((item) => item.hits >= 1)
            .sort((a, b) => b.hits - a.hits)
            .map((item) => item.book);
    }

    function isMissingBookQuery(qNorm) {
        return /(tua sach|cuon sach|quyen sach|bo sach|tieu thuyet|truyen|giao trinh|sach)/.test(qNorm);
    }

    function missingBookReply() {
        return `Hiện ${STORE_DATA.brandName} chưa cập nhật đầu sách này. Bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để cửa hàng hỗ trợ thêm nhé.`;
    }

    function promoReply() {
        return `Bạn đọc có thể vào ${STORE_DATA.promoPage} trên website của ${STORE_DATA.brandName} để xem chi tiết các chương trình ưu đãi và khuyến mãi hiện hành nhé.`;
    }

    function generalOutOfScopeReply() {
        return `Bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ chi tiết nhé.`;
    }

    // =========================================================================
    // BỘ TRẢ LỜI CỤC BỘ & GEMINI AI
    // =========================================================================
    function generateLocalReply(question) {
        const qNorm = normalizeText(question);
        const allBooks = getAllBooks();

        // 0. Cảm ơn
        if (/(cam on|thanks|thank you)/.test(qNorm)) {
            return `${STORE_DATA.brandName} cảm ơn bạn rất nhiều! Mong lần sau quý khách vẫn tiếp tục mua hàng và ủng hộ ${STORE_DATA.brandName} nhé.`;
        }

        // 1. Hàng về đến đâu rồi / tiến độ giao hàng / trạng thái đơn hàng
        if (/(den dau|ve den dau|toi dau|hang ve chua|don di chua|giao den dau|ship den dau|tinh trang don|trang thai don|theo doi don|van don|bao lau giao|chua nhan|chua giao|chua toi|chua nhan duoc|giao cham|ship cham|giao lau|ship lau|tre hen)/.test(qNorm)) {
            return `Trợ lý hiện chưa tra cứu trực tiếp trạng thái vận chuyển từng đơn hàng. Bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} kèm mã/thông tin đơn hàng để cửa hàng kiểm tra và phản hồi sớm nhất nhé.`;
        }

        // 2. Khi nào hàng mới về / lịch restock / khi nào có sách mới
        if (/(khi nao.*(hang|sach).*(ve|co|moi)|bao gio.*(hang|sach).*(ve|co|moi)|hang moi ve|nhap hang|restock)/.test(qNorm)) {
            return `Lịch cập nhật và nhập thêm đầu sách tại ${STORE_DATA.brandName} chưa cố định theo ngày. Bạn đọc có thể theo dõi trên website hoặc điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website để cửa hàng hỗ trợ cập nhật thêm nhé.`;
        }

        // 3. Đổi sách được không / đổi ý muốn đổi cuốn khác / đổi trả / hư hỏng
        if (/(doi sach|doi duoc khong|doi y|doi cuon|doi tra|tra hang|hoan tien|giao nham|rach|mop|uot|hu hong|bi hong|bi rach)/.test(qNorm)) {
            return `Về việc đổi sách tại ${STORE_DATA.brandName}:\n${STORE_DATA.returnPolicy}\n\nNếu cần đổi sách hoặc hỗ trợ đơn hàng, bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website nhé.`;
        }

        // 4. Chính sách bảo hành / lỗi kỹ thuật bản in
        if (/(bao hanh|loi in|mo chu|thieu trang|mat trang|bung gay|lap trang)/.test(qNorm)) {
            return `Chính sách bảo hành của ${STORE_DATA.brandName}:\n${STORE_DATA.warrantyPolicy}\n\nBạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để được hỗ trợ kiểm tra sản phẩm.`;
        }

        // 5. Hủy đơn / đổi địa chỉ / sửa thông tin đơn hàng
        if (/(huy don|sua dia chi|doi dia chi|doi thong tin|sua thong tin|doi so dien thoai)/.test(qNorm)) {
            return `Để hỗ trợ thay đổi thông tin hoặc xử lý đơn hàng tại ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website sớm nhất có thể nhé.`;
        }

        // Đổi phương thức thanh toán / ghi chú sau đặt
        if (/(doi thanh toan|chuyen khoan sau|them ghi chu|ghi chu don|nhac shop|luu y don)/.test(qNorm)) {
            return `Nếu sau khi đặt hàng bạn muốn điều chỉnh ghi chú hoặc trao đổi thêm về thanh toán, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} sớm nhất có thể để cửa hàng hỗ trợ nhé.`;
        }

        // Phí vận chuyển / freeship
        if (/(phi ship|phi giao hang|tien ship|freeship|mien phi van chuyen|bao nhieu tien ship)/.test(qNorm)) {
            return `Phí vận chuyển và các chương trình ưu đãi giao hàng (nếu có) phụ thuộc vào khu vực giao nhận và thông tin đơn hàng. Bạn đọc có thể kiểm tra khi đặt hoặc gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ thêm nhé.`;
        }

        // Thời gian giao hàng dự kiến
        if (/(may ngay|bao nhieu ngay|thoi gian giao|giao mat bao lau|bao lau thi nhan)/.test(qNorm)) {
            return `Thời gian giao hàng phụ thuộc vào khu vực nhận và đơn vị vận chuyển. Nếu cần kiểm tra tiến độ cụ thể cho đơn của mình, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nhé.`;
        }

        // Kiểm tra hàng trước khi nhận / đồng kiểm
        if (/(dong kiem|kiem tra hang|mo hang xem|xem hang truoc)/.test(qNorm)) {
            return `Quy định và hỗ trợ kiểm tra khi nhận hàng phụ thuộc vào đơn vị vận chuyển và thông tin đơn hàng. Bạn đọc có thể điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nếu cần tư vấn thêm nhé.`;
        }

        // 6. Cách đặt hàng / mua hàng / thanh toán / giao hàng
        if (/(cach dat|cach mua|quy trinh|dat hang|thanh toan|gio hang|cod|ship|giao hang)/.test(qNorm)) {
            const stepsText = STORE_DATA.orderSteps.map((s, i) => `${i + 1}. ${s}`).join("\n");
            const extra = STORE_DATA.paymentAndShipping ? `\n• Lưu ý: ${STORE_DATA.paymentAndShipping}` : "";
            return `Quy trình đặt hàng tại ${STORE_DATA.brandName}:\n${stepsText}${extra}`;
        }

        // 7. Còn hàng không / hết hàng chưa
        if (/(con hang|het hang|co san)/.test(qNorm)) {
            return `Các đầu sách đang hiển thị trên danh mục của ${STORE_DATA.brandName} được cập nhật trực tiếp trên website. Để kiểm tra chính xác tình trạng tồn kho hiện tại, bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website nhé.`;
        }

        // 8. Địa chỉ / liên hệ / giờ mở cửa
        if (/(dia chi|o dau|cho nao|chua boc|dong da|lien he|hotline|gio mo cua|mo cua|phan hoi)/.test(qNorm)) {
            const lines = [
                `• Địa chỉ: ${STORE_DATA.address}`,
                STORE_DATA.openingHours ? `• Giờ mở cửa: ${STORE_DATA.openingHours}` : "",
                `• Gửi phản hồi & hỗ trợ: Điền thông tin và gửi phản hồi tại ${STORE_DATA.contactPage} của website.`
            ].filter(Boolean);
            return `Thông tin ${STORE_DATA.brandName}:\n${lines.join("\n")}`;
        }

        // 9. Khuyến mãi / ưu đãi / giảm giá / giảm %
        if (/(khuyen mai|uu dai|giam gia|giam\s*\d+\s*%|giam\s+\d+|ma giam|voucher|sale|deal)/.test(qNorm)) {
            return promoReply();
        }

        // Tra cứu sách theo tác giả
        if (/(tac gia|nha van|cua tac gia|cua nha van)/.test(qNorm)) {
            const knownAuthors = Array.from(
                new Set(
                    allBooks
                        .map((b) => fixSpelling(b.author || ""))
                        .filter(Boolean)
                )
            );

            const matchedAuthor = knownAuthors.find((author) => {
                const aNorm = normalizeText(author);
                return aNorm && (qNorm.includes(aNorm) || aNorm.split(/\s+/).filter((w) => w.length >= 2).every((w) => qNorm.includes(w)));
            });

            if (matchedAuthor) {
                const authorBooks = allBooks.filter(
                    (b) => normalizeText(b.author) === normalizeText(matchedAuthor)
                );
                return `Dưới đây là các đầu sách của tác giả ${matchedAuthor} trên trang:\n\n${authorBooks.map(formatBookCard).join("\n\n")}`;
            }

            return `Hiện ${STORE_DATA.brandName} chưa cập nhật đầu sách của tác giả này. Bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để cửa hàng hỗ trợ thêm nhé.`;
        }

        // 10. Tra cứu theo thể loại
        for (const rule of CATEGORY_FILTERS) {
            if (rule.regex.test(qNorm)) {
                const listItems = allBooks.filter((b) => normalizeText(b.category) === rule.key);
                if (listItems.length > 0) {
                    return `Dưới đây là các đầu sách thuộc ${rule.label}:\n\n${listItems.map(formatBookCard).join("\n\n")}`;
                }
                return `Hiện ${STORE_DATA.brandName} chưa cập nhật đầu sách thuộc danh mục ${rule.label}. Bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website nhé.`;
            }
        }

        // 11. Liệt kê đầy đủ toàn bộ danh mục sách
        if (/(danh muc|tat ca sach|toan bo sach|liet ke sach|cac loai sach)/.test(qNorm)) {
            return formatFullCatalog(allBooks);
        }

        // 12. Số lượng đầu sách
        if (/(bao nhieu|so luong|tong cong|co may).*(sach|cuon|dau sach|tua)/.test(qNorm)) {
            return `Hiện ghi nhận ${allBooks.length} đầu sách trên hệ thống. Bạn có thể hỏi theo tên sách, thể loại hoặc mức giá phù hợp.`;
        }

        // 13. Sách bán chạy / sách mới
        if (/(ban chay|noi bat|best seller)/.test(qNorm)) {
            const best = allBooks.filter((b) => normalizeText(b.badge).includes("ban chay"));
            if (best.length > 0) {
                return `Dưới đây là các đầu sách bán chạy trên trang:\n\n${best.map(formatBookCard).join("\n\n")}`;
            }
        }
        if (/(sach moi|moi nhat|hang moi)/.test(qNorm)) {
            const newest = allBooks.filter((b) => b.isNew || normalizeText(b.badge) === "moi");
            if (newest.length > 0) {
                return `Dưới đây là các đầu sách mới trên trang:\n\n${newest.map(formatBookCard).join("\n\n")}`;
            }
        }

        // 14. Cuốn đắt nhất / rẻ nhất
        if (/(dat nhat|cao nhat)/.test(qNorm)) {
            const priced = allBooks.filter((b) => typeof b.price === "number").sort((a, b) => b.price - a.price);
            if (priced.length > 0) {
                return `Đầu sách có giá cao nhất trên danh mục hiện tại:\n\n${formatBookCard(priced[0])}`;
            }
        }
        if (/(re nhat|thap nhat)/.test(qNorm)) {
            const priced = allBooks.filter((b) => typeof b.price === "number").sort((a, b) => a.price - b.price);
            if (priced.length > 0) {
                return `Đầu sách có giá thấp nhất trên danh mục hiện tại:\n\n${formatBookCard(priced[0])}`;
            }
        }

        // 15. Tư vấn sách "đắt tiền" / giá cao
        if (/(dat tien|gia cao|cao cap|tren 150|tren 200|gia nhinh)/.test(qNorm)) {
            const pricedBooks = allBooks.filter((b) => typeof b.price === "number");
            const expensive = pricedBooks
                .filter((b) => b.price >= 150000)
                .sort((a, b) => b.price - a.price);
            const chosen = expensive.length > 0 ? expensive : pricedBooks.sort((a, b) => b.price - a.price).slice(0, 5);

            if (chosen.length > 0) {
                return `Dưới đây là các đầu sách có mức giá cao hơn trên trang (từ 150.000đ trở lên):\n\n${chosen.map(formatBookCard).join("\n\n")}`;
            }
        }

        // 16. Tư vấn sách "vừa tiền" / giá mềm
        if (/(vua tien|gia mem|gia re|re tien|duoi 100|duoi 150|duoi 200|tiet kiem|hoc sinh|sinh vien)/.test(qNorm)) {
            const pricedBooks = allBooks.filter((b) => typeof b.price === "number");
            const affordable = pricedBooks
                .filter((b) => b.price <= 100000)
                .sort((a, b) => a.price - b.price);
            const chosen = affordable.length > 0 ? affordable : pricedBooks.sort((a, b) => a.price - b.price);

            if (chosen.length > 0) {
                return `Dưới đây là các đầu sách có mức giá vừa tiền trên trang:\n\n${chosen.map(formatBookCard).join("\n\n")}`;
            }
        }

        // Thời gian giao hàng dự kiến
        if (/(may ngay|bao nhieu ngay|thoi gian giao|giao mat bao lau|bao lau thi nhan)/.test(qNorm)) {
            return `Thời gian giao hàng phụ thuộc vào khu vực nhận và đơn vị vận chuyển. Nếu cần kiểm tra tiến độ cụ thể cho đơn của mình, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nhé.`;
        }

        // Đặt sách theo yêu cầu / tìm sách không có trên web
        if (/(dat sach theo yeu cau|nhap theo yeu cau|tim sach khong co|khong thay sach)/.test(qNorm)) {
            return `Nếu bạn đang cần tìm hoặc đặt thêm đầu sách chưa có trên danh mục, bạn đọc vui lòng điền thông tin đầu sách rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để cửa hàng hỗ trợ nhé.`;
        }

        // Hỏi về tài khoản / đăng nhập / quên mật khẩu / giỏ hàng lỗi
        if (/(dang nhap|dang ky|tai khoan|mat khau|gio hang bi loi|khong them duoc)/.test(qNorm)) {
            return `Nếu gặp vướng mắc về tài khoản hoặc thao tác đặt hàng trên website ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} để được hỗ trợ kịp thời nhé.`;
        }

        // Bổ sung 20 câu hỏi khác
        // 1. Đã đặt hàng nhưng không thấy email/tin nhắn xác nhận
        if (/(khong thay xac nhan|chua nhan xac nhan|khong thay mail|khong thay email|quen ma don|mat ma don)/.test(qNorm)) {
            return `Nếu bạn đã đặt hàng nhưng chưa thấy xác nhận hoặc cần hỗ trợ tìm lại thông tin đơn, bạn đọc vui lòng kiểm tra hộp thư rác (Spam) hoặc điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để cửa hàng hỗ trợ nhé.`;
        }

        // 2. Đã đặt xong nhưng muốn đổi phương thức thanh toán / ghi chú
        if (/(doi thanh toan|chuyen khoan sau|them ghi chu|ghi chu don|nhac shop|luu y don)/.test(qNorm)) {
            return `Nếu sau khi đặt hàng bạn muốn điều chỉnh ghi chú hoặc trao đổi thêm về thanh toán, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} sớm nhất có thể để cửa hàng hỗ trợ nhé.`;
        }

        // 3. Giao thiếu sách / giao nhầm cuốn / thiếu quà tặng kèm
        if (/(giao thieu|thieu sach|thieu cuon|thieu qua|nham cuon|sai sach)/.test(qNorm)) {
            return `Nếu đơn hàng của bạn bị giao thiếu sách, nhầm cuốn hoặc phát sinh thiếu sót, bạn đọc vui lòng giữ nguyên tình trạng sản phẩm và điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để cửa hàng kiểm tra và xử lý nhé.`;
        }

        // 4. Làm theo hướng dẫn trên web nhưng không đặt được / bị lỗi thao tác
        if (/(khong dat duoc|khong thanh toan duoc|loi web|bi loi|khong bam duoc|khong gui duoc)/.test(qNorm)) {
            return `Nếu bạn đã thao tác theo hướng dẫn trên website nhưng gặp lỗi hoặc không hoàn tất được, bạn đọc vui lòng thử tải lại trang hoặc điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ nhé.`;
        }

        // 5. Hỏi cách tìm sách / lọc sách / xem chi tiết trên web
        if (/(cach tim|tim kiem sao|loc sach sao|xem o dau|vao dau xem|tim o dau)/.test(qNorm)) {
            return `Bạn có thể tra cứu trực tiếp theo tên sách, thể loại hoặc mức giá ngay tại đây, hoặc duyệt danh mục trên website ${STORE_DATA.brandName}. Nếu vẫn chưa tìm thấy thông tin cần thiết, bạn đọc có thể gửi phản hồi ở ${STORE_DATA.contactPage} nhé.`;
        }

        // 6. Đặt sách số lượng lớn / mua sỉ / tặng trường học, cơ quan
        if (/(so luong lon|mua si|gia si|chiet khau|tang truong|cong ty|co quan|lam su kien)/.test(qNorm)) {
            return `Với nhu cầu đặt sách số lượng lớn, mua sỉ hoặc đặt cho đơn vị/sự kiện, bạn đọc vui lòng điền thông tin số lượng và đầu sách rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ chi tiết nhé.`;
        }

        // 7. Hỏi về hóa đơn / chứng từ mua hàng
        if (/(hoa don|vat|xuat hoa don|bien lai|chung tu)/.test(qNorm)) {
            return `Thông tin hỗ trợ về hóa đơn hoặc chứng từ mua hàng tại ${STORE_DATA.brandName} được tiếp nhận qua ${STORE_DATA.contactPage} của website. Bạn đọc vui lòng điền thông tin để cửa hàng hỗ trợ thêm nhé.`;
        }

        // 8. Hỏi về bọc sách / gói quà / đóng gói
        if (/(boc sach|goi qua|dong goi|chong soc|hop qua)/.test(qNorm)) {
            return `Các yêu cầu hỗ trợ riêng về đóng gói hoặc lưu ý cho đơn hàng tại ${STORE_DATA.brandName} bạn đọc có thể điền thông tin và gửi phản hồi ở ${STORE_DATA.contactPage} của website để cửa hàng kiểm tra hỗ trợ nhé.`;
        }

        // 9. Hỏi về kiểm tra hàng trước khi nhận / đồng kiểm
        if (/(dong kiem|kiem tra hang|mo hang xem|xem hang truoc)/.test(qNorm)) {
            return `Quy định và hỗ trợ kiểm tra khi nhận hàng phụ thuộc vào đơn vị vận chuyển và thông tin đơn hàng. Bạn đọc có thể điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nếu cần tư vấn thêm nhé.`;
        }

        // 10. Đã gửi phản hồi/liên hệ rồi thì bao lâu có phản hồi
        if (/(bao lau phan hoi|khi nao phan hoi|da gui lien he|da gui phan hoi|cho phan hoi)/.test(qNorm)) {
            return `Sau khi bạn đọc điền thông tin và gửi phản hồi ở ${STORE_DATA.contactPage}, ${STORE_DATA.brandName} sẽ tiếp nhận và phản hồi trong thời gian sớm nhất có thể nhé.`;
        }

        // 11. Thời gian giao hàng dự kiến
        if (/(may ngay|bao nhieu ngay|thoi gian giao|giao mat bao lau|bao lau thi nhan)/.test(qNorm)) {
            return `Thời gian giao hàng phụ thuộc vào khu vực nhận và đơn vị vận chuyển. Nếu cần kiểm tra tiến độ cụ thể cho đơn của mình, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nhé.`;
        }

        // 12. Phí vận chuyển / freeship
        if (/(phi ship|phi giao hang|tien ship|freeship|mien phi van chuyen|bao nhieu tien ship)/.test(qNorm)) {
            return `Phí vận chuyển và các chương trình ưu đãi giao hàng (nếu có) phụ thuộc vào khu vực giao nhận và thông tin đơn hàng. Bạn đọc có thể kiểm tra khi đặt hoặc gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ thêm nhé.`;
        }

        // 13. Phạm vi giao hàng (tỉnh xa / toàn quốc / giao nhanh)
        if (/(giao toan quoc|giao tinh|tinh xa|giao hoa toc|giao nhanh|giao o dau)/.test(qNorm)) {
            return `Nếu bạn cần tư vấn thêm về khu vực giao nhận hoặc hỗ trợ đặc biệt cho đơn hàng, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nhé.`;
        }

        // 14. Đặt sách theo yêu cầu / tìm sách không có trên danh mục
        if (/(dat sach theo yeu cau|nhap theo yeu cau|tim sach khong co|khong thay sach|sach hiem|tai ban)/.test(qNorm)) {
            return `Nếu bạn đang cần tìm hoặc đặt thêm đầu sách chưa có trên danh mục, bạn đọc vui lòng điền thông tin đầu sách rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để cửa hàng hỗ trợ nhé.`;
        }

        // 15. Hỏi về tài khoản / đăng nhập / quên mật khẩu / giỏ hàng lỗi
        if (/(dang nhap|dang ky|tai khoan|mat khau|gio hang bi loi|khong them duoc|mat gio hang)/.test(qNorm)) {
            return `Nếu gặp vướng mắc về tài khoản hoặc thao tác đặt hàng trên website ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} để được hỗ trợ kịp thời nhé.`;
        }

        // 16. Hỏi về tình trạng bản in / tái bản / bìa cứng hay bìa mềm
        if (/(bia cung|bia mem|tai ban lan|nam xuat ban|nha xuat ban|nxb)/.test(qNorm)) {
            return `Thông tin chi tiết về ấn bản của từng đầu sách được cập nhật theo từng sản phẩm. Nếu cần xác nhận kỹ hơn trước khi đặt, bạn đọc vui lòng điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} nhé.`;
        }

        // 17. Hỏi về hoàn tiền sau đổi/trả hoặc hủy đơn
        if (/(bao lau hoan tien|khi nao hoan tien|chua nhan tien|hoan tien vao dau)/.test(qNorm)) {
            return `Các trường hợp hỗ trợ đổi trả hoặc xử lý hoàn tiền liên quan đến đơn hàng tại ${STORE_DATA.brandName} sẽ được tiếp nhận và giải quyết qua ${STORE_DATA.contactPage} của website. Bạn đọc vui lòng điền thông tin để được hỗ trợ nhé.`;
        }

        // 18. Hỏi về chính sách tích điểm / khách hàng thân thiết / thẻ thành viên
        if (/(tich diem|diem thuong|khach hang than thiet|thanh vien|vip)/.test(qNorm)) {
            return `Thông tin về các chương trình ưu đãi và hỗ trợ khách hàng tại ${STORE_DATA.brandName} được cập nhật trên website. Nếu cần hỗ trợ thêm, bạn đọc vui lòng điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} nhé.`;
        }

        // 19. Yêu cầu gặp nhân viên / tư vấn viên trực tiếp
        if (/(gap nhan vien|tu van vien|nguoi that|ho tro truc tiep|noi chuyen voi shop|admin)/.test(qNorm)) {
            return `Trợ lý hỗ trợ giải đáp nhanh các thông tin và chính sách cơ bản trên website. Để được nhân viên ${STORE_DATA.brandName} hỗ trợ trực tiếp và chi tiết hơn, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} nhé.`;
        }

        // 20. Hỏi về độ tuổi / trình độ phù hợp của sách
        if (/(do tuoi|may tuoi|cho be may tuoi|trinh do nao|nguoi moi bat dau|co ban hay nang cao)/.test(qNorm)) {
            return `Bạn có thể xem phần tóm tắt của từng đầu sách để chọn lựa phù hợp, hoặc gửi yêu cầu tư vấn chi tiết hơn qua ${STORE_DATA.contactPage} của website ${STORE_DATA.brandName} để được hỗ trợ thêm nhé.`;
        }

        // Câu hỏi phát sinh ngoài luồng thường gặp
        if (/(bao mat|thong tin ca nhan|ro ri|quyen rieng tu|du lieu khach hang)/.test(qNorm)) {
            return `Thông tin liên hệ và hỗ trợ của khách hàng tại ${STORE_DATA.brandName} được dùng để phục vụ tư vấn và xử lý yêu cầu trên website. Nếu cần hỗ trợ thêm, bạn đọc vui lòng gửi phản hồi ở ${STORE_DATA.contactPage} nhé.`;
        }
        if (/(dieu khoan|quy dinh|su dung web|chinh sach web)/.test(qNorm)) {
            return `Bạn đọc có thể tham khảo các thông tin và chính sách trên website ${STORE_DATA.brandName}, hoặc điền thông tin gửi phản hồi ở ${STORE_DATA.contactPage} nếu cần giải đáp thêm nhé.`;
        }
        if (/(fanpage|facebook|fb|instagram|ig|tiktok|youtube|mang xa hoi|kenh khac)/.test(qNorm)) {
            return `Các kênh thông tin và hỗ trợ của ${STORE_DATA.brandName} được cập nhật trên website. Bạn đọc có thể điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để kết nối và được hỗ trợ nhé.`;
        }
        if (/(ung dung|app|tai app|tren dien thoai|ios|android)/.test(qNorm)) {
            return `Hiện tại bạn đọc có thể duyệt sách, đặt hàng và gửi phản hồi trực tiếp trên website của ${STORE_DATA.brandName} ở cả điện thoại và máy tính nhé.`;
        }
        if (/(tuyen dung|viec lam|cong tac vien|ctv|thuc tap|nop cv|ung tuyen)/.test(qNorm)) {
            return `Nếu bạn quan tâm đến thông tin tuyển dụng hoặc hợp tác cùng ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để cửa hàng tiếp nhận nhé.`;
        }
        if (/(hop tac|ky gui|gui sach|doi tac|lien ket|quang cao|tai tro)/.test(qNorm)) {
            return `Với các đề xuất hợp tác, ký gửi sách hoặc hỗ trợ liên kết cùng ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin chi tiết và gửi phản hồi ở ${STORE_DATA.contactPage} của website nhé.`;
        }
        if (/(loi anh|khong hien anh|sai gia|nham gia|sai thong tin|hien thi sai)/.test(qNorm)) {
            return `Nếu bạn thấy thông tin hiển thị trên website ${STORE_DATA.brandName} có sai sót hoặc lỗi giao diện, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} để cửa hàng kiểm tra và cập nhật nhé.`;
        }
        if (/(so dien thoai|sdt|dien thoai|email|gmail|thu dien tu|ket noi shop)/.test(qNorm)) {
            return `Để gửi yêu cầu hoặc liên hệ hỗ trợ với ${STORE_DATA.brandName}, bạn đọc vui lòng điền thông tin rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website để được phản hồi sớm nhất nhé.`;
        }
        if (/(gop y|phan nan|khong hai long|te qua|cham qua|thac mac)/.test(qNorm)) {
            return `${STORE_DATA.brandName} luôn lắng nghe mọi góp ý để cải thiện trải nghiệm. Bạn đọc vui lòng điền thông tin chi tiết rồi gửi phản hồi ở ${STORE_DATA.contactPage} của website nhé.`;
        }
        // 17. Tra cứu tên sách cụ thể
        const matchedBooks = searchBooks(question);
        if (matchedBooks.length > 0) {
            const list = matchedBooks.slice(0, 5).map(formatBookCard).join("\n\n");
            return `Dưới đây là các đầu sách trên trang liên quan:\n\n${list}`;
        }

        // 18. Gợi ý chung
        if (/(goi y|tu van|sach hay|doc gi)/.test(qNorm)) {
            return formatFullCatalog(allBooks);
        }

        // 19. Chào hỏi
        if (/^(chao|hello|hi|xin chao)\b/.test(qNorm)) {
            return `Xin chào! Tôi là trợ lý ảo của ${STORE_DATA.brandName}. Tôi có thể hỗ trợ tra cứu sách, mức giá, cách đặt hàng, chính sách đổi trả - bảo hành và thông tin cửa hàng.`;
        }

        // 20. Hỏi tựa sách cửa hàng chưa có
        if (isMissingBookQuery(qNorm)) {
            return missingBookReply();
        }

        // 21. Các câu hỏi ngoài lề khác
        return generalOutOfScopeReply();
    }

    function buildGeminiSystemInstruction() {
        const bookLines = getAllBooks()
            .map((b) => {
                const info = [
                    b.author ? `Tác giả: ${b.author}` : "",
                    b.category ? `Thể loại: ${b.category}` : "",
                    b.price !== null ? `Giá: ${formatPrice(b.price)}` : "",
                    b.badge ? `Nhãn: ${b.badge}` : "",
                    b.summary ? `Tóm tắt: ${b.summary}` : ""
                ]
                    .filter(Boolean)
                    .join(", ");
                return `- ${b.title}${info ? ` (${info})` : ""}`;
            })
            .join("\n");

        return `
Bạn là trợ lý tư vấn chính thức của ${STORE_DATA.brandName}.
Thông tin cửa hàng:
- Địa chỉ: ${STORE_DATA.address}
${STORE_DATA.openingHours ? `- Giờ mở cửa: ${STORE_DATA.openingHours}` : ""}
${STORE_DATA.paymentAndShipping ? `- Thanh toán & giao hàng: ${STORE_DATA.paymentAndShipping}` : ""}
- Đặt hàng: ${STORE_DATA.orderSteps.join(" ")}
- Đổi trả: ${STORE_DATA.returnPolicy}
- Bảo hành: ${STORE_DATA.warrantyPolicy}
- Trang khuyến mãi: ${STORE_DATA.promoPage} trên website.
- Trang liên hệ: ${STORE_DATA.contactPage} trên website.

Danh mục sách:
${bookLines}

Quy tắc:
1. Trả lời rõ ràng, lịch sự, đúng trọng tâm, viết tiếng Việt chuẩn chính tả (luôn viết đúng "Người", không viết "Ngươi").
2. Khi người dùng cảm ơn, hãy cảm ơn lại và mong lần sau quý khách vẫn mua hàng / ủng hộ Hanami Bookstore.
3. Khi hỏi đổi sách, trả lời rõ chính sách đổi trả (7 ngày nếu giao nhầm, lỗi in ấn, hư hỏng vận chuyển; sách còn nguyên vẹn) và gợi ý gửi phản hồi ở trang Liên hệ nếu cần hỗ trợ.
4. Khi hỏi hàng về đến đâu rồi / tiến độ đơn hàng, nêu rõ chưa tra cứu trực tiếp trên chat và hướng dẫn điền thông tin gửi phản hồi ở trang Liên hệ.
5. Khi hỏi khi nào hàng mới về, nêu rõ chưa có lịch cố định trên hệ thống và gợi ý theo dõi website hoặc gửi phản hồi ở trang Liên hệ.
6. Khi hỏi theo thể loại, chỉ liệt kê đúng sách thuộc thể loại đó; nếu chưa có thì báo rõ chưa cập nhật.
7. Khi được hỏi về danh mục sách, liệt kê đầy đủ toàn bộ đầu sách có trong dữ liệu, phân nhóm theo thể loại.
8. Khi hỏi về khuyến mãi, ưu đãi hoặc giảm giá/giảm %, hướng dẫn vào trang Khuyến mãi trên website của Hanami Bookstore.
9. Khi hỏi tựa sách cửa hàng không có trong danh mục, trả lời: "Hiện Hanami Bookstore chưa cập nhật đầu sách này."
10. Với các câu hỏi ngoài lề khác, trả lời rằng bạn đọc có thể điền thông tin rồi gửi phản hồi ở trang Liên hệ của website.
`.trim();
    }

    async function askGemini(question) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
        const response = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                system_instruction: { parts: [{ text: buildGeminiSystemInstruction() }] },
                contents: [{ role: "user", parts: [{ text: question }] }]
            })
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data?.error?.message || `HTTP ${response.status}`);
        }
        const replyText = (data?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
        return replyText ? fixSpelling(replyText) : generateLocalReply(question);
    }

    // =========================================================================
    // GIAO DIỆN NỔI BẬT, BẮT ÁNH NHÌN
    // =========================================================================
    const styleEl = document.createElement("style");
    styleEl.id = "hanamiCbStyle";
    styleEl.textContent = `
        @keyframes hcbFloat {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-4px); }
        }
        @keyframes hcbPulseRing {
            0% {
                box-shadow: 0 0 0 0 rgba(224, 146, 68, 0.65), 0 10px 24px rgba(58, 34, 18, 0.36);
            }
            70% {
                box-shadow: 0 0 0 14px rgba(224, 146, 68, 0), 0 12px 28px rgba(58, 34, 18, 0.42);
            }
            100% {
                box-shadow: 0 0 0 0 rgba(224, 146, 68, 0), 0 10px 24px rgba(58, 34, 18, 0.36);
            }
        }
        @keyframes hcbSpark {
            0%, 100% { transform: scale(1) rotate(0deg); }
            50% { transform: scale(1.25) rotate(15deg); }
        }
        @keyframes hcbOpen {
            from { opacity: 0; transform: translateY(10px) scale(0.96); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes hcbBounce {
            0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
            40% { transform: scale(1); opacity: 1; }
        }

        #hanamiCbRoot {
            position: fixed;
            right: 24px;
            bottom: 92px;
            z-index: 99999;
            font-family: 'Be Vietnam Pro', sans-serif;
        }

        #hanamiCbToggle {
            position: relative;
            width: 62px;
            height: 62px;
            border-radius: 50%;
            padding: 0;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 1px;
            background: linear-gradient(145deg, #965A2E 0%, #633719 58%, #3F210E 100%);
            color: #FFF9F2;
            border: 2px solid rgba(255, 236, 209, 0.7);
            cursor: pointer;
            animation: hcbPulseRing 2.6s infinite, hcbFloat 3.4s ease-in-out infinite;
            transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease;
        }

        #hanamiCbToggle:hover {
            transform: translateY(-4px) scale(1.07);
            filter: brightness(1.08);
        }

        #hanamiCbToggle:active {
            transform: scale(0.96);
        }

        .hcb-btn-spark {
            font-size: 13px;
            line-height: 1;
            color: #FFD599;
            animation: hcbSpark 2s ease-in-out infinite;
        }

        .hcb-btn-label {
            font-size: 13px;
            font-weight: 800;
            letter-spacing: 0.5px;
            line-height: 1.1;
            color: #FFFDF9;
        }

        .hcb-online-badge {
            position: absolute;
            top: 2px;
            right: 2px;
            width: 13px;
            height: 13px;
            border-radius: 50%;
            background: #38E57C;
            border: 2px solid #FFF9F2;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
        }

        #hanamiCbPanel {
            display: none;
            position: fixed;
            right: 24px;
            bottom: 164px;
            width: 364px;
            max-width: calc(100vw - 32px);
            height: 478px;
            max-height: calc(100vh - 124px);
            background: #FFFFFF;
            border: 1.5px solid #D9BE9F;
            border-radius: 18px;
            box-shadow: 0 20px 44px rgba(58, 34, 18, 0.28);
            flex-direction: column;
            overflow: hidden;
        }
        #hanamiCbPanel.open {
            display: flex;
            animation: hcbOpen 0.2s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .hcb-header {
            background: linear-gradient(135deg, #633D22 0%, #3E2413 100%);
            color: #FFF9F2;
            padding: 13px 16px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .hcb-header-left {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .hcb-logo {
            width: 35px;
            height: 35px;
            border-radius: 50%;
            background: #FFF8EE;
            color: #4B2B15;
            display: grid;
            place-items: center;
            font-weight: 800;
            font-size: 0.92rem;
            flex-shrink: 0;
        }
        .hcb-title {
            margin: 0;
            font-size: 0.95rem;
            font-weight: 700;
        }
        .hcb-subtitle {
            margin: 2px 0 0;
            font-size: 0.74rem;
            opacity: 0.9;
        }
        #hcbClose {
            background: rgba(255, 255, 255, 0.14);
            border: none;
            color: #FFF9F2;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            font-size: 1.15rem;
            cursor: pointer;
        }
        #hcbClose:hover {
            background: rgba(255, 255, 255, 0.25);
        }
        #hcbMessages {
            flex: 1;
            padding: 14px;
            overflow-y: auto;
            background: #FAF6F0;
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .hcb-msg {
            max-width: 88%;
            padding: 10px 13px;
            border-radius: 14px;
            font-size: 0.86rem;
            line-height: 1.52;
            white-space: pre-line;
            word-wrap: break-word;
        }
        .hcb-msg.bot {
            align-self: flex-start;
            background: #FFFFFF;
            color: #4A3222;
            border: 1px solid #E4D5C5;
            border-bottom-left-radius: 4px;
        }
        .hcb-msg.user {
            align-self: flex-end;
            background: linear-gradient(135deg, #9B643B 0%, #744726 100%);
            color: #FFFFFF;
            border-bottom-right-radius: 4px;
        }
        .hcb-typing {
            display: inline-flex;
            gap: 4px;
            padding: 10px 14px;
        }
        .hcb-typing span {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #8B5E3C;
            animation: hcbBounce 1.2s infinite;
        }
        .hcb-typing span:nth-child(2) { animation-delay: 0.2s; }
        .hcb-typing span:nth-child(3) { animation-delay: 0.4s; }
        .hcb-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            padding: 8px 12px;
            background: #FAF6F0;
            border-top: 1px solid #EFE4D8;
        }
        .hcb-chip {
            background: #FFFFFF;
            color: #4A3222;
            border: 1px solid #D8C3AE;
            border-radius: 999px;
            padding: 5px 10px;
            font-size: 0.76rem;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.15s ease;
        }
        .hcb-chip:hover {
            background: #8B5E3C;
            color: #FFFFFF;
            border-color: #8B5E3C;
        }
        #hcbForm {
            display: flex;
            gap: 8px;
            padding: 10px 12px;
            border-top: 1px solid #E4D5C5;
            background: #FFFFFF;
        }
        #hcbInput {
            flex: 1;
            border: 1px solid #D9C4AE;
            border-radius: 10px;
            padding: 8px 11px;
            font-size: 0.88rem;
            font-family: inherit;
            color: #4A3222;
            outline: none;
        }
        #hcbInput:focus {
            border-color: #8B5E3C;
            box-shadow: 0 0 0 3px rgba(139, 94, 60, 0.15);
        }
        #hcbSend {
            background: #8B5E3C;
            color: #FFFFFF;
            border: none;
            border-radius: 10px;
            padding: 0 15px;
            font-size: 0.88rem;
            font-weight: 600;
            cursor: pointer;
        }
        #hcbSend:hover {
            background: #71492C;
        }
    `;
    document.head.appendChild(styleEl);

    const rootEl = document.createElement("div");
    rootEl.id = "hanamiCbRoot";
    rootEl.innerHTML = `
        <button type="button" id="hanamiCbToggle" aria-expanded="false" aria-label="Mở trợ lý Hanami Bookstore" title="Trợ lý Hanami Bookstore">
            <span class="hcb-online-badge"></span>
            <span class="hcb-btn-spark">✦</span>
            <span class="hcb-btn-label">AI</span>
        </button>
        <div id="hanamiCbPanel" role="dialog" aria-label="Trợ lý Hanami Bookstore">
            <div class="hcb-header">
                <div class="hcb-header-left">
                    <div class="hcb-logo">H</div>
                    <div>
                        <p class="hcb-title">Trợ lý ${STORE_DATA.brandName}</p>
                        <p class="hcb-subtitle">Tư vấn sách, đơn hàng & chính sách</p>
                    </div>
                </div>
                <button type="button" id="hcbClose" aria-label="Đóng">&times;</button>
            </div>
            <div id="hcbMessages"></div>
            <div class="hcb-chips">
                <button type="button" class="hcb-chip">Danh mục sách</button>
                <button type="button" class="hcb-chip">Cách đặt hàng</button>
                <button type="button" class="hcb-chip">Đổi trả & bảo hành</button>
                <button type="button" class="hcb-chip">Địa chỉ & liên hệ</button>
            </div>
            <form id="hcbForm">
                <input type="text" id="hcbInput" placeholder="Nhập tên sách hoặc câu hỏi..." autocomplete="off" required />
                <button type="submit" id="hcbSend">Gửi</button>
            </form>
        </div>
    `;
    document.body.appendChild(rootEl);

    const toggleBtn = document.getElementById("hanamiCbToggle");
    const panel = document.getElementById("hanamiCbPanel");
    const closeBtn = document.getElementById("hcbClose");
    const form = document.getElementById("hcbForm");
    const input = document.getElementById("hcbInput");
    const messagesEl = document.getElementById("hcbMessages");

    function appendMessage(role, text) {
        const msg = document.createElement("div");
        msg.className = `hcb-msg ${role}`;
        msg.textContent = text;
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return msg;
    }

    function appendTyping() {
        const typing = document.createElement("div");
        typing.className = "hcb-msg bot hcb-typing";
        typing.innerHTML = "<span></span><span></span><span></span>";
        messagesEl.appendChild(typing);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        return typing;
    }

    async function handleUserMessage(rawText) {
        const text = rawText.trim();
        if (!text) return;

        appendMessage("user", text);

        if (/^\/key\s+AIza[A-Za-z0-9_-]{20,}/i.test(text)) {
            const key = text.replace(/^\/key\s+/i, "");
            GEMINI_API_KEY = key;
            localStorage.setItem("hanami_gemini_key", key);
            appendMessage("bot", "Đã lưu Gemini API key. Từ câu hỏi tiếp theo trợ lý sẽ dùng Gemini AI.");
            return;
        }

        const typing = appendTyping();
        try {
            const answer = GEMINI_API_KEY
                ? await askGemini(text)
                : await new Promise((resolve) => setTimeout(() => resolve(generateLocalReply(text)), 220));
            typing.remove();
            appendMessage("bot", answer);
        } catch {
            typing.remove();
            appendMessage("bot", generateLocalReply(text));
        }
    }

    toggleBtn.addEventListener("click", () => {
        const nextState = !panel.classList.contains("open");
        panel.classList.toggle("open", nextState);
        toggleBtn.setAttribute("aria-expanded", String(nextState));
        if (nextState) input.focus();
    });

    closeBtn.addEventListener("click", () => {
        panel.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
    });

    document.querySelectorAll(".hcb-chip").forEach((chip) => {
        chip.addEventListener("click", () => handleUserMessage(chip.textContent));
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        handleUserMessage(text);
    });

    appendMessage(
        "bot",
        `Xin chào! Tôi là trợ lý ảo của ${STORE_DATA.brandName}. Bạn cần tra cứu sách, mức giá, cách đặt hàng, chính sách đổi trả - bảo hành hay thông tin cửa hàng?`
    );
})();
