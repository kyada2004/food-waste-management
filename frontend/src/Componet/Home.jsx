
import React from "react";
import food from "../../src/img/food.jpg";
import { GiUmbrella } from "react-icons/gi";
import { FaHandsHelping } from "react-icons/fa";
import { IoEarth } from "react-icons/io5";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Home() {
  const stats = [
    { label: "Food Saved", value: "10,000+", icon: "🍽️" },
    { label: "NGO Partners", value: "500+", icon: "🤝" },
    { label: "Donors", value: "2,000+", icon: "❤️" },
    { label: "States Covered", value: "25+", icon: "🗺️" },
  ];

  const features = [
    {
      icon: <GiUmbrella className="w-8 h-8 text-blue-600" />,
      title: "Help & Support",
      description: "Providing comprehensive support to connect food donors with those in need, ensuring no food goes to waste.",
    },
    {
      icon: <IoEarth className="w-8 h-8 text-green-600" />,
      title: "Starve Free World",
      description: "Our mission is to create a world where everyone has access to nutritious food and no one goes hungry.",
    },
    {
      icon: <FaHandsHelping className="w-8 h-8 text-red-600" />,
      title: "Helping Hand",
      description: "Extending a helping hand to communities in need through our efficient food waste management system.",
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <div className="relative">
        <img 
          src={food} 
          alt="Food Waste Management" 
          className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            🍽️ Food Waste Management
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-3xl">
            Reducing food waste, feeding those in need, and building a sustainable future for all.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/doner"
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl"
            >
              📝 Register as Donor
            </Link>
            <Link
              to="/food"
              className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-blue-600 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
            >
              🍽️ View Food Requests
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-gray-800 via-gray-900 to-black py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <p className="text-3xl md:text-4xl font-bold text-white">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="bg-zinc-200 w-full p-6 md:p-12">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">
          Welcome to Food Waste Management System
        </h1>
        <p className="text-center text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
          Our platform connects food donors with NGOs and food banks to reduce food waste and fight hunger.
          Together, we can make a difference by ensuring surplus food reaches those who need it most.
        </p>
        
        {/* Key Points */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">How It Works</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="bg-green-100 text-green-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0">1</span>
                <p className="text-gray-600">Donors register and list their surplus food through our platform</p>
              </li>
              <li className="flex items-start">
                <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0">2</span>
                <p className="text-gray-600">NGOs and food banks view available food and submit requests</p>
              </li>
              <li className="flex items-start">
                <span className="bg-purple-100 text-purple-600 rounded-full w-8 h-8 flex items-center justify-center mr-3 mt-1 shrink-0">3</span>
                <p className="text-gray-600">Approved requests are fulfilled, reducing waste and feeding communities</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container mx-auto py-12 md:py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
          🌟 Our Mission
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center p-6 bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full p-4 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Join Us in Fighting Food Waste
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Whether you're a restaurant, grocery store, or individual, you can make a difference.
            Register today and start contributing to a sustainable future.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/doner"
              className="bg-white text-purple-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
            >
              Become a Donor
            </Link>
            <Link
              to="/contactUs"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Home;

