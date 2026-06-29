import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminActions from '../Component/AdminAction'; 
import Header from '../Component/Header'
import StatsCard from '../Component/StateCard';
import AddUserModal from '../Component/AddUserModal';
import UserChart from '../Component/UserChart';

const DashBord = () => {
    const [users, setUsers] = useState([]); 
    const [isEditOpen, setIsEditOpen] = useState(false); 
    const [selectedUser, setSelectedUser] = useState(null);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [adminName,setAdminName] = useState(''); 
    const navigate = useNavigate();
    

    useEffect(() => {
        const allUsers = JSON.parse(localStorage.getItem('users')) || [];
        setUsers(allUsers);
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if(currentUser){
            setAdminName(currentUser.name);
        }
    }, []);
    //logout function
const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
        localStorage.removeItem('currentUser');
        alert("Logout successfully!");
        navigate('/login'); 
    }
};


    const totalUsers = users.length;

    const activeUsersCount = users.filter(
        user => user.status === 'Active'
    ).length;

    const deactiveUsersCount = users.filter(
        user => user.status === 'Deactivated' || !user.status
    ).length;

    
    const getFilteredUsers = () => {
        return users.filter(user => user.role !== 'Admin');
    };

    const filteredUsers = getFilteredUsers();

    const handleDelete = (id, role) => {
        if (role === 'Admin') {
            alert("You are an admin; you cannot delete your own account!");
            return;
        }

        if (window.confirm("are you sure delete?")) {
            const updatedUsers = users.filter((user) => user.id !== id);
            localStorage.setItem('users', JSON.stringify(updatedUsers));
            setUsers(updatedUsers);
            alert("user is sucssefully Deleted!");
        }
    };

    const handleUpdate = (e) => {
        e.preventDefault();

        if(selectedUser === 'Admin' && selectedUser.status === 'Deactivated'){
            alert('your is Admin your Account Deactivated!')
            return;
        }

        const updatedUsers = users.map((user) => {
            return user.id === selectedUser.id ? selectedUser : user;
        });

        localStorage.setItem('users', JSON.stringify(updatedUsers));
        setUsers(updatedUsers);
        
        setIsEditOpen(false); 
        setSelectedUser(null);
        alert("User Data is Sucssufully Upadate!");
    };

    return (
        <>
        {/* header send to state */}
        <Header activeTab={activeTab} setActiveTab={setActiveTab} setViewType={() => {}} adminName={adminName} onLogout={handleLogout} />
        
        <div className="min-h-screen bg-slate-100 p-4">
            <div className="max-w-6xl mx-auto mt-4">

                {/* ----------------------------------------------------------------- */}
                {activeTab === 'dashboard' && (
    <div>
        <h2 className="text-xl font-bold text-slate-700 mb-6">Overview Analytics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            
        
            <StatsCard 
                title="Total Users" 
                count={totalUsers} 
                icon="👥" 
                onClick={() => { setActiveTab('users'); setViewType('all'); }} 
                isActive={false} 
            />
            
        
            <StatsCard 
                title="Active Users" 
                count={activeUsersCount} 
                icon="🟢" 
                onClick={() => { setActiveTab('users'); setViewType('active'); }} 
                isActive={false} 
            />
            
        
            <StatsCard 
                title="Deactive Users" 
                count={deactiveUsersCount} 
                icon="🟡" 
                onClick={() => { setActiveTab('users'); setViewType('deactive'); }} 
                isActive={false} 
            />
        </div>

                        <UserChart users={users}/>
                    </div>
                )}


                {/* ----------------------------------------------------------------- */}
            
                {activeTab === 'users' && (
                    <>
                        {/* title and button seaction*/}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                            <h2 className="text-xl font-bold text-slate-700">Registered Users List</h2>
                            <button 
                                onClick={() => setIsAddOpen(true)} 
                                className="bg-slate-950 hover:bg-slate-900 text-white font-medium px-6 py-2.5 rounded-xl shadow-md border border-slate-800 active:scale-95 transition duration-200"
                            >
                                ➕ Add New User
                            </button>
                        </div>

                        {/* main tabel*/}
                        <div className="bg-white rounded-2xl shadow overflow-hidden">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-slate-800 text-white uppercase text-sm font-medium">
                                    <tr>
                                        <th className="p-4">Full Name</th>
                                        <th className="p-4">Email</th>
                                        <th className="p-4">Phone</th>
                                        <th className="p-4">Role</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4 text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200">
                                    {filteredUsers.map((user) => {
                                        return (
                                            <tr key={user.id} className="hover:bg-slate-50 transition">
                                                <td className="p-4 font-medium text-slate-800">{user.name}</td>
                                                <td className="p-4 text-slate-600">{user.email}</td>
                                                <td className="p-4 text-slate-600">{user.phone}</td>
                                                <td className="p-4">{user.role}</td>
                                                <td className="p-4">{user.status || 'Deactivated'}</td>
                                                <td className="p-4 text-center">
                                                    <AdminActions 
                                                        isEditOpen={isEditOpen}
                                                        setIsEditOpen={setIsEditOpen}
                                                        selectedUser={selectedUser}
                                                        setSelectedUser={setSelectedUser}
                                                        handleUpdate={handleUpdate}
                                                        handleDelete={handleDelete}
                                                        user={user}
                                                    />
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>
        </div>

        {/* new user add model */}
        <AddUserModal 
            isOpen={isAddOpen} 
            onClose={() => setIsAddOpen(false)} 
            onUserAdded={(updatedList) => setUsers(updatedList)} 
        />
        </>
    );
};

export default DashBord;
