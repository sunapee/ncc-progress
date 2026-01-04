const STORAGE_KEY = 'customer_app_data';

const initialState = {
    customers: [
        { id: '1', name: 'Acme Corp' },
        { id: '2', name: 'Globex Inc' },
    ],
    logs: [
        { id: '101', customerId: '1', date: '2023-10-25', type: 'short', subject: 'Initial Meeting', content: 'Discussed requirements.' },
        { id: '102', customerId: '1', date: '2023-10-27', type: 'long', subject: 'Quote Sent', content: 'Sent quote #Q1001.' },
    ],
};

export const getStore = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : initialState;
};

export const saveStore = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const generateId = () => Math.random().toString(36).substr(2, 9);
