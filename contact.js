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