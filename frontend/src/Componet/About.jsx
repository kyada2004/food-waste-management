
import React from "react";
import { GiUmbrella } from "react-icons/gi";
import { FaHandsHelping } from "react-icons/fa";
import { IoEarth } from "react-icons/io5";
import Navbar from "./Navbar";
import Footer from "./Footer";

function About() {
  const features = [
    {
      icon: <GiUmbrella className="w-8 h-8" />,
      title: "Help & Support",
      description: "Providing comprehensive support to connect food donors with those in need, ensuring no food goes to waste.",
      bgColor: "bg-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: <IoEarth className="w-8 h-8" />,
      title: "Starve Free World",
      description: "Our mission is to create a world where everyone has access to nutritious food and no one goes hungry.",
      bgColor: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: <FaHandsHelping className="w-8 h-8" />,
      title: "Helping Hand",
      description: "Extending a helping hand to communities in need through our efficient food waste management system.",
      bgColor: "bg-red-100",
      iconColor: "text-red-600",
    },
  ];

  const values = [
    "Reduce food waste and environmental impact",
    "Connect surplus food with those in need",
    "Support NGOs and food banks",
    "Create sustainable communities",
    "Promote responsible food consumption",
  ];

  return (
    <div>
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-16 md:py-24">
        <h1 className="text-3xl md:text-5xl font-bold text-center text-white mb-4">
          🍽️ About Us
        </h1>
        <p className="text-center text-white/90 max-w-3xl mx-auto px-4 text-lg">
          Learn more about our mission to reduce food waste and fight hunger in our communities.
        </p>
      </div>

      {/* Main Content */}
      <div className="bg-zinc-200 h-auto w-full p-6 md:p-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">
            Welcome to Food Waste Management System
          </h1>
          <p className="text-center text-gray-600 mb-8 leading-relaxed">
            Food waste management involves the handling and disposal of food waste in a sustainable and responsible manner.
            Our platform connects food donors with NGOs and food banks to ensure surplus food reaches those who need it most.
          </p>
          
          {/* How It Works */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              How It Works
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0 font-bold">1</span>
                <p className="text-gray-600">
                  <strong>Donors Register:</strong> Restaurants, grocery stores, and individuals register on our platform
                </p>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0 font-bold">2</span>
                <p className="text-gray-600">
                  <strong>List Surplus Food:</strong> Donors list available surplus food with details like quantity, type, and pickup location
                </p>
              </li>
              <li className="flex items-start">
                <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0 font-bold">3</span>
                <p className="text-gray-600">
                  <strong>NGOs Request:</strong> Registered NGOs and food banks view and request available food
                </p>
              </li>
              <li className="flex items-start">
                <span className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0 font-bold">4</span>
                <p className="text-gray-600">
                  <strong>Admin Approval:</strong> Admins review and approve requests for distribution
                </p>
              </li>
              <li className="flex items-start">
                <span className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0 font-bold">5</span>
                <p className="text-gray-600">
                  <strong>Food Distributed:</strong> Food is picked up and distributed to those in need
                </p>
              </li>
            </ul>
          </div>

          {/* Our Values */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
              Our Core Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container mx-auto py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
          🌟 Our Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className={`${feature.bgColor} rounded-full p-4 mb-4`}>
                <span className={feature.iconColor}>{feature.icon}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-4xl font-bold text-white">10K+</p>
              <p className="text-gray-400">Meals Saved</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">500+</p>
              <p className="text-gray-400">NGO Partners</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">2K+</p>
              <p className="text-gray-400">Active Donors</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white">25+</p>
              <p className="text-gray-400">States Covered</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default About;

