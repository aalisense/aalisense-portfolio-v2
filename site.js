const A = 'assets/';
const projects = [
  {
    slug:'renovation', title:'Real Estate Platform', year:'2024–2025', category:'Product design / B2B2C', cover:'renovation-cover.png', hero:'renovation-cover.png', tags:['UX/UI','Real estate','Web app'],
    en:{intro:'B2B2C renovation platform with distinct paths for residents, developers and lawyers.',about:'A platform for managing residential renovation projects. Each project involves residents, lawyers and developers. They follow different processes and need different views of the same project.',focus:'I conducted interviews with stakeholders and developers, then designed a structure that makes each role’s next step and project status easier to understand.',outcomes:['A visual project-card system makes the current stage easier to read.','A simpler wizard reduces steps in surveys and voting.','Information is organized into cards to make the process more transparent.'],note:'The portfolio shows a curated selection of screens from the wider design set.'},
    ru:{intro:'B2B2C-платформа реновации с отдельными сценариями для жильцов, девелоперов и юристов.',about:'Платформа для управления проектами реновации жилых домов . В каждом проекте участвуют жильцы, юристы и застройщики. У них разные задачи и разные взгляды на один и тот же процесс.',focus:'Я провела интервью со стейкхолдерами и разработчиками, а затем спроектировала структуру, в которой каждой роли понятен текущий этап и следующий шаг.',outcomes:['Визуальная система карточек помогает быстро считывать этап проекта.','Упрощённый визард сокращает действия в опросах и голосованиях.','Информация сгруппирована в карточки для большей прозрачности процесса.'],note:'В портфолио показана небольшая подборка экранов из общей системы.'},
    media:[['image','renovation-image-3.png'],['image','renovation-image.png'],['image','renovation-desktop-20261023.png'],['image','renovation-mobile-20261023.png']]
  },
  {
    slug:'ego-digital', title:'EGO Digital', year:'2026', category:'Website / Brand', cover:'ego-new-cover.png', hero:'ego-hero-20261023.png', tags:['UX/UI','Website','Motion'], link:'https://ego-digital.com/',
    en:{intro:'A digital presence that connects AI expertise with clear service stories.',about:'EGO Digital is a digital agency helping businesses bring AI into products and operations. My role was UX/UI design for its corporate website: translating the agency’s positioning into a visual system, service-page structure and a way to present client stories.',focus:'Shape a confident digital presence that connects enterprise expertise, clear service propositions and engaging client stories.',outcomes:['A homepage built around clear positioning and a distinctive gold visual language.','A site structure for services, expertise and client stories.','Visual components prepared for animation.'],note:'Selected website screens and motion explorations.'},
    ru:{intro:'Цифровой образ агентства, соединяющий AI-экспертизу и понятные истории услуг.',about:'EGO Digital — цифровое агентство, которое помогает компаниям внедрять AI в продукты и процессы. Моя роль — UX/UI-дизайн корпоративного сайта: визуальная система, структура страниц услуг и подача клиентских кейсов.',focus:'Собрать убедительный цифровой образ агентства, соединяющий корпоративную экспертизу, понятные предложения и выразительные истории проектов.',outcomes:['Главная страница с ясным позиционированием и акцентной золотой графикой.','Структура для представления услуг, экспертизы и клиентских историй.','Визуальные компоненты подготовлены для анимации.'],note:'Выбранные экраны сайта и анимационные исследования.'},
    media:[['video','ego-video-1-20261023.mp4','ego-new-cover.png'],['image','ego-vision-20261023.png'],['video','ego-video-2-20261023.mp4','ego-vision-20261023.png'],['image','ego-mahu-20261023.png'],['image','ego-section-20261023.png'],['video','ego-video-3-20261023.mp4','ego-section-20261023.png']]
  },
  {
    slug:'nexis', card:'cards/nexis.jpg', title:'Nexis', year:'2026', category:'FinTech / Concept', cover:'nexis-cover-card.png', hero:'nexis-cover-hero.png', tags:['UX/UI','FinTech','Motion'],
    en:{intro:'A crypto exchange concept from market discovery to a trading workspace.',about:'Nexis is a crypto exchange interface concept for web and mobile. The materials map a path from market and asset discovery to a portfolio view and a detailed trading workspace.',focus:'A vivid lime accent anchors the brand and campaign screens, while dark surfaces organize dense market information and trading tools.',outcomes:['Homepage and platform introduction.','Market overview, prices and asset cards.','Mobile portfolio and a spot trading workspace.'],note:'This is a concept and demo. Prices and balances shown in the screens are illustrative.'},
    ru:{intro:'Концепт криптобиржи: от знакомства с рынком до торгового рабочего пространства.',about:'Nexis — концепт интерфейса криптовалютной биржи для веба и мобильных экранов. Материалы показывают путь от обзора рынков и активов до портфеля и торгового интерфейса.',focus:'Яркий лаймовый акцент выделяет бренд и маркетинговые экраны; тёмные поверхности структурируют насыщенные рыночные данные и инструменты.',outcomes:['Главная страница и знакомство с платформой.','Обзор рынков, цены и карточки активов.','Мобильный портфель и рабочее место для спотовой торговли.'],note:'Это концепт и демо. Цены и балансы на экранах иллюстративны.'},
    media:[['video','nexis-home-screen.m4v','nexis-01.png'],['video','nexis-motion.m4v','nexis-cover-card.png'],['image','nexis-02.png'],['image','nexis-03.png'],['image','nexis-04.png'],['image','nexis-05.png'],['image','nexis-trading-demo.png'],['image','nexis-01.png'],['video','nexis-video.mp4','nexis-cover-card.png']]
  },
  {
    slug:'cosmopet', title:'Cosmopet', year:'2026', category:'Ecommerce / UX', cover:'cosmopet/new-cover.png', hero:'cosmopet/hero.png', tags:['UX/UI','Ecommerce','Design system'], link:'https://cosmopet.ru/',
    en:{intro:'A redesign concept for a pet supplies store: account, orders, catalog and pet profiles.'},
    ru:{intro:'Концепт редизайна магазина товаров для питомцев: кабинет, заказы, каталог и профили питомцев.'},
    media:[['image','cosmopet/before-after-20261023.png'],['image','cosmopet/catalog.webp'],['image','cosmopet/cards-extra.png'],['image','cosmopet/mobile-screens.png']]
  },
  {
    slug:'edchess', title:'EdChess', year:'2024', category:'Game / Telegram', cover:'edchess/cover-study.png', hero:'edchess/cover-study.png', tags:['Game UI','Telegram Mini App'], link:'https://t.me/edchess', linkLabel:{en:'Open in Telegram ↗',ru:'Открыть в Telegram ↗'},
    en:{intro:'A mobile chess game that makes getting started approachable.',about:'EdChess is a mobile chess game in Telegram. I worked on UX/UI design within the Roobinium team, shaping onboarding and gameplay screens.',focus:'Make learning and first play approachable while keeping the chessboard clear during play.',outcomes:['Onboarding and introductory learning.','Chessboard and gameplay interface.'],note:'The original portfolio cites 31,395 monthly users on the Telegram page, 22 Oct 2026.'},
    ru:{intro:'Мобильные шахматы с понятным входом в обучение и игру.',about:'EdChess — мобильная шахматная игра в Telegram. Я работала над UX/UI в команде Roobinium, проектируя онбординг и игровые экраны.',focus:'Помочь начать играть и учиться, сохранив ясность шахматной доски во время игры.',outcomes:['Онбординг и вводное обучение.','Шахматная доска и игровой интерфейс.'],note:'В исходном портфолио указаны 31 395 пользователей в месяц по странице Telegram на 22 октября 2026 года.'},
    media:[['image','edchess/neon.png'],['image','edchess/screens.png']]
  },
  {
    slug:'nimfai', card:'cards/nimfai.jpg', title:'NimfAI', year:'2026', category:'AI / Website concept', cover:'nimfai/cover.png', hero:'nimfai-cover-large.png', tags:['UX/UI','AI','Website'],
    en:{intro:'Introducing a voice AI platform through a clear agent-creation journey.',about:'NimfAI is a landing page concept for a platform of voice AI agents. The page introduces agent creation and presents workflows for sales, support and appointment scenarios.',focus:'Show the platform through a clear path: try an agent, create one and see how its workflow is configured.',outcomes:['Sales: initial conversation and request qualification.','Support: responses to common questions.','Appointments: gathering details and selecting a time.'],note:'NimfAI is presented as a concept.'},
    ru:{intro:'Платформа голосовых AI-агентов с понятным сценарием создания агента.',about:'NimfAI — концепт лендинга платформы голосовых AI-агентов. Страница знакомит с созданием агента и показывает сценарии продаж, поддержки и записи.',focus:'Показать ценность платформы через понятный путь: попробовать агента, создать своего и увидеть, как он настраивается.',outcomes:['Продажи: первичный диалог и квалификация запроса.','Поддержка: ответы на типовые вопросы.','Запись: сбор деталей и выбор времени.'],note:'NimfAI представлен как концепт.'},
    media:[['video','nimfai/nimfai-video.mp4','nimfai/cover.png'],['image','nimfai/03.png'],['image','nimfai/05.png'],['image','nimfai/06.png'],['image','nimfai-06-large.png']]
  },
  {
    slug:'dawgz', card:'cards/dawgz.jpg', title:'Dawgz AI', year:'2024', category:'Website and social media', cover:'dawgz/site-cover.jpg', hero:'dawgz/cover-park.webp', tags:['Web & Content','Web3','Social media'],
    en:{intro:'A token presale website and social media templates for the meme project Dawgz AI, all in one comic style.'},
    ru:{intro:'Сайт предпродажи токена и шаблоны для соцсетей мем-проекта Dawgz AI, всё в одном комиксном стиле.'},
    media:[]
  },
  {
    slug:'gold-bond', card:'cards/gold-bond.jpg', title:'Gold Bond', category:'Website concepts', cover:'gold-bond/container.webp', hero:'gold-bond/container.webp', tags:['Web & Content','Logistics','Hebrew, RTL'],
    en:{intro:'Three first-screen concepts for the website of Gold Bond Conterm, a logistics group in Israel. The interface is in Hebrew, right to left.'},
    ru:{intro:'Три концепции первого экрана для сайта логистической группы Gold Bond Conterm в Израиле. Интерфейс на иврите, справа налево.'},
    media:[]
  },
  {
    slug:'motion-portfolio', title:'Motion Design Portfolio', category:'Portfolio website', cover:'motion-portfolio/home.jpg', hero:'motion-portfolio/home.jpg', tags:['Web & Content','AI Character','Interactive 3D'],
    en:{intro:'A playful portfolio website for motion designer Konstantin Burdin. The main character was made with AI.'},
    ru:{intro:'Игровой сайт-портфолио моушн-дизайнера Константина Бурдина. Главный персонаж создан с помощью ИИ.'},
    media:[]
  },
  {
    slug:'kibertronik', title:'Kibertronik', category:'Website redesign', cover:'kibertronik/after-home.jpg', hero:'kibertronik/after-home.jpg', tags:['Web & Content','Redesign','AI Character','Education'],
    en:{intro:'Website redesign for a children’s robotics and engineering club.'},
    ru:{intro:'Редизайн сайта детского клуба робототехники и научно-технического творчества.'},
    media:[]
  },
  {
    slug:'tapcity', title:'TapCity', year:'2024', category:'Telegram mini app, game', cover:'tapcity/overview.jpg', hero:'tapcity/overview.jpg', tags:['Game UI','Telegram Mini App','Game UX'],
    en:{intro:'A Telegram mini app game: buy a block, put up a building, collect income and grow your city.'},
    ru:{intro:'Игра в формате Telegram мини-приложения: купить участок, поставить здание, собирать доход и развивать город.'},
    media:[]
  },
  {
    slug:'game-interfaces', card:'cards/game-interfaces.jpg', gallery:'rows', title:'Game Interfaces', year:'2024', category:'Crypto, Telegram and study games', cover:'mines/cover.png', hero:'mines/hero.png', tags:['Game UI','Visual design'],
    en:{intro:'Crypto games, games for Telegram mini apps and study projects.',about:'I have designed many different games: crypto games, games for Telegram mini apps and study projects. Some of them are under NDA, so here is what I can show.'},
    ru:{intro:'Криптоигры, игры для Telegram мини-приложений и учебные проекты.',about:'Я делала разные игры: криптоигры, игры для Telegram мини-приложений и учебные проекты. Часть работ под NDA, поэтому здесь то, что можно показать.'},
    media:[['image','mines/image-01.png'],['image','mines/image-02.png'],['image','level-complete/image-01.png'],['image','level-complete/image-03.png']]
  },
  {
    slug:'sabra-network', title:'Sabra Network', category:'Brand identity and brand book', cover:'sabra/card-cover.jpg', hero:'sabra/cover.jpg', tags:['Branding','Logo','Visual identity','Brand book'],
    en:{intro:'Brand identity for a network that connects Russian-speaking entrepreneurs in Israel with trusted experts.'},
    ru:{intro:'Айдентика для сети, которая соединяет русскоязычных предпринимателей в Израиле с проверенными специалистами.'},
    media:[]
  },
  {
    slug:'banners', card:'cards/banners.jpg', gallery:'banners', title:'Marketing Banners', category:'Advertising banners', cover:'banners/shipper-stories.jpg', hero:'banners/shipper-stories.jpg', tags:['Marketing','Banners','Visual design'],
    en:{intro:'Ad banners and stories for a delivery service and a gaming platform.',about:'Ads for the delivery service Shipper, in English and Hebrew, and a series of promo banners for a gaming platform.'},
    ru:{intro:'Рекламные баннеры и сторис для службы доставки и игровой платформы.',about:'Реклама службы доставки Shipper на английском и иврите и серия промобаннеров для игровой платформы.'},
    media:[]
  },
  {
    slug:'carousels', gallery:'carousels', duo:[['carousels/ai-cover.jpg','5 design decisions never hand over to AI'],['carousels/prime-cover.jpg','Твой прайм']], title:'Social Media Carousels', category:'Social media carousels', cover:'carousels/ai-decisions.jpg', hero:'carousels/ai-decisions.jpg', tags:['Social media','Carousels','Visual design'],
    en:{intro:'Carousels for social media: from the cover to the last slide.',about:'I design carousels for brands and for my own blog. Each one has its own style and a clear order of slides.'},
    ru:{intro:'Карусели для соцсетей: от обложки до последнего слайда.',about:'Делаю карусели для брендов и для своего блога. У каждой свой стиль и понятный порядок слайдов.'},
    media:[]
  },
  {
    slug:'presentations', gallery:'slides', duo:[['presentations/migraine-tracker.webp','Migraine Tracker'],['presentations/edchess.webp','EdChess']], title:'Presentations', category:'Pitch decks and brand books', cover:'presentations/sabra-network.webp', hero:'presentations/sabra-network.webp', tags:['Presentations','Pitch decks','Brand books'],
    en:{intro:'Pitch decks, product presentations and brand books.',about:'I design presentations for startups and companies: pitch decks for investors, product presentations and brand books. Slides, charts and graphics share one style with the brand.'},
    ru:{intro:'Питч-деки, презентации продуктов и брендбуки.',about:'Делаю презентации для стартапов и компаний: питч-деки для инвесторов, презентации продуктов и брендбуки. Слайды, графики и иллюстрации держатся в одном стиле с брендом.'},
    media:[]
  },
  {slug:'angazhement',title:'Ангажемент',year:'2023',category:'UX prototype of an online store',cover:'angazhement-preview.png',card:'cards/angazhement.jpg',hero:'angazhement-preview.png',tags:['UX','UX Design','Prototype','E-Commerce'],en:{intro:'UX design of an online furniture store: page structure, the path to a product and a prototype.'},ru:{intro:'UX-разработка интернет-магазина мебели: структура страницы, путь к товару и прототип.'},media:[['image','angazhement-preview.png']]},
  {slug:'starpay',title:'StarPay',year:'2025',category:'FinTech / Website',cover:'starpay-preview.png',hero:'starpay-preview.png',tags:['B2C','Product & UX','Web & Content'],en:{intro:'A payment-service website: the home page, pages for business, sign-in with an identity check and wallet connection.',about:'The scope covers the public website and authentication flow, not the payment platform itself.',focus:'Explain the service clearly and make the transition to sign-in predictable.',outcomes:['Website presentation and navigation.','Login flow and interface states.'],note:'The case covers the website and sign-in flow; measured post-launch impact is not available.'},ru:{intro:'Сайт платёжного сервиса: главная, страницы для бизнеса, вход с проверкой личности и подключение кошелька.',about:'В кейсе представлены сайт и вход. Сама платёжная платформа не входила в объём работы.',focus:'Понятно объяснить сервис и упростить переход к авторизации.',outcomes:['Структура сайта и навигация.','Сценарий входа и состояния интерфейса.'],note:'Кейс охватывает сайт и сценарий входа; подтверждённых результатов после запуска пока нет.'},media:[['image','starpay-preview.png']]},
];

