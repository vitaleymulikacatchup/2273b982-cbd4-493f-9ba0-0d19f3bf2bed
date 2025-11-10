import React from 'react';
import { Heart, Eye } from 'lucide-react';

function CarListings() {
  const cars = [
    {
      id: 1,
      title: 'Mercedes-Benz G-Class 2018',
      price: '123 000 $',
      priceUah: '4 567 890 грн',
      year: 2018,
      mileage: '45 000 км',
      engine: '4.0 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Киев',
      image: '/images/mercedes-g-class.jpg',
      isVip: true
    },
    {
      id: 2,
      title: 'BMW X5 2019',
      price: '89 500 $',
      priceUah: '3 321 450 грн',
      year: 2019,
      mileage: '32 000 км',
      engine: '3.0 л',
      fuel: 'Дизель',
      transmission: 'Автомат',
      location: 'Харьков',
      image: '/images/bmw-x5.jpg'
    },
    {
      id: 3,
      title: 'Mercedes-Benz CLS-Class 2017',
      price: '67 000 $',
      priceUah: '2 485 900 грн',
      year: 2017,
      mileage: '58 000 км',
      engine: '3.5 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Одесса',
      image: '/images/mercedes-cls.jpg'
    },
    {
      id: 4,
      title: 'Mercedes-Benz GLC-Class 2020',
      price: '78 500 $',
      priceUah: '2 914 650 грн',
      year: 2020,
      mileage: '25 000 км',
      engine: '2.0 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Днепр',
      image: '/images/mercedes-glc.jpg'
    },
    {
      id: 5,
      title: 'BMW M5 2019',
      price: '145 000 $',
      priceUah: '5 382 500 грн',
      year: 2019,
      mileage: '18 000 км',
      engine: '4.4 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Киев',
      image: '/images/bmw-m5.jpg'
    },
    {
      id: 6,
      title: 'Mercedes-Benz CLS-Class 2021',
      price: '95 000 $',
      priceUah: '3 525 500 грн',
      year: 2021,
      mileage: '12 000 км',
      engine: '3.0 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Львов',
      image: '/images/mercedes-cls-2021.jpg'
    },
    {
      id: 7,
      title: 'Audi A8 2020',
      price: '112 000 $',
      priceUah: '4 156 000 грн',
      year: 2020,
      mileage: '28 000 км',
      engine: '3.0 л',
      fuel: 'Дизель',
      transmission: 'Автомат',
      location: 'Киев',
      image: '/images/audi-a8.jpg'
    },
    {
      id: 8,
      title: 'Land Rover Range Rover Sport 2018',
      price: '87 500 $',
      priceUah: '3 247 750 грн',
      year: 2018,
      mileage: '42 000 км',
      engine: '3.0 л',
      fuel: 'Дизель',
      transmission: 'Автомат',
      location: 'Одесса',
      image: '/images/range-rover-sport.jpg'
    },
    {
      id: 9,
      title: 'Mercedes-Benz E-Class 2019',
      price: '65 000 $',
      priceUah: '2 411 500 грн',
      year: 2019,
      mileage: '35 000 км',
      engine: '2.0 л',
      fuel: 'Бензин',
      transmission: 'Автомат',
      location: 'Харьков',
      image: '/images/mercedes-e-class.jpg'
    }
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">AUTO.RIA рекомендует</h2>
          <span className="text-sm text-gray-500">на правах рекламы</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <div key={car.id} className="car-card relative">
              {car.isVip && (
                <div className="absolute top-3 left-3 bg-yellow-400 text-black text-xs px-2 py-1 rounded font-medium z-10">
                  VIP
                </div>
              )}
              
              <div className="absolute top-3 right-3 z-10">
                <button className="bg-white bg-opacity-80 p-2 rounded-full hover:bg-opacity-100 transition-all">
                  <Heart className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              
              <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                <img 
                  src={car.image} 
                  alt={car.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {car.title}
                </h3>
                
                <div className="mb-3">
                  <div className="text-lg font-bold text-green-600">{car.price}</div>
                  <div className="text-sm text-gray-500">{car.priceUah}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-3">
                  <div className="flex items-center">
                    <span>{car.year} год</span>
                  </div>
                  <div className="flex items-center">
                    <span>{car.mileage}</span>
                  </div>
                  <div className="flex items-center">
                    <span>{car.engine}</span>
                  </div>
                  <div className="flex items-center">
                    <span>{car.fuel}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{car.location}</span>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>1.2k</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <button className="btn-secondary">
            Показать еще
          </button>
        </div>
      </div>
    </section>
  );
}

export default CarListings;