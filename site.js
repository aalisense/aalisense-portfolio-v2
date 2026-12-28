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
    slug:'nexis', title:'Nexis', year:'2026', category:'FinTech / Concept', cover:'nexis-cover-card.png', hero:'nexis-cover-hero.png', tags:['UX/UI','FinTech','Motion'],
    en:{intro:'A crypto exchange concept from market discovery to a trading workspace.',about:'Nexis is a crypto exchange interface concept for web and mobile. The materials map a path from market and asset discovery to a portfolio view and a detailed trading workspace.',focus:'A vivid lime accent anchors the brand and campaign screens, while dark surfaces organize dense market information and trading tools.',outcomes:['Homepage and platform introduction.','Market overview, prices and asset cards.','Mobile portfolio and a spot trading workspace.'],note:'This is a concept and demo. Prices and balances shown in the screens are illustrative.'},
    ru:{intro:'Концепт криптобиржи: от знакомства с рынком до торгового рабочего пространства.',about:'Nexis — концепт интерфейса криптовалютной биржи для веба и мобильных экранов. Материалы показывают путь от обзора рынков и активов до портфеля и торгового интерфейса.',focus:'Яркий лаймовый акцент выделяет бренд и маркетинговые экраны; тёмные поверхности структурируют насыщенные рыночные данные и инструменты.',outcomes:['Главная страница и знакомство с платформой.','Обзор рынков, цены и карточки активов.','Мобильный портфель и рабочее место для спотовой торговли.'],note:'Это концепт и демо. Цены и балансы на экранах иллюстративны.'},
    media:[['video','nexis-home-screen.m4v','nexis-01.png'],['video','nexis-motion.m4v','nexis-cover-card.png'],['image','nexis-02.png'],['image','nexis-03.png'],['image','nexis-04.png'],['image','nexis-05.png'],['image','nexis-trading-demo.png'],['image','nexis-01.png'],['video','nexis-video.mp4','nexis-cover-card.png']]
  },
  {
    slug:'cosmopet', title:'Cosmopet', year:'2026', category:'Ecommerce / UX', cover:'cosmopet/new-cover.png', hero:'cosmopet/hero.png', tags:['UX/UI','Ecommerce','Design system'], link:'https://cosmopet.ru/',
    en:{intro:'A clearer account experience for pet food shoppers.',about:'A redesign of the Cosmopet ecommerce account experience. The presented screens focus on catalog and order structure, with a clearer visual hierarchy across key shopping tasks.',focus:'Make the journey from choosing pet food to managing an order easier through clearer navigation, statuses and next actions.',outcomes:['Account sections move into a dedicated side navigation.','Orders are grouped by status and use a consistent card structure.','Status, total and order contents gain clearer hierarchy.','Tracking, payment, details and repeat-order actions are easier to find.'],note:'Visuals show the redesign concept.'},
    ru:{intro:'Более понятный личный кабинет для покупателей товаров для питомцев.',about:'Редизайн интерфейса интернет-магазина Cosmopet. Представленные экраны сосредоточены на структуре каталога и заказов и ясной визуальной иерархии.',focus:'Упростить путь от выбора корма до управления заказом: сделать навигацию предсказуемой, а состояния и действия заметными.',outcomes:['Разделы кабинета вынесены в боковую навигацию.','Заказы сгруппированы по статусам и приведены к единой структуре.','Статусы, стоимость и состав заказа получили более чёткую иерархию.','Отслеживание, оплата, детали и повторный заказ стали заметнее.'],note:'Визуальные материалы показывают концепт редизайна.'},
    media:[['image','cosmopet/before-after-20261023.png'],['image','cosmopet/cards-extra.png'],['image','cosmopet/mobile-screens.png']]
  },
  {
    slug:'edchess', title:'EdChess', year:'2024', category:'Game / Telegram', cover:'edchess/cover-study.png', hero:'edchess/cover-study.png', tags:['Game UI','Telegram Mini App'], link:'https://t.me/edchess', linkLabel:{en:'Open in Telegram ↗',ru:'Открыть в Telegram ↗'},
    en:{intro:'A mobile chess game that makes getting started approachable.',about:'EdChess is a mobile chess game in Telegram. I worked on UX/UI design within the Roobinium team, shaping onboarding and gameplay screens.',focus:'Make learning and first play approachable while keeping the chessboard clear during play.',outcomes:['Onboarding and introductory learning.','Chessboard and gameplay interface.'],note:'The original portfolio cites 31,395 monthly users on the Telegram page, 22 Oct 2026.'},
    ru:{intro:'Мобильные шахматы с понятным входом в обучение и игру.',about:'EdChess — мобильная шахматная игра в Telegram. Я работала над UX/UI в команде Roobinium, проектируя онбординг и игровые экраны.',focus:'Помочь начать играть и учиться, сохранив ясность шахматной доски во время игры.',outcomes:['Онбординг и вводное обучение.','Шахматная доска и игровой интерфейс.'],note:'В исходном портфолио указаны 31 395 пользователей в месяц по странице Telegram на 22 октября 2026 года.'},
    media:[['image','edchess/neon.png'],['image','edchess/screens.png']]
  },
  {
    slug:'nimfai', title:'NimfAI', year:'2026', category:'AI / Website concept', cover:'nimfai/cover.png', hero:'nimfai-cover-large.png', tags:['UX/UI','AI','Website'],
    en:{intro:'Introducing a voice AI platform through a clear agent-creation journey.',about:'NimfAI is a landing page concept for a platform of voice AI agents. The page introduces agent creation and presents workflows for sales, support and appointment scenarios.',focus:'Show the platform through a clear path: try an agent, create one and see how its workflow is configured.',outcomes:['Sales: initial conversation and request qualification.','Support: responses to common questions.','Appointments: gathering details and selecting a time.'],note:'NimfAI is presented as a concept.'},
    ru:{intro:'Платформа голосовых AI-агентов с понятным сценарием создания агента.',about:'NimfAI — концепт лендинга платформы голосовых AI-агентов. Страница знакомит с созданием агента и показывает сценарии продаж, поддержки и записи.',focus:'Показать ценность платформы через понятный путь: попробовать агента, создать своего и увидеть, как он настраивается.',outcomes:['Продажи: первичный диалог и квалификация запроса.','Поддержка: ответы на типовые вопросы.','Запись: сбор деталей и выбор времени.'],note:'NimfAI представлен как концепт.'},
    media:[['video','nimfai/nimfai-video.mp4','nimfai/cover.png'],['image','nimfai/03.png'],['image','nimfai/05.png'],['image','nimfai/06.png'],['image','nimfai-06-large.png']]
  },
  {
    slug:'game-interfaces', title:'Game Interfaces', year:'2024', category:'Game UI / Concepts', cover:'mines/cover.png', hero:'mines/hero.png', tags:['Game UI','Visual design'],
    en:{intro:'Two game interface explorations: a crypto game concept and a hand-drawn level-complete screen.',about:'This case brings together two different game UI studies. Mines explores a complete visual language for a crypto game; Level Complete focuses on the moment a player finishes a level.',focus:'Show how composition, iconography and game actions change between a playable screen and a reward moment.',outcomes:['Mines: logo, game interface and icons drawn in Adobe Photoshop.','Level Complete: a hand-drawn composition and interface elements created during studies at Funji studio.'],note:'Both are concept or educational work; no released-product metrics are claimed.'},
    ru:{intro:'Два исследования игрового UI: концепт крипто-игры и нарисованный вручную экран завершения уровня.',about:'В одном кейсе собраны две разные работы. Mines исследует цельный визуальный язык крипто-игры; Level Complete — момент завершения уровня и его элементы.',focus:'Показать, как композиция, иконки и игровые действия работают в основном экране и в момент награды.',outcomes:['Mines: логотип, интерфейс и иконки нарисованы в Adobe Photoshop.','Level Complete: композиция и элементы интерфейса нарисованы вручную во время обучения в Funji studio.'],note:'Обе работы — концепт и учебный проект; метрики запущенного продукта не заявляются.'},
    media:[['image','mines/image-01.png'],['image','mines/image-02.png'],['image','level-complete/image-01.png'],['image','level-complete/image-03.png']]
  },
  {slug:'angazhement',title:'Ангажемент',year:'2023',category:'E-commerce / UX',cover:'angazhement-preview.png',hero:'angazhement-preview.png',tags:['E-Commerce','Product & UX'],en:{intro:'A furniture storefront with clearer discovery, product cards and paths to consultation.',about:'An ecommerce website for a furniture brand, bringing catalog navigation, promotions and consultation into one shopping experience.',focus:'Make it easier to browse furniture and move from a product to an order or consultation.',outcomes:['Clear categories and product cards.','Visible consultation and ordering paths.'],note:'The case shows the storefront design; post-launch conversion data is not available.'},ru:{intro:'Сайт мебельного бренда с понятным каталогом, карточками товаров и путём к консультации.',about:'Интернет-магазин мебели с каталогом, акциями и сценариями обращения за консультацией.',focus:'Помочь выбрать мебель и перейти от просмотра к заказу.',outcomes:['Категории и карточки товаров.','Понятные пути к заказу и консультации.'],note:'В кейсе показан дизайн магазина; подтверждённых данных о конверсии после запуска пока нет.'},media:[['image','angazhement-preview.png']]},
  {slug:'starpay',title:'StarPay',year:'2025',category:'FinTech / Website',cover:'starpay-preview.png',hero:'starpay-preview.png',tags:['B2C','Product & UX','Web & Content'],en:{intro:'A payment-service website and login experience, from introduction to sign-in.',about:'The scope covers the public website and authentication flow, not the payment platform itself.',focus:'Explain the service clearly and make the transition to sign-in predictable.',outcomes:['Website presentation and navigation.','Login flow and interface states.'],note:'The case covers the website and sign-in flow; measured post-launch impact is not available.'},ru:{intro:'Сайт платёжного сервиса и сценарий входа: от знакомства с продуктом до авторизации.',about:'В кейсе представлены сайт и вход. Сама платёжная платформа не входила в объём работы.',focus:'Понятно объяснить сервис и упростить переход к авторизации.',outcomes:['Структура сайта и навигация.','Сценарий входа и состояния интерфейса.'],note:'Кейс охватывает сайт и сценарий входа; подтверждённых результатов после запуска пока нет.'},media:[['image','starpay-preview.png']]},
];

