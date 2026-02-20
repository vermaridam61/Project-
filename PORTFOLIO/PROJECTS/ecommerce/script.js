// 1. Product Data (15 Gadgets in INR)
const products = [
    { id: 1, name: " Headphones", price: 249, img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500" },
    { id: 2, name: "Apple Watch ", price: 2900, img: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=500" },
    { id: 3, name: "Mechanical Keyboard", price: 890, img: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500" },
    { id: 4, name: "Pro Mouse", price: 4990, img: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500" },
    { id: 5, name: "Aluminum Laptop Stand", price: 1129, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
    { id: 6, name: "UltraWide Monitor 34\"", price: 4500, img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500" },
    { id: 7, name: "4K Webcam", price: 1250, img: "https://images.unsplash.com/photo-1612831661881-dd0845367cd6?w=500" },
    { id: 8, name: "iPad ", price: 790, img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500" },
    { id: 9, name: " Speaker", price: 910, img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500" },
    { id: 10, name: "Blue Yeti Microphone", price: 2900, img: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500" },
    { id: 11, name: "1TB SSD", price: 850, img: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500" },
    { id: 12, name: "16GB RAM", price: 650, img: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=500" },
    { id: 13, name: "65W Fast Charger", price: 250, img: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500" },
    { id: 14, name: "Power Bank 20000mAh", price: 199, img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500" },
    { id: 15, name: "Apple AirPods Pro", price: 2490, img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500" }
];

// 2. Initialize Cart
let cart = JSON.parse(localStorage.getItem('shopCart')) || [];

// 3. Format Currency
function formatPrice(price) {
    return '₹' + price.toLocaleString('en-IN');
}

// 4. Render Shop Products
function renderShop() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="price">${formatPrice(product.price)}</span>
            <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// 5. Render Featured (Home Page)
function renderFeatured() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const featured = products.slice(0, 4);
    grid.innerHTML = featured.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="price">${formatPrice(product.price)}</span>
            <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        </div>
    `).join('');
}

// 6. Add to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCart();
    alert(`${product.name} added to cart!`);
}

// 7. Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    renderCart();
}

// 8. Update Cart Data
function updateCart() {
    localStorage.setItem('shopCart', JSON.stringify(cart));
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count');
    if (badge) badge.innerText = count;
}

// 9. Render Cart Page
function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = "<p style='text-align:center; padding:20px;'>Your cart is empty. <a href='shop.html' style='color:var(--primary)'>Go Shopping</a></p>";
        totalEl.innerText = "₹0";
        return;
    }

    let total = 0;
    container.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <div style="display:flex; align-items:center; gap:15px;">
                    <img src="${item.img}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p style="color:var(--text-sec)">${formatPrice(item.price)} x ${item.qty}</p>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    }).join('');
    totalEl.innerText = formatPrice(total);
}

// 10. Checkout
function checkout() {
    if(cart.length > 0) {
        alert("Thank you for your order! This is a demo.");
        cart = [];
        updateCart();
        renderCart();
    } else {
        alert("Cart is empty!");
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderShop();
    renderFeatured();
    renderCart();
    updateCart();
});