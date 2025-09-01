const h3 = document.querySelector('h3')
const btn= document.querySelector('#add')
console.log(h3,btn)
let count=0;
btn.addEventListener('click',()=>{
    if(count==0){

        h3.innerHTML='Friends';
        h3.style.color="green";
        btn.innerHTML="remove";
        count=1;
    }
    else{
        h3.innerHTML='Strange';
        h3.style.color="red";
        btn.innerHTML="Add Friend";
        count=0;

    }

})