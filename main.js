// 1. DANH SÁCH SẢN PHẨM
const products = [
    {
        id: 1,
        name: "Tai nghe Bluetooth TWS",
        price: 320000,
        image: "https://picsum.photos/seed/mp19-tws/1200/800",
        description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
    },
    {
        id: 2,
        name: "Bàn phím cơ 87 phím",
        price: 790000,
        image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
        description: "Switch blue, led trắng, gõ sướng tay.",
    },
];

const STORAGE_KEY = "cart";

let cart = [];

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function loadCart() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
        cart = JSON.parse(data);
    }
}

function clearCart() {
    const ok = confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?");
    if (!ok) return;

    cart = [];
    saveCart();   
    renderCart();
}

function formatVND(amount) {
    const safe = Number.isFinite(amount) ? amount : 0;
    return new Intl.NumberFormat("vi-VN").format(safe) + " VNĐ";
}

// 3. HIỂN THỊ SẢN PHẨM
function renderProducts() {
    const el = document.getElementById("products-grid");


    el.innerHTML = products.map(p => `
        <article class="card">
          <img class="card-img" src="${p.image}">
          <div class="card-body">
            <h3 class="card-title">${p.name}</h3>
            <p>${p.description}</p>
            <div class="card-footer">
              <div class="price">${formatVND(p.price)}</div>
              <button class="btn btn-primary" onclick="addToCart(${p.id})">
                Thêm vào giỏ
              </button>
            </div>
          </div>
        </article>
    `).join("");
}

// 4. THÊM VÀO GIỎ
function addToCart(id) {
    const item = cart.find(i => i.id === id);

    if (item) {
        item.qty++;
    } else {
        cart.push({ id: id, qty: 1 });
    }
    saveCart();
    renderCart();
}

// 5. HIỂN THỊ GIỎ HÀNG
function renderCart() {
    const el = document.getElementById("cart-tbody");

    if (cart.length !== 0) {
        document.getElementById("cart-empty").style.display = 'none'
        el.innerHTML = cart.map(i => {
            const p = products.find(p => p.id === i.id);

            return `
        <tr>
            <td>${p.name}</td>
            <td class="right">${p.price} đ</td>
            <td class="center">
                <div class="qty-controls">
                <button class="btn btn-icon btn-ghost" onclick="inc(${i.id})">+</button>
                ${i.qty}
                <button class="btn btn-icon btn-ghost" onclick="dec(${i.id})">-</button>
                </div>
            </td>
            <td class="right">${p.price * i.qty} đ</td>
            <td class="center">
                <button onclick="removeItem(${i.id})">Xóa</button>
            </td>
        </tr>
        `;
        }).join("");
    }



    renderStats();
}

// 6. TĂNG / GIẢM
function inc(id) {
    const item = cart.find(i => i.id === id);
    item.qty++;

    saveCart();
    renderCart();
}

function dec(id) {
    const item = cart.find(i => i.id === id);
    item.qty--;

    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }

    saveCart();
    renderCart();
}

// 7. XÓA
function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
}

// 8. TỔNG TIỀN
function renderStats() {
    const lines = cart.length;

    const qty = cart.reduce((sum, i) => sum + i.qty, 0);

    const total = cart.reduce((sum, i) => {
        const p = products.find(p => p.id === i.id);
        return sum + p.price * i.qty;
    }, 0);

    // update UI
    document.getElementById("cart-lines-badge").innerText = lines + " dòng";
    document.getElementById("cart-qty-badge").innerText = qty + " món";

    document.getElementById("stat-lines").innerText = lines;
    document.getElementById("stat-qty").innerText = qty;
    document.getElementById("stat-total").innerText = total + " đ";
}

document.getElementById("clear-cart-btn").addEventListener("click", clearCart);

// 9. CHẠY
loadCart();
renderProducts();
renderCart();