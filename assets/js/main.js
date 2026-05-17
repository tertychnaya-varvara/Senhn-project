/**
 * Senshn — Платформа-агрегатор парфюмерии
 * Основной файл JavaScript
 * Версия: 9.0 (очищенная, только необходимый функционал)
 */

// ========== 1. ГЛОБАЛЬНЫЕ КОНСТАНТЫ ==========
// Объект с глобальными константами для настройки приложения
const C = {
    TOAST_DURATION: 1700,        // Длительность показа всплывающего уведомления в миллисекундах (1.7 секунды)
    REDIRECT_DELAY: 800,         // Задержка перед перенаправлением на другую страницу в миллисекундах (0.8 секунды)
    AUTO_SLIDE: 5000,            // Интервал автоматического переключения слайдов в миллисекундах (5 секунд)
    CART_KEY: 'senshn_cart',     // Ключ для хранения корзины в localStorage
    SESSION_KEY: 'senshn_session', // Ключ для хранения сессии пользователя в localStorage
    THEME_KEY: 'senshn_theme',   // Ключ для хранения темы оформления в localStorage
    REVIEWS_KEY: 'senshn_reviews', // Ключ для хранения отзывов в localStorage
    FAVS_KEY: 'senshn_favs'       // Ключ для хранения избранного в localStorage
};

// ========== 2. БАЗА ПОЛЬЗОВАТЕЛЕЙ ==========
// Объект с зарегистрированными пользователями (email: данные пользователя)
const USERS = {
    'user@senshn.ru': {          // Email обычного пользователя
        password: 'user123',     // Пароль пользователя
        role: 'user',            // Роль: обычный пользователь
        name: 'Анна Воронцова'   // Отображаемое имя пользователя
    },
    'admin@senshn.ru': {         // Email администратора
        password: 'admin456',    // Пароль администратора
        role: 'admin',           // Роль: администратор
        name: 'Екатерина Демидова' // Отображаемое имя администратора
    }
};

// ========== 3. ЗАДАЧИ ДЛЯ АДМИНИСТРАТОРА ==========
// Массив задач для администратора (можно изменять динамически)
let ADMIN_TASKS = [
    { title: 'Задача #001', assignee: 'Анна Воронцова' }, // Задача 1: исполнитель Анна
    { title: 'Задача #002', assignee: 'Марк Делоне' },    // Задача 2: исполнитель Марк
    { title: 'Задача #003', assignee: 'Елена Гришина' }   // Задача 3: исполнитель Елена
];

// ========== 4. ДАННЫЕ ДЛЯ АДМИН-ПАНЕЛИ ==========
// Объект со статическими данными для отображения в панели администратора
const ADMIN_DATA = {
    recentOperations: [          // Массив последних операций в системе
        { title: 'Заказ №234 обновлён', desc: 'Статус: «Собран»', time: '10 минут назад' },      // Операция 1
        { title: 'Woody Tale обновлён', desc: 'Цена: 4 990 → 5 490 ₽', time: '1 час назад' },    // Операция 2
        { title: 'Мария Соколова зарегистрирована', desc: 'maria@example.com', time: '3 часа назад' } // Операция 3
    ],
    lowStockItems: [             // Массив товаров с низким остатком на складе
        { name: 'Woody Tale', stock: 3 },      // Товар: осталось 3 штуки
        { name: 'Noir Absinthe', stock: 5 },   // Товар: осталось 5 штук
        { name: 'Vanilla Smoke', stock: 2 }    // Товар: осталось 2 штуки
    ],
    problemOrders: [             // Массив проблемных заказов
        { id: '№3421', problem: 'Не оплачен более 24 часов', time: 'вчера, 14:30' },   // Проблемный заказ 1
        { id: '№3425', problem: 'Адрес доставки не указан', time: 'сегодня, 09:15' }    // Проблемный заказ 2
    ],
    pendingReviews: [            // Массив отзывов, ожидающих модерации
        { rating: 4, title: 'Отличный аромат!', text: 'Очень стойкий и раскрывается неожиданными нотами...', time: '2 дня назад' },  // Отзыв 1
        { rating: 5, title: 'Быстрая доставка', text: 'Заказал утром, привезли в тот же день...', time: '5 дней назад' }            // Отзыв 2
    ]
};

// ========== 5. КАТАЛОГ ТОВАРОВ ==========
// Объект с категориями товаров (древесные, цитрусовые, цветочные, восточные)
const PRODUCTS = {
    wood: [                      // Категория "Древесные ароматы"
        { id: 101, name: 'Santal Royal', price: 3490, image: 'santal_royal.jpg', badge: 'Древесный', desc: 'Сандал, кедр, ветивер. Стойкость 8ч. Роскошный древесный аромат с восточным акцентом.' },  // Товар 1
        { id: 102, name: 'Oud Mystique', price: 4290, image: 'oud_mystique.jpg', badge: 'Удный', desc: 'Уд, ладан, амбра. Глубокий шлейф. Таинственная восточная композиция.' },                     // Товар 2
        { id: 103, name: 'Cedar Forest', price: 3190, image: 'cedar_forest.jpg', badge: 'Древесный', desc: 'Кедр, мох, смолы. Свежий лесной аромат с хвойными нюансами.' },                         // Товар 3
        { id: 104, name: 'Pine Whisper', price: 2790, image: 'pine_whisper.jpg', badge: 'Хвойный', desc: 'Сосна, эвкалипт, мята. Бодрящий аромат зимнего леса.' },                                 // Товар 4
        { id: 105, name: 'Ebony Wood', price: 4990, image: 'ebony_wood.jpg', badge: 'Экзотический', desc: 'Чёрное дерево, пряности, табак. Элитный аромат для особых случаев.' },               // Товар 5
        { id: 106, name: 'Birch Tar', price: 3590, image: 'birch_tar.jpg', badge: 'Дымный', desc: 'Берёзовый дёготь, кожа, дым. Смелый аромат с характером.' }                                   // Товар 6
    ],
    citrus: [                    // Категория "Цитрусовые ароматы"
        { id: 201, name: 'Bergamot Sunrise', price: 2890, image: 'bergamot_sunrise.jpg', badge: 'Цитрус', desc: 'Бергамот, грейпфрут, апельсин. Энергичный старт дня.' },      // Товар 1
        { id: 202, name: 'Lemon Zest', price: 2590, image: 'lemon_zest.jpg', badge: 'Цитрус', desc: 'Лимон, вербена, цедра. Чистота и свежесть.' },                       // Товар 2
        { id: 203, name: 'Mandarin Dream', price: 2990, image: 'mandarin_dream.jpg', badge: 'Цитрус', desc: 'Мандарин, персик, нектарин. Сладкий и сочный.' },               // Товар 3
        { id: 204, name: 'Grapefruit Splash', price: 2790, image: 'grapefruit_splash.jpg', badge: 'Цитрус', desc: 'Грейпфрут, морская соль, водоросли. Свежий морской бриз.' }, // Товар 4
        { id: 205, name: 'Lime & Mint', price: 2690, image: 'lime_mint.jpg', badge: 'Цитрус', desc: 'Лайм, мята, базилик. Прохладный коктейль.' },                      // Товар 5
        { id: 206, name: 'Yuzu Garden', price: 3290, image: 'yuzu_garden.jpg', badge: 'Японский', desc: 'Юдзу, зелёный чай, имбирь. Азиатский шик.' }                      // Товар 6
    ],
    floral: [                    // Категория "Цветочные ароматы"
        { id: 301, name: 'Rose Noir', price: 3890, image: 'rose_noir.jpg', badge: 'Цветочный', desc: 'Роза, пачули, чёрная смородина. Таинственная и страстная.' },        // Товар 1
        { id: 302, name: 'Jasmine Bloom', price: 3590, image: 'jasmine_bloom.jpg', badge: 'Цветочный', desc: 'Жасмин, мускус, белые цветы. Нежная весенняя свежесть.' },        // Товар 2
        { id: 303, name: 'Lavender Fields', price: 2790, image: 'lavender_fields.jpg', badge: 'Лаванда', desc: 'Лаванда, мёд, ваниль. Успокаивающий прованс.' },                 // Товар 3
        { id: 304, name: 'Peony Love', price: 3190, image: 'peony_love.jpg', badge: 'Цветочный', desc: 'Пион, роза, фрезия. Романтичный букет.' },                          // Товар 4
        { id: 305, name: 'Tuberose Dream', price: 4490, image: 'tuberose_dream.jpg', badge: 'Белый цветок', desc: 'Тубероза, кокос, сандал. Экзотическая страсть.' },           // Товар 5
        { id: 306, name: 'Violet Petal', price: 2990, image: 'violet_petal.jpg', badge: 'Фиалка', desc: 'Фиалка, ирис, мускус. Пудровая нежность.' }                           // Товар 6
    ],
    oriental: [                  // Категория "Восточные ароматы"
        { id: 401, name: 'Amber Oud', price: 5290, image: 'amber_oud.jpg', badge: 'Восточный', desc: 'Янтарь, уд, шафран. Роскошь и богатство.' },            // Товар 1
        { id: 402, name: 'Vanilla Spice', price: 3890, image: 'vanilla_spice.jpg', badge: 'Гурманский', desc: 'Ваниль, корица, гвоздика. Тёплый и пряный.' },      // Товар 2
        { id: 403, name: 'Musk Gold', price: 4590, image: 'musk_gold.jpg', badge: 'Мускус', desc: 'Мускус, амбра, апельсин. Чувственный и глубокий.' },        // Товар 3
        { id: 404, name: 'Saffron Night', price: 4990, image: 'saffron_night.jpg', badge: 'Пряный', desc: 'Шафран, кожа, ладан. Восточная сказка.' },             // Товар 4
        { id: 405, name: 'Honey Tabac', price: 4390, image: 'honey_tabac.jpg', badge: 'Табачный', desc: 'Мёд, табак, тонка. Сладкий и терпкий.' },               // Товар 5
        { id: 406, name: 'Incense Smoke', price: 4790, image: 'incense_smoke.jpg', badge: 'Ладан', desc: 'Ладан, мирра, бензоин. Церковный мистицизм.' }           // Товар 6
    ]
};

