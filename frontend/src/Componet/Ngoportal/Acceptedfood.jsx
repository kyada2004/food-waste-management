import React, { useState, useEffect } from "react";
import { api } from "../../api"; // Import the API utility

const Acceptedfood = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentNgo, setCurrentNgo] = useState(null);

  useEffect(() => {
    const ngo = JSON.parse(localStorage.getItem("currentNgo"));
    setCurrentNgo(ngo);
    if (ngo) {
      fetchAcceptedRequests(ngo.email);
    }
  }, []);

  const fetchAcceptedRequests = async (ngoEmail) => {
    try {
      setLoading(true);
      const allRequests = await api.getFoodRequests();
      const acceptedRequests = allRequests.filter(
        req => (req.ngoStatus === "Accepted" || req.ngoStatus === "Completed") &&
               req.acceptedByNgo === ngoEmail
      );
      setRequests(acceptedRequests);
    } catch (err) {
      console.error("Error fetching requests:", err);
    } finally {
      setLoading(false);
    }
  };

  const markAsCompleted = async (requestId) => {
    if (!window.confirm("Mark this request as completed? This means the food has been successfully collected and distributed.")) return;

    try {
      await api.updateFoodRequest(requestId, { ngoStatus: "Completed" });

      // Update local state
      setRequests(requests.map(r =>
        (r._id || r.requestNumber) === requestId
          ? { ...r, ngoStatus: "Completed" }
          : r
      ));

      alert("Request marked as completed! Thank you for your service. 🎉");
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Failed to update status. Please try again.");
    }
  };

  const cancelAcceptance = async (requestId) => {
    if (!window.confirm("Are you sure you want to cancel this acceptance? The food will become available for other NGOs again.")) return;

    try {
      await api.updateFoodRequest(requestId, {
        ngoStatus: null,
        acceptedByNgo: null,
        acceptedAt: null
      });

      // Update local state
      setRequests(requests.filter(r => (r._id || r.requestNumber) !== requestId));

      alert("Acceptance cancelled. The food is now available for others.");
    } catch (err) {
      console.error("Error cancelling acceptance:", err);
      alert("Failed to cancel. Please try again.");
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 h-[599px] overflow-auto">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-lg">
          ✅ Your NGO's Food Tasks
        </h1>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
          </div>
        ) : requests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-10">
            {requests.map((request, index) => (
              <div key={request._id || request.requestNumber || index} className={`bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden border-t-4 ${
                request.ngoStatus === 'Completed' ? 'border-purple-500 opacity-80' : 'border-blue-500'
              }`}>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{request.foodItem}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      request.ngoStatus === 'Completed'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800 animate-pulse'
                    }`}>
                      {request.ngoStatus || 'Accepted'}
                    </span>
                  </div>

                  <div className="space-y-2 border-b border-gray-100 pb-4">
                    <div className="flex items-center text-gray-600 text-sm">
                      <span className="font-semibold w-24">📦 Quantity:</span>
                      <span className="font-medium">{request.quantity} kg/persons</span>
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
                      <a href={`tel:${request.personalNumber}`} className="text-blue-600 font-bold hover:underline">{request.personalNumber}</a>
                    </div>
                    <div className="flex items-start text-gray-600 text-sm">
                      <span className="font-semibold w-24 shrink-0">🏠 Address:</span>
                      <span>{request.address}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[10px] text-gray-400 font-semibold uppercase">
                     <span>Accepted On:</span>
                     <span>{request.acceptedAt ? new Date(request.acceptedAt).toLocaleDateString() : 'N/A'}</span>
                  </div>

                  <div className="flex gap-2 mt-4">
                    {request.ngoStatus !== 'Completed' ? (
                      <>
                        <button
                          onClick={() => markAsCompleted(request._id || request.requestNumber)}
                          className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 text-white py-2.5 px-4 rounded-lg font-bold hover:from-purple-600 hover:to-pink-700 transition-all shadow-md active:scale-95"
                        >
                          ✅ Mark Done
                        </button>
                        <button
                          onClick={() => cancelAcceptance(request._id || request.requestNumber)}
                          className="bg-gray-100 text-gray-600 py-2.5 px-4 rounded-lg font-bold hover:bg-red-50 hover:text-red-600 transition-all border border-gray-200"
                          title="Cancel Acceptance"
                        >
                          ✖
                        </button>
                      </>
                    ) : (
                      <div className="w-full text-center py-2 bg-purple-50 text-purple-700 font-bold rounded-lg border border-purple-100">
                         ✨ MISSION COMPLETED
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-10 text-center">
             <div className="text-6xl mb-4">📋</div>
            <p className="text-gray-500 text-xl font-semibold">No active tasks yet.</p>
            <p className="text-gray-400 mt-2">Go to the 'Available Food' section to find and accept food donations.</p>
            <button 
              onClick={() => window.location.href='/ngo/availablefood'}
              className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-full font-bold hover:bg-purple-700 transition-all"
            >
              Find Food Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Acceptedfood;
