const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const principalInput = document.getElementById('principal');
const rateInput = document.getElementById('rate');
const timeInput = document.getElementById('time');
const frequencyInput = document.getElementById('frequency');
const interestResult = document.getElementById('interest-result');
let expression = '';

const updateDisplay = () => {
  display.textContent = expression || '0';
};

const safeEvaluate = (expr) => {
  if (!/^[0-9.+\-*/()\s]+$/.test(expr)) {
    throw new Error('Invalid characters');
  }
  const cleaned = expr.replace(/[^0-9.+\-*/()]/g, '');
  return Function(`'use strict'; return (${cleaned})`)();
};

const handleInput = (value) => {
  if (value === '.' && /\.[0-9]*$/.test(expression)) {
    return;
  }
  expression += value;
  updateDisplay();
};

const handleAction = (action) => {
  if (action === 'clear') {
    expression = '';
    updateDisplay();
    return;
  }

  if (action === 'delete') {
    expression = expression.slice(0, -1);
    updateDisplay();
    return;
  }

  if (action === 'equals') {
    try {
      expression = String(safeEvaluate(expression));
    } catch {
      expression = 'Error';
    }
    updateDisplay();
  }
};

const formatCurrency = (value) => {
  return Number(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

const getInterestValues = () => {
  const principal = parseFloat(principalInput.value);
  const rate = parseFloat(rateInput.value);
  const time = parseFloat(timeInput.value);
  const frequency = parseInt(frequencyInput.value, 10) || 1;

  if (Number.isNaN(principal) || Number.isNaN(rate) || Number.isNaN(time)) {
    throw new Error('Enter valid numbers for principal, rate, and time.');
  }

  if (principal < 0 || rate < 0 || time < 0 || frequency < 1) {
    throw new Error('Values must be non-negative and frequency at least 1.');
  }

  return { principal, rate, time, frequency };
};

const computeSimpleInterest = () => {
  const { principal, rate, time } = getInterestValues();
  const interest = principal * (rate / 100) * time;
  const total = principal + interest;
  interestResult.textContent = `Simple Interest: ${formatCurrency(interest)} | Total: ${formatCurrency(total)}`;
};

const computeCompoundInterest = () => {
  const { principal, rate, time, frequency } = getInterestValues();
  const amount = principal * Math.pow(1 + rate / 100 / frequency, frequency * time);
  const interest = amount - principal;
  interestResult.textContent = `Compound Interest: ${formatCurrency(interest)} | Total: ${formatCurrency(amount)}`;
};

buttons.forEach((button) => {
  const value = button.dataset.value;
  const action = button.dataset.action;

  button.addEventListener('click', () => {
    if (action) {
      handleAction(action);
    } else if (value) {
      handleInput(value);
    }
  });
});

const computeSimpleButton = document.getElementById('compute-simple');
const computeCompoundButton = document.getElementById('compute-compound');

computeSimpleButton.addEventListener('click', () => {
  try {
    computeSimpleInterest();
  } catch (error) {
    interestResult.textContent = `Error: ${error.message}`;
  }
});

computeCompoundButton.addEventListener('click', () => {
  try {
    computeCompoundInterest();
  } catch (error) {
    interestResult.textContent = `Error: ${error.message}`;
  }
});
