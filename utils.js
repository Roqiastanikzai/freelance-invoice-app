const API_URL = 'https://randomuser.me/api/?results=5';

export async function fetchInitialClients() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();

        const clients = data.results.map(user => ({
            id: crypto.randomUUID(),
            name: `${user.name.first} ${user.name.last}`,
            email: user.email,
            company: 'Freelance Inc.',
            notes: ''
        }));

        localStorage.setItem('clients', JSON.stringify(clients));
        return clients;
    } catch (error) {
        console.error('Failed to fetch clients:', error);
        return [];
    }
}
