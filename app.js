const accountBtn = document.getElementById("accountBtn");
const authModal = document.getElementById("authModal");
const closeBtn = document.getElementById("closeAuthModal");
const views = document.querySelectorAll(".auth_view");

function showView(id) {
    views.forEach(view => view.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

accountBtn.onclick = () => {
    showView("authWelcomeView");
    authModal.classList.add("is-open");
};
closeBtn.onclick = () => authModal.classList.remove("is-open");

document.getElementById("showLoginBtn").onclick = () => showView("authLoginView");
document.getElementById("showSignupBtn").onclick = () => showView("authSignupView");
document.querySelectorAll(".btn_back").forEach(btn => {
    btn.onclick = () => showView("authWelcomeView");
});

document.getElementById("signupForm").onsubmit = async (e) => {
    e.preventDefault();                      


    const parts = document.getElementById("signupName").value.trim().split(" ");
    const lastName = parts.pop();
    const firstName = parts.join(" ");
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    const response = await fetch("/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ firstName, lastName, email, password })
    });

    alert(await response.text());             
    if (response.ok) {
        authModal.classList.remove("is-open");
    }
};

document.getElementById("loginForm").onsubmit = async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const response = await fetch("/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
    });

    if (response.ok) {
        const data = await response.json();
        localStorage.setItem("customerId", data.customerId);  
        alert("Logged in!");
        authModal.classList.remove("is-open");
    } else {
        alert(await response.text());
    }
};
