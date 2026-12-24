
// ===== SHOPPING CART =====

let cart = [];


// ===== ADD TO CART =====

function addToCart(name, price) {

    let existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


// ===== DISPLAY CART =====

function displayCart() {

    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    let total = 0;
    let totalQuantity = 0;

    cart.forEach((product, index) => {

        let subtotal = product.price * product.quantity;

        total += subtotal;
        totalQuantity += product.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h4>${product.name}</h4>

                <p>Price: RM ${product.price.toFixed(2)}</p>

                <button onclick="changeQuantity(${index}, -1)">
                    -
                </button>

                <span>${product.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">
                    +
                </button>

                <p>Subtotal: RM ${subtotal.toFixed(2)}</p>

                <button onclick="removeProduct(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    document.getElementById("cart-total").textContent =
        total.toFixed(2);

    document.getElementById("cart-count").textContent =
        totalQuantity;
}


// ===== CHANGE QUANTITY =====

function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}


// ===== REMOVE PRODUCT =====

function removeProduct(index) {

    cart.splice(index, 1);

    displayCart();
}


// ===== CHECKOUT =====

document.getElementById("checkout-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    const address = document.getElementById("customer-address").value.trim();

    if (!name || !email || !address) {
        alert("Please complete all fields.");
        return;
    }

    let total = cart.reduce(
        (sum, product) =>
            sum + product.price * product.quantity,
        0
    );

    alert(
        "Thank you, " + name +
        "! Your order has been placed.\n" +
        "Total: RM " + total.toFixed(2)
    );

    cart = [];

    displayCart();

    document.getElementById("checkout-form").reset();

    document.getElementById("order-message").textContent =
        "Your order was successfully placed! Thank you for shopping with FitStart.";
});


// ===== CONTACT FORM VALIDATION =====

document.getElementById("contact-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been received.");

    this.reset();
});
