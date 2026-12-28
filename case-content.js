// Project-specific captions and outcome figures. Concept goals are labeled separately in the case view.
const caseExtras = {
  renovation: {
    impact: [],
    hero:{en:'Project cards make the renovation stage visible at a glance.',ru:'Карточки проектов показывают этап реновации с первого взгляда.'},
    captions:{
      en:['Project card system and progress states.','The main project workspace.','Information architecture for participants and project details.','Desktop screens for the renovation workflow.','Mobile views of the platform.'],
      ru:['Карточки проектов и состояния прогресса.','Основное рабочее пространство проекта.','Структура информации об участниках и деталях проекта.','Десктопные экраны процесса реновации.','Мобильные экраны платформы.']
    }
  },
  'ego-digital': {
    impact: [
      {value:'13%',en:'more qualified enquiries',ru:'больше целевых обращений'}
    ],
    hero:{en:'A visual system for an AI-driven digital agency.',ru:'Визуальная система для цифрового агентства с фокусом на AI.'},
    captions:{
      en:['Homepage motion study.','The agency vision page.','Motion study for the vision story.','A client story presented within the site.','A corporate website section and its visual components.','Website prototype recording.'],
      ru:['Анимационное исследование первого экрана.','Страница о видении агентства.','Анимация секции о видении.','Подача клиентской истории на сайте.','Секция корпоративного сайта и её компоненты.','Запись прототипа сайта.']
    }
  },
  nexis: {
    impact: [
      {value:'≈20%',en:'target reduction in market-discovery time',ru:'цель — быстрее находить активы'},
      {value:'≈15%',en:'target reduction in trading steps',ru:'цель — меньше шагов до сделки'}
    ],
    hero:{en:'The exchange landing page introduces the market and the product.',ru:'Главный экран биржи знакомит с рынком и продуктом.'},
    captions:{
      en:['The exchange landing page in motion.','Motion study of the Nexis visual language.','Market and asset discovery screens.','The closing screen that invites people to create an account.','Portfolio and account surfaces.','Market list with prices, daily change and charts.','A closer view of the trading workspace.','The exchange landing page layout.','A prototype recording of key screens.'],
      ru:['Анимация главного экрана биржи.','Движение визуальной системы Nexis.','Экраны обзора рынков и активов.','Финальный экран с приглашением создать аккаунт.','Портфель и экраны аккаунта.','Список рынков: цены, изменение за день и графики.','Детали торгового рабочего пространства.','Структура главной страницы биржи.','Запись прототипа ключевых экранов.']
    }
  },
  edchess: {
    impact:[{value:'75 000+',en:'registered wallets in the product',ru:'зарегистрированных кошельков в продукте'},{value:'≈18 000',en:'monthly active users',ru:'активных пользователей в месяц'}],
    hero:{en:'The visual identity for a chess game in Telegram.',ru:'Визуальная система шахматной игры в Telegram.'},
    captions:{
      en:['Game identity and visual direction.','Onboarding, learning and gameplay screens.'],
      ru:['Айдентика игры и визуальное направление.','Экраны онбординга, обучения и игры.']
    }
  },
  nimfai: {
    impact: [
      {value:'≈30%',en:'target reduction in first-agent setup time',ru:'цель — быстрее создать первого агента'},
      {value:'≈20%',en:'target increase in demo starts',ru:'цель — больше запусков демо'}
    ],
    hero:{en:'The landing page introduces voice AI agents and their workflows.',ru:'Лендинг знакомит с голосовыми AI-агентами и их сценариями.'},
    captions:{
      en:['The landing-page concept in motion.','The path to creating an agent.','The opening screen and visual identity.','Examples of sales, support and appointment scenarios.','A detailed view of the visual system.'],
      ru:['Анимация концепта лендинга.','Путь к созданию агента.','Главный экран и визуальный стиль.','Сценарии продаж, поддержки и записи.','Детали визуальной системы.']
    }
  },
  'game-interfaces': {
    hero:{en:'Two approaches to visual language in game UI.',ru:'Два подхода к визуальному языку игрового UI.'},
    captions:{
      en:['Mines: the main game screen.','Mines: icons and interface details.','Level Complete: the hand-drawn completion screen.','Level Complete: interface and illustration details.'],
      ru:['Mines: основной игровой экран.','Mines: иконки и детали интерфейса.','Level Complete: нарисованный вручную экран завершения уровня.','Level Complete: детали интерфейса и иллюстрации.']
    }
  },
  starpay:{impact:[{value:'≈15%',en:'increase in app downloads',ru:'больше скачиваний приложения'},{value:'≈20%',en:'fewer login drop-offs',ru:'меньше прерываний при входе'}],hero:{en:'Payment-service website and login flow.',ru:'Сайт платёжного сервиса и сценарий входа.'},captions:{en:['Website overview and authentication flow.'],ru:['Обзор сайта и сценария авторизации.']}}

};

