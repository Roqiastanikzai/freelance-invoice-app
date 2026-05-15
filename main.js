import { getTotalClients } from './clients.js';
import { getTotalInvoices, getTotalRevenue, getInvoicesStats } from './invoices.js';

async function fetchQuote() {
    const url = 'https://quotes.rest/qod';
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('API network failure');
        const data = await response.json();
        const quote = data.contents?.quotes?.[0];
        return {
            text: quote?.quote || 'Keep pushing forward!',
            author: quote?.author || 'Daily motivation'
        };
    } catch (error) {
        console.error('Quotes API failed, using fallback:', error);
        return {
            text: 'Keep pushing forward!',
            author: 'Daily motivation'
        };
    }
}

function updateDashboardUI(quoteData) {
    const currentClients = JSON.parse(localStorage.getItem('clients')) || [];
    const currentInvoices = JSON.parse(localStorage.getItem('invoices')) || [];
    const invoiceStats = getInvoicesStats(currentInvoices);

    const totalClientsEl = document.getElementById('total-clients');
    const totalInvoicesEl = document.getElementById('total-invoices');
    const totalRevenueEl = document.getElementById('total-revenue');
    const paidCountEl = document.getElementById('paid-count');
    const unpaidCountEl = document.getElementById('unpaid-count');
    const quoteTextEl = document.getElementById('quote-text');
    const quoteAuthorEl = document.getElementById('quote-author');

    if (totalClientsEl) totalClientsEl.innerText = getTotalClients(currentClients);
    if (totalInvoicesEl) totalInvoicesEl.innerText = getTotalInvoices(currentInvoices);
    if (totalRevenueEl) totalRevenueEl.innerText = `$${getTotalRevenue(currentInvoices).toFixed(2)}`;
    if (paidCountEl) paidCountEl.innerText = invoiceStats.paid;
    if (unpaidCountEl) unpaidCountEl.innerText = invoiceStats.unpaid;
    if (quoteTextEl) quoteTextEl.innerText = `"${quoteData.text}"`;
    if (quoteAuthorEl) quoteAuthorEl.innerText = `- ${quoteData.author || 'Unknown'}`;
}

window.addEventListener('DOMContentLoaded', async () => {
    const quoteData = await fetchQuote();
    updateDashboardUI(quoteData);
});