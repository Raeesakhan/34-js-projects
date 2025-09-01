const month = document.querySelector('.month');
const weekDay = document.querySelector('.week-day');
const day = document.querySelector('.day');
const year = document.querySelector('.year');
console.log(month, weekDay,day,year)


window.addEventListener('DOMContentLoaded',()=>{
    const date = new Date();
    console.log(date)
    console.log(date.getFullYear())
    console.log(date.getDate())
    console.log(date.toLocaleDateString("en-US",{month:"long"}))
    console.log(date.toLocaleDateString("en-US",{weekday:"long"}))
    
    day.textContent = date.getDate();
    year.textContent = date.getFullYear();
    // month.textContent = date.getMonth()
    month.textContent = date.toLocaleDateString("en-US",{month: "long"})
    weekDay.textContent = date.toLocaleDateString("en-US",{weekday: "long"})
})