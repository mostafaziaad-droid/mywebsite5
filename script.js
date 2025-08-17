// Shopping Cart Functionality
let cart = [];
let total = 0;

// DOM Elements
const cartCount = document.getElementById('cart-count');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const closeBtn = document.querySelector('.close');

// Category Filter
const categoryBtns = document.querySelectorAll('.category-btn');
const productCards = document.querySelectorAll('.product-card');

// Add to Cart Buttons
const addToCartBtns = document.querySelectorAll('.add-to-cart');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCart();
    setupEventListeners();
});

// Event Listeners
function setupEventListeners() {
    // Add to cart buttons
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', addToCart);
    });

    // Cart icon click
    document.querySelector('.cart-icon').addEventListener('click', openCart);

    // Close modal
    closeBtn.addEventListener('click', closeCart);
    window.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            closeCart();
        }
    });

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', filterProducts);
    });

    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add to Cart Function
function addToCart(e) {
    const btn = e.target;
    const id = btn.dataset.id;
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);

    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id,
            name,
            price,
            quantity: 1
        });
    }

    updateCart();
    saveCart();
    
    // Show feedback
    btn.textContent = 'Added!';
    btn.style.background = '#27ae60';
    setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.style.background = '#e74c3c';
    }, 1000);
}

// Update Cart Display
function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);

    // Update cart items
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <br>
                $${item.price.toFixed(2)} x ${item.quantity}
            </div>
            <div>
                <button onclick="removeFromCart('${item.id}')" style="background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 3px; cursor: pointer;">Remove</button>
            </div>
        `;
        cartItems.appendChild(itemDiv);
    });
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    saveCart();
}

// Cart Modal Functions
function openCart() {
    cartModal.style.display = 'block';
}

function closeCart() {
    cartModal.style.display = 'none';
}

// Category Filter
function filterProducts(e) {
    const category = e.target.dataset.category;
    
    // Update active button
    categoryBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    
    // Filter products
    productCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// Local Storage
function saveCart() {
    localStorage.setItem('fashionCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('fashionCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Checkout
document.querySelector('.checkout-btn').addEventListener('click', function() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}`);
    cart = [];
    updateCart();
    saveCart();
    closeCart();
});

// CTA Button
document.querySelector('.cta-button').addEventListener('click', function() {
    document.querySelector('#women').scrollIntoView({
        behavior: 'smooth'
    });
});
