import React from 'react';
import { Bell, Search } from 'lucide-react';

const Header = ({ title }) => {
    return (
        <header className="h-20 px-8 flex items-center justify-between glass-panel sticky top-0 z-40 border-b border-white/50 ml-[280px]">
            <h2 className="text-2xl font-bold text-slate-800 font-display">
                {title.charAt(0).toUpperCase() + title.slice(1)}
            </h2>

            <div className="flex items-center gap-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="input-field pl-10 w-64 text-sm"
                    />
                </div>

                <button className="relative w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-500 hover:text-primary shadow-sm hover:shadow-md transition-all">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-slate-800">Admin User</p>
                        <p className="text-xs text-slate-500">Principal</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-secondary to-primary shadow-md border-2 border-white cursor-pointer hover:scale-105 transition-transform">
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
