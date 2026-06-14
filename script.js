var offer = document.querySelector(".offer")
document.getElementById("offer-dis").addEventListener("click",
    function(){
        offer.style.display="none"
    }
)

var sideMenuShow = document.getElementById("side-menu-show")
var sideMenu = document.querySelector(".side-menu")

sideMenuShow.addEventListener("click",
    function(){
        sideMenu.style.marginLeft="0px"
    }
)

document.getElementById("side-menu-close").addEventListener("click",
    function(){
        sideMenu.style.marginLeft="-30%"
    }
)

var slideContainer = document.querySelector(".slide-images")
var currentSlide = 0

document.getElementById("rightButton-click").addEventListener("click", function () {

    currentSlide++

    if (currentSlide > 2) {
        currentSlide = 0
    }

    slideContainer.style.marginLeft = "-" + (currentSlide * 100) + "vw"
})

document.getElementById("leftButton-click").addEventListener("click", function () {

    currentSlide--

    if (currentSlide < 0) {
        currentSlide = 2
    }

    slideContainer.style.marginLeft = "-" + (currentSlide * 100) + "vw"
})

window.addEventListener("scroll", function () {

    var servicesSection = document.getElementById("animate")

    var sectionTop = servicesSection.offsetTop

    var scrollPosition = window.scrollY

    var windowHeight = window.innerHeight

    if (scrollPosition + windowHeight > sectionTop) {

        servicesSection.style.opacity = "1"
    }

})

window.addEventListener("scroll", function () {

    var sections = document.querySelectorAll(".animation")

    for (var i = 0; i < sections.length; i++) {

        var sectionTop = sections[i].offsetTop

        if (window.scrollY + window.innerHeight > sectionTop) {

            sections[i].style.opacity = "1"
        }
    }

})