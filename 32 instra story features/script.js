const arr = [
    { dp: "./imgs/anantha-krishnan-YMhiFK_KYCg-unsplash.jpg", story: "./imgs/pawan-thapa-E-Hn6YG-znw-unsplash.jpg" },
    { dp: "./imgs/anantha-krishnan-YMhiFK_KYCg-unsplash.jpg", story: "./imgs/pawan-thapa-E-Hn6YG-znw-unsplash.jpg" },
    { dp: "./imgs/pawan-thapa-E-Hn6YG-znw-unsplash.jpg", story: "./imgs/samsung-memory-q34XHlRDh6M-unsplash.jpg" },
    { dp: "./imgs/anantha-krishnan-YMhiFK_KYCg-unsplash.jpg", story: "./imgs/pawan-thapa-E-Hn6YG-znw-unsplash.jpg" },
    { dp: "./imgs/anantha-krishnan-YMhiFK_KYCg-unsplash.jpg", story: "./imgs/pawan-thapa-E-Hn6YG-znw-unsplash.jpg" },
]
var clutter = " "
arr.forEach((ar, indx) => {
    clutter += `<div class="story">
                <img id=${indx} src="${ar.dp}" alt="">
            </div>`
    // console.log(clutter);
})
// console.log(arr)
document.querySelector("#storiyan").innerHTML = clutter;
document.querySelector("#storiyan").addEventListener("click",(dets)=>{
// console.log(arr[dets.target.id])
document.querySelector("#full-screen").style.display ="block";
document.querySelector("#full-screen").style.backgroundImage= `url(${arr[dets.target.id].story})`;
setTimeout(()=>{
    
    document.querySelector("#full-screen").style.display ="none";
},3000)
});