// ========== 6. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==========
// Функция для экранирования HTML-символов (защита от XSS-атак)
function escapeHtml(t) {
    const d = document.createElement('div');  // Создаём временный div-элемент
    d.textContent = t;                        // Устанавливаем текст через textContent (безопасно)
    return d.innerHTML;                       // Возвращаем HTML-содержимое с экранированными символами
}

// Функция для показа всплывающего уведомления (toast)
function showToast(m) {
    let t = document.getElementById('toast'); // Пытаемся найти существующий элемент toast
    if (!t) {                                 // Если элемент не найден
        t = document.createElement('div');    // Создаём новый div-элемент
        t.id = 'toast';                       // Устанавливаем ID
        t.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:var(--accent);color:#2c2c2c;padding:8px 20px;border-radius:60px;font-size:13px;z-index:1000;opacity:0;transition:opacity 0.2s;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.15)';  // Устанавливаем CSS-стили
        document.body.appendChild(t);         // Добавляем элемент в body
    }
    t.textContent = m;                        // Устанавливаем текст сообщения
    t.style.opacity = '1';                    // Делаем toast видимым
    setTimeout(() => t.style.opacity = '0', C.TOAST_DURATION); // Через заданное время скрываем toast
}

// ========== 7. УПРАВЛЕНИЕ ТЕМОЙ ==========
// Функция инициализации темы при загрузке страницы
function initTheme() {
    // Проверяем, сохранена ли тёмная тема в localStorage
    if (localStorage.getItem(C.THEME_KEY) === 'dark')
        document.body.classList.add('dark');  // Добавляем класс dark к body
}

// Функция переключения темы (светлая/тёмная)
function setTheme(t) {
    if (t === 'dark') {                       // Если передано 'dark'
        document.body.classList.add('dark');  // Добавляем класс dark к body
        localStorage.setItem(C.THEME_KEY, 'dark'); // Сохраняем выбор в localStorage
    } else {                                  // Иначе (светлая тема)
        document.body.classList.remove('dark'); // Удаляем класс dark
        localStorage.setItem(C.THEME_KEY, 'light'); // Сохраняем светлую тему
    }
}

// ========== 8. УПРАВЛЕНИЕ АВТОРИЗАЦИЕЙ ==========
// Функция проверки авторизации пользователя
function checkAuth() {
    const s = localStorage.getItem(C.SESSION_KEY); // Получаем данные сессии из localStorage
    return s ? JSON.parse(s) : null;               // Если есть - парсим JSON, иначе возвращаем null
}

// Функция сохранения сессии пользователя
function saveSession(u) {
    localStorage.setItem(C.SESSION_KEY, JSON.stringify(u)); // Сохраняем объект пользователя в JSON-формате
}

// Возвращает относительный путь к папке assets от текущей страницы.
function assetsPath() {
    const path = location.pathname.replace(/\\/g, '/');
    if (!path.includes('/assets/pages/')) return 'assets/';

    const pagePart = path.split('/assets/pages/')[1] || '';
    const folderDepth = Math.max(0, pagePart.split('/').length - 1);
    return '../'.repeat(folderDepth + 1);
}

