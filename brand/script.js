/* =========================================
   STEPSTYLE - SHOES & SLIPPERS SHOP
   Main JavaScript
========================================= */

"use strict";

/* =========================================
   CART
========================================= */

let cart = [];
let cartCount = 0;


/* =========================================
   ADD TO CART BUTTONS
========================================= */

const productButtons = document.querySelectorAll(".product-btn");

productButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const product = button.closest(".product");

        const productName =
            product.querySelector("h3").textContent.trim();

        const priceText =
            product.querySelector(".price").childNodes[0].textContent.trim();

        const price =
            Number(priceText.replace(/[^\d]/g, ""));

        const image =
            product.querySelector("img").getAttribute("src");


        const existingProduct = cart.find(
            item => item.name === productName
        );


        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: productName,
                price: price,
                image: image,
                quantity: 1
            });

        }


        updateCart();


        /* Button feedback */

        const originalText = button.textContent;

        button.textContent = "Added ✓";

        button.style.background = "#f5b400";
        button.style.color = "#111";


        setTimeout(() => {

            button.textContent = originalText;

            button.style.background = "";
            button.style.color = "";

        }, 1200);

    });

});


/* =========================================
   UPDATE CART COUNT
========================================= */

function updateCart() {

    cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );


    const cartCounter =
        document.querySelector(".cart-count");


    if (cartCounter) {

        cartCounter.textContent = cartCount;

    }


    saveCart();

}


/* =========================================
   LOCAL STORAGE
========================================= */

function saveCart() {

    localStorage.setItem(
        "stepstyleCart",
        JSON.stringify(cart)
    );

}


function loadCart() {

    const savedCart =
        localStorage.getItem("stepstyleCart");


    if (savedCart) {

        try {

            cart = JSON.parse(savedCart);

        } catch (error) {

            cart = [];

        }

    }


    updateCart();

}


/* =========================================
   CART SIDEBAR
========================================= */

function createCartSidebar() {

    const sidebar = document.createElement("div");

    sidebar.className = "cart-sidebar";

    sidebar.innerHTML = `

        <div class="cart-header">

            <h2>Your Cart</h2>

            <button class="close-cart">
                ×
            </button>

        </div>


        <div class="cart-items"></div>


        <div class="cart-footer">

            <div class="cart-total">

                <span>Total:</span>

                <strong>
                    Rs. <span id="cart-total">0</span>
                </strong>

            </div>


            <button class="checkout-btn">
                Order on WhatsApp
            </button>

        </div>

    `;


    document.body.appendChild(sidebar);


    addCartStyles();


    document
        .querySelector(".close-cart")
        .addEventListener("click", closeCart);


    document
        .querySelector(".checkout-btn")
        .addEventListener("click", orderOnWhatsApp);

}


createCartSidebar();


/* =========================================
   OPEN CART
========================================= */

const cartButton =
    document.querySelector(".cart");


if (cartButton) {

    cartButton.addEventListener("click", () => {

        openCart();

    });

}


function openCart() {

    const sidebar =
        document.querySelector(".cart-sidebar");

    sidebar.classList.add("active");

    renderCart();

}


function closeCart() {

    const sidebar =
        document.querySelector(".cart-sidebar");

    sidebar.classList.remove("active");

}


/* =========================================
   RENDER CART
========================================= */

function renderCart() {

    const cartItems =
        document.querySelector(".cart-items");

    const totalElement =
        document.querySelector("#cart-total");


    if (!cartItems) return;


    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <i class="fa-solid fa-cart-shopping"></i>

                <p>Your cart is empty.</p>

                <small>
                    Add some products to your cart.
                </small>

            </div>

        `;


        totalElement.textContent = "0";

        return;

    }


    let total = 0;


    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;


        total += itemTotal;


        const cartItem =
            document.createElement("div");


        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <img
                src="${item.image}"
                alt="${item.name}"
            >


            <div class="cart-item-info">

                <h4>
                    ${item.name}
                </h4>

                <p>
                    Rs. ${item.price.toLocaleString()}
                </p>


                <div class="quantity">

                    <button
                        class="quantity-btn"
                        data-action="decrease"
                        data-index="${index}"
                    >
                        −
                    </button>


                    <span>
                        ${item.quantity}
                    </span>


                    <button
                        class="quantity-btn"
                        data-action="increase"
                        data-index="${index}"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="remove-item"
                data-index="${index}"
                aria-label="Remove product"
            >
                <i class="fa-solid fa-trash"></i>
            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    totalElement.textContent =
        total.toLocaleString();


    addCartItemEvents();

}


/* =========================================
   CART ITEM EVENTS
========================================= */

function addCartItemEvents() {

    document
        .querySelectorAll(".quantity-btn")
        .forEach((button) => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);

                const action =
                    button.dataset.action;


                if (action === "increase") {

                    cart[index].quantity++;

                }


                if (action === "decrease") {

                    cart[index].quantity--;


                    if (cart[index].quantity <= 0) {

                        cart.splice(index, 1);

                    }

                }


                updateCart();

                renderCart();

            });

        });


    document
        .querySelectorAll(".remove-item")
        .forEach((button) => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.index);


                cart.splice(index, 1);


                updateCart();

                renderCart();

            });

        });

}


/* =========================================
   WHATSAPP ORDER
========================================= */

function orderOnWhatsApp() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }


    const phoneNumber =
        "923000000000";


    let message =
        "Hello StepStyle! I want to place an order:%0A%0A";


    cart.forEach((item) => {

        message +=
            `• ${item.name} x${item.quantity} - Rs. ${(
                item.price * item.quantity
            ).toLocaleString()}%0A`;

    });


    const total =
        cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );


    message +=
        `%0A*Total: Rs. ${total.toLocaleString()}*`;


    const whatsappURL =
        `https://wa.me/${phoneNumber}?text=${message}`;


    window.open(
        whatsappURL,
        "_blank"
    );

}


