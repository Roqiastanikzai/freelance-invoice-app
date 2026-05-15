let invoices = JSON.parse(localStorage.getItem('invoices')) || [];

function populateClientDropdown() {
    const dropdown = document.getElementById('clientSelect');
    if (!dropdown) return;
    const savedClients = JSON.parse(localStorage.getItem('clients')) || [];
    dropdown.innerHTML = '<option value="" disabled selected>Choose a Client</option>' +
        savedClients.map(client => `<option value="${client.id}">${client.name}</option>`).join('');
}

function calculateTotal(invoiceList) {
    const total = invoiceList.reduce((sum, invoice) => sum + parseFloat(invoice.amount || 0), 0);
    const totalDisplay = document.getElementById('totalAmount');
    if (totalDisplay) {
        totalDisplay.innerText = total.toFixed(2);
    }
    return total;
}

function togglePaid(id) {
    const invoice = invoices.find(inv => inv.id === id);
    if (invoice) {
        invoice.status = invoice.status === 'paid' ? 'unpaid' : 'paid';
        localStorage.setItem('invoices', JSON.stringify(invoices));
        renderInvoices(invoices);
    }
}

function renderInvoices(invoiceList = invoices) {
    const tableBody = document.getElementById('invoiceBody');
    if (!tableBody) return;
    tableBody.innerHTML = '';
    invoiceList.forEach(invoice => {
        tableBody.innerHTML += `
            <tr>
                <td>${invoice.clientId}</td>
                <td>${invoice.service}</td>
                <td>$${parseFloat(invoice.amount || 0).toFixed(2)}</td>
                <td><button onclick="togglePaid('${invoice.id}')">${invoice.status}</button></td>
                <td><button onclick="deleteInvoice('${invoice.id}')">Delete</button></td>
            </tr>
        `;
    });
    calculateTotal(invoiceList);
}

function addNewInvoice(event) {
    event.preventDefault();
    const clientSelect = document.getElementById('clientSelect');
    const serviceInput = document.getElementById('serviceTitle');
    const amountInput = document.getElementById('amount');

    if (!clientSelect || !serviceInput || !amountInput) return;
    if (!clientSelect.value || !serviceInput.value || !amountInput.value) return;

    const newInvoice = {
        id: Date.now().toString(),
        clientId: clientSelect.value,
        service: serviceInput.value,
        amount: amountInput.value,
        status: 'unpaid'
    };

    invoices.push(newInvoice);
    localStorage.setItem('invoices', JSON.stringify(invoices));
    renderInvoices(invoices);
    event.target.reset();
    populateClientDropdown();
}

function deleteInvoice(id) {
    if (confirm('Are you sure you want to delete this invoice?')) {
        invoices = invoices.filter(invoice => invoice.id !== id);
        localStorage.setItem('invoices', JSON.stringify(invoices));
        renderInvoices(invoices);
    }
}

export function getTotalInvoices(invlist) { return invlist.length; }
export function getTotalRevenue(invlist) {
    return invlist.reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
}
export function getInvoicesStats(invList) {
    return {
        paid: invList.filter(inv => inv.status === 'paid').length,
        unpaid: invList.filter(inv => inv.status === 'unpaid').length
    };
}

window.togglePaid = togglePaid;
window.addNewInvoice = addNewInvoice;
window.deleteInvoice = deleteInvoice;

window.addEventListener('DOMContentLoaded', () => {
    populateClientDropdown();
    invoices = JSON.parse(localStorage.getItem('invoices')) || [];
    renderInvoices(invoices);

    const invoiceForm = document.getElementById('invoiceForm');
    if (invoiceForm) {
        invoiceForm.addEventListener('submit', addNewInvoice);
    }
});
