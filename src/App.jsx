import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import CustomerList from './components/CustomerList';
import CustomerDetail from './components/CustomerDetail';
import { getStore, saveStore, generateId } from './store';

import Settings from './components/Settings';

function App() {
    const [data, setData] = useState({ customers: [], logs: [] });
    const [view, setView] = useState('list'); // 'list' | 'detail' | 'settings'
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    // Load data on mount
    useEffect(() => {
        const storeData = getStore();
        setData(storeData);
    }, []);

    // Save data whenever it changes
    useEffect(() => {
        if (data.customers.length > 0 || data.logs.length > 0) {
            saveStore(data);
        }
    }, [data]);

    const handleSelectCustomer = (customer) => {
        setSelectedCustomer(customer);
        setView('detail');
    };

    const handleNavigate = (newView) => {
        setView(newView);
        if (newView !== 'detail') {
            setSelectedCustomer(null);
        }
    };

    const handleBack = () => {
        setSelectedCustomer(null);
        setView('list');
    };

    const handleImportData = (importedData) => {
        setData(importedData);
        saveStore(importedData); // Force save immediately
    };

    const handleAddLog = (logData) => {
        const newLog = {
            id: generateId(),
            customerId: selectedCustomer.id,
            ...logData
        };

        setData(prev => ({
            ...prev,
            logs: [newLog, ...prev.logs]
        }));
    };

    const handleAddCustomer = () => {
        const name = prompt("Enter customer name:");
        if (!name) return;

        const newCustomer = {
            id: generateId(),
            name
        };

        setData(prev => ({
            ...prev,
            customers: [...prev.customers, newCustomer]
        }));
    };

    const getCustomerLogs = (customerId) => {
        return data.logs
            .filter(log => log.customerId === customerId)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
    };

    const handleDeleteCustomer = (e, customerId) => {
        e.stopPropagation();
        if (!confirm("Are you sure you want to delete this customer? All logs will be lost.")) return;

        setData(prev => ({
            customers: prev.customers.filter(c => c.id !== customerId),
            logs: prev.logs.filter(l => l.customerId !== customerId)
        }));

        if (selectedCustomer?.id === customerId) {
            setSelectedCustomer(null);
            setView('list');
        }
    };

    const handleDeleteLog = (logId) => {
        if (!confirm("Are you sure you want to delete this log?")) return;

        setData(prev => ({
            ...prev,
            logs: prev.logs.filter(l => l.id !== logId)
        }));
    };

    return (
        <Layout onNavigate={handleNavigate} currentView={view}>
            {view === 'settings' && (
                <Settings data={data} onImport={handleImportData} />
            )}

            {view === 'list' && (
                <>
                    <CustomerList
                        customers={data.customers}
                        onSelectCustomer={handleSelectCustomer}
                        onAddCustomer={handleAddCustomer}
                        onDeleteCustomer={handleDeleteCustomer}
                    />
                </>
            )}

            {view === 'detail' && selectedCustomer && (
                <CustomerDetail
                    customer={selectedCustomer}
                    logs={getCustomerLogs(selectedCustomer.id)}
                    onBack={handleBack}
                    onAddLog={handleAddLog}
                    onUpdateLog={(updatedLog) => {
                        setData(prev => ({
                            ...prev,
                            logs: prev.logs.map(log =>
                                log.id === updatedLog.id ? { ...log, ...updatedLog } : log
                            )
                        }));
                    }}
                    onDeleteLog={handleDeleteLog}
                />
            )}
        </Layout>
    );
}

export default App;
