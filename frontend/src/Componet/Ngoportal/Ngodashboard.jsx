import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api"; // Import the API utility

function Ngodashboard() {
  const [name, setName] = useState("NGO");
  const [organizationName, setOrganizationName] = useState("");
  const [stats, setStats] = useState({
    available: 0,
    accepted: 0,
    completed: 0,
    total: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentNgo = JSON.parse(localStorage.getItem("currentNgo"));

    if (currentNgo) {
      setName(currentNgo.name || "NGO");
      setOrganizationName(currentNgo.organizationName || "");
    }

    fetchStats(currentNgo);
  }, []);

  const fetchStats = async (currentNgo) => {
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

      // Filter accepted requests by this NGO
      const acceptedRequests = allRequests.filter(
        req => req.ngoStatus === "Accepted" && req.acceptedByNgo === currentNgo?.email
      );

      // Completed requests by this NGO
      const completedRequests = allRequests.filter(
        req => req.ngoStatus === "Completed" && req.acceptedByNgo === currentNgo?.email
      );

      setStats({
        available: availableRequests.length,
        accepted: acceptedRequests.length,
        completed: completedRequests.length,
        total: allRequests.length
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-[599px] overflow-auto">
      <div className="mx-3 mt-[20px] p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-white/20">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-tr from-purple-600 to-pink-600 p-3 rounded-full text-3xl shadow-lg">👋</div>
            <div>
              <p className="text-sm text-gray-500 font-semibold uppercase tracking-wider">Welcome back,</p>
              <p className="text-2xl font-bold text-gray-800">{name}</p>
              <p className="text-md text-purple-600 font-medium">{organizationName}</p>
            </div>
          </div>
          <div className="hidden md:flex flex-col items-end">
            <span className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">
              📅 {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <span className="mt-2 text-xs text-gray-400">NGO Dashboard Active</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Available Food */}
          <Link
            to="/ngo/availablefood"
            className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-white/10"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">Available Food</p>
                <p className="text-5xl font-black">{stats.available}</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl text-4xl">🍽️</div>
            </div>
            <div className="mt-4 text-xs font-medium bg-black/10 py-1 px-2 rounded w-fit">View all available donations</div>
          </Link>

          {/* Accepted Food */}
          <Link
            to="/ngo/acceptedfood"
            className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-white/10"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">Your Accepted</p>
                <p className="text-5xl font-black">{stats.accepted}</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl text-4xl">✅</div>
            </div>
            <div className="mt-4 text-xs font-medium bg-black/10 py-1 px-2 rounded w-fit">Manage your collections</div>
          </Link>

          {/* Completed */}
          <div className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-white/10">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">Completed</p>
                <p className="text-5xl font-black">{stats.completed}</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl text-4xl">🎉</div>
            </div>
            <div className="mt-4 text-xs font-medium bg-black/10 py-1 px-2 rounded w-fit">Succesfully delivered</div>
          </div>

          {/* Total Requests */}
          <div className="bg-gradient-to-br from-orange-500 to-amber-600 text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-white/10">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium opacity-90 uppercase tracking-wider mb-1">System Total</p>
                <p className="text-5xl font-black">{stats.total}</p>
              </div>
              <div className="bg-white/20 p-4 rounded-xl text-4xl">📊</div>
            </div>
            <div className="mt-4 text-xs font-medium bg-black/10 py-1 px-2 rounded w-fit">All requests in database</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Link
            to="/ngo/availablefood"
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border-l-8 border-green-500 flex items-center group"
          >
            <div className="bg-green-100 p-5 rounded-full mr-6 group-hover:scale-110 transition-transform">
               <span className="text-4xl">🥦</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Browse Food Donations</h3>
              <p className="text-gray-600">Explore and accept food requests from donors and admins in your area.</p>
            </div>
            <div className="ml-auto text-green-500 text-2xl font-bold">→</div>
          </Link>

          <Link
            to="/ngo/acceptedfood"
            className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all border-l-8 border-blue-500 flex items-center group"
          >
            <div className="bg-blue-100 p-5 rounded-full mr-6 group-hover:scale-110 transition-transform">
               <span className="text-4xl">📄</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">My Accepted Tasks</h3>
              <p className="text-gray-600">View and manage the food donations you have already accepted to pick up.</p>
            </div>
            <div className="ml-auto text-blue-500 text-2xl font-bold">→</div>
          </Link>
        </div>

        {/* How It Works */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-3">🚀</span> Mission Guidelines
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-5 bg-gradient-to-b from-green-50 to-white rounded-xl border border-green-100 shadow-sm">
              <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-md">1</div>
              <h4 className="font-bold text-gray-800 text-lg">Claim Food</h4>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">Browse the available list and 'Accept' food items that your NGO can distribute effectively.</p>
            </div>
            <div className="p-5 bg-gradient-to-b from-blue-50 to-white rounded-xl border border-blue-100 shadow-sm">
              <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-md">2</div>
              <h4 className="font-bold text-gray-800 text-lg">Coordinate</h4>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">Use the donor's contact information to arrange a pickup time and location for the donated food.</p>
            </div>
            <div className="p-5 bg-gradient-to-b from-purple-50 to-white rounded-xl border border-purple-100 shadow-sm">
              <div className="w-12 h-12 bg-purple-500 text-white rounded-full flex items-center justify-center font-bold text-xl mb-4 shadow-md">3</div>
              <h4 className="font-bold text-gray-800 text-lg">Distribute</h4>
              <p className="text-gray-600 text-sm leading-relaxed mt-2">Once collected, mark the task as 'Completed' and deliver the food to those in need.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ngodashboard;
