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
      en:['The exchange landing page in motion.','Motion study of the Nexis visual language.','Market and asset discovery screens.','Market data and product details.','Portfolio and account surfaces.','Trading tools and information hierarchy.','A closer view of the trading workspace.','The exchange landing page layout.','A prototype recording of key screens.'],
      ru:['Анимация главного экрана биржи.','Движение визуальной системы Nexis.','Экраны обзора рынков и активов.','Рыночные данные и детали продукта.','Портфель и экраны аккаунта.','Торговые инструменты и иерархия данных.','Детали торгового рабочего пространства.','Структура главной страницы биржи.','Запись прототипа ключевых экранов.']
    }
  },
  cosmopet: {
    impact: [
      {value:'10%',en:'more repeat orders within 60 days',ru:'больше повторных заказов за 60 дней'}
    ],
    hero:{en:'A clearer shopping and account experience for pet owners.',ru:'Более понятный магазин и личный кабинет для владельцев питомцев.'},
    captions:{
      en:['Before and after: account structure and order visibility.','Order cards, statuses and key actions.','The redesigned mobile shopping experience.'],
      ru:['До и после: структура кабинета и видимость заказов.','Карточки заказов, статусы и основные действия.','Обновлённый мобильный сценарий покупки.']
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
      en:['The landing-page concept in motion.','The path to creating an agent.','Agent configuration and workflow screens.','Examples of sales, support and appointment scenarios.','A detailed view of the visual system.'],
      ru:['Анимация концепта лендинга.','Путь к созданию агента.','Настройка агента и его workflow.','Сценарии продаж, поддержки и записи.','Детали визуальной системы.']
    }
  },
  'game-interfaces': {
    hero:{en:'Two approaches to visual language in game UI.',ru:'Два подхода к визуальному языку игрового UI.'},
    captions:{
      en:['Mines: the main game screen.','Mines: icons and interface details.','Level Complete: the hand-drawn completion screen.','Level Complete: interface and illustration details.'],
      ru:['Mines: основной игровой экран.','Mines: иконки и детали интерфейса.','Level Complete: нарисованный вручную экран завершения уровня.','Level Complete: детали интерфейса и иллюстрации.']
    }
  },
  angazhement:{impact:[{value:'38% → 57%',en:'online-order share over six months',ru:'доля онлайн-заказов за 6 месяцев'}],hero:{en:'Furniture store structure and buying journey.',ru:'Структура мебельного магазина и путь к покупке.'},captions:{en:['Storefront layout, catalog and consultation paths.'],ru:['Структура магазина, каталог и пути к консультации.']}},
  starpay:{impact:[{value:'≈15%',en:'increase in app downloads',ru:'больше скачиваний приложения'},{value:'≈20%',en:'fewer login drop-offs',ru:'меньше прерываний при входе'}],hero:{en:'Payment-service website and login flow.',ru:'Сайт платёжного сервиса и сценарий входа.'},captions:{en:['Website overview and authentication flow.'],ru:['Обзор сайта и сценария авторизации.']}}

};

// Editorial maps of the screens shown in each case. These are not research findings.
const caseJourneys = {
  renovation:{kind:'property',en:['Find the project','Check stage and participants','Complete a survey or vote','See the next action'],ru:['Найти свой проект','Проверить этап и участников','Пройти опрос или голосование','Увидеть следующий шаг']},
  'ego-digital':{kind:'agency',en:['Understand the agency','Explore expertise','Read a client story','Send an enquiry'],ru:['Понять специализацию','Изучить услуги','Посмотреть историю клиента','Оставить запрос']},
  nexis:{kind:'exchange',en:['Explore the market','Open an asset','Review the portfolio','Move to trading'],ru:['Изучить рынок','Открыть актив','Проверить портфель','Перейти к торговле']},
  cosmopet:{kind:'shop',en:['Choose pet food','Open the account','Check an order','Repeat a purchase'],ru:['Выбрать корм','Открыть кабинет','Проверить заказ','Повторить покупку']},
  edchess:{kind:'chess',en:['Enter the game','Learn the basics','Start a match','Follow the board'],ru:['Зайти в игру','Освоить основы','Начать партию','Следить за доской']},
  nimfai:{kind:'agent',en:['Understand the platform','Try an agent','Create and configure','Explore use cases'],ru:['Понять платформу','Попробовать агента','Создать и настроить','Изучить сценарии']},
  'game-interfaces':{kind:'game',en:['Mines: game screen','Mines: visual system','Level Complete: reward moment','Level Complete: illustrated details'],ru:['Mines: игровой экран','Mines: визуальная система','Level Complete: момент награды','Level Complete: рисованные детали']},
  angazhement:{kind:'furniture',en:['Browse categories','Compare products','Request consultation','Place an order'],ru:['Открыть категории','Сравнить товары','Запросить консультацию','Оформить заказ']},
  starpay:{kind:'payment',en:['Meet the service','Explore the website','Open sign-in','Complete authorization'],ru:['Узнать о сервисе','Изучить сайт','Открыть вход','Пройти авторизацию']}
};

