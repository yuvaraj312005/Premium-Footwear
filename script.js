// Product Data
const products = [
    {
        id: 1,
        name: "Nike Air Max",
        category: "sports",
        price: 8999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        rating: 5,
        description: "Premium sports shoes with air cushioning for maximum comfort and performance."
    },
    {
        id: 2,
        name: "Formal Leather Shoe",
        category: "formal",
        price: 5499,
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400",
        rating: 4,
        description: "Elegant formal leather shoes perfect for office and formal occasions."
    },
    {
        id: 3,
        name: "Casual Sneakers",
        category: "casual",
        price: 3299,
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400",
        rating: 4,
        description: "Comfortable casual sneakers for everyday wear."
    },
    {
        id: 4,
        name: "Classic Boots",
        category: "boots",
        price: 6999,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
        rating: 5,
        description: "Stylish boots for winter season."
    },
    {
        id: 5,
        name: "Running Shoes",
        category: "sports",
        price: 4599,
        image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400",
        rating: 4,
        description: "Lightweight running shoes for athletes."
    },
    {
        id: 6,
        name: "Loafers",
        category: "formal",
        price: 4299,
        image: "https://images.unsplash.com/photo-1613987876445-fcb353cd8e27?w=400",
        rating: 4,
        description: "Classic loafers for a sophisticated look."
    },
    {
        id: 7,
        name: "Canvas Shoes",
        category: "casual",
        price: 1999,
        image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400",
        rating: 3,
        description: "Lightweight canvas shoes for casual wear."
    },
    {
        id: 8,
        name: "Hiking Boots",
        category: "boots",
        price: 7999,
        image: "https://images.unsplash.com/photo-1520219306100-ec4afeeefe58?w=400",
        rating: 5,
        description: "Durable hiking boots for outdoor adventures."
    },
    {
        id: 9,
        name: "Basketball Shoes",
        category: "sports",
        price: 6299,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
        rating: 4,
        description: "Professional basketball shoes with ankle support."
    },
    {
        id: 10,
        name: "Oxford Shoes",
        category: "formal",
        price: 5999,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400",
        rating: 5,
        description: "Traditional Oxford shoes for formal events."
    },
    {
        id: 11,
        name: "Slip-on Shoes",
        category: "casual",
        price: 2499,
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=400",
        rating: 4,
        description: "Easy slip-on shoes for convenience."
    },
    {
        id: 12,
        name: "Chelsea Boots",
        category: "boots",
        price: 5499,
        image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400",
        rating: 4,
        description: "Classic Chelsea boots for men."
    }
];

// Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// User Data
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all', 'shopGrid');
    renderFeaturedProducts();
    updateCartCount();
    updateAuthButtons();
    renderCart();
});

// Render Featured Products (Home Page)
function renderFeaturedProducts() {
    const container = document.getElementById('featuredGrid');
    const featured = products.slice(0, 4);
    
    container.innerHTML = featured.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="product-rating">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</div>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="view-details" onclick="showProductDetails(${product.id})">Details</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show Page
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    
    if (pageId === 'cart') {
        renderCart();
    }
}

// Render Products
function renderProducts(filter = 'all', containerId = 'shopGrid') {
    const container = document.getElementById(containerId);
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <div class="product-rating">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</div>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                    <button class="view-details" onclick="showProductDetails(${product.id})">Details</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Also render featured products on home page
    if (containerId === 'featuredGrid') {
        const featured = products.slice(0, 4);
        document.getElementById('featuredGrid').innerHTML = featured.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3>${product.name}</h3>
                    <div class="product-rating">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</div>
                    <div class="product-price">₹${product.price.toLocaleString()}</div>
                    <div class="product-actions">
                        <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="view-details" onclick="showProductDetails(${product.id})">Details</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Filter Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
    });
});

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveCart();
    updateCartCount();
    alert(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

// Save Cart
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart Count
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = count;
}

