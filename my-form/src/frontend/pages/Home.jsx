import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import UserHeader from '../Component/UserHeader'

const Home = () => {
    // const navigate = useNavigate();
    
    // localStorge current login user data
    const currentUser = JSON.parse(localStorage.getItem('currentUser')) || {};

    // Logout function
    const handleLogout = () => {
        localStorage.removeItem('currentUser'); 
        alert('Logout Successful!');
        // navigate('/login'); 
    };

    return (
        <>
        {/* <UserHeader/> */}
        <div className="min-h-screen bg-slate-50">
            {/* main body content  */}
            <div className="max-w-4xl mx-auto mt-10 p-6 text-center">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <h2 className="text-3xl font-extrabold text-slate-800 mb-2">Hello, {currentUser.name}!</h2>
                    <p className="text-slate-500 mb-6">You are logged in as a <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Normal User</span></p>
                    <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                     You are logged in as a normal user,
                      which is why you are seeing this frontend home page. 
                      You do not have permission to edit or delete data; 
                      only the admin can manage data.
                    </p>
                </div>
            </div>
        </div>
        </>
    );
};

export default Home;
