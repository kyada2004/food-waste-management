

import React, { useState, useEffect } from "react";
import { api } from "../../api"; // Import the API utility

function Searchlist() {
  const [searchTerm, setSearchTerm] = useState("");
  const [foodRequests, setFoodRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const allRequests = await api.getFoodRequests();
      setFoodRequests(allRequests);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setFilteredRequests([]);
      return;
    }
    
    const results = foodRequests.filter((request) =>
      (request.name && request.name.toLowerCase().includes(searchTerm.toLowerCase())) || 
      (request.city && request.city.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (request.state && request.state.toLowerCase().includes(searchTerm.toLowerCase())) || 
      (request.foodItem && request.foodItem.toLowerCase().includes(searchTerm.toLowerCase())) || 
      (request.approvalStatus && request.approvalStatus.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (request.address && request.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (request.personalNumber && request.personalNumber.includes(searchTerm)) || 
      (request.quantity && String(request.quantity).includes(searchTerm))
    );
    setFilteredRequests(results);
  };

  const handleClear = () => {
    setSearchTerm("");
    setFilteredRequests([]);
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full overflow-auto">
      {/* Search Section */}
      <div className="flex justify-center items-center gap-4 pt-8 pb-6 px-4">
        <label
          htmlFor="Search"
          className="text-2xl font-bold text-white"
        >
          🔍 Search
        </label>
        <input
          id="Search"
          name="Search"
          type="search"
          placeholder="Search by name, city, state, food item..."
          className="mt-1 block px-4 py-3 w-[400px] md:w-[500px] border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-purple-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
        />
        <button
          type="button"
          onClick={handleSearch}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
        >
          Search
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="bg-gradient-to-r from-gray-500 to-gray-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-gray-600 hover:to-gray-700 transition-all shadow-lg"
        >
          Clear
        </button>
      </div>

      {/* Results Section */}
      <div className="p-6">
        {searchTerm && filteredRequests.length === 0 ? (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500 text-xl">No requests found matching "{searchTerm}"</p>
          </div>
        ) : filteredRequests.length > 0 ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden">
            <div className="p-4 bg-purple-600 text-white">
              <p className="text-center font-semibold">
                Found {filteredRequests.length} result(s) for "{searchTerm}"
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Request #</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Food Item</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Quantity</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Name</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">City</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">State</th>
                    <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRequests.map((request, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">#{request.requestNumber ? String(request.requestNumber).slice(-6) : 'N/A'}</td>
                      <td className="py-3 px-4 text-sm font-medium">{request.foodItem || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{request.quantity || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{request.name || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{request.city || request.cityName || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{request.state || request.stateName || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-8 text-center">
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-gray-500 text-xl">Enter a search term to find food requests</p>
            <p className="text-gray-400 mt-2">Search by name, city, state, food item, status, or quantity</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Searchlist;


