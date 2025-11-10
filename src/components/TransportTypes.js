import React from 'react';

function TransportTypes() {
  const transportTypes = [
    { name: 'Легковые', count: '234 567', icon: '🚗' },
    { name: 'Внедорожники', count: '45 678', icon: '🚙' },
    { name: 'Микроавтобусы', count: '12 345', icon: '🚐' },
    { name: 'Грузовики', count: '23 456', icon: '🚛' },
    { name: 'Автобусы', count: '3 456', icon: '🚌' },
    { name: 'Спецтехника', count: '8 901', icon: '🚜' },
    { name: 'Прицепы', count: '5 678', icon: '🚚' },
    { name: 'Мотоциклы', count: '15 432', icon: '🏍️' },
    { name: 'Скутеры', count: '7 890', icon: '🛵' },
    { name: 'Квадроциклы', count: '2 345', icon: '🏎️' },
    { name: 'Снегоходы', count: '1 234', icon: '🛷' },
    { name: 'Водный транспорт', count: '4 567', icon: '🚤' }
  ];

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Типы транспорта</h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {transportTypes.map((type, index) => (
            <div key={index} className="text-center p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="text-3xl mb-2">{type.icon}</div>
              <h3 className="font-medium text-gray-900 text-sm mb-1">{type.name}</h3>
              <p className="text-xs text-gray-500">{type.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TransportTypes;