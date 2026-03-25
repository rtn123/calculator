// Basic calculator behavior
const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');

function appendValue(v){
  display.value += v;
}

function clearDisplay(){
  display.value = '';
}

function backspace(){
  display.value = display.value.slice(0, -1);
}

function evaluateExpression(){
  const expr = display.value;
  if (!expr) return;
  // Basic sanitization: allow digits, operators, decimal point and parentheses, spaces
  if (!/^[-+/*().0-9\s]*$/.test(expr)){
    display.value = 'Error';
    return;
  }
  try{
    // eslint-disable-next-line no-eval
    const result = eval(expr);
    display.value = String(result);
  }catch(e){
    display.value = 'Error';
  }
}

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.getAttribute('data-value');
    const action = btn.getAttribute('data-action');
    if (action === 'clear') clearDisplay();
    else if (action === 'back') backspace();
    else if (action === 'equals') evaluateExpression();
    else if (value) appendValue(value);
  });
});

// keyboard support
window.addEventListener('keydown', (e) => {
  const allowedKeys = '0123456789+-/*().';
  if (allowedKeys.includes(e.key)){
    appendValue(e.key);
  } else if (e.key === 'Enter'){
    e.preventDefault();
    evaluateExpression();
  } else if (e.key === 'Backspace'){
    backspace();
  } else if (e.key === 'Escape'){
    clearDisplay();
  }
});
