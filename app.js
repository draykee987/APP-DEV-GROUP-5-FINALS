const $ = (id) => document.getElementById(id);
const DELIVERY_FEE = 50;
const peso = (n) => "\u20B1" + Number(n).toFixed(2);
const norm = (s) => s.toLowerCase().replace(/&amp;|&/g, "and").replace(/[^a-z0-9]/g, "");

var logo = document.querySelector(".header__logo");
var nameLogo = document.querySelector(".header__name");
var pageHeader = document.querySelector(".header-class");

const post = (url, data) =>
    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

/* ---------- AUTH MODAL ---------- */
const modal = $("authModal");
const showView = (id) => {
    document.querySelectorAll(".auth_view").forEach((v) => v.classList.remove("active"));
    $(id).classList.add("active");
};
const openAuthModal = () => {
    showView("authWelcomeView");
    modal.classList.add("is-open");
};

if ($("accountBtn") && modal) {
    $("accountBtn").onclick = () => {
        if (!localStorage.getItem("customerId")) return openAuthModal();
        if (confirm("You are logged in. Log out?")) localStorage.removeItem("customerId");
    };
    $("closeAuthModal").onclick = () => modal.classList.remove("is-open");
    modal.onclick = (e) => {
        if (e.target === modal) modal.classList.remove("is-open");
    };
    $("showLoginBtn").onclick = () => showView("authLoginView");
    $("showSignupBtn").onclick = () => showView("authSignupView");
    document.querySelectorAll(".btn_back").forEach((b) => (b.onclick = () => showView("authWelcomeView")));

    $("signupForm").onsubmit = async (e) => {
        e.preventDefault();
        const names = $("signupName").value.trim().split(/\s+/);
        if (names.length < 2) return alert("Please enter your first and last name.");

        const lastName = names.pop();
        const res = await post("/signup", {
            firstName: names.join(" "),
            lastName,
            email: $("signupEmail").value.trim(),
            password: $("signupPassword").value
        });

        if (res.ok) {
            alert("Account created! Please log in.");
            showView("authLoginView");
        } else {
            alert("Could not sign up. That email may already be registered.");
        }
    };

    $("loginForm").onsubmit = async (e) => {
        e.preventDefault();
        const res = await post("/login", {
            email: $("loginEmail").value.trim(),
            password: $("loginPassword").value
        });

        if (res.ok) {
            localStorage.setItem("customerId", (await res.json()).customerId);
            modal.classList.remove("is-open");
            alert("Logged in!");
        } else {
            alert("Wrong email or password.");
        }
    };
}

/* ---------- STORE PAGE: CHECKOUT BUTTON & LIVE DB PRICES ---------- */
if (document.querySelector(".cart__buttons")) {
    const btn = document.createElement("button");
    btn.className = "cart__view-order";
    btn.textContent = "Checkout";
    btn.onclick = () => {
        const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
        if (savedCart.length === 0) return alert("Your cart is empty.");
        location.href = "cart.html";
    };
    document.querySelector(".cart__buttons").appendChild(btn);

    fetch("/menu")
        .then((res) => (res.ok ? res.json() : []))
        .then((items) => {
            const prices = {};
            items.forEach((m) => (prices[norm(m.ITEM_NAME)] = Number(m.ITEM_PRICE)));

            document.querySelectorAll(".dishes__dish").forEach((dish) => {
                const price = prices[norm(dish.querySelector(".dishes__name").textContent)];
                if (price) dish.querySelector(".dishes__price").textContent = price;
            });
        })
        .catch(() => {});
}

