
// ContactUs.js (Frontend React Component)
import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { api } from "../api"; // Import the API utility

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [adminMessage, setAdminMessage] = useState("");

  useEffect(() => {
    fetchAdminMessage();
  }, []);

  const fetchAdminMessage = async () => {
    try {
      const allNotifications = await api.getNotifications();
      const adminNotifications = allNotifications.filter(n => n.type === 'admin_message');
      if (adminNotifications.length > 0) {
        // Sort latest first
        adminNotifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setAdminMessage(adminNotifications[0].message);
      }
    } catch (error) {
      console.error("Error fetching admin message:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // Connect to Backend API
      const result = await api.sendContactMessage({
        ...formData,
        submittedAt: new Date().toISOString()
      });

      if (result.error) {
        setErrorMessage(result.error);
      } else {
        setSuccessMessage("Your message has been sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage("An error occurred connecting to the server.");
    }

    setLoading(false);
  };

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center px-4 flex-row p-[50px]">
        <div className="bg-white/95 backdrop-blur-sm shadow-2xl rounded-lg p-8 max-w-lg w-full">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">📞 Contact Us</h1>
          
          {adminMessage && (
            <div className="mb-6 p-4 bg-indigo-100 border border-indigo-400 text-indigo-700 rounded-lg text-center font-medium italic">
              " {adminMessage} "
            </div>
          )}

          {successMessage && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              {successMessage}
            </div>
          )}
          
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1" htmlFor="name">Name <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                name="name" 
                id="name" 
                value={formData.name} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                required 
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1" htmlFor="email">Email <span className="text-red-500">*</span></label>
              <input 
                type="email" 
                name="email" 
                id="email" 
                value={formData.email} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                required 
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1" htmlFor="subject">Subject <span className="text-red-500">*</span></label>
              <input 
                type="text" 
                name="subject" 
                id="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                required 
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1" htmlFor="message">Message <span className="text-red-500">*</span></label>
              <textarea 
                name="message" 
                id="message" 
                value={formData.message} 
                onChange={handleChange} 
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                rows="5" 
                required 
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold text-lg transition-all ${
                loading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg'
              }`}
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ContactUs;

