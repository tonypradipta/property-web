import React from 'react'
import homeImage from '../..//public/homeImage.jpg';
import { FaLocationDot } from 'react-icons/fa6';

const Home = () => {
  return (
    <div className="relative h-[100vh]">
      <img src={homeImage} className="w-full h-full object-cover" alt="" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-orange-900/20 to-black/50 flex items-center justify-center">
        <div className="text-center text-white max-w-5xl px-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-orange-300 via-amber-300 to-yellow-300 bg-clip-text text-transparent tracking-tight p-3 drop-shadow-2xl">
            Where Luxury Meets Lifestyle
          </h1>

          <p className="text-lg md:text-2xl mb-8 text-gray-100 drop-shadow-lg">
              Exclusive estates and architectural masterpieces in Bali
            </p>

            <div className="bg-gradient-to-br from-orange-500/30 to-amber-600/30 p-8 rounded-3xl shadow-2xl backdrop-blur-md max-w-2xl mx-auto border border-orange-400/30">
              <div className="flex flex-col md:flex-row gap-3">
                <input 
                  type="text" 
                  placeholder="Search by Location" 
                  className="flex-1 px-6 py-3 rounded-lg border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500 hover:border-orange-400 hover:bg-orange-50 focus:bg-white text-black transition-colors duration-200" 
                />

                <select className="px-4 py-3 rounded-lg text-gray-700 border border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white">
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="villa">Villa</option>
                </select>

                <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
                  Search
                </button>
              </div>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="flex flex-col p-3 items-center bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:from-orange-500/40 hover:to-amber-500/40 cursor-pointer border border-orange-400/20 shadow-md">
                    <FaLocationDot className="text-orange-400 mb-2 text-xl" />
                      <span className="font-semibold text-white">Canggu</span>
                    </div>

                    <div className="flex flex-col p-3 items-center bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:from-orange-500/40 hover:to-amber-500/40 cursor-pointer border border-orange-400/20 shadow-md">
                      <FaLocationDot className="text-orange-400 mb-2 text-xl" />
                      <span className="font-semibold text-white">Ubud</span>
                    </div>

                    <div className="flex flex-col p-3 items-center bg-gradient-to-br from-orange-500/30 to-amber-500/30 rounded-lg transition-all duration-300 hover:scale-105 hover:from-orange-500/40 hover:to-amber-500/40 cursor-pointer border border-orange-400/20 shadow-md">
                      <FaLocationDot className="text-orange-400 mb-2 text-xl" />
                      <span className="font-semibold text-white">Jimbaran</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </div>
  );
};

export default Home