
import React from "react";
import { Link, Outlet } from "react-router-dom";

function AdminNav() {
  const menuItems = [
    { to: "/admin/adminNav/dashboard", icon: "📊", label: "Dashboard" },
    { to: "/admin/adminNav/foodreq", icon: "🍽️", label: "Food Requests" },
    { to: "/admin/adminNav/listfoods", icon: "📋", label: "List Foods" },
    { to: "/admin/adminNav/regfoods", icon: "👥", label: "Reg. Doners" },
    { to: "/admin/adminNav/reports", icon: "📈", label: "Reports" },
    { to: "/admin/adminNav/city", icon: "🏙️", label: "City" },
    { to: "/admin/adminNav/state", icon: "🗺️", label: "State" },
    { to: "/admin/adminNav/searchlist", icon: "🔍", label: "Search" },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <nav className="w-[260px] bg-gradient-to-b from-gray-800 to-gray-900 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 w-full h-[80px] flex items-center justify-center">
          <h1 className="text-2xl font-bold text-white">⚙️ Admin Panel</h1>
        </div>
        
        {/* Menu Items */}
        <ul className="flex flex-col gap-1 p-4 flex-grow overflow-y-auto">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.to}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all duration-200 text-base"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700">
          <div className="bg-gray-700/50 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-sm">Logged in as</p>
            <p className="text-white font-semibold">Administrator</p>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-grow bg-gray-100 overflow-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminNav;

