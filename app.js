/* ========== VARIABLES ========== */
// UNIVERSAL VARIABLES
const logo = document.querySelector(".header__logo");
const nameLogo = document.querySelector(".header__name");
const pageHeader = document.querySelector(".header-class");

// SIGN-IN VARIABLES
const signIn = document.querySelector(".sign-in__btn");

// LOGIN VARIABLES
const login = document.querySelector(".login__btn");

// MODAL 
const accountBtn = document.getElementById("accountBtn");
const authModal = document.getElementById("authModal");
const closeBtn = document.getElementById("closeAuthModal");
const views = document.querySelectorAll(".auth_view");


/*------- MODAL CODE -------*/

function showView(id) {
    views.forEach(view => view.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

accountBtn.addEventListener("click", function() {
    showView("authWelcomeView");
    authModal.classList.add("is-open");
});



closeBtn.onclick = () => authModal.classList.remove("is-open");
authModal.onclick = (e) => {
    if (e.target === authModal) authModal.classList.remove("is-open");
};

document.getElementById("showLoginBtn").onclick = () => showView("authLoginView");
document.getElementById("showSignupBtn").onclick = () => showView("authSignupView");
document.querySelectorAll(".btn_back").forEach(btn => {
    btn.onclick = () => showView("authWelcomeView");
});

document.getElementById("loginForm").onsubmit = (e) => {
    e.preventDefault();
    alert("Logged in!");
    authModal.classList.remove("is-open");
};

document.getElementById("signupForm").onsubmit = (e) => {
    e.preventDefault();
    alert("Account created!");
    authModal.classList.remove("is-open");
};


/*------- HEADER CODE -------*/

function changedWidthAndOpacity() {
    var scroll = window.pageYOffset;
    var value = Math.min(100 - scroll);
    
    if((value/100) < 0.8){
        if((value/100) >= 0 && (value/100) <= 1){
            nameLogo.style.opacity = value/100;
        }
        if(window.pageYOffset < 70){
            logo.style.width = value + "%";
            if((value/100) <= 1){
                pageHeader.style.background = "rgba(255, 255, 255, " + value/100 + ")";
            }
        }    
    } else {
        nameLogo.style.opacity = 1;
        logo.style.width = 100 + "%";
        pageHeader.style.background = "rgba(255, 255, 255, " + 1 + ")";
    }
}

window.addEventListener("scroll", function() 
{
    requestAnimationFrame(changedWidthAndOpacity)
});
window.addEventListener("mousemove", function() 
{
    requestAnimationFrame(changedWidthAndOpacity)
});