/* ---------- CART / CHECKOUT PAGE ---------- */
async function initCart() {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    const menu = {};

    try {
        const res = await fetch("/menu");
        if (res.ok) {
            (await res.json()).forEach((m) => {
                menu[norm(m.ITEM_NAME)] = {
                    id: m.ITEM_ID,
                    name: m.ITEM_NAME,
                    price: Number(m.ITEM_PRICE)
                };
            });
        }
    } catch {
        // Offline / Live Server fallback: use prices stored from store.html
    }

    const cart = saved.map((s) => {
        const dbItem = menu[norm(s.name)];
        return {
            id: dbItem ? dbItem.id : null,
            name: dbItem ? dbItem.name : s.name,
            price: dbItem ? dbItem.price : Number(s.price || 0),
            quantity: Number(s.quantity || 1)
        };
    });

    let subtotal = 0;
    $("orderItemsList").innerHTML = cart.length ? "" : "<p>Your cart is empty.</p>";
    cart.forEach((c) => {
        subtotal += c.price * c.quantity;
        $("orderItemsList").innerHTML +=
            `<div class="summary-row"><span>${c.quantity} x ${c.name}</span><strong>${peso(c.price * c.quantity)}</strong></div>`;
    });

    const fee = cart.length ? DELIVERY_FEE : 0;
    const total = subtotal + fee;
    $("summarySubtotal").textContent = peso(subtotal);
    $("summaryDeliveryFee").textContent = peso(fee);
    $("summaryTotal").textContent = peso(total);
    $("placeOrderBtn").disabled = cart.length === 0;

    const wireEdit = (editBtn, display, form, saveBtn, pairs) => {
        $(editBtn).onclick = () => {
            $(display).classList.toggle("hidden");
            $(form).classList.toggle("hidden");
        };
        $(saveBtn).onclick = () => {
            pairs.forEach(([input, text]) => ($(text).textContent = $(input).value));
            $(display).classList.remove("hidden");
            $(form).classList.add("hidden");
        };
    };
    wireEdit("editAddressBtn", "addressDisplay", "addressEditForm", "saveAddressBtn",
        [["inputAddr1", "addrLine1"], ["inputAddr2", "addrLine2"], ["inputAddr3", "addrLine3"]]);
    wireEdit("editDetailsBtn", "detailsDisplay", "detailsEditForm", "saveDetailsBtn",
        [["inputCustName", "custName"], ["inputCustEmail", "custEmail"], ["inputCustPhone", "custPhone"]]);

    $("placeOrderBtn").onclick = async () => {
        const customerId = localStorage.getItem("customerId");
        if (!customerId) {
            alert("Please log in or sign up before placing an order.");
            return openAuthModal();
        }

        let address = ["addrLine1", "addrLine2", "addrLine3"].map((id) => $(id).textContent).join(", ");
        if ($("deliveryNotes").value.trim()) address += " (Note: " + $("deliveryNotes").value.trim() + ")";

        const payment = document.querySelector('input[name="paymentMethod"]:checked').value;

        const res = await post("/order", {
            customerId,
            paymentMethod: payment === "Cash On Delivery" ? "Cash" : "Online Payment",
            address: address.slice(0, 255),
            items: cart.map((c) => ({ id: c.id, quantity: c.quantity }))
        });
        if (!res.ok) return alert("Could not place your order. Please log in again.");

        $("receiptNumber").textContent = (await res.text()).replace("Order placed:", "").trim();
        $("receiptAmount").textContent = peso(total);
        $("receiptPayment").textContent = payment;
        $("receiptDate").textContent = new Date().toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });

        localStorage.removeItem("cart");
        $("cartReviewView").classList.remove("active");
        $("orderSuccessView").classList.add("active");
    };
}

if ($("placeOrderBtn")) {
    initCart();

    // Auto-update checkout if store.html modifies the cart in another tab
    window.addEventListener("storage", (e) => {
        if (e.key === "cart") initCart();
    });
}

/* ---------- STORE PAGE: AUTO-WRAP CATEGORY SLIDERS ---------- */
if (document.body.classList.contains("store-body")) {
    document.querySelectorAll(".dishes__list").forEach((list) => {
        const wrapper = document.createElement("div");
        wrapper.className = "store-slider";

        const leftBtn = document.createElement("button");
        leftBtn.type = "button";
        leftBtn.className = "store-slider__btn store-slider__btn--left";
        leftBtn.setAttribute("aria-label", "Previous");
        leftBtn.innerHTML = "&#9664;";

        const rightBtn = document.createElement("button");
        rightBtn.type = "button";
        rightBtn.className = "store-slider__btn store-slider__btn--right";
        rightBtn.setAttribute("aria-label", "Next");
        rightBtn.innerHTML = "&#9654;";

        list.parentNode.insertBefore(wrapper, list);
        wrapper.appendChild(leftBtn);
        wrapper.appendChild(list);
        wrapper.appendChild(rightBtn);

        leftBtn.addEventListener("click", () => {
            list.scrollBy({ left: -280, behavior: "smooth" });
        });

        rightBtn.addEventListener("click", () => {
            list.scrollBy({ left: 280, behavior: "smooth" });
        });
    });
}

/* ---------- AUTO HIGHLIGHT CURRENT PAGE IN HEADER ---------- */
const currentFile = window.location.pathname.split("/").pop() || "home.html";
document.querySelectorAll("header a").forEach((link) => {
    link.classList.remove("current-page");
    if (link.getAttribute("href") === currentFile) {
        link.classList.add("current-page");
    }
});



//no ai amp

function changedWidthAndOpacity() {
    var scroll = pageHeader.pageYOffset;
    var value = Math.min(100 - scroll);    
    
    if(window.pageYOffset < 70){
        logo.style.width = value + "%";
        if((value/100) >= 0.8 && (value/100) <= 1){
            pageHeader.style.background = "rgba(255, 255, 255, " + value/100 + ")";
        }
    }

    if((value/100) >= 0 && (value/100) <= 1){
        nameLogo.style.opacity = value/100;
    }
}

window.addEventListener("scroll", function() 
{
    requestAnimationFrame(changedWidthAndOpacity)
});