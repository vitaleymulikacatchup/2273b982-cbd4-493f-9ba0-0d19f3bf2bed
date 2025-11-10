import React from 'react';

function AutoRiaRecommends() {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">AUTO.RIA рекомендует</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Страховка финансирования</h3>
            <p className="text-sm text-gray-600 mb-4">
              Получите кредит на авто с минимальными документами и быстрым решением
            </p>
            <button className="text-blue-600 text-sm font-medium hover:underline">
              Подробнее
            </button>
          </div>
          
          <div className="bg-red-50 rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-red-500 rounded"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">На AUTO.RIA проверяют</h3>
            <p className="text-sm text-gray-600 mb-4">
              VIN проверка авто на угон, ДТП и другие проблемы
            </p>
            <button className="text-red-600 text-sm font-medium hover:underline">
              Проверить авто
            </button>
          </div>
          
          <div className="bg-green-50 rounded-lg p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-8 h-8 bg-green-500 rounded"></div>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Автосалоны на AUTO.RIA</h3>
            <p className="text-sm text-gray-600 mb-4">
              Официальные дилеры и проверенные автосалоны Украины
            </p>
            <button className="text-green-600 text-sm font-medium hover:underline">
              Найти автосалон
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AutoRiaRecommends;