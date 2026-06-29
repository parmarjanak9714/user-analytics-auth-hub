import React from 'react';

const Header = ({ activeTab, setActiveTab, setViewType ,adminName ,onLogout }) => {
    return (
        <header className="bg-slate-800 text-white shadow-md">
            {/* Header main container*/}
            <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                
                {/* left side logo and title */}
                <div className="text-xl font-bold tracking-wide">
                    Admin <span className="text-indigo-400">Panel</span>
                </div>

                {/*center 2 link dashbord and users */}
                <div className="flex items-center space-x-6">
                    <button 
                        onClick={() => { setActiveTab('dashboard'); setViewType('none'); }}
                        className={`font-semibold pb-1 border-b-2 transition duration-200 ${
                            activeTab === 'dashboard' ? 'text-indigo-400 border-indigo-400' : 'text-slate-400 border-transparent hover:text-white'
                        }`}
                    >
                        Dashboard
                    </button>
                    <button 
                        onClick={() => setActiveTab('users')}
                        className={`font-semibold pb-1 border-b-2 transition duration-200 ${
                            activeTab === 'users' ? 'text-indigo-400 border-indigo-400' : 'text-slate-400 border-transparent hover:text-white'
                        }`}
                    >
                        Users
                    </button>
                </div>

                <div className="flex items-center space-x-4">
    <div className="text-sm font-medium text-slate-300">
        Welcome, <span className="text-white font-semibold">{adminName || 'Admin'}</span>
    </div>
    <button 
        onClick={onLogout}
        className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md active:scale-95 transition duration-150"
    >
        Logout
    </button>
</div>

            </div>
        </header>
    );
};

export default Header;
