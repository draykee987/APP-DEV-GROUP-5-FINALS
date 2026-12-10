var logo = document.querySelector(".header__logo");
var nameLogo = document.querySelector(".header__name");
var pageHeader = document.querySelector(".header-class");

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