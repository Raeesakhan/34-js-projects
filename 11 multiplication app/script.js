const score = document.querySelector('#score');
const num1 = document.querySelector('#num1')
const num2 = document.querySelector('#num2')
const question = document.querySelector('#question');
const input = document.querySelector('#input');
const submit = document.querySelector('#submit');


let count =0;
submit.addEventListener('click', () => {
    let val = input.value;
    console.log("the value is ", val)
    val = val.trim();
    val = Number(val);
    console.log(val)
    let multi =num1.textContent * num2.textContent;
    multi= Number(multi); 
    if (input.value === ' ') {
        alert("please enter the ans first");
    }
    else if (val === multi) {
        count++; 
        score.textContent = count;
        console.log("score", score.textContent);
        num1.textContent = Math.floor(Math.random()*10)
        num2.textContent = Math.floor(Math.random()*10)
        
    }
    else {
        
        num1.textContent = Math.floor(Math.random()*10)
        num2.textContent = Math.floor(Math.random()*10)
        
    }
    
    input.value =  " "
})
