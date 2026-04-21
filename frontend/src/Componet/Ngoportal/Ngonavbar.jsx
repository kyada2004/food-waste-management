import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Ngonavbar() {
  const [name, setName] = useState("NGO");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const currentNgo = JSON.parse(localStorage.getItem("currentNgo"));
    if (currentNgo) {
      setName(currentNgo.name || "NGO");
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout from the NGO Portal?")) {
      localStorage.removeItem("currentNgo");
      navigate("/ngologin");
    }
  };

  const isActive = (path) => location.pathname.includes(path);

  return (
    <div className="bg-gradient-to-r from-purple-900 via-indigo-800 to-blue-900 p-0 shadow-2xl border-b border-white/10 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Brand */}
          <Link to="/ngo/ngodashboard" className="flex items-center space-x-3 group">
            <div className="bg-white p-2 rounded-lg group-hover:rotate-12 transition-transform shadow-lg">
              <span className="text-2xl">🏢</span>
            </div>
            <div>
              <h1 className="text-2xl font-black text-white tracking-tighter">NGO <span className="text-blue-400">PORTAL</span></h1>
              <p className="text-[10px] text-indigo-300 uppercase font-bold tracking-widest leading-tight">Food Waste Management</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-2">
            <Link
              to="/ngo/ngodashboard"
              className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${
                isActive('ngodashboard') 
                  ? 'bg-white text-indigo-900 shadow-lg' 
                  : 'text-indigo-100 hover:bg-white/10'
              }`}
            >
              📊 Dashboard
            </Link>
            <Link
              to="/ngo/availablefood"
              className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${
                isActive('availablefood') 
                  ? 'bg-white text-indigo-900 shadow-lg' 
                  : 'text-indigo-100 hover:bg-white/10'
              }`}
            >
              🍽️ Available Food
            </Link>
            <Link
              to="/ngo/acceptedfood"
              className={`px-4 py-2 rounded-xl transition-all font-bold text-sm flex items-center gap-2 ${
                isActive('acceptedfood') 
                  ? 'bg-white text-indigo-900 shadow-lg' 
                  : 'text-indigo-100 hover:bg-white/10'
              }`}
            >
              ✅ My Tasks
            </Link>
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-4 border-l border-white/10 pl-4 ml-4">
            <div className="hidden lg:block text-right">
              <p className="text-xs text-indigo-300 font-bold uppercase tracking-tighter">Authorized NGO</p>
              <p className="text-sm font-bold text-white leading-none">{name}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-md active:scale-95 flex items-center gap-2"
            >
              🚪 <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Ngonavbar;