function pagePath(path) {
    return assetsPath() + 'pages/' + path.replace(/^pages\//, '');
}

function homePath() {
    return assetsPath() + '../index.html';
}

// Ищет товар в общем каталоге по ID, чтобы переиспользовать картинку и данные в корзине и кабинетах.
function getProductById(id) {
    for (let cat in PRODUCTS) {
        const product = PRODUCTS[cat].find(pr => pr.id === id);
        if (product) return product;
    }
    return null;
}

// Возвращает путь к локальной фотографии товара с учётом глубины текущей страницы.
function productImageSrc(product) {
    const fromCatalog = product?.id ? getProductById(product.id) : null;
    const image = product?.image || fromCatalog?.image;
    return image ? assetsPath() + 'images/products/' + image : '';
}

// Генерирует HTML изображения товара; нужен единый вывод фото вместо эмодзи-заглушек.
function productImageHtml(product, className = 'product-photo') {
    const src = productImageSrc(product);
    if (!src) return `<span class="ui-icon icon-shopping-bag" aria-hidden="true"></span>`;
    return `<img class="${className}" src="${src}" alt="${escapeHtml(product.name)}" loading="lazy">`;
}

// Функция выхода из аккаунта
function logout() {
    localStorage.removeItem(C.SESSION_KEY);    // Удаляем данные сессии из localStorage
    showToast('Вы вышли');                     // Показываем уведомление о выходе
    setTimeout(() => window.location.href = homePath(), C.REDIRECT_DELAY); // Перенаправляем на главную через задержку
}

// ========== ИСПРАВЛЕННАЯ ФУНКЦИЯ ДЛЯ ПРОФИЛЯ ==========
// Обработчик клика по ссылке профиля
function handleProfileClick(e) {
    e.preventDefault();                        // Отменяем стандартное поведение ссылки
    const u = checkAuth();                     // Проверяем авторизацию пользователя

    if (!u) {                                  // Если пользователь не авторизован
        showToast('Войдите в аккаунт');        // Показываем уведомление
        setTimeout(() => window.location.href = pagePath('auth/login.html'), C.REDIRECT_DELAY); // Перенаправляем на страницу входа
        return;                                // Прерываем выполнение функции
    }

    // Определяем путь к дашборду в зависимости от роли пользователя
    const dashboardPath = u.role === 'admin' ? pagePath('auth/admin-dashboard.html') : pagePath('auth/user-dashboard.html');
    setTimeout(() => window.location.href = dashboardPath, C.REDIRECT_DELAY); // Перенаправляем на соответствующий дашборд
}
// ================================================

// ========== 9. БУРГЕР-МЕНЮ ==========
// Функция инициализации мобильного бургер-меню
function initBurger() {
    const btn = document.getElementById('burgerBtn'),  // Кнопка-бургер
        menu = document.getElementById('mobileMenu'),  // Мобильное меню
        ov = document.getElementById('overlay');       // Оверлей (затемнение фона)

    if (!btn || !menu || !ov) return;                  // Если элементов нет - выходим

    // Функция закрытия меню
    const close = () => {
        menu.classList.remove('open');                 // Удаляем класс open у меню
        ov.classList.remove('show');                   // Удаляем класс show у оверлея
    };

    // Функция открытия меню
    const open = () => {
        menu.classList.add('open');                    // Добавляем класс open к меню
        ov.classList.add('show');                      // Добавляем класс show к оверлею
    };

    // Обработчик клика по кнопке-бургер
    btn.onclick = () => menu.classList.contains('open') ? close() : open();
    ov.onclick = close;                                // Клик по оверлею закрывает меню

    // Добавляем обработчики для всех пунктов меню
    document.querySelectorAll('.menu-item').forEach(item => {
        if (item.id === 'profileLink') {               // Если это ссылка на профиль
            item.onclick = handleProfileClick;         // Используем специальный обработчик
        }
        else if (item.getAttribute('href') === '#') {  // Если ссылка ведёт на '#'
            item.onclick = (e) => {                    // Обработчик для нереализованных функций
                e.preventDefault();                    // Отменяем переход
                showToast(`${item.innerText} в разработке`); // Показываем уведомление о разработке
                close();                               // Закрываем меню
            };
        }
        else {                                         // Для обычных ссылок
            item.onclick = close;                      // Просто закрываем меню при клике
        }
    });
}

// ========== 10. ГЛАВНЫЙ СЛАЙДЕР ==========
let slideInterval;  // Переменная для хранения интервала автоматического переключения слайдов

// Функция инициализации главного слайдера на главной странице
function initMainSlider() {
    const track = document.getElementById('sliderTrack'); // Получаем трек слайдера
    if (!track) return;                                   // Если трека нет - выходим

    const slides = document.querySelectorAll('.slide');   // Получаем все слайды
    const cnt = slides.length;                            // Количество слайдов
    if (!cnt) return;                                     // Если слайдов нет - выходим

    let idx = 0;  // Индекс текущего слайда (начинаем с 0)

    // Функция обновления отображения слайдера
    const update = () => {
        track.style.transform = `translateX(-${idx * 100}%)`; // Сдвигаем трек на нужное количество процентов
        // Обновляем активные точки навигации
        document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === idx));
    };

    // Функция перехода к определённому слайду
    const go = (i) => {
        idx = Math.max(0, Math.min(i, cnt - 1)); // Ограничиваем индекс в допустимых пределах
        update();                                 // Обновляем отображение
        resetAuto();                              // Сбрасываем таймер автопереключения
    };

    // Функция перехода к следующему слайду
    const next = () => go(idx + 1 >= cnt ? 0 : idx + 1);
    // Функция перехода к предыдущему слайду
    const prev = () => go(idx - 1 < 0 ? cnt - 1 : idx - 1);

    // Функция запуска автоматического переключения
    const start = () => slideInterval = setInterval(next, C.AUTO_SLIDE);
    // Функция остановки автоматического переключения
    const stop = () => clearInterval(slideInterval);
    // Функция сброса автопереключения (остановка и запуск заново)
    const resetAuto = () => { stop(); start(); };

    // Создаём точки навигации
    const dots = document.getElementById('sliderDots');
    if (dots) {
        dots.innerHTML = '';                       // Очищаем контейнер точек
        for (let i = 0; i < cnt; i++) {            // Для каждого слайда
            const d = document.createElement('div'); // Создаём точку
            d.className = 'dot' + (i === 0 ? ' active' : ''); // Устанавливаем класс (активная для первого)
            d.onclick = () => go(i);               // При клике переходим к слайду
            dots.appendChild(d);                   // Добавляем точку в контейнер
        }
    }

    // Добавляем обработчики для кнопок "Вперёд" и "Назад"
    document.getElementById('prevSlide')?.addEventListener('click', prev);
    document.getElementById('nextSlide')?.addEventListener('click', next);

    // Добавляем паузу при наведении мыши на слайдер
    const wr = document.querySelector('.slider-wrapper');
    if (wr) {
        wr.onmouseenter = stop;    // При наведении - останавливаем автопереключение
        wr.onmouseleave = start;   // При уходе мыши - запускаем заново
    }

    start();  // Запускаем автоматическое переключение
    update(); // Обновляем отображение (показываем первый слайд)
}

// ========== 11. КОРЗИНА ==========
let cart = JSON.parse(localStorage.getItem(C.CART_KEY) || '[]');  // Загружаем корзину из localStorage сразу

// Функция загрузки корзины из localStorage
function loadCart() {
    const s = localStorage.getItem(C.CART_KEY); // Получаем данные корзины
    if (s) {                                     // Если данные есть
        cart = JSON.parse(s);                    // Парсим JSON в массив
    } else {                                     // Если корзина пуста
        cart = [101, 102, 201, 301, 401].map(id => ({ // Создаём демо-наполнение корзины из общего каталога
            ...getProductById(id),                    // Берём название, цену и локальную фотографию товара
            delivery: 'Пункт выдачи: ул. Парфюмерная, 10' // Добавляем данные доставки
        }));
        saveCart();                              // Сохраняем демо-корзину
    }
}

// Функция сохранения корзины в localStorage
function saveCart() {
    localStorage.setItem(C.CART_KEY, JSON.stringify(cart)); // Сохраняем массив в JSON-формате
}

// Функция добавления товара в корзину
function addToCart(p) {
    // Проверяем, нет ли уже такого товара в корзине (по id)
    if (!cart.find(i => i.id === p.id)) {
        cart.push(p);
        saveCart();
        updateCartCount();
        showToast(`${p.name} добавлен`);
        // Если функции рендеринга существуют - вызываем их
        if (typeof renderCart === 'function') renderCart();
        if (typeof updateTotal === 'function') updateTotal();
    } else {                                     // Если товар уже в корзине
        showToast(`${p.name} уже в корзине`);  // Показываем предупреждение
    }
}

// Функция удаления товара из корзины
function removeFromCart(id) {
    const r = cart.find(i => i.id === id);
    cart = cart.filter(i => i.id !== id);
    saveCart();
    updateCartCount();
    if (r) showToast(`${r.name} удалён`);
    if (typeof renderCart === 'function') renderCart();
    if (typeof updateTotal === 'function') updateTotal();
}

// ========== СЧЁТЧИК КОРЗИНЫ ==========
function updateCartCount() {
    const count = cart.length;
    document.querySelectorAll('.cart-badge').forEach(badge => {
        badge.textContent = count;
        badge.classList.toggle('visible', count > 0);
    });
}

// ========== ИЗБРАННОЕ ==========
let favs = JSON.parse(localStorage.getItem(C.FAVS_KEY) || '[]');

function saveFavs() { localStorage.setItem(C.FAVS_KEY, JSON.stringify(favs)); }

function isFav(id) { return favs.some(p => p.id === id); }

function toggleFav(product) {
    if (isFav(product.id)) {
        favs = favs.filter(p => p.id !== product.id);
        showToast(`${product.name} удалено из избранного`);
    } else {
        favs.push(product);
        showToast(`${product.name} добавлено в избранное`);
    }
    saveFavs();
    // Обновляем состояние всех кнопок с этим id
    document.querySelectorAll(`.fav-btn[data-id="${product.id}"]`).forEach(btn => {
        btn.classList.toggle('active', isFav(product.id));
        btn.title = isFav(product.id) ? 'Убрать из избранного' : 'В избранное';
    });
}

// Функция обновления общей суммы корзины
function updateTotal() {
    const s = document.getElementById('totalAmount'); // Находим элемент для отображения суммы
    if (s) {
        // Вычисляем сумму всех товаров и форматируем её
        s.textContent = cart.reduce((sum, i) => sum + i.price, 0).toLocaleString('ru-RU') + ' ₽';
    }
}

