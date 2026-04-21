const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
    // Food Requests
    getFoodRequests: () => fetch(`${API_BASE_URL}/foodRequests`).then(res => res.json()),
    createFoodRequest: (data) => fetch(`${API_BASE_URL}/foodRequests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
    updateFoodRequest: (id, data) => fetch(`${API_BASE_URL}/foodRequests/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),

    // Donors
    registerDonor: (data) => fetch(`${API_BASE_URL}/donors`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
    getDonors: () => fetch(`${API_BASE_URL}/donors`).then(res => res.json()),

    // Admins
    getAdmins: () => fetch(`${API_BASE_URL}/admins`).then(res => res.json()),

    // NGOs
    registerNGO: (data) => fetch(`${API_BASE_URL}/ngos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
    getNGOs: () => fetch(`${API_BASE_URL}/ngos`).then(res => res.json()),

    // Contact Messages
    sendContactMessage: (data) => fetch(`${API_BASE_URL}/contactMessages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
    getContactMessages: () => fetch(`${API_BASE_URL}/contactMessages`).then(res => res.json()),

    // Notifications
    getNotifications: () => fetch(`${API_BASE_URL}/notifications`).then(res => res.json()),
    createNotification: (data) => fetch(`${API_BASE_URL}/notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(res => res.json()),
};
