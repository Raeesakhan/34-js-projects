const pAmount = document.querySelector('#loan-amount')
const rate = document.querySelector('#interest-rate')
const tenure = document.querySelector('#months')
const btn= document.querySelector('#button')
const result= document.querySelector('#result')
console.log(pAmount,rate, tenure,btn,result)

function calculateEMI(){
    if(pAmount.value ==='' || rate.value ==='' || tenure.value ===''){
        alert("please enter the all values");
        
    }else{
        const p = pAmount.value;
        const r = rate.value/1200;
        const n = tenure.value;
        const EMI = (p * r * (1 + r)**n) / ((1 + r)**n - 1);
        console.log("EMI is",EMI);
        result.textContent = EMI.toFixed(2);
    }

}

btn.addEventListener('click',calculateEMI)