
import React, { useEffect, useState } from "react";
import { api } from "../../api"; // Import the API utility

function Dashboard() {
  const [name, setName] = useState("Admin");
  const [requests, setRequests] = useState([]);
  const [doners, setDoners] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch all data from Backend in parallel
      const [allRequests, allDonors, allMessages] = await Promise.all([
        api.getFoodRequests(),
        api.getDonors(),
        api.getContactMessages()
      ]);
      
      setRequests(allRequests);
      setDoners(allDonors);
      setContactMessages(allMessages);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Calculate stats
  const totalRequests = requests.length;
  const pendingRequests = requests.filter(req => req.approvalStatus === "Pending").length;
  const approvedRequests = requests.filter(req => req.approvalStatus === "Approved").length;
  const rejectedRequests = requests.filter(req => req.approvalStatus === "Rejected").length;
  const totalDoners = doners.length;
  const totalMessages = contactMessages.length;

  // Get unique cities and states
  const cities = [...new Set(requests.map(r => r.city || r.cityName).filter(Boolean))];
  const states = [...new Set(requests.map(r => r.state || r.stateName).filter(Boolean))];

  return (
    <div>
      <div className="flex-grow bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 h-[599px] overflow-auto">
        {/* Dashboard Header */}
        <div className="flex justify-between items-center mb-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">👋</span>
            <span className="text-xl font-semibold">Welcome, {name}!</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Dashboard Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Total Listed Food */}
          <div className="bg-gradient-to-br from-pink-500 to-rose-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all cursor-pointer">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Total Listed Food</p>
                <p className="text-4xl font-bold">{totalRequests}</p>
              </div>
              <span className="text-4xl">🍽️</span>
            </div>
          </div>

          {/* Total Donors */}
          <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all cursor-pointer">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Total Donors</p>
                <p className="text-4xl font-bold">{totalDoners}</p>
              </div>
              <span className="text-4xl">👥</span>
            </div>
          </div>

          {/* Total States */}
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all cursor-pointer">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Total States</p>
                <p className="text-4xl font-bold">{states.length}</p>
              </div>
              <span className="text-4xl">🗺️</span>
            </div>
          </div>

          {/* Total Cities */}
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all cursor-pointer">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Total Cities</p>
                <p className="text-4xl font-bold">{cities.length}</p>
              </div>
              <span className="text-4xl">🏙️</span>
            </div>
          </div>
        </div>

        {/* Request Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {/* Pending Requests */}
          <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-xl shadow">
            <div className="flex items-center">
              <span className="text-3xl mr-3">⏳</span>
              <div>
                <p className="text-sm text-gray-600">Pending Requests</p>
                <p className="text-2xl font-bold text-yellow-700">{pendingRequests}</p>
              </div>
            </div>
          </div>

          {/* Approved Requests */}
          <div className="bg-green-100 border-l-4 border-green-500 p-4 rounded-r-xl shadow">
            <div className="flex items-center">
              <span className="text-3xl mr-3">✅</span>
              <div>
                <p className="text-sm text-gray-600">Approved Requests</p>
                <p className="text-2xl font-bold text-green-700">{approvedRequests}</p>
              </div>
            </div>
          </div>

          {/* Rejected Requests */}
          <div className="bg-red-100 border-l-4 border-red-500 p-4 rounded-r-xl shadow">
            <div className="flex items-center">
              <span className="text-3xl mr-3">❌</span>
              <div>
                <p className="text-sm text-gray-600">Rejected Requests</p>
                <p className="text-2xl font-bold text-red-700">{rejectedRequests}</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="bg-purple-100 border-l-4 border-purple-500 p-4 rounded-r-xl shadow">
            <div className="flex items-center">
              <span className="text-3xl mr-3">📩</span>
              <div>
                <p className="text-sm text-gray-600">Contact Messages</p>
                <p className="text-2xl font-bold text-purple-700">{totalMessages}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Row */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Quick Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span>Total Food Requests</span>
                <span className="font-bold text-purple-600">{totalRequests}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span>Registered Donors</span>
                <span className="font-bold text-green-600">{totalDoners}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span>Active States Coverage</span>
                <span className="font-bold text-blue-600">{states.length}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <span>Active Cities Coverage</span>
                <span className="font-bold text-orange-600">{cities.length}</span>
              </div>
            </div>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Request Distribution</h3>
            <div className="space-y-4">
              {/* Pending Progress */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-yellow-600">Pending</span>
                  <span className="text-sm font-medium text-yellow-600">{pendingRequests}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-yellow-500 h-2.5 rounded-full" 
                    style={{ width: `${totalRequests > 0 ? (pendingRequests / totalRequests) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Approved Progress */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-green-600">Approved</span>
                  <span className="text-sm font-medium text-green-600">{approvedRequests}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-green-500 h-2.5 rounded-full" 
                    style={{ width: `${totalRequests > 0 ? (approvedRequests / totalRequests) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Rejected Progress */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-red-600">Rejected</span>
                  <span className="text-sm font-medium text-red-600">{rejectedRequests}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div 
                    className="bg-red-500 h-2.5 rounded-full" 
                    style={{ width: `${totalRequests > 0 ? (rejectedRequests / totalRequests) * 100 : 0}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

