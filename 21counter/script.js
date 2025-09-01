const counter=  document.querySelector('.number');
const minus = document.querySelector('.minus');
const plus = document.querySelector('.plus');
const reset = document.querySelector('.reset');
console.log(counter,minus,plus,reset)
let count=0;
minus.addEventListener('click',()=>{
    count--;
    counter.textContent=count;
})
plus.addEventListener('click',()=>{
    count++;
    counter.textContent=count;
})
reset.addEventListener('click',()=>{
    count=0;
    counter.textContent=count;
})