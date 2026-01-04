import React, { useState } from 'react';
import { ArrowLeft, Plus, Calendar, Trash2, Paperclip, X, Clock, Target, Edit2 } from 'lucide-react';

const CustomerDetail = ({ customer, logs, onBack, onAddLog, onUpdateLog, onDeleteLog }) => {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({ date: '', subject: '', content: '', type: 'short', attachments: [] });
    const [editingLogId, setEditingLogId] = useState(null);
    const [filterType, setFilterType] = useState('all');

    // Get today's date for default
    React.useEffect(() => {
        if (!editingLogId) {
            const today = new Date().toISOString().split('T')[0];
            setFormData(prev => ({ ...prev, date: today }));
        }
    }, [editingLogId]);

    const handleEditClick = (log) => {
        setFormData({
            date: log.date,
            subject: log.subject,
            content: log.content,
            type: log.type || 'short',
            attachments: log.attachments || []
        });
        setEditingLogId(log.id);
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingLogId(null);
        setFormData({
            date: new Date().toISOString().split('T')[0],
            subject: '',
            content: '',
            type: 'short',
            attachments: []
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.subject || !formData.content) return;

        if (editingLogId) {
            onUpdateLog({ ...formData, id: editingLogId });
        } else {
            onAddLog({ ...formData });
        }

        handleCloseForm();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 500 * 1024) {
            alert("File is too large using Local Storage (max 500KB).");
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData(prev => ({
                ...prev,
                attachments: [...(prev.attachments || []), {
                    id: Math.random().toString(36).substr(2, 9),
                    name: file.name,
                    data: reader.result
                }]
            }));
        };
        reader.readAsDataURL(file);
    };

    const removeAttachment = (id) => {
        setFormData(prev => ({
            ...prev,
            attachments: prev.attachments.filter(a => a.id !== id)
        }));
    };

    const filteredLogs = logs.filter(log => {
        if (filterType === 'all') return true;
        return log.type === filterType;
    });

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center gap-4 mb-4">
                <button
                    onClick={onBack}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft size={20} />
                </button>
                <div>
                    <h2 className="text-2xl font-bold">{customer.name}</h2>
                </div>
                <div className="ml-auto">
                    <button
                        onClick={() => {
                            setEditingLogId(null);
                            setFormData({
                                date: new Date().toISOString().split('T')[0],
                                subject: '',
                                content: '',
                                type: 'short',
                                attachments: []
                            });
                            setIsFormOpen(true);
                        }}
                        className="bg-white text-text-main border border-border px-4 py-2 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all font-medium flex items-center gap-2 shadow-sm"
                    >
                        <Plus size={18} />
                        Add Log
                    </button>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 border-b border-border pb-1 mb-6">
                <button
                    onClick={() => setFilterType('all')}
                    className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors border-b-2 ${filterType === 'all' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-text-secondary hover:text-text-main'}`}
                >
                    All Logs
                </button>
                <button
                    onClick={() => setFilterType('short')}
                    className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors border-b-2 ${filterType === 'short' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-text-secondary hover:text-text-main'}`}
                >
                    Short Term
                </button>
                <button
                    onClick={() => setFilterType('long')}
                    className={`px-4 py-2 text-sm font-medium rounded-t-md transition-colors border-b-2 ${filterType === 'long' ? 'border-brand-primary text-brand-primary' : 'border-transparent text-text-secondary hover:text-text-main'}`}
                >
                    Long Project
                </button>
            </div>

            {/* Progress Timeline/List */}
            <div className="space-y-6 pl-4 border-l-2 border-border ml-2">
                {filteredLogs.length === 0 ? (
                    <div className="text-text-muted italic pl-4">No logs found for this filter.</div>
                ) : (
                    filteredLogs.map((log) => (
                        <div key={log.id} className="relative pl-6 pb-2">
                            {/* Dot */}
                            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-4 ${log.type === 'long' ? 'bg-purple-100 border-purple-500' : 'bg-white border-brand-primary'
                                }`} />

                            <div className="bg-white p-6 rounded-xl border border-border shadow-sm group hover:shadow-md transition-all">
                                <div className="flex justify-between items-start mb-3">
                                    <div className="flex items-center gap-3">
                                        <h4 className="font-bold text-lg text-text-main">{log.subject}</h4>
                                        {/* Type Badge */}
                                        <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 tracking-wide ${log.type === 'long'
                                            ? 'bg-purple-50 text-purple-700 border border-purple-100'
                                            : 'bg-blue-50 text-blue-700 border border-blue-100'
                                            }`}>
                                            {log.type === 'long' ? <Target size={10} /> : <Clock size={10} />}
                                            {log.type === 'long' ? 'Project' : 'Short'}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="flex items-center gap-1.5 text-xs font-semibold text-text-muted bg-gray-50 px-2.5 py-1.5 rounded-md border border-border/50">
                                            <Calendar size={12} />
                                            {log.date}
                                        </div>
                                        <button
                                            onClick={() => handleEditClick(log)}
                                            className="text-blue-400 hover:text-blue-600 hover:bg-blue-50 p-1.5 rounded-md transition-all opacity-0 group-hover:opacity-100"
                                            title="Edit Log"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => onDeleteLog(log.id)}
                                            className="text-red-400 hover:text-red-600 hover:bg-red-50 p-1.5 rounded-md transition-all opacity-0 group-hover:opacity-100"
                                            title="Delete Log"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-text-secondary leading-relaxed mb-4 text-[0.95rem]">
                                    {log.content.split('\n').map((line, i) => (
                                        <React.Fragment key={i}>
                                            {line}
                                            {i < log.content.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </div>

                                {/* Attachments Display */}
                                {log.attachments && log.attachments.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/50">
                                        {log.attachments.map(att => (
                                            <a
                                                key={att.id}
                                                href={att.data}
                                                download={att.name}
                                                className="flex items-center gap-2 text-xs bg-gray-50 hover:bg-gray-100 text-text-secondary px-3 py-2 rounded-lg transition-colors border border-border/50 hover:border-border"
                                            >
                                                <Paperclip size={14} />
                                                <span className="max-w-[150px] truncate font-medium">{att.name}</span>
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Modal for Add Log */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in">
                    <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg border border-border/50">
                        <h3 className="text-lg font-bold mb-4">{editingLogId ? 'Edit Progress Log' : 'Add Progress Log'}</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Type Selection */}
                            <div className="flex gap-4 p-1 bg-gray-100 rounded-lg">
                                <label className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md cursor-pointer transition-all text-sm font-medium ${formData.type === 'short' ? 'bg-white shadow text-brand-primary' : 'text-text-secondary hover:text-text-main'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value="short"
                                        checked={formData.type === 'short'}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        className="hidden"
                                    />
                                    <Clock size={16} />
                                    Short Term
                                </label>
                                <label className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md cursor-pointer transition-all text-sm font-medium ${formData.type === 'long' ? 'bg-white shadow text-purple-600' : 'text-text-secondary hover:text-text-main'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="type"
                                        value="long"
                                        checked={formData.type === 'long'}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                        className="hidden"
                                    />
                                    <Target size={16} />
                                    Long Project
                                </label>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Date</label>
                                <input
                                    type="date"
                                    value={formData.date}
                                    onChange={e => setFormData({ ...formData, date: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Subject</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Project Kickoff"
                                    value={formData.subject}
                                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Content</label>
                                <textarea
                                    rows={4}
                                    placeholder="Details about the progress..."
                                    value={formData.content}
                                    onChange={e => setFormData({ ...formData, content: e.target.value })}
                                    required
                                />
                            </div>

                            {/* Attachments Input */}
                            <div>
                                <label className="block text-sm font-medium mb-1">Attachments</label>
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2">
                                        <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-text-secondary px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                                            <Paperclip size={16} />
                                            Attach File
                                            <input
                                                type="file"
                                                className="hidden"
                                                onChange={handleFileChange}
                                            />
                                        </label>
                                        <span className="text-xs text-text-muted">(Max 500KB)</span>
                                    </div>

                                    {formData.attachments.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {formData.attachments.map(att => (
                                                <div key={att.id} className="flex items-center gap-1 bg-brand-primary/10 text-brand-primary px-2 py-1 rounded text-xs">
                                                    <span className="max-w-[120px] truncate">{att.name}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeAttachment(att.id)}
                                                        className="hover:text-brand-hover p-0.5"
                                                    >
                                                        <X size={12} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 mt-6">
                                <button
                                    type="button"
                                    onClick={handleCloseForm}
                                    className="px-4 py-2 text-sm font-medium hover:bg-gray-100 rounded-md"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 text-sm font-medium bg-brand-primary text-white rounded-md hover:bg-brand-hover"
                                >
                                    Save Log
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomerDetail;
