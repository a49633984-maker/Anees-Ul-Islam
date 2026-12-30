
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

products = [
    {"id": 1, "name": "Wireless Headphones", "price": 2500, "emoji": "🎧"},
    {"id": 2, "name": "Smart Watch", "price": 4500, "emoji": "⌚"},
    {"id": 3, "name": "Gaming Mouse", "price": 1800, "emoji": "🖱️"},
    {"id": 4, "name": "Laptop Bag", "price": 2200, "emoji": "💼"},
    {"id": 5, "name": "Bluetooth Speaker", "price": 3000, "emoji": "🔊"},
    {"id": 6, "name": "Mobile Charger", "price": 1200, "emoji": "🔌"}
]

@app.route("/")
def home():
    return render_template("index.html", products=products)

@app.route("/search")
def search():
    q = request.args.get("q", "").lower()
    results = [
        p for p in products if q in p["name"].lower()
    ]
    return jsonify(results)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

nano templates/index.html

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ShopZone | Online Shopping</title>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f3f4f6;
    color: #222;
}

header {
    background: #131921;
    color: white;
    padding: 18px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 15px;
}

.logo {
    font-size: 25px;
    font-weight: bold;
    color: #ff9900;
}

.search {
    padding: 12px;
    border: none;
    border-radius: 5px;
    width: min(100%, 350px);
}

.hero {
    background: linear-gradient(120deg, #232f3e, #374e68);
    color: white;
    text-align: center;
    padding: 65px 15px;
}

.hero h1 {
    font-size: 35px;
    margin-bottom: 15px;
}

.hero p {
    font-size: 17px;
}

.container {
    padding: 25px;
}

.container h2 {
    margin-bottom: 20px;
}

.products {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 20px;
}

.card {
    background: white;
    border-radius: 10px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 2px 8px #0001;
}

.product-icon {
    font-size: 55px;
    padding: 15px;
}

.card h3 {
    margin: 10px 0;
}

.price {
    color: #b12704;
    font-weight: bold;
    margin: 12px;
}

button {
    background: #ff9900;
    border: none;
    padding: 11px 17px;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
}

button:hover {
    background: #e68a00;
}

.cart {
    background: #232f3e;
    color: white;
    padding: 20px;
    margin-top: 30px;
    border-radius: 10px;
}

footer {
    background: #131921;
    color: white;
    padding: 25px;
    text-align: center;
    margin-top: 35px;
}

@media(max-width: 500px) {
    header {
        justify-content: center;
    }

    .hero h1 {
        font-size: 27px;
    }
}
</style>
</head>

<body>

<header>
    <div class="logo">ShopZone</div>
    <input class="search" id="search"
        placeholder="Search products..." oninput="filterProducts()">
    <div>🛒 Cart: <span id="count">0</span></div>
</header>

<section class="hero">
    <h1>Welcome to ShopZone</h1>
    <p>Discover amazing products at great prices.</p>
</section>

<div class="container">
    <h2>Featured Products</h2>

    <div class="products" id="products">
        {% for p in products %}
        <div class="card" data-name="{{ p.name }}">
            <div class="product-icon">{{ p.emoji }}</div>
            <h3>{{ p.name }}</h3>
            <div class="price">Rs. {{ p.price }}</div>
            <button onclick="addCart({{ p.id }}, '{{ p.name }}', {{ p.price }})">
                Add to Cart
            </button>
        </div>
        {% endfor %}
    </div>

    <div class="cart">
        <h2>Shopping Cart</h2>
        <div id="cartItems">Your cart is empty.</div>
        <h3 id="total">Total: Rs. 0</h3>
        <button onclick="clearCart()">Clear Cart</button>
    </div>
</div>

<footer>
    <p>© 2026 ShopZone. All Rights Reserved.</p>
    <p>Online Shopping Made Simple.</p>
</footer>

<script>
let cart = [];

function addCart(id, name, price) {
    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({id, name, price, quantity: 1});
    }

    updateCart();
}

function updateCart() {
    let count = 0;
    let total = 0;

    let html = "";

    cart.forEach(item => {
        count += item.quantity;
        total += item.price * item.quantity;

        html += `<p>${item.name} × ${item.quantity}
        — Rs. ${item.price * item.quantity}</p>`;
    });

    document.getElementById("count").innerText = count;
    document.getElementById("cartItems").innerHTML =
        html || "Your cart is empty.";

    document.getElementById("total").innerText =
        "Total: Rs. " + total;
}

function clearCart() {
    cart = [];
    updateCart();
}

function filterProducts() {
    let query = document.getElementById("search").value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {
        card.style.display =
            card.dataset.name.toLowerCase().includes(query)
            ? "" : "none";
    });
}
</script>

</body>
</html>

python app.py



x
^x


