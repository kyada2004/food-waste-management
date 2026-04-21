
import React, { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { api } from '../api'; // Use API instead of localStorage

function Food() {
  const [latestRequest, setLatestRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLatestRequest = async () => {
      try {
        const allRequests = await api.getFoodRequests();
        
        if (allRequests.length > 0) {
          // Get the most recent request
          const sortedRequests = allRequests.sort((a, b) => 
            new Date(b.createdAt) - new Date(a.createdAt)
          );
          setLatestRequest(sortedRequests[0]);
        } else {
          setError('No recent food requests available.');
        }
      } catch (err) {
        console.error('Error fetching food requests:', err);
        setError('Failed to load food requests.');
      } finally {
        setLoading(false);
      }
    };

    fetchLatestRequest();
  }, []);

  // Map fields to display format
  const displayData = latestRequest ? {
    name: latestRequest.name || 'N/A',
    personalNumber: latestRequest.personalNumber || 'N/A',
    registeredEmail: latestRequest.registeredEmail || 'N/A',
    address: latestRequest.address || 'N/A',
    state: latestRequest.state || 'N/A',
    city: latestRequest.city || 'N/A',
    description: latestRequest.description || 'N/A',
    pickUpDate: latestRequest.pickUpDate ? new Date(latestRequest.pickUpDate).toLocaleDateString() : 'Not specified',
    foodItem: latestRequest.foodItem || 'N/A',
    quantity: latestRequest.quantity || 'N/A',
    approvalStatus: latestRequest.approvalStatus || 'Pending',
    requestNumber: latestRequest.requestNumber || 'N/A'
  } : null;

  return (
    <div>
      <Navbar />
      <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 min-h-screen p-8">
        <h2 className="text-3xl font-bold text-center mb-6 text-white drop-shadow-lg">Food Request Details</h2>
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-white"></div>
          </div>
        ) : error && !displayData ? (
          <div className="bg-white/90 backdrop-blur rounded-lg shadow-lg p-8 mx-auto max-w-4xl text-center">
            <p className="text-gray-500 text-xl">{error}</p>
          </div>
        ) : displayData ? (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8 mx-auto max-w-5xl">
            <div className="flex justify-end mb-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                displayData.approvalStatus === 'Approved' 
                  ? 'bg-green-100 text-green-800' 
                  : displayData.approvalStatus === 'Rejected'
                  ? 'bg-red-100 text-red-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {displayData.approvalStatus}
              </span>
            </div>

            <table className="w-full text-left border-collapse">
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Request Number</td>
                  <td className="p-4 text-gray-800">#{displayData.requestNumber}</td>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Food Item</td>
                  <td className="p-4 text-gray-800">{displayData.foodItem}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Quantity</td>
                  <td className="p-4 text-gray-800">{displayData.quantity}</td>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Donor Name</td>
                  <td className="p-4 text-gray-800">{displayData.name}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Phone Number</td>
                  <td className="p-4 text-gray-800">{displayData.personalNumber}</td>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Email</td>
                  <td className="p-4 text-gray-800">{displayData.registeredEmail}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Pick Up Date</td>
                  <td className="p-4 text-gray-800">{displayData.pickUpDate}</td>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">State</td>
                  <td className="p-4 text-gray-800">{displayData.state}</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">City</td>
                  <td className="p-4 text-gray-800">{displayData.city}</td>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Address</td>
                  <td className="p-4 text-gray-800">{displayData.address}</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-gray-600 bg-gray-50">Description</td>
                  <td className="p-4 text-gray-800" colSpan="3">{displayData.description}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-white text-xl">No recent food requests available.</p>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Food;

