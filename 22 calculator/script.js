const AC = document.querySelector('#ac-btn');
const DEL = document.querySelector('#del-btn');
const equalTo= document.querySelector('#equal-to-btn');
const buttons= document.querySelectorAll('button');
const result= document.querySelector('#output')
console.log(AC,DEL,equalTo,buttons);

let string='';
let arrayButton=Array.from(buttons)
console.log(arrayButton)
arrayButton.forEach((btn)=>{
    // console.log(btn)
btn.addEventListener("click",(e)=>{
    if(e.target.innerHTML=='AC'){
        string='';
        result.value=string;
    }else if(e.target.innerHTML=='DEL'){
        string= string.substring(0, string.length-1);
        result.value= string;
    }else if(e.target.innerHTML=='='){
        string= eval(string);
        result.value=string;
        console.log(string)
    }
    else{
        string+= e.target.innerHTML;
        result.value= string;
        console.log(string)
    }
})
})
