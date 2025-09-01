const billAmount = document.querySelector('#bill-amount');
const tipPer = document.querySelector('#tip-per');
const btn = document.querySelector("#calculate-btn");
const totalBill = document.querySelector('#total-bill');
console.log(billAmount, tipPer, btn, totalBill)

function Bill() {
    if (billAmount.value === '' || tipPer.value === '') {
        alert("please fill the amount");
    }
    else if (billAmount.value < 0 || tipPer.value < 0) {
        alert("please enter the positive value")
    }
    else {

        const BA = parseFloat(billAmount.value);
        const tp = parseFloat(tipPer.value);
        const tipAmount = BA * (tp / 100);
        console.log(tipAmount)
        const total = BA + tipAmount;
        console.log(total)
        totalBill.textContent = total;
    }

}
btn.addEventListener('click', Bill)