const ui = {
  en:{navExpertise:'Expertise',navProjects:'Projects',navAbout:'About',letsTalk:"Let's talk <span aria-hidden=\"true\">↗</span>",heroMeta:'Selected work / 2024—2026',heroRole:'Many projects / a distinct approach to each',introLine:"Hello, I'm Alisa Vasileva.",heroTitle:'See how ideas become products.',heroDescription:'Many projects across product, web and game design. A distinct approach to each.',viewProjects:'All projects <span aria-hidden="true">↗</span>',scrollExplore:'Scroll to explore',introSummary:'From a messy workflow to a clear next step.',expertiseLabel:'Expertise',expertiseTitle:'What I bring to<br>product teams.',skill1Title:'Discovery & direction',skill1Text:'I turn research, business goals and technical constraints into a focused product direction.',skill2Title:'Workflows & interaction',skill2Text:'I make complex tasks easier through clear architecture, useful states and realistic prototypes.',skill3Title:'Systems & delivery',skill3Text:'I build reusable design systems and work with engineers through launch and quality review.',projectsLabel:'Selected projects',projectsTitle:'Work in context.',projectsLead:'A selection of product experiences, brand platforms and game interfaces.',aboutLabel:'About',aboutTitle:'A designer who stays close to the problem.',aboutText:"I'm a Senior Product Designer with 4+ years across B2B and B2C SaaS, FinTech, Web3 and ecommerce. I've contributed to 30+ digital products and led 15+ projects from discovery through delivery.",productsStat:'digital products',projectsStat:'projects led end to end',yearsStat:'years in product design',contactMe:'Contact me <span aria-hidden="true">↗</span>',contactLabel:'Contact',contactTitle:'Have a complex<br>problem to solve?',backTop:'Back to top ↑',backProjects:'← All projects',aboutProject:'About the project',designFocus:'Design focus',outcome:'What changed',nextProject:'Next project',visitSite:'Visit website ↗'},
  ru:{navExpertise:'Экспертиза',navProjects:'Проекты',navAbout:'Обо мне',letsTalk:'Обсудим проект <span aria-hidden="true">↗</span>',heroMeta:'Избранные работы / 2024—2026',heroRole:'Много проектов — к каждому свой подход',introLine:'Привет, я Алиса Васильева.',heroTitle:'Смотрите, как идеи становятся продуктами.',heroDescription:'Много проектов в продуктовом, веб- и игровом дизайне. К каждому свой подход.',viewProjects:'Все проекты <span aria-hidden="true">↗</span>',scrollExplore:'Листайте ниже',introSummary:'От запутанного процесса — к понятному следующему шагу.',expertiseLabel:'Экспертиза',expertiseTitle:'Что я привношу<br>в команду.',skill1Title:'Исследование и стратегия',skill1Text:'Соединяю исследования, бизнес-цели и технические ограничения в ясное продуктовое направление.',skill2Title:'Сценарии и взаимодействие',skill2Text:'Упрощаю сложные задачи с помощью архитектуры, состояний интерфейса и реалистичных прототипов.',skill3Title:'Системы и запуск',skill3Text:'Создаю масштабируемые дизайн-системы и работаю с разработчиками до запуска и проверки качества.',projectsLabel:'Избранные проекты',projectsTitle:'Работа в контексте.',projectsLead:'Продуктовые интерфейсы, сайты и игровые проекты.',aboutLabel:'Обо мне',aboutTitle:'Дизайнер, который вникает в задачу.',aboutText:'Я Senior Product Designer с опытом более 4 лет в B2B и B2C SaaS, FinTech, Web3 и электронной коммерции. Работала над 30+ цифровыми продуктами и вела 15+ проектов от исследования до запуска.',productsStat:'цифровых продуктов',projectsStat:'проектов от начала до конца',yearsStat:'года в продуктовом дизайне',contactMe:'Написать мне <span aria-hidden="true">↗</span>',contactLabel:'Контакты',contactTitle:'Есть сложная<br>задача?',backTop:'Наверх ↑',backProjects:'← Все проекты',aboutProject:'О проекте',designFocus:'Дизайн-фокус',outcome:'Решение',nextProject:'Следующий проект',visitSite:'Открыть сайт ↗'}
};