// Screens shown on the page itself (indexes in `media`). Everything else is in the gallery.
const caseGallerySelection={
  'ego-digital':[0,1,2,3,4,5], nexis:[0,2,4,5,6,3], edchess:[0,1], nimfai:[0,1,2,3]
};
// Concepts say so on the page, so nobody takes the numbers on the screens for real ones.
const caseConceptNotes=['nexis','nimfai'];

// "All project media" gallery. By default it holds the main picture, the cover and every item from `media`.
// Listed here: cases with their own order, and duplicates to leave out.
// Item: [file, English caption, Russian caption, options]. Options: phone, y (part of a long page), poster (video).
const caseGalleryItems={
  renovation:[
    ['renovation-cover.png','Project cards make the renovation stage visible at a glance.','Карточки проектов показывают этап реновации с первого взгляда.'],
    ['project-search.mp4','Project search in motion.','Поиск проекта в движении.',{poster:'renovation-image-3.png'}],
    ['renovation/search-map.jpg','Address search with a map.','Поиск по адресу с картой.'],
    ['desktop-success.png','Desktop: draft, review and correction states.','Десктоп: черновик, проверка и возврат на исправление.'],
    ['renovation-image.png','Mobile: building details, participants and apartment check.','Мобильные экраны: данные дома, участники и проверка квартиры.'],
    ['search-address.png','Address suggestions while typing.','Подсказки при вводе адреса.',{phone:true}],
    ['mobile-search-results.png','Results: different actions for one address.','Результаты: разные действия для одного адреса.',{phone:true}],
    ['project-moderation.png','Project card under review.','Карточка проекта на модерации.',{phone:true}],
    ['mobile-my-projects.png','Cards in My projects.','Карточки в «Моих проектах».',{phone:true}],
    ['renovation/card-states.jpg','A card with one or several flats.','Карточка с одной или несколькими квартирами.'],
    ['project-roadmap.png','Roadmap: current and upcoming stages.','Дорожная карта: текущий и будущие этапы.',{phone:true}],
    ['renovation/join-steps.jpg','Joining a project step by step.','Присоединение к проекту по шагам.'],
    ['renovation-desktop-20261023.png','Desktop: steps for joining a project.','Десктоп: шаги присоединения к проекту.'],
    ['renovation-mobile-20261023.png','Mobile: steps for joining a project.','Мобильные экраны: шаги присоединения к проекту.'],
    ['company-find.png','Find an existing company.','Поиск существующей компании.',{phone:true}],
    ['company-create.png','Create a new company profile.','Создание профиля новой компании.',{phone:true}],
    ['renovation/tender.jpg','Lawyer registration and a won tender.','Регистрация юриста и выигранный тендер.'],
    ['renovation/phones.jpg','The offer after a tender and the list of residents.','Предложение после тендера и список жильцов.'],
    ['renovation/admin.jpg','Admin panel: residents, projects and flat details.','Админ-панель: жильцы, проекты и данные квартиры.'],
    ['renovation/research.jpg','What people said and the solutions for each role.','Что говорили участники и решения для каждой роли.'],
    ['renovation/roles.jpg','Four roles in one project.','Четыре роли в одном проекте.'],
    ['renovation/path.jpg','The path of a resident in six steps.','Путь жильца за шесть шагов.']
  ],
  'game-interfaces':[
    ['games/poker.webp','Poker: the game table.','Покер: игровой стол.'],
    ['games/mushroom-result.webp','Level result screen.','Экран результата уровня.'],
    ['games/dragon-bot.mp4','Dragon Bot: a clicker game for Telegram.','Dragon Bot: игра-кликер для Telegram.',{poster:'games/dragon-bot-poster.jpg'}],
    ['games/st-patrick-sale.webp','Holiday sale window.','Окно праздничной распродажи.'],
    ['games/bomb.png','Bomb: a game icon.','Бомба: игровая иконка.'],
    ['mines/cover.png','Mines: cover.','Mines: обложка.'],
    ['games/mushroom-gui-kit.webp','GUI kit for the level result screen.','GUI-кит к экрану результата уровня.'],
    ['games/chest.png','Treasure chest.','Сундук с сокровищами.'],
    ['level-complete/cover.png','Level Complete: cover.','Level Complete: обложка.'],
    ['mines/image-01.png','Mines: the main game screen.','Mines: основной игровой экран.'],
    ['mines/image-02.png','Mines: icons and interface details.','Mines: иконки и детали интерфейса.'],
    ['level-complete/image-01.png','Level Complete: the hand-drawn completion screen.','Level Complete: нарисованный вручную экран завершения уровня.'],
    ['level-complete/image-03.png','Level Complete: interface and illustration details.','Level Complete: детали интерфейса и иллюстрации.']
  ],
  banners:[
    ['banners/shipper-banners.jpg','Shipper: banners for different kinds of cargo.','Shipper: баннеры под разные виды грузов.'],
    ['banners/shipper-stories.jpg','Shipper: ads for stories.','Shipper: реклама для сторис.'],
    ['banners/game-bonuses.jpg','Gaming platform: bonuses for new players.','Игровая платформа: бонусы для новых игроков.'],
    ['banners/game-fast-24.jpg','Gaming platform: a daily tournament.','Игровая платформа: ежедневный турнир.'],
    ['banners/game-three-days.jpg','Gaming platform: a three-day tournament.','Игровая платформа: турнир на три дня.'],
    ['banners/game-friday.jpg','Gaming platform: a Friday tournament.','Игровая платформа: пятничный турнир.']
  ],
  carousels:[
    ['carousels/ai-decisions.jpg','My blog: five design decisions I never hand over to AI.','Мой блог: пять решений в дизайне, которые я не отдаю ИИ.'],
    ['carousels/tvoy-prime.jpg','Tvoy Prime: why girls choose this gym.','«Твой прайм»: почему девушки выбирают этот зал.'],
    ['carousels/dinner.jpg','An invitation to a dinner, written as a letter from the hostess.','Приглашение на ужин в виде письма от хозяйки.']
  ],
  presentations:[
    ['presentations/sabra-network.webp','Sabra Network: brand book.','Sabra Network: брендбук.'],
    ['presentations/migraine-tracker.webp','Migraine Tracker: product presentation for investors and doctors.','Migraine Tracker: презентация продукта для инвесторов и врачей.'],
    ['presentations/edchess.webp','EdChess: pitch deck.','EdChess: питч-дек.'],
    ['presentations/kav-ole.webp','Kav Ole: company presentation.','Kav Ole: презентация компании.'],
    ['presentations/dabbler.webp','Dabbler: pitch deck for a creator platform.','Dabbler: питч-дек платформы для авторов.']
  ]
};
const caseGalleryDuplicates=['nimfai-06-large.png'];

