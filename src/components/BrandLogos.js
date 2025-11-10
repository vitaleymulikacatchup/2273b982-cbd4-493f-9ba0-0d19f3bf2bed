import React from 'react';

function BrandLogos() {
  const brands = [
    { name: 'Opel', count: '+10', image: '/images/opel-logo.png' },
    { name: 'Volkswagen', count: '+13', image: '/images/vw-logo.png' },
    { name: 'Honda', count: '+7', image: '/images/honda-logo.png' },
    { name: 'Audi', count: '+8', image: '/images/audi-logo.png' },
    { name: 'Mercedes-Benz', count: '+15', image: '/images/mercedes-logo.png' },
    { name: 'BMW', count: '+12', image: '/images/bmw-logo.png' },
    { name: 'Ford', count: '+9', image: '/images/ford-logo.png' },
    { name: 'Toyota', count: '+11', image: '/images/toyota-logo.png' },
    { name: 'Hyundai', count: '+6', image: '/images/hyundai-logo.png' }
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Популярные марки</h2>
        
        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-4">
          {brands.map((brand, index) => (
            <div key={index} className="relative group cursor-pointer">
              <div className="brand-logo">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="text-center mt-2">
                <p className="text-xs text-gray-600">{brand.name}</p>
              </div>
              {brand.count && (
                <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
                  {brand.count}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandLogos;