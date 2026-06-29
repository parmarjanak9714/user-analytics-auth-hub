import React, { useState } from 'react';

const AddUserModal = ({ isOpen, onClose, onUserAdded }) => {
    //form inuput save data
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        role: 'User', 
        status: 'Deactivated' 
    });

    if (!isOpen) return null; 

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

        const handleSubmit = (e) => {
        e.preventDefault();
        
        const allUsers = JSON.parse(localStorage.getItem('users')) || [];
        
        //today date 
        const todayDate = new Date().toISOString().split('T')[0];

        const newUser = {
            id: Date.now(),
            ...formData,
            registerAt: todayDate 
        };

        const updatedUsers = [...allUsers, newUser];
        localStorage.setItem('users', JSON.stringify(updatedUsers));
        
        alert("New User Add Sucussefully!");
        onUserAdded(updatedUsers);
        onClose();
        setFormData({ name: '', email: '', phone: '', role: 'User', status: 'Active' });
    };


    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white p-6 rounded-2xl max-w-md w-full shadow-2xl">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Add New User</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Full Name</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} className="w-full mt-1 p-2 border rounded-xl" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Email</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full mt-1 p-2 border rounded-xl" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Phone</label>
                        <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="w-full mt-1 p-2 border rounded-xl" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Role</label>
                        <select name="role" value={formData.role} onChange={handleChange} className="w-full mt-1 p-2 border rounded-xl">
                            <option value="User">User</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700">Status</label>
                        <select name="status" value={formData.status} onChange={handleChange} className="w-full mt-1 p-2 border rounded-xl">
                            <option value="Active">Active</option>
                            <option value="Deactivated">Deactivated</option>
                        </select>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-xl hover:bg-slate-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">Save User</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddUserModal;