// Функция отображения корзины на странице
function renderCart() {
    const c = document.getElementById('cartItems'); // Контейнер для товаров в корзине
    if (!c) return;                                 // Если контейнера нет - выходим

    if (!cart.length) {                             // Если корзина пуста
        c.innerHTML = `<div class="cart-empty"><p><span class="ui-icon icon-shopping-cart" aria-hidden="true"></span> Корзина пуста</p><a href="${homePath()}" class="continue-shopping">Продолжить покупки →</a></div>`;
        updateTotal();                              // Обновляем сумму (будет 0)
        return;                                     // Выходим из функции
    }

    // Генерируем HTML для каждого товара в корзине
    c.innerHTML = cart.map(i => `
        <div class="cart-item">
            <div class="item-main">
                <div class="item-image">${productImageHtml(i, 'cart-product-photo')}</div>
                <div class="item-details">
                    <div class="item-title">${escapeHtml(i.name)}</div>
                    <div class="item-delivery"><span class="ui-icon icon-package" aria-hidden="true"></span> ${escapeHtml(i.delivery)}</div>
                    <div class="item-price">${i.price.toLocaleString('ru-RU')} ₽</div>
                </div>
            </div>
            <div class="item-actions">
                <button class="cart-btn btn-oneclick button-with-icon" data-product="${escapeHtml(i.name)}"><span class="ui-icon icon-shopping-bag" aria-hidden="true"></span>Купить в 1 клик</button>
                <button class="cart-btn btn-remove button-with-icon" data-id="${i.id}"><span class="ui-icon icon-refresh" aria-hidden="true"></span>Отменить</button>
            </div>
        </div>
    `).join('');  // Объединяем все элементы в одну строку

    updateTotal();  // Обновляем общую сумму

    // Добавляем обработчики для кнопок "Купить в 1 клик"
    document.querySelectorAll('.btn-oneclick').forEach(btn =>
        btn.onclick = () => showToast(`Заказ на "${btn.dataset.product}" оформлен!`)
    );

    // Добавляем обработчики для кнопок удаления товара
    document.querySelectorAll('.btn-remove').forEach(btn =>
        btn.onclick = () => removeFromCart(parseInt(btn.dataset.id))
    );
}

// Функция инициализации корзины на странице cart.html
function initCart() {
    loadCart();     // Загружаем корзину из localStorage
    renderCart();   // Отображаем корзину

    // Добавляем обработчик для кнопки подтверждения заказа
    document.getElementById('confirmOrderBtn')?.addEventListener('click', () => {
        if (!cart.length) {                         // Если корзина пуста
            showToast('Корзина пуста');             // Показываем предупреждение
            return;                                 // Выходим
        }
        showToast(`Заказ подтверждён! Спасибо за покупку!`); // Уведомление об успехе
        cart = [];                                  // Очищаем корзину
        saveCart();                                 // Сохраняем пустую корзину
        renderCart();                               // Перерисовываем страницу
    });
}

// ========== 12. АДМИН-ПАНЕЛЬ ==========
// Функция инициализации панели администратора
function initAdmin() {
    const u = checkAuth();  // Проверяем авторизацию

    // Если пользователь не авторизован или не администратор
    if (!u || u.role !== 'admin') {
        // Если текущая страница - админ-панель
        if (location.pathname.includes('admin-dashboard.html')) {
            showToast('Доступ только для администраторов'); // Показываем предупреждение
            setTimeout(() => location.href = pagePath('auth/login.html'), C.REDIRECT_DELAY); // Перенаправляем на логин
        }
        return;  // Выходим из функции
    }

    // Отображаем имя администратора, если элемент существует
    document.getElementById('adminName') && (document.getElementById('adminName').textContent = u.name);

    // Добавляем обработчики для иконок уведомлений
    document.querySelectorAll('.notification-icon').forEach(icon => {
        icon.onclick = () => showToast('Уведомления в разработке');
    });

    // Добавляем обработчики для кнопок действий
    document.querySelectorAll('.action-btn').forEach(btn => {
        btn.onclick = () => showToast(`${btn.textContent.trim()} в разработке`);
    });

    // Добавляем обработчики для маленьких кнопок
    document.querySelectorAll('.small-btn').forEach(btn => {
        btn.onclick = () => showToast(`Функция в разработке`);
    });

    // Отображаем последние операции
    const rc = document.getElementById('recentOperations');
    if (rc) {
        rc.innerHTML = ADMIN_DATA.recentOperations.map(o => `
            <div class="list-item">
                <div class="item-info">
                    <div class="item-title">${escapeHtml(o.title)}</div>
                    <div class="item-desc">${escapeHtml(o.desc)}</div>
                    <div class="item-time">${escapeHtml(o.time)}</div>
                </div>
            </div>
        `).join('');
    }

    // Отображаем товары с низким остатком
    const ls = document.getElementById('lowStockItems');
    if (ls) {
        ls.innerHTML = ADMIN_DATA.lowStockItems.map(i => `
            <div class="list-item">
                <div class="item-info">
                    <div class="item-title">${escapeHtml(i.name)}</div>
                    <div class="item-stock low-stock">Остаток: ${i.stock} шт.</div>
                </div>
                <div class="item-action"><button class="small-btn">Пополнить</button></div>
            </div>
        `).join('');
    }

    // Отображаем проблемные заказы
    const po = document.getElementById('problemOrders');
    if (po) {
        po.innerHTML = ADMIN_DATA.problemOrders.map(o => `
            <div class="list-item">
                <div class="item-info">
                    <div class="item-title">Заказ ${escapeHtml(o.id)}</div>
                    <div class="item-desc">${escapeHtml(o.problem)}</div>
                    <div class="item-time">${escapeHtml(o.time)}</div>
                </div>
                <div class="item-action"><button class="small-btn">Решить</button></div>
            </div>
        `).join('');
    }

    // Отображаем отзывы на модерации
    const pr = document.getElementById('pendingReviews');
    if (pr) {
        pr.innerHTML = ADMIN_DATA.pendingReviews.map(r => `
            <div class="list-item">
                <div class="item-info">
                    <div class="rating">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
                    <div class="item-title">${escapeHtml(r.title)}</div>
                    <div class="item-desc">${escapeHtml(r.text)}</div>
                    <div class="item-time">${escapeHtml(r.time)}</div>
                </div>
                <div class="item-action"><button class="small-btn">Ответить</button></div>
            </div>
        `).join('');
    }

    // Функция отображения задач (рендеринг)
    function renderTasks() {
        const tk = document.getElementById('tasksList');
        if (!tk) return;

        // Генерируем HTML для каждой задачи
        tk.innerHTML = ADMIN_TASKS.map((t, idx) => `
            <div class="list-item" data-task-index="${idx}">
                <div class="item-info">
                    <div class="item-title">${escapeHtml(t.title)}</div>
                    <div class="item-desc">${escapeHtml(t.assignee)}</div>
                </div>
                <div class="task-controls">
                    <button class="task-btn complete-task" data-index="${idx}">✓</button>
                    <button class="task-btn delete-task" data-index="${idx}">✗</button>
                </div>
            </div>
        `).join('');

        // Обработчики для кнопки "Выполнить"
        document.querySelectorAll('.complete-task').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();                 // Останавливаем всплытие события
                const idx = parseInt(btn.dataset.index); // Получаем индекс задачи
                ADMIN_TASKS.splice(idx, 1);          // Удаляем задачу из массива
                renderTasks();                       // Перерисовываем список
                showToast('Задача выполнена!');      // Показываем уведомление
            };
        });

        // Обработчики для кнопки "Удалить"
        document.querySelectorAll('.delete-task').forEach(btn => {
            btn.onclick = (e) => {
                e.stopPropagation();                 // Останавливаем всплытие события
                const idx = parseInt(btn.dataset.index); // Получаем индекс задачи
                ADMIN_TASKS.splice(idx, 1);          // Удаляем задачу из массива
                renderTasks();                       // Перерисовываем список
                showToast('Задача отклонена');       // Показываем уведомление
            };
        });
    }

    renderTasks();  // Начальный рендеринг задач

    // Добавляем обработчик для кнопки выхода
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
}

