const container = document.querySelector('.container');
console.log(container)

const hexCode = `0123456789ABCDEFabcdef`;
for (let i = 0; i <= 30; i++) {

    const box = document.createElement("div");
    box.classList.add('color-cards');
    let color = '#'
    for (let j=0; j<6; j++){

        color += hexCode[getRandom()]
    }
    console.log(color)
    box.style.backgroundColor = color;
    box.textContent= color;
    container.appendChild(box);
}
function getRandom() {
    return Math.floor(Math.random() * 22);
}
getRandom();
console.log(getRandom())