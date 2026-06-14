var offer = document.querySelector(".offer")
document.getElementById("offer-dis").addEventListener("click",
    function () {
        offer.style.display = "none"
    }
)

var sideMenuShow = document.getElementById("side-menu-show")
var sideMenu = document.querySelector(".side-menu")

sideMenuShow.addEventListener("click",
    function () {
        sideMenu.style.marginLeft = "0px"
    }
)

document.getElementById("side-menu-close").addEventListener("click",
    function () {
        sideMenu.style.marginLeft = "-30%"
    }
)

const products = [
    {
        name: "Crocodile Shirt",
        image: "img/shirts/shirt1.jpg",
        price: 2299,
        sel: ["new", "red", "crocodile"]
    },

    {
        name: "Peter England Shirt",
        image: "img/shirts/shirt2.jpg",
        price: 2499,
        sel: ["new", "red", "peter england"]
    },

    {
        name: "Otto Shirt",
        image: "img/shirts/shirt3.jpg",
        price: 1899,
        sel: ["old", "green", "otto"]
    },

    {
        name: "Crocodile Shirt",
        image: "img/shirts/shirt4.jpg",
        price: 1599,
        sel: ["old", "white", "crocodile"]
    },

    {
        name: "Peter England Shirt",
        image: "img/shirts/shirt5.jpg",
        price: 1199,
        sel: ["new", "white", "peter england"]
    },

    {
        name: "Peter England Shirt",
        image: "img/shirts/shirt6.jpg",
        price: 1999,
        sel: ["old", "red", "peter england"]
    },

    {
        name: "Otto Shirt",
        image: "img/shirts/shirt7.jpg",
        price: 1499,
        sel: ["old", "red", "otto"]
    },

    {
        name: "Otto Shirt",
        image: "img/shirts/shirt8.jpg",
        price: 1299,
        sel: ["old", "red", "otto"]
    },

    {
        name: "Crocodile Shirt",
        image: "img/shirts/shirt4.jpg",
        price: 2219,
        sel: ["new", "blue", "crocodile"]
    }
];


// ===========================
// DISPLAY PRODUCTS
// ===========================

let productContainer = document.querySelector(".products");

// Clear existing products
productContainer.innerHTML = "";

for (let i = 0; i < products.length; i++) {

    let product = products[i];

    let productCard = document.createElement("div");

    productCard.className = "product";

    productCard.innerHTML = `
        <img style="width:20vw;" src="${product.image}">
        <h1>${product.name}</h1>
        <p>₹${product.price}</p>
        <sel class="product-tags" style="display:none;">
            ${product.sel.join(",")}
        </sel>
    `;

    productContainer.appendChild(productCard);
}

let checkboxes = document.getElementsByName("sel");

// Add event to every checkbox
for (let i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener("change", filterProducts);
}

function filterProducts() {

    let selectedFilters = [];

    // Store selected checkboxes
    for (let i = 0; i < checkboxes.length; i++) {

        if (checkboxes[i].checked) {
            selectedFilters.push(checkboxes[i].value);
        }
    }

    let productCards = document.querySelectorAll(".product");

    for (let i = 0; i < productCards.length; i++) {

        let productTags = productCards[i]
            .querySelector(".product-tags")
            .innerText;

        let showProduct = false;

        if (selectedFilters.length === 0) {
            showProduct = true;
        }
        else {

            for (let j = 0; j < selectedFilters.length; j++) {

                if (productTags.includes(selectedFilters[j])) {
                    showProduct = true;
                    break;
                }
            }
        }

        if (showProduct) {
            productCards[i].style.display = "block";
        }
        else {
            productCards[i].style.display = "none";
        }
    }
}
