'use strict';

const cardNumber = document.getElementById('cardNumber');
const inputCardNumber = document.getElementById('inputCardNumber');
const firstConfirmBtn = document.getElementById('firstConfirmBtn');
const errorCardNumber = document.getElementById('errorCardNumber');

const cardName = document.getElementById('cardName');
const inputCardName = document.getElementById('inputCardName');
const errorCardName = document.getElementById('errorCardName');

const expiryMonth= document.getElementById('expiryMonth');
const expiryYear = document.getElementById('expiryYear');
const errorDate = document.getElementById('errorDate');
const inputMonth = document.getElementById('inputMonth');
const inputYear = document.getElementById('inputYear');

const cvcNumber = document.getElementById('cvcNumber');
const inputCvc = document.getElementById('inputCvc');
const errorCvc = document.getElementById('errorCvc');
const cardDetails = document.getElementById('cardDetails');
const successMessage = document.getElementById('successMessage');

firstConfirmBtn.addEventListener('click', () => {
if(inputCardNumber.value === ''){
errorCardNumber.style.display = 'block';
inputCardNumber.style.border = '1px solid hsl(0, 100%, 66%)';
}else if(!Number(inputCardNumber.value)) {
inputCardNumber.style.border = '1px solid hsl(0, 100%, 66%)';
errorCardNumber.innerHTML = 'Wrong format, numbers only';
}else{
errorCardNumber.style.display = 'none';
inputCardNumber.style.border = '1px solid black';
cardNumber.innerHTML = inputCardNumber.value;
}

if(inputCvc.value === ''){
errorCvc.style.display = 'block';
inputCvc.style.border = '1px solid hsl(0, 100%, 66%)';
}else if(!String(inputCvc.value)) {
inputCvc.style.border = '1px solid hsl(0, 100%, 66%)';
errorCvc.textContent = 'Wrong format, cvc only';
}else{
errorCvc.style.display = 'none';
inputCvc.style.border = '1px solid black';
cvcNumber.innerHTML = inputCvc.value;
cardDetails.style.display = 'none';
successMessage.style.display = 'block';
}

if(inputCardName.value === ''){
errorCardName.style.display = 'block';
inputCardName.style.border = '1px solid hsl(0, 100%, 66%)';
}else if(!String(inputCardName.value)) {
inputCardName.style.border = '1px solid hsl(0, 100%, 66%)';
errorCardName.textContent = 'Wrong format, names only';
}else{
errorCardName.style.display = 'none';
inputCardName.style.border = '1px solid black';
cardName.innerHTML = inputCardName.value;
}

if(inputMonth.value === ''){
errorDate.style.display = 'block';
inputMonth.style.border = '1px solid hsl(0, 100%, 66%)';
}else if(inputMonth.value > 12){
errorDate.style.display = 'block';
inputMonth.style.border = '1px solid hsl(0, 100%, 66%)';
errorDate.innerHTML = 'Wrong format, invalid month';
}else{
errorDate.style.display = 'none';
inputMonth.style.border = '1px solid black';
expiryMonth.innerHTML = inputMonth.value + '/';
}

if(inputYear.value === ''){
errorDate.style.display = 'block';
inputYear.style.border = '1px solid hsl(0, 100%, 66%)';
}else if(inputYear.value < 2000){
errorDate.style.display = 'block';
inputYear.style.border = '1px solid hsl(0, 100%, 66%)';
errorDate.innerHTML = 'Wrong format, invalid year';
}else{
errorDate.style.display = 'none';
inputYear.style.border = '1px solid black';
expiryYear.innerHTML = inputYear.value;
}
});

successMessage.addEventListener('click', () =>{
cardDetails.style.display = 'block';
successMessage.style.display = 'none';

expiryYear.innerHTML = '00';
expiryMonth.innerHTML = '00/';
cardName.innerHTML = 'Name Here...';
cvcNumber.innerHTML = '000';
cardNumber.innerHTML = '0000 0000 0000 0000';

inputYear.value = '';
inputMonth.value = '';
inputCardNumber.value = '';
inputCardName.value = '';
inputCvc.value = '';
});

