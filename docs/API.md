# API и контракт фронта с бэкендом

Документация по контракту бэкенда, как фронт обращается к API и как обрабатывает данные.

---

## 1. Обзор

- **Бэкенд**: FastAPI, порт 8000. Анализ видео (YOLO: мяч, кольцо), подсчёт бросков и зон.
- **Фронт**: Next.js (App Router). Три режима: трансляция (WebSocket), загрузка видео (POST `/api/analyze`), история (localStorage).
- **Переменная окружения**: `NEXT_PUBLIC_API_URL` (по умолчанию `http://localhost:8000`).

---

## 2. Бэкенд: контракт API

### 2.1 POST `/analyze`

**Назначение**: разовый анализ загруженного видео (файл).

**Запрос**:
- `Content-Type: multipart/form-data`
- Поле формы: `file` — файл видео (поддерживаются `.mp4`, `.mov`).

**Ответ** (200):
- JSON — объект статистики (то, что возвращает `ShotDetector.get_stats()`).

**Формат тела ответа**:

| Поле | Тип | Описание |
|------|-----|----------|
| `shots_made` | number | Количество попаданий |
| `shots_total` | number | Всего бросков |
| `accuracy` | number | Точность в процентах (0–100) |
| `zones` | object | Статистика по зонам (см. ниже) |
| `heatmap` | object \| null | Тепловая карта (опционально) |
| `last_shot_zone` | string \| null | Зона последнего броска (только в потоке, в `/analyze` может не использоваться) |

**Ошибки**:
- `422` — не удалось распарсить тело (нет файла и т.п.).
- `400` — неподдерживаемый формат (не .mp4/.mov), не удалось открыть видео, 0 кадров.

**Пример ответа**:

```json
{
  "shots_made": 12,
  "shots_total": 20,
  "accuracy": 60,
  "zones": {
    "left_near": { "attempts": 3, "makes": 2, "accuracy_pct": 67 },
    "center_near": { "attempts": 5, "makes": 4, "accuracy_pct": 80 },
    "right_far": { "attempts": 4, "makes": 2, "accuracy_pct": 50 }
  },
  "heatmap": {
    "attempts": [[0,1,...], ...],
    "makes": [[0,0,...], ...],
    "size": [16, 16],
    "frame_size": [480, 640]
  }
}
```

---

### 2.2 WebSocket `/stream`

**Назначение**: потоковый анализ: кадры с камеры или из файла; бэкенд присылает статистику и события.

**Подключение**: `ws://<host>:8000/stream` (или `wss://` при HTTPS).

**Входящие сообщения от клиента**:

1. **Бинарные (кадр)**  
   - JPEG-кадр (например, с камеры).  
   - Бэкенд декодирует, прогоняет через детектор, отвечает JSON с актуальной статистикой.

2. **Текстовые (JSON)**:
   - `{ "action": "status" }` — запрос текущего состояния и статистики.
   - `{ "action": "stop" }` — остановить текущий источник (камера/файл).
   - `{ "action": "start_file", "path": "/path/to/video.mp4" }` — запустить анализ с файла (используется редко с фронта).

**Исходящие сообщения от бэкенда** (все JSON):

Все сообщения содержат поле **`event`** и при необходимости остальные поля.

| event | Когда | Доп. поля (все числовые — number) |
|-------|--------|------------------------------------|
| `session_started` | Старт потока (после первого кадра или start_file) | `source`, `shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap` |
| `frame_stats` | После обработки кадра | `shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap` |
| `shot_event` | Зафиксирован новый бросок | `result` ("make" \| "miss"), `shots_made`, `shots_total`, `shots_missed`, `accuracy`, опционально `zone` |
| `session_finished` | Конец видео или остановка | `source`, `shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap`, `stopped` (bool) |
| `status` | Ответ на `action: "status"` | `running`, `shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap` |
| `stopped` | Подтверждение остановки | — |
| `error` | Ошибка | `detail` (string) |

**Формат `zones`** (везде одинаковый):

5 направлений × 5 дистанций = 25 зон. Ключ: `{direction}_{distance}`.

- Направления: `left_corner`, `left_wing`, `center`, `right_wing`, `right_corner`.
- Дистанции: `close`, `close_mid`, `mid`, `mid_far`, `three` (трёхочковая).

```ts
type ZoneKey =
  | "left_corner_close" | "left_corner_close_mid" | "left_corner_mid" | "left_corner_mid_far" | "left_corner_three"
  | "left_wing_close" | ... | "left_wing_three"
  | "center_close" | ... | "center_three"
  | "right_wing_close" | ... | "right_wing_three"
  | "right_corner_close" | ... | "right_corner_three"
  | "unknown";

type ZoneStats = { attempts: number; makes: number; accuracy_pct: number; };
type Zones = Partial<Record<ZoneKey, ZoneStats>>;
```

