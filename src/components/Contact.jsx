import React from 'react'

const Contact = () => {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 text-white py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-300 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Ready to Find Your Dream Home?
        </h2>
        <p className="text-lg md:text-xl mb-8 text-orange-50">
          Contact our real estate experts today and make your dreams come true
        </p>
        <button className="bg-white text-orange-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-orange-50 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
          Contact Us Now
        </button>
      </div>
    </section>
  )
}

export default Contact