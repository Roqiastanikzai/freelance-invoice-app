export let clients = JSON.parse(localStorage.getItem('clients')) || [];

export function addNewClient(event) {
    event.preventDefault();
    const inputName = document.getElementById('clientName').value;
    const inputEmail = document.getElementById('clientEmail').value;
    const inputCompany = document.getElementById('clientCompany') ? document.getElementById('clientCompany').value : '';
    const inputNotes = document.getElementById('clientNotes') ? document.getElementById('clientNotes').value : '';

    if (!inputName || !inputEmail) {
        alert('Please fill in both Name and Email.');
        return;
    }

    const newClient = {
        id: Date.now().toString(),
        name: inputName,
        email: inputEmail,
        company: inputCompany,
        notes: inputNotes
    };

    clients.push(newClient);
    localStorage.setItem('clients', JSON.stringify(clients));
    renderClients(clients);
    event.target.reset();
}

export function renderClients(clientsList) {
    const tableBody = document.getElementById('clientTableBody');
    if (!tableBody) return;
    tableBody.innerHTML = clientsList.map(client => `
        <tr>
            <td>${client.name}</td>
            <td>${client.email}</td>
            <td>
                <button onclick="editClient('${client.id}')">Edit</button>
                <button onclick="deleteClient('${client.id}')">Delete</button>
            </td>
        </tr>
    `).join('');
}

export function deleteClient(id) {
    if (confirm('Are you sure you want to delete this client?')) {
        clients = clients.filter(client => client.id !== id);
        localStorage.setItem('clients', JSON.stringify(clients));
        renderClients(clients);
    }
}

function editClient(id) {
    const client = clients.find(c => c.id === id);
    if (client) {
        const newName = prompt('Update Name:', client.name);
        const newEmail = prompt('Update Email:', client.email);
        if (newName && newEmail) {
            client.name = newName;
            client.email = newEmail;
            localStorage.setItem('clients', JSON.stringify(clients));
            renderClients(clients);
        }
    }
}

export function getTotalClients(clientsArray) {
    return clientsArray.length;
}

window.addNewClient = addNewClient;
window.editClient = editClient;
window.deleteClient = deleteClient;

window.addEventListener('DOMContentLoaded', () => {
    renderClients(clients);
});