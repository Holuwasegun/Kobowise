const state = {
  expenses: [],
};

const formatters = {
  naira: (amount) =>
    '\u20A6' + Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }),
};

const $ = (id) => document.getElementById(id);

const nameInput = $('expenseName');
const amountInput = $('expenseAmount');
const addBtn = $('addBtn');
const errorMsg = $('errorMsg');
const expenseList = $('expenseList');
const totalDisplay = $('totalDisplay');
const statItemCount = $('statItemCount');
const statHighest = $('statHighest');
const expenseCount = $('expenseCount');
const emptyState = $('emptyState');

function calculateTotal() {
  return state.expenses.reduce((sum, item) => sum + item.amount, 0);
}

function calculateHighest() {
  if (state.expenses.length === 0) return 0;
  return Math.max(...state.expenses.map((e) => e.amount));
}

function getItemWord(count) {
  return count === 1 ? 'item' : 'items';
}

function render() {
  const total = calculateTotal();
  const count = state.expenses.length;
  const highest = calculateHighest();

  totalDisplay.textContent = formatters.naira(total);
  statItemCount.textContent = count + ' ' + getItemWord(count);
  statHighest.textContent = count > 0 ? formatters.naira(highest) : '\u20A60';
  expenseCount.textContent = count + ' ' + getItemWord(count);

  expenseList.innerHTML = '';

  if (count === 0) {
    expenseList.appendChild(emptyState);
    return;
  }

  state.expenses.forEach((expense, index) => {
    const item = document.createElement('div');
    item.className = 'expense-item';

    const dot = document.createElement('span');
    dot.className = 'expense-dot';

    const info = document.createElement('div');
    info.className = 'expense-info';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'expense-name';
    nameSpan.textContent = expense.name;

    const metaSpan = document.createElement('span');
    metaSpan.className = 'expense-name-meta';
    metaSpan.textContent = 'Expense #' + (index + 1);

    info.appendChild(nameSpan);
    info.appendChild(metaSpan);

    const amountSpan = document.createElement('span');
    amountSpan.className = 'expense-amount';
    amountSpan.textContent = formatters.naira(expense.amount);

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn-remove';
    removeBtn.textContent = 'Remove';
    removeBtn.setAttribute('aria-label', 'Remove ' + expense.name);
    removeBtn.addEventListener('click', () => removeExpense(index));

    item.appendChild(dot);
    item.appendChild(info);
    item.appendChild(amountSpan);
    item.appendChild(removeBtn);
    expenseList.appendChild(item);
  });
}

function addExpense() {
  const name = nameInput.value.trim();
  const rawAmount = amountInput.value.trim();

  errorMsg.textContent = '';

  if (!name) {
    errorMsg.textContent = 'Please enter an expense name.';
    nameInput.focus();
    return;
  }

  if (!rawAmount) {
    errorMsg.textContent = 'Please enter the amount in Naira.';
    amountInput.focus();
    return;
  }

  const amount = parseFloat(rawAmount);

  if (isNaN(amount) || amount <= 0) {
    errorMsg.textContent = 'Amount must be a positive number.';
    amountInput.focus();
    return;
  }

  state.expenses.push({ name, amount });
  nameInput.value = '';
  amountInput.value = '';
  nameInput.focus();
  render();
}

function removeExpense(index) {
  state.expenses.splice(index, 1);
  render();
}

addBtn.addEventListener('click', addExpense);

nameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    amountInput.focus();
  }
});

amountInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addExpense();
  }
});

render();
