const XaxisValue = document.querySelector('.x-axis-value');
const YaxisValue = document.querySelector('.y-axis-value');
console.log(XaxisValue,YaxisValue)

window.addEventListener('mouseover',(evn)=>{

    console.log(evn)
 const xValue = evn.clientX
 const yValue = evn.clientY
 console.log(xValue,yValue)
 XaxisValue.textContent=xValue;
 YaxisValue.textContent=yValue;
})