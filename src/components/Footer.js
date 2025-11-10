import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-ria-orange text-white px-2 py-1 rounded text-lg font-bold mr-1">
                auto
              </div>
              <div className="bg-ria-blue text-white px-2 py-1 rounded text-lg font-bold">
                .ria
              </div>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Помощь в покупке и продаже автомобилей
            </p>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-gray-400">
                <Phone className="w-4 h-4 mr-2" />
                <span>0 800 500 123</span>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Mail className="w-4 h-4 mr-2" />
                <span>support@auto.ria.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Сервисы</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Отзывы о авто</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Авто Лидер</a></li>
              <li><a href="#" className="hover:text-white transition-colors">RIA.com</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Каталог автосалонов</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Безопасные сделки</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Вакансии AUTO.RIA</a></li>
            </ul>
          </div>

          {/* Used Cars */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Б/у авто</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Автодилеры</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Авто из Европы</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Пригнанные авто</a></li>
            </ul>
          </div>

          {/* New Cars */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Новые авто</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Автосалоны</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Мотосалоны</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Спецтехника</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Электромобили</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Растаможка</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Онлайн-журнал</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Автоцентр AUTO.RIA</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-gray-400 mb-4 md:mb-0">
              © 2014-2025 RIA.com
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Соглашение о предоставлении услуг</a>
              <a href="#" className="hover:text-white transition-colors">Политика Конфиденциальности</a>
              <a href="#" className="hover:text-white transition-colors">Карта сайта</a>
              <a href="#" className="hover:text-white transition-colors">Вернуться к предыдущей версии</a>
              <select className="bg-transparent border border-gray-700 rounded px-2 py-1">
                <option value="ru">Русский</option>
                <option value="uk">Українська</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;