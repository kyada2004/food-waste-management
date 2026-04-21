import React, { useState, useEffect } from "react";
import { api } from "../../api"; // Import the API utility

const Availablefood = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState("");
  const [currentNgo, setCurrentNgo] = useState(null);

  useEffect(() => {
    const ngo = JSON.parse(localStorage.getItem("currentNgo"));
    setCurrentNgo(ngo);
    fetchAvailableRequests();
  }, []);

  const fetchAvailableRequests = async () => {
    try {
      setLoading(true);
      const allRequests = await api.getFoodRequests();
      
      // Filter for requests that are:
      // 1. Pending or Approved
      // 2. Not yet accepted or completed by any NGO
      const availableRequests = allRequests.filter(
        req => (req.approvalStatus === "Pending" || req.approvalStatus === "Approved") &&
               req.ngoStatus !== "Accepted" &&
               req.ngoStatus !== "Completed" &&
               req.ngoStatus !== "Rejected by NGO"
      );
      setRequests(availableRequests);
    } catch (err) {
      console.error("Error fetching food requests:", err);
    } finally {
      setLoading(false);
    }
  };

  const acceptFood = async (requestId) => {
    if (!window.confirm("Are you sure you want to accept this food request?")) return;

    try {
      const updateData = {
        approvalStatus: "Approved", // Now status becomes Approved when NGO accepts
        ngoStatus: "Accepted",
        acceptedByNgo: currentNgo?.email,
        acceptedAt: new Date().toISOString()
      };

      // Connect to Backend API
      await api.updateFoodRequest(requestId, updateData);

      // Create notification for donor
      const request = requests.find(r => (r._id || r.requestNumber) === requestId);
      if (request) {
        await api.createNotification({
          type: 'ngo_accepted',
          message: `Your food request for "${request.foodItem}" has been accepted by an NGO!`,
          recipientEmail: request.registeredEmail || request.email,
          timestamp: new Date().toISOString(),
          read: false,
          requestId: requestId
        });
      }

      alert("Food accepted successfully!");
      fetchAvailableRequests(); // Refresh list
    } catch (err) {
      console.error("Error accepting food:", err);
      alert("Failed to accept food. Please try again.");
    }
  };

  const rejectFood = async (requestId) => {
    if (!window.confirm("Are you sure you want to reject this food request?")) return;

    try {
      const updateData = {
        ngoStatus: "Rejected by NGO"
      };

      // Connect to Backend API
      await api.updateFoodRequest(requestId, updateData);

      alert("Food request rejected.");
      fetchAvailableRequests(); // Refresh list
    } catch (err) {
      console.error("Error rejecting food:", err);
      alert("Failed to reject food. Please try again.");
    }
  };

  // Filter requests
  let filteredRequests = requests;

  if (searchTerm) {
    filteredRequests = filteredRequests.filter(req =>
      req.foodItem?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.state?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  if (filter !== 'All') {
    filteredRequests = filteredRequests.filter(req => req.city === filter);
  }

  // Get unique cities for filter
  const cities = [...new Set(requests.map(r => r.city).filter(Boolean))];

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 h-[599px] overflow-auto">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-lg">
          🍽️ Available Food for NGO
        </h1>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
          <input
            type="text"
            placeholder="Search by food item, city, state, or donor name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg border-2 border-white/30 bg-white/90 backdrop-blur-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-md"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-3 rounded-lg border-2 border-white/30 bg-white/90 backdrop-blur-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-md"
          >
            <option value="All">All Cities</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
          </div>
        ) : filteredRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
            {filteredRequests.map((request, index) => (
              <div key={request._id || request.requestNumber || index} className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden hover:shadow-purple-500/20 transition-all border border-white/20">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{request.foodItem}</h3>
                    <div className="flex flex-col items-end">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold mb-1">
                        {request.approvalStatus === 'Approved' ? '✅ Approved' : '⏳ Pending'}
                      </span>
                      {request.registeredEmail === "admin@fwms.com" && (
                         <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold">
                            ADMIN POST
                         </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">📦 Quantity:</span>
                      <span>{request.quantity} kg/persons</span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">👤 Donor:</span>
                      <span>{request.name}</span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">📍 City:</span>
                      <span>{request.city}</span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">🗺️ State:</span>
                      <span>{request.state}</span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">📱 Phone:</span>
                      <a href={`tel:${request.personalNumber}`} className="text-purple-600 hover:underline">{request.personalNumber}</a>
                    </div>
                    <div className="flex items-start text-gray-600 text-sm">
                      <span className="font-semibold w-24 shrink-0">🏠 Address:</span>
                      <span>{request.address}</span>
                    </div>
                    {request.description && (
                      <div className="flex items-start text-gray-600 text-sm mt-1 pt-1 border-t border-gray-100">
                        <span className="font-semibold w-24 shrink-0">📝 Notes:</span>
                        <span className="italic">"{request.description}"</span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 mt-6">
                    <button
                      onClick={() => acceptFood(request._id || request.requestNumber)}
                      className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2.5 px-4 rounded-lg font-bold hover:from-green-600 hover:to-emerald-700 transition-all shadow-md active:scale-95"
                    >
                      ✅ Accept
                    </button>
                    <button
                      onClick={() => rejectFood(request._id || request.requestNumber)}
                      className="flex-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white py-2.5 px-4 rounded-lg font-bold hover:from-gray-500 hover:to-gray-600 transition-all shadow-md active:scale-95"
                    >
                      ✖ Skip
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-10 text-center">
            <div className="text-6xl mb-4">🥗</div>
            <p className="text-gray-500 text-xl font-semibold">No available food at the moment.</p>
            <p className="text-gray-400 mt-2">Check back later for new food donations from donors or admin.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Availablefood;
