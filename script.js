const bill = document.getElementById("bill");
const people = document.getElementById("people");
const tip = document.getElementById("tip");
const tipResult = document.querySelector(".tip-result");
const billResult = document.querySelector(".bill-result");
const buttons = document.querySelectorAll(".tip-section > button");
const resetBtn = document.getElementById("reset");

let tipValue = 0;
let tipPercent = 0;

bill.addEventListener("input" , (e) => {
    tipValue = tipPercent/100 * parseFloat(bill.value);
    if(isError(e)) {showError(e); return;}
    else {clearError(e.target)}
    checkFilled() ? updateText() : removeText();
})
people.addEventListener("input" , (e) => {
    if(isError(e)) {showError(e); return;}
    else {clearError(e.target)}
    checkFilled() ? updateText() : removeText(); 
})
tip.addEventListener("input", (e) => {
    if(isError(e)) {showError(e); return;}
    else {clearError(e.target)}
    handleTip(e);
})
buttons.forEach(button => button.addEventListener("click",handleTip));
resetBtn.addEventListener("click", () => {
    bill.value = "";
    people.value = "";
    tip.value = "";
    removeText();
    [bill, people, tip].forEach(clearError);
    tipPercent = 0; tipValue = 0;
    buttons.forEach((button) => button.classList.remove("selected"));
})

function removeText(){
    tipResult.textContent = "$0.00";
    billResult.textContent = "$0.00";
} 

function calculateBill() {
    const b = parseFloat(bill.value);
    const p = parseInt(people.value);
    if (!b || !p) return 0;  
    return (b + tipValue) / p;
}

function calculateTip() {
    const p = parseInt(people.value);
    if (!p) return 0;        
    return tipValue / p;
}


function getTip(val){
    return parseInt(val.replace("%",""));
}

function checkFilled(){
    if(parseFloat(bill.value) && parseInt(people.value)) {return true;}
    else {return false;}
}

function isError(e){
    const val = e.target.value;
    if(parseInt(val) <= 0) {return true;}
    else {return false;}
}

function showError(e){
    const id = e.target.id;
    e.target.style.border = "2px solid red";
    const elem = document.querySelector(`.${id}-error`);
    if(e.target.value === "0") {elem.textContent = "Can't be zero";}
    else {elem.textContent = "Can't be negative";}
}

function clearError(elem) {
    const id = elem.id;
    elem.style.border = "";
    const errorElem = document.querySelector(`.${id}-error`);
    errorElem.textContent = "";
}

function handleTip(e) {
    if (e.target.tagName === "INPUT") {
        buttons.forEach((button) => button.classList.remove("selected"));
        tipPercent = getTip(tip.value);
    } else {
        tip.value = "";
        buttons.forEach((button) => button.classList.remove("selected"));
        e.currentTarget.classList.add("selected");
        tipPercent = getTip(e.target.textContent);
    }
    tipValue = tipPercent / 100 * parseFloat(bill.value || 0);
    if(isNaN(tipValue)) {tipValue = 0;}
    checkFilled() ? updateText() : removeText();
}
function updateText(){
    tipResult.textContent = `$${calculateTip().toFixed(2)}`;
    billResult.textContent = `$${calculateBill().toFixed(2)}`;
}
