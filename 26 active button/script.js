const search = document.querySelector('.search-container');
const searchInput = document.querySelector('.input-field');
const searchBtn = document.querySelector('.button')

searchBtn.addEventListener("click",()=>{
    // if(search.classList.contains('active')){
    //     search.classList.remove('active')
    // }else{
    //     search.classList.add('active')
    // }
    search.classList.toggle('active')
})