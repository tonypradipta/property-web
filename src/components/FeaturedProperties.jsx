import React from 'react'
import properties from '../properties';
import { FaBath, FaBed, FaHeart, FaRuler } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';

const FeaturedProperties = ({setSelectedProperty}) => {
  return (
    <section className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
        Featured Properties
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {properties.map((property) => (
          <div key={property.id} 
          className="bg-white rounded-2xl drop-shadow-lg overflow-hidden hover:drop-shadow-2xl hover:scale-105 transition-all duration-300 relative group cursor-pointer border-2 border-transparent hover:border-orange-300"
          onClick={() => setSelectedProperty(property)}>
            <div className="relative overflow-hidden">
              <img 
                src={property.image} 
                alt={property.title}
                className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white transition-all duration-200 hover:scale-110"
              >
                <FaHeart className='text-gray-600 hover:text-orange-500 transition-colors duration-200' />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                <FaLocationDot className="text-orange-500" />
                <span className="text-orange-600 font-medium">{property.location}</span>
              </div>

              <div className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-2">
                {property.price}
              </div>

              <h3 className="text-xl font-semibold mb-4 text-gray-800 group-hover:text-orange-600 transition-colors">
                {property.title}
              </h3>

              <div className="flex justify-between items-center gap-2">
                <div className="flex items-center gap-2 p-3 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg flex-1 border border-orange-100 hover:border-orange-300 transition-colors">
                  <FaBed className="text-orange-600" />
                  <span className="text-gray-700 text-sm font-medium">{property.beds}</span>
                </div>

                <div className="flex items-center gap-2 p-3 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg flex-1 border border-orange-100 hover:border-orange-300 transition-colors">
                  <FaBath className="text-orange-600" />
                  <span className="text-gray-700 text-sm font-medium">{property.baths}</span>
                </div>

                <div className="flex items-center gap-2 p-3 bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg flex-1 border border-orange-100 hover:border-orange-300 transition-colors">
                  <FaRuler className="text-orange-600" />
                  <span className="text-gray-700 text-sm font-medium">{property.sqft}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProperties