import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Не ускладнюйте передчасно",
      subtitle: "Як великі продукти починали з простого",
      content: (
        <div className="text-center space-y-6">
          <div className="text-6xl mb-4">🚀</div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Історії того, як відомі продукти робили прості рішення спочатку,
            а оптимізували пізніше
          </p>
        </div>
      )
    },
    {
      title: "Проблема: передчасна оптимізація",
      content: (
        <div className="space-y-6">
          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
            <h3 className="font-bold text-xl mb-3 text-red-800">Що ми робимо зараз:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✗ Створюємо складну автоматизацію одразу</li>
              <li>✗ Оптимізуємо до того, як з'явилась проблема</li>
              <li>✗ Витрачаємо тижні на "ідеальне" рішення</li>
              <li>✗ Створюємо складну архітектуру "на майбутнє"</li>
            </ul>
          </div>
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
            <h3 className="font-bold text-xl mb-3 text-green-800">Що робили великі продукти:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Робили швидко і просто</li>
              <li>✓ Перевіряли гіпотези</li>
              <li>✓ Оптимізували лише коли виникала реальна потреба</li>
              <li>✓ Ітерували на основі даних</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Приклад 1: Система рекомендацій Netflix",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">📼</span> Версія 1 (2006): Ручні категорії
            </h3>
            <p className="text-gray-700 mb-3">
              Контент менеджери вручну присвоювали фільмам теги: "комедія", "бойовик", "романтика"
            </p>
            <div className="bg-white p-4 rounded border">
              <code className="text-sm">
                if (user.watchedMovies.includes("Comedy")) {'{'}
                <br />
                &nbsp;&nbsp;recommend(allMovies.filter(m => m.genre === "Comedy"))
                <br />
                {'}'}
              </code>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              ⏱️ Час реалізації: 2 тижні | 👥 Команда: 3 людини
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">📊</span> Версія 2 (2008): Collaborative Filtering
            </h3>
            <p className="text-gray-700 mb-3">
              Коли база досягла 5М користувачів, додали просту колаборативну фільтрацію
            </p>
            <div className="bg-white p-4 rounded border">
              <code className="text-sm">
                similarUsers = findUsersWithSimilarTaste(currentUser)
                <br />
                recommend(whatSimilarUsersWatched)
              </code>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              ⏱️ Час розробки: 3 місяці | 👥 Команда: 8 людей
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🤖</span> Версія 3 (2012+): ML алгоритми
            </h3>
            <p className="text-gray-700 mb-3">
              При 50М+ користувачів запустили машинне навчання і нейронні мережі
            </p>
            <p className="text-sm text-gray-600">
              ⏱️ Час розробки: 2+ роки | 👥 Команда: 100+ інженерів | 💰 Бюджет: мільйони $
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Приклад 2: Пошук Airbnb",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🏠</span> Версія 1 (2008): SQL LIKE запити
            </h3>
            <p className="text-gray-700 mb-3">
              Простий пошук по місту і даті в PostgreSQL
            </p>
            <div className="bg-white p-4 rounded border">
              <code className="text-sm">
                SELECT * FROM listings
                <br />
                WHERE city LIKE '%{'{'}searchTerm{'}'}%'
                <br />
                AND available_date = '{'{'}date{'}'}'
                <br />
                LIMIT 20
              </code>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              ✓ Працювало для 1000 оголошень
              <br />
              ✓ Час відповіді: {'<'}100мс
              <br />
              ✓ Реалізація: 1 день
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🔍</span> Версія 2 (2011): Elasticsearch
            </h3>
            <p className="text-gray-700 mb-3">
              При 100К+ оголошень додали Elasticsearch з геолокацією
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Чому саме тоді? База SQL почала гальмувати (1-2 секунди)
              <br />
              ⏱️ Міграція зайняла 2 місяці
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🧠</span> Версія 3 (2015+): ML ранжування
            </h3>
            <p className="text-gray-700 mb-3">
              Складні ML моделі для персоналізації результатів
            </p>
            <p className="text-sm text-gray-600">
              100+ факторів ранжування | A/B тести | Окрема команда з 30+ людей
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Приклад 3: Деплой коду у Facebook",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">📤</span> Версія 1 (2004-2007): FTP
            </h3>
            <p className="text-gray-700 mb-3">
              Так, Facebook деплоїв код через FTP на сервери!
            </p>
            <div className="bg-white p-4 rounded border">
              <code className="text-sm">
                # deploy.sh
                <br />
                ftp -n server.facebook.com {'<<'}END
                <br />
                user deploy password123
                <br />
                put index.php
                <br />
                END
              </code>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              ✓ Працювало для 10 розробників
              <br />
              ✓ Деплой: 5 хвилин вручну
            </p>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🔧</span> Версія 2 (2008): Простий bash скрипт
            </h3>
            <p className="text-gray-700 mb-3">
              Автоматизація через rsync коли команда зросла до 50 людей
            </p>
            <div className="bg-white p-4 rounded border">
              <code className="text-sm">
                rsync -avz --delete ./ servers.txt:/var/www/
                <br />
                ssh servers "sudo service apache2 reload"
              </code>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Чому тоді? 10+ деплоїв на день, ручний процес став болючим
            </p>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <span className="text-2xl">🚀</span> Версія 3 (2012+): Власна CI/CD система
            </h3>
            <p className="text-gray-700 mb-3">
              Розробили власну систему з канарковими деплоями, автотестами та rollback
            </p>
            <p className="text-sm text-gray-600">
              1000+ інженерів | Десятки деплоїв на годину | Окрема інфра команда
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Ключовий паттерн",
      content: (
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-8 rounded-lg border-2 border-blue-300">
            <h3 className="text-2xl font-bold mb-6 text-center">Етапи еволюції:</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-blue-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div className="bg-white p-4 rounded flex-1">
                  <p className="font-semibold">Найпростіше рішення що працює</p>
                  <p className="text-sm text-gray-600">Дні або тижні розробки</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div className="bg-white p-4 rounded flex-1">
                  <p className="font-semibold">Чекаємо поки з'явиться РЕАЛЬНА проблема</p>
                  <p className="text-sm text-gray-600">Моніторимо метрики, збираємо дані</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div className="bg-white p-4 rounded flex-1">
                  <p className="font-semibold">Оптимізуємо на основі даних</p>
                  <p className="text-sm text-gray-600">Місяці розробки, але з чіткою метою</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded">
            <p className="text-lg font-semibold text-red-800 mb-2">
              ❌ Вони НЕ починали з версії 3!
            </p>
            <p className="text-gray-700">
              Netflix не будував ML систему для 1000 користувачів.
              <br />
              Airbnb не ставив Elasticsearch для 100 оголошень.
              <br />
              Facebook не будував CI/CD для 5 розробників.
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Коли почати оптимізувати?",
      content: (
        <div className="space-y-6">
          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300">
            <h3 className="text-xl font-bold mb-4 text-green-800">✅ Оптимізуй КОЛИ:</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">📊</span>
                <div>
                  <p className="font-semibold">Метрики показують проблему</p>
                  <p className="text-sm text-gray-600">Час відповіді {'>'} 2 сек, користувачі скаржаться</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">💰</span>
                <div>
                  <p className="font-semibold">Вартість проблеми {'>'} вартість рішення</p>
                  <p className="text-sm text-gray-600">Втрачаємо користувачів чи гроші</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🔄</span>
                <div>
                  <p className="font-semibold">Процес повторюється постійно</p>
                  <p className="text-sm text-gray-600">Робимо вручну 10+ разів на день</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">📈</span>
                <div>
                  <p className="font-semibold">Масштаб виріс в 10+ разів</p>
                  <p className="text-sm text-gray-600">Від 100 до 10,000 запитів</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="bg-red-50 p-6 rounded-lg border-2 border-red-300">
            <h3 className="text-xl font-bold mb-4 text-red-800">❌ НЕ оптимізуй КОЛИ:</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-2xl">🤔</span>
                <p>"А що якщо колись буде 1 мільйон користувачів?"</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <p>"Хочу зробити це максимально ідеально"</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">🆕</span>
                <p>"Я прочитав про нову технологію і хочу її спробувати"</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-2xl">⚡</span>
                <p>"Можна зробити швидше, хоч зараз і працює нормально"</p>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Що робити у нашій команді?",
      content: (
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-300">
            <h3 className="text-xl font-bold mb-4">🎯 Нові завдання:</h3>
            <ol className="space-y-3 list-decimal list-inside">
              <li className="font-semibold">
                Спочатку реалізуй найпростіший варіант
                <p className="text-sm text-gray-600 ml-6 mt-1">
                  Навіть якщо це 10 рядків коду замість "правильної" архітектури
                </p>
              </li>
              <li className="font-semibold">
                Випусти в продакшн
                <p className="text-sm text-gray-600 ml-6 mt-1">
                  Збери реальні дані про використання
                </p>
              </li>
              <li className="font-semibold">
                Додай моніторинг
                <p className="text-sm text-gray-600 ml-6 mt-1">
                  Час виконання, кількість використань, помилки
                </p>
              </li>
              <li className="font-semibold">
                Оптимізуй коли з'явиться проблема
                <p className="text-sm text-gray-600 ml-6 mt-1">
                  На основі реальних даних, а не припущень
                </p>
              </li>
            </ol>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-300">
            <h3 className="text-xl font-bold mb-4">🔄 Існуючий код:</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded">
                <p className="font-semibold mb-2">Перед рефакторингом запитай:</p>
                <ul className="text-sm space-y-2 text-gray-700">
                  <li>• Чи є реальна проблема ЗАРАЗ?</li>
                  <li>• Що показують метрики?</li>
                  <li>• Скільки часу заощадить оптимізація?</li>
                  <li>• Чи варто воно 2 тижні розробки?</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-2 border-green-300">
            <p className="text-lg font-semibold text-center">
              💡 Пам'ятай: код, який працює сьогодні, краще за ідеальний код, який буде готовий через місяць
            </p>
          </div>
        </div>
      )
    },
    {
      title: "Висновки",
      content: (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Головне правило:</h2>
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-lg text-2xl font-bold">
              "Make it work, make it right, make it fast"
            </div>
            <p className="text-gray-600 mt-4 text-lg">— Kent Beck</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-blue-50 p-6 rounded-lg text-center border-2 border-blue-300">
              <div className="text-4xl mb-3">🚀</div>
              <h3 className="font-bold mb-2">Make it work</h3>
              <p className="text-sm text-gray-600">Найпростіше рішення</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-lg text-center border-2 border-purple-300">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-bold mb-2">Make it right</h3>
              <p className="text-sm text-gray-600">Рефакторинг коли треба</p>
            </div>
            
            <div className="bg-green-50 p-6 rounded-lg text-center border-2 border-green-300">
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold mb-2">Make it fast</h3>
              <p className="text-sm text-gray-600">Оптимізація на основі даних</p>
            </div>
          </div>

          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-6 rounded mt-8">
            <p className="text-lg font-semibold mb-3">📝 Практичне завдання:</p>
            <p className="text-gray-700">
              Перед наступною автоматизацією або оптимізацією запитай себе:
              <br />
              "Чи Netflix/Airbnb/Facebook робили б це на моєму місці з моїм масштабом?"
            </p>
          </div>

          <div className="text-center mt-8 pt-8 border-t-2">
            <p className="text-xl font-semibold">Дякую за увагу! 🎉</p>
            <p className="text-gray-600 mt-2">Питання?</p>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex flex-col">
      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl min-h-[600px] p-12 flex flex-col">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              {slides[currentSlide].title}
            </h1>
            {slides[currentSlide].subtitle && (
              <p className="text-xl text-gray-500">{slides[currentSlide].subtitle}</p>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-auto">
            {slides[currentSlide].content}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t">
            <button
              onClick={prevSlide}
              className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={currentSlide === 0}
            >
              <ChevronLeft size={20} />
              Назад
            </button>

            {/* Slide indicators */}
            <div className="flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide
                      ? 'bg-blue-500 w-8'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Слайд ${index + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-4">
              <span className="text-gray-500 font-medium">
                {currentSlide + 1} / {slides.length}
              </span>
              <button
                onClick={nextSlide}
                className="flex items-center gap-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={currentSlide === slides.length - 1}
              >
                Далі
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Presentation;
