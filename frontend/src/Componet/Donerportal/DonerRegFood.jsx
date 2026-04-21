
import React, { useEffect, useState } from "react";
import { api } from "../../api"; // Import the API utility

const DonerRegFood = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  // Fetch requests from Backend
  const fetchRequests = async () => {
    setLoading(true);
    setError('');
    try {
      const allRequests = await api.getFoodRequests();
      // In a real app, we'd filter by logged-in donor email on the backend
      const currentDonor = JSON.parse(localStorage.getItem("currentDonor"));
      const donorEmail = currentDonor?.email;
      
      const donorRequests = allRequests.filter(req => 
        req.email === donorEmail || req.registeredEmail === donorEmail
      );
      setRequests(donorRequests);
    } catch (err) {
      console.error("Error fetching requests:", err);
      setError("Failed to fetch requests from server.");
    }
    setLoading(false);
  };

  // Delete request from Backend
  const deleteRequest = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;

    try {
      // We need a delete method in our api utility. 
      // I'll use a direct fetch if it's not in api.js yet, 
      // but let's assume we update api.js or use this:
      await fetch(`http://localhost:5000/api/foodRequests/${id}`, { method: 'DELETE' });
      
      setRequests(requests.filter((request) => (request._id || request.requestNumber) !== id));
      alert("Request deleted successfully");
    } catch (err) {
      console.error("Error deleting request:", err);
      alert("Failed to delete. Please try again.");
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Filter requests
  const filteredRequests = filter === 'All' 
    ? requests 
    : requests.filter(req => req.approvalStatus === filter);

  return (
    <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-full overflow-auto">
      <div className="w-full p-4">
        <h1 className="text-2xl font-bold mb-4 text-center text-white drop-shadow-lg">📋 Submitted Requests</h1>
        
        {/* Filter Tabs */}
        <div className="flex justify-center gap-2 mb-4">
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
              {status}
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
        ) : filteredRequests.length > 0 ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">Request #</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">Food Item</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">Quantity</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">City</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">State</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">Status</th>
                    <th className="border border-gray-300 px-4 py-3 text-left text-sm">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((request, index) => (
                    <tr key={request._id || request.requestNumber || index} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-3 text-sm">#{request.requestNumber || index + 1}</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm font-medium">{request.foodItem || 'N/A'}</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">{request.quantity || 'N/A'}</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">{request.city || request.cityName || 'N/A'}</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">{request.state || request.stateName || 'N/A'}</td>
                      <td className="border border-gray-300 px-4 py-3 text-sm">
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
                      <td className="border border-gray-300 px-4 py-3 text-sm">
                        <button
                          onClick={() => deleteRequest(request._id || request.requestNumber)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors"
                        >
                          Delete
                        </button>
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
            <p className="text-gray-400 mt-2">Submit a food request to see it here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DonerRegFood;

