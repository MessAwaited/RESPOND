import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, BarChart3, Users, Target, CheckCircle } from 'lucide-react';

const Home = () => {
  const approaches = [
    {
      icon: TrendingUp,
      title: 'Фокус на ROI',
      description: 'Каждый рубль вложений должен приносить измеримую прибыль'
    },
    {
      icon: BarChart3,
      title: 'Прозрачная аналитика',
      description: 'Полная отчетность по всем показателям и результатам'
    },
    {
      icon: Users,
      title: 'Сильная команда',
      description: 'Профессионалы с опытом в различных нишах и проектах'
    },
    {
      icon: Target,
      title: 'Клиенты важнее трафика',
      description: 'Привлекаем не просто посетителей, а реальных покупателей'
    }
  ];

  const cases = [
    {
      client: 'E-commerce проект',
      task: 'Увеличить конверсию интернет-магазина мебели',
      solution: 'Оптимизировали воронку продаж и настроили ретаргетинг',
      result: 'Рост продаж на 280% за 4 месяца'
    },
    {
      client: 'IT-услуги',
      task: 'Привлечь B2B клиентов для разработки ПО',
      solution: 'Комплексная стратегия: контекст + LinkedIn + e-mail',
      result: 'Стоимость лида снизилась в 3 раза'
    },
    {
      client: 'Медицинская клиника',
      task: 'Увеличить поток пациентов на платные услуги',
      solution: 'SEO + таргетинг + оптимизация сайта',
      result: 'Прирост записей на 150% за 6 месяцев'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              RE:SPOND — digital-агентство,<br />
              где результат измеряется<br />
              <span className="text-orange-500">клиентами и продажами</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              Мы строим воронки, приводящие к реальным продажам
            </p>
            <Link
              to="/contacts"
              className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Запросить стратегию
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Наш подход
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Мы не просто привлекаем трафик — мы создаем систему для получения клиентов
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {approaches.map((approach, index) => {
              const Icon = approach.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2 text-center"
                >
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">
                    {approach.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {approach.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">
              Наши кейсы
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Реальные результаты для реальных клиентов
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {cases.map((caseItem, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-lg font-semibold text-orange-500 mb-4">
                  {caseItem.client}
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">Задача:</h4>
                    <p className="text-slate-600 text-sm">{caseItem.task}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-slate-800 mb-2">Решение:</h4>
                    <p className="text-slate-600 text-sm">{caseItem.solution}</p>
                  </div>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center mb-2">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <h4 className="font-medium text-green-800">Результат:</h4>
                    </div>
                    <p className="text-green-700 font-semibold">{caseItem.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-slate-800 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Хотите клиентов, а не просто трафик?
          </h2>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed">
            Давайте обсудим стратегию, которая приведет к реальным продажам вашего бизнеса
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center px-8 py-4 bg-orange-500 text-white font-semibold rounded-lg hover:bg-orange-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Связаться с нами
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;