let lang = 'en';
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
try { lang = localStorage.getItem('alisa-portfolio-v2-language') === 'ru' ? 'ru' : 'en'; } catch (_) {}
// A shared link can choose the language: /?lang=ru#resume
const linkLang = new URLSearchParams(location.search).get('lang');
if (linkLang === 'ru' || linkLang === 'en') lang = linkLang;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = path => A + encodeURI(path).replace(/#/g,'%23');
const projectLink = p => '#project/' + p.slug;

// The tabs choose the section, the switch beside them chooses the view: 'cards' or 'pictures'. They work independently.
let activeFilter='all', view='cards';
const workOrder=['motion-portfolio','kibertronik','renovation','ego-digital','edchess','cosmopet','starpay','nexis','nimfai','sabra-network','dawgz','tapcity','gold-bond','game-interfaces','banners','carousels','presentations','angazhement'];
const workMeta={
 'renovation':{filters:['product'],tags:['B2B2C','Product & UX'],title:{en:'Real Estate Renovation Platform',ru:'Платформа реновации недвижимости'}},
 'ego-digital':{filters:['web'],tags:['Web & Content','B2C'],title:{en:'EGO Digital — Corporate Website',ru:'Корпоративный сайт — EGO Digital'}},
 'edchess':{filters:['product','game'],tags:['Product & UX','Game UI'],title:{en:'EdChess — a Chess Game',ru:'EdChess — шахматная игра'}},
 'cosmopet':{filters:['product','web'],tags:['E-Commerce','Product & UX'],title:{en:'Cosmopet — Pet Supplies',ru:'Cosmopet — товары для животных'}},
 'angazhement':{filters:['product','web'],tags:['UX Design','E-Commerce'],title:{en:'Furniture Store — UX Design',ru:'Магазин мебели — UX-разработка'}},
 'starpay':{filters:['product','web'],tags:['B2C','Product & UX','Web & Content'],title:{en:'StarPay — Payment Service',ru:'StarPay — платёжный сервис'}},
 'nexis':{filters:['product'],tags:['Product & UX','FinTech'],title:{en:'Nexis — Trading Concept',ru:'Nexis — концепт трейдинга'}},
 'nimfai':{filters:['web'],tags:['Web & Content','AI'],title:{en:'NimfAI — Voice Agents',ru:'NimfAI — голосовые агенты'}},
 'dawgz':{filters:['web','other'],tags:['Web & Content','Social Media'],title:{en:'Dawgz AI — Website and Social Media',ru:'Dawgz AI — сайт и соцсети'}},
 'gold-bond':{filters:['web'],tags:['Web & Content','Concept'],title:{en:'Gold Bond — Website Concepts',ru:'Gold Bond — концепции сайта'}},
 'motion-portfolio':{filters:['web'],tags:['Web & Content','AI Character'],title:{en:'Motion Design Portfolio',ru:'Motion design portfolio'}},
 'kibertronik':{filters:['web'],tags:['Redesign','AI Character'],title:{en:'Kibertronik — Website Redesign',ru:'Кибертроник — редизайн сайта'}},
 'tapcity':{filters:['game','product'],tags:['Game UI','Telegram Mini App'],title:{en:'TapCity — a City-Building Game',ru:'TapCity — игра про строительство города'}},
 'game-interfaces':{filters:['game','other'],tags:['Game UI','Visual Design'],title:{en:'Game Interfaces',ru:'Игровые интерфейсы'}},
 'sabra-network':{filters:['other'],tags:['Branding','Visual Identity'],title:{en:'Sabra Network — Brand Identity',ru:'Sabra Network — айдентика бренда'}},
 'banners':{filters:['other'],tags:['Marketing','Visual Design'],title:{en:'Marketing Banners',ru:'Маркетинговые баннеры'}},
 'carousels':{filters:['other'],tags:['Social Media','Visual Design'],title:{en:'Social Media Carousels',ru:'Карусели для соцсетей'}},
 'presentations':{filters:['other'],tags:['Pitch Decks','Brand Books'],title:{en:'Presentations',ru:'Презентации'}}
};
const caseFacts={
  renovation:{role:['Product designer','Продуктовый дизайнер'],type:'B2B2C-платформа'},
  'ego-digital':{role:['UX/UI designer','UX/UI-дизайнер'],type:'Корпоративный сайт'},
  edchess:{role:['Game UX/UI designer','UX/UI-дизайнер игры'],type:'Игра в Telegram'},
  cosmopet:{role:['UX/UI designer','UX/UI-дизайнер'],type:'Интернет-магазин'},
  angazhement:{role:['UX designer','UX-дизайнер'],type:'UX-прототип интернет-магазина'},
  starpay:{role:['UX/UI designer','UX/UI-дизайнер'],type:'Сайт платёжного сервиса'},
  nexis:{role:['Product & visual designer','Продуктовый и визуальный дизайнер'],type:'Концепт финтех-сервиса'},
  nimfai:{role:['Web designer','Веб-дизайнер'],type:'Концепт сайта AI-платформы'},
  dawgz:{role:['Web & visual designer','Веб- и визуальный дизайнер'],type:'Сайт и соцсети'},
  'gold-bond':{role:['Web designer','Веб-дизайнер'],type:'Концепции сайта'},
  'motion-portfolio':{role:['Web designer, AI character','Веб-дизайнер, персонаж с ИИ'],type:'Сайт-портфолио'},
  kibertronik:{role:['Web designer, AI character','Веб-дизайнер, персонаж с ИИ'],type:'Редизайн сайта'},
  tapcity:{role:['Game UX/UI designer','UX/UI-дизайнер игры'],type:'Telegram мини-приложение, игра'},
  'game-interfaces':{role:['Game UI & visual design','Игровой UI и визуальный дизайн'],type:'Криптоигры, Telegram, учебные работы'},
  'sabra-network':{role:['Brand designer','Бренд-дизайнер'],type:'Айдентика и брендбук'},
  banners:{role:['Visual designer','Визуальный дизайнер'],type:'Рекламные баннеры и сторис'},
  carousels:{role:['Visual designer','Визуальный дизайнер'],type:'Карусели для соцсетей'},
  presentations:{role:['Presentation designer','Дизайнер презентаций'],type:'Питч-деки и брендбуки'}
};
// The picture view of the home page: up to five best pictures of every case, case after case, in the order of `workOrder`.
// A picture opens its case. Each one is a small copy in assets/gallery: [file, width, height].
const casePictures={
  'motion-portfolio':[['motion-portfolio-home',960,546],['motion-portfolio-phone-eating',780,1688],['motion-portfolio-about',960,546],['motion-portfolio-buttons',960,540],['motion-portfolio-skills',960,546]],
  'kibertronik':[['kibertronik-after-home',960,560],['kibertronik-after-directions',960,481],['kibertronik-after-phone-home',780,1688],['kibertronik-after-programs',960,578],['kibertronik-after-wins',960,673]],
  'renovation':[['renovation-cover',960,540],['renovation-image',960,442],['renovation-admin',960,336],['renovation-tender',960,546],['renovation-cards',960,546]],
  'ego-digital':[['ego-hero-20261023',960,295],['ego-new-cover',905,1194],['ego-mahu-20261023',960,1264],['ego-vision-20261023',960,566],['ego-services',960,984]],
  'edchess':[['edchess-neon',960,542],['edchess-screens',960,540],['edchess-cover-study',960,534]],
  'cosmopet':[['cosmopet-hero',960,295],['cosmopet-account',960,861],['cosmopet-catalog',960,956],['cosmopet-mobile-screens',960,811],['cosmopet-cards-extra',960,442]],
  'starpay':[['starpay-home',960,666],['starpay-on-ramp',960,485],['starpay-wallets',960,1166],['starpay-wallet',960,410],['starpay-dashboard',960,365]],
  'nexis':[['nexis-01',960,617],['nexis-trading-demo',960,592],['nexis-04',960,617],['nexis-market',960,617],['nexis-03',960,617]],
  'nimfai':[['nimfai-05',960,551],['nimfai-agent',960,378],['nimfai-cover',905,1194],['nimfai-03',960,478],['nimfai-06',960,478]],
  'sabra-network':[['sabra-logo-cactus',960,966],['sabra-phone',960,1183],['sabra-cards',960,333],['sabra-stage',960,619],['sabra-keychain',960,1215]],
  'dawgz':[['dawgz-site-cover',960,518],['dawgz-post-launch',960,960],['dawgz-site-mobile-poster',616,1250],['dawgz-post-before-after',960,960],['dawgz-cover-city',960,320]],
  'tapcity':[['tapcity-overview',960,605],['tapcity-first-build-poster',620,1252],['tapcity-building-poster',620,1252],['tapcity-city-pass-poster',616,1250]],
  'gold-bond':[['gold-bond-port',960,748],['gold-bond-sky',960,748],['gold-bond-container',960,748]],
  'game-interfaces':[['level-complete-image-01',960,540],['games-poker',750,1624],['games-st-patrick-sale',960,540],['games-mushroom-result',960,1706],['mines-image-01',960,540]],
  'banners':[['banners-shipper',960,1316],['banners-stories',960,1013],['banners-bonuses',960,960],['banners-friday',960,960],['banners-fast-24',960,960]],
  'carousels':[['carousels-ai',960,806],['carousels-prime',960,833],['carousels-dinner',960,631]],
  'presentations':[['presentations-sabra-network',960,1200],['presentations-migraine-tracker',960,1200],['presentations-edchess',960,1200],['presentations-kav-ole',960,1200],['presentations-dabbler',960,1200]],
  'angazhement':[['angazhement-photos-interface',960,597],['angazhement-photos-wireframe',960,597],['angazhement-catalog',960,685],['angazhement-cards',960,422],['angazhement-call-form',960,413]],
};
const galleryPictures=workOrder.flatMap(slug=>(casePictures[slug]||[]).map(([file,w,h])=>[slug,'gallery/'+file+'.jpg',w,h]));
const galleryTile=([slug,path,w,h])=>{
  const title=workMeta[slug].title[lang], label=(lang==='ru'?'Открыть кейс: ':'Open the case: ')+title;
  return `<a class="gallery-tile" href="#project/${slug}" aria-label="${esc(label)}"><img src="${asset(path)}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"><span aria-hidden="true">${esc(title)}</span></a>`;
};
// Pictures go into columns row by row, each one into the shortest column, so the first in the list are always at the top.
let pictureTiles=[];
function layoutPictures(force=false){
  const grid=document.getElementById('projectGrid');
  if(view!=='pictures'||!pictureTiles.length)return;
  const count=Number(getComputedStyle(grid).getPropertyValue('--columns'))||3;
  if(!force&&grid.children.length===count)return;
  const columns=Array.from({length:count},()=>({el:document.createElement('div'),height:0}));
  pictureTiles.forEach(tile=>{
    const img=tile.firstElementChild, column=columns.reduce((a,b)=>b.height<a.height-.01?b:a);
    column.el.append(tile);
    column.height+=img.getAttribute('height')/img.getAttribute('width')+.05;
  });
  grid.replaceChildren(...columns.map(column=>column.el));
}
// With a mouse, a card shows its case in motion: a short video from assets/hover, or a second picture where there is no video.
const hoverPictures=['edchess','sabra-network','gold-bond','banners','carousels','presentations'];
const withMouse=matchMedia('(hover: hover) and (pointer: fine)'), calmMotion=matchMedia('(prefers-reduced-motion: reduce)');
function playCard(tile){
  const path=tile.dataset.hover, isVideo=path.endsWith('.mp4');
  if(!withMouse.matches||isVideo&&calmMotion.matches)return;
  tile.classList.add('hovered');
  clearTimeout(tile.hoverTimer);
  // A short pause, so that a mouse passing by does not load anything.
  tile.hoverTimer=setTimeout(()=>{
    let media=tile.querySelector('.card-motion');
    if(!media){
      media=document.createElement(isVideo?'video':'img');
      media.className='card-motion';
      media.setAttribute('aria-hidden','true');
      // On a slow connection the file can arrive after the mouse has left: then the cover stays.
      const show=()=>media.classList.toggle('on',tile.classList.contains('hovered'));
      if(isVideo){media.muted=media.loop=media.playsInline=true;media.addEventListener('playing',show);}
      else{media.alt='';media.addEventListener('load',()=>requestAnimationFrame(show));}
      media.src=path;
      tile.querySelector('.project-preview').append(media);
    }else if(!isVideo&&media.complete)media.classList.add('on');
    if(isVideo)media.play().catch(()=>{}); // Without the video the cover simply stays.
  },110);
}
function stopCard(tile){
  const media=tile.querySelector('.card-motion');
  tile.classList.remove('hovered');
  clearTimeout(tile.hoverTimer);
  if(!media)return;
  media.classList.remove('on');
  if(media.pause)tile.hoverTimer=setTimeout(()=>{media.pause();media.currentTime=0;},300);
}
{
  const grid=document.getElementById('projectGrid'), tileOf=target=>target?.closest?.('.project-tile');
  grid.addEventListener('pointerover',event=>{const tile=tileOf(event.target);if(tile&&event.pointerType!=='touch'&&!tile.contains(event.relatedTarget))playCard(tile);});
  grid.addEventListener('pointerout',event=>{const tile=tileOf(event.target);if(tile&&!tile.contains(event.relatedTarget))stopCard(tile);});
}

function renderGrid(){
  const pictures=view==='pictures', inSection=slug=>activeFilter==='all'||workMeta[slug].filters.includes(activeFilter);
  document.getElementById('projectGrid').classList.toggle('picture-grid',pictures);
  document.querySelectorAll('[data-filter]').forEach(x=>{
    const on=x.dataset.filter===activeFilter;
    x.classList.toggle('active',on);
    x.setAttribute('aria-pressed',String(on));
  });
  document.querySelectorAll('[data-view]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.view===view)));
  if(pictures){
    document.getElementById('projectGrid').innerHTML=galleryPictures.filter(([slug])=>inSection(slug)).map(galleryTile).join('');
    pictureTiles=[...document.querySelectorAll('.gallery-tile')];
    layoutPictures(true);
    requestAnimationFrame(updateRailStickyTop);
    requestAnimationFrame(updateFilterDock);
    return;
  }
  const list=workOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).filter(p=>inSection(p.slug));
  document.getElementById('projectGrid').innerHTML=list.map(p=>{
    const m=workMeta[p.slug], title=m.title[lang], summary=p[lang].intro;
    const preview=p.duo?`<div class="project-preview project-preview--duo">${p.duo.map(([path,alt])=>`<img src="${asset(path)}" alt="${esc(alt)}" loading="lazy">`).join('')}</div>`:`<div class="project-preview"><img src="${asset(p.card||p.cover)}" alt="${esc(title)}" loading="lazy"></div>`;
    return `<article class="project-tile" data-hover="${asset('hover/'+p.slug+(hoverPictures.includes(p.slug)?'.jpg':'.mp4'))}"><a href="${projectLink(p)}" aria-label="${esc(title)}">${preview}<div class="project-tags">${m.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div><h2>${esc(title)}</h2><p>${esc(summary)}</p><span class="project-open" aria-hidden="true"><img src="assets/button-project.svg" alt=""></span></a></article>`;
  }).join('');
  requestAnimationFrame(updateRailStickyTop);
  requestAnimationFrame(updateFilterDock);
}

function updateRailStickyTop(){
  const rail=document.querySelector('.profile-rail');
  if(!rail)return;
  const headerHeight=document.getElementById('siteHeader').offsetHeight;
  const bottomGap=24;
  const top=Math.min(headerHeight,window.innerHeight-rail.offsetHeight-bottomGap);
  rail.style.setProperty('--rail-sticky-top',`${top}px`);
}

// The small button beside the filters slides the left panel away, so the cards take the whole width.
// The choice lasts for this visit only: next time the panel with contacts is open again.
let railHidden=false;
try{railHidden=sessionStorage.getItem('alisa-portfolio-v2-rail')==='hidden';}catch(_){}
function applyRail(){
  document.body.classList.toggle('rail-hidden',railHidden);
  const label=lang==='ru'?(railHidden?'Показать панель':'Скрыть панель'):(railHidden?'Show the panel':'Hide the panel');
  document.querySelectorAll('[data-rail-toggle]').forEach(button=>{
    button.setAttribute('aria-expanded',String(!railHidden));
    button.setAttribute('aria-label',label);
    button.title=label;
  });
  layoutPictures();
  updateRailStickyTop();
}
function toggleRail(){
  // Keep the card the visitor is looking at in place when the grid gets another number of columns.
  const line=document.getElementById('siteHeader').offsetHeight;
  const scrolled=document.getElementById('projectGrid').getBoundingClientRect().top<line;
  const seen=scrolled?[...document.querySelectorAll('.project-tile,.gallery-tile')].find(tile=>tile.getBoundingClientRect().bottom>line+80):null;
  const top=seen?.getBoundingClientRect().top;
  const change=()=>{
    railHidden=!railHidden;
    try{sessionStorage.setItem('alisa-portfolio-v2-rail',railHidden?'hidden':'shown');}catch(_){}
    applyRail();
    if(seen)window.scrollBy({top:seen.getBoundingClientRect().top-top,behavior:'instant'});
    updateFilterDock();
  };
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){change();return;}
  const cards=[...document.querySelectorAll('.project-tile')];
  cards.forEach((card,i)=>{card.style.viewTransitionName='card-'+i;});
  document.documentElement.classList.add('rail-moving');
  const transition=document.startViewTransition(change);
  transition.ready.catch(()=>{}); // The browser may skip the animation, the panel still changes.
  transition.finished.finally(()=>{
    document.documentElement.classList.remove('rail-moving');
    cards.forEach(card=>{card.style.viewTransitionName='';});
  });
}
document.querySelectorAll('[data-rail-toggle]').forEach(button=>button.addEventListener('click',toggleRail));

