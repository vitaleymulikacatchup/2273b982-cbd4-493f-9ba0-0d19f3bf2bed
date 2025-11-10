import React, { useState } from 'react';
import { Menu, X, User, Heart, Plus } from 'lucide-react';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-ria-border">
      {/* Top banner */}
      <div className="bg-blue-600 text-white text-center py-2 text-sm">
        <span className="inline-flex items-center">
          🇺🇦 Донат до донату — автівка на фронт! Подвоїмо кожну гривню!
        </span>
      </div>
      
      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="flex items-center">
                <div className="bg-ria-orange text-white px-2 py-1 rounded text-lg font-bold mr-1">
                  auto
                </div>
                <div className="bg-ria-blue text-white px-2 py-1 rounded text-lg font-bold">
                  .ria
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#" className="text-gray-700 hover:text-ria-orange px-3 py-2 text-sm font-medium">
                Автомобили б/у
              </a>
              <a href="#" className="text-gray-700 hover:text-ria-orange px-3 py-2 text-sm font-medium">
                Новые авто
              </a>
              <a href="#" className="text-gray-700 hover:text-ria-orange px-3 py-2 text-sm font-medium">
                Все для авто
              </a>
              <a href="#" className="text-gray-700 hover:text-ria-orange px-3 py-2 text-sm font-medium">
                GARAGE.AUTO.RIA
              </a>
              <a href="#" className="text-gray-700 hover:text-ria-orange px-3 py-2 text-sm font-medium">
                Поддержка 24/7
              </a>
            </div>
          </nav>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-ria-orange">
              <Heart className="w-5 h-5" />
            </button>
            <button className="text-gray-700 hover:text-ria-orange">
              <User className="w-5 h-5" />
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Продать авто</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-ria-orange"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-ria-border">
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-ria-orange">
              Автомобили б/у
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-ria-orange">
              Новые авто
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-ria-orange">
              Все для авто
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-ria-orange">
              GARAGE.AUTO.RIA
            </a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-ria-orange">
              Поддержка 24/7
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;