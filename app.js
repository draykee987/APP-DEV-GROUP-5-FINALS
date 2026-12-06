/* ========== VARIABLES ========== */
// UNIVERSAL VARIABLES
const logo = document.querySelector(".header__logo");
const nameLogo = document.querySelector(".header__name");
const pageHeader = document.getElementsByClassName("header-class");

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

// closeBtn.onclick = () => authModal.classList.remove("is-open");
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
    var scroll = window.pageYOffset;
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
    // console.log("it's working with scroll");
});

window.addEventListener("mousemove", function() 
{
    requestAnimationFrame(changedWidthAndOpacity)
    // console.log("it's working with mouse move");
});









//Make the DIV element draggagle:
dragElement(document.getElementById("footer__map"), document.querySelector(".footer__nav"));

function dragElement(elmnt, footer__nav) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "header")) {
        /* if present, the header is where you move the DIV from:*/
        document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
    } else {
        /* otherwise, move the DIV from anywhere inside the DIV:*/
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
        
        footer__nav.style.top = (footer__nav.offsetTop) + "px";
        footer__nav.style.left = (footer__nav.offsetLeft) + "px";

        console.log("div top: " + footer__nav.style.top);
        console.log("element top: " + elmnt.style.top);
        // console.log("left: " + footer__nav.getBoundingClientRect().left);
        // console.log("bottom: " + footer__nav.getBoundingClientRect().bottom);
        // console.log("right: " + footer__nav.getBoundingClientRect().right);
        
        if(elmnt.style.top <= footer__nav.style.top) {
            elmnt.style.top = footer__nav.style.top;
        }
        if(elmnt.style.left <= footer__nav.style.left) {
            elmnt.style.left = footer__nav.style.left;
        }
        if(elmnt.style.bottom <= footer__nav.style.bottom) {
            elmnt.style.bottom = footer__nav.style.bottom;
        }
        if(elmnt.style.right <= footer__nav.style.right) {
            elmnt.style.right = footer__nav.style.right;
        }
    }

    function closeDragElement() {
        /* stop moving when mouse button is released:*/
        document.onmouseup = null;
        document.onmousemove = null;
    }

}




/* ---------- SIGN-IN CODE ---------- */



/* ---------- LOGIN CODE ---------- */



/* ---------- HOME CODE ---------- */
// CAROUSEL

for (let i = 0; i < slides.length; i++) {
    slides[i].style.left = i * slideWidth + "px";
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
