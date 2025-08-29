function add(a, b){
  return a + b;
}

function substract(a, b){
  return a - b;
}

function multiply(a, b){
  return a * b;
}

function divide(a, b){
  return a / b;
}

function operate(operand1, operand2, operator){
  switch (operator){
    case '+':
      return add(operand1, operand2);
    case '-':
      return substract(operand1, operand2);
    case '*':
      return multiply(operand1, operand2);
    case '/':
      return divide(operand1, operand2);
    default:
      return 'invalid operator';
  }
}

function buildCalculator(){
  createNumbers();
  createOperators();
}

function createNumbers(){
  for (let i = 1; i < 10; i++){
    calculatorNumbers.appendChild(createButton(i));
  }
  calculatorNumbers.appendChild(createButton(0));
}

function createOperators(){
  let operators = ['+', '-', '*', '/'];
  operators.forEach(operator => {
    const button = createButton(operator);
    button.classList.add('operator');
    calculatorOperators.appendChild(button);
  });
}

function createButton(content){
  let button = document.createElement('button');
  button.id = `${content}`;
  button.textContent = `${content}`;
  return button;
}

const body = document.querySelector('body');
const calculatorNumbers = document.querySelector('#numbers');
const calculatorOperators = document.querySelector('#operators');

let operand1;
let operand2;
let operator;

buildCalculator();
