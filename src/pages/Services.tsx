import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Zap, 
  Target, 
  Search, 
  Mail, 
  BarChart3,
  TrendingUp,
  Users,
  Megaphone,
  Settings
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Zap,
      title: 'Комплексное продвижение: от стратегии до продаж',
      description: 'Полный цикл digital-маркетинга с фокусом на конечный результат. Анализируем бизнес, создаем стратегию, реализуем и контролируем каждый этап до получения продаж.',
      features: ['Анализ ниши и конкурентов', 'Разработка стратегии', 'Настройка всех каналов', 'Контроль и оптимизация']
    },
    {
      icon: Target,
      title: 'Таргетированная и контекстная реклама с упором на ROI',
      description: 'Настраиваем рекламу в Facebook, Instagram, Google Ads и Яндекс.Директ с четким отслеживанием возврата инвестиций и постоянной оптимизацией.',
      features: ['Настройка кампаний', 'A/B тесты креативов', 'Оптимизация ставок', 'Детальная аналитика ROI']
    },
    {
      icon: Search,
      title: 'SEO с прицелом на лидогенерацию',
      description: 'Продвигаем сайт не ради позиций, а для привлечения целевой аудитории, готовой к покупке. Работаем с коммерческими запросами.',
      features: ['Техническая оптимизация', 'Контент-маркетинг', 'Линкбилдинг', 'Локальное SEO']
    },
    {
      icon: Mail,
      title: 'E-mail и CRM-маркетинг для повторных продаж',
      description: 'Выстраиваем автоматизированные цепочки для удержания клиентов и увеличения среднего чека через e-mail рассылки и CRM-системы.',
      features: ['Настройка автоворонок', 'Сегментация базы', 'Персонализация писем', 'Интеграция с CRM']
    },
    {
      icon: BarChart3,
      title: 'Аналитика и оптимизация воронки',
      description: 'Внедряем системы сквозной аналитики для отслеживания каждого клиента от первого контакта до покупки. Находим точки роста и устраняем узкие места.',
      features: ['Сквозная аналитика', 'Настройка целей', 'Анализ воронки', 'Рекомендации по оптимизации']
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">
            Наши услуги — всё ради роста продаж
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Каждая услуга направлена на получение конкретного результата: больше клиентов и выше прибыль
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } items-center gap-12`}
                >
                  <div className="flex-1">
                    <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                      <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                        <Icon className="h-8 w-8 text-orange-500" />
                      </div>
                      
                      <h3 className="text-2xl font-bold text-slate-800 mb-4">
                        {service.title}
                      </h3>
                      
                      <p className="text-slate-600 text-lg leading-relaxed mb-6">
                        {service.description}
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature, featureIndex) => (
                          <div
                            key={featureIndex}
                            className="flex items-center space-x-3"
                          >
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span className="text-slate-700 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex justify-center">
                    <div className="w-80 h-80 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center">
                      <Icon className="h-32 w-32 text-orange-500 opacity-20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <TrendingUp className="h-12 w-12 text-orange-500 mx-auto" />
              <div className="text-4xl font-bold">250%</div>
              <div className="text-slate-300">Средний рост продаж клиентов</div>
            </div>
            
            <div className="space-y-4">
              <Users className="h-12 w-12 text-orange-500 mx-auto" />
              <div className="text-4xl font-bold">120+</div>
              <div className="text-slate-300">Успешных проектов</div>
            </div>
            
            <div className="space-y-4">
              <Settings className="h-12 w-12 text-orange-500 mx-auto" />
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-slate-300">Мониторинг кампаний</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-orange-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Не трафик ради трафика. Только продажи.
          </h2>
          <p className="text-xl mb-10 leading-relaxed opacity-90">
            Давайте обсудим ваш проект и покажем, как можно увеличить продажи
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center px-8 py-4 bg-white text-orange-500 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Оставить заявку
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;