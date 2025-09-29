import React, { useState, useMemo } from 'react';
import ReactDOM from 'react-dom/client';

// --- Типы данных ---
interface Service {
  name: string;
  price: number;
}

interface ServiceCategoryData {
  title: string;
  services: Service[];
}

// --- Данные об услугах ---
const serviceData: ServiceCategoryData[] = [
  {
    title: 'Frontend',
    services: [
      { name: 'Верстка', price: 10000 },
      { name: 'Лендинг', price: 20000 },
      { name: 'Интернет-магазин', price: 70000 },
      { name: 'Многостраничный сайт', price: 30000 },
      { name: 'Коммерческий сайт', price: 100000 },
      { name: 'Сайт на WordPress', price: 50000 },
    ],
  },
  {
    title: 'Backend',
    services: [
      { name: 'Интеграция с БД', price: 20000 },
      { name: 'Аутентификация', price: 10000 },
      { name: 'Админка', price: 15000 },
      { name: 'Хостинг', price: 10000 },
    ],
  },
  {
    title: 'Design',
    services: [
      { name: 'UI/UX Дизайн', price: 10000 },
      { name: 'Логотип', price: 5000 },
    ],
  },
];

// --- Компонент калькулятора ---
const PortfolioCalculator = () => {
  const [selectedServices, setSelectedServices] = useState<Set<string>>(new Set());

  const handleServiceToggle = (serviceName: string) => {
    setSelectedServices(prevSelected => {
      const newSelected = new Set(prevSelected);
      if (newSelected.has(serviceName)) {
        newSelected.delete(serviceName);
      } else {
        newSelected.add(serviceName);
      }
      return newSelected;
    });
  };

  const totalCost = useMemo(() => {
    let total = 0;
    const allServices = serviceData.flatMap(category => category.services);
    selectedServices.forEach(serviceName => {
      const service = allServices.find(s => s.name === serviceName);
      if (service) {
        total += service.price;
      }
    });
    return total;
  }, [selectedServices]);

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-black via-gray-900 to-black" id="calculator">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12">
          <h2 className="text-4xl text-primary sm:text-5xl font-bold mb-3">Калькулятор услуг</h2>
          <p className="text-lg text-gray-400">Выберите услуги для расчета примерной стоимости проекта.</p>
        </header>

        <div className="space-y-12">
          {serviceData.map(category => (
            <div key={category.title}>
              <h3 className="text-2xl sm:text-3xl font-bold text-primary border-b-2 border-gray-700 pb-2 mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {category.services.map(service => {
                  const isSelected = selectedServices.has(service.name);
                  return (
                    <button
                      key={service.name}
                      onClick={() => handleServiceToggle(service.name)}
                      className={`
                        py-2 px-4 rounded-lg cursor-pointer transition-all duration-200 ease-in-out
                        border-2 
                        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-primary
                        ${isSelected
                          ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-500/20'
                          : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-red-6 00 hover:text-white'
                        }
                      `}
                      aria-pressed={isSelected}
                    >
                      <span className="font-medium">{service.name}</span>
                      <span className="text-sm opacity-80 ml-2">(₽{service.price})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sticky bottom-4 z-10">
          <div className="bg-gray-900/80 backdrop-blur-sm border-2 border-gray-700 rounded-xl p-4 sm:p-6 flex justify-between items-center shadow-2xl">
            <span className="text-xl sm:text-2xl font-semibold text-gray-200">Итоговая стоимость:</span>
            <div className="text-2xl sm:text-4xl font-bold text-primary tracking-wider">
              ₽{totalCost.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


export default PortfolioCalculator;