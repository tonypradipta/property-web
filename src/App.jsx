import React, { useState } from 'react';
import PropertyModal from "./components/PropertyModal.jsx";
import FeaturedProperties from "./components/FeaturedProperties";
import Home from "./components/Home.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <Home />

      {/* Pass fungsi setSelectedProperty ke FeaturedProperties */}
      <FeaturedProperties setSelectedProperty={setSelectedProperty} />

      <Contact />

      <Footer />

      {/* Modal hanya muncul ketika ada property yang dipilih */}
      {selectedProperty && (
        <PropertyModal 
          properties={[selectedProperty]} 
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}

export default App;