const ui = {
  en:{navExpertise:'Expertise',navProjects:'Projects',navAbout:'About',letsTalk:"Let's talk <span aria-hidden=\"true\">↗</span>",heroMeta:'Selected work / 2024—2026',heroRole:'Many projects / a distinct approach to each',introLine:"Hello, I'm Alisa Vasileva.",heroTitle:'See how ideas become products.',heroDescription:'Many projects across product, web and game design. A distinct approach to each.',viewProjects:'All projects <span aria-hidden="true">↗</span>',scrollExplore:'Scroll to explore',introSummary:'From a messy workflow to a clear next step.',expertiseLabel:'Expertise',expertiseTitle:'What I bring to<br>product teams.',skill1Title:'Discovery & direction',skill1Text:'I turn research, business goals and technical constraints into a focused product direction.',skill2Title:'Workflows & interaction',skill2Text:'I make complex tasks easier through clear architecture, useful states and realistic prototypes.',skill3Title:'Systems & delivery',skill3Text:'I build reusable design systems and work with engineers through launch and quality review.',projectsLabel:'Selected projects',projectsTitle:'Work in context.',projectsLead:'A selection of product experiences, brand platforms and game interfaces.',aboutLabel:'About',aboutTitle:'A designer who stays close to the problem.',aboutText:"I'm a Senior Product Designer with 4+ years across B2B and B2C SaaS, FinTech, Web3 and ecommerce. I've contributed to 30+ digital products and led 15+ projects from discovery through delivery.",productsStat:'digital products',projectsStat:'projects led end to end',yearsStat:'years in product design',contactMe:'Contact me <span aria-hidden="true">↗</span>',contactLabel:'Contact',contactTitle:'Have a complex<br>problem to solve?',backTop:'Back to top ↑',backProjects:'← All projects',aboutProject:'About the project',designFocus:'Design focus',outcome:'What changed',nextProject:'Next project',visitSite:'Visit website ↗'},
  ru:{navExpertise:'Экспертиза',navProjects:'Проекты',navAbout:'Обо мне',letsTalk:'Обсудим проект <span aria-hidden="true">↗</span>',heroMeta:'Избранные работы / 2024—2026',heroRole:'Много проектов — к каждому свой подход',introLine:'Привет, я Алиса Васильева.',heroTitle:'Смотрите, как идеи становятся продуктами.',heroDescription:'Много проектов в продуктовом, веб- и игровом дизайне. К каждому свой подход.',viewProjects:'Все проекты <span aria-hidden="true">↗</span>',scrollExplore:'Листайте ниже',introSummary:'От запутанного процесса — к понятному следующему шагу.',expertiseLabel:'Экспертиза',expertiseTitle:'Что я привношу<br>в команду.',skill1Title:'Исследование и стратегия',skill1Text:'Соединяю исследования, бизнес-цели и технические ограничения в ясное продуктовое направление.',skill2Title:'Сценарии и взаимодействие',skill2Text:'Упрощаю сложные задачи с помощью архитектуры, состояний интерфейса и реалистичных прототипов.',skill3Title:'Системы и запуск',skill3Text:'Создаю масштабируемые дизайн-системы и работаю с разработчиками до запуска и проверки качества.',projectsLabel:'Избранные проекты',projectsTitle:'Работа в контексте.',projectsLead:'Продуктовые интерфейсы, сайты и игровые проекты.',aboutLabel:'Обо мне',aboutTitle:'Дизайнер, который вникает в задачу.',aboutText:'Я Senior Product Designer с опытом более 4 лет в B2B и B2C SaaS, FinTech, Web3 и электронной коммерции. Работала над 30+ цифровыми продуктами и вела 15+ проектов от исследования до запуска.',productsStat:'цифровых продуктов',projectsStat:'проектов от начала до конца',yearsStat:'года в продуктовом дизайне',contactMe:'Написать мне <span aria-hidden="true">↗</span>',contactLabel:'Контакты',contactTitle:'Есть сложная<br>задача?',backTop:'Наверх ↑',backProjects:'← Все проекты',aboutProject:'О проекте',designFocus:'Дизайн-фокус',outcome:'Решение',nextProject:'Следующий проект',visitSite:'Открыть сайт ↗'}
};