// ========== 13. ЛИЧНЫЙ КАБИНЕТ ПОЛЬЗОВАТЕЛЯ ==========
// Функция инициализации личного кабинета пользователя
function initUser() {
    const u = checkAuth();  // Проверяем авторизацию

    // Если пользователь не авторизован или не обычный пользователь
    if (!u || u.role !== 'user') {
        // Если текущая страница - дашборд пользователя
        if (location.pathname.includes('user-dashboard.html')) {
            showToast('Доступ только для авторизованных'); // Показываем предупреждение
            setTimeout(() => location.href = pagePath('auth/login.html'), C.REDIRECT_DELAY); // Перенаправляем на логин
        }
        return;  // Выходим из функции
    }

    // Отображаем имя и email пользователя, если элементы существуют
    document.getElementById('userName') && (document.getElementById('userName').textContent = u.name);
    document.getElementById('userEmail') && (document.getElementById('userEmail').textContent = u.email);

    // Отображаем количество заказов
    const ordersCount = document.getElementById('ordersCount');
    if (ordersCount) {
        const savedOrders = localStorage.getItem('senshn_orders_count'); // Пытаемся получить сохранённое количество
        const count = savedOrders ? parseInt(savedOrders) : 3;           // Если нет - используем 3
        ordersCount.textContent = count;                                 // Отображаем количество
    }

    // Отображаем статус текущего заказа
    const op = document.getElementById('orderPath');
    if (op) {
        const steps = ['Корзина', 'Оплата', 'Сборка', 'Доставка']; // Шаги оформления заказа
        // Генерируем HTML для отображения прогресса
        op.innerHTML = steps.map((s, i) =>
            `<div class="order-step ${i === 0 ? 'completed' : ''} ${i === 1 ? 'active' : ''}">
                <div class="step-circle"><span>${i + 1}</span></div>
                <div class="step-label">${s}</div>
             </div>${i < 3 ? '<div class="step-connector"></div>' : ''}`
        ).join('');
    }

    // Отображаем избранные товары из localStorage
    const favGrid = document.getElementById('favoritesGrid');
    if (favGrid) {
        const userFavs = JSON.parse(localStorage.getItem(C.FAVS_KEY) || '[]');
        if (userFavs.length === 0) {
            favGrid.innerHTML = '<p class="favs-empty">Вы ещё не добавили ни одного аромата в избранное</p>';
        } else {
            favGrid.innerHTML = userFavs.slice(0, 4).map(p => `
                <div class="user-product-card">
                    <div class="user-product-icon">${productImageHtml(p, 'user-product-photo')}</div>
                    <div class="user-product-name">${escapeHtml(p.name)}</div>
                    <div class="user-product-price">${p.price.toLocaleString('ru-RU')} ₽</div>
                    <button class="user-product-btn" data-id="${p.id}"><span class="ui-icon icon-shopping-cart" aria-hidden="true"></span>В корзину</button>
                </div>
            `).join('');
            document.querySelectorAll('#favoritesGrid .user-product-btn').forEach(btn =>
                btn.onclick = () => addToCart({
                    ...getProductById(parseInt(btn.dataset.id)),
                    delivery: 'Пункт выдачи: ул. Парфюмерная, 10'
                })
            );
        }
    }

    // Отображаем рекомендованные товары
    const recGrid = document.getElementById('recommendationsGrid');
    if (recGrid) {
        // Берём первые 4 товара из категории "Цитрусовые"
        recGrid.innerHTML = PRODUCTS.citrus.slice(0, 4).map(p => `
            <div class="user-product-card">
                <div class="user-product-icon">${productImageHtml(p, 'user-product-photo')}</div>
                <div class="user-product-name">${escapeHtml(p.name)}</div>
                <div class="user-product-price">${p.price.toLocaleString('ru-RU')} ₽</div>
                <button class="user-product-btn" data-id="${p.id}"><span class="ui-icon icon-shopping-cart" aria-hidden="true"></span>В корзину</button>
            </div>
        `).join('');

        // Добавляем обработчики для кнопок "В корзину"
        document.querySelectorAll('#recommendationsGrid .user-product-btn').forEach(btn =>
            btn.onclick = () => addToCart({
                ...getProductById(parseInt(btn.dataset.id)),
                delivery: 'Пункт выдачи: ул. Парфюмерная, 10'
            })
        );
    }

    // Обработчик для кнопки выхода
    document.getElementById('logoutBtn')?.addEventListener('click', logout);
    // Обработчик для кнопки смены аккаунта
    document.getElementById('switchAccountBtn')?.addEventListener('click', () => {
        localStorage.removeItem(C.SESSION_KEY);  // Удаляем сессию
        showToast('Выход...');                   // Показываем уведомление
        setTimeout(() => location.href = pagePath('auth/login.html'), C.REDIRECT_DELAY); // Перенаправляем на логин
    });
}