// Visual cases: a short line, then rows of pictures. Pictures of one row share the height.
// Picture: [file, English caption, Russian caption].
const caseStories={
  cosmopet:{
    hero:['cosmopet/hero.png','New product cards.','Новые карточки товаров.'],
    chapters:[
      {tab:{id:'case-account',en:'Account',ru:'Кабинет'},
       title:{en:'Orders are easy to read',ru:'Заказы читаются сразу'},
       text:{en:'Account sections moved to a side menu, orders are grouped by status. Paying, tracking and repeating an order are always in the same place.',ru:'Разделы кабинета вынесены в боковое меню, заказы сгруппированы по статусам. Оплатить, отследить и повторить заказ можно в одном и том же месте.'},
       rows:[
        [['cosmopet/before-after-20261023.png','Before, prototype and the final interface.','До, прототип и готовый интерфейс.']],
        [['cosmopet/orders-wireframe.jpg','Orders in the prototype.','Заказы в прототипе.'],['cosmopet/orders.jpg','Orders in the final interface.','Заказы в готовом интерфейсе.']]
       ]},
      {tab:{id:'case-promo',en:'Promo codes',ru:'Промокоды'},
       title:{en:'Promo codes and subscriptions',ru:'Промокоды и подписки'},
       text:{en:'A promo code is copied in one click, and the button confirms it. If a product is out of stock, a buyer can subscribe and get an email when it is back.',ru:'Промокод копируется в одно нажатие, и кнопка это подтверждает. Если товара нет, на него можно подписаться и получить письмо, когда он появится.'},
       rows:[
        [['cosmopet/promo.mp4','Copying a promo code.','Копирование промокода.',{poster:'cosmopet/promo-poster.jpg'}]],
        [['cosmopet/subscriptions.jpg','Subscriptions in the prototype.','Подписки в прототипе.']]
       ]},
      {tab:{id:'case-catalog',en:'Catalog',ru:'Каталог'},
       title:{en:'From the catalog to the cart',ru:'От каталога до корзины'},
       text:{en:'Pack size and price are chosen right on the product card. On a phone, filters open on a separate screen, and the total stays in view in the cart.',ru:'Вес упаковки и цена видны прямо на карточке товара. На телефоне фильтры открываются отдельным экраном, а сумма в корзине всегда на виду.'},
       rows:[
        [['cosmopet/catalog.webp','Catalog: sections, filters and product cards.','Каталог: разделы, фильтры и карточки товаров.'],['cosmopet/filter.jpg','Filters on a phone.','Фильтры на телефоне.'],['cosmopet/cart.jpg','Cart on a phone.','Корзина на телефоне.']],
        [['cosmopet/cards-extra.png','Product card: before and after.','Карточка товара: до и после.']]
       ]},
      {tab:{id:'case-mobile',en:'Mobile',ru:'На телефоне'},
       title:{en:'Pets, reviews and checkout',ru:'Питомцы, отзывы и оформление'},
       text:{en:'Each pet has its own profile: breed, age, weight and activity. Reviews show their status, and the cart keeps unavailable products separate.',ru:'У каждого питомца свой профиль: порода, возраст, вес и активность. У отзывов виден статус, а в корзине товары не в наличии стоят отдельно.'},
       rows:[
        [['cosmopet/pets.jpg','Pets in the profile.','Питомцы в профиле.'],['cosmopet/pet-form.jpg','Pet details.','Анкета питомца.'],['cosmopet/reviews.jpg','Reviews and their statuses.','Отзывы и их статусы.'],['cosmopet/cart-total.jpg','Unavailable products, promo code and total.','Товары не в наличии, промокод и сумма.']],
        [['cosmopet/mobile-screens.png','Account, orders, delivery and subscriptions on a phone.','Кабинет, заказы, доставка и подписки на телефоне.']]
       ]}
    ]
  },
  angazhement:{
    hero:['angazhement/sofas.mp4','Hover the plus: the sofa card opens right on the photo.','Наводим на плюс: карточка дивана открывается прямо на фотографии.',{poster:'angazhement/sofas-poster.jpg'}],
    full:['angazhement-preview.png','The whole prototype, scroll down.','Прототип целиком, листайте вниз.'],
    fullTitle:{en:'The whole prototype',ru:'Прототип целиком'},
    chapters:[
      {tab:{id:'case-structure',en:'Structure',ru:'Структура'},
       title:{en:'Structure first, visuals later',ru:'Сначала структура, потом визуал'},
       text:{en:'A gray prototype shows the logic of the page: what a buyer sees first and where they go next. Search, categories and the cart are on the first screen.',ru:'Серый прототип показывает логику страницы: что покупатель видит первым и куда идёт дальше. Поиск, категории и корзина стоят на первом экране.'},
       rows:[
        [['angazhement/first-screen.jpg','First screen: search, categories, offer and cart.','Первый экран: поиск, категории, акция и корзина.']],
        [['angazhement/cards.jpg','Product cards: on hover, the dimensions and a link to details appear.','Карточки товаров: при наведении видны размеры и переход к описанию.']]
       ]},
      {tab:{id:'case-choice',en:'Choosing',ru:'Выбор'},
       title:{en:'From a photo to the product',ru:'От фотографии к товару'},
       text:{en:'Sofas are shown in real homes. A plus on the photo opens a card: add to cart or to favorites without leaving the page.',ru:'Диваны показаны в настоящих квартирах. Плюс на фото открывает карточку: можно добавить в корзину или в избранное, не уходя со страницы.'},
       rows:[
        [['angazhement/photos-wireframe.jpg','The block in the prototype.','Блок в прототипе.'],['angazhement/photos-interface.jpg','The same block in the interface.','Тот же блок в интерфейсе.']]
       ]},
      {tab:{id:'case-help',en:'Consultation',ru:'Консультация'},
       title:{en:'Help is always close',ru:'Помощь всегда рядом'},
       text:{en:'For those who are not ready to order on their own: a free consultation and a short call request form.',ru:'Для тех, кто не готов заказать сам: бесплатная консультация и короткая форма обратного звонка.'},
       rows:[
        [['angazhement/consultation.jpg','Free consultation, right after the categories.','Бесплатная консультация сразу после категорий.']],
        [['angazhement/call-form.jpg','Call request: four fields and a choice of how to get in touch.','Заявка на звонок: четыре поля, способ связи можно выбрать.']]
       ]}
    ]
  },
  starpay:{
    hero:['starpay/business.mp4','The pages for business in motion.','Страницы для бизнеса в движении.',{poster:'starpay/business-poster.jpg'}],
    full:['starpay-preview.png','The whole home page, scroll down.','Главная страница целиком, листайте вниз.'],
    fullTitle:{en:'The whole home page',ru:'Главная страница целиком'},
    chapters:[
      {tab:{id:'case-business',en:'For business',ru:'Для бизнеса'},
       title:{en:'Pages for business',ru:'Страницы для бизнеса'},
       text:{en:'On-Ramp and Off-Ramp: a partner adds buying and selling crypto to their own app. The code, the widget and the dashboard are shown right on the page.',ru:'On-Ramp и Off-Ramp: партнёр встраивает покупку и продажу криптовалюты в своё приложение. Код, виджет и дашборд показаны прямо на странице.'},
       rows:[
        [['starpay/on-ramp.jpg','On-Ramp: choosing a provider and paying.','On-Ramp: выбор сервиса и оплата.'],['starpay/sold.jpg','Off-Ramp: the sale is confirmed.','Off-Ramp: продажа подтверждена.']],
        [['starpay/widget.jpg','The widget is shown next to its code.','Виджет показан рядом с его кодом.'],['starpay/dashboard.jpg','Partner dashboard and fraud protection.','Дашборд партнёра и защита от мошенничества.']],
        [['starpay/features.jpg','Wallet, revenue sharing and supported platforms.','Кошелёк, доля дохода и поддерживаемые платформы.'],['starpay/payouts.jpg','Dashboard and payout methods.','Дашборд и способы выплат.']]
       ]},
      {tab:{id:'case-sign-in',en:'Sign-in',ru:'Вход'},
       title:{en:'Sign-in and identity check',ru:'Вход и проверка личности'},
       text:{en:'One question per screen: email, country, personal details, document.',ru:'На каждом экране один вопрос: почта, страна, личные данные, документ.'},
       rows:[
        [['starpay/sign-in.mp4','From sign-in to a connected wallet.','От входа до подключённого кошелька.',{poster:'starpay/sign-in-poster.jpg'}]],
        [['starpay/sign-in.jpg','Sign-in by email, Apple or Google.','Вход по почте, через Apple или Google.'],['starpay/personal.jpg','Personal details.','Личные данные.'],['starpay/nationality.jpg','Country list with search.','Список стран с поиском.'],['starpay/verify.jpg','What is needed for the identity check.','Что понадобится для проверки личности.']]
       ]},
      {tab:{id:'case-wallet',en:'Wallet',ru:'Кошелёк'},
       title:{en:'Connecting a wallet',ru:'Подключение кошелька'},
       text:{en:'A list of wallets, help for newcomers and a clear way out if the connection fails.',ru:'Список кошельков, подсказка для новичков и понятный выход, если подключиться не удалось.'},
       rows:[
        [['starpay/wallets.jpg','Choosing a wallet.','Выбор кошелька.'],['starpay/what-is-wallet.jpg','What a wallet is, in simple words.','Что такое кошелёк, простыми словами.'],['starpay/declined.jpg','Connection declined: try again.','Подключение отклонено: можно повторить.'],['starpay/connected.jpg','The wallet is connected.','Кошелёк подключён.']]
       ]}
    ]
  },
  dawgz:{
    hero:['dawgz/cover-park.webp','Profile cover with the logo and the mascot.','Обложка профиля с логотипом и маскотом.'],
    chapters:[
      {title:{en:'Website',ru:'Сайт'},
       text:{en:'Buying a token, connecting a wallet, step-by-step help and a roadmap, on desktop and mobile.',ru:'Покупка токена, подключение кошелька, пошаговая помощь и дорожная карта, на компьютере и телефоне.'},
       rows:[
        [['dawgz/site-desktop.mp4','Website on desktop.','Сайт на компьютере.',{poster:'dawgz/site-cover.jpg'}]],
        [['dawgz/site-mobile.mp4','Website on a phone.','Сайт на телефоне.',{poster:'dawgz/site-mobile-poster.jpg'}],['dawgz/site-confirm.webp','A warning before buying with BNB.','Предупреждение перед покупкой за BNB.']]
       ]},
      {title:{en:'Social media',ru:'Соцсети'},
       text:{en:'Post templates, profile covers and avatars.',ru:'Шаблоны постов, обложки профиля и аватары.'},
       rows:[
        [['dawgz/post-buy.webp','Post: buy the token.','Пост: покупка токена.'],['dawgz/post-before-after.webp','Meme post: before and after.','Мем-пост: до и после.']],
        [['dawgz/post-launch.webp','Post: token launch.','Пост: запуск токена.'],['dawgz/post-launchpool.webp','Post: one day left in the launchpool.','Пост: остался один день лаунчпула.']],
        [['dawgz/cover-sky.png','Cover: sky.','Обложка: небо.']],
        [['dawgz/cover-sunset.webp','Cover: sunset.','Обложка: закат.'],['dawgz/cover-city.webp','Cover: evening city.','Обложка: вечерний город.']],
        [['dawgz/avatar-dog-light.png','Avatar with the mascot, light.','Аватар с маскотом, светлый.'],['dawgz/avatar-dog-dark.png','Avatar with the mascot, dark.','Аватар с маскотом, тёмный.'],['dawgz/avatar-logo-light.png','Avatar with the logo, light.','Аватар с логотипом, светлый.'],['dawgz/avatar-logo-dark.png','Avatar with the logo, dark.','Аватар с логотипом, тёмный.']]
       ]}
    ]
  },
  'motion-portfolio':{
    hero:['motion-portfolio/walkthrough.mp4','The whole website in motion.','Весь сайт в движении.',{poster:'motion-portfolio/walkthrough-poster.jpg'}],
    full:['motion-portfolio/cv-full.jpg','The whole CV page, scroll down.','Вся страница CV, листайте вниз.'],
    fullTitle:{en:'The whole CV page',ru:'CV целиком'},
    chapters:[
      {title:{en:'The head eats toys',ru:'Голова ест игрушки'},
       text:{en:'Drag a toy to the mouth or just scroll. After the last one, the camera flies through the mouth to the works.',ru:'Игрушку можно донести до рта или просто листать. После последней камера влетает в рот, и открываются работы.'},
       rows:[
        [['motion-portfolio/home.jpg','The first screen: a head in the sky and 14 toys around it.','Первый экран: голова в небе и 14 игрушек вокруг.']],
        [['motion-portfolio/wink.jpg','The head winks when you point at it.','Голова подмигивает, когда на неё наводят курсор.'],['motion-portfolio/brow.jpg','Click the head and it raises an eyebrow.','От нажатия голова поднимает бровь.']],
        [['motion-portfolio/eating.jpg','A toy is carried to the mouth.','Игрушку несут ко рту.'],['motion-portfolio/feast.jpg','The head eats by itself while you scroll.','При прокрутке голова ест сама.']],
        [['motion-portfolio/flight.jpg','The flight through the mouth to the next page.','Пролёт через рот на следующую страницу.'],['motion-portfolio/tongue.jpg','The head sticks out its tongue and returns the toys.','Голова высовывает язык и возвращает игрушки.']],
        [['motion-portfolio/buttons.jpg','Glass buttons and Watch CV with eyes.','Стеклянные кнопки и «Watch CV» с глазками.'],['motion-portfolio/reel.jpg','The show reel banner.','Баннер шоурила.']]
       ]},
      {title:{en:'CV',ru:'CV'},
       text:{en:'The toys from the first screen continue inside the CV.',ru:'Игрушки с первого экрана продолжаются и внутри CV.'},
       rows:[
        [['motion-portfolio/about.jpg','About the designer.','О дизайнере.'],['motion-portfolio/experience.jpg','Experience.','Опыт.']],
        [['motion-portfolio/skills.jpg','Skills and tools.','Навыки и программы.'],['motion-portfolio/contact.jpg','Education, languages and contacts.','Образование, языки и контакты.']]
       ]},
      {title:{en:'On the phone',ru:'На телефоне'},
       text:{en:'The same scene and game, laid out for a narrow screen.',ru:'Та же сцена и игра, собранные под узкий экран.'},
       rows:[
        [['motion-portfolio/phone-home.jpg','First screen on the phone.','Первый экран на телефоне.'],['motion-portfolio/phone-eating.jpg','The head eats toys on the phone.','Голова ест игрушки на телефоне.'],['motion-portfolio/phone-feast.jpg','The next toy flies to the mouth.','Следующая игрушка летит ко рту.'],['motion-portfolio/phone-about.jpg','About the designer, on the phone.','О дизайнере на телефоне.']],
        [['motion-portfolio/phone-experience.jpg','Experience on the phone.','Опыт на телефоне.'],['motion-portfolio/phone-skills.jpg','Skills on the phone.','Навыки на телефоне.'],['motion-portfolio/phone-tools.jpg','Tools on the phone.','Программы на телефоне.'],['motion-portfolio/phone-contact.jpg','Languages and contacts on the phone.','Языки и контакты на телефоне.']]
       ]}
    ]
  },
  kibertronik:{
    full:['kibertronik/after-full.jpg','The whole new home page, scroll down.','Вся новая главная, листайте вниз.'],
    fullTitle:{en:'The whole new home page',ru:'Новая главная целиком'},
    chapters:[
      {tab:{id:'case-before',en:'Before',ru:'До'},
       title:{en:'Before the redesign',ru:'До редизайна'},
       text:{en:'The club’s old website: home page, photos of lessons and a course page.',ru:'Старый сайт клуба: главная, фотографии занятий и страница курса.'},
       rows:[
        [['kibertronik/before-home.jpg','Before: home page.','До: главная страница.']],
        [['kibertronik/before-lessons.jpg','Before: photos of lessons and sign-up.','До: фотографии занятий и запись.'],['kibertronik/before-course.jpg','Before: course page.','До: страница курса.']]
       ]},
      {tab:{id:'case-after',en:'After',ru:'После'},
       title:{en:'After the redesign',ru:'После редизайна'},
       text:{en:'The rabbit robot is a character made with AI. Its eyes follow the cursor. Click a video to pause it.',ru:'Кролик-робот — персонаж, созданный с помощью ИИ. Его глаза следят за курсором. Нажмите на видео, чтобы поставить на паузу.'},
       rows:[
        [['kibertronik/after-home.jpg','After: the first screen of the new website.','После: первый экран нового сайта.']],
        [['kibertronik/after-directions.jpg','After: what the club teaches.','После: направления обучения.'],['kibertronik/after-programs.jpg','After: programs, filtered by the child’s age.','После: программы с выбором по возрасту ребёнка.']],
        [['kibertronik/after-wins.jpg','After: the club’s wins.','После: победы клуба.'],['kibertronik/after-why.jpg','After: why parents choose the club.','После: почему выбирают клуб.']],
        [['kibertronik/after-home.mp4','After: the home page in motion.','После: главная страница в движении.',{poster:'kibertronik/after-home-poster.jpg'}]]
       ]},
      {title:{en:'Courses and sign-up',ru:'Курсы и запись'},
       text:{en:'Age, length and price are visible right away, and sign-up opens on top of the page.',ru:'Возраст, длительность и цена видны сразу, а запись открывается поверх страницы.'},
       rows:[
        [['kibertronik/after-courses.mp4','After: choosing a course and signing up.','После: выбор курса и запись.',{poster:'kibertronik/after-courses-poster.jpg'}]],
        [['kibertronik/after-course.jpg','After: course page.','После: страница курса.'],['kibertronik/after-leisure.jpg','After: events and parties.','После: праздники и досуг.']]
       ]},
      {title:{en:'On the phone',ru:'На телефоне'},
       text:{en:'The call and sign-up buttons stay at hand while you scroll.',ru:'Кнопки «Позвонить» и «Записаться» остаются под рукой при прокрутке.'},
       rows:[[['kibertronik/after-phone-home.jpg','After: first screen on the phone.','После: первый экран на телефоне.'],['kibertronik/after-phone-directions.jpg','After: what the club teaches, on the phone.','После: направления обучения на телефоне.'],['kibertronik/after-phone-programs.jpg','After: programs on the phone.','После: программы на телефоне.'],['kibertronik/after-phone-signup.jpg','After: sign-up form on the phone.','После: форма записи на телефоне.']]]}
    ]
  },
  'gold-bond':{
    chapters:[
      {title:{en:'Container and plane',ru:'Контейнер и самолёт'},
       text:{en:'A light version: the branded container shows at once what the company does.',ru:'Светлый вариант: фирменный контейнер сразу показывает, чем занимается компания.'},
       rows:[[['gold-bond/container.webp','Concept with a branded container and a plane.','Концепция с фирменным контейнером и самолётом.']]]},
      {title:{en:'Port at night',ru:'Ночной порт'},
       text:{en:'A dark version: a large photo of a ship and an orange accent on search.',ru:'Тёмный вариант: крупное фото корабля и оранжевый акцент на поиске.'},
       rows:[[['gold-bond/port.webp','Concept with a container ship in a night port.','Концепция с контейнеровозом в ночном порту.']]]},
      {title:{en:'Open sky',ru:'Открытое небо'},
       text:{en:'An airy version: everything is centered and cargo search is on the first screen.',ru:'Воздушный вариант: всё по центру, поиск груза прямо на первом экране.'},
       rows:[[['gold-bond/sky.webp','Concept with the sky and a paper plane.','Концепция с небом и бумажным самолётиком.']]]}
    ]
  },
  tapcity:{
    hero:['tapcity/overview.jpg','The player journey: from the first hint to collecting income.','Путь игрока: от первой подсказки до сбора дохода.'],
    chapters:[
      {title:{en:'How it plays',ru:'Как проходит игра'},
       text:{en:'Three key scenarios in motion. Click a video to pause it.',ru:'Три главных сценария в движении. Нажмите на видео, чтобы поставить на паузу.'},
       steps:[
        ['tapcity/first-build.mp4','First building: hint, buying a block, building and upgrading.','Первая постройка: подсказка, покупка участка, здание и его улучшение.',{poster:'tapcity/first-build-poster.jpg'},{en:['First building','A hint, buying a block, building and upgrading.'],ru:['Первая постройка','Подсказка, покупка участка, здание и его улучшение.']}],
        ['tapcity/building.mp4','Choosing a building: prices, limits, friend invites and the not-enough-coins message.','Выбор здания: цены, лимиты, приглашение друзей и сообщение, что монет не хватает.',{poster:'tapcity/building-poster.jpg'},{en:['Choosing a building','Prices, limits, unlocking through friends and a lack of coins.'],ru:['Выбор здания','Цены, лимиты, открытие через друзей и нехватка монет.']}],
        ['tapcity/city-pass.mp4','City Pass: season levels and rewards.','City Pass: уровни сезона и награды.',{poster:'tapcity/city-pass-poster.jpg'},{en:['City Pass','Season levels with free and locked rewards.'],ru:['City Pass','Уровни сезона с бесплатными и закрытыми наградами.']}]
       ]}
    ]
  },
  'sabra-network':{
    hero:['sabra/cover.jpg','The first screen of the brand book.','Первый экран брендбука.'],
    full:['sabra/brandbook-full.jpg','The whole brand book, scroll down.','Весь брендбук, листайте вниз.'],
    fullTitle:{en:'The whole brand book',ru:'Брендбук целиком'},
    chapters:[
      {title:{en:'One mark, three meanings',ru:'Один знак, три смысла'},
       text:{en:'Sabra is the prickly pear: tough outside, soft inside. The mark combines the Hebrew letter צ, the initials S and N, and an arrow of growth.',ru:'Сабра это плод опунции: колючий снаружи и мягкий внутри. В знаке читаются буква צ, инициалы S и N и стрелка роста.'},
       rows:[
        [['sabra/logo-meaning.jpg','How the mark is built from three ideas.','Как знак складывается из трёх идей.']],
        [['sabra/logo-cactus.jpg','The mark and the prickly pear.','Знак и опунция.'],['sabra/construction.jpg','Versions, construction and clear space.','Версии, построение и охранное поле.']]
       ]},
      {title:{en:'Colors, type and rules',ru:'Цвета, шрифты и правила'},
       text:{en:'Blue stands for technology and trust, lavender makes the mark softer.',ru:'Синий говорит о технологичности и доверии, лавандовый делает знак мягче.'},
       rows:[
        [['sabra/colors.jpg','Brand palette.','Палитра бренда.'],['sabra/fonts.jpg','Typefaces: Onest and Google Sans.','Шрифты: Onest и Google Sans.']],
        [['sabra/misuse.jpg','How the logo must not be used.','Как нельзя использовать логотип.'],['sabra/icon.jpg','App icon.','Иконка приложения.']]
       ]},
      {title:{en:'On real things',ru:'На вещах'},
       text:{en:'Merch, business cards and everything for events.',ru:'Мерч, визитки и всё для мероприятий.'},
       rows:[
        [['sabra/bag.jpg','Bag.','Сумка.']],
        [['sabra/cap.jpg','Cap.','Кепка.'],['sabra/keychain.jpg','Key ring.','Брелок.'],['sabra/label.jpg','Fabric label.','Тканевая бирка.']],
        [['sabra/wristbands.jpg','Event wristbands with brand phrases.','Браслеты для мероприятий с фразами бренда.']],
        [['sabra/badge.jpg','Speaker badge.','Бейдж спикера.'],['sabra/notepad.jpg','Note block.','Блок для записей.']],
        [['sabra/cards.jpg','Business cards.','Визитки.']],
        [['sabra/tshirts.jpg','T-shirts.','Футболки.'],['sabra/welcome.jpg','Invitation to join.','Приглашение присоединиться.']]
       ]},
      {title:{en:'On screens',ru:'На экранах'},
       text:{en:'The app, an expert profile and member statuses.',ru:'Приложение, профиль специалиста и статусы участников.'},
       rows:[
        [['sabra/phone.jpg','Catalog of experts.','Каталог специалистов.'],['sabra/app.jpg','The icon on a phone.','Иконка на телефоне.']],
        [['sabra/profile.jpg','Expert profile on the website.','Профиль специалиста на сайте.']],
        [['sabra/statuses.jpg','Member statuses.','Статусы участников.']]
       ]},
      {title:{en:'In communication',ru:'В коммуникации'},
       text:{en:'Posters, banners and a conference stage in one style.',ru:'Афиши, баннеры и сцена конференции в одном стиле.'},
       rows:[
        [['sabra/stage.jpg','Conference stage.','Сцена конференции.']],
        [['sabra/poster.jpg','Social media post.','Пост для соцсетей.'],['sabra/connect-lunch.jpg','Poster for Connect Lunch.','Афиша Connect Lunch.']],
        [['sabra/banner.jpg','Banner.','Баннер.']],
        [['sabra/people.jpg','Key visual with expert cards.','Ключевой образ с карточками специалистов.']]
       ]}
    ]
  }
};