Бэкенд отдаёт объект, ключи — зоны, значения — `{ attempts, makes, accuracy_pct }`.

**Формат `heatmap`** (если есть):

- `attempts`: 2D-массив (число попыток по ячейкам).
- `makes`: 2D-массив (попадания по ячейкам).
- `size`: `[rows, cols]` (например `[16, 16]`).
- `frame_size`: `[height, width]` кадра или `null`.

---

## 3. Фронт: как обрабатывает API

### 3.1 Анализ по загрузке файла

- **Вызов**: `POST /api/analyze` (Next.js Route Handler), который проксирует запрос на бэкенд `POST <API_URL>/analyze` с тем же `Content-Type` и телом.
- **Клиент**: `lib/api.ts` → `analyzeVideo(file)`:
  - собирает `FormData`, добавляет `file`;
  - на клиенте шлёт на `/api/analyze` (прокси);
  - ответ парсит в `AnalyzeResponse`: приводит `shots_made`, `shots_total`, `accuracy` к number; `zones` — объект по контракту выше; `heatmap` — объект или `null`.
- **Экраны**: `VideoUpload` после успешного ответа кладёт результат в state и рисует `HalfCourt` с `zones`; ту же статистику сохраняет в историю через `saveSession()`.

### 3.2 Трансляция (WebSocket)

- **Подключение**: `getWsUrl()` из `lib/api.ts` → `ws://<host>/stream` (или `wss://`).
- **Отправка**: кадры с камеры рисуются на canvas, конвертируются в JPEG и отправляются бинарными сообщениями.
- **Приём**: в `LiveStream` обрабатываются только **текстовые** сообщения (JSON). Ожидается:
  - при обновлении статистики — объект с полем **`frame_stats`**, в котором лежит объект типа `FrameStats` (`shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap`);
  - при завершении — объект с полем **`session_finished`** (и при наличии `frame_stats` или последних сохранённых stats делается `saveSession`).

Фронт поддерживает оба варианта: вложенный объект `frame_stats` и плоский формат бэкенда (`event: "frame_stats"` / `session_started` / `session_finished` / `status` с полями `shots_made`, `shots_total`, `shots_missed`, `accuracy`, `zones`, `heatmap` в корне сообщения).

### 3.3 История

- **Хранение**: `lib/history.ts`, ключ localStorage `basketball_sessions`.
- **Структура**: массив `SavedSession`: `id`, `timestamp`, `source` ("live" | "upload"), `shots_made`, `shots_total`, `accuracy`, `zones`.
- Сохранение: после успешного анализа загрузки или при получении `session_finished` в трансляции. Чтение: `getSessions()`, выбор сессии — `getSessionById(id)`.
- На экране истории список и деталь выбранной сессии; для отрисовки зон используется тот же `HalfCourt` с `zones` из сессии.

---

## 4. Зоны и отображение (HalfCourt)

- **Источник зон**: всегда объект `zones` из ответа бэкенда или из сохранённой сессии.
- **Ключи зон**: `left_near`, `left_far`, `center_near`, `center_far`, `right_near`, `right_far`, `unknown`. Бэкенд считает зону по месту броска в кадре (near/far относительно кольца).
- **Визуализация**: `HalfCourt` получает `zones`, для каждой зоны с `attempts > 0` берёт позицию из `lib/zone-positions.ts` (проценты от 220×220), размер круга от числа попыток, цвет от `accuracy_pct` (зелёный / жёлтый / красный), подпись `makes/attempts`.
- **Позиции**: near — внутри трёхочковой линии, far — по краю трёхочковой (координаты подобраны под viewBox 220×220).

---

## 5. Типы (фронт)

- `lib/types.ts`: `ZoneKey`, `ZoneStats`, `Zones`, `FrameStats`, `ShotEvent`, `AnalyzeResponse`, `SavedSession`, `HeatmapData`.
- Ответ `/analyze` и объекты в WebSocket приводятся к этим типам; при необходимости недостающие поля дополняются значениями по умолчанию (например, пустой `zones: {}`).

---

## 6. Краткая сводка контракта

| Что | Бэкенд отдаёт | Фронт ожидает/обрабатывает |
|-----|----------------|----------------------------|
| POST /analyze | `shots_made`, `shots_total`, `accuracy`, `zones`, `heatmap` | То же; нормализация в `analyzeVideo()` → `AnalyzeResponse` |
| WS frame_stats | `event: "frame_stats"` + плоские поля | Парсит и вложенный `frame_stats`, и плоский формат по `event` |
| WS session_finished | `event: "session_finished"` + поля | Ожидает наличие `session_finished` и при необходимости последних stats для `saveSession` |
| zones | Объект ZoneKey → { attempts, makes, accuracy_pct } | То же; передаётся в `HalfCourt` и в `SavedSession` |
