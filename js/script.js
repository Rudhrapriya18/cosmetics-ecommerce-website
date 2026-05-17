// Initialize cart from localStorage or start empty
// Cart item structure: { id: 1, name: "Lipstick", price: 25, quantity: 1 }
let cart = JSON.parse(localStorage.getItem("cosmeticsCart")) || [];

// Update the cart count badge
function updateCartCount() {
    const countElement = document.getElementById("cart-count");
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.innerText = totalItems;
    }
}

// Add an item to the cart
function addToCart(id, productName, price) {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: id, name: productName, price: price, quantity: 1 });
    }
    
    saveCart();
    
    // Nice small toast notification could go here, using alert for simplicity
    alert(productName + " has been added to your cart!");
}

// Update quantity
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            saveCart();
            renderCartItems();
        }
    }
}

// Remove an item entirely
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    renderCartItems();
}

function saveCart() {
    localStorage.setItem("cosmeticsCart", JSON.stringify(cart));
    updateCartCount();
}

// Render cart items if we are on the cart page
function renderCartItems() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    
    if (!cartContainer) return; // Not on the cart page
    
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty. Let's go shopping!</p>";
        totalElement.innerText = "0.00";
        return;
    }

    let html = "";
    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        html += `
            <div class="cart-item">
                <div class="item-info">
                    <span class="item-name">${item.name}</span>
                    <span class="item-price">$${item.price.toFixed(2)} each</span>
                </div>
                <div class="item-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="item-qty">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <div class="item-total">
                    $${itemTotal.toFixed(2)}
                </div>
                <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
    });

    cartContainer.innerHTML = html;
    totalElement.innerText = total.toFixed(2);
}

// Clear the cart
function clearCart() {
    cart = [];
    saveCart();
    renderCartItems();
}

// Checkout dummy function
function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for your purchase! Total: $" + document.getElementById("cart-total").innerText);
    clearCart();
}

// Form dummy submission
function submitForm(event) {
    event.preventDefault();
    alert("Thank you for contacting us. We will get back to you shortly!");
    event.target.reset();
}

// Function to filter products by category
function filterProducts(category) {
    // Update active button state
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.innerText.toLowerCase() === category || (category === 'all' && btn.innerText === 'All')) {
            btn.classList.add('active');
        }
    });

    // Filter products
    const products = document.querySelectorAll('.product-card');
    products.forEach(product => {
        if (category === 'all' || product.getAttribute('data-category') === category) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
    updateCartCount();
    renderCartItems();
});
