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

const acc_home = document.getElementById("open btn")
const acc_msg = document.getElementById("acc_msg");
const applybtn = document.getElementById("apply btn")
const applymsg = document.getElementById("apply msg")
const creaditcard = document.getElementById("c-card")
const creaditmsg = document.getElementById("c-msg")

acc_home.addEventListener("click",()=>{
    acc_home.style.display = "none";
    acc_msg.textContent = "Visit : 👉 https://dhakabank.com.bd/deposit-application/ 👈 for ACCOUNT FROM HOME"

    setTimeout(() => {
        acc_msg.textContent = "";
        acc_home.style.display = "inline-block";
    }, 6000);


})


applybtn.addEventListener("click",()=>{
    applybtn.style.display = "none"
    applymsg.textContent = "Visit : 👉 https://dhakabank.com.bd/aroni/aroni-savings-account/ 👈 for ARONI SAVINGS ACCOUNT"

    setTimeout(()=>{
        applymsg.textContent = ""
        applybtn.style.display = "inline-block"
    },6000);
})


creaditcard.addEventListener("click",()=>{
    creaditcard.style.display = "none"
    creaditmsg.textContent = "Visit : 👉 https://dhakabank.com.bd/credit-card-application/ 👈 for ARONI SAVINGS ACCOUNT"

    setTimeout(()=>{
        creaditmsg.textContent = ""
        creaditcard.style.display = "inline-block"
    },6000);

})
