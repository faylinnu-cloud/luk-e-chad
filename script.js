const moneyElement = document.getElementById('money');
moneyElement.textContent = 'Money 0';

const buttonElement = document.getElementById('button');

function onClick() {
  alert('e here chad');
}

buttonElement.addEventListener('click', onClick);


let number = 0;
const addElement = document.getElementById('add');



function onAdd() {
  const numberElement = document.getElementById('number');
  number = number + 1
  numberElement.textContent = number;
}


addElement.addEventListener('click', onAdd);
// document.getElementById('money').textContent = 'Money 0'
