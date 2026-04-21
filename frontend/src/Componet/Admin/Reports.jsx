

import React, { useState, useEffect } from "react";
import { api } from "../../api"; // Import the API utility

function Reports() {
  const [adminMessage, setAdminMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Load admin message from Backend (fetching all notifications and picking the latest 'admin_message')
      const allNotifications = await api.getNotifications();
      const adminNotifications = allNotifications.filter(n => n.type === 'admin_message');
      if (adminNotifications.length > 0) {
        // Sort by timestamp if not already sorted, latest first
        adminNotifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        setAdminMessage(adminNotifications[0].message);
      }
      
      // Fetch messages from Backend
      const allMessages = await api.getContactMessages();
      setMessages(allMessages);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdminMessageChange = (e) => {
    setAdminMessage(e.target.value);
  };

  const handleSaveMessage = async () => {
    if (!adminMessage.trim()) {
      alert("Please enter a message.");
      return;
    }

    try {
      setLoading(true);
      await api.createNotification({
        type: 'admin_message',
        message: adminMessage,
        recipientEmail: 'admin@system.com', // System-wide message placeholder
        timestamp: new Date().toISOString()
      });
      alert("Admin message saved successfully to database!");
    } catch (error) {
      console.error("Error saving message:", error);
      alert("Failed to save message to database.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMessage = async (index, messageId) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      try {
        // Direct fetch for delete if not in api.js
        await fetch(`http://localhost:5000/api/contactMessages/${messageId}`, { method: 'DELETE' });
        
        const updatedMessages = messages.filter((_, i) => i !== index);
        setMessages(updatedMessages);
        alert("Message deleted successfully!");
      } catch (error) {
        console.error("Error deleting message:", error);
        alert("Failed to delete message.");
      }
    }
  };

  const handleClearAllMessages = async () => {
    if (window.confirm("Are you sure you want to delete all messages?")) {
      try {
        // In a real app, we'd have a bulk delete endpoint
        for (const msg of messages) {
          await fetch(`http://localhost:5000/api/contactMessages/${msg._id}`, { method: 'DELETE' });
        }
        setMessages([]);
        alert("All messages cleared!");
      } catch (error) {
        console.error("Error clearing messages:", error);
      }
    }
  };

  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 h-full overflow-auto">
      <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Admin Message Section */}
        <div className="bg-white/95 backdrop-blur shadow-2xl rounded-xl p-8 max-w-2xl w-full mb-8">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-2">
            💬 Admin Message
          </h1>
          
          <label className="block text-gray-700 font-medium mb-2">
            Message for Contact Us page:
          </label>
          <textarea
            value={adminMessage}
            onChange={handleAdminMessageChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            rows="4"
            placeholder="Enter a message to display on the Contact Us page..."
          />
          <button
            onClick={handleSaveMessage}
            className="mt-4 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
          >
            💾 Save Message
          </button>
        </div>

        {/* Messages Section */}
        <div className="w-full max-w-6xl bg-white/95 backdrop-blur shadow-2xl rounded-xl overflow-hidden">
          <div className="p-4 bg-gradient-to-r from-purple-600 to-pink-600 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              📬 Submitted Messages ({messages.length})
            </h2>
            {messages.length > 0 && (
              <button
                onClick={handleClearAllMessages}
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-all"
              >
                🗑️ Clear All
              </button>
            )}
          </div>
          
          {loading ? (
            <div className="p-8 text-center">
              <p className="text-gray-500 text-xl">Loading...</p>
            </div>
          ) : messages.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-4xl mb-4">📭</p>
              <p className="text-gray-500 text-xl">No messages yet</p>
              <p className="text-gray-400 mt-2">Submitted messages from the Contact Us form will appear here</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="py-4 px-4 text-left text-sm font-semibold text-gray-700">Name</th>
                    <th className="py-4 px-4 text-left text-sm font-semibold text-gray-700">Email</th>
                    <th className="py-4 px-4 text-left text-sm font-semibold text-gray-700">Subject</th>
                    <th className="py-4 px-4 text-left text-sm font-semibold text-gray-700">Message</th>
                    <th className="py-4 px-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg, index) => (
                    <tr key={index} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm font-medium">{msg.name || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{msg.email || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">{msg.subject || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm max-w-xs truncate">{msg.message || 'N/A'}</td>
                      <td className="py-3 px-4 text-sm">
                        <button
                          onClick={() => handleDeleteMessage(index)}
                          className="bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:bg-red-600 transition-all"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reports;


