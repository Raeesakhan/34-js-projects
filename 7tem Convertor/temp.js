

const calcius = document.querySelector("#calcius");

const fahrenheit = document.querySelector("#ferenheit");

const kelvin = document.querySelector("#kelvin");

// calcius to fahrenheit  and kelvin
calcius.addEventListener("input",()=>{
    let c = parseFloat(calcius.value);
    let f = (c * 9/5)+32;
    let k = c+273.15;
    fahrenheit.value= f;
    kelvin.value=  k;
});
kelvin.addEventListener("input",()=>{
    let k= parseFloat(kelvin.value);
    let f = k - 273.15;
    let c = ( k - 273.15) * 9 / 5 + 32 ;
    calcius.value = c;
    fahrenheit.value = f;
});

fahrenheit.addEventListener("input",()=>{
    let f= parseFloat(fahrenheit.value);
    let c = ( f - 32 ) * 5 / 9;
    let k =( f - 32 ) * 5 / 9 + 273.15;
    calcius.value = c;
    kelvin.value = k;
});