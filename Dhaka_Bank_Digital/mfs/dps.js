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

const tabButtons = document.querySelectorAll(".tab-btn");
const channelContents = document.querySelectorAll(".channel-content");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        const targetId = button.dataset.target;

        tabButtons.forEach(btn => btn.classList.remove("active"));
        channelContents.forEach(content => content.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(targetId).classList.add("active");
    });
});
