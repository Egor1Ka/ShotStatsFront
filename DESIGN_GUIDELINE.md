# Design Guideline — баскетбольный трекер (по скринам)

Токены перенесены в `tailwind.config.js` и `public/theme-vars.css`. Классы — в примерах ниже.

---

## 1. Цвета

### Фоны (тёмная тема по скринам)
| Токен | Hex | Tailwind | Назначение |
|-------|-----|----------|------------|
| Page bg | `#1A1A1A` | `bg-page` | Фон страницы (логин, общий фон) |
| Modal / Card dark | `#282828` | `bg-modal` | Модалка логина, карточки |
| Stats card | `#212121` | `bg-card-dark` | Карточка статистики (всего/попал/промах/точность) |
| Content area | `#2C2C2C` | `bg-content` | Блок контента (секция загрузки) |
| Dropzone | `#3A3A3A` | `bg-dropzone` | Зона перетаскивания видео |
| Button ghost | `#363636` | `bg-btn-ghost` | Кнопка «Войти через Google» (тёмная) |

### Текст
| Токен | Hex | Tailwind | Назначение |
|-------|-----|----------|------------|
| Primary | `#FFFFFF` | `text-white` | Заголовки, основные числа |
| Label / secondary | `#888888` | `text-label` | Подписи «ВСЕГО БРОСКОВ», «СЧЕТ» |
| Muted / miss | `#666666` | `text-miss` | Число промахов, второстепенный текст |

### Акценты
| Токен | Hex | Tailwind | Назначение |
|-------|-----|----------|------------|
| Accent (фиолетово-синий) | `#6B5BFF` | `text-accent`, `bg-accent`, `border-accent` | Точность %, активный таб, прогресс-круг |
| Brand orange | `#E85D04` | `text-brand` | Логотип «.STAT», акцент бренда |
| Tab underline | `#7C3AED` | `border-accent` | Подчёркивание активного таба |
| Danger | `#DC2626` / `#EF4444` | `bg-danger`, `text-danger` | Кнопка «Удалить» |

---

## 2. Типографика

| Элемент | Классы | Пример |
|---------|--------|--------|
| Метки (ВСЕГО БРОСКОВ, СЧЕТ) | `text-sm uppercase tracking-wide text-label` | Маленькие подписи |
| Крупные числа (статистика) | `text-4xl font-bold text-white` | 124, 85, 68.5% |
| Точность (акцент) | `text-4xl font-bold text-accent` | 68.5% |
| Заголовок секции | `text-lg font-semibold uppercase text-white` | АНАЛИЗ ЗАПИСИ |
| Название карточки | `text-base font-medium text-white` | Тренировка 3-очковых |
| Дата / статус | `text-sm text-label` | 14 Октября, Завершена |
| Кнопка | `text-base font-medium text-white` | Войти через Google |

---

## 3. Компоненты

### Карточка статистики (4 метрики)
- Контейнер: `bg-card-dark rounded-xl p-6 flex justify-between` (или `grid grid-cols-4 gap-4`)
- Блок метрики: label `text-sm uppercase text-label`, value `text-4xl font-bold` + цвет: `text-white` (всего/попал), `text-miss` (промах), `text-accent` (точность %)

### Табы
- Контейнер: `border-b border-border`
- Неактивный: `text-label`
- Активный: `text-white font-medium border-b-2 border-accent`

### Карточка сессии (История)
- Контейнер: `bg-modal rounded-xl p-4 shadow`
- Заголовок + дата: flex justify-between, заголовок `text-base font-medium`, дата `text-sm text-label`
- Счёт: label «СЧЕТ» `text-xs text-label`, значение `text-4xl font-bold text-white`
- Кнопка «Удалить»: `bg-danger text-white rounded-lg px-3 py-1.5 text-sm`
- Прогресс-круг: акцент `#6B5BFF` / `accent` для дуги

### Зона загрузки видео
- Секция: `bg-content rounded-xl p-6`
- Заголовок: `text-lg font-semibold uppercase text-white`
- Dropzone: `bg-dropzone rounded-xl border-2 border-dashed border-border-muted flex flex-col items-center justify-center py-12`, текст «Перетащите видео сюда» `text-lg text-white`, подпись «MP4, MOV до 500МВ» `text-sm text-label`
- Кнопка «Выбрать файл»: `bg-modal border border-border text-white rounded-lg px-4 py-2`
- Кнопка «Начать анализ»: `bg-accent text-white rounded-lg px-4 py-2 font-medium`

### Модалка логина
- Оверлей: `bg-page` (или тёмный с сеткой)
- Карточка: `bg-modal rounded-xl shadow-xl p-8 max-w-md mx-auto`
- Лого: «HOOPS» `text-white`, «.STAT» `text-brand`, крупный шрифт
- Слоган: `text-label text-sm` (СИСТЕМА АНАЛИЗА БРОСКОВ)
- Кнопка: `bg-btn-ghost text-white rounded-lg px-6 py-3 flex items-center gap-3` + иконка Google

---

## 4. Радиусы и отступы

- Карточки: `rounded-xl` (0.75rem)
- Кнопки: `rounded-lg` (0.5rem)
- Отступы карточки: `p-4` / `p-6`
- Отступ между метриками: `gap-4` / `gap-6`

---

## 5. Использование в коде

Семантика уже есть: `surface`, `primary`, `danger`, `muted` и т.д. в `theme-vars.css`.  
Новые токены из скринов добавлены в Tailwind как `card-dark`, `label`, `miss`, `accent`, `modal`, `page`, `content`, `dropzone`, `btn-ghost`, `brand` — используй их для тёмной темы и для страницы логина.