/* =========================================
   SEARCH
========================================= */

const searchIcon =
    document.querySelector(
        ".nav-icons .fa-magnifying-glass"
    );


if (searchIcon) {

    searchIcon.addEventListener("click", () => {

        showSearchBox();

    });

}


function showSearchBox() {

    if (document.querySelector(".search-box")) {

        document
            .querySelector(".search-box input")
            .focus();

        return;

    }


    const searchBox =
        document.createElement("div");


    searchBox.className = "search-box";


    searchBox.innerHTML = `

        <div class="search-container">

            <input
                type="text"
                id="product-search"
                placeholder="Search shoes or slippers..."
                autocomplete="off"
            >


            <button id="close-search">
                ×
            </button>

        </div>

    `;


    document.body.appendChild(searchBox);


    addSearchStyles();


    const input =
        document.querySelector("#product-search");


    input.focus();


    input.addEventListener("input", searchProducts);


    document
        .querySelector("#close-search")
        .addEventListener(
            "click",
            () => searchBox.remove()
        );

}


function searchProducts() {

    const search =
        document
            .querySelector("#product-search")
            .value
            .toLowerCase()
            .trim();


    document
        .querySelectorAll(".product")
        .forEach((product) => {

            const name =
                product
                    .querySelector("h3")
                    .textContent
                    .toLowerCase();


            if (name.includes(search)) {

                product.style.display = "";

            } else {

                product.style.display = "none";

            }

        });

}


/* =========================================
   NEWSLETTER
========================================= */

const newsletterForm =
    document.querySelector(".newsletter-form");


if (newsletterForm) {

    newsletterForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            const email =
                newsletterForm
                    .querySelector("input")
                    .value
                    .trim();


            if (!email) return;


            alert(
                "Thank you for subscribing!"
            );


            newsletterForm.reset();

        }
    );

}


/* =========================================
   CART CSS
========================================= */

function addCartStyles() {

    const style =
        document.createElement("style");


    style.textContent = `

        .cart-sidebar {

            position: fixed;

            top: 0;
            right: -420px;

            width: 400px;
            max-width: 100%;

            height: 100vh;

            background: white;

            z-index: 2000;

            box-shadow:
                -5px 0 25px rgba(0,0,0,.2);

            transition: .35s;

            display: flex;

            flex-direction: column;

        }


        .cart-sidebar.active {

            right: 0;

        }


        .cart-header {

            padding: 22px;

            display: flex;

            justify-content: space-between;

            align-items: center;

            border-bottom: 1px solid #eee;

        }


        .cart-header h2 {

            margin: 0;

        }


        .close-cart {

            border: none;

            background: none;

            font-size: 32px;

            cursor: pointer;

        }


        .cart-items {

            flex: 1;

            overflow-y: auto;

            padding: 20px;

        }


        .cart-item {

            display: flex;

            gap: 12px;

            padding: 15px 0;

            border-bottom: 1px solid #eee;

        }


        .cart-item img {

            width: 75px;
            height: 75px;

            object-fit: cover;

            border-radius: 7px;

        }


        .cart-item-info {

            flex: 1;

        }


        .cart-item-info h4 {

            margin-bottom: 5px;

        }


        .cart-item-info p {

            margin-bottom: 8px;

            font-weight: bold;

        }


        .quantity {

            display: flex;

            align-items: center;

            gap: 12px;

        }


        .quantity-btn {

            width: 28px;
            height: 28px;

            border: 1px solid #ddd;

            background: white;

            border-radius: 4px;

        }


        .remove-item {

            border: none;

            background: none;

            color: #d00;

            height: 30px;

            cursor: pointer;

        }


        .cart-footer {

            padding: 20px;

            border-top: 1px solid #eee;

        }


        .cart-total {

            display: flex;

            justify-content: space-between;

            font-size: 20px;

            margin-bottom: 15px;

        }


        .checkout-btn {

            width: 100%;

            padding: 14px;

            border: none;

            background: #25D366;

            color: white;

            border-radius: 5px;

            font-weight: bold;

            cursor: pointer;

        }


        .empty-cart {

            text-align: center;

            padding: 70px 20px;

            color: #777;

        }


        .empty-cart i {

            font-size: 45px;

            margin-bottom: 15px;

            color: #f5b400;

        }

    `;


    document.head.appendChild(style);

}


/* =========================================
   SEARCH CSS
========================================= */

function addSearchStyles() {

    const style =
        document.createElement("style");


    style.textContent = `

        .search-box {

            position: fixed;

            inset: 0;

            background:
                rgba(0,0,0,.85);

            z-index: 3000;

            display: flex;

            align-items: flex-start;

            justify-content: center;

            padding-top: 100px;

        }


        .search-container {

            width: 600px;

            max-width: 90%;

            display: flex;

            background: white;

            border-radius: 7px;

            overflow: hidden;

        }


        .search-container input {

            flex: 1;

            padding: 18px;

            border: none;

            outline: none;

            font-size: 16px;

        }


        #close-search {

            width: 60px;

            border: none;

            background: #111;

            color: white;

            font-size: 28px;

            cursor: pointer;

        }

    `;


    document.head.appendChild(style);

}


/* =========================================
   LOAD CART WHEN PAGE OPENS
========================================= */

loadCart();
