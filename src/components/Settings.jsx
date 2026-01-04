import React, { useRef, useState } from 'react';
import { Download, Upload, AlertTriangle, CheckCircle2 } from 'lucide-react';

const Settings = ({ data, onImport }) => {
    const fileInputRef = useRef(null);
    const [message, setMessage] = useState(null);

    const handleExport = () => {
        const dataStr = JSON.stringify(data, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.download = `progress_app_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.href = url;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        setMessage({ type: 'success', text: 'Backup downloaded successfully!' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleImportClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                // Basic validation
                if (!Array.isArray(importedData.customers) || !Array.isArray(importedData.logs)) {
                    throw new Error("Invalid file format");
                }

                if (confirm("Warning: Restoring a backup will REPLACE all current data. Are you sure?")) {
                    onImport(importedData);
                    setMessage({ type: 'success', text: 'Data restored successfully!' });
                }
            } catch (error) {
                console.error(error);
                setMessage({ type: 'error', text: 'Failed to restore data. Invalid file format.' });
            }
            // Reset input
            e.target.value = '';
        };
        reader.readAsText(file);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8 animate-in">
            <div>
                <h2 className="text-2xl font-bold mb-2">Settings & Backup</h2>
                <p className="text-text-secondary">Manage your application data security.</p>
            </div>

            <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="p-6 border-b border-border">
                    <h3 className="font-bold text-lg mb-1">Backup & Restore</h3>
                    <p className="text-sm text-text-secondary">Save your data to a file, or restore from a previous backup.</p>
                </div>

                <div className="p-6 grid gap-6">
                    {/* Export Section */}
                    <div className="flex items-start justify-between gap-4 p-4 bg-blue-50/50 rounded-lg border border-blue-100">
                        <div>
                            <h4 className="font-semibold text-brand-primary flex items-center gap-2">
                                <Download size={18} />
                                Download Backup
                            </h4>
                            <p className="text-sm text-text-secondary mt-1">
                                Save all customers and logs to your computer.
                            </p>
                        </div>
                        <button
                            onClick={handleExport}
                            className="px-4 py-2 bg-white border border-blue-200 text-brand-primary font-medium rounded-lg hover:bg-blue-50 transition-colors shadow-sm whitespace-nowrap"
                        >
                            Download
                        </button>
                    </div>

                    {/* Import Section */}
                    <div className="flex items-start justify-between gap-4 p-4 bg-orange-50/50 rounded-lg border border-orange-100">
                        <div>
                            <h4 className="font-semibold text-orange-700 flex items-center gap-2">
                                <Upload size={18} />
                                Restore Data
                            </h4>
                            <p className="text-sm text-text-secondary mt-1">
                                Restore data from a backup file. <span className="font-bold text-orange-800">Existing data will be overwritten.</span>
                            </p>
                        </div>
                        <div className="flex flex-col items-end">
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept=".json"
                                className="hidden"
                            />
                            <button
                                onClick={handleImportClick}
                                className="px-4 py-2 bg-white border border-orange-200 text-orange-700 font-medium rounded-lg hover:bg-orange-50 transition-colors shadow-sm whitespace-nowrap"
                            >
                                Restore
                            </button>
                        </div>
                    </div>

                    {message && (
                        <div className={`p-4 rounded-lg flex items-center gap-2 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                            }`}>
                            {message.type === 'success' ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
                            <span className="text-sm font-medium">{message.text}</span>
                        </div>
                    )}
                </div>
            </div>

            <div className="bg-white rounded-xl border border-border shadow-sm p-6 text-center text-text-muted text-sm">
                <p>Application Version 1.1.0</p>
            </div>
        </div>
    );
};

export default Settings;
