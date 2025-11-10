import React, { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';

function SearchSection() {
  const [activeTab, setActiveTab] = useState('used');

  return (
    <section className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Знаем, потому что проверяем
          </h1>
          <p className="text-gray-600">
            Проверенные автомобили с пробегом в Украине
          </p>
        </div>

        {/* Search tabs */}
        <div className="flex justify-center mb-6">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('used')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'used'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Б/у авто
            </button>
            <button
              onClick={() => setActiveTab('new')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'new'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Новые авто
            </button>
          </div>
        </div>

        {/* Search form */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg border border-ria-border p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="relative">
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ria-orange focus:border-transparent appearance-none bg-white">
                  <option>Марка авто</option>
                  <option>BMW</option>
                  <option>Mercedes-Benz</option>
                  <option>Audi</option>
                  <option>Toyota</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
              
              <div className="relative">
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ria-orange focus:border-transparent appearance-none bg-white">
                  <option>Модель</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
              
              <div className="relative">
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ria-orange focus:border-transparent appearance-none bg-white">
                  <option>Область</option>
                  <option>Киевская</option>
                  <option>Харьковская</option>
                  <option>Одесская</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
              
              <div className="relative">
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ria-orange focus:border-transparent appearance-none bg-white">
                  <option>Цена от</option>
                  <option>$5,000</option>
                  <option>$10,000</option>
                  <option>$15,000</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-ria-orange text-white py-3 px-6 rounded-lg hover:bg-orange-600 transition-colors font-medium">
                Найти 123 456 авто
              </button>
              <button className="btn-secondary">
                Расширенный поиск
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SearchSection;