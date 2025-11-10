import React from 'react';

function NewsSection() {
  const newsItems = [
    'Автомобильная безопасность',
    'Тест драйвы',
    'Новости',
    'Как правильно выбрать авто',
    'Обзор',
    'Статьи',
    'Новые авто Тест-Драйв 2024'
  ];

  return (
    <section className="py-8 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Новости об авто</h2>
        
        <div className="flex flex-wrap gap-3">
          {newsItems.map((item, index) => (
            <button
              key={index}
              className="px-4 py-2 bg-white border border-ria-border rounded-full text-sm text-gray-700 hover:border-ria-orange hover:text-ria-orange transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
        
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Автомобили, новые AUTO.RIA Credit Service
              </h3>
              <p className="text-sm text-gray-600">
                Новый Toyota Hilux: новый стиль и дизайн, новые технические решения
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                4 способа не дать обмануть при покупке авто с пробегом в салоне
              </h3>
              <p className="text-sm text-gray-600">
                Покупка автомобиля с пробегом в автосалоне может быть безопасной
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg overflow-hidden shadow-sm">
            <div className="h-48 bg-gray-200"></div>
            <div className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">
                Читать все
              </h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;