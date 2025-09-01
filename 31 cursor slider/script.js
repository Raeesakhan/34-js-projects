var elems = document.querySelectorAll(".elem")
console.log(elems)
elems.forEach((elem) => {
    console.log(elem)
    elem.addEventListener("mouseenter", () => {
        // console.log(elem.childNodes)
        elem.childNodes[3].style.opacity = 1;


    })
    elem.addEventListener("mouseleave", () => {
        // console.log(elem.childNodes)
        elem.childNodes[3].style.opacity = 0;

    })
    elem.addEventListener("mousemove", (eve) => {
        console.log(eve)
        elem.childNodes[3].style.left = eve.x + "px";
        elem.childNodes[3].style.top = eve.y + "px";

    })
})
