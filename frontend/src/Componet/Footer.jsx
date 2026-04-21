

import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-gray-800 via-gray-900 to-black text-white py-8 w-full" style={{ minWidth: '100%' }}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">🍽️ Food Waste Management</h3>
            <p className="text-gray-300 text-sm">
              Our mission is to reduce food waste by connecting donors with NGOs and food banks.
              Together, we can fight hunger and make a difference in our community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-green-400 transition-colors">🏠 Home</a></li>
              <li><a href="/about" className="hover:text-green-400 transition-colors">ℹ️ About</a></li>
              <li><a href="/contactUs" className="hover:text-green-400 transition-colors">📞 Contact</a></li>
              <li><a href="/doner" className="hover:text-green-400 transition-colors">📝 Register as Donor</a></li>
              <li><a href="/admin" className="hover:text-green-400 transition-colors">🔐 Admin Login</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-green-400">Contact Info</h3>
            <ul className="space-y-2 text-gray-300">
              <li>📍 Address: Food Waste Management System</li>
              <li>📧 Email: contact@fwms.org</li>
              <li>📞 Phone: +1 (555) 123-4567</li>
              <li>⏰ Working Hours: 24/7</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Food Waste Management System. All rights reserved.
            Made with ❤️ for a better world.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

