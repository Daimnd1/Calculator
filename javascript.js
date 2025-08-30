function add(a, b){
  return Math.round(((a + b) + Number.EPSILON) * 100) / 100;
}

function substract(a, b){
  return Math.round(((a - b) + Number.EPSILON) * 100) / 100;
}

function multiply(a, b){
  return Math.round(((a * b) + Number.EPSILON) * 100) / 100;
}

function divide(a, b){
  return Math.round(((a / b) + Number.EPSILON) * 100) / 100;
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

function evaluate(input){
  if (operand1 === undefined && input !== '='){
    if (!operators.includes(input)){
      operand1 = input - '';
    }
    updateDisplay();
  }
  else if (operator === undefined && operand2 === undefined && input !== '='){
    if (operators.includes(input)){
      operator = input;
    }
    else {
      operand1 = operand1 * 10 + (input - '');
    }
    updateDisplay();
  }
  else if (operand2 === undefined && input !== '='){
    if (operators.includes(input)){
      operator = input;
    }
    else {
      operand2 = input - '';
    }
    updateDisplay();
  }
  else if (result === undefined && operand2 !== undefined){
    if (operators.includes(input)){
      result = operate(operand1, operand2, operator)
      if (input !== '='){
        operand1 = result;
        operator = input;
        operand2 = undefined;
        result = undefined;
      }
    }
    else {
      operand2 = operand2 * 10 + (input - '');
    }
    updateDisplay();
  }
  
  else if (input !== '='){
    if (operators.includes(input)){
      operand1 = result;
      operator = input;
      operand2 = undefined;
      result = undefined;
    }
    else {
      operand1 = input - '';
      operator = undefined;
      operand2 = undefined;
      result = undefined;
    }
    updateDisplay();
  }
    // IF both operands are und
      //   IF number
        //     operand1 = input
    // ELSE IF only operand1
      //   IF operator and is not '='
      //     operator = input
      //   ELSE IF number
      //     operand1 = operand1 * 10 + input
    // ELSE IF operand1 and operator
    //   IF operator and is not '='
    //     operator = input
    //   ELSE IF number
    //     operand2 = input
    // ELSE IF operand1 and operator and operand2 and no result - 1 + 2
    //   IF operator
    //     result = evaluate
    //     IF not '='
    //       operand1 = result
    //       operator = input
    //       operand2 = und
    //       result = und
    //   ELSE IF number 
    //     operand2 = operand2 * 10 + input
    // ELSE IF operand1 and operator and operand2 and result - 1 + 2 = 3
    //   IF operator and not '='
    //     operand1 = result
    //     operator = input
    //     operand2 = und
    //     result = und
    //   ELSE IF number
    //     operand1 = input
    //     operator = und
    //     operand2 = und
    //     result = und
}

function updateDisplay(){
  let stringOperand1 = `${operand1 === undefined ? '' : operand1}`;
  let stringOperator = `${operator === undefined ? '' : operator}`;
  let stringOperand2 = `${operand2 === undefined ? '' : operand2}`;
  let stringResult = `${result === undefined ? '' : result}`;

  divInput.textContent = `${stringOperand1} ${stringOperator} ${stringOperand2}`;
  divOutput.textContent = `${stringResult}`;
}

function clearDisplay(){
  operand1 = undefined;
  operator = undefined;
  operand2 = undefined;
  result = undefined;
  divInput.textContent = '0';
  divOutput.textContent = '';
}
// function buttonPress(button){
//   let operators = ['+', '-', '*', '/', '='];
//   let input;
//   if (operators.includes(button.textContent)){
//     input = button.textContent;
//   }
//   input = button.textContent - ''; //convert string to number
//   evaluate(button.textContent);
// }

function createButton(content){
  let button = document.createElement('button');
  button.id = `b${content}`;
  button.textContent = `${content}`;
  button.addEventListener('click', e => evaluate(e.target.textContent));
  return button;
}

function createNumbers(){
  for (let i = 1; i < 10; i++){
    calculatorNumbers.appendChild(createButton(i));
  }  
  calculatorNumbers.appendChild(createButton(0));
}  

function createOperators(){
  let operators = ['+', '-', '*', '/', '='];
  operators.forEach(operator => {
    const button = createButton(operator);
    button.classList.add('operator');
    calculatorOperators.appendChild(button);
  });
}

function buildCalculator(){
  createNumbers();
  createOperators();
}

const body = document.querySelector('body');
const calculatorNumbers = document.querySelector('#numbers');
const calculatorOperators = document.querySelector('#operators');
const divInput = document.querySelector('#input');
const divOutput = document.querySelector('#output');
const buttonClear = document.querySelector('#clear');

const operators = ['+', '-', '*', '/', '='];
let operand1;
let operand2;
let operator;
let result;

buttonClear.addEventListener('click', () => clearDisplay());

buildCalculator();
