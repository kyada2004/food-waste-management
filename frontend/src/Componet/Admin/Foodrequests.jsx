import React, { useState } from 'react';
import { api } from "../../api"; // Import the API utility

const Foodrequests = () => {
    const [formData, setFormData] = useState({
        foodItem: "",
        quantity: "",
        name: "",
        city: "",
        state: "",
        personalNumber: "",
        address: "",
        approvalStatus: "Approved", // Admins usually auto-approve their own list
        description: "",
        pickUpDate: "",
    });
    
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({ ...prevData, [name]: value }));
    };

    const validateForm = () => {
        if (!formData.foodItem || !formData.quantity || !formData.name || !formData.city || !formData.state) {
            setErrorMessage("Please fill in all required fields.");
            return false;
        }
        if (parseInt(formData.quantity) <= 0) {
            setErrorMessage("Quantity must be a positive number.");
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        setErrorMessage("");
        setSuccessMessage("");

        const newRequest = {
            ...formData,
            requestNumber: "REQ" + Date.now(),
            quantity: parseInt(formData.quantity),
            registeredEmail: "admin@fwms.com", // Set as Admin email
            approvalStatus: "Pending" // Initial status is Pending
        };

        try {
            // Save to Backend Database
            const result = await api.createFoodRequest(newRequest);
            
            if (result.error) {
                setErrorMessage(result.error);
            } else {
                setSuccessMessage("Your food request has been submitted successfully to the database!");
                
                // Reset form
                setFormData({
                    foodItem: "",
                    quantity: "",
                    name: "",
                    city: "",
                    state: "",
                    personalNumber: "",
                    address: "",
                    approvalStatus: "Approved",
                    description: "",
                    pickUpDate: "",
                });
            }
        } catch (error) {
            console.error("Error saving request:", error);
            setErrorMessage("An error occurred connecting to the server.");
        }

        setLoading(false);
    };

    // Define form fields (Removed requested fields)
    const fields = [
        { name: 'foodItem', label: 'Food Item', required: true, type: 'text' },
        { name: 'quantity', label: 'Quantity', required: true, type: 'number' },
        { name: 'name', label: 'Organization Name', required: true, type: 'text' },
        { name: 'personalNumber', label: 'Phone Number', required: false, type: 'tel' },
        { name: 'address', label: 'Address', required: false, type: 'text' },
        { name: 'city', label: 'City', required: true, type: 'text' },
        { name: 'state', label: 'State', required: true, type: 'text' },
        { name: 'description', label: 'Description', required: false, type: 'textarea' },
        { name: 'pickUpDate', label: 'Pick Up Date', required: false, type: 'date' }
    ];

    return (
        <div className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 p-6 h-[599px] overflow-auto flex-grow w-full">
            <div className="max-w-2xl mx-auto mt-10 h-full pb-10">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8">
                    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                        📋 Admin Food Request Management
                    </h1>
                    
                    {errorMessage && (
                        <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                            {errorMessage}
                        </div>
                    )}
                    
                    {successMessage && (
                        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
                            {successMessage}
                        </div>
                    )}
                    
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        {fields.map((field) => (
                            <div className="mb-4" key={field.name}>
                                <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                                    {field.label}
                                    {field.required && <span className="text-red-500 ml-1">*</span>}
                                </label>
                                {field.type === 'textarea' ? (
                                    <textarea
                                        id={field.name}
                                        name={field.name}
                                        rows="3"
                                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                    />
                                ) : (
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        type={field.type}
                                        className="block w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-gray-50"
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                    />
                                )}
                            </div>
                        ))}
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 px-4 rounded-lg font-semibold text-lg transition-all ${
                                loading 
                                    ? 'bg-gray-400 cursor-not-allowed' 
                                    : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl'
                            }`}
                        >
                            {loading ? 'Submitting to Database...' : 'Submit Request'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Foodrequests;
