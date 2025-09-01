const timer = document.querySelector('.timer');
const startBTN = document.querySelector('#start')
const stopBTN = document.querySelector('#stop')
const resetBTN = document.querySelector('#reset')

let mini = 25;
let sec = 0;
startBTN.addEventListener('click', () => {
    const timerId = setInterval(() => {

        if (sec === 0) {
            sec = 59;

            if (mini !== 0) {
                mini--;
            }
        }
        else {
            sec--;
        }
        timer.textContent = `${mini}:${sec}`
        console.log(sec)
    }, 1000)

    stopBTN.addEventListener('click', () => {
        clearInterval(timerId);
    })
    resetBTN.addEventListener('click', () => {

        mini=25;
        sec=0;
    
        timer.textContent=`${mini}:0${sec}`

        
    })
})