// On a phone the round photo leaves the panel as it scrolls away and takes its place in the header, left of the logo.
// It follows the finger both ways: scrolling back up returns it to the panel. A press on it scrolls to the top.
const headerPhoto=document.querySelector('.header-photo'), panelPhoto=document.querySelector('.profile-identity>img');
const phoneScreen=matchMedia('(max-width: 800px)');
const smooth=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);};
let photoWay=-1;
function updateHeaderPhoto(){
  const header=document.getElementById('siteHeader'), from=panelPhoto.getBoundingClientRect();
  const active=phoneScreen.matches&&from.width>0, start=header.offsetHeight+12, length=start+from.height*.5;
  let way=active?Math.min(1,Math.max(0,(start-from.top)/length)):0;
  if(calmMotion.matches)way=way<1?0:1;
  if(way===photoWay&&(way===0||way===1))return;
  photoWay=way;
  const size=headerPhoto.offsetWidth, k=smooth(way), top=header.getBoundingClientRect().top+headerPhoto.offsetTop;
  const x=(from.left-headerPhoto.offsetLeft)*(1-k), y=(from.top-top)*(1-k), scale=1+(from.width/size-1)*(1-k);
  headerPhoto.style.transform=way&&way<1?`translate(${x}px,${y}px) scale(${scale})`:'';
  headerPhoto.classList.toggle('flying',way>0);
  panelPhoto.style.visibility=way>0?'hidden':'';
  header.style.setProperty('--photo-way',smooth(way*2.2).toFixed(3));
}
headerPhoto.addEventListener('click',()=>window.scrollTo({top:0,behavior:calmMotion.matches?'instant':'smooth'}));

