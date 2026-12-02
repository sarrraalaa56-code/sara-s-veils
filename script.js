var cart = [];

function addToCart(name, price) {
    var found = false;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === name) {
            cart[i].quantity++;
            found = true;
            break;
        }
    }

    if (found === false) {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
    alert("Product added successfully!");
}

function displayCart() {
    var cartItems = document.getElementById("cart-items");
    var totalElement = document.getElementById("total");

    cartItems.innerHTML = "";
    var total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    for (var i = 0; i < cart.length; i++) {
        var item = cart[i];
        total += item.price * item.quantity;

        var product = document.createElement("div");

        var name = document.createElement("h3");
        name.textContent = item.name;

        var price = document.createElement("p");
        price.textContent = "Price: " + item.price + " EGP";

        var quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        var minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = createMinus(i);

        var plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = createPlus(i);

        var remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = createRemove(i);

        product.appendChild(name);
        product.appendChild(price);
        product.appendChild(quantity);
        product.appendChild(minus);
        product.appendChild(plus);
        product.appendChild(remove);

        cartItems.appendChild(product);
    }

    totalElement.textContent = total;
}

function createPlus(index) {
    return function() {
        cart[index].quantity++;
        displayCart();
    };
}

function createMinus(index) {
    return function() {
        cart[index].quantity--;

        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        displayCart();
    };
}

function createRemove(index) {
    return function() {
        cart.splice(index, 1);
        displayCart();
    };
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkout-form").style.display = "block";
}

function searchProducts() {
    var search = document.getElementById("searchInput").value.toLowerCase();
    var cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {
        if (card.textContent.toLowerCase().includes(search)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function loginUser(event) {
    event.preventDefault();
    alert("Login successful!");
}

function registerUser(event) {
    event.preventDefault();
    alert("Account created successfully!");
}

function placeOrder(event) {
    event.preventDefault();
    alert("Order placed successfully!");
}

function trackOrder() {
    alert("Order tracking is ready!");
}

displayCart();
function placeOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    var orderNumber = "SV" + Math.floor(100000 + Math.random() * 900000);

    var order = {
        number: orderNumber,
        name: document.getElementById("customerName").value,
        phone: document.getElementById("customerPhone").value,
        address: document.getElementById("customerAddress").value,
        payment: document.getElementById("paymentMethod").value,
        total: 0,
        status: "Order received"
    };

    for (var i = 0; i < cart.length; i++) {
        order.total += cart[i].price * cart[i].quantity;
    }

    try {
        var orders = JSON.parse(localStorage.getItem("saraOrders")) || [];
        orders.push(order);
        localStorage.setItem("saraOrders", JSON.stringify(orders));
    } catch (error) {
        alert("Could not save your order.");
        return;
    }

    var orderMessage = document.createElement("div");

orderMessage.style.cssText =
    "position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);" +
    "background:white;padding:25px;border-radius:15px;" +
    "box-shadow:0 0 0 1000px rgba(0,0,0,0.4);" +
    "z-index:9999;text-align:center;width:300px;";

orderMessage.innerHTML =
    "<h3 style='color:#c2185b'>Order Confirmed!</h3>" +
    "<p>Your order number:</p>" +
    "<strong id='newOrderNumber' style='font-size:22px'></strong>" +
    "<br><br>" +
    "<button id='copyOrderButton' style='background:#d63384;color:white;padding:10px 20px;border:0;border-radius:8px;cursor:pointer'>Copy Order Number</button>" +
    "<br><br>" +
    "<button id='closeOrderMessage' style='padding:8px 20px;border:0;border-radius:8px;cursor:pointer'>Close</button>";

document.body.appendChild(orderMessage);

document.getElementById("newOrderNumber").textContent = orderNumber;

document.getElementById("copyOrderButton").onclick = function() {
    var tempInput = document.createElement("textarea");
    tempInput.value = orderNumber;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);

    this.textContent = "Copied!";
};

document.getElementById("closeOrderMessage").onclick = function() {
    orderMessage.remove();
};

    cart = [];
    displayCart();
    document.getElementById("checkout-form").style.display = "none";
    event.target.reset();
}

               function trackOrder() {
    var number = document.getElementById("orderNumber").value.trim();
    var result = document.getElementById("tracking-result");

    try {
        var orders = JSON.parse(localStorage.getItem("saraOrders")) || [];
        var foundOrder = null;

        for (var i = 0; i < orders.length; i++) {
            if (orders[i].number === number) {
                foundOrder = orders[i];
                break;
            }
        }

        if (foundOrder) {
            var status = foundOrder.status || "تم استلام الطلب";

            
              var stages = [
    "Order Received",
    "Preparing",
    "Shipped",
    "Delivered"
];

            var currentStage = stages.indexOf(status);

            if (currentStage < 0) {
                currentStage = 0;
            }

            var progressHTML = "";
            progressHTML += '<div class="tracking-progress">';
            progressHTML += '<h3>مراحل الطلب</h3>';
            progressHTML += '<div class="progress-line">';
            progressHTML += '<div class="progress-fill" style="width:' + (currentStage / 3 * 100) + '%"></div>';
            progressHTML += '</div>';
            progressHTML += '<div class="progress-stages">';

            for (var j = 0; j < stages.length; j++) {
                var activeClass = "";

                if (j <= currentStage) {
                    activeClass = "active";
                }

                progressHTML += '<div class="progress-stage ' + activeClass + '">';
                progressHTML += '<div class="stage-circle">' + (j + 1) + '</div>';
                progressHTML += '<span>' + stages[j] + '</span>';
                progressHTML += '</div>';
            }

            progressHTML += '</div></div>';

            result.innerHTML =
                "Order Number: " + foundOrder.number +
                "<br>Name: " + foundOrder.name +
                "<br>Total: " + foundOrder.total + " EGP" +
                "<br>Status: " + status +
                progressHTML;

        } else {
            result.textContent = "Order not found!";
        }

    } catch (error) {
        result.textContent = "Unable to load order.";
    }
}
function updateOrderStatus() {
    var orderNumber = document.getElementById("adminOrderNumber").value.trim();
    var newStatus = document.getElementById("newOrderStatus").value;
    var message = document.getElementById("admin-message");

    var orders = JSON.parse(localStorage.getItem("saraOrders")) || [];
    var found = false;

    for (var i = 0; i < orders.length; i++) {
        if (orders[i].number === orderNumber) {
            orders[i].status = newStatus;
            found = true;
            break;
        }
    }

    if (found) {
        localStorage.setItem("saraOrders", JSON.stringify(orders));
        message.textContent = "Order status updated successfully!";
    } else {
        message.textContent = "Order not found!";
    }
}
function payWithVisaDemo() {
    var paymentMethod = document.getElementById("paymentMethod").value;

    if (paymentMethod === "Visa") {
        alert("Visa payment is for demonstration only. No real money will be charged.");
    }
}
function clearCart() {
    if (cart.length === 0) {
        alert("Your cart is already empty!");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        displayCart();
        alert("Cart cleared successfully!");
    }
}
