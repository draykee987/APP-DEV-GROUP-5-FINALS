/* ========== VARIABLES ========== */
// UNIVERSAL VARIABLES
var logo = document.querySelector(".header__logo");
var nameLogo = document.querySelector(".header__name");
var pageHeader = document.querySelector(".header");

// SIGN-IN VARIABLES
const signIn = document.querySelector(".sign-in__btn");

// LOGIN VARIABLES
const login = document.querySelector(".login__btn");

// INDEX VARIABLES
const track = document.querySelector(".carousel__track");
const slides = Array.from(track.children);
const dotsNav = document.querySelector(".carousel__nav")
const dots = Array.from(dotsNav.children);
const dishesList = document.querySelector(".dishes__list");
const dishes = Array.from(track.children);
const leftCarousel = document.querySelector(".carousel__button--left");
const rightCarousel = document.querySelector(".carousel__button--right");
const slideWidth = slides[0].getBoundingClientRect().width;
const subButton = document.querySelector(".dishes__order--sub");
const addButton = document.querySelector(".dishes__order--add");

console.log(70 + "px")


/*-------MODAL CODE-------*/
const accountBtn = document.getElementById("accountBtn");
const authModal = document.getElementById("authModal");
const closeBtn = document.getElementById("closeAuthModal");
const views = document.querySelectorAll(".auth_view");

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














/* ========== CODES ========== */

/* ---------- UNIVERSAL CODE ---------- */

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


/* ---------- SIGN-IN CODE ---------- */



/* ---------- LOGIN CODE ---------- */



/* ---------- INDEX CODE ---------- */

for (let i = 0; i < slides.length; i++) {
    slides[i].style.left = i * slideWidth + "px";
}

for (let i = 0; i < slides.length - 1; i++) {
    // dotsNav.innerHTML = 
}

function getIndex(i) {
    return Math.abs(i % slides.length);
}


function getPrevSlide(currentSlide) {
    let i = 0;
    for(; i < slides.length; i++){
        if(slides[i] === currentSlide) {
            break
        }
    }
    return getIndex(i + (slides.length - 1));
}

function getNextSlide(currentSlide) {
    let i = 0;
    for(; i < slides.length; i++){
        if(slides[i] === currentSlide) {
            break
        }
    }
    return getIndex(i + 1);
}

function getPrevDot(currentSlide) {
    let i = 0;
    for(; i < dots.length; i++){
        if(dots[i] === currentSlide) {
            break
        }
    }
    return getIndex(i + (dots.length - 1));
}

function getNextDot(currentSlide) {
    let i = 0;
    for(; i < dots.length; i++){
        if(dots[i] === currentSlide) {
            break
        }
    }
    return getIndex(i + 1);
}

leftCarousel.addEventListener("click", function() {
    const currentSlide = track.querySelector(".current-slide");
    const prevSlide = slides[getPrevSlide(currentSlide)]
    const amountToMove =  prevSlide.style.left;
    
    const currentDot = dotsNav.querySelector(".current-slide");
    const prevDot = dots[getPrevDot(currentDot)]
    
    console.log(getPrevSlide(currentSlide))

    // move
    track.style.transform = "translateX(-" + amountToMove + ")";
    currentDot.style.background = "rgba(0, 0, 0, 0.3)";
    prevDot.style.background = "rgba(0, 0, 0, 0.75)";

    prevDot.classList.add("current-slide");
    currentDot.classList.remove("current-slide");
    prevSlide.classList.add("current-slide");
    currentSlide.classList.remove("current-slide");
    });

rightCarousel.addEventListener("click", function() {
    const currentSlide = track.querySelector(".current-slide");
    const nextSlide = slides[getNextSlide(currentSlide)]
    const amountToMove =  nextSlide.style.left;
    
    const currentDot = dotsNav.querySelector(".current-slide");
    const nextDot = dots[getNextDot(currentDot)]
    
    // move
    track.style.transform = "translateX(-" + amountToMove + ")";
    currentDot.style.background = "rgba(0, 0, 0, 0.3)";
    nextDot.style.background = "rgba(0, 0, 0, 0.75)";

    nextDot.classList.add("current-slide");
    currentDot.classList.remove("current-slide");
    nextSlide.classList.add("current-slide");
    currentSlide.classList.remove("current-slide");
});


// ORDERING SYSTEM

if (subButton) {
    subButton.addEventListener("click", function () {
        if (Number(document.querySelector(".dishes__amount-value").value) > 0) {
            document.querySelector(".dishes__amount-value").value--;
        } else {
            document.querySelector(".dishes__amount-value").value = 0;
        }
    });
}

if (addButton) {
    addButton.addEventListener("click", function () {
        if (Number(document.querySelector(".dishes__amount-value").value) > 0) {
            document.querySelector(".dishes__amount-value").value++;
        } else {
            document.querySelector(".dishes__amount-value").value = 1;
        }
    });
}
