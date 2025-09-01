const quotesByAuthor = document.querySelector('#quotes');
const author = document.querySelector('#author');
const btn = document.querySelector('#generate-btn')

console.log(quotesByAuthor,author,btn);

console.log(quotesByAuthor.textContent)

async function getQuote(){
const URL = await fetch("https://api.api-ninjas.com/v1/quotes?category=happiness", {headers:{'X-Api-Key': 'BkZascfiRrdyMJdmGqAUDA==IAkaH9mSn6GfDIC3'}})
const data = await URL.json();
console.log(URL)
console.log(data[0].quote)
quotesByAuthor.textContent= data[0].quote;
author.textContent= data[0].author;

}
btn.addEventListener('click',getQuote)

























// const quotes = document.querySelector('#quotes');
// const author = document.querySelector('.author');
// const btn = document.querySelector('#generate-btn');
// console.log(quotes,author,btn);

// async function getQuote(){
//     const quotes = await 
//     const data = await quotes.json();
//     console.log(quotes);
//     console.log(data);
    

//     console.log(data[0].author);
//     console.log(data[0].quote);

//     quotes.textContent = data[0].quote;
//     author.textContent = data[0].author;
// }
// btn.addEventListener('click', getQuote);



// fetch("https://api.api-ninjas.com/v1/quotes?category=happiness", {headers:{'X-Api-Key': 'BkZascfiRrdyMJdmGqAUDA==IAkaH9mSn6GfDIC3'}})