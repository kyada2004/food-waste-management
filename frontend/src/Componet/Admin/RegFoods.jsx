
import React, { useState, useEffect } from "react";
import { api } from "../../api"; // Import the API utility

const RegFoods = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  // Fetch requests from Backend
  const fetchRequests = async () => {
    setLoading(true);
    setError('');
    try {
      const allRequests = await api.getFoodRequests();
      setRequests(allRequests);
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError("Failed to load requests from server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Update approval status in Backend
  const updateStatus = async (requestId, newStatus) => {
    try {
      const updateData = { 
        approvalStatus: newStatus, 
        ngoStatus: newStatus === 'Approved' ? 'Available for NGO' : null 
      };
      
      await api.updateFoodRequest(requestId, updateData);
      
      // Update local state
      setRequests(requests.map(request => 
        (request._id || request.requestNumber) === requestId 
          ? { ...request, ...updateData }
          : request
      ));

      // Create notification for donor
      const request = requests.find(r => (r._id || r.requestNumber) === requestId);
      if (request) {
        await api.createNotification({
          type: 'status_update',
          message: `Your food request for "${request.foodItem}" has been ${newStatus.toLowerCase()}`,
          recipientEmail: request.registeredEmail || request.email,
          timestamp: new Date().toISOString(),
          read: false,
          requestId: requestId
        });
      }

      alert(`Request ${newStatus.toLowerCase()} successfully!`);
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status. Please try again.");
    }
  };

  // Delete request in Backend
  const deleteRequest = async (requestId) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;

    try {
      await fetch(`http://localhost:5000/api/foodRequests/${requestId}`, { method: 'DELETE' });
      setRequests(requests.filter(request => (request._id || request.requestNumber) !== requestId));
      alert("Request deleted successfully!");
    } catch (err) {
      console.error("Error deleting request:", err);
      alert("Failed to delete. Please try again.");
    }
  };

  // Filter requests
  const filteredRequests = filter === 'All' 
    ? requests 
    : requests.filter(req => req.approvalStatus === filter);

  // Sort by request number (newest first)
  const sortedRequests = filteredRequests.sort((a, b) => 
    (b.requestNumber || 0) - (a.requestNumber || 0)
  );

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 h-[599px] overflow-auto">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-lg">
          👥 Reg. Food Doners & Requests
        </h1>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-6">
          {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                filter === status
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'bg-purple-600/50 text-white hover:bg-purple-600/70'
              }`}
            >
              {status} ({status === 'All' ? requests.length : requests.filter(r => r.approvalStatus === status).length})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
          </div>
        ) : error ? (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-8 text-center">
            <p className="text-red-500 text-xl">{error}</p>
          </div>
        ) : sortedRequests.length > 0 ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Request #</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Name</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Food Item</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Qty</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">City</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">State</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Status</th>
                    <th className="py-4 px-6 border-2 border-white/20 text-left text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedRequests.map((request, index) => (
                    <tr key={request.requestNumber || index} className="hover:bg-gray-50">
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        #{request.requestNumber ? String(request.requestNumber).slice(-6) : 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm font-medium">
                        {request.name || 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        {request.foodItem || 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        {request.quantity || 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        {request.city || 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        {request.state || 'N/A'}
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          request.approvalStatus === 'Approved' 
                            ? 'bg-green-100 text-green-800' 
                            : request.approvalStatus === 'Rejected'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {request.approvalStatus || 'Pending'}
                        </span>
                      </td>
                      <td className="py-4 px-6 border-2 border-gray-200 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => deleteRequest(request._id || request.requestNumber)}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500 text-xl">No requests available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RegFoods;

