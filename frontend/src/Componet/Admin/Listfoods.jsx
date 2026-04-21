import React, { useState, useEffect } from 'react';
import { api } from '../../api';

const Listfoods = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const data = await api.getFoodRequests();
            setRequests(data);
        } catch (error) {
            console.error("Error fetching requests:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            await api.updateFoodRequest(id, { approvalStatus: newStatus });
            // Refresh requests after update
            fetchRequests();
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Failed to update status");
        }
    };

    const stats = {
        total: requests.length,
        pending: requests.filter(r => r.approvalStatus === 'Pending').length,
        approved: requests.filter(r => r.approvalStatus === 'Approved').length,
        rejected: requests.filter(r => r.approvalStatus === 'Rejected').length,
    };

    return (
        <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full overflow-auto">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
                <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
                    <p className="text-3xl font-bold text-indigo-600">{stats.total}</p>
                    <p className="text-gray-600 font-medium">Total Requests</p>
                </div>
                <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
                    <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                    <p className="text-gray-600 font-medium">Pending</p>
                </div>
                <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
                    <p className="text-3xl font-bold text-green-600">{stats.approved}</p>
                    <p className="text-gray-600 font-medium">Approved</p>
                </div>
                <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-4 text-center">
                    <p className="text-3xl font-bold text-red-600">{stats.rejected}</p>
                    <p className="text-gray-600 font-medium">Rejected</p>
                </div>
            </div>

            {/* Table */}
            <div className="p-6 pt-0">
                <h1 className="text-2xl font-bold mb-4 text-white flex items-center justify-center">
                    🍽️ All Food Requests
                </h1>
                
                {loading ? (
                    <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8 text-center">
                        <p className="text-gray-500 text-xl">Loading...</p>
                    </div>
                ) : requests.length === 0 ? (
                    <div className="bg-white/90 backdrop-blur rounded-xl shadow-lg p-8 text-center">
                        <p className="text-4xl mb-4">📋</p>
                        <p className="text-gray-500 text-xl">No food requests found.</p>
                        <p className="text-gray-400 mt-2">New requests will appear here</p>
                    </div>
                ) : (
                    <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full">
                                <thead className="bg-gradient-to-r from-purple-600 to-indigo-600">
                                    <tr>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">Food Item</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">Quantity</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">Name</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">City</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">State</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">Status</th>
                                        <th className="py-4 px-4 text-left text-sm font-semibold text-white">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {requests.map((request) => (
                                        <tr key={request._id} className="border-b hover:bg-gray-50">
                                            <td className="py-3 px-4 text-sm font-medium">{request.foodItem || 'N/A'}</td>
                                            <td className="py-3 px-4 text-sm">{request.quantity || 'N/A'}</td>
                                            <td className="py-3 px-4 text-sm">{request.name || 'N/A'}</td>
                                            <td className="py-3 px-4 text-sm">{request.city || 'N/A'}</td>
                                            <td className="py-3 px-4 text-sm">{request.state || 'N/A'}</td>
                                            <td className="py-3 px-4 text-sm">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                                    request.approvalStatus === 'Approved' 
                                                        ? 'bg-green-100 text-green-800' 
                                                        : request.approvalStatus === 'Rejected'
                                                        ? 'bg-red-100 text-red-800'
                                                        : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {request.approvalStatus || 'Pending'}
                                                </span>
                                            </td>
                                            <td className="py-3 px-4 text-sm">
                                                <span className="text-gray-500 italic">View Only</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Listfoods;



