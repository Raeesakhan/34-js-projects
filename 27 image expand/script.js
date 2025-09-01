const innerContainer = document.querySelectorAll('.inner-container');

const cards = Array.from(innerContainer)
console.log(cards)

 function removeClass(){

    cards.forEach(card=>{
        card.classList.remove('active')
    });
}
cards.forEach(card => {
    card.addEventListener('click',()=>{
       removeClass(); 
        card.classList.add('active');
    });
});