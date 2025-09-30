import React from 'react';
import { Target, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold">RE:SPOND</span>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              Digital-агентство, где результат измеряется клиентами и продажами, 
              а не просто трафиком. Мы строим воронки, приводящие к реальным продажам.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Контакты
            </h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-slate-300">+7 (495) 123-45-67</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-slate-300">hello@respond.agency</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-orange-500" />
                <span className="text-sm text-slate-300">Москва, Россия</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Следите за нами
            </h3>
            <div className="space-y-2">
              <a
                href="#"
                className="block text-sm text-slate-300 hover:text-orange-500 transition-colors"
              >
                Telegram
              </a>
              <a
                href="#"
                className="block text-sm text-slate-300 hover:text-orange-500 transition-colors"
              >
                Instagram
              </a>
              <a
                href="#"
                className="block text-sm text-slate-300 hover:text-orange-500 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-700">
          <p className="text-center text-sm text-slate-400">
            © 2025 RE:SPOND. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;