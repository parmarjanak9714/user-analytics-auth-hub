import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  // email and password save the state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  // this function run after submit form
  const handleLogin = (e) => {
    e.preventDefault();

    const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

    const matchedUser = existingUsers.find(
      (user) => user.email === email && user.password === password
    );

    if (matchedUser) {
      if(matchedUser.status === 'Deactivated'){
        alert('Your account is deactivated, please contact admin');
        return;
      }

      //today date
      const todayDate = new Date().toISOString().split('T')[0];

      // login user update is usres data in new date
      const updatedUsersList = existingUsers.map(user => {
        if (user.email === matchedUser.email) {
          return { ...user, lastLoginAt: todayDate }; //save the login date 
        }
        return user;
      });
      localStorage.setItem('users', JSON.stringify(updatedUsersList));

      // current login user date is update
      const userWithTime = { ...matchedUser, lastLoginAt: todayDate };
      localStorage.setItem('currentUser', JSON.stringify(userWithTime));

      alert(`login is sucessfully, ${matchedUser.name}`);

      if (matchedUser.role === 'Admin') {
        navigate('/dashbord'); 
      } else {
        navigate('/home'); 
      }
    } else {
      alert('Chek the email and password');
    }
  };

  return (
    
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6 font-sans relative overflow-hidden">
      
      
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      
      <div className="bg-slate-900/40 backdrop-blur-xl p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-slate-800/80 w-full max-w-md relative z-10">
        
        
        <div className="text-center mb-8">
  
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-500/10 text-indigo-400 rounded-xl border border-indigo-500/20 mb-3 shadow-[0_0_20px_rgba(79,70,229,0.1)]">
            <svg xmlns="http://w3.org" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">Login to Your Account</h2>
          <p className="text-sm text-slate-400 mt-1">Enter your credentials to access your dashboard.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          {/* ૧. Email Address Input */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Email Address</label>
            <input
              type="email" required
              className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
              placeholder="hello@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* ૨. Password Input */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Password</label>
              <a href="#forgot" className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline transition-colors">Forgot Password?</a>
            </div>
            <input
              type="password" required
              className="w-full bg-slate-950/60 border border-slate-800 text-slate-200 px-4 py-2.5 rounded-xl placeholder-slate-600 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 transition-all text-sm"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-semibold hover:bg-indigo-500 transition-all shadow-[0_4px_20px_rgba(79,70,229,0.3)] active:scale-[0.98] text-sm mt-2"
          >
            Login
          </button>
        </form>

        {/* Register Link Box */}
        <p className="text-sm text-center text-slate-400 mt-6 border-t border-slate-800/60 pt-4">
          Don't have an account? <Link to="/register" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline ml-1">Register here</Link>
        </p>
      </div>
    </div>
  );
}