// Render Cart
function renderCart() {
    const container = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your Cart is Empty</h2>
                <p>Add some shoes to your cart!</p>
                <button onclick="showPage('shop')">Shop Now</button>
            </div>
        `;
        document.getElementById('cartSubtotal').textContent = '₹0';
        document.getElementById('cartShipping').textContent = '₹0';
        document.getElementById('cartTotal').textContent = '₹0';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <p>₹${item.price.toLocaleString()}</p>
                <div class="quantity-controls">
                    <button onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = subtotal > 0 && subtotal < 999 ? 99 : 0;
    const total = subtotal + shipping;
    
    document.getElementById('cartSubtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
    document.getElementById('checkoutTotal').textContent = `₹${total.toLocaleString()}`;
}

// Product Details Modal
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="modal-product-info">
            <h2>${product.name}</h2>
            <span class="product-category">${product.category}</span>
            <div class="product-rating">${'★'.repeat(product.rating)}${'☆'.repeat(5-product.rating)}</div>
            <div class="product-price">₹${product.price.toLocaleString()}</div>
            <p>${product.description}</p>
            <button onclick="addToCart(${product.id}); closeModal();">Add to Cart</button>
        </div>
    `;
    
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('productModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('productModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Authentication
function updateAuthButtons() {
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (currentUser) {
        loginBtn.textContent = `Hi, ${currentUser.name}`;
        signupBtn.textContent = 'Logout';
        signupBtn.onclick = function() {
            logout();
        };
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthButtons();
        alert('Login successful!');
        showPage('home');
    } else {
        alert('Invalid email or password!');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const mobile = document.getElementById('signupMobile').value;
    const password = document.getElementById('signupPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered!');
        return;
    }
    
    const newUser = { name, email, mobile, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    updateAuthButtons();
    
    alert('Account created successfully!');
    showPage('home');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateAuthButtons();
    showPage('home');
}

// Checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    if (!currentUser) {
        alert('Please login to proceed to checkout!');
        showPage('login');
        return;
    }
    showPage('checkout');
}

function handleCheckout(event) {
    event.preventDefault();
    initiatePayment();
}

function initiatePayment() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const name = document.getElementById('deliveryName').value;
    const address = document.getElementById('deliveryAddress').value;
    const city = document.getElementById('deliveryCity').value;
    const pincode = document.getElementById('deliveryPincode').value;
    const mobile = document.getElementById('deliveryMobile').value;
    
    if (!name || !address || !city || !pincode || !mobile) {
        alert('Please fill in all delivery details!');
        return;
    }
    
    // Store order details
    const order = {
        id: Date.now(),
        items: [...cart],
        total: total,
        date: new Date().toLocaleDateString(),
        deliveryDetails: { name, address, city, pincode, mobile }
    };
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Razorpay Integration
    const options = {
        key: "rzp_test_123456789", // Replace with your Razorpay Key
        amount: total * 100, // Amount in paise
        currency: "INR",
        name: "Premier Shoes",
        description: "Order Payment",
        image: "https://cdn-icons-png.flaticon.com/512/3504/3504827.png",
        
        handler: function(response) {
            // Payment successful
            alert('Payment Successful! Payment ID: ' + response.razorpay_payment_id);
            
            // Clear cart
            cart = [];
            saveCart();
            updateCartCount();
            
            showPage('home');
        },
        
        prefill: {
            name: name,
            email: currentUser ? currentUser.email : "",
            contact: mobile
        },
        
        theme: {
            color: "#ff6b35"
        }
    };
    
    // For demo purposes, simulate payment if Razorpay is not configured
    if (typeof Razorpay === 'undefined') {
        // Demo mode - simulate successful payment
        alert('Demo Mode: Payment Simulated Successfully!');
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartCount();
        
        showPage('home');
    } else {
        const rzp = new Razorpay(options);
        rzp.open();
    }
}

// Contact Form
function submitContact(event) {
    event.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    event.target.reset();
}

