import React, { useState } from 'react';
import { FaBed, FaBath, FaRuler, FaHeart, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { FaLocationDot, FaXmark } from 'react-icons/fa6';

const PropertyModal = ({ onClose, properties }) => {
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!properties || properties.length === 0) {
    return null;
  }

  const currentProperty = properties[currentPropertyIndex];
  const images = currentProperty.images || [currentProperty.image];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4 animate-fadeIn" 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image Section */}
        <div className="relative h-[300px] md:h-[400px] group">
          <img 
            src={images[currentImageIndex]} 
            alt={`${currentProperty.title} - Image ${currentImageIndex + 1}`}
            className="w-full h-full object-cover rounded-t-2xl" 
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-t-2xl"></div>
          
          {/* Previous Button */}
          {images.length > 1 && (
            <button 
              onClick={prevImage} 
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-orange-500 to-orange-600 text-white p-3 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:scale-110 opacity-0 group-hover:opacity-100"
            >
              <FaChevronLeft size={20} />
            </button>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <button 
              onClick={nextImage} 
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-orange-500 to-orange-600 text-white p-3 rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:scale-110 opacity-0 group-hover:opacity-100"
            >
              <FaChevronRight size={20} />
            </button>
          )}

          {/* Close Button */}
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all duration-300 shadow-lg hover:scale-110 hover:rotate-90"
          >
            <FaXmark size={20} />
          </button>

          {/* Favorite & Image Counter */}
          <div className="absolute bottom-4 right-4 flex items-center gap-4">
            <button 
              onClick={() => setIsFavorite(!isFavorite)} 
              className="bg-white/90 p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:scale-110"
            >
              <FaHeart 
                className={`${isFavorite ? 'text-orange-500' : 'text-gray-500'} transition-colors duration-300`} 
                size={20} 
              />
            </button>
            {images.length > 1 && (
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                {currentImageIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>

        {/* Property Details */}
        <div className="p-6 md:p-8">
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
            <FaLocationDot className="text-orange-500 text-lg" />
            <span className="text-orange-600 font-semibold">{currentProperty.location}</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">
            {currentProperty.title}
          </h2>
          
          <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-6">
            {currentProperty.price}
          </div>

          {/* Property Features */}
          <div className="flex gap-2 md:gap-4 mb-6">
            <div className="flex items-center gap-2 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl flex-1 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg">
              <FaBed className="text-orange-600 text-xl" />
              <div className="flex flex-col">
                <span className="text-gray-700 text-sm md:text-base font-semibold">{currentProperty.beds}</span>
                <span className="text-gray-500 text-xs">Beds</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl flex-1 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg">
              <FaBath className="text-orange-600 text-xl" />
              <div className="flex flex-col">
                <span className="text-gray-700 text-sm md:text-base font-semibold">{currentProperty.baths}</span>
                <span className="text-gray-500 text-xs">Baths</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl flex-1 border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:shadow-lg">
              <FaRuler className="text-orange-600 text-xl" />
              <div className="flex flex-col">
                <span className="text-gray-700 text-sm md:text-base font-semibold">{currentProperty.sqft}</span>
                <span className="text-gray-500 text-xs">sqft</span>
              </div>
            </div>
          </div>

          {/* Description if available */}
          {currentProperty.description && (
            <div className="mt-6 p-4 bg-gradient-to-br from-orange-50 to-amber-50 rounded-xl border border-orange-200">
              <h3 className="text-lg font-bold text-orange-600 mb-2">Description</h3>
              <p className="text-gray-700 leading-relaxed">{currentProperty.description}</p>
            </div>
          )}

          {/* Action Button */}
          <button className="w-full mt-6 bg-gradient-to-r from-orange-500 to-orange-600 text-white py-4 rounded-xl font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]">
            Contact Agent
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyModal;