
import React, { useState } from "react";
import bg from "../img/background.jpg";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api"; // Import the API utility

function Doner() {
  const [file, setFile] = useState();
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const fileUrl = URL.createObjectURL(selectedFile);
      setFile(selectedFile);
      setPreview(fileUrl);
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !password || !repeatPassword) {
      setMessage("Please fill all the fields.");
      return;
    }

    if (password !== repeatPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    setMessage("");

    const donerData = {
      name,
      email,
      phone,
      password,
      image: preview || null,
      registeredAt: new Date().toISOString()
    };

    try {
      // Connect to Backend API
      const result = await api.registerDonor(donerData);
      
      if (result.error) {
        setMessage(result.error);
      } else {
        setMessage("Registration successful!");
        // Store session locally if needed
        localStorage.setItem("currentDonor", JSON.stringify(result));
        
        // Redirect after short delay
        setTimeout(() => {
          navigate("/doner/donernavabar/donerdashboard");
        }, 1500);
      }

    } catch (error) {
      console.error("Registration error:", error);
      setMessage("An error occurred connecting to the server.");
    }

    setLoading(false);
  };

  return (
    <div>
      <Navbar />
      <div>
        <div
          className="w-full h-auto flex justify-center items-center px-[2%] py-[2%] bg-orange-200"
          style={{ backgroundImage: `url(${bg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <form
            action=""
            className="border-4 p-[20px] m-[20px] border-black border-black-500/50 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl"
            onSubmit={handleSubmit}
          >
            <div className="flex flex-row gap-3 items-center mb-4">
              <h2 className="text-lg font-semibold">Add Image:</h2>
              <input 
                type="file" 
                onChange={handleChange} 
                accept="image/*"
                className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
              />
              {preview && (
                <img
                  src={preview}
                  className="w-[75px] h-[75px] rounded-full border-4 border-black object-cover"
                  alt="Preview"
                />
              )}
            </div>

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Gmail <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter Gmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Repeat Password <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              placeholder="Repeat Password"
              value={repeatPassword}
              onChange={(e) => setRepeatPassword(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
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
              {loading ? 'Registering...' : 'Submit'}
            </button>

            <p className="mt-4 text-center">
              Already have an account?{" "}
              <Link to="/admin" className="text-red-500 text-xl hover:text-blue-300 hover:underline">
                Login here
              </Link>
            </p>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Doner;

