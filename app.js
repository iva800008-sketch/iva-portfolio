/* IVA — AI Engineering & Automation · Interactive Controller (RU / EN / TR + Dark / Light + Mobile Menu + Lightbox) */
(function () {
  var DICT = {
    ru: {
      nav_cases: 'Кейсы', nav_audit: 'Аудит и цены', nav_visibility: 'Поиск, ИИ и карты', nav_services: 'Услуги', nav_process: 'Процесс', nav_certs: 'Сертификаты',
      menu_label: 'Меню', menu_open: 'Открыть меню навигации', menu_close: 'Закрыть меню навигации',
      theme_light: 'Светлая', theme_dark: 'Тёмная', theme_to_light: 'Включить светлую тему', theme_to_dark: 'Включить тёмную тему',
      foot_privacy: 'Приватность',
      hero_h1: 'Цифровые системы, которые <em>берут на себя рутину</em>',
      hero_lead: 'Проектируем не просто сайты и ботов, а управляемые ИИ-системы: автоматизируем заявки, каталоги, аналитику и продажи в единой архитектуре.',
      btn_audit: 'Заказать аудит →', btn_write: 'Написать <span class="handle-exact">@iva7lver</span>', btn_cases: 'Смотреть кейсы',
      quote: 'Не хаотичные «умные чат-боты», а <em>управляемые ИИ-системы</em>: с понятной задачей, чёткими правилами, контролем результата и интеграцией в реальные процессы.',
      cases_eyebrow: 'КЕЙСЫ · ПРОДАКШЕН', cases_h2: 'Что уже <em>работает</em>',
      cases_sub: 'Живые проекты: задача, архитектура, реальные экраны и рабочие ссылки. Нажмите на любое фото для увеличения.',
      c1_title: 'Telegram-ассистент и контент-система IVA',
      c1_lead: 'Собственная система: бот принимает заявки на 3 языках, передаёт лиды основателю карточкой на русском, а ИИ-агенты готовят посты с публикацией в 1 клик.',
      c1_b1: 'Решения',
      c1_p1: 'Автоопределение RU / EN / TR и перевод заявки основателю.',
      c1_p2: 'Полная изоляция переписки клиентов от публичного канала.',
      c1_p3: 'Очередь контента на одобрение («Опубликовать» / «Отменить»).',
      c1_b2: 'Результат',
      c1_r1: 'Запущено за одну ночь, работает на бесплатном тарифе Make.',
      c1_r2: 'Обработка до 200–250 ИИ-ответов и ежедневная очередь публикаций по расписанию (внутренний контур IVA).',
      c2_lead: '«Тиндер для фриланса» внутри Telegram: свайпы, взаимный интерес, чат, сделка, отзывы с рейтингом и живая лента заказов каждые 3 часа.',
      c2_b1: 'Что исправлено и построено',
      c2_p1: 'Закрыты критические дыры безопасности и чужие чаты.',
      c2_p2: 'Свой компонент свайпов, уведомления и оплата в USDT / TON.',
      c2_p3: 'Сборщик GitHub Actions обновляет ленту каждые 3 часа.',
      c2_b2: 'Результат',
      c2_r1: 'Запущен рабочий Mini App: @goldbergggbot.',
      c2_r2: 'Публичное демо доступно в браузере без запуска Telegram.',
      c3_title: 'MBA Garage — B2B-платформа автозапчастей OEM',
      c3_lead: 'Коммерческая B2B-витрина кузовных автозапчастей OEM для Mercedes-Benz, Audi и BMW (Стамбул): интерактивный 3D-шоурум, каталог более 1 000 OEM-позиций и мобильная визитка-каталог.',
      c3_b1: 'Ключевые возможности',
      c3_p1: 'Интерактивный подбор по 3D-автомобилю, марке, кузову, VIN и OEM-коду с разделением сторон (LH / RH / Центр).',
      c3_p2: 'Прозрачная структура карточек: OEM-артикул, применимость, честный статус проверки наличия и быстрый запрос через WhatsApp.',
      c3_p3: 'Мультиязычный интерфейс, тёмная и светлая темы, мобильная адаптация и фильтрация по зонам кузова.',
      c3_b2: 'Результат',
      c3_r1: 'Публичный каталог более 1 000 OEM-позиций с фильтрацией по марке, кузову и артикулу (наличие подтверждается менеджером).',
      c3_r2: 'Отдельный модуль мобильной визитки-каталога (/katalog) с мгновенным поиском и выгрузкой PDF.',
      c3_l1: 'Открыть B2B-площадку →', c3_l2: 'Интерактивная визитка-каталог →',
      c3_f1: 'Главная B2B-площадка и 3D-шоурум', c3_f2: 'Каталог автозапчастей (Light Cream & Mint)', c3_f3: 'Визитка-каталог (бонусный модуль)',
      audit_eyebrow: 'АУДИТ САЙТОВ · РФ И ТУРЦИЯ',
      audit_h2: 'Технический и конверсионный <em>аудит сайтов</em>',
      audit_sub: 'Журнальный PDF-разбор «на языке собственника» с реальными ошибками в каталоге, карточках, формах и скорости — вместо сухих автоотчётов.',
      audit_terms: 'Цены указаны в USD; итоговая сумма внутри диапазона зависит от объёма страниц, числа языков и сложности каталога. Отсчёт срока начинается после получения доступов и материалов. Внешние сервисы и налоги/комиссии оплачиваются отдельно.',
      t1_lbl: '01 · ВХОДНОЙ', t1_time: '1 день', t1_name: 'Экспресс-разбор',
      t1_p1: 'Главная + 1–2 ключевые страницы и формы заявок.',
      t1_p2: 'Проверка скорости загрузки и мобильной версии.',
      t1_p3: 'PDF-отчёт (3–4 стр.) с топ-5 рисками и приоритетами.',
      t2_lbl: '02 · ПОПУЛЯРНЫЙ', t2_time: '2–3 дня', t2_name: 'Полный аудит каталога',
      t2_p1: 'Полный обход: 404, редиректы, метатеги, дубли.',
      t2_p2: 'Аудит карточек, фильтров, форм и юр. чистоты.',
      t2_p3: 'Журнальный PDF (6–10 стр.) + дорожная карта правок.',
      t3_lbl: '03 · ПОД КЛЮЧ', t3_time: '1–2 недели', t3_name: 'Аудит + внедрение',
      t3_p1: 'Всё из пакета №2 + ТЗ разработчику или согласованный объём правок (1–2 раунда).',
      t3_p2: 'Анализ поведения и тепловых карт (при наличии установленного счётчика и данных заказчика).',
      t3_p3: 'Повторный прогон краулера и финальная приёмка.',
      tier_cta: 'Заказать тариф →',
      vis_eyebrow: 'SEO · GEO · ИИ-ПОИСК · КАРТЫ',
      vis_h2: 'Вывод бизнеса в <em>поиск, ИИ и карты</em>',
      vis_sub: 'Настраиваем техническую базу, структуру и официальные профили компании: индексация, метаданные, микроразметка и оформление карточек карт там, где бизнес работает очно. Фиксируем исходный срез и передаём датированный отчёт без ложных гарантий позиций.',
      vis_terms: 'Цены в USD за один домен и основной язык (дополнительные языки и филиалы оцениваются отдельно). Работы включают настройку, техническую проверку и датированный отчёт; индексация, позиции и ответы сторонних платформ/ИИ не гарантируются. Старт срока — после получения доступов.',
      v1_lbl: '01 · СТАРТ', v1_time: '2–3 дня', v1_name: 'Поиск и карты: База',
      v1_p1: 'Подключаем и подтверждаем домен в Google Search Console, Яндекс.Вебмастере и Bing Webmaster Tools.',
      v1_p2: 'Оформляем и связываем карточки компании на Google Картах, Яндекс Картах и Apple Maps (при наличии подтверждённого адреса/выезда).',
      v1_p3: 'Наводим порядок в заголовках, контактах, графике и превью ссылки для мессенджеров.',
      v2_lbl: '02 · ПОПУЛЯРНЫЙ', v2_time: '3–5 дней', v2_name: 'Видимость в ИИ и ускорение',
      v2_p1: 'Делаем контент читаемым без JS, добавляем чистую семантику и Schema.org JSON-LD для поисковиков и ИИ-краулеров.',
      v2_p2: 'Устраняем ошибки индексации, ускоряем тяжёлые страницы и выстраиваем чистую структуру.',
      v2_p3: 'Приводим название, контакты и официальные ссылки (сайт, соцсети, карты) к единой согласованной идентичности.',
      v3_lbl: '03 · ПОД КЛЮЧ', v3_time: '5–7 дней', v3_name: 'Полный пакет: Поиск + ИИ + Карты',
      v3_p1: 'Всё из пакетов №1 и №2 + визуальная упаковка подтверждённых карточек (логотип, обложки, студийные фото).',
      v3_p2: 'Настраиваем sitemap, robots.txt и IndexNow для оперативного уведомления поддерживающих поисковиков об обновлениях.',
      v3_p3: 'Передаём датированное досье по подключённым кабинетам, зафиксированный технический срез и план дальнейших работ.',
      sv_eyebrow: 'УСЛУГИ', sv_h2: 'Что ещё мы <em>создаём</em>',
      sv1_t: 'Telegram-боты', sv1_p: 'Приём заявок, квалификация, ответы на вопросы, передача лидов менеджеру и связь с CRM.',
      sv2_t: 'Telegram Mini Apps', sv2_p: 'Магазины, каталоги, запись и кабинеты прямо внутри Telegram без скачивания приложений.',
      sv3_t: 'ИИ-агенты', sv3_p: 'Цифровые сотрудники для анализа данных, обработки заявок, отчётов и контроля правил.',
      sv4_t: 'Автоматизация процессов', sv4_p: 'Лиды, уведомления, согласования, документы и парсинг таблиц — убираем рутину команды.',
      sv5_t: 'CRM и интеграции', sv5_p: 'Сайт → CRM → уведомление менеджеру → оплата → статус заказа → отчёт руководителю.',
      sv6_t: 'B2B-сайты и каталоги', sv6_p: 'Витрины, личные кабинеты, ролевые цены, API-ключи и мультиязычные платформы под ключ.',
      pr_eyebrow: 'КАК РАБОТАЕМ', pr_h2: 'От аудита до <em>запуска системы</em>',
      pr1_t: 'Анализ задачи', pr1_p: 'Находим узкие места: где теряются заявки, деньги и время команды.',
      pr2_t: 'Архитектура', pr2_p: 'Проектируем систему целиком: модули, ИИ, правила безопасности и контроль человека.',
      pr3_t: 'Разработка', pr3_p: 'Собираем решение и интегрируем его с вашей базой, CRM и мессенджерами.',
      pr4_t: 'Живое тестирование', pr4_p: 'Проверяем каждый экран, кнопку, форму и мобильную версию до релиза.',
      pr5_t: 'Поддержка и рост', pr5_p: 'Развиваем систему новыми модулями, агентами и отчётами без ломки основы.',
      cert_eyebrow: 'СЕРТИФИКАТЫ', cert_h2: 'Подтверждённая <em>квалификация</em>',
      cert_sub: '12 сертификатов о прохождении курсов и практических программ. Нажмите на документ для увеличения или откройте ссылку проверки, где она предусмотрена платформой.',
      verify: 'Проверить →', close_lb: 'Закрыть ×',
      cta_h2: 'Такая же система — <em>под ваш бизнес</em>',
      cta_p: 'Начните с экспресс-аудита: покажем, где теряются клиенты и как автоматизировать рутину.',
    },
    en: {
      nav_cases: 'Cases', nav_audit: 'Audit & Pricing', nav_visibility: 'Search, AI & Maps', nav_services: 'Services', nav_process: 'Process', nav_certs: 'Certificates',
      menu_label: 'Menu', menu_open: 'Open navigation menu', menu_close: 'Close navigation menu',
      theme_light: 'Light', theme_dark: 'Dark', theme_to_light: 'Switch to light theme', theme_to_dark: 'Switch to dark theme',
      foot_privacy: 'Privacy',
      hero_h1: 'Digital systems that <em>take over the routine</em>',
      hero_lead: 'We build more than websites and bots — we engineer controlled AI systems that turn leads, catalogs, analytics, and sales into one clear machine.',
      btn_audit: 'Order Audit →', btn_write: 'Message <span class="handle-exact">@iva7lver</span>', btn_cases: 'View Cases',
      quote: 'Not chaotic “smart chatbots”, but <em>governed AI systems</em>: clear scope, strict rules, measurable output, and deep integration into real workflows.',
      cases_eyebrow: 'CASES · PRODUCTION', cases_h2: 'Already <em>live</em>',
      cases_sub: 'Real systems: architecture, live screens, and clickable links. Click any image to zoom.',
      c1_title: 'IVA Telegram Assistant & Content Engine',
      c1_lead: 'Our own live stack: multilingual bot captures leads in RU/EN/TR, notifies the founder in Russian, and AI agents queue daily posts with 1-click approval.',
      c1_b1: 'Solution',
      c1_p1: 'Auto-detects RU / EN / TR and translates lead cards.',
      c1_p2: 'Strict architectural isolation between client chats and public channel.',
      c1_p3: 'Daily content queue with one-tap Publish / Cancel.',
      c1_b2: 'Outcome',
      c1_r1: 'Launched overnight on Make free tier.',
      c1_r2: 'Handles up to 200–250 AI replies and a scheduled daily content queue (internal IVA workflow).',
      c2_lead: '“Tinder for freelancing” inside Telegram: swipe cards, mutual match chat, deals, ratings, and live job feed refreshed every 3 hours.',
      c2_b1: 'Built & Fixed',
      c2_p1: 'Closed critical auth and chat-access vulnerabilities.',
      c2_p2: 'Custom swipe UI, bot notifications, USDT / TON billing.',
      c2_p3: 'GitHub Actions scraper updates open jobs every 3 hours.',
      c2_b2: 'Outcome',
      c2_r1: 'Live Telegram Mini App: @goldbergggbot.',
      c2_r2: 'Public browser demo runs without Telegram.',
      c3_title: 'MBA Garage — B2B OEM Auto Parts Platform',
      c3_lead: 'Commercial B2B storefront for Mercedes-Benz, Audi, and BMW OEM body parts (Istanbul): interactive 3D showroom, 1,000+ OEM catalog, and mobile digital catalog card.',
      c3_b1: 'Key Capabilities',
      c3_p1: 'Interactive part finder via 3D vehicle zones, brand, chassis, VIN, and OEM code with LH / RH / Center separation.',
      c3_p2: 'Clear product cards with OEM number, fitment labels, transparent availability status, and direct WhatsApp inquiry.',
      c3_p3: 'Multilingual interface, Dark & Light themes, responsive mobile UX, and body-zone filtering.',
      c3_b2: 'Outcome',
      c3_r1: 'Public 1,000+ OEM parts catalog searchable by brand, chassis, and part code (stock confirmed via manager).',
      c3_r2: 'Dedicated mobile catalog module (/katalog) with instant search and downloadable PDF.',
      c3_l1: 'Open B2B Platform →', c3_l2: 'Interactive Catalog Card →',
      c3_f1: 'Main B2B Platform & 3D Showroom', c3_f2: 'OEM Parts Catalog (Light Cream & Mint)', c3_f3: 'Bonus Digital Card',
      audit_eyebrow: 'WEBSITE AUDIT · RU & TR',
      audit_h2: 'Technical & conversion <em>website audit</em>',
      audit_sub: 'Executive magazine-style PDF teardown showing real leaks in your catalog, product pages, forms, and speed — zero fluff.',
      audit_terms: 'Prices are in USD; final quote within each range depends on page count, languages, and catalog complexity. Turnaround starts once access and materials are provided. Third-party fees and taxes are separate.',
      t1_lbl: '01 · ENTRY', t1_time: '1 day', t1_name: 'Express Review',
      t1_p1: 'Homepage + 1–2 key pages and lead forms.',
      t1_p2: 'Loading speed and mobile experience check.',
      t1_p3: 'Concise PDF report (3–4 pages) with top-5 risks.',
      t2_lbl: '02 · POPULAR', t2_time: '2–3 days', t2_name: 'Full Catalog Audit',
      t2_p1: 'Full crawl: 404s, redirects, metadata, duplicates.',
      t2_p2: 'Product cards, filters, forms & legal checks.',
      t2_p3: 'Magazine PDF (6–10 pages) + prioritized roadmap.',
      t3_lbl: '03 · TURNKEY', t3_time: '1–2 weeks', t3_name: 'Audit + Implementation',
      t3_p1: 'Everything in Package #2 + dev spec or agreed fixes (1–2 revision rounds).',
      t3_p2: 'Behavior & click-heatmap review (when client analytics data/tool access is available).',
      t3_p3: 'Re-crawl verification and final QA sign-off.',
      tier_cta: 'Request Package →',
      vis_eyebrow: 'SEO · GEO · AI SEARCH · MAPS',
      vis_h2: 'Get found in <em>search, AI & maps</em>',
      vis_sub: 'We configure your technical foundation, site structure, and verified business profiles: crawl readiness, metadata, structured data, and map cards where eligible. You receive a dated baseline report — concrete engineering deliverables, never fake ranking guarantees.',
      vis_terms: 'Prices in USD per domain and primary language (extra locales or locations quoted separately). Deliverables cover setup, technical QA, and a dated report; third-party indexing, rankings, and AI citations cannot be guaranteed. Timeline starts after access handoff.',
      v1_lbl: '01 · START', v1_time: '2–3 days', v1_name: 'Search & Maps: Base',
      v1_p1: 'Connect and verify your domain in Google Search Console, Yandex Webmaster, and Bing Webmaster Tools.',
      v1_p2: 'Set up and align Google Maps, Yandex Maps, and Apple Maps profiles (for businesses meeting platform eligibility).',
      v1_p3: 'Clean up page titles, contacts, opening hours, and rich messenger link previews.',
      v2_lbl: '02 · POPULAR', v2_time: '3–5 days', v2_name: 'AI Visibility & Speed',
      v2_p1: 'Ensure server-readable HTML without JS, clean semantics, and Schema.org JSON-LD for search engines and AI crawlers.',
      v2_p2: 'Remove indexing blockers, speed up heavy pages, and build a clean site hierarchy.',
      v2_p3: 'Align brand name, contacts, and confirmed official links across website, social profiles, and maps.',
      v3_lbl: '03 · TURNKEY', v3_time: '5–7 days', v3_name: 'Full Package: Search + AI + Maps',
      v3_p1: 'Everything in #1 and #2 plus visual packaging for verified profiles (logo, covers, studio product photos).',
      v3_p2: 'Configure sitemap, robots.txt, and IndexNow to notify supporting search engines promptly about updates.',
      v3_p3: 'Deliver a dated dossier of connected webmaster panels, technical baseline snapshot, and next-step roadmap.',
      sv_eyebrow: 'SERVICES', sv_h2: 'What else we <em>build</em>',
      sv1_t: 'Telegram Bots', sv1_p: 'Lead capture, qualification, FAQ handling, manager handoff, and CRM sync.',
      sv2_t: 'Telegram Mini Apps', sv2_p: 'Stores, catalogs, bookings, and portals inside Telegram with zero downloads.',
      sv3_t: 'AI Agents', sv3_p: 'Digital teammates for research, lead processing, reporting, and rule checks.',
      sv4_t: 'Process Automation', sv4_p: 'Leads, alerts, approvals, documents, and spreadsheet pipelines on autopilot.',
      sv5_t: 'CRM & Integrations', sv5_p: 'Web → CRM → instant alerts → payments → order status → executive reports.',
      sv6_t: 'B2B Sites & Catalogs', sv6_p: 'Storefronts, client portals, role pricing, API keys, and multilingual platforms.',
      pr_eyebrow: 'PROCESS', pr_h2: 'From audit to <em>live system</em>',
      pr1_t: 'Discovery', pr1_p: 'Spot where leads, revenue, and team hours leak today.',
      pr2_t: 'Architecture', pr2_p: 'Design modules, AI boundaries, security, and human-in-the-loop control.',
      pr3_t: 'Build & Integrate', pr3_p: 'Ship cleanly connected to your database, CRM, and messengers.',
      pr4_t: 'Live QA', pr4_p: 'Test every screen, form, button, and mobile viewport before launch.',
      pr5_t: 'Support & Scale', pr5_p: 'Add new workflows, agents, and reports without breaking the core.',
      cert_eyebrow: 'CERTIFICATES', cert_h2: 'Verified <em>credentials</em>',
      cert_sub: '12 course completion and workshop certificates. Click any document to zoom or open the verification link where provided by the issuer.',
      verify: 'Verify →', close_lb: 'Close ×',
      cta_h2: 'The same system — <em>built for you</em>',
      cta_p: 'Start with an express audit: see where leads drop off and what to automate first.',
    },
    tr: {
      nav_cases: 'Projeler', nav_audit: 'Denetim & Fiyat', nav_visibility: 'Arama, AI & Harita', nav_services: 'Hizmetler', nav_process: 'Süreç', nav_certs: 'Sertifikalar',
      menu_label: 'Menü', menu_open: 'Gezinme menüsünü aç', menu_close: 'Gezinme menüsünü kapat',
      theme_light: 'Açık', theme_dark: 'Koyu', theme_to_light: 'Açık temaya geç', theme_to_dark: 'Koyu temaya geç',
      foot_privacy: 'Gizlilik',
      hero_h1: 'Rutini devralan <em>dijital sistemler</em>',
      hero_lead: 'Sadece web sitesi veya bot değil — talepleri, katalogları, analitiği ve satışları tek çatı altında yöneten yapay zekâ sistemleri kuruyoruz.',
      btn_audit: 'Denetim Talep Et →', btn_write: '<span class="handle-exact">@iva7lver</span> Yaz', btn_cases: 'Projeleri Gör',
      quote: 'Rastgele sohbet botları değil, <em>yönetilen yapay zekâ sistemleri</em>: net hedef, kesin kurallar, ölçülebilir sonuç ve gerçek iş süreçlerine entegrasyon.',
      cases_eyebrow: 'PROJELER · CANLI', cases_h2: 'Halihazırda <em>çalışanlar</em>',
      cases_sub: 'Gerçek projeler: mimari, canlı ekranlar ve tıklanabilir linkler. Büyütmek için görsele tıklayın.',
      c1_title: 'IVA Telegram Asistanı ve İçerik Sistemi',
      c1_lead: 'Kendi sistemimiz: 3 dilde talep toplar, kurucuya Rusça özet kart iletir, yapay zekâ ajanları tek tıkla onaylanan günlük içerik hazırlar.',
      c1_b1: 'Çözüm',
      c1_p1: 'RU / EN / TR otomatik algılama ve çeviri.',
      c1_p2: 'Müşteri verileri ile genel kanal arasında tam mimari izolasyon.',
      c1_p3: 'Tek dokunuşla Yayınla / İptal içerik kuyruğu.',
      c1_b2: 'Sonuç',
      c1_r1: 'Bir gecede Make ücretsiz planında yayına alındı.',
      c1_r2: 'Ayda 200–250 AI yanıt kapasitesi ve planlı günlük içerik kuyruğu (IVA iç sistemi).',
      c2_lead: 'Telegram içinde “freelance için Tinder”: kaydırma, eşleşme sohbeti, iş anlaşması, puanlama ve her 3 saatte güncellenen iş akışı.',
      c2_b1: 'Geliştirilen & Düzeltilen',
      c2_p1: 'Kritik güvenlik ve sohbet erişim açıkları kapatıldı.',
      c2_p2: 'Özel kaydırma bileşeni, bildirimler, USDT / TON ödeme.',
      c2_p3: 'GitHub Actions ile 3 saatte bir güncel ilan akışı.',
      c2_b2: 'Sonuç',
      c2_r1: 'Canlı Mini App: @goldbergggbot.',
      c2_r2: 'Genel demo Telegram olmadan tarayıcıda çalışır.',
      c3_title: 'MBA Garage — B2B OEM Oto Yedek Parça Platformu',
      c3_lead: 'Mercedes-Benz, Audi ve BMW OEM kaporta parçaları için ticari B2B platform (İstanbul): interaktif 3D showroom, 1.000+ OEM katalog ve mobil dijital kartvizit.',
      c3_b1: 'Öne Çıkan Özellikler',
      c3_p1: '3D araç bölgeleri, marka, kasa, VIN ve OEM koduyla Sol / Sağ / Merkez ayrımlı hızlı parça seçimi.',
      c3_p2: 'OEM numarası, uyumluluk etiketleri, şeffaf stok durumu ve doğrudan WhatsApp talep akışı sunan ürün kartları.',
      c3_p3: 'Çok dilli arayüz, Koyu/Açık tema, mobil uyumluluk ve gövde bölgesi filtreleme.',
      c3_b2: 'Sonuç',
      c3_r1: 'Marka, kasa ve parça koduyla aranabilen 1.000+ OEM parçalık halka açık katalog (stok yönetici tarafından teyit edilir).',
      c3_r2: 'Anlık arama ve PDF indirme destekli özel mobil dijital katalog modülü (/katalog).',
      c3_l1: 'B2B Platformu Aç →', c3_l2: 'İnteraktif Dijital Kartvizit →',
      c3_f1: 'Ana B2B Platform & 3D Showroom', c3_f2: 'OEM Parça Kataloğu (Cream & Mint)', c3_f3: 'Dijital Kartvizit (ek modül)',
      audit_eyebrow: 'WEB SİTESİ DENETİMİ · TR & RU',
      audit_h2: 'Teknik ve dönüşüm <em>web sitesi denetimi</em>',
      audit_sub: 'Otomatik listeler yerine katalog, ürün kartı, form ve hızdaki gerçek açıkları işletme sahibi dilinde sunan dergi formatında PDF raporu.',
      audit_terms: 'Fiyatlar USD cinsindendir; aralık içindeki net tutar sayfa sayısı, dil adedi ve katalog yapısına göre belirlenir. Süre, erişim ve materyaller teslim edildikten sonra başlar. Üçüncü parti ücretler ve vergiler hariçtir.',
      t1_lbl: '01 · GİRİŞ', t1_time: '1 gün', t1_name: 'Hızlı İnceleme',
      t1_p1: 'Ana sayfa + 1–2 kritik sayfa ve talep formu.',
      t1_p2: 'Açılış hızı ve mobil deneyim kontrolü.',
      t1_p3: 'İlk 5 risk ve öncelikli PDF rapor (3–4 sf.).',
      t2_lbl: '02 · POPÜLER', t2_time: '2–3 gün', t2_name: 'Tam Katalog Denetimi',
      t2_p1: 'Tam tarama: 404, yönlendirmeler, meta, tekrarlar.',
      t2_p2: 'Kart, filtre, form ve yasal metin kontrolü.',
      t2_p3: 'Dergi PDF (6–10 sf.) + uygulama yol haritası.',
      t3_lbl: '03 · ANAHTAR TESLİM', t3_time: '1–2 hafta', t3_name: 'Denetim + Uygulama',
      t3_p1: 'Paket #2 kapsamı + geliştirici dokümanı veya mutabık kalınan düzeltmeler (1–2 revizyon).',
      t3_p2: 'Ziyaretçi davranışı ve ısı haritası analizi (müşteride kurulu analitik verisi varsa).',
      t3_p3: 'Tekrar tarama ve nihai kalite onayı.',
      tier_cta: 'Paketi Seç →',
      vis_eyebrow: 'SEO · GEO · YAPAY ZEKÂ · HARİTALAR',
      vis_h2: 'Arama, yapay zekâ ve <em>haritalarda görünürlük</em>',
      vis_sub: 'Sitenizin teknik altyapısını, yapısını ve onaylı işletme profillerini kuruyoruz: taranabilirlik, meta veriler, yapısal veri ve uygun işletmeler için harita kartları. Garanti vaatleri değil, tarihli başlangıç raporu ve ölçülebilir teknik teslimat sunuyoruz.',
      vis_terms: 'Fiyatlar tek alan adı ve ana dil için USD cinsindendir (ek diller ve şubeler ayrıca fiyatlandırılır). Teslimat kurulum, teknik kontrol ve tarihli raporu kapsar; üçüncü parti indeksleme, sıralama veya AI önerisi garanti edilmez. Süre erişim teslimiyle başlar.',
      v1_lbl: '01 · BAŞLANGIÇ', v1_time: '2–3 gün', v1_name: 'Arama & Harita: Temel',
      v1_p1: 'Alan adınızı Google Search Console, Yandex Webmaster ve Bing Webmaster Tools panellerine bağlayıp doğrularız.',
      v1_p2: 'Platform kriterlerine uyan işletmeler için Google, Yandex ve Apple Haritalar profillerini düzenleyip bağlarız.',
      v1_p3: 'Başlık, iletişim, çalışma saatleri ve mesajlaşma link önizlemelerini düzenleriz.',
      v2_lbl: '02 · POPÜLER', v2_time: '3–5 gün', v2_name: 'AI Görünürlük & Hız',
      v2_p1: 'JS olmadan okunabilir HTML, temiz semantik yapı ve arama motorları ile AI tarayıcıları için Schema.org JSON-LD kurarız.',
      v2_p2: 'İndeksleme hatalarını giderir, ağır sayfaları hızlandırır ve net bir yapı kurarız.',
      v2_p3: 'Marka adı, iletişim ve onaylı resmi bağlantıları web sitesi, sosyal medya ve haritalar arasında uyumlu hale getiririz.',
      v3_lbl: '03 · ANAHTAR TESLİM', v3_time: '5–7 gün', v3_name: 'Tam Paket: Arama + AI + Harita',
      v3_p1: 'Paket #1 ve #2 kapsamı + onaylı profiller için görsel paket (logo, kapak, stüdyo ürün görselleri).',
      v3_p2: 'Güncellemeleri destekleyen arama motorlarına hızlı bildirmek için sitemap, robots.txt ve IndexNow kurarız.',
      v3_p3: 'Bağlı paneller, tarihli teknik başlangıç özeti ve sonraki adımlar yol haritasıyla eksiksiz dokümantasyon teslim ederiz.',
      sv_eyebrow: 'HİZMETLER', sv_h2: 'Başka neler <em>geliştiriyoruz</em>',
      sv1_t: 'Telegram Botları', sv1_p: 'Talep toplama, ön eleme, SSS yanıtları ve CRM aktarımı.',
      sv2_t: 'Telegram Mini Apps', sv2_p: 'İndirme gerektirmeyen mağaza, katalog, randevu ve müşteri panelleri.',
      sv3_t: 'Yapay Zekâ Ajanları', sv3_p: 'Veri analizi, talep işleme, raporlama ve kural kontrolü yapan dijital ekip.',
      sv4_t: 'Süreç Otomasyonu', sv4_p: 'Bildirim, onay, doküman ve tablo akışlarıyla manuel iş yükünü azaltın.',
      sv5_t: 'CRM & Entegrasyon', sv5_p: 'Site → CRM → bildirim → ödeme → sipariş → yönetici raporu.',
      sv6_t: 'B2B Siteler & Kataloglar', sv6_p: 'Müşteri panelleri, özel fiyatlar, API anahtarları ve çok dilli platformlar.',
      pr_eyebrow: 'SÜREÇ', pr_h2: 'Denetimden <em>canlı sisteme</em>',
      pr1_t: 'Analiz', pr1_p: 'Zaman, müşteri ve gelir kaybı noktalarını belirleriz.',
      pr2_t: 'Mimari', pr2_p: 'Modüller, AI sınırları, güvenlik ve insan onayını tasarlarız.',
      pr3_t: 'Geliştirme', pr3_p: 'Çözümü veritabanı, CRM ve mesajlaşmaya entegre ederiz.',
      pr4_t: 'Canlı Test', pr4_p: 'Yayından önce her ekran, form ve mobil görünümü test ederiz.',
      pr5_t: 'Destek & Büyüme', pr5_p: 'Temeli bozmadan yeni modül ve ajanlar ekleriz.',
      cert_eyebrow: 'SERTİFİKALAR', cert_h2: 'Onaylı <em>yetkinlikler</em>',
      cert_sub: '12 kurs ve atölye tamamlama sertifikası. Büyütmek için belgeye tıklayın veya platform tarafından sağlanan doğrulama bağlantısını açın.',
      verify: 'Doğrula →', close_lb: 'Kapat ×',
      cta_h2: 'Aynı sistem — <em>işiniz için</em>',
      cta_p: 'Hızlı denetimle başlayın: taleplerin nerede kaybolduğunu ve ilk neleri otomatikleştirebileceğinizi gösterelim.',
    }
  };

  var state = {
    lang: localStorage.getItem('iva_pf_lang') || 'ru',
    theme: localStorage.getItem('iva_pf_theme') || 'dark',
    menuOpen: false
  };

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    var d = DICT[state.lang] || DICT.ru;
    var tl = document.getElementById('themeLabel');
    if (tl) tl.textContent = state.theme === 'dark' ? d.theme_light : d.theme_dark;
    var tb = document.getElementById('themeBtn');
    if (tb) {
      tb.setAttribute('aria-label', state.theme === 'dark' ? d.theme_to_light : d.theme_to_dark);
      tb.setAttribute('aria-pressed', state.theme === 'light' ? 'true' : 'false');
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', state.theme === 'dark' ? '#0c0c0c' : '#f6f3eb');
    try { localStorage.setItem('iva_pf_theme', state.theme); } catch (_) {}
  }

  function setMenuOpen(open, restoreFocus) {
    var btn = document.getElementById('menuBtn');
    var drawer = document.getElementById('mobileNav');
    if (!btn || !drawer) return;
    state.menuOpen = Boolean(open);
    drawer.hidden = !state.menuOpen;
    btn.setAttribute('aria-expanded', state.menuOpen ? 'true' : 'false');
    var d = DICT[state.lang] || DICT.ru;
    btn.setAttribute('aria-label', state.menuOpen ? d.menu_close : d.menu_open);
    if (!state.menuOpen && restoreFocus) btn.focus();
  }

  function renderCerts() {
    var list = document.getElementById('certificate-list');
    var data = window.IVA_CERTIFICATES || [];
    if (!list || !data.length) return;
    var d = DICT[state.lang] || DICT.ru;
    list.innerHTML = data.map(function (c) {
      var sub = (c.subtitle && c.subtitle[state.lang]) || '';
      var iss = (c.issuer && c.issuer[state.lang]) || '';
      var dt = (c.date && c.date[state.lang]) || '';
      var v = c.verificationUrl
        ? '<a class="cert-verify" href="' + c.verificationUrl + '" target="_blank" rel="noopener noreferrer">' + d.verify + '</a>'
        : '';
      return '<article class="cert-card">' +
        '<div class="rim-frame" data-lightbox="' + c.image + '" role="button" tabindex="0" aria-label="' + c.title + '">' +
          '<span class="rim-inner"><img src="' + c.image + '" alt="' + c.title + '" width="' + (c.width || 1280) + '" height="' + (c.height || 807) + '" loading="lazy"></span>' +
        '</div>' +
        '<div class="cert-meta"><h3>' + c.title + '</h3><p>' + [iss, sub, dt].filter(Boolean).join(' · ') + '</p>' + v + '</div>' +
      '</article>';
    }).join('');
    bindLightbox();
    bindRimTilt();
  }

  function applyLang(lang) {
    state.lang = DICT[lang] ? lang : 'ru';
    document.documentElement.setAttribute('lang', state.lang);
    try { localStorage.setItem('iva_pf_lang', state.lang); } catch (_) {}
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      var active = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    var d = DICT[state.lang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.dataset.i18n;
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var k = el.dataset.i18nHtml;
      if (d[k]) el.innerHTML = d[k];
    });
    var lbClose = document.getElementById('lbClose');
    if (lbClose) lbClose.textContent = d.close_lb;
    var menuBtn = document.getElementById('menuBtn');
    if (menuBtn) {
      menuBtn.setAttribute('aria-label', state.menuOpen ? d.menu_close : d.menu_open);
    }
    applyTheme();
    renderCerts();
  }

  function openLightbox(src, alt) {
    var lb = document.getElementById('lightbox');
    var img = document.getElementById('lbImg');
    if (!lb || !img) return;
    img.src = src;
    img.alt = alt || '';
    lb.hidden = false;
    var closeBtn = document.getElementById('lbClose');
    if (closeBtn) closeBtn.focus();
  }
  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (lb && !lb.hidden) lb.hidden = true;
  }
  function bindLightbox() {
    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      if (el.dataset.lbBound) return;
      el.dataset.lbBound = '1';
      function open() {
        var src = (state.theme === 'light' && el.dataset.lightboxLight) ? el.dataset.lightboxLight : el.dataset.lightbox;
        var innerImg = el.querySelector('img');
        openLightbox(src, innerImg ? innerImg.alt : el.getAttribute('aria-label') || '');
      }
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
  }

  function bindRimTilt() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.querySelectorAll('.rim-frame:not(.brand-rim)').forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        var py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
        var tiltY = (px - 0.5) * 14;
        var tiltX = (0.5 - py) * 12;
        card.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
        card.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
        card.classList.add('is-tilting');
      });
      function reset() {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
        card.classList.remove('is-tilting');
      }
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { applyLang(btn.dataset.lang); });
    });
    var tb = document.getElementById('themeBtn');
    if (tb) tb.addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
    });
    var menuBtn = document.getElementById('menuBtn');
    var mobileNav = document.getElementById('mobileNav');
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener('click', function () { setMenuOpen(!state.menuOpen, false); });
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenuOpen(false, false); });
      });
      document.addEventListener('click', function (e) {
        if (!state.menuOpen) return;
        if (mobileNav.contains(e.target) || menuBtn.contains(e.target)) return;
        var nav = document.querySelector('.nav');
        if (nav && nav.contains(e.target)) return;
        setMenuOpen(false, false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 1020 && state.menuOpen) setMenuOpen(false, false);
      });
    }
    var lb = document.getElementById('lightbox');
    if (lb) lb.addEventListener('click', function (e) { if (e.target === lb) closeLightbox(); });
    var lbc = document.getElementById('lbClose');
    if (lbc) lbc.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (lb && !lb.hidden) {
          closeLightbox();
        } else if (state.menuOpen) {
          setMenuOpen(false, true);
        }
      }
    });
    bindLightbox();
    bindRimTilt();
    applyLang(state.lang);
  });
})();
