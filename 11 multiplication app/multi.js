const score = document.querySelector('#score');
const num1 = document.querySelector('#num1');
const num2 = document.querySelector('#num2');
const input = document.querySelector('#input');
const submit = document.querySelector('#submit');
console.log(score, num1, num2, input, submit)

let count = 0;
submit.addEventListener('click', () => {
    if (Number(input.value) === ' ') {
        alert('please enter the answer first');
    } else if (Number(num1.textContent * num2.textContent) === Number(input.value)) {
        console.log(Number(input.value))
        count++;
        score.textContent = count;
        console.log(score.textContent);
        num1.textContent = Math.floor(Math.random() * 10)
        num2.textContent = Math.floor(Math.random() * 10)

    }
    else {
        num1.textContent = Math.floor(Math.random() * 10)
        num2.textContent = Math.floor(Math.random() * 10)
        
    }
    input.value = ' ';
})