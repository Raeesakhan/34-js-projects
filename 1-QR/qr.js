 const qrInput = document.getElementById('qr-input')
 const qrImg = document.getElementById('qr-img')
 const qrButton = document.getElementById('qr-button')
 console.log(qrButton,qrButton,qrImg)

 qrButton.addEventListener('click',()=>{
    const inputValue  = qrInput.value;
    console.log(inputValue)

    if(!inputValue){
        alert('please enetr a valid URL')
        
    }else{
  qrImg.src=`https://api.qrserver.com/v1/create-qr-code/?data=khan.nnbjh.com%0A&size=220x220&data=${inputValue}`;
//   img.alt= `QR code for${inputValue}`/
    }
 })