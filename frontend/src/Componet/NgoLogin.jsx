import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import bg from "../img/background.jpg";
import { api } from "../api"; // Import the API utility

function NgoLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please fill all the fields.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      // Fetch NGOs from Backend
      const allNgos = await api.getNGOs();

      const user = allNgos.find(
        ngo => ngo.email === email && ngo.password === password
      );

      if (user) {
        // Store current NGO session
        localStorage.setItem("currentNgo", JSON.stringify(user));
        setMessage("Login successful!");
        navigate("/ngo/ngodashboard");
      } else {
        setMessage("Invalid credentials. Please check your email and password.");
      }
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
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">🔐 NGO Login</h1>

          <label className="text-lg text-black decoration-solid flex m-[10px]">
            Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            Create a new NGO account{" "}
            <Link
              to="/ngo"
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

export default NgoLogin;

