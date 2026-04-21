
import React from "react";
import { Link, Outlet } from "react-router-dom";

function Donernavabar() {
  const menuItems = [
    { to: "/doner/donernavabar/donerdashboard", icon: "📊", label: "Dashboard" },
    { to: "/doner/donernavabar/donerfood", icon: "🍽️", label: "List Your Food" },
    { to: "/doner/donernavabar/requests", icon: "📋", label: "Your Requests" },
    { to: "/doner/donernavabar/search", icon: "🔍", label: "Search" },
  ];

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <nav className="w-[280px] bg-gradient-to-b from-gray-800 to-gray-900 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-500 to-orange-600 w-full h-[80px] flex items-center justify-center">
          <h1 className="text-2xl font-bold text-white">👨‍🍳 Donor Portal</h1>
        </div>
        
        {/* Menu Items */}
        <ul className="flex flex-col gap-2 p-4 flex-grow">
          {menuItems.map((item, index) => (
            <li key={index}>
              <Link
                to={item.to}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-white hover:bg-white/10 transition-all duration-200 text-lg"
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
            <p className="text-white font-semibold">Donor</p>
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

export default Donernavabar;