// ========== 14. СЛАЙДЕР ОТЗЫВОВ ==========
// Функция инициализации слайдера отзывов на страницах категорий
function initCategoryReviews() {
    const track = document.getElementById('reviewsSliderTrack'); // Получаем трек слайдера отзывов
    if (!track) return;                                          // Если трека нет - выходим

    // Определяем текущую категорию по пути к файлу
    let currentCategory = 'default';
    if (window.location.pathname.includes('category-wood')) currentCategory = 'wood';           // Древесные
    else if (window.location.pathname.includes('category-citrus')) currentCategory = 'citrus';  // Цитрусовые
    else if (window.location.pathname.includes('category-floral')) currentCategory = 'floral';  // Цветочные
    else if (window.location.pathname.includes('category-oriental')) currentCategory = 'oriental'; // Восточные

    // Формируем ключ для хранения отзывов в localStorage
    const reviewsKey = `${C.REVIEWS_KEY}_${currentCategory}`;
    let revs = JSON.parse(localStorage.getItem(reviewsKey) || '[]'); // Загружаем отзывы

    // Дефолтные демо-отзывы: 3 штуки на каждую категорию
    const DEMO_REVIEWS = {
        wood: [
            { text: 'Woody Tale — магия! Очень стойкий и раскрывается неожиданными нотами.', author: 'Анна', date: '15.03.2026', rating: '★★★★★' },
            { text: 'Потрясающий древесный аромат! Буду заказывать ещё.', author: 'Михаил', date: '28.02.2026', rating: '★★★★★' },
            { text: 'Santal 26 просто покорил. Кедр и ваниль — идеальное сочетание.', author: 'Игорь', date: '02.04.2026', rating: '★★★★★' }
        ],
        citrus: [
            { text: 'Bergamot Sunrise — лучшее утро! Свежесть и бодрость на весь день.', author: 'Елена', date: '10.03.2026', rating: '★★★★★' },
            { text: 'Люблю цитрусы! Очень стойкие и натуральные.', author: 'Дмитрий', date: '01.03.2026', rating: '★★★★☆' },
            { text: 'Lemon Twist отлично подходит для лета. Лёгкий и радостный!', author: 'Ксения', date: '07.04.2026', rating: '★★★★★' }
        ],
        floral: [
            { text: 'Rose Noir — моя любовь! Такая красивая роза с пачули.', author: 'Мария', date: '05.03.2026', rating: '★★★★★' },
            { text: 'Нежные цветочные композиции. Очень женственно.', author: 'Ольга', date: '20.02.2026', rating: '★★★★★' },
            { text: 'Jasmine Bloom держится весь день. Подруги постоянно спрашивают что за аромат!', author: 'Виктория', date: '10.04.2026', rating: '★★★★★' }
        ],
        oriental: [
            { text: 'Amber Oud — восточная сказка! Шлейфовый и очень стойкий.', author: 'Сергей', date: '12.03.2026', rating: '★★★★★' },
            { text: 'Обожаю ванильные и пряные ароматы. Топ!', author: 'Алина', date: '25.02.2026', rating: '★★★★★' },
            { text: 'Saffron Night — роскошь в каждом флаконе. Ношу уже второй год.', author: 'Тимур', date: '15.04.2026', rating: '★★★★★' }
        ]
    };

    // Загружаем дефолты если отзывов нет или их меньше трёх (чтобы новые демо-данные подтягивались)
    if (revs.length < 3 && DEMO_REVIEWS[currentCategory]) {
        revs = DEMO_REVIEWS[currentCategory];
        localStorage.setItem(reviewsKey, JSON.stringify(revs)); // Сохраняем демо-отзывы
    }

    // Функция отображения отзывов
    function renderReviews() {
        // Генерируем HTML для каждого отзыва
        track.innerHTML = revs.map(r => `
            <div class="review-slide">
                <div class="review-rating">${r.rating}</div>
                <div class="review-text">${escapeHtml(r.text)}</div>
                <div class="review-author">— ${escapeHtml(r.author)}</div>
                <div class="review-date">${r.date}</div>
            </div>
        `).join('');

        const reviewCnt = document.querySelectorAll('.review-slide').length; // Количество отзывов
        if (reviewCnt === 0) return;  // Если нет отзывов - выходим

        let reviewIdx = 0;  // Индекс текущего отзыва
        let revInt;         // Переменная для хранения интервала автопереключения

        // Функция обновления отображения слайдера отзывов
        const update = () => {
            track.style.transform = `translateX(-${reviewIdx * 100}%)`; // Сдвигаем трек
            // Обновляем активные точки
            document.querySelectorAll('.review-dot').forEach((d, i) => d.classList.toggle('active', i === reviewIdx));
        };

        // Функция перехода к определённому отзыву
        const go = (i) => {
            reviewIdx = Math.max(0, Math.min(i, reviewCnt - 1)); // Ограничиваем индекс
            update();                                           // Обновляем отображение
            resetAuto();                                        // Сбрасываем таймер
        };

        // Функция перехода к следующему отзыву
        const next = () => go(reviewIdx + 1 >= reviewCnt ? 0 : reviewIdx + 1);

        // Функции управления автопереключением
        const start = () => revInt = setInterval(next, 8000); // Запускаем (каждые 8 секунд)
        const stop = () => clearInterval(revInt);             // Останавливаем
        const resetAuto = () => { stop(); start(); };         // Сбрасываем

        // Создаём точки навигации
        const dots = document.getElementById('reviewsSliderDots');
        if (dots) {
            dots.innerHTML = '';                               // Очищаем контейнер
            for (let i = 0; i < reviewCnt; i++) {              // Для каждого отзыва
                const d = document.createElement('div');       // Создаём точку
                d.className = 'review-dot' + (i === reviewIdx ? ' active' : ''); // Класс для активной
                d.onclick = () => go(i);                       // При клике переходим
                dots.appendChild(d);                           // Добавляем точку
            }
        }

        // Обработчики для кнопок "Вперёд" и "Назад"
        document.getElementById('prevReview')?.addEventListener('click', () => go(reviewIdx - 1 < 0 ? reviewCnt - 1 : reviewIdx - 1));
        document.getElementById('nextReview')?.addEventListener('click', next);

        start();  // Запускаем автопереключение
        update(); // Обновляем отображение
    }

    renderReviews(); // Начальный рендеринг отзывов

    // Работа с формой добавления нового отзыва
    const inp = document.getElementById('reviewInput'),      // Поле ввода
        sub = document.getElementById('submitReviewBtn');    // Кнопка отправки

    if (inp && sub) {  // Если элементы существуют
        const addReview = () => {
            const text = inp.value.trim();  // Получаем текст отзыва

            if (!text) {                    // Если текст пустой
                showToast('Напишите отзыв');
                return;
            }

            if (text.length < 10) {         // Если отзыв слишком короткий
                showToast('Минимум 10 символов');
                return;
            }

            // Создаём новый отзыв
            const newReview = {
                text: text,
                author: 'Гость',             // Автор - гость (можно расширить)
                date: new Date().toLocaleDateString('ru-RU'), // Текущая дата
                rating: '★★★★★'             // Всегда 5 звёзд
            };

            revs = [newReview, ...revs].slice(0, 20); // Добавляем в начало, ограничиваем 20 отзывами
            localStorage.setItem(reviewsKey, JSON.stringify(revs)); // Сохраняем
            renderReviews();  // Перерисовываем слайдер
            inp.value = '';   // Очищаем поле ввода
            showToast('Спасибо за отзыв!');    // Уведомление об успехе
        };

        sub.onclick = addReview;                      // Клик по кнопке
        inp.onkeypress = (e) => { if (e.key === 'Enter') addReview(); }; // Enter в поле ввода
    }
}

// ========== 15. СТРАНИЦА ТОВАРА ==========
// Функция инициализации страницы товара (product-card.html)
function initProductCard() {
    // Получаем id товара из URL параметров
    const id = parseInt(new URLSearchParams(location.search).get('id'));

    let p = null, foundCat = 'wood';
    // Ищем товар во всех категориях
    for (let cat in PRODUCTS) {
        p = PRODUCTS[cat].find(pr => pr.id === id);
        if (p) { foundCat = cat; break; }
    }

    if (!p) p = PRODUCTS.wood[0]; // Если не нашли - показываем первый древесный

    // Заполняем информацию о товаре на странице
    document.getElementById('productIcon') && (document.getElementById('productIcon').innerHTML = productImageHtml(p, 'product-detail-photo')); // Фото товара
    document.getElementById('productBadge') && (document.getElementById('productBadge').textContent = p.badge);                // Бейдж
    document.getElementById('productTitle') && (document.getElementById('productTitle').textContent = p.name);                 // Название
    document.getElementById('productPrice') && (document.getElementById('productPrice').textContent = p.price.toLocaleString('ru-RU') + ' ₽'); // Цена
    document.getElementById('productCategory') && (document.getElementById('productCategory').textContent = `Категория: ${p.badge}`); // Категория
    document.getElementById('productDescription') && (document.getElementById('productDescription').textContent = p.desc);     // Описание

    // Обработчик кнопки "Купить сейчас"
    document.getElementById('buyNowBtn')?.addEventListener('click', () => showToast(`Заказ на "${p.name}" оформлен!`));

    // Обработчик кнопки "В корзину"
    document.getElementById('addToCartBtn')?.addEventListener('click', () => addToCart({
        id: p.id, name: p.name, price: p.price, image: p.image,
        delivery: 'Пункт выдачи: ул. Парфюмерная, 10'
    }));

    // Кнопка избранного
    const favBtn = document.getElementById('favBtn');
    if (favBtn) {
        favBtn.dataset.id = p.id;
        favBtn.classList.toggle('active', isFav(p.id));
        favBtn.title = isFav(p.id) ? 'Убрать из избранного' : 'В избранное';
        favBtn.addEventListener('click', () => toggleFav(p));
    }

    // Пирамида аромата
    renderPyramid(foundCat);

    // Отображаем похожие товары
    const rel = document.getElementById('relatedProductsGrid');
    if (rel) {
        let all = [];  // Массив для всех товаров
        for (let cat in PRODUCTS) all = all.concat(PRODUCTS[cat]); // Собираем все товары
        const rp = all.filter(pr => pr.id !== p.id).slice(0, 4); // Берём 4 товара, исключая текущий
        // Генерируем HTML для похожих товаров
        rel.innerHTML = rp.map(pr => `
            <a href="product-card.html?id=${pr.id}" class="related-card">
                <div class="related-image">${productImageHtml(pr, 'related-product-photo')}</div>
                <div class="related-info">
                    <div class="related-name">${escapeHtml(pr.name)}</div>
                    <div class="related-price">${pr.price.toLocaleString('ru-RU')} ₽</div>
                </div>
            </a>
        `).join('');
    }
}

