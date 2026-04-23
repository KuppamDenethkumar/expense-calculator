// Get DOM elements
const balanceElement = document.getElementById('total-balance');
const totalIncomeElement = document.getElementById('total-income');
const totalExpensesElement = document.getElementById('total-expenses');
const transactionForm = document.getElementById('transaction-form');
const transactionList = document.getElementById('transaction-list');

// Chart contexts
const expensePieChartCtx = document.getElementById('expensePieChart').getContext('2d');
const incomeExpenseBarChartCtx = document.getElementById('incomeExpenseBarChart').getContext('2d');
const balanceTrendChartCtx = document.getElementById('balanceTrendChart').getContext('2d');

// Load transactions from localStorage
let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Chart instances
let expensePieChart;
let incomeExpenseBarChart;
let balanceTrendChart;

// Function to update balance and stats
function updateBalance() {
    const incomes = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + transaction.amount, 0);

    const balance = incomes - expenses;
    balanceElement.textContent = balance.toFixed(2);
    totalIncomeElement.textContent = incomes.toFixed(2);
    totalExpensesElement.textContent = expenses.toFixed(2);

    // Color coding for balance
    if (balance > 0) {
        balanceElement.style.color = '#00ffff';
    } else if (balance < 0) {
        balanceElement.style.color = '#ff00ff';
    } else {
        balanceElement.style.color = '#ffff00';
    }
}

// Function to display transactions
function displayTransactions() {
    transactionList.innerHTML = '';

    // Sort transactions by date (newest first)
    const sortedTransactions = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

    sortedTransactions.forEach((transaction, index) => {
        const li = document.createElement('li');
        li.className = transaction.type;

        const originalIndex = transactions.findIndex(t => t.id === transaction.id);

        li.innerHTML = `
            <div>
                <strong>${transaction.description}</strong>
                <span>₹${transaction.amount.toFixed(2)} - ${transaction.category} - ${new Date(transaction.date).toLocaleDateString()}</span>
            </div>
            <button class="delete-btn" onclick="deleteTransaction(${originalIndex})">🗑️</button>
        `;

        transactionList.appendChild(li);
    });
}

// Function to add transaction
function addTransaction(description, amount, type, category, date) {
    const transaction = {
        id: Date.now(),
        description,
        amount: parseFloat(amount),
        type,
        category,
        date
    };

    transactions.push(transaction);
    saveTransactions();
    updateBalance();
    displayTransactions();
    updateCharts();
}

// Function to delete transaction
function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveTransactions();
    updateBalance();
    displayTransactions();
    updateCharts();
}

// Function to save transactions to localStorage
function saveTransactions() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Function to update charts
function updateCharts() {
    updateExpensePieChart();
    updateIncomeExpenseBarChart();
    updateBalanceTrendChart();
}

// Function to update expense pie chart
function updateExpensePieChart() {
    const expenseCategories = {};
    transactions.filter(t => t.type === 'expense').forEach(transaction => {
        expenseCategories[transaction.category] = (expenseCategories[transaction.category] || 0) + transaction.amount;
    });

    const labels = Object.keys(expenseCategories);
    const data = Object.values(expenseCategories);

    if (expensePieChart) {
        expensePieChart.destroy();
    }

    expensePieChart = new Chart(expensePieChartCtx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#ff9f40',
                    '#4bc0c0', '#9966ff', '#ff6384', '#c9cbcf'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Expense Breakdown by Category',
                    color: '#00ffff',
                    font: {
                        family: 'Orbitron',
                        size: 16
                    }
                },
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            }
        }
    });
}

// Function to update income vs expense bar chart
function updateIncomeExpenseBarChart() {
    const incomes = transactions
        .filter(transaction => transaction.type === 'income')
        .reduce((total, transaction) => total + transaction.amount, 0);

    const expenses = transactions
        .filter(transaction => transaction.type === 'expense')
        .reduce((total, transaction) => total + transaction.amount, 0);

    if (incomeExpenseBarChart) {
        incomeExpenseBarChart.destroy();
    }

    incomeExpenseBarChart = new Chart(incomeExpenseBarChartCtx, {
        type: 'bar',
        data: {
            labels: ['Income', 'Expenses'],
            datasets: [{
                label: 'Amount (₹)',
                data: [incomes, expenses],
                backgroundColor: ['#00ffff', '#ff00ff'],
                borderColor: ['#00ffff', '#ff00ff'],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Total Income vs Expenses',
                    color: '#00ffff',
                    font: {
                        family: 'Orbitron',
                        size: 16
                    }
                },
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

// Function to update balance trend chart
function updateBalanceTrendChart() {
    const sortedTransactions = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));

    const balanceData = [];
    let runningBalance = 0;

    sortedTransactions.forEach(transaction => {
        if (transaction.type === 'income') {
            runningBalance += transaction.amount;
        } else {
            runningBalance -= transaction.amount;
        }
        balanceData.push({
            date: transaction.date,
            balance: runningBalance
        });
    });

    const labels = balanceData.map(d => new Date(d.date).toLocaleDateString());
    const data = balanceData.map(d => d.balance);

    if (balanceTrendChart) {
        balanceTrendChart.destroy();
    }

    balanceTrendChart = new Chart(balanceTrendChartCtx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Balance Trend (₹)',
                data: data,
                borderColor: '#ffff00',
                backgroundColor: 'rgba(255, 255, 0, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Balance Trend Over Time',
                    color: '#00ffff',
                    font: {
                        family: 'Orbitron',
                        size: 16
                    }
                },
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                y: {
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                },
                x: {
                    ticks: {
                        color: '#ffffff'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    }
                }
            }
        }
    });
}

// Event listener for form submission
transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const description = document.getElementById('description').value;
    const amount = document.getElementById('amount').value;
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if (description && amount && type && category && date) {
        addTransaction(description, amount, type, category, date);

        // Clear form
        transactionForm.reset();
        // Set default date to today
        document.getElementById('date').valueAsDate = new Date();
    }
});

// Set default date to today on page load
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('date').valueAsDate = new Date();
});

// Initialize app
updateBalance();
displayTransactions();
updateCharts();