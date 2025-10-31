// Cart functionality for PlantShop
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartDisplay();
        this.bindEvents();
        this.displayCartItems();
    }

    // Load cart from localStorage
    loadCart() {
        const savedCart = localStorage.getItem('plantshop-cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('plantshop-cart', JSON.stringify(this.cart));
    }

    // Add item to cart
    addToCart(productId, productName, productPrice) {
        const existingItem = this.cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                id: productId,
                name: productName,
                price: parseFloat(productPrice),
                quantity: 1
            });
        }

        this.saveCart();
        this.updateCartDisplay();
        this.showSuccessMessage(`${productName} added to cart!`);

        // Add animation to cart count
        const cartCount = document.getElementById('cart-count');
        if (cartCount) {
            cartCount.classList.add('cart-updated');
            setTimeout(() => cartCount.classList.remove('cart-updated'), 300);
        }
    }

    // Remove item from cart
    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartDisplay();
        this.displayCartItems();
    }

    // Update item quantity
    updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.saveCart();
            this.updateCartDisplay();
            this.displayCartItems();
        }
    }

    // Clear entire cart
    clearCart() {
        if (this.cart.length === 0) return;

        if (confirm('Are you sure you want to clear your cart?')) {
            this.cart = [];
            this.saveCart();
            this.updateCartDisplay();
            this.displayCartItems();
            this.showSuccessMessage('Cart cleared successfully!');
        }
    }

    // Calculate cart total
    getCartTotal() {
        return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Get total item count
    getCartItemCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    // Update cart count display
    updateCartDisplay() {
        const cartCountElements = document.querySelectorAll('#cart-count');
        const itemCount = this.getCartItemCount();

        cartCountElements.forEach(element => {
            element.textContent = itemCount;
        });
    }

    // Display cart items on cart page
    displayCartItems() {
        const cartEmpty = document.getElementById('cart-empty');
        const cartItems = document.getElementById('cart-items');
        const cartList = document.getElementById('cart-list');
        const cartSubtotal = document.getElementById('cart-subtotal');
        const cartTotal = document.getElementById('cart-total');

        if (!cartList) return; // Not on cart page

        if (this.cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartItems.style.display = 'none';
        } else {
            cartEmpty.style.display = 'none';
            cartItems.style.display = 'block';

            // Clear existing items
            cartList.innerHTML = '';

            // Add each cart item
            this.cart.forEach(item => {
                const cartItemElement = this.createCartItemElement(item);
                cartList.appendChild(cartItemElement);
            });

            // Update totals
            const subtotal = this.getCartTotal();
            const shipping = subtotal > 0 ? 5.99 : 0;
            const total = subtotal + shipping;

            if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            if (cartTotal) cartTotal.textContent = `$${total.toFixed(2)}`;
        }
    }

    // Create cart item HTML element
    createCartItemElement(item) {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.setAttribute('data-testid', `cart-item-${item.id}`);

        cartItem.innerHTML = `
            <div class="cart-item-info">
                <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=60&h=60&fit=crop" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-name">${item.name}</div>
            </div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', ${item.quantity - 1})">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.id}', ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            <div class="cart-item-actions">
                <button class="remove-btn" onclick="cartManager.removeFromCart('${item.id}')" data-testid="remove-item-${item.id}">Remove</button>
            </div>
        `;

        return cartItem;
    }

    // Show success message
    showSuccessMessage(message) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.success-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageElement = document.createElement('div');
        messageElement.className = 'success-message';
        messageElement.textContent = message;

        // Insert at top of main content
        const main = document.querySelector('main');
        if (main) {
            main.insertBefore(messageElement, main.firstChild);

            // Remove message after 3 seconds
            setTimeout(() => {
                messageElement.remove();
            }, 3000);
        }
    }

    // Bind event listeners
    bindEvents() {
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = e.target.dataset.productId;
                const productName = e.target.dataset.productName;
                const productPrice = e.target.dataset.productPrice;

                this.addToCart(productId, productName, productPrice);
            }
        });

        // Clear cart button
        const clearCartBtn = document.getElementById('clear-cart');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', () => this.clearCart());
        }

        // Checkout button
        const checkoutBtn = document.getElementById('checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', () => this.proceedToCheckout());
        }
    }

    // Proceed to checkout (placeholder functionality)
    proceedToCheckout() {
        if (this.cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        const total = this.getCartTotal() + 5.99;
        alert(`Thank you for your order! Total: $${total.toFixed(2)}\n\nThis is a demo site. No actual payment will be processed.`);

        // Clear cart after "checkout"
        this.cart = [];
        this.saveCart();
        this.updateCartDisplay();
        this.displayCartItems();
        this.showSuccessMessage('Order placed successfully! (Demo)');
    }
}

// Initialize cart manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Create global cart manager instance
    window.cartManager = new CartManager();

    // Add some interactive enhancements
    addInteractiveEnhancements();
});

// Additional interactive enhancements
function addInteractiveEnhancements() {
    // Add loading state to buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn')) {
            const button = e.target;
            const originalText = button.textContent;

            button.textContent = 'Adding...';
            button.disabled = true;

            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 500);
        }
    });

    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add smooth scrolling to CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button[href]');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Only prevent default for same-page navigation
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Utility functions for testing
window.testUtils = {
    // Get cart contents for testing
    getCart: () => window.cartManager ? window.cartManager.cart : [],

    // Add test item to cart
    addTestItem: (id, name, price) => {
        if (window.cartManager) {
            window.cartManager.addToCart(id, name, price);
        }
    },

    // Clear cart for testing
    clearTestCart: () => {
        if (window.cartManager) {
            window.cartManager.cart = [];
            window.cartManager.saveCart();
            window.cartManager.updateCartDisplay();
            window.cartManager.displayCartItems();
        }
    },

    // Get cart total for testing
    getCartTotal: () => window.cartManager ? window.cartManager.getCartTotal() : 0,

    // Get cart item count for testing
    getCartItemCount: () => window.cartManager ? window.cartManager.getCartItemCount() : 0
};
