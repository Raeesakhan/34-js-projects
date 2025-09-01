const input = document.querySelector('#input')
const output = document.querySelector('#output')

input.addEventListener("input",()=>{
    const val = input.value;
    const out = val*2.2;
    output.innerHTML = out.toFixed(2);
})