function updateFilterDock(){
  const filters=document.querySelector('.work-filters');
  const headerFilters=document.querySelector('.header-filters');
  const header=document.getElementById('siteHeader');
  if(!filters||!headerFilters||!header)return;
  const dock=matchMedia('(min-width: 1280px)').matches
    && !document.body.classList.contains('case-open')
    && filters.getBoundingClientRect().top<=header.getBoundingClientRect().bottom+10;
  document.body.classList.toggle('filters-docked',dock);
  headerFilters.inert=!dock;
  headerFilters.setAttribute('aria-hidden',String(!dock));
}

// Only the real estate platform is told step by step. Every other case is short: what it is, then the screens.
// Projects with `gallery` are a description and all the pictures at once.
function renderCase(p){
  if(p.slug==='renovation'){renderRealEstateCase(p);return;}
  const isRu=lang==='ru', c=p[lang], title=workMeta[p.slug]?.title[lang]||p.title, work=caseFacts[p.slug];
  const label=isRu
    ?{role:'Роль',type:'Формат',period:'Период',about:'О проекте',screens:'Экраны'}
    :{role:'Role',type:'Project type',period:'Period',about:'About the project',screens:'Screens'};
  const tags=p.tags.slice(1), facts=[[label.role,work.role[isRu?1:0]],[label.type,isRu?work.type:p.category]];
  if(p.year){tags.push(p.year);facts.push([label.period,p.year]);}
  if(p.gallery){renderCasePage(p,{title,intro:c.about,tags,facts,nav:[],hero:'',chapters:csMosaic(p)});return;}
  if(caseStories[p.slug]){renderCasePage(p,{title,intro:c.intro,tags,facts,nav:caseStories[p.slug].chapters.filter(x=>x.tab).map(x=>[x.tab.id,x.tab[lang]]),hero:csStoryHero(p,title),chapters:csStory(p,title)});return;}
  const extra=caseExtras[p.slug];
  const media=index=>{
    const [type,path,poster]=p.media[index], caption=extra.captions[lang][index]||title;
    return type==='video'?csVideo(path,poster||p.cover,caption):csShot(path,caption);
  };
  const about=csChapter('case-about',0,label.about,csLead(c.about)
    +`<ul class="cs-done">${c.outcomes.map(x=>`<li>${csIcon.check}<span>${esc(x)}</span></li>`).join('')}</ul>`
    +(caseConceptNotes.includes(p.slug)?csNote(c.note):''));
  const screens=csChapter('case-screens',0,label.screens,`<div class="cs-gallery">${(caseGallerySelection[p.slug]||p.media.map((_,i)=>i)).map(media).join('')}</div>`);
  renderCasePage(p,{title,intro:c.intro,tags,facts,nav:[],hero:csHero(p,[[p.hero,extra.hero[lang]]]),chapters:about+screens});
}
document.getElementById('caseView').addEventListener('click',event=>{
  const button=event.target.closest('[data-case-jump]');
  if(!button)return;
  document.getElementById(button.dataset.caseJump)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
});

