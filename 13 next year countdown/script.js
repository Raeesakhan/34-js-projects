const days = document.querySelector('#days');
const hours = document.querySelector('#hours');
const min = document.querySelector('#minutes');
const sec = document.querySelector('#seconds');

console.log(days, hours, min, sec)

const currentYear = new Date().getFullYear();
console.log(currentYear);
const nextYear = currentYear+1;


setInterval(()=>{
const currentDate = new Date();
const newYearDate = new Date(`January 01 ${nextYear}`);
const totalSeconds = Math.floor((newYearDate - currentDate)/1000);
console.log(totalSeconds)
const leftDays = Math.floor(totalSeconds / 3600 / 24);// 60min*60sec*
const leftHours = Math.floor((totalSeconds / 3600) % 24);
const leftMini= Math.floor((totalSeconds / 60) % 60);
const leftSec = Math.floor(totalSeconds % 60);

days.innerHTML = leftDays;
hours.innerHTML = leftHours;
min.innerHTML = leftMini;
sec.innerHTML = leftSec;
},1000)

