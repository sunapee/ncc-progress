import React from 'react';
import { ChevronRight, Building2, Trash2 } from 'lucide-react';

const CustomerList = ({ customers, onSelectCustomer, onAddCustomer, onDeleteCustomer }) => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Customers</h2>
                <button
                    onClick={onAddCustomer}
                    className="bg-white text-text-main border border-border px-4 py-2 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all font-medium shadow-sm"
                >
                    + New Customer
                </button>
            </div>

            <div className="grid gap-4">
                {customers.map((customer) => (
                    <div
                        key={customer.id}
                        onClick={() => onSelectCustomer(customer)}
                        className="group bg-white p-6 rounded-xl border border-border card-hover cursor-pointer relative"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2 mb-1 group-hover:text-brand-primary transition-colors">
                                    <Building2 size={18} className="text-text-muted" />
                                    {customer.name}
                                </h3>
                                <div className="text-sm text-text-secondary">
                                    {/* Status removed */}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onDeleteCustomer(e, customer.id);
                                    }}
                                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors opacity-0 group-hover:opacity-100"
                                    title="Delete Customer"
                                >
                                    <Trash2 size={18} />
                                </button>
                                <ChevronRight className="text-text-muted group-hover:text-brand-primary" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerList;
