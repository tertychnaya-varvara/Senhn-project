/**
 * Senshn — Service Worker (PWA)
 * Файл: assets/js/service-worker.js
 *
 * Отвечает за офлайн-режим и кэширование ресурсов.
 * Использует стратегию "Cache First" — сначала проверяет кэш,
 * при промахе делает сетевой запрос и кладёт ответ в кэш.
 *
 * ВАЖНО: для управления всеми страницами сайта (scope: '/')
 * сервер должен отдавать заголовок:
 *   Service-Worker-Allowed: /
 * На GitHub Pages и большинстве хостингов это настраивается.
 */

// ========== ВЕРСИЯ КЭША ==========
// При изменении версии старый кэш удаляется при следующей активации.
// Поменяй 'senshn-v1' → 'senshn-v2' когда хочешь сбросить кэш у всех пользователей.
const CACHE_NAME = 'senshn-v1';

// ========== СПИСОК РЕСУРСОВ ДЛЯ ПРЕДЗАГРУЗКИ ==========
// Эти файлы кэшируются сразу при установке SW (pre-cache).
// Пути указаны относительно расположения этого файла: assets/js/
// Например, ../../index.html — подняться на 2 уровня до корня.
const PRECACHE_URLS = [
    '../../index.html',                              // Главная страница

    '../css/style.css',                              // Единый файл стилей
    'main.js',                                       // Основной JavaScript

    '../images/logo.png',                            // Логотип (основной)
    '../images/logo-192.png',                        // Логотип для PWA 192×192
    '../images/logo-512.png',                        // Логотип для PWA 512×512

    '../pages/cart.html',                            // Корзина
    '../pages/quiz/quiz-main.html',                  // Квиз подбора аромата

    '../pages/auth/login.html',                      // Страница входа
    '../pages/auth/user-dashboard.html',             // Личный кабинет пользователя
    '../pages/auth/admin-dashboard.html',            // Панель администратора

    '../pages/blog/blog-main.html',                  // Главная блога
    '../pages/blog/category-citrus.html',            // Блог: цитрусовые
    '../pages/blog/category-floral.html',            // Блог: цветочные
    '../pages/blog/category-oriental.html',          // Блог: восточные
    '../pages/blog/category-wood.html',              // Блог: древесные

    '../pages/lab/lab-main.html',                    // Лаборатория: главная
    '../pages/lab/lab-citrus.html',                  // Лаборатория: цитрусовые
    '../pages/lab/lab-floral.html',                  // Лаборатория: цветочные
    '../pages/lab/lab-oriental.html',                // Лаборатория: восточные
    '../pages/lab/lab-wood.html',                    // Лаборатория: древесные
    '../pages/lab/product-card.html',                // Карточка товара
    '../pages/lab/ingredients.html',                 // Ингредиенты
    '../pages/lab/technology.html',                  // Технология
    '../pages/lab/quality-control.html'              // Контроль качества
];

// ========== СОБЫТИЕ: УСТАНОВКА ==========
// Срабатывает один раз при первой регистрации SW.
// Открываем кэш и загружаем в него все файлы из PRECACHE_URLS.
// skipWaiting() — активирует SW немедленно, не ждёт закрытия вкладок.
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(PRECACHE_URLS)) // Загружаем все ресурсы в кэш
            .then(() => self.skipWaiting())             // Активируем SW сразу после установки
    );
});

// ========== СОБЫТИЕ: АКТИВАЦИЯ ==========
// Срабатывает после установки, когда SW берёт управление.
// Удаляет все устаревшие кэши (с другим именем версии).
// clients.claim() — SW начинает управлять уже открытыми вкладками немедленно.
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys()
            .then(keys =>
                Promise.all(
                    keys
                        .filter(k => k !== CACHE_NAME) // Оставляем только текущую версию кэша
                        .map(k => caches.delete(k))    // Удаляем все остальные
                )
            )
            .then(() => self.clients.claim()) // Берём управление открытыми вкладками
    );
});

// ========== СОБЫТИЕ: ПЕРЕХВАТ ЗАПРОСОВ ==========
// Срабатывает при каждом сетевом запросе со страниц под управлением SW.
// Стратегия: Cache First — сначала ищем в кэше, при промахе идём в сеть.
self.addEventListener('fetch', event => {
    // Пропускаем не-GET запросы (POST, PUT и т.д.) — их не кэшируем
    if (event.request.method !== 'GET') return;

    const url = event.request.url;

    // Пропускаем внешние шрифты и карты — они сами кэшируются браузером
    if (
        url.includes('fonts.googleapis') || // Google Fonts CSS
        url.includes('fonts.gstatic') ||    // Google Fonts файлы шрифтов
        url.includes('yandex.ru')           // Яндекс.Карты
    ) return;

    // Для всех остальных запросов: проверяем кэш → идём в сеть → кладём в кэш
    event.respondWith(
        caches.match(event.request).then(cached => {
            if (cached) return cached; // Нашли в кэше — возвращаем сразу (офлайн работает)

            // Не нашли в кэше — делаем сетевой запрос
            return fetch(event.request).then(response => {
                // Кэшируем только успешные ответы того же домена (basic)
                if (response && response.status === 200 && response.type === 'basic') {
                    // response.clone() нужен потому что Response можно прочитать только раз
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, response.clone()));
                }
                return response;
            });
        })
    );
});
