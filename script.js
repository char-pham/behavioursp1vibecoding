// Initialize Today Revenue Bar Chart
const todayCtx = document.getElementById('todayChart').getContext('2d');
new Chart(todayCtx, {
    type: 'bar',
    data: {
        labels: ['Revenue vs Target'],
        datasets: [{
            label: 'Revenue',
            data: [1789.5],
            backgroundColor: '#8b6344',
            borderRadius: 8,
            barThickness: 40,
            borderWidth: 0
        },
        {
            label: 'Remaining',
            data: [10.5],
            backgroundColor: '#dfe9f7',
            borderRadius: 8,
            barThickness: 40,
            borderWidth: 0,
            stack: 'Stack 0'
        }]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        if (context.datasetIndex === 0) {
                            return 'Revenue: $' + context.parsed.x.toFixed(2);
                        } else {
                            return 'Target: $1800.00';
                        }
                    }
                }
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                max: 1800,
                stacked: true,
                ticks: {
                    color: '#999',
                    font: {
                        size: 11
                    },
                    callback: function(value) {
                        return '$' + value;
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            y: {
                ticks: {
                    color: '#666',
                    font: {
                        size: 12,
                        weight: '600'
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Initialize Payment Method Pie Chart
const paymentCtx = document.getElementById('paymentChart').getContext('2d');
new Chart(paymentCtx, {
    type: 'doughnut',
    data: {
        labels: ['Mobile Payment', 'Gift Card', 'Credit Card', 'Debit Card', 'Cash'],
        datasets: [{
            data: [25, 20, 20, 18, 17],
            backgroundColor: [
                '#4a90e2',
                '#f5a623',
                '#f8e71c',
                '#bd10e0',
                '#50e3c2'
            ],
            borderColor: 'rgba(255, 255, 255, 0.9)',
            borderWidth: 3,
            weight: 0.7
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    font: {
                        size: 11,
                        weight: '500'
                    },
                    color: '#666',
                    padding: 12,
                    usePointStyle: true,
                    pointStyle: 'circle'
                }
            }
        }
    }
});

// Initialize Top Products Bar Chart
const productsCtx = document.getElementById('productsChart').getContext('2d');
new Chart(productsCtx, {
    type: 'barH',
    type: 'bar',
    data: {
        labels: ['Muffin', 'Sandwich', 'Mocha', 'Cold Brew', 'Americano', 'Cappuccino', 'Espresso', 'Latte'],
        datasets: [
            {
                label: 'Revenue',
                data: [280, 190, 200, 220, 180, 110, 120, 240],
                backgroundColor: '#8b6544',
                borderRadius: 4,
                barThickness: 'flex'
            },
            {
                label: 'Units Sold',
                data: [120, 90, 100, 110, 85, 70, 80, 140],
                backgroundColor: '#d32f2f',
                borderRadius: 4,
                barThickness: 'flex'
            }
        ]
    },
    options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        size: 12,
                        weight: '500'
                    },
                    color: '#666',
                    padding: 15,
                    usePointStyle: true
                }
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                max: 300,
                ticks: {
                    color: '#999',
                    font: {
                        size: 11
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            y: {
                ticks: {
                    color: '#666',
                    font: {
                        size: 12,
                        weight: '500'
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Initialize Revenue Overview Line Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
new Chart(revenueCtx, {
    type: 'line',
    data: {
        labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        datasets: [{
            label: 'Revenue',
            data: [1550, 1650, 1700, 1750, 1800, 1820, 1750],
            borderColor: '#8b6544',
            backgroundColor: 'rgba(139, 101, 68, 0.1)',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointRadius: 6,
            pointBackgroundColor: '#8b6544',
            pointBorderColor: 'rgba(255, 255, 255, 0.8)',
            pointBorderWidth: 2
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: false,
                min: 1400,
                max: 1850,
                ticks: {
                    color: '#999',
                    font: {
                        size: 11
                    },
                    stepSize: 50
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: '#666',
                    font: {
                        size: 12,
                        weight: '500'
                    }
                },
                grid: {
                    display: false
                }
            }
        }
    }
});

// Track ordered items
let orderedCriticalItems = new Set();

// Add click handlers for buttons
document.querySelector('.view-customers-btn').addEventListener('click', function() {
    alert('View Customers feature coming soon!');
});

document.querySelector('.resolve-btn').addEventListener('click', function() {
    if (!this.disabled) {
        openConfirmationModal();
    }
});

// Check for critical items on page load
function updateResolveButtonState() {
    const criticalItems = getCriticalItems();
    const resolveBtn = document.querySelector('.resolve-btn');
    
    // Check if all critical items have been ordered
    const allOrdered = criticalItems.every(item => orderedCriticalItems.has(item.name));
    
    if (criticalItems.length === 0 || allOrdered) {
        resolveBtn.disabled = true;
    } else {
        resolveBtn.disabled = false;
    }
}

// Initial check on page load
document.addEventListener('DOMContentLoaded', function() {
    updateResolveButtonState();
});

// Modal Functions
function openConfirmationModal() {
    document.getElementById('confirmationModal').classList.add('show');
}

function closeConfirmationModal() {
    document.getElementById('confirmationModal').classList.remove('show');
}

function openAmountModal() {
    closeConfirmationModal();
    document.getElementById('amountModal').classList.add('show');
}

function closeAmountModal() {
    document.getElementById('amountModal').classList.remove('show');
}

function openFixedAmountModal() {
    closeAmountModal();
    const criticalItems = getCriticalItems();
    const container = document.getElementById('itemsContainer');
    container.innerHTML = '';
    
    criticalItems.forEach((item, index) => {
        const group = document.createElement('div');
        group.className = 'item-input-group';
        group.innerHTML = `
            <label for="item-${index}">${item.name}:</label>
            <input type="number" id="item-${index}" class="item-unit-input" min="1" value="${item.autoAmount}" data-item-name="${item.name}">
        `;
        container.appendChild(group);
    });
    
    document.getElementById('fixedAmountModal').classList.add('show');
}

function closeFixedAmountModal() {
    document.getElementById('fixedAmountModal').classList.remove('show');
}

function confirmFixedAmount() {
    const inputs = document.querySelectorAll('.item-unit-input');
    const orders = [];
    let hasError = false;
    
    inputs.forEach(input => {
        const units = input.value;
        const itemName = input.getAttribute('data-item-name');
        
        if (!units || units <= 0) {
            hasError = true;
            return;
        }
        
        orders.push(`${itemName} (${units} units)`);
        // Track ordered items
        orderedCriticalItems.add(itemName);
    });
    
    if (hasError) {
        alert('Please enter valid numbers for all items');
        return;
    }
    
    closeFixedAmountModal();
    const message = `You have placed a fixed amount order for:\n\n${orders.join('\n')}`;
    showSuccessMessage(message, '', '2-3 business days');
}

function getCriticalItems() {
    const criticalItems = [];
    const rows = document.querySelectorAll('.inventory-table tbody tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const statusCell = cells[3].textContent.trim();
        
        if (statusCell === 'Critical') {
            const name = cells[0].textContent.trim();
            const currentCount = parseInt(cells[1].textContent.trim());
            const daysLeft = parseFloat(cells[2].textContent.trim());
            
            // Calculate auto amount based on current count and days left
            const autoAmount = Math.ceil(currentCount / daysLeft * 7);
            
            criticalItems.push({
                name: name,
                autoAmount: autoAmount
            });
        }
    });
    
    return criticalItems;
}

function showSuccessMessage(message, deliveryTime) {
    document.getElementById('successMessage').textContent = message;
    document.getElementById('successMessage').style.whiteSpace = 'pre-wrap';
    
    const deliveryElement = document.getElementById('deliveryTime');
    if (deliveryElement) {
        deliveryElement.textContent = `Expected Delivery: ${deliveryTime}`;
    }
    
    document.getElementById('successModal').classList.add('show');
}

function placeOrder(type) {
    if (type === 'auto') {
        const criticalItems = getCriticalItems();
        const itemsList = criticalItems.map(item => `${item.name} (${item.autoAmount} units)`).join('\n');
        
        // Track ordered items
        criticalItems.forEach(item => {
            orderedCriticalItems.add(item.name);
        });
        
        closeAmountModal();
        const message = `You have placed an auto amount order for:\n\n${itemsList}`;
        showSuccessMessage(message, '', '1-2 business days');
    }
}

function getCriticalItems() {
    const criticalItems = [];
    const rows = document.querySelectorAll('.inventory-table tbody tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const statusCell = cells[3].textContent.trim();
        
        if (statusCell === 'Critical') {
            const name = cells[0].textContent.trim();
            const currentCount = parseInt(cells[1].textContent.trim());
            const daysLeft = parseFloat(cells[2].textContent.trim());
            
            // Calculate auto amount based on current count and days left
            const autoAmount = Math.ceil(currentCount / daysLeft * 7);
            
            criticalItems.push({
                name: name,
                autoAmount: autoAmount
            });
        }
    });
    
    return criticalItems;
}

function showSuccessMessage(units, orderType, deliveryTime) {
    const message = `${units}\n\nExpected delivery: ${deliveryTime}`;
    document.getElementById('successMessage').textContent = message;
    document.getElementById('successMessage').style.whiteSpace = 'pre-wrap';
    document.getElementById('successModal').classList.add('show');
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('show');
    updateResolveButtonState();
}

// Close modals when clicking outside the modal content
window.addEventListener('click', function(event) {
    const confirmationModal = document.getElementById('confirmationModal');
    const amountModal = document.getElementById('amountModal');
    const fixedAmountModal = document.getElementById('fixedAmountModal');
    const successModal = document.getElementById('successModal');
    
    if (event.target === confirmationModal) {
        closeConfirmationModal();
    }
    if (event.target === amountModal) {
        closeAmountModal();
    }
    if (event.target === fixedAmountModal) {
        closeFixedAmountModal();
    }
    if (event.target === successModal) {
        closeSuccessModal();
    }
});

// Allow Enter key to submit fixed amount
document.addEventListener('DOMContentLoaded', function() {
    const unitInput = document.getElementById('unitInput');
    if (unitInput) {
        unitInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                confirmFixedAmount();
            }
        });
    }
});