let caseTabFrame=0;
function updateActiveCaseTab(){
  caseTabFrame=0;
  if(!document.body.classList.contains('case-open'))return;
  const toc=document.querySelector('#caseView .cs-toc');
  if(!toc)return;
  toc.classList.toggle('stuck',toc.getBoundingClientRect().top<=parseFloat(getComputedStyle(toc).top)+1);
  const tabs=[...toc.querySelectorAll('[data-case-jump]')];
  const threshold=Math.max(document.getElementById('siteHeader').getBoundingClientRect().bottom+toc.offsetHeight+28,window.innerHeight*.48);
  let active=tabs[0];
  for(const tab of tabs){
    const chapter=document.getElementById(tab.dataset.caseJump);
    if(chapter&&chapter.getBoundingClientRect().top<=threshold)active=tab;
  }
  const previous=toc.querySelector('button.active');
  tabs.forEach(tab=>{
    const selected=tab===active;
    tab.classList.toggle('active',selected);
    if(selected)tab.setAttribute('aria-current','location');
    else tab.removeAttribute('aria-current');
  });
  if(previous!==active&&toc.scrollWidth>toc.clientWidth){
    const offset=active.getBoundingClientRect().left-toc.getBoundingClientRect().left;
    toc.scrollTo({left:toc.scrollLeft+offset-(toc.clientWidth-active.offsetWidth)/2,behavior:'smooth'});
  }
}
function requestCaseTabUpdate(){if(!caseTabFrame)caseTabFrame=requestAnimationFrame(updateActiveCaseTab);}

