// APPLE_COST, BANANA_COST, COCONUT_COST, cart, and transactions
// are the only global variables that you are allowed to have!

const APPLE_COST = 0.5;
const BANANA_COST = 0.25;
const COCONUT_COST = 2.0;

let cart = {
  apple: 0,
  banana: 0,
  coconut: 0,
};

let transactions = [];

/**
 * This function is called whenever the "Add to Cart!" button is clicked.
 */
function addToCart() {
  const amn = getAmount();
  const fruit = document.getElementById("add-item").value;
  const errorText = document.getElementById("amn-error-text");

  // Check if the amount is valid
  if (amn === null || amn <= 0) {
    errorText.innerText = "Please enter a positive number for an amount.";
    return;
  }

  // Clear previous error and update cart
  errorText.innerText = "";
  cart[fruit] += amn;
  updateCart();
}

/**
 * This function is called whenever the "Checkout" button is clicked.
 */
function checkout() {
  const errorText = document.getElementById("checkout-error-text");

  // Check if cart is empty
  if (cart.apple === 0 && cart.banana === 0 && cart.coconut === 0) {
    errorText.innerText = "You must have something in your cart to checkout!";
    return;
  }

  // Clear error text
  errorText.innerText = "";

  // Log this transaction (make a copy)
  transactions.push({ ...cart });

  // Reset the cart
  cart.apple = 0;
  cart.banana = 0;
  cart.coconut = 0;

  alert("Checkout complete! Thank you for your purchase.");
  updateCart();
}

/**
 * This function is called whenever the "Reset Cart" button is clicked.
 */
function resetCart() {
  cart.apple = 0;
  cart.banana = 0;
  cart.coconut = 0;

  document.getElementById("amn-error-text").innerText = "";
  document.getElementById("checkout-error-text").innerText = "";

  updateCart();
}

/**
 * This function is called whenever the "Log Transactions" button is clicked.
 */
function logTransactions() {
  console.log(transactions);
  alert("Check your console to see the list of transactions!");
}

/**
 * Updates the cart display in the DOM.
 */
function updateCart() {
  document.getElementById(
    "shopping-cart-item-apple"
  ).innerText = `${cart.apple} apple @ $${APPLE_COST.toFixed(2)}/each`;
  document.getElementById(
    "shopping-cart-item-banana"
  ).innerText = `${cart.banana} banana @ $${BANANA_COST.toFixed(2)}/each`;
  document.getElementById(
    "shopping-cart-item-coconut"
  ).innerText = `${cart.coconut} coconut @ $${COCONUT_COST.toFixed(2)}/each`;

  const total =
    cart.apple * APPLE_COST +
    cart.banana * BANANA_COST +
    cart.coconut * COCONUT_COST;

  document.getElementById(
    "total"
  ).innerText = `Your total comes to $${total.toFixed(2)}`;
}

/**
 * Gets the amount as an integer if it exists, otherwise returns null.
 */
function getAmount() {
  const val = document.getElementById("add-amount").value;
  if (val === "") {
    return null;
  } else {
    return parseInt(val);
  }
}



