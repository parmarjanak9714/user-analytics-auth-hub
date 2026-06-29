import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {

    // save the form data use the state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: ''
    });
    const navigate = useNavigate();

    // form submit and start function
    const heandleSubmit = (e) => {
        e.preventDefault();
        
        //localStorage in old data show otherwise show the emty array
        const existingUsers = JSON.parse(localStorage.getItem('users')) || [];
        
        // email cheking
        const isEmailExist = existingUsers.some(user => user.email === formData.email);
        if (isEmailExist) {
            alert('Your Email Already Registered!');
            return;
        }

        // localStorage emty 1st user is admin and aafter register all normal user 
        const userRole = existingUsers.length === 0 ? 'Admin' : 'User';
        // change 1st users is active aafter users Deactivated
        const userStatus = userRole === 'Admin' ? 'Active' : 'Deactivated';

        const todayDate = new Date().toISOString().split('T')[0];

        //new user set the uniq id 
        const newUser = {
            ...formData,
            id: Date.now(),
            role: userRole,
            status: userStatus,
            registerAt:todayDate
        };

        //new user add last 
        existingUsers.push(newUser);
        
        // array convet to plain text
        localStorage.setItem('users', JSON.stringify(existingUsers));

        // set the role and show the msg
        if (userRole === 'Admin') {
            alert('Congress! You are the 1st user in this App & Your role is Admin');
        } else {
            alert('Registration successfully completed! You joined as a User');
        }

        // last send to login page
        navigate('/login');
    }

    return (
        // પ્રીમિયમ ડાર્ક મોડ અને રિયલ-વર્લ્ડ ડેશબોર્ડ જેવું બેકગ્રાઉન્ડ
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6 font-sans relative overflow-hidden">
            
            {/* બેકગ્રાઉન્ડને જીવંત લુક આપવા માટે બ્લર સર્કલ ઇફેક્ટ */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>

            {/* મેઈન ફોર્મ કાર્ડ - સ્લીક બોર્ડર અને પ્રીમિયમ વ્હાઇટ અક્ષરો */}
            <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-800/80 w-full max-w-md relative z-10">
                
                {/* લોગો આઇકોન અને હેડિંગ */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 mb-3 shadow-[0_0_20px_rgba(79,70,229,0.1)]">
                        <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-white">Create an Account</h2>
                    <p className="text-sm text-slate-400 mt-1">Get started with your free account today.</p>
                </div>

                <form onSubmit={heandleSubmit} className="space-y-5">
                    {/* ૧. Full Name Field */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Full Name</label>
                        <input
                            type="text" required
                            className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    {/* ૨. Email Address Field */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
                        <input
                            type="email" required
                            className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
                            placeholder="hello@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    {/* ૩. Password Field */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Password</label>
                        <input
                            type="password" required
                            className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    {/* ૪. Phone Number Field */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Phone Number</label>
                        <input
                            type="tel" required pattern="[0-9]{10}"
                            className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
                            placeholder="10 digit mobile number"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    {/* Submit Button - રિયલ સેડ અને ગ્રેડિએન્ટ ઇફેક્ટ */}
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:bg-indigo-500 transition-all shadow-[0_4px_20px_rgba(79,70,229,0.3)] active:scale-[0.98] text-sm mt-2"
                    >
                        Create Account
                    </button>
                </form>

                {/* Login link */}
                <p className="text-sm text-center text-slate-400 mt-6 border-t border-slate-800/60 pt-4">
                    Already have an account? <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline ml-1">Login here</Link>
                </p>
            </div>
        </div>
    )
}

export default Register