// Where the visitor left the picture view: the way back from a case leads to the same picture.
let galleryScroll=0;
function route(keepScroll=false){
  const hash=decodeURIComponent(location.hash.slice(1));
  const requestedSlug=hash.startsWith('project/')?hash.slice(8):'';
  const slug=['mines','level-complete'].includes(requestedSlug)?'game-interfaces':requestedSlug;
  if(slug!==requestedSlug)history.replaceState(null,'','#project/'+slug);
  if(hash==='gallery'&&view!=='pictures'){view='pictures';renderGrid();}
  const p=projects.find(x=>x.slug===slug);
  const isResume=hash==='resume', isPage=!!p||isResume, home=document.getElementById('homeView');
  if(isPage&&!home.hidden)galleryScroll=window.scrollY;
  const returning=!isPage&&home.hidden&&view==='pictures'&&['gallery','projects'].includes(hash);
  home.hidden=isPage;
  if(isPage)document.querySelectorAll('.project-tile.hovered').forEach(stopCard);
  document.getElementById('caseView').hidden=!isPage;
  document.body.classList.toggle('case-open',isPage);
  requestAnimationFrame(updateFilterDock);
  requestAnimationFrame(updateHeaderPhoto);
  if(isPage){
    const y=keepScroll?window.scrollY:0;
    if(p)renderCase(p);else renderResume();
    document.documentElement.style.scrollBehavior='auto';
    window.scrollTo(0,y);
    requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior='';updateActiveCaseTab();});
  }else{document.title=lang==='ru'?'Алиса Васильева — дизайнер цифровых продуктов':'Alisa Vasileva — Product Designer';if(returning){requestAnimationFrame(()=>window.scrollTo({top:galleryScroll,behavior:'instant'}));}else if(hash&&hash!=='home'){requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());}else if(hash==='home'){window.scrollTo(0,0);}}
}

