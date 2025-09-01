
const lengthPass = document.querySelector("#length-number");
const upperCase = document.querySelector('#uppercase');
const lowerCase = document.querySelector('#lowercase');
const number = document.querySelector('#length-number');
const symbol = document.querySelector('#symbols');
const passwordInput = document.querySelector('#password-input');
const copy = document.querySelector('.copy-btn');
const generateBtn = document.querySelector('#generate-btn');



const upperCaseString = 'ABCDEFGHIJKLMOPQRSTUVWXYZ';
const lowerCaseSrting = 'abcdefghijklmnopqrstuvwxyz';
const numberString = '1234567890';
const symbolString = '!@#$%^&*(_-+=~`{\|/?,';

let generatedPassword = '';
generateBtn.addEventListener(('click'), () => {

    let string = '';
    if (upperCase.checked) {

        string = string + upperCaseString;

    }
    if (lowerCase.checked) {
        string += lowerCaseSrting;

    }
    if (number.checked) {
        string += numberString;

    }
    if (symbol.checked) {

        string += symbolString;
    }
    console.log(string, "string")

    for (let i = 0; i < lengthPass.value; i++) {

        // console.log("string.length",string.length)
        const index = Math.floor(Math.random() * string.length)
        console.log(string[index]);
        generatedPassword += string[index];

    }
    console.log("password", generatedPassword);
    passwordInput.value = generatedPassword;

})
copy.addEventListener("click", () => {
    if (passwordInput.value === '') {
        alert('please generate a password first');
    } else {
        const newElement = document.createElement('textarea');
        newElement.value = passwordInput.value;
        document.body.appendChild(newElement)
        newElement.select();
        document.execCommand('copy');
        alert("password copied to clickboard");
        newElement.remove();
        location.reload()
    }
})
