const audio1 = document.querySelector('#censor');
const audio2 = document.querySelector('#harmonium');
const audio3= document.querySelector("#kadngerisaym");
const audio4= document.querySelector("#radar");
const audio5= document.querySelector("#second-hand");
const audio6= document.querySelector("#watch");


const btn1= document.querySelector("#button1")
const btn2= document.querySelector("#button2")
const btn3= document.querySelector("#button3")
const btn4= document.querySelector("#button4")
const btn5= document.querySelector("#button5")
const btn6= document.querySelector("#button6")
console.log(audio1,audio2,audio3,audio4,audio5,audio6)
console.log(btn1,btn2,btn3,btn4,btn5,btn6)
btn1.addEventListener("click",()=>{
    stopAudio()
    audio1.play();
})
btn2.addEventListener("click",()=>{
    stopAudio()
    audio2.play();
})
btn3.addEventListener("click",()=>{
    stopAudio()
    audio3.play();
})
btn4.addEventListener("click",()=>{
    stopAudio()
    audio4.play();
})
btn5.addEventListener("click",()=>{
    stopAudio()
    audio5.play();
})
btn6.addEventListener("click",()=>{
    stopAudio()
    audio6.play();
})
 function stopAudio(){
    audio1.pause();
    audio1.currentTime=0;

    audio2.pause();
    audio2.currentTime=0;

    audio3.pause();
    audio3.currentTime=0;

    audio4.pause();
    audio4.currentTime=0;

    audio5.pause();
    audio5.currentTime=0;

    audio6.pause();
    audio6.currentTime=0;
 }