// ========== 16. ЛАБОРАТОРИЯ (ГЛАВНАЯ СТРАНИЦА) ==========
// Функция инициализации страницы "Лаборатория" (интерактивная карта)
function initLab() {
    const s = document.getElementById('labSearchInput'),  // Поле поиска
        sb = document.getElementById('labSearchBtn');     // Кнопка поиска

    if (s && sb) {  // Если элементы существуют
        const doSearch = () => {
            const q = s.value.trim().toLowerCase();
            if (!q) { showToast('Введите запрос'); return; }

            // Ищем товар по названию во всех категориях
            let foundCategory = null;
            let foundName = null;
            for (const [cat, items] of Object.entries(PRODUCTS)) {
                const match = items.find(p => p.name.toLowerCase().includes(q));
                if (match) { foundCategory = cat; foundName = match.name; break; }
            }

            if (foundCategory) {
                const match = PRODUCTS[foundCategory].find(p => p.name.toLowerCase().includes(q));
                showToast(`Найдено: ${foundName}`);
                setTimeout(() => {
                    location.href = pagePath('lab/product-card.html') + `?id=${match.id}`;
                }, C.REDIRECT_DELAY);
            } else {
                showToast(`"${q}" не найдено`);
            }
        };

        sb.onclick = doSearch;                                    // Клик по кнопке
        s.onkeypress = (e) => { if (e.key === 'Enter') doSearch(); }; // Enter в поле поиска
    }

    // Обработчики для зон на карте (клик для перехода)
    document.querySelectorAll('.map-zone').forEach(z => {
        z.onclick = () => {
            const t = z.dataset.target;  // Целевой URL
            if (t) {
                showToast(`Переход: ${z.dataset.zone}`); // Уведомление
                setTimeout(() => location.href = t, 500);   // Переход через 0.5 секунды
            }
        };
    });

    // Обработчики для карточек категорий под картой (клик для перехода)
    document.querySelectorAll('.map-category-card').forEach(i => {
        i.onclick = () => {
            const t = i.dataset.target;  // Целевой URL
            if (t) location.href = t;    // Переход
        };
    });
}

// ========== 17. КВИЗ ПОДБОРА АРОМАТА ==========
function initQuiz() {
    const quizSection = document.getElementById('quizSection');
    const quizResult  = document.getElementById('quizResult');
    if (!quizSection || !quizResult) return;

    const QUESTIONS = [
        {
            text: 'Какое настроение вы хотите передать?',
            answers: [
                { label: 'Свежее',       scores: { citrus: 2 } },
                { label: 'Романтичное',  scores: { floral: 2 } },
                { label: 'Таинственное', scores: { oriental: 2 } },
                { label: 'Природное',    scores: { wood: 2 } }
            ]
        },
        {
            text: 'Для какого повода?',
            answers: [
                { label: 'Каждый день',         scores: { citrus: 1, wood: 1 } },
                { label: 'Романтический вечер', scores: { floral: 1, oriental: 1 } },
                { label: 'Особый случай',        scores: { oriental: 2 } },
                { label: 'Прогулка',             scores: { wood: 2 } }
            ]
        },
        {
            text: 'Любимый сезон?',
            answers: [
                { label: 'Весна',  scores: { floral: 1, citrus: 1 } },
                { label: 'Лето',   scores: { citrus: 2 } },
                { label: 'Осень',  scores: { wood: 1, oriental: 1 } },
                { label: 'Зима',   scores: { oriental: 2 } }
            ]
        },
        {
            text: 'Интенсивность аромата?',
            answers: [
                { label: 'Лёгкий',       scores: { citrus: 1, floral: 1 } },
                { label: 'Умеренный',    scores: { wood: 1, floral: 1 } },
                { label: 'Насыщенный',   scores: { oriental: 2 } },
                { label: 'Очень стойкий',scores: { wood: 1, oriental: 1 } }
            ]
        }
    ];

    const totals = { wood: 0, citrus: 0, floral: 0, oriental: 0 };
    let currentQ = 0;

    const progressFill = document.getElementById('quizProgressFill');
    const progressText = document.getElementById('quizProgressText');
    const blockEl      = document.getElementById('quizQuestionBlock');

    function setProgress(q) {
        const pct = Math.round((q / QUESTIONS.length) * 100);
        if (progressFill) progressFill.style.width = pct + '%';
        if (progressText) progressText.textContent = `Вопрос ${q + 1} из ${QUESTIONS.length}`;
    }

    function renderQuestion() {
        setProgress(currentQ);
        const q = QUESTIONS[currentQ];
        blockEl.innerHTML = `
            <p class="quiz-question-text">${escapeHtml(q.text)}</p>
            <div class="quiz-answers">
                ${q.answers.map((a, i) =>
                    `<button class="quiz-answer-btn" data-index="${i}">${a.label}</button>`
                ).join('')}
            </div>`;
        blockEl.querySelectorAll('.quiz-answer-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const chosen = q.answers[parseInt(btn.dataset.index)].scores;
                for (const cat in chosen) totals[cat] += chosen[cat];
                currentQ++;
                if (currentQ < QUESTIONS.length) renderQuestion();
                else showResult();
            });
        });
    }

    function showResult() {
        let winner = 'wood', max = -1;
        for (const cat in totals) { if (totals[cat] > max) { max = totals[cat]; winner = cat; } }
        const product = PRODUCTS[winner][0];

        quizSection.style.display = 'none';
        quizResult.style.display  = 'block';

        const card = document.getElementById('quizResultCard');
        if (card) {
            card.innerHTML = `
                ${productImageHtml(product, 'quiz-result-image')}
                <div class="quiz-result-name">${escapeHtml(product.name)}</div>
                <div class="quiz-result-badge">${escapeHtml(product.badge)}</div>
                <div class="quiz-result-price">${product.price.toLocaleString('ru-RU')} ₽</div>
                <p class="quiz-result-desc">${escapeHtml(product.desc)}</p>
                <a class="quiz-view-btn" href="${pagePath('lab/product-card.html')}?id=${product.id}">Посмотреть товар</a>`;
        }

        document.getElementById('quizRestartBtn')?.addEventListener('click', () => {
            for (const cat in totals) totals[cat] = 0;
            currentQ = 0;
            quizResult.style.display  = 'none';
            quizSection.style.display = 'block';
            renderQuestion();
        });
    }

    renderQuestion();
}

// ========== 18. АНИМАЦИИ ПРИ СКРОЛЛЕ ==========
function initScrollReveal() {
    const single   = ['.about-section', '.map-block', '.cart-section', '.delivery-payment',
                      '.lab-link-card', '.legend-item', 'main h1', 'main h2'];
    const staggered = ['.team-card', '.lab-product-card', '.blog-card', '.map-zone'];

    single.forEach(sel =>
        document.querySelectorAll(sel).forEach(el => {
            if (!el.closest('#quizResult')) el.classList.add('reveal');
        })
    );

    staggered.forEach(sel =>
        document.querySelectorAll(sel).forEach((el, i) => {
            el.classList.add('reveal', `reveal-delay-${(i % 3) + 1}`);
        })
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ========== 19. ОБЩИЕ ИНИЦИАЛИЗАЦИИ ==========
// Функция инициализации общих элементов на всех страницах
function initCommon() {
    // Переключение темы по клику на логотип
    document.getElementById('themeToggleLogo')?.addEventListener('click', () =>
        setTheme(document.body.classList.contains('dark') ? 'light' : 'dark')
    );

    // Отдельная кнопка переключения темы
    document.getElementById('themeToggleBtn')?.addEventListener('click', () =>
        setTheme(document.body.classList.contains('dark') ? 'light' : 'dark')
    );


    // Кнопка перехода в блог
    document.getElementById('blogRedirectBtn')?.addEventListener('click', () =>
        location.href = pagePath('blog/blog-main.html')
    );

    // Кнопки возврата в лабораторию
    document.querySelectorAll('#backToLabBtn, .lab-back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            location.href = pagePath('lab/lab-main.html');
        });
    });

    // Кнопки возврата в блог
    document.querySelectorAll('#backToBlogMainBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            location.href = pagePath('blog/blog-main.html');
        });
    });

    // Ссылка на карту (2gis)
    document.getElementById('mapLink')?.addEventListener('click', (e) => {
        if (e.currentTarget.getAttribute('href') === '#') { // Если ссылка-заглушка, не даём странице прыгать наверх
            e.preventDefault();        // Отменяем переход
            showToast('2gis (демо)'); // Показываем уведомление
        }
    });

    // Счётчик корзины при загрузке
    updateCartCount();

    // Кнопки избранного на страницах категорий (добавляем динамически)
    document.querySelectorAll('.lab-product-buttons-horizontal').forEach(btnGroup => {
        const detailsBtn = btnGroup.querySelector('.lab-btn-details-horizontal');
        if (!detailsBtn) return;
        const id = parseInt(detailsBtn.dataset.id);
        const name = detailsBtn.dataset.name || '';
        if (!id) return;

        const product = getProductById(id);
        if (!product) return;

        const favBtn = document.createElement('button');
        favBtn.className = 'fav-btn' + (isFav(id) ? ' active' : '');
        favBtn.dataset.id = id;
        favBtn.title = isFav(id) ? 'Убрать из избранного' : 'В избранное';
        favBtn.innerHTML = '♡';
        favBtn.addEventListener('click', () => toggleFav(product));
        btnGroup.appendChild(favBtn);
    });

    initScrollReveal();
}

