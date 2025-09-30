import React from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
            Tony Estate Co.
          </h3>
          <p className="text-gray-300">Your trusted partner in finding the perfect home.</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4 text-orange-400 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li className="hover:text-orange-400 transition-colors cursor-pointer hover:translate-x-1 transform duration-200">
              → Home
            </li>
            <li className="hover:text-orange-400 transition-colors cursor-pointer hover:translate-x-1 transform duration-200">
              → Properties
            </li>
            <li className="hover:text-orange-400 transition-colors cursor-pointer hover:translate-x-1 transform duration-200">
              → About Us
            </li>
            <li className="hover:text-orange-400 transition-colors cursor-pointer hover:translate-x-1 transform duration-200">
              → Contact
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-bold mb-4 text-orange-400 text-lg">Contact Info</h4>
          <ul className="space-y-2 text-gray-300">
            <li>Denpasar, Bali</li>
            <li>Indonesia</li>
            <li className="hover:text-orange-400 transition-colors cursor-pointer">
              tonyestate@realestate.com
            </li>
            <li className="hover:text-orange-400 transition-colors cursor-pointer">
              085923159636
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-bold mb-4 text-orange-400 text-lg">Follow Us</h4>
          <div className="flex space-x-4">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-110 hover:rotate-6 shadow-lg"
            >
              <FaFacebook className='text-white text-xl'/>
            </a>

            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-110 hover:rotate-6 shadow-lg"
            >
              <FaInstagram className='text-white text-xl'/>
            </a>

            <a 
              href="https://wa.me/5551234567" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-110 hover:rotate-6 shadow-lg"
            >
              <FaWhatsapp className='text-white text-xl'/>
            </a>  
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-orange-800/50 text-center text-gray-300">
        <p className="flex items-center justify-center gap-2">
          <span>&copy; {new Date().getFullYear()}</span>
          <span className="text-orange-400 font-semibold">@tonypradiptaa</span>
          <span>| All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;