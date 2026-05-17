const productsData = [
    { id: 1, name: 'Velvet Matte Lipstick', price: 25, category: 'lips', image: 'assets/images/lips/lipstick.jpg' },
    { id: 7, name: 'Glossy Lip Tint', price: 18, category: 'lips', image: 'assets/images/lips/lipstick.jpg' },
    { id: 2, name: 'Radiance Face Serum', price: 45, category: 'skincare', image: 'assets/images/skincare/serum.jpg' },
    { id: 8, name: 'Hydrating Night Cream', price: 55, category: 'skincare', image: 'assets/images/skincare/serum.jpg' },
    { id: 3, name: 'Flawless Foundation', price: 35, category: 'face', image: 'assets/images/face/foundation.jpg' },
    { id: 4, name: 'Rose Blush Palette', price: 28, category: 'face', image: 'assets/images/face/foundation.jpg' },
    { id: 5, name: 'Luminous Highlighter', price: 22, category: 'face', image: 'assets/images/face/foundation.jpg' },
    { id: 6, name: 'Volumizing Mascara', price: 18, category: 'eyes', image: 'assets/images/eyes/eyeshadow.jpg' },
    { id: 9, name: 'Liquid Eyeliner Pen', price: 15, category: 'eyes', image: 'assets/images/eyes/eyeshadow.jpg' },
    { id: 10, name: 'Smokey Eyeshadow Palette', price: 40, category: 'eyes', image: 'assets/images/eyes/eyeshadow.jpg' }
];

function renderProductsGrid() {
    const grid = document.getElementById('product-grid-container');
    if (!grid) return;
    
    let html = '';
    productsData.forEach(product => {
        html += `
            <div class="product-card" data-category="${product.category}">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">Add to Cart</button>
            </div>
        `;
    });
    grid.innerHTML = html;
}

// Run on page load if on products page
document.addEventListener("DOMContentLoaded", () => {
    renderProductsGrid();
});
