const inputField = document.querySelector('#password')
const outputField = document.querySelector('#output')

inputField.addEventListener('input', function () {
    // console.log(inputField.value)
    // console.log(outputField)
   let password = inputField.value;
    console.log(password)
    if (password.length < 9) {
        outputField.innerText = "password is too short"
        outputField.style.color = 'red';
    }
    else{
        outputField.innerText = "password is long Enough"
        outputField.style.color = 'green';
        if(password.search(/[a-z]/) == -1){// till then lower case is not there -1 will be print
            outputField.innerHTML = "password is missing a lowercase letter"
            outputField.style.color='red';
        
       }else if(password.search(/[A-Z]/) == -1){// till then lower case is not there -1 will be print
        outputField.innerHTML = "password is missing a uppercase letter"
        outputField.style.color = 'red';
       
       }else if(password.search(/[0-9]/) == -1){// till then lower case is not there -1 will be print
        outputField.innerHTML = "password is missing a number"
        outputField.style.color = 'red';
       }
       else if(password.search(/[!\@\$\%\^\&\*\(\)\_\{\}\,\.\`\~\?\'\"\:]/) == -1){// till then lower case is not there -1 will be print
        outputField.innerHTML = "password is missing a speacial charactor"
        outputField.style.color = 'red';
       }
       else {// till then lower case is not there -1 will be print
        outputField.innerHTML = "password is strong"
        outputField.style.color = 'green';
       }
    }

}
);