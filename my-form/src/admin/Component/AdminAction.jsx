import React from 'react';

const AdminActions = ({ isEditOpen, setIsEditOpen, selectedUser, setSelectedUser, handleUpdate, handleDelete, user }) => {
    return (
        <>
            {/* tabale in eddit and deleted button */}
            <div className="flex justify-center gap-3">
                <button 
                    onClick={() => { setSelectedUser({ ...user }); setIsEditOpen(true); }}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-sm font-medium hover:bg-blue-600 transition"
                >
                    Edit
                </button>
                <button 
                    onClick={() => { handleDelete(user.id, user.role); }}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm font-medium hover:bg-red-600 transition"
                >
                    Delete
                </button>
            </div>

            {/* Eddit all filed use from register form */}
            {isEditOpen && selectedUser && selectedUser.id === user.id && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm z-50">
                    <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md text-left">
                        <h3 className="text-xl font-bold text-slate-800 mb-4">Edit User Details</h3>
                        
                        <form onSubmit={handleUpdate} className="space-y-4">
                            {/* Full Name Input */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                <input 
                                    type="text" required
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={selectedUser.name}
                                    onChange={(e) => { setSelectedUser({ ...selectedUser, name: e.target.value }); }}
                                />
                            </div>
                            
                            {/* Email Input */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                                <input 
                                    type="email" required
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={selectedUser.email}
                                    onChange={(e) => { setSelectedUser({ ...selectedUser, email: e.target.value }); }}
                                />
                            </div>

                            {/* Phone Input */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                                <input 
                                    type="tel" required pattern="[0-9]{10}"
                                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    value={selectedUser.phone}
                                    onChange={(e) => { setSelectedUser({ ...selectedUser, phone: e.target.value }); }}
                                />
                            </div>

                            
                            {/*just normal user show radio button show*/}
                               {selectedUser.role !== 'Admin' && (
                            <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Account Status</label>
                                 <div className="flex gap-4">
                                   <label className="flex items-center gap-2 cursor-pointer">
                                          <input 
                                              type="radio" 
                                              name={`status-${user.id}`} 
                                              value="Active"
                                              checked={selectedUser.status === 'Active'}
                                              onChange={(e) => { setSelectedUser({ ...selectedUser, status: e.target.value }); }}/>
                                <span className="text-sm font-medium text-slate-700">Active</span>
                                    </label> 
                                    <label className="flex items-center gap-2 cursor-pointer">
                                            <input 
                                               type="radio" 
                                               name={`status-${user.id}`} 
                                               value="Deactivated"
                                               checked={selectedUser.status === 'Deactivated' || !selectedUser.status}
                                               onChange={(e) => { setSelectedUser({ ...selectedUser, status: e.target.value }); }}/>
                                   <span className="text-sm font-medium text-slate-700">Deactivated</span>
                                  </label>
                                  </div>
                                </div>  
                                    )}

                            {/* model cantrol box */}
                            <div className="flex justify-end gap-3 mt-6">
                                <button 
                                    type="button"
                                    onClick={() => { setIsEditOpen(false); setSelectedUser(null); }}
                                    className="bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-300 transition"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
};

export default AdminActions;
