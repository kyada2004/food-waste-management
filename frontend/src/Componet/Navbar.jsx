
import React, { useState } from "react";
import Logo from "../../src/img/logo.png";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { to: "/", label: "🏠 Home" },
    { to: "/about", label: "ℹ️ About" },
    { to: "/food", label: "🍽️ Food Details" },
    { to: "/contactUs", label: "📞 Contact" },
    { to: "/doner", label: "📝 Donor" },
    { to: "/admin", label: "🔐 Admin" },
    { to: "/ngo", label: "🏢 NGO" },
  ];

  return (
    <div className="sticky top-0 z-50">
      <nav className="bg-gradient-to-r from-gray-800 via-gray-900 to-black">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={Logo}
              alt="Logo"
              className="rounded-md w-[70px] h-[60px] object-contain"
            />
            <span className="ml-3 text-white font-bold text-xl hidden sm:block">
              🍽️ FWMS
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden" onClick={toggleMenu}>
            {isOpen ? (
              <FaTimes size={24} className="text-white" />
            ) : (
              <FaBars size={24} className="text-white" />
            )}
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-white hover:text-green-400 transition-colors px-3 py-2 rounded-lg hover:bg-white/10 text-sm font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="px-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="block text-white hover:text-green-400 hover:bg-white/10 px-4 py-3 rounded-lg transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;

