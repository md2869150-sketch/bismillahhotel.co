let cart = JSON.parse(localStorage.getItem('bismillahCart')) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem('bismillahCart', JSON.stringify(cart));
    updateCartCount();
    alert(name + " added!");
}

function updateCartCount() {
    const countTag = document.getElementById('cart-count');
    if (countTag) countTag.innerText = cart.length;
}

function displayCart() {
    const list = document.getElementById('cart-items-display');
    const totalDisplay = document.getElementById('total-price');
    if (!list) return;

    let total = 0;
    list.innerHTML = cart.length === 0 ? "<p>Cart is empty</p>" : "";

    cart.forEach((item) => {
        total += item.price;
        list.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₹${item.price}</span>
            </div>
        `;
    });

    totalDisplay.innerText = total;
}

function clearCart() {
    localStorage.removeItem('bismillahCart');
    cart = [];
    displayCart();
    updateCartCount();
}

function sendOrder() {

    if (cart.length === 0) {
        alert("Cart khali hai!");
        return;
    }

    let address = prompt("Apna delivery address likhiye:");

    if (!address || address.trim() === "") {
        alert("Address dena zaroori hai!");
        return;
    }

    let total = document.getElementById('total-price').innerText;

    let msg = "Bismillah Order:%0A" +
        cart.map(i => `- ${i.name} (₹${i.price})`).join("%0A") +
        "%0A%0AAddress: " + encodeURIComponent(address) +
        "%0ATotal: ₹" + total;

    window.open(`https://wa.me/918882050338?text=${msg}`, '_blank');
}

// Initialize on page load
updateCartCount();
displayCart();