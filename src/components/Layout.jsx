import React from 'react';
import { Users, BarChart3, Settings } from 'lucide-react';

const Layout = ({ children, onNavigate, currentView }) => {
    return (
        <div className="flex h-screen bg-bg-main overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 glass-panel flex flex-col z-10 shadow-lg">
                <div className="p-8">
                    <h1 className="font-bold text-2xl flex items-center gap-3 tracking-tight">
                        <div className="bg-brand-primary text-white p-2 rounded-lg shadow-md">
                            <BarChart3 size={24} />
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600" style={{ backgroundImage: 'linear-gradient(to right, #111827, #4b5563)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
                            Progress
                        </span>
                    </h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <button
                        onClick={() => onNavigate('list')}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-xl transition-all font-semibold ${currentView === 'list' || currentView === 'detail'
                            ? 'bg-brand-light text-brand-primary shadow-sm'
                            : 'text-text-secondary hover:bg-white/50 hover:text-text-main'
                            }`}
                    >
                        <Users size={20} />
                        <span>Customers</span>
                    </button>
                    <button
                        onClick={() => onNavigate('settings')}
                        className={`w-full flex items-center gap-3 p-3.5 rounded-xl transition-all font-semibold ${currentView === 'settings'
                            ? 'bg-brand-light text-brand-primary shadow-sm'
                            : 'text-text-secondary hover:bg-white/50 hover:text-text-main'
                            }`}
                    >
                        <Settings size={20} />
                        <span>Settings</span>
                    </button>
                </nav>

                <div className="p-6 border-t border-border/50 text-xs text-text-muted font-medium">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        System Online v1.0.0
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8 max-w-5xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default Layout;