let lang = 'en';
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
try { lang = localStorage.getItem('alisa-portfolio-v2-language') === 'ru' ? 'ru' : 'en'; } catch (_) {}
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asset = path => A + encodeURI(path).replace(/#/g,'%23');
const projectLink = p => '#project/' + p.slug;

let activeFilter='all';
const workOrder=['renovation','ego-digital','edchess','cosmopet','angazhement','starpay','nexis','nimfai','game-interfaces'];
const workMeta={
 'renovation':{filters:['product'],tags:['B2B2C','Product & UX'],title:{en:'Real Estate Renovation Platform',ru:'Платформа реновации недвижимости'},metrics:[['3 role-specific journeys','3 маршрута для разных ролей'],['6 stages made visible','6 этапов проекта на виду']]},
 'ego-digital':{filters:['web'],tags:['Web & Content','B2C'],title:{en:'EGO Digital — Corporate Website',ru:'Корпоративный сайт — EGO Digital'}},
 'edchess':{filters:['product','game'],tags:['Product & UX','Game UI'],title:{en:'EdChess — a Chess Game',ru:'EdChess — шахматная игра'}},
 'cosmopet':{filters:['product','web'],tags:['E-Commerce','Product & UX'],title:{en:'Cosmopet — Pet Supplies',ru:'Cosmopet — товары для животных'}},
 'angazhement':{filters:['product','web'],tags:['E-Commerce','Web & Content'],title:{en:'Furniture Store',ru:'Магазин мебели'}},
 'starpay':{filters:['product','web'],tags:['B2C','Product & UX','Web & Content'],title:{en:'StarPay — Payment Service',ru:'StarPay — платёжный сервис'}},
 'nexis':{filters:['product'],tags:['Product & UX','FinTech'],title:{en:'Nexis — Trading Concept',ru:'Nexis — концепт трейдинга'}},
 'nimfai':{filters:['web'],tags:['Web & Content','AI'],title:{en:'NimfAI — Voice Agents',ru:'NimfAI — голосовые агенты'}},
 'game-interfaces':{filters:['game','other'],tags:['Game UI','Visual Design'],title:{en:'Game Interfaces',ru:'Игровые интерфейсы'}}
};
const caseFacts={
  renovation:{role:['Product designer','Продуктовый дизайнер'],type:'B2B2C-платформа'},
  'ego-digital':{role:['UX/UI designer','UX/UI-дизайнер'],type:'Корпоративный сайт'},
  edchess:{role:['Game UX/UI designer','UX/UI-дизайнер игры'],type:'Игра в Telegram'},
  cosmopet:{role:['UX/UI designer','UX/UI-дизайнер'],type:'Интернет-магазин'},
  angazhement:{role:['UX/UI designer','UX/UI-дизайнер'],type:'Интернет-магазин'},
  starpay:{role:['UX/UI designer','UX/UI-дизайнер'],type:'Сайт платёжного сервиса'},
  nexis:{role:['Product & visual designer','Продуктовый и визуальный дизайнер'],type:'Концепт финтех-сервиса'},
  nimfai:{role:['Web designer','Веб-дизайнер'],type:'Концепт сайта AI-платформы'},
  'game-interfaces':{role:['Game UI & visual design','Игровой UI и визуальный дизайн'],type:'Концепт и учебная работа'}
};
function renderGrid(){
  const list=workOrder.map(slug=>projects.find(p=>p.slug===slug)).filter(Boolean).filter(p=>activeFilter==='all'||workMeta[p.slug].filters.includes(activeFilter));
  document.getElementById('projectGrid').innerHTML=list.map(p=>{
    const m=workMeta[p.slug], title=m.title[lang], summary=p[lang].intro;
    const chips=(m.metrics||[]).map(v=>`<span>${esc(v[lang==='ru'?1:0])}</span>`).join('');
    const preview=p.slug==='game-interfaces'?`<div class="project-preview project-preview--duo"><img src="${asset('mines/cover.png')}" alt="Mines" loading="lazy"><img src="${asset('level-complete/cover.png')}" alt="Level Complete" loading="lazy"></div>`:`<div class="project-preview"><img src="${asset(p.cover)}" alt="${esc(title)}" loading="lazy"></div>`;
    return `<article class="project-tile"><a href="${projectLink(p)}" aria-label="${esc(title)}">${preview}<div class="project-tags">${m.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div><h2>${esc(title)}</h2><p>${esc(summary)}</p><div class="project-values">${chips}</div><span class="project-open" aria-hidden="true"><img src="assets/button-project.svg" alt=""></span></a></article>`;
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

function flowSketch(kind,step){
  const line=(x,y,w,h=7,fill='#d8d8d8')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}"/>`;
  let content='';
  if(kind==='chess'){
    for(let row=0;row<4;row++)for(let col=0;col<4;col++)content+=`<rect x="${68+col*25}" y="${34+row*25}" width="25" height="25" fill="${(row+col)%2?'#eeaae9':'#faf2fa'}"/>`;
    content+=`<circle cx="${83+step*25}" cy="71" r="7" fill="#1b1b1b"/><circle cx="132" cy="107" r="7" fill="#fff" stroke="#333"/>`;
  }else if(kind==='exchange'){
    content+=line(28,39,52,8,'#a2a2a2')+line(28,60,82)+`<path d="M28 113 55 96 73 102 101 72 128 82 159 48 203 65" fill="none" stroke="#ef84e7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`+line(28,126,173,4);
  }else if(kind==='shop'||kind==='furniture'){
    for(let i=0;i<3;i++)content+=`<rect x="${27+i*64}" y="43" width="52" height="69" rx="8" fill="${i===step%3?'#f3d6f2':'#ededed'}"/><circle cx="${53+i*64}" cy="70" r="15" fill="#fff" opacity=".8"/>`+line(31+i*64,119,43,5);
  }else if(kind==='agent'){
    content+=`<rect x="25" y="38" width="112" height="25" rx="12" fill="#eee"/><rect x="68" y="70" width="137" height="25" rx="12" fill="#f3d6f2"/><rect x="25" y="102" width="125" height="24" rx="12" fill="#eee"/>`;
  }else if(kind==='game'){
    content=step===0?`<circle cx="115" cy="82" r="40" fill="#f0d0ee"/><path d="M96 90 109 103 138 69" fill="none" stroke="#222" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`:`<rect x="48" y="50" width="35" height="35" rx="9" fill="#f0d0ee"/><circle cx="116" cy="67" r="18" fill="#f0d0ee"/><path d="M163 50h24v34h-24z" fill="#f0d0ee"/>`;
  }else{
    content+=line(27,38,99,10,'#b8b8b8')+line(27,55,71);
    if(step%4===0)content+=`<rect x="27" y="79" width="78" height="49" rx="9" fill="#eee"/><rect x="113" y="79" width="87" height="49" rx="9" fill="#f3d6f2"/>`+line(35,112,52,5,'#bbb')+line(122,112,61,5,'#d583d0');
    if(step%4===1)content+=`<rect x="27" y="80" width="173" height="47" rx="9" fill="#f3d6f2"/>`+line(39,94,121,7,'#fff')+line(39,109,103,6,'#fff')+line(39,123,141,3,'#ca73c5');
    if(step%4===2)content+=`<rect x="27" y="78" width="173" height="51" rx="9" fill="#f4f4f4"/>`+line(46,88,134,6,'#c8c8c8')+`<circle cx="38" cy="107" r="5" fill="#ef8ee8"/>`+line(50,104,114,6)+`<circle cx="38" cy="121" r="5" fill="#fff" stroke="#aaa"/>`+line(50,118,85,6);
    if(step%4===3)content+=`<rect x="27" y="79" width="173" height="30" rx="9" fill="#f4f4f4"/>`+line(39,91,104,6)+`<rect x="94" y="116" width="106" height="19" rx="9" fill="#ef8ee8"/>`;
  }
  return `<svg viewBox="0 0 230 158" aria-hidden="true" focusable="false"><rect x="1" y="1" width="228" height="156" rx="17" fill="#fff" stroke="#e4e4e4"/><rect x="1" y="1" width="228" height="23" rx="17" fill="#f6f6f6"/><circle cx="16" cy="13" r="3" fill="#ef8ee8"/><circle cx="27" cy="13" r="3" fill="#d6d6d6"/><circle cx="38" cy="13" r="3" fill="#d6d6d6"/>${content}</svg>`;
}

function renderCase(p){
  if(p.slug==='renovation'){renderRealEstateCase(p);return;}
  const isRu=lang==='ru', isGame=p.slug==='game-interfaces', c=p[lang], title=workMeta[p.slug]?.title[lang]||p.title;
  const idx=projects.indexOf(p), next=projects[(idx+1)%projects.length];
  const extra=caseExtras[p.slug], journey=caseJourneys[p.slug][lang], decisions=caseDecisions[p.slug][lang];
  const label=isRu?{
    back:'← Все проекты',role:'Роль',type:'Формат',period:'Период',next:'Следующий проект',
    nav:['Задача',isGame?'Элементы':'Сценарий','Решения','Экраны','Итог'],
    sections:['Контекст и задача',isGame?'Два визуальных подхода':'Путь пользователя','Ключевые решения','Выборка экранов','Что получилось'],
    problem:'Проблема',solution:'Решение',
    focus:'Фокус работы',screens:'Экраны показывают только те части работы, которые раскрывают решения выше.'
  }:{
    back:'← All projects',role:'Role',type:'Project type',period:'Period',next:'Next project',
    nav:['Challenge',isGame?'Elements':'Journey','Decisions','Screens','Outcome'],
    sections:['Context and challenge',isGame?'Two visual directions':'The user journey','Key decisions','Selected screens','What the design delivered'],
    problem:'Problem',solution:'Solution',
    focus:'Design focus',screens:'These screens show the parts of the work that make the decisions above concrete.'
  };
  const ids=['case-context','case-flow','case-solution','case-screens','case-impact'];
  const section=(id,num,heading,body)=>`<section class="re-section case-chapter" id="${id}"><div class="case-chapter-heading"><span>${num}</span><h2>${esc(heading)}</h2></div>${body}</section>`;
  const decision=([problem,solution])=>`<div class="re-decision"><div class="re-problem"><span>${label.problem}</span><p>${esc(problem)}</p></div><span class="re-decision-arrow" aria-hidden="true">→</span><div class="re-solution"><span aria-hidden="true">✓</span><div><small>${label.solution}</small><p>${esc(solution)}</p></div></div></div>`;
  const media=(index)=>{
    const [type,path,poster]=p.media[index], caption=extra.captions[lang][index]||title;
    const content=type==='video'?`<video controls muted playsinline preload="metadata" poster="${asset(poster||p.cover)}" aria-label="${esc(caption)}"><source src="${asset(path)}" type="video/mp4"></video>`:`<img src="${asset(path)}" alt="${esc(caption)}" loading="lazy">`;
    return `<figure class="re-media case-gallery-item"><div class="re-image-frame">${content}</div><figcaption>${esc(caption)}</figcaption></figure>`;
  };
  const gallery=(caseGallerySelection[p.slug]||p.media.map((_,i)=>i)).map(i=>`${p.slug==='game-interfaces'&&i===2?'<h3 class="case-gallery-group">Level Complete · study</h3>':''}${media(i)}`).join('');
  const hero=p.slug==='game-interfaces'?`<div class="re-image-frame case-duo-hero"><img src="${asset('mines/hero.png')}" alt="Mines"><img src="${asset('level-complete/hero.png')}" alt="Level Complete"></div>`:`<div class="re-image-frame"><img src="${asset(p.hero)}" alt="${esc(extra.hero[lang])}"></div>`;
  const liveLink=p.link?`<a class="case-visit" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${p.linkLabel?.[lang]||ui[lang].visitSite}</a>`:'';
  const view=document.getElementById('caseView');
  view.dataset.project=p.slug;
  view.innerHTML=`
    <div class="case-nav re-nav"><a href="#projects">${label.back}</a><span>${String(idx+1).padStart(2,'0')} / ${String(projects.length).padStart(2,'0')}</span></div>
    <header class="case-feature re-feature"><div class="case-kicker">${p.tags.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}<span>${esc(p.year)}</span></div><h1>${esc(title)}</h1><p>${esc(c.intro)}</p></header>
    <div class="re-container">
      <figure class="re-media re-hero-media">${hero}<figcaption>${esc(extra.hero[lang])}</figcaption></figure>
      <div class="case-facts re-facts"><div><span>${label.role}</span><strong>${esc(caseFacts[p.slug].role[isRu?1:0])}</strong></div><div><span>${label.type}</span><strong>${esc(isRu?caseFacts[p.slug].type:p.category)}</strong></div><div><span>${label.period}</span><strong>${esc(p.year)}</strong></div>${liveLink}</div>
      <nav class="case-toc re-toc" aria-label="${isRu?'Разделы кейса':'Case sections'}">${label.nav.map((name,i)=>`<button type="button" data-case-jump="${ids[i]}">${esc(name)}</button>`).join('')}</nav>
      ${section(ids[0],'01',label.sections[0],`<p class="re-lead">${esc(c.about)}</p><div class="re-callout"><strong>${label.focus}:</strong> ${esc(c.focus)}</div>`)}
      ${section(ids[1],'02',label.sections[1],`<p class="re-lead">${esc(isGame?(isRu?'Две работы сопоставлены по роли игрового экрана, визуальных элементов и момента завершения уровня.':'The two studies are compared through the roles of the game screen, visual elements and level completion.'):(isRu?'Сценарий связывает точку входа, основное действие и следующий шаг.':'The journey connects the entry point, the main task and what happens next.'))}</p><ol class="re-flow-list">${journey.map((step,i)=>`<li><span>${String(i+1).padStart(2,'0')}</span><strong>${esc(step)}</strong></li>`).join('')}</ol>`)}
      ${section(ids[2],'03',label.sections[2],`<div class="case-decisions">${decisions.map(decision).join('')}</div>`)}
      ${section(ids[3],'04',label.sections[3],`<p class="re-support-copy">${label.screens}</p>${p.slug==='game-interfaces'?'<h3 class="case-gallery-group">Mines · concept</h3>':''}<div class="case-curated-gallery">${gallery}</div>`)}
      <section class="case-impact-section re-impact case-chapter" id="${ids[4]}"><div class="case-chapter-heading"><span>05</span><h2>${esc(label.sections[4])}</h2></div><p class="re-lead">${esc(c.note)}</p><ul class="case-deliverables">${c.outcomes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
    </div>
    <a class="case-next" href="${projectLink(next)}"><span>${label.next}</span><strong>${esc(workMeta[next.slug]?.title[lang]||next.title)}</strong><span class="case-next-arrow" aria-hidden="true">↗</span></a>`;
  document.title=title+' — '+(isRu?'Алиса Васильева':'Alisa Vasileva');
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
  const toc=document.querySelector('#caseView .case-toc');
  if(!toc)return;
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

function route(){
  const hash=decodeURIComponent(location.hash.slice(1));
  const requestedSlug=hash.startsWith('project/')?hash.slice(8):'';
  const slug=['mines','level-complete'].includes(requestedSlug)?'game-interfaces':requestedSlug;
  if(slug!==requestedSlug)history.replaceState(null,'','#project/'+slug);
  const p=projects.find(x=>x.slug===slug);
  document.getElementById('homeView').hidden=!!p;
  document.getElementById('caseView').hidden=!p;
  document.body.classList.toggle('case-open',!!p);
  requestAnimationFrame(updateFilterDock);
  if(p){
    renderCase(p);
    document.documentElement.style.scrollBehavior='auto';
    window.scrollTo(0,0);
    requestAnimationFrame(()=>{document.documentElement.style.scrollBehavior='';updateActiveCaseTab();});
  }else{document.title=lang==='ru'?'Алиса Васильева — дизайнер цифровых продуктов':'Alisa Vasileva — Product Designer';if(hash&&hash!=='home'){requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());}else if(hash==='home'){window.scrollTo(0,0);}}
}

function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=ui[lang][el.dataset.i18n];});
  document.querySelectorAll('[data-copy-en]').forEach(el=>{el.textContent=el.dataset['copy'+(lang==='ru'?'Ru':'En')];});
  document.querySelectorAll('[data-alt-en]').forEach(el=>{el.alt=el.dataset['alt'+(lang==='ru'?'Ru':'En')];});
  document.querySelectorAll('[data-aria-en]').forEach(el=>{el.setAttribute('aria-label',el.dataset['aria'+(lang==='ru'?'Ru':'En')]);});
  renderGrid();
  try{localStorage.setItem('alisa-portfolio-v2-language',lang);}catch(_){}
  route();
}

document.getElementById('year').textContent=new Date().getFullYear();
renderGrid();
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  activeFilter=b.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));
  renderGrid();
  const area=document.querySelector('.work-area');
  const grid=document.getElementById('projectGrid');
  requestAnimationFrame(()=>{
    if(getComputedStyle(area).overflowY==='auto'){
      area.scrollTo({top:area.scrollTop+grid.getBoundingClientRect().top-area.getBoundingClientRect().top-12,behavior:'instant'});
    }else{
      window.scrollTo({top:window.scrollY+grid.getBoundingClientRect().top-document.getElementById('siteHeader').offsetHeight-12,behavior:'instant'});
    }
    updateFilterDock();
  });
}));
document.querySelector('.work-area').addEventListener('scroll',updateFilterDock,{passive:true});
window.addEventListener('scroll',()=>{updateFilterDock();requestCaseTabUpdate();},{passive:true});
window.addEventListener('resize',()=>{updateRailStickyTop();updateFilterDock();requestCaseTabUpdate();});
window.addEventListener('hashchange',route);
window.addEventListener('load',()=>{if(location.hash.startsWith('#project/'))window.scrollTo({top:0,behavior:'instant'});});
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
