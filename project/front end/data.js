// ==================== DATA PRODUK LENGKAP ====================
const PRODUCTS_DATA = {
    makanan: [
        { id: 1, name: 'Basreng', emoji: '🧅', weight: '100g', price: 3000, badge: '', category: 'makanan' },
        { id: 2, name: 'Kripca', emoji: '🍘', weight: '150g', price: 4000, badge: 'Baru', category: 'makanan' },
        { id: 3, name: 'Makaroni', emoji: '🍝', weight: '200g', price: 3500, badge: '', category: 'makanan' },
        { id: 4, name: 'Mie Instan', emoji: '🍜', weight: '85g', price: 3500, badge: 'Promo', category: 'makanan' },
        { id: 5, name: 'Milkita', emoji: '🍫', weight: '80g', price: 5000, badge: '', category: 'makanan' },
        { id: 6, name: 'Gerry Salut', emoji: '🍬', weight: '80g', price: 5000, badge: '', category: 'makanan' },
        { id: 7, name: 'Gopotato', emoji: '🍭', weight: '50g', price: 2000, badge: '', category: 'makanan' },
        { id: 8, name: 'Yupi Karakter', emoji: '🍡', weight: '70g', price: 2500, badge: 'Baru', category: 'makanan' },
        { id: 9, name: 'Yupo Kambur Premium', emoji: '🥜', weight: '100g', price: 6000, badge: '', category: 'makanan' },
        { id: 10, name: 'Yupo Premium', emoji: '🌰', weight: '100g', price: 6000, badge: '', category: 'makanan' },
        { id: 11, name: 'Roti Tawar', emoji: '🍞', weight: '250g', price: 8000, badge: '', category: 'makanan' },
        { id: 12, name: 'Crackers', emoji: '🫓', weight: '100g', price: 5500, badge: 'Hot', category: 'makanan' },
        { id: 13, name: 'Teh Botol', emoji: '🍵', weight: '350ml', price: 4000, badge: '', category: 'minuman' },
        { id: 14, name: 'Teh Kotak', emoji: '🧃', weight: '350ml', price: 4000, badge: '', category: 'minuman' },
        { id: 15, name: 'Air Mineral', emoji: '💧', weight: '600ml', price: 3000, badge: '', category: 'minuman' },
        { id: 16, name: 'Kopi Sachet', emoji: '☕', weight: '20g', price: 2000, badge: 'Baru', category: 'minuman' },
        { id: 17, name: 'Susu UHT', emoji: '🥛', weight: '200ml', price: 5000, badge: '', category: 'minuman' },
        { id: 18, name: 'Jus Jeruk', emoji: '🍊', weight: '250ml', price: 5500, badge: '', category: 'minuman' },
        { id: 19, name: 'Minuman Energi', emoji: '⚡', weight: '250ml', price: 6000, badge: 'Hot', category: 'minuman' },
        { id: 20, name: 'Pensil 2B', emoji: '✏️', weight: '1 pcs', price: 2000, badge: '', category: 'kantor' },
        { id: 21, name: 'Bolpen Hitam', emoji: '🖊️', weight: '1 pcs', price: 3000, badge: '', category: 'kantor' },
        { id: 22, name: 'Penggaris', emoji: '📏', weight: '1 pcs', price: 5000, badge: '', category: 'kantor' },
        { id: 23, name: 'Buku Tulis', emoji: '📓', weight: '1 bk', price: 7000, badge: 'Baru', category: 'kantor' },
        { id: 24, name: 'Klip Kertas', emoji: '📎', weight: '1 box', price: 4000, badge: '', category: 'kantor' },
        { id: 25, name: 'Tip-Ex', emoji: '🖌️', weight: '1 pcs', price: 5000, badge: '', category: 'kantor' },
        { id: 26, name: 'Stabilo', emoji: '🟡', weight: '1 pcs', price: 6000, badge: '', category: 'kantor' },
        { id: 27, name: 'Amplop', emoji: '✉️', weight: '10 pcs', price: 4500, badge: '', category: 'kantor' },
        { id: 28, name: 'Garam Dapur', emoji: '🧂', weight: '250g', price: 3000, badge: '', category: 'dapur' },
        { id: 29, name: 'Minyak Goreng', emoji: '🫙', weight: '500ml', price: 9000, badge: '', category: 'dapur' },
        { id: 30, name: 'Tepung Terigu', emoji: '🌾', weight: '500g', price: 7000, badge: '', category: 'dapur' },
        { id: 31, name: 'Kecap Manis', emoji: '🍶', weight: '135ml', price: 6000, badge: 'Promo', category: 'dapur' },
        { id: 32, name: 'Saos Sambal', emoji: '🌶️', weight: '135ml', price: 6000, badge: '', category: 'dapur' },
        { id: 33, name: 'Gula Pasir', emoji: '🍬', weight: '500g', price: 8000, badge: '', category: 'dapur' },
        { id: 34, name: 'Bumbu Racik', emoji: '🧄', weight: '15g', price: 2000, badge: 'Baru', category: 'dapur' },
        { id: 35, name: 'Santan Instan', emoji: '🥥', weight: '65ml', price: 3500, badge: '', category: 'dapur' }
    ]
};

const ALL_PRODUCTS = PRODUCTS_DATA.makanan;

function formatRupiah(n) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

function getCart() {
    return JSON.parse(localStorage.getItem('kopmaCart')) || {};
}

function saveCart(cart) {
    localStorage.setItem('kopmaCart', JSON.stringify(cart));
}

function updateCartBadge() {
    const cart = getCart();
    const total = Object.values(cart).reduce((a, b) => a + b, 0);
    const badges = document.querySelectorAll('#cartBadge');
    badges.forEach(badge => {
        if (badge) badge.textContent = total;
    });
}

function addToCart(productId) {
    const cart = getCart();
    cart[productId] = (cart[productId] || 0) + 1;
    saveCart(cart);
    updateCartBadge();
    return cart[productId];
}

function removeFromCart(productId) {
    const cart = getCart();
    delete cart[productId];
    saveCart(cart);
    updateCartBadge();
}

function changeQuantity(productId, delta) {
    const cart = getCart();
    const newQty = (cart[productId] || 0) + delta;
    if (newQty <= 0) {
        delete cart[productId];
    } else {
        cart[productId] = newQty;
    }
    saveCart(cart);
    updateCartBadge();
    return cart[productId] || 0;
}

function clearCart() {
    localStorage.setItem('kopmaCart', JSON.stringify({}));
    updateCartBadge();
}