const caseMediaSlots = {
  renovation:[[0],[1,2],[3,4]], 'ego-digital':[[0],[1,2],[3,4,5]],
  nexis:[[0,1],[2,3,4],[5,6,7,8]], cosmopet:[[0],[1],[2]],
  edchess:[[0],[1],[]], nimfai:[[0],[1,2],[3,4]],
  'game-interfaces':[[0,1],[2,3],[]],
  angazhement:[[],[0],[]], starpay:[[],[0],[]]
};

// Editorial problem-to-solution pairs. They describe the shown design work, not measured impact.
const caseDecisions = {
  'ego-digital':{
    ru:[['Несколько направлений агентства сложно объяснить в одном первом экране.','Первый экран задаёт позиционирование, а структура страниц разводит услуги, экспертизу и истории клиентов.'],['Визуальный язык должен выдерживать и короткий анонс, и длинную историю проекта.','Я использовала повторяемые компоненты и анимационные сцены, которые поддерживают разную глубину контента.']],
    en:[['The agency has several capabilities that are difficult to explain on one first screen.','The opening establishes the positioning; the page structure separates services, expertise and client stories.'],['The visual language must work for both a short introduction and a long project story.','Reusable components and motion studies support different content depths.']]
  },
  nexis:{
    ru:[['На рынке много данных, но новичку нужен понятный вход к конкретному активу.','Обзор рынка ведёт к карточке актива, портфелю и торговому рабочему пространству.'],['Насыщенный терминал легко превратить в визуальный шум.','Тёмные поверхности группируют данные и инструменты, а лаймовый акцент выделяет главное действие и бренд.']],
    en:[['Market data is dense, while a new user needs a clear route to an asset.','The market overview leads into asset details, the portfolio and the trading workspace.'],['A trading workspace can easily become visual noise.','Dark surfaces group data and tools; the lime accent highlights primary actions and identity.']]
  },
  cosmopet:{
    ru:[['В кабинете сложно быстро понять, где заказ и что с ним можно сделать.','Заказы сгруппированы по статусам; карточка показывает состав, стоимость и доступное действие.'],['Покупателю приходится искать повторный заказ и детали доставки.','Навигация и действия «отследить», «оплатить» и «повторить» вынесены в заметные места.']],
    en:[['The account makes it hard to see where an order stands and what can be done next.','Orders are grouped by status; each card shows contents, total and available action.'],['Repeat purchase and delivery details take effort to find.','Navigation and the track, pay and reorder actions get clearer placement.']]
  },
  edchess:{
    ru:[['Новый игрок должен понять правила, не теряя желание начать партию.','Онбординг и вводное обучение постепенно подводят к первой игре.'],['Во время партии декоративные элементы могут отвлекать от доски.','Игровой экран сохраняет доску главным объектом и отделяет второстепенные действия.']],
    en:[['A new player needs to learn without losing the momentum to start a match.','Onboarding and introductory learning lead gradually into first play.'],['During a match, decoration can compete with the chessboard.','The game screen keeps the board primary and separates secondary actions.']]
  },
  nimfai:{
    ru:[['Голосовой AI-агент — абстрактный продукт, если показывать только список возможностей.','Лендинг ведёт от понятного сценария к пробе агента и шагам его создания.'],['Сценарии продаж, поддержки и записи различаются по задаче.','Каждый пример показывает конкретную работу агента, сохраняя общую логику настройки.']],
    en:[['A voice AI agent feels abstract when presented only as a feature list.','The landing page moves from a concrete use case to trying an agent and seeing setup steps.'],['Sales, support and appointments serve different jobs.','Each example shows a specific agent task within one shared setup logic.']]
  },
  'game-interfaces':{
    ru:[['Основной игровой экран и момент награды требуют разной визуальной иерархии.','Mines строится вокруг игрового поля и набора иконок; Level Complete — вокруг результата и следующего действия.']],
    en:[['Core play and a reward moment call for different visual hierarchies.','Mines centers the game surface and icon set; Level Complete centers the result and the next action.']]
  },
  angazhement:{
    ru:[['В мебельном каталоге выбор долгий, а переход от вдохновения к покупке не всегда очевиден.','Категории и карточки товаров связывают просмотр с заказом и консультацией.']],
    en:[['Furniture discovery takes time, and the move from inspiration to purchase can be unclear.','Categories and product cards connect browsing with ordering and consultation.']]
  },
  starpay:{
    ru:[['Посетителю нужно понять сервис до того, как он попадёт на экран входа.','Публичный сайт объясняет предложение, а сценарий авторизации продолжает путь без резкого разрыва.']],
    en:[['A visitor needs to understand the service before reaching sign-in.','The public website explains the offer, and authentication continues the journey without a sharp break.']]
  }
};

const caseGallerySelection={
  'ego-digital':[0,1,3,4], nexis:[0,2,4,6], cosmopet:[0,1,2], edchess:[0,1],
  nimfai:[0,1,2,3], 'game-interfaces':[0,1,2,3], angazhement:[0], starpay:[0]
};
