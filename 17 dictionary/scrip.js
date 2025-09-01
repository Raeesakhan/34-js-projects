const input = document.querySelector('#input-field');
const search = document.querySelector('#search-btn');
const def = document.querySelector('#meaning');

console.log(input,search,def)
search.addEventListener('click',async()=>{
    const value = input.value;
    if(value ===''){
        alert("please enter a word");

    }else{
        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${value}`;
        let data = await fetch(url);
        data = await data.json();
        console.log(url)
        console.log(data)
        console.log(data[0].meanings[0].definitions[0].definition);
        def.textContent = data[0].meanings[0].definitions[0].definition;
    }
})