function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=ui[lang][el.dataset.i18n];});
  document.querySelectorAll('[data-copy-en]').forEach(el=>{el.textContent=el.dataset['copy'+(lang==='ru'?'Ru':'En')];});
  document.querySelectorAll('[data-title-en]').forEach(el=>{el.title=el.dataset['title'+(lang==='ru'?'Ru':'En')];});
  document.querySelectorAll('[data-alt-en]').forEach(el=>{el.alt=el.dataset['alt'+(lang==='ru'?'Ru':'En')];});
  applyRail();
  document.querySelectorAll('[data-aria-en]').forEach(el=>{el.setAttribute('aria-label',el.dataset['aria'+(lang==='ru'?'Ru':'En')]);});
  renderGrid();
  try{localStorage.setItem('alisa-portfolio-v2-language',lang);}catch(_){}
  route(true);
}

document.getElementById('year').textContent=new Date().getFullYear();
renderGrid();
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{setLanguage(b.dataset.lang);openLanguageMenu(false);}));
// On a phone the language is one button with a small menu.
const languageSwitch=document.querySelector('.language-switch'), languageButton=languageSwitch.querySelector('.lang-current');
function openLanguageMenu(open){
  languageSwitch.classList.toggle('open',open);
  languageButton.setAttribute('aria-expanded',String(open));
}
languageButton.addEventListener('click',()=>openLanguageMenu(!languageSwitch.classList.contains('open')));
document.addEventListener('pointerdown',event=>{if(!languageSwitch.contains(event.target))openLanguageMenu(false);});
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||!languageSwitch.classList.contains('open'))return;
  openLanguageMenu(false);
  languageButton.focus();
});
// After a change of section or view the page stays where it is. Only when the visitor is already deep in the grid,
// the new grid starts from its beginning, right under the bar with the tabs.
function showGrid(){
  const grid=document.getElementById('projectGrid'), filters=document.querySelector('.work-filters');
  const header=document.getElementById('siteHeader').offsetHeight;
  const bar=header+(getComputedStyle(filters).position==='sticky'?filters.offsetHeight:0);
  const y=window.scrollY, deep=grid.getBoundingClientRect().top<bar;
  renderGrid();
  window.scrollTo({top:deep?window.scrollY+grid.getBoundingClientRect().top-bar-12:y,behavior:'instant'});
  updateFilterDock();
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;showGrid();}));
// A second press on the chosen picture view goes back to the cards.
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{
  const next=b.dataset.view==='pictures'&&view==='pictures'?'cards':b.dataset.view;
  if(next===view)return;
  view=next;
  history.replaceState(null,'',view==='pictures'?'#gallery':'#projects');
  showGrid();
}));
document.querySelector('.work-area').addEventListener('scroll',updateFilterDock,{passive:true});
window.addEventListener('scroll',()=>{updateHeaderPhoto();updateFilterDock();requestCaseTabUpdate();},{passive:true});
window.addEventListener('resize',()=>{photoWay=-1;updateHeaderPhoto();layoutPictures();updateRailStickyTop();updateFilterDock();requestCaseTabUpdate();});
window.addEventListener('hashchange',()=>route());
window.addEventListener('load',()=>{if(location.hash.startsWith('#project/')||location.hash==='#resume')window.scrollTo({top:0,behavior:'instant'});});
setLanguage(lang);

if(document.getElementById('floatingGallery') && matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)').matches){
  const gallery=document.getElementById('floatingGallery');
  let frame=0;
  gallery.addEventListener('pointermove',e=>{
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      const rect=gallery.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5,y=(e.clientY-rect.top)/rect.height-.5;
      gallery.querySelectorAll('.float-card').forEach((card,i)=>{const depth=i%3+1;card.style.setProperty('--tx',`${(x*depth*8).toFixed(1)}px`);card.style.setProperty('--ty',`${(y*depth*7).toFixed(1)}px`);card.style.setProperty('--motion-x',`${(x*depth*1.5).toFixed(2)}deg`);card.style.setProperty('--motion-y',`${(-y*depth*1.5).toFixed(2)}deg`);});
      frame=0;
    });
  });
  gallery.addEventListener('pointerleave',()=>gallery.querySelectorAll('.float-card').forEach(card=>{card.style.setProperty('--tx','0px');card.style.setProperty('--ty','0px');card.style.setProperty('--motion-x','0deg');card.style.setProperty('--motion-y','0deg');}));
}
