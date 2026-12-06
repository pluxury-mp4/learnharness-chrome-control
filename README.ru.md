# Chrome Control для LearnHarness

![Chrome Control для LearnHarness, мраморное окно браузера с полем ввода и курсором на кнопке](assets/chrome-control-cover.jpg)

[English](README.md) · **Русский**

Плагин даёт агенту LearnHarness доступ к отдельному сеансу Chrome во время уроков и практики. Можно попросить агента открыть страницу, прочитать видимый текст, нажать кнопку или заполнить поле.

**[Скачать v1.2.1 для Windows](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/tag/v1.2.1)** · [Обсуждение в сообществе LearnHarness](https://github.com/amosblomqvist/learnharness/discussions/1100)

## Как это работает

```mermaid
sequenceDiagram
    participant Lesson as Чат LearnHarness
    participant Plugin as Chrome Control
    participant Browser as Chrome
    Lesson->>Plugin: Запрос на действие
    Plugin->>Browser: Открытие, чтение, клик или ввод
    Browser-->>Plugin: Состояние страницы
    Plugin-->>Lesson: Результат
```

## Установка

Для работы нужны Windows, Google Chrome и стандартная установка настольного LearnHarness 0.7.0. Плагин использует Puppeteer из комплекта LearnHarness.

1. Скачайте [`chrome-control-1.2.1.zip`](https://github.com/pluxury-mp4/learnharness-chrome-control/releases/download/v1.2.1/chrome-control-1.2.1.zip) и распакуйте архив.
2. В LearnHarness откройте **Settings → Community plugins** и скопируйте папку `chrome-control` в указанный там каталог плагинов. Внутри каталога файл манифеста должен лежать по пути `chrome-control/dist/manifest.json`.
3. Нажмите **Refresh plugins** и включите **Chrome Control**.

## Как попробовать на уроке

Настройки **Chrome Control** доступны в **Settings → Community plugins**. Можно указать, когда преподавателю пользоваться Chrome, показывать ли окно при запуске нового сеанса и где искать по умолчанию. Кнопка **«Проверить Chrome»** открывает тестовую страницу во временном сеансе и показывает версию Chrome.

По умолчанию **«Язык интерфейса»** берётся из системы. Выберите **English** или **Русский**, чтобы задать язык настроек Chrome Control вручную.

Откройте учебный или практический чат и отправьте такой запрос.

> Открой https://example.com через Chrome Control, назови главный заголовок страницы и закрой Chrome.

По умолчанию Chrome запускается в фоне с отдельным временным профилем для каждого чата.

### Поиск источников в v1.1.0

Агент может сам искать источники, когда они помогают в уроке. Команда `search` поддерживает DuckDuckGo, Google, Bing и Википедию. Агент может открывать результаты, читать страницы и приводить ссылки в ответе. Например, попросите составить план практики по CSS Grid с опорой на официальную документацию и учебные материалы.

Поиск в браузере работает без API-ключа. Поисковики могут показать проверку на робота или ограничить автоматические запросы. В этом случае агент может сменить поисковик, найти ссылки в Википедии или открыть известный публичный источник напрямую.

### Как это выглядит в чате

![Учебный чат LearnHarness с вызовами Chrome Control и результатом заполнения тестовой формы](assets/learnharness-demo.png)

В этом тесте агент ввёл `LearnHarness`, нажал **Apply**, прочитал сгенерированный токен и закрыл Chrome.

## Совместимость и обратная связь

> [!NOTE]
> **v1.2.1 — предварительный выпуск.** Настройки, диагностика Chrome, поиск по Википедии и работа с формами проверены на Windows с LearnHarness 0.8.0.

Поделитесь своим сценарием в разделе [LearnHarness Show and tell](https://github.com/amosblomqvist/learnharness/discussions/1100). Если нашли ошибку, укажите версии LearnHarness и Chrome и шаги воспроизведения. [Сообщить об ошибке](https://github.com/pluxury-mp4/learnharness-chrome-control/issues)

## Лицензия

[AGPL-3.0-only](LICENSE)
