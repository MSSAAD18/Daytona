var cart = [];
var discount = 0;

function addToCart(name, price) {
  var found = false;
  var i;

  for (i = 0; i < cart.length; i++) {
    if (cart[i].name == name) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }

  if (found == false) {
    cart.push({ name: name, price: price, qty: 1 });
  }

  updateCart();
  openCart();
}

function openCart() {
  document.getElementById("cartPanel").style.display = "flex";
}

function closeCart() {
  document.getElementById("cartPanel").style.display = "none";
}

function changeQty(index, number) {
  cart[index].qty = cart[index].qty + number;

  if (cart[index].qty < 1) {
    cart.splice(index, 1);
  }

  updateCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function subtotal() {
  var total = 0;
  var i;

  for (i = 0; i < cart.length; i++) {
    total = total + cart[i].price * cart[i].qty;
  }

  return total;
}

function updateCart() {
  var items = "";
  var count = 0;
  var total = subtotal();
  var i;

  for (i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;

    items = items + '<div class="cart-item">' +
      '<div class="cart-item-top">' +
        '<div>' +
          '<h4>' + cart[i].name + '</h4>' +
          '<p class="cart-price">\u20B9' + cart[i].price + '</p>' +
        '</div>' +
        '<div class="qty-box">' +
          '<button onclick="changeQty(' + i + ', -1)">-</button>' +
          '<span>' + cart[i].qty + '</span>' +
          '<button onclick="changeQty(' + i + ', 1)">+</button>' +
        '</div>' +
      '</div>' +
      '<p class="remove" onclick="removeItem(' + i + ')">Remove</p>' +
    '</div>';
  }

  if (cart.length == 0) {
    items = '<p class="empty">Your bag is empty.</p>';
  }

  document.getElementById("cartItems").innerHTML = items;
  document.getElementById("bagCount").innerHTML = count;

  var finalTotal = total - discount;

  if (finalTotal < 0) {
    finalTotal = 0;
  }

  if (discount > 0) {
    document.getElementById("cartTotal").innerHTML = '\u20B9' + finalTotal + ' <small>(\u20B9' + discount + ' off)</small>';
  } else {
    document.getElementById("cartTotal").innerHTML = '\u20B9' + finalTotal;
  }
}

function applyCoupon() {
  var code = document.getElementById("couponInput").value.toUpperCase();
  var message = document.getElementById("couponMsg");

  if (code == "WROGN100") {
    if (subtotal() >= 999) {
      discount = 100;
      message.innerHTML = "Coupon applied. You saved \u20B9100.";
      message.style.color = "#0a8f3c";
    } else {
      discount = 0;
      message.innerHTML = "Shop for \u20B9999 or more to use this coupon.";
      message.style.color = "#c00";
    }
  } else if (code == "") {
    message.innerHTML = "Please enter a coupon code.";
    message.style.color = "#c00";
  } else {
    discount = 0;
    message.innerHTML = "Invalid coupon code.";
    message.style.color = "#c00";
  }

  updateCart();
}

function placeOrder() {
  var total;

  if (cart.length == 0) {
    alert("Your bag is empty. Add some products first.");
    return;
  }

  total = subtotal() - discount;

  if (total < 0) {
    total = 0;
  }

  alert("Order placed successfully!\nAmount payable: \u20B9" + total + "\n\nThis is a college project demo, no payment is taken.");

  cart = [];
  discount = 0;
  document.getElementById("couponInput").value = "";
  document.getElementById("couponMsg").innerHTML = "";

  updateCart();
  closeCart();
}

updateCart();
