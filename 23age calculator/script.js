const DOB = document.querySelector(".enter-age")
const btn = document.querySelector(".calculate-btn")
const result=document.querySelector('#age')
console.log(DOB,btn,result)

function ageCalc(){
    if(DOB.value===""){
        alert("please enter the DOB")
    }else{

    const dob= new Date(DOB.value);
     const dobYear= dob.getFullYear();
    const currentDate= new Date();
    // const day= currentDate.getDay()
    // const month= currentDate.getMonth();
    const now_year= currentDate.getFullYear();
    console.log(dob);
    console.log(currentDate)
    const age= now_year-dobYear;
    // console.log(day);
    // console.log(month);
    // console.log(year);
    console.log(age);
    result.textContent=age;
    }
}
btn.addEventListener("click",ageCalc)
