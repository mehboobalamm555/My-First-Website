let images = document.querySelectorAll(".hero img");
let dots = document.querySelectorAll(".dot");

let index = 0;

function showSlide(i) {
    images.forEach(img => img.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    images[i].classList.add("active");
    dots[i].classList.add("active");
}

function nextSlide() {
    index++;
    if (index >= images.length) {
        index = 0;
    }
    showSlide(index);
}

setInterval(nextSlide, 3000);
document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("searchInput");
    const cards = document.querySelectorAll(".card");

    searchInput.addEventListener("input", function () {

        let value = searchInput.value.toLowerCase().trim();

        cards.forEach(card => {

            let titleElement = card.querySelector(".product-title");

            if (!titleElement) return;

            let title = titleElement.textContent.toLowerCase();

            if (title.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

let cartCount = 0;

const buttons = document.querySelectorAll(".addtocart");
const cartDisplay = document.getElementById("cart-count");

buttons.forEach(btn => {

    btn.addEventListener("click", function () {

        cartCount++;
        cartDisplay.textContent = cartCount;

        this.innerText = "Added ✓";

        setTimeout(() => {
            this.innerText = "Add to Cart";
        }, 1000);

    });

});


window.addEventListener("scroll", function () {

    let header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }

});

function toggleMenu() {

    let menu = document.getElementById("menu");

    menu.classList.toggle("show");
}

