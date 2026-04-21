import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api"; // Import the API utility

function DonerDashboard() {
  const [name, setName] = useState("Donor");
  const [email, setEmail] = useState("");
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [stats, setStats] = useState({
    totalListed: 0,
    completed: 0,
    rejected: 0,
    pending: 0,
    acceptedByNgo: 0,
    all: 0
  });

  useEffect(() => {
    // Get donor info from localStorage (session)
    const currentDonor = JSON.parse(localStorage.getItem("currentDonor"));
    if (currentDonor) {
      setName(currentDonor.name || "Donor");
      setEmail(currentDonor.email || "");
      fetchDashboardData(currentDonor.email);
    }
  }, []);

  const fetchDashboardData = async (donorEmail) => {
    try {
      // Get food requests from Backend
      const allRequests = await api.getFoodRequests();
      const donorRequests = allRequests.filter(req => 
        req.email === donorEmail || req.registeredEmail === donorEmail
      );
      setRequests(donorRequests);

      // Get notifications from Backend
      const allNotifications = await api.getNotifications();
      const donorNotifications = allNotifications.filter(
        n => n.recipientEmail === donorEmail
      );
      setNotifications(donorNotifications.reverse());

      // Calculate stats
      setStats({
        totalListed: donorRequests.length,
        pending: donorRequests.filter(req => req.approvalStatus === "Pending").length,
        completed: donorRequests.filter(req => req.approvalStatus === "Approved").length,
        rejected: donorRequests.filter(req => req.approvalStatus === "Rejected").length,
        acceptedByNgo: donorRequests.filter(req => req.ngoStatus === "Accepted").length,
        all: donorRequests.length
      });
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      // Ideally we'd have an api.updateNotification method
      // For now we'll update the local state to show it as read
      setNotifications(notifications.map(n =>
        (n._id || n.id) === notificationId ? { ...n, read: true } : n
      ));
      
      // Send update to backend if endpoint exists
      await fetch(`http://localhost:5000/api/notifications/${notificationId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ read: true })
      });
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-[599px] overflow-auto">
      <div className="mx-3 mt-[20px] p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">👋</span>
            <div>
              <p className="text-sm text-gray-500">Welcome back,</p>
              <p className="text-xl font-bold text-gray-800">{name}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
              {new Date().toLocaleDateString()}
            </span>
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 bg-purple-100 rounded-full hover:bg-purple-200 transition-colors"
              >
                <span className="text-xl">🔔</span>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 max-h-96 overflow-y-auto">
                  <div className="p-3 border-b bg-purple-50">
                    <h3 className="font-semibold text-gray-800">Notifications</h3>
                  </div>
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => markAsRead(notif.id)}
                        className={`p-3 border-b hover:bg-gray-50 cursor-pointer ${!notif.read ? 'bg-blue-50' : ''}`}
                      >
                        <p className="text-sm text-gray-800">{notif.message}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(notif.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500">
                      No notifications
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
          {/* Total Listed Food */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-gradient-to-br from-pink-500 to-rose-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Total Listed</p>
                <p className="text-4xl font-bold">{stats.totalListed}</p>
              </div>
              <span className="text-4xl">🍽️</span>
            </div>
          </Link>

          {/* Pending Requests */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-gradient-to-br from-yellow-500 to-orange-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Pending</p>
                <p className="text-4xl font-bold">{stats.pending}</p>
              </div>
              <span className="text-4xl">⏳</span>
            </div>
          </Link>

          {/* Approved */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Approved</p>
                <p className="text-4xl font-bold">{stats.completed}</p>
              </div>
              <span className="text-4xl">✅</span>
            </div>
          </Link>

          {/* Accepted by NGO */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">By NGO</p>
                <p className="text-4xl font-bold">{stats.acceptedByNgo}</p>
              </div>
              <span className="text-4xl">🏢</span>
            </div>
          </Link>

          {/* Rejected */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-gradient-to-br from-red-500 to-rose-600 text-white p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm opacity-90">Rejected</p>
                <p className="text-4xl font-bold">{stats.rejected}</p>
              </div>
              <span className="text-4xl">❌</span>
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Add New Food Request */}
          <Link
            to="/doner/donernavabar/donerfood"
            className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <span className="text-4xl bg-purple-100 p-4 rounded-full">➕</span>
              <div>
                <h3 className="text-xl font-bold text-gray-800">Add New Food Request</h3>
                <p className="text-gray-600">Submit a new food donation request</p>
              </div>
            </div>
          </Link>

          {/* View All Requests */}
          <Link
            to="/doner/donernavabar/requests"
            className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <span className="text-4xl bg-blue-100 p-4 rounded-full">📋</span>
              <div>
                <h3 className="text-xl font-bold text-gray-800">View All Requests</h3>
                <p className="text-gray-600">See all your food requests</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Activity */}
        {requests.length > 0 && (
          <div className="mt-6 bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Recent Activity</h3>
            <div className="space-y-3">
              {requests.slice(-3).reverse().map((req, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-800">{req.foodItem}</p>
                    <p className="text-sm text-gray-500">{req.city}, {req.state}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    req.approvalStatus === 'Approved'
                      ? 'bg-green-100 text-green-800'
                      : req.approvalStatus === 'Rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {req.ngoStatus || req.approvalStatus || 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DonerDashboard;

