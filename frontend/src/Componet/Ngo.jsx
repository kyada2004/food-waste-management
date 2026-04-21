import React, { useState } from "react";
import bg from "../img/background.jpg";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api"; // Import the API utility

function Ngo() {
  const [file, setFile] = useState();
  const [preview, setPreview] = useState(null);
  const [name, setName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [description, setDescription] = useState("");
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

    if (!name || !organizationName || !email || !phone || !address || !city || !state || !password || !repeatPassword) {
      setMessage("Please fill all the required fields.");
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

    const ngoData = {
      name,
      organizationName,
      email,
      phone,
      address,
      city,
      state,
      password,
      image: preview || null,
      description,
      registeredAt: new Date().toISOString()
    };

    try {
      // Connect to Backend API
      const result = await api.registerNGO(ngoData);
      
      if (result.error) {
        setMessage(result.error);
      } else {
        setMessage("Registration successful!");
        // Store session locally if needed
        localStorage.setItem("currentNgo", JSON.stringify(result));

        setTimeout(() => {
          navigate("/ngologin");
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
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">🏢 NGO Registration</h1>

            <div className="flex flex-row gap-3 items-center mb-4">
              <h2 className="text-lg font-semibold">Organization Image:</h2>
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
              Contact Person Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Contact Person Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Organization Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Organization Name"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter Email"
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
              Address <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              State <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-[500px] h-[50px] border-2 border-black rounded-full bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500"
            />

            <label className="text-lg text-black decoration-solid flex m-[5px]">
              Description
            </label>
            <textarea
              placeholder="Enter Organization Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-[500px] h-[80px] border-2 border-black rounded-xl bg-white placeholder:p-5 text-black focus:ring-2 focus:ring-purple-500 p-3"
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
              {loading ? 'Registering...' : 'Register NGO'}
            </button>

            <p className="mt-4 text-center">
              Already have an account?{" "}
              <Link to="/ngologin" className="text-red-500 text-xl hover:text-blue-300 hover:underline">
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

export default Ngo;

