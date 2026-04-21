
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import bg from "../img/background.jpg";
import { api } from "../api"; // Import the API utility

function Admin() {
  const [usernameOrEmailOrPhone, setUsernameOrEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!usernameOrEmailOrPhone || !password) {
      setMessage("Please fill all the fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // 1. Check default admin credentials (local)
      const defaultAdmin = {
        username: "admin",
        email: "admin@fwms.com",
        phone: "1234567890",
        password: "admin123"
      };

      const isDefaultAdmin = 
        (defaultAdmin.email === usernameOrEmailOrPhone || 
         defaultAdmin.username === usernameOrEmailOrPhone || 
         defaultAdmin.phone === usernameOrEmailOrPhone) &&
        defaultAdmin.password === password;

      if (isDefaultAdmin) {
        setMessage("Admin login successful!");
        localStorage.setItem("userRole", "admin");
        localStorage.setItem("currentUser", JSON.stringify(defaultAdmin));
        navigate("/admin/adminNav/dashboard");
        return;
      }

      // 2. Check Backend Admins Table
      const allAdmins = await api.getAdmins();
      
      const adminUser = allAdmins.find(
        admin => 
          (admin.email === usernameOrEmailOrPhone || 
           admin.username === usernameOrEmailOrPhone || 
           admin.phone === usernameOrEmailOrPhone) &&
          admin.password === password
      );

      if (adminUser) {
        setMessage("Admin login successful!");
        localStorage.setItem("userRole", "admin");
        localStorage.setItem("currentUser", JSON.stringify(adminUser));
        navigate("/admin/adminNav/dashboard");
        return;
      }

      // 3. Check Backend Donors Table
      const allDonors = await api.getDonors();

      const donorUser = allDonors.find(
        donor => 
          (donor.email === usernameOrEmailOrPhone || 
           donor.phone === usernameOrEmailOrPhone) &&
          donor.password === password
      );

      if (donorUser) {
        setMessage("Donor login successful!");
        localStorage.setItem("userRole", "donor");
        localStorage.setItem("currentUser", JSON.stringify(donorUser));
        navigate("/doner/donernavabar/donerdashboard");
        return;
      }

      // If no user found
      setMessage("Invalid credentials. Please check your username and password.");

    } catch (error) {
      console.error("Login error:", error);
      setMessage("An error occurred connecting to the server.");
    }

    setLoading(false);
  };

  return (
    <div>
      <Navbar />
      <div
        className="w-full h-auto flex justify-center items-center px-[5%] py-[5%] bg-orange-200"
        style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <form
          onSubmit={handleLogin}
          className="border-4 p-[20px] m-[20px] border-black border-black-500/50 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl"
        >
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">🔐 Admin Login</h1>
          
          <label className="text-lg text-black decoration-solid flex m-[10px]">
            Username/Gmail/Phone Number
          </label>
          <input
            type="text"
            placeholder="Enter  Gmail, or phone"
            value={usernameOrEmailOrPhone}
            onChange={(e) => setUsernameOrEmailOrPhone(e.target.value)}
            className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:text-black text-black focus:ring-2 focus:ring-purple-500"
          />

          <label className="text-lg text-black decoration-solid flex m-[10px]">
            Password
          </label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:text-black text-black focus:ring-2 focus:ring-purple-500"
          />

          {message && (
            <p className={`text-lg mt-4 ${message.includes("successful") ? "text-green-500" : "text-red-500"}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`flex bg-gradient-to-r from-purple-600 to-pink-600 border-2 border-black text-lg rounded-full w-[500px] h-[50px] mt-[50px] items-center justify-center hover:from-purple-700 hover:to-pink-700 text-white transition-all ${
              loading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p className="mt-4 text-center">
            Create a new account{" "}
            <Link
              to="/doner"
              className="text-red-500 text-xl hover:text-blue-300 hover:underline"
            >
              Register here
            </Link>
          </p>

          
        </form>
      </div>
      <Footer />
    </div>
  );
}

export default Admin;

