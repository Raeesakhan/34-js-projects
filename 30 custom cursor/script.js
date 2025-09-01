const main = document.querySelector('main')
const cursor = document.querySelector(".cursor")
console.log(main, cursor),
main.addEventListener("mousemove",(eve)=>{
cursor.style.left = eve.x+"px"
cursor.style.top = eve.y+"px"

})