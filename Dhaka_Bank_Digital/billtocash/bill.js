function toggleMenu() {
    const bottomMenu = document.getElementById("bottomMenu");
    bottomMenu.classList.toggle("show-menu");
}

function displaynum() {
    const num = document.getElementById("help-text");
    num.classList.toggle("show-num");
}

function num() {
    const num = document.getElementById("num");
    num.classList.toggle("display");
}

const accordionCards = document.querySelectorAll(".accordion-card");

accordionCards.forEach(card => {
    const header = card.querySelector(".accordion-header");
    const symbol = card.querySelector(".accordion-symbol");

    header.addEventListener("click", function () {
        card.classList.toggle("active");

        if (card.classList.contains("active")) {
            symbol.textContent = "−";
        } else {
            symbol.textContent = "+";
        }
    });
});