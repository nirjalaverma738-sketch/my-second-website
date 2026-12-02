
let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.name} - ₹${item.price}`;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.onclick = () => removeItem(index);

        li.appendChild(removeBtn);
        cartItems.appendChild(li);
    });

    document.getElementById("total").textContent = total;
}

function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add items to your cart!");
        return;
    }

    alert("Your order has been placed successfully!");

    cart = [];
    total = 0;
    displayCart();
}

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("bookingMessage").textContent =
        "Thank you " + name + "! Your table request has been received.";

    this.reset();
});
