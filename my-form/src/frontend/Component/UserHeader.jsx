import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

const UserHeader = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    
    // LocalStorage mathi user data melvavo
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};

    // Logout function
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to logout?")) {
            localStorage.removeItem('currentUser');
            alert('Logout Successful!');
            navigate('/login');
        }
    };

    // Active link check karva mate nu helper function
    const isActive = (path) => location.pathname === path ? 'text-white border-white' : 'text-blue-100 hover:text-white border-transparent';

    return (
        <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4 sm:px-8 py-3.5 flex justify-between items-center shadow-md sticky top-0 z-50">
            
            {/* Left Side: Premium Brand Logo */}
            <div className="flex items-center gap-2">
                <div className="bg-white text-blue-600 p-1.5 rounded-lg shadow-inner flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://w3.org">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
                <p  className="text-xl font-extrabold tracking-tight hover:opacity-90 transition">
                    Nexus<span className="text-blue-200 font-light">Craft</span>
                </p>
            </div>

            {/* Center Side: Standard Website Navigation Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide">
                <Link to="/home" className={`transition duration-150 py-1 border-b-2 ${isActive('/')}`}>Home</Link>
                <Link to="/about" className={`transition duration-150 py-1 border-b-2 ${isActive('/about')}`}>About</Link>
                <Link to="/services" className={`transition duration-150 py-1 border-b-2 ${isActive('/services')}`}>Services</Link>
                <Link to="/contact" className={`transition duration-150 py-1 border-b-2 ${isActive('/contact')}`}>Contact</Link>
            </div>
            
            {/* Right Side: User Controls & Mobile Toggle */}
            <div className="flex items-center gap-4">
                {/* User Avatar & Name */}
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-indigo-500 border border-white/30 flex items-center justify-center font-bold text-sm text-white uppercase shadow-sm">
                        {currentUser.name ? currentUser.name.charAt(0) : 'U'}
                    </div>
                    <span className="text-blue-50 font-medium text-sm hidden sm:inline-block max-w-[100px] truncate">
                        {currentUser.name || 'User'}
                    </span>
                </div>
                
                {/* Logout Button */}
                <button 
                    onClick={handleLogout}
                    className="bg-white/10 hover:bg-white text-white hover:text-blue-600 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 duration-150 border border-white/20 hover:border-transparent"
                >
                    Logout
                </button>

                {/* Mobile Hamburger Button */}
                <button 
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="md:hidden p-1.5 rounded-md hover:bg-white/10 transition"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isMenuOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-indigo-800 border-t border-indigo-900 md:hidden flex flex-col p-4 space-y-2.5 shadow-xl font-medium">
                    <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:bg-indigo-700/50 p-2 rounded transition">Home</Link>
                    <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:bg-indigo-700/50 p-2 rounded transition">About</Link>
                    <Link to="/services" onClick={() => setIsMenuOpen(false)} className="hover:bg-indigo-700/50 p-2 rounded transition">Services</Link>
                    <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:bg-indigo-700/50 p-2 rounded transition">Contact</Link>
                </div>
            )}
            
        </nav>
    );
};

export default UserHeader;