// ========== 18. ФОРМА АВТОРИЗАЦИИ ==========
// Функция инициализации формы входа
function initAuthForm() {
    const f = document.getElementById('authForm'); // Форма авторизации
    if (!f) return;                                // Если формы нет - выходим

    // Обработчик отправки формы
    f.onsubmit = (e) => {
        e.preventDefault();  // Отменяем стандартную отправку формы

        // Получаем значения полей
        const email = document.getElementById('email')?.value.trim().toLowerCase(); // Email (приводим к нижнему регистру)
        const pass = document.getElementById('password')?.value;                    // Пароль
        const cap = document.getElementById('captcha')?.checked;                   // Чекбокс "Я не робот"

        if (!email || !pass) {                     // Если поля не заполнены
            showToast('Заполните все поля');
            return;
        }

        if (!cap) {                                // Если капча не подтверждена
            showToast('Подтвердите, что вы не робот');
            return;
        }

        const u = USERS[email];                    // Ищем пользователя в базе
        if (!u) {                                  // Если пользователь не найден
            showToast('Пользователь не найден');
            return;
        }

        if (u.password !== pass) {                 // Если пароль не совпадает
            showToast('Неверный пароль');
            return;
        }

        // Сохраняем сессию
        saveSession({ email, role: u.role, name: u.name });
        showToast(`Добро пожаловать, ${u.name}!`); // Приветствие

        // Перенаправляем на соответствующий дашборд
        setTimeout(() => location.href = u.role === 'admin' ? 'admin-dashboard.html' : 'user-dashboard.html', C.REDIRECT_DELAY);
    };

    // Обработчики для быстрого заполнения данных демо-пользователей
    document.querySelectorAll('.credential-item').forEach(item => {
        item.onclick = () => {
            const e = item.dataset.email,    // Email из data-атрибута
                p = item.dataset.password;   // Пароль из data-атрибута
            if (e && p) {
                document.getElementById('email') && (document.getElementById('email').value = e);         // Заполняем email
                document.getElementById('password') && (document.getElementById('password').value = p);   // Заполняем пароль
                document.getElementById('captcha') && (document.getElementById('captcha').checked = true); // Отмечаем капчу
                showToast('Данные заполнены'); // Уведомление
            }
        };
    });
}

// ========== 19. ОНБОРДИНГ ==========
function initOnboarding() {
    const overlay = document.getElementById('onboardingOverlay');
    if (!overlay) return;

    const textEl = document.getElementById('onboardingText');
    const skip   = document.getElementById('onboardingSkip');
    const phrase = 'осознанный выбор ароматов';
    let i = 0;

    const dismiss = () => {
        overlay.classList.add('hidden');
        setTimeout(() => { overlay.style.display = 'none'; }, 850);
    };

    skip?.addEventListener('click', dismiss);

    setTimeout(() => {
        const timer = setInterval(() => {
            if (!textEl) return;
            textEl.textContent = phrase.slice(0, ++i);
            if (i >= phrase.length) {
                clearInterval(timer);
                setTimeout(dismiss, 1500);
            }
        }, 60);
    }, 1200);
}

// ========== 20. ПИРАМИДА АРОМАТА ==========
const PYRAMID_NOTES = {
    wood:     { top: ['Бергамот', 'Сосна'],    heart: ['Сандал', 'Кедр'],    base: ['Ветивер', 'Мускус', 'Амбра'] },
    citrus:   { top: ['Лимон', 'Грейпфрут'],   heart: ['Нероли', 'Имбирь'],  base: ['Мускус', 'Кедр'] },
    floral:   { top: ['Груша', 'Бергамот'],    heart: ['Роза', 'Жасмин'],    base: ['Сандал', 'Мускус'] },
    oriental: { top: ['Шафран', 'Кардамон'],   heart: ['Уд', 'Роза'],        base: ['Амбра', 'Смола', 'Мускус'] },
};

function renderPyramid(cat) {
    const container = document.getElementById('pyramidLevels');
    if (!container) return;
    const notes = PYRAMID_NOTES[cat];
    if (!notes) return;

    const levels = [
        { key: 'top',   cls: 'level-top',   label: 'Верх' },
        { key: 'heart', cls: 'level-heart',  label: 'Сердце' },
        { key: 'base',  cls: 'level-base',   label: 'База' },
    ];

    container.innerHTML = levels.map(lv => `
        <div class="pyramid-level ${lv.cls}">
            <div class="level-label">${lv.label}</div>
            <div class="level-notes">${notes[lv.key].join(' · ')}</div>
        </div>
    `).join('');

    container.querySelectorAll('.pyramid-level').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), 150 + i * 150);
    });
}

// ========== 21. ГЛАВНЫЙ ЗАПУСК ==========
// Событие DOMContentLoaded - запускается после полной загрузки HTML
document.addEventListener('DOMContentLoaded', () => {
    initTheme();     // Инициализируем тему
    initBurger();    // Инициализируем бургер-меню
    initCommon();    // Инициализируем общие элементы

    const f = location.pathname.split('/').pop(); // Получаем имя текущего файла

    // Запускаем соответствующую функцию в зависимости от страницы
    if (f === 'index.html' || f === '' || f === '/') { initMainSlider(); initOnboarding(); }           // Главная страница
    else if (f === 'cart.html') initCart();                                      // Страница корзины
    else if (f === 'login.html') initAuthForm();                                 // Страница входа
    else if (f === 'admin-dashboard.html') initAdmin();                          // Панель администратора
    else if (f === 'user-dashboard.html') initUser();                            // Личный кабинет
    else if (f === 'category-wood.html') initCategoryReviews();                  // Категория "Древесные"
    else if (f === 'category-citrus.html') initCategoryReviews();                // Категория "Цитрусовые"
    else if (f === 'category-floral.html') initCategoryReviews();                // Категория "Цветочные"
    else if (f === 'category-oriental.html') initCategoryReviews();              // Категория "Восточные"
    else if (f === 'lab-main.html') initLab();                                    // Страница "Лаборатория"
    else if (f === 'product-card.html') initProductCard();                       // Страница товара
    else if (f === 'quiz-main.html') initQuiz();                                 // Квиз подбора аромата

    // Регистрация Service Worker (PWA)
    // SW находится в assets/js/service-worker.js — путь зависит от глубины текущей страницы
    if ('serviceWorker' in navigator) {
        const ap = assetsPath();
        const sw = ap === 'assets/' ? 'assets/js/service-worker.js'    // корень (index.html)
                 : ap === '../'     ? '../js/service-worker.js'         // depth-1 (pages/)
                 :                    '../../js/service-worker.js';     // depth-2 (pages/lab/, pages/auth/ и т.д.)
        // scope: '/' даёт SW права на весь сайт (требует заголовок Service-Worker-Allowed: / на сервере)
        navigator.serviceWorker.register(sw, { scope: '/' }).catch(() => {});
    }
});

// Экспортируем публичные методы в глобальный объект window.senshn
window.senshn = {
    showToast,       // Показать уведомление
    setTheme,        // Установить тему
    checkAuth,       // Проверить авторизацию
    logout,          // Выйти из аккаунта
    addToCart,       // Добавить в корзину
    removeFromCart   // Удалить из корзины
};

