import React from 'react';

function CatalogSection() {
  const catalogData = [
    { brand: 'Acura', count: '346 000', price: '24 000' },
    { brand: 'Volkswagen', count: '24 000', price: 'Audi' },
    { brand: 'Audi', count: '8 000', price: 'Lexus' },
    { brand: 'Lexus', count: '4 000', price: '1 000' },
    { brand: 'BMW', count: '12 000', price: '2 000' },
    { brand: 'Mercedes-Benz', count: '15 000', price: '3 000' },
    { brand: 'Toyota', count: '25 000', price: '1 500' },
    { brand: 'Honda', count: '18 000', price: '1 200' },
    { brand: 'Ford', count: '20 000', price: '800' },
    { brand: 'Hyundai', count: '22 000', price: '900' },
    { brand: 'Kia', count: '19 000', price: '750' },
    { brand: 'Nissan', count: '16 000', price: '1 100' },
    { brand: 'Mazda', count: '14 000', price: '950' },
    { brand: 'Subaru', count: '8 500', price: '1 300' },
    { brand: 'Mitsubishi', count: '11 000', price: '700' },
    { brand: 'Suzuki', count: '9 000', price: '600' },
    { brand: 'Infiniti', count: '5 500', price: '1 800' },
    { brand: 'Cadillac', count: '3 200', price: '2 500' },
    { brand: 'Lincoln', count: '2 800', price: '2 200' },
    { brand: 'Jeep', count: '7 500', price: '1 400' }
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Каталог автомобилей</h2>
        
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Марка
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Количество
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Цена от
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Популярные
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {catalogData.slice(0, 10).map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.brand}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {item.count}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${item.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600 hover:underline cursor-pointer">
                      {item.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600 mb-4">
            AUTO.RIA — найбільший автомобільний портал України. Тисячі оголошень про продаж авто в Україні. Підбір автомобіля, порівняння цін, характеристик, фото. Купівля та продаж автомобілів.
          </p>
        </div>
      </div>
    </section>
  );
}

export default CatalogSection;