const realEstateCopy={
  ru:{
    title:'Платформа реновации недвижимости',
    intro:'B2B2C-продукт для долгого и многостороннего процесса реновации. Я связала поиск дома, статусы проекта и действия участников в понятные маршруты для жильцов, девелоперов и юристов.',
    nav:['Задача','Маршруты','Поиск','Статусы','Команда','Итог'],
    sections:['Один проект — три точки зрения','Разные маршруты, общая логика','Найти дом и понять, что происходит','Статус должен вести к действию','Работа команды и проверка','Что получилось'],
    back:'← Все проекты',next:'Следующий проект',role:'Роль',format:'Формат',period:'Период',
    context:'Реновация занимает годы. При этом человек обычно приходит в продукт с коротким вопросом: «Что происходит с моим домом?» Команда проекта работает с другой глубиной: регистрация организации, данные объекта, участники, документы и переходы между этапами. Нужно было соединить эти уровни без перегрузки интерфейса жильца.',
    challenge:'Продуктовый принцип: сначала ответ на вопрос пользователя, затем ровно то действие, которое доступно ему в текущем состоянии проекта.',
    roles:[['Жилец','Найти дом, проверить этап, присоединиться или выполнить действие'],['Девелопер','Представить компанию и работать с проектами'],['Юрист','Ориентироваться в проектах, заявках и материалах']],
    research:'На основе интервью со стейкхолдерами и командой разработки я разделила задачи по ролям и состояниям. Ниже показана выборка решений; полный набор экранов и внутренняя логика доступа остаются за рамками кейса.',
    flowIntro:'В основе — один проект, но разные точки входа. Жилец начинает с адреса, представитель компании — с организации, администратор — с очереди на проверку. Это помогло не смешивать публичный поиск, личные проекты и рабочие задачи команды.',
    flows:[
      {role:'Жилец',goal:'Ответить на вопрос о своём доме.',steps:['Поиск адреса','Результат и статус','Моя связь с проектом','Доступное действие']},
      {role:'Девелопер',goal:'Создать рабочий контекст компании.',steps:['Найти или создать компанию','Заполнить профиль','Перейти к проектам','Подать данные']},
      {role:'Юрист',goal:'Работать с проектом в своей роли.',steps:['Профиль организации','Доступные проекты','Заявка или материалы','Состояние рассмотрения']}
    ],
    searchIntro:'Название проекта человек может не знать, адрес — знает. Поэтому поиск начинается с города, улицы и номера дома. Я отделила его от блока «Мои проекты»: найденный по адресу дом не обязательно уже связан с пользователем.',
    searchProblem:'Если смешать поиск и личные проекты, непонятно, найден ли дом, участвует ли человек в проекте и почему ему предлагают конкретное действие.',
    searchSolution:'Отдельные состояния для ввода адреса и результатов. В найденной карточке видны адрес, стадия и действие по контексту: присоединиться, продолжить начатое или создать проект.',
    searchVideo:'Поиск проекта — сценарий в движении',
    searchDesktopTitle:'Десктоп: поиск и «Мои проекты»',
    searchDesktopIntro:'Адресная форма остаётся на виду. Ниже — проекты, с которыми человек уже связан: черновик, проверка или возврат на исправление. Статус и действие на каждой карточке подсказывают следующий шаг. Найденные по адресу проекты и варианты присоединения показаны отдельно на мобильных экранах ниже.',
    searchMobileTitle:'Мобильные состояния подтверждают логику',
    cardsIntro:'После поиска главный вопрос меняется: «Что мне делать сейчас?» Карточка не должна одинаково звать всех к участию. На ней важны стадия проекта и состояние человека относительно него.',
    cardsProblem:'Одна универсальная карточка скрывала бы разницу между проектом на модерации, уже доступным проектом и следующим этапом длинного процесса.',
    cardsSolution:'В списке проект получает явный статус и основное действие. Внутри проекта дорожная карта показывает завершённые и будущие этапы; текущий этап выделен отдельно.',
    teamIntro:'Для представителей компаний вход начинается с проверки: организация уже есть в системе или её нужно создать. Поэтому существующую компанию можно найти по номеру, а для новой предусмотрен отдельный профиль.',
    teamProblem:'Когда проект попадает на проверку, администратору нужно сравнить записи и принять решение по каждой из них, не открывая подряд все проекты.',
    teamSolution:'Очередь показывает адрес, этап, дату, ключевые параметры объекта и действие «проверить/одобрить». Детальный экран остаётся следующим уровнем работы, поэтому в кейсе показываю только обзор.',
    resultLead:'В рамках работы я спроектировала ролевые маршруты, адресный поиск и состояния результатов, карточки и статусы проектов, дорожная карта из шести этапов, регистрация компании и очередь проверки. Здесь показана небольшая выборка из 170 переданных изображений макетов и состояний. Данных о результатах после запуска нет, поэтому количественный эффект не заявляю.',
    metrics:[['3','ролевых маршрута'],['6','этапов в дорожной карте'],['170','изображений в исходной подборке']],
    missingTitle:'Что ещё нужно для финальной версии кейса',
    missing:['Десктопная выдача после успешного поиска по адресу, если такой экран есть: присланный макет показывает «Мои проекты» и их статусы.','Отдельное состояние «ничего не найдено» именно для адресного поиска. Экран «Нет моих проектов» решает другую задачу.','Подтверждённые метрики после запуска и точное число уникальных экранов, если захотите добавить количественный итог.'],
    labels:{problem:'Проблема',solution:'Решение',desktop:'Готовый десктопный экран: поиск по адресу и «Мои проекты»',desktopDraft:'Состояния карточек после поиска',desktopSuccess:'Десктоп: черновик, проверка и возврат на исправление',mobileInput:'Подсказки при вводе адреса',mobileResults:'Результаты: разные действия для одного адреса',moderation:'Карточка проекта на модерации',myProjects:'Карточки в «Моих проектах»',roadmap:'Дорожная карта: текущий и будущие этапы',companyFind:'Поиск существующей компании',companyCreate:'Создание профиля новой компании',admin:'Очередь проектов на проверку',prototype:'Схема · заменить финальным экраном',results:'Результаты поиска',found:'Найден проект по адресу',join:'Присоединиться',continue:'Продолжить заявку',stage:'Выбор представителей'}
  },
  en:{
    title:'Real Estate Renovation Platform',
    intro:'A B2B2C product for a long, multi-party renovation process. I connected address search, project status and participant actions into clear journeys for residents, developers and lawyers.',
    nav:['Challenge','Journeys','Search','States','Team','Outcome'],
    sections:['One project, three perspectives','Distinct journeys, shared logic','Find a building and understand its status','A status should lead to an action','Team workflows and review','What the design delivered'],
    back:'← All projects',next:'Next project',role:'Role',format:'Format',period:'Period',
    context:'Renovation can take years, but a resident usually arrives with a short question: “What is happening to my building?” The project team works at a different depth: organization registration, building data, participants, documents and stage changes. The design needed to connect these levels without burdening the resident view.',
    challenge:'Product principle: answer the user’s question first, then show the one action available at this project stage.',
    roles:[['Resident','Find a building, check its stage, join or take action'],['Developer','Set up a company profile and work with projects'],['Lawyer','Navigate projects, applications and materials']],
    research:'After interviews with stakeholders and developers, I mapped tasks by role and project state. This case shows selected decisions; the complete screen set and detailed access rules stay outside the portfolio.',
    flowIntro:'The project is shared, but entry points differ. A resident starts with an address, a company representative with an organization, and an administrator with a review queue. This separates public search, personal projects and operational tasks.',
    flows:[
      {role:'Resident',goal:'Find out what is happening to their building.',steps:['Search address','Result and status','Relationship to project','Available action']},
      {role:'Developer',goal:'Establish the company workspace.',steps:['Find or create company','Complete profile','Open projects','Submit details']},
      {role:'Lawyer',goal:'Work with a project in their role.',steps:['Organization profile','Available projects','Application or materials','Review state']}
    ],
    searchIntro:'People may not know a project name, but they know an address. Search therefore starts with city, street and building number. I kept it separate from “My projects”: finding a building does not mean the person is already connected to it.',
    searchProblem:'When search and personal projects blend together, it is unclear whether a building was found, whether the person participates, or why a particular action is offered.',
    searchSolution:'Separate address-entry and result states. A result card shows address, stage and a contextual action: join, resume an application or create a project.',
    searchVideo:'Project search in motion',
    searchDesktopTitle:'Desktop: search and My projects',
    searchDesktopIntro:'The address form stays visible. Below it are projects the person is already connected to: draft, review and correction states. Each card pairs its status with the next action. Address search results and options for joining a project appear separately in the mobile screens below.',
    searchMobileTitle:'Mobile states show the underlying logic',
    cardsIntro:'After search, the question becomes “What should I do now?” A card should not invite everyone to the same action. It must reflect the project stage and the person’s relationship to it.',
    cardsProblem:'A universal card would blur the difference between moderation, an active project and the next step in a long process.',
    cardsSolution:'The list card shows a clear status and primary action. Inside the project, a roadmap separates completed, current and upcoming stages.',
    teamIntro:'For company representatives, entry starts with a check: does the organization already exist, or should it be created? An existing company can be found by number; a new one gets its own profile.',
    teamProblem:'When a project reaches review, an administrator needs to compare records and decide which to open, without inspecting every project first.',
    teamSolution:'The queue surfaces address, stage, date, key building facts and a review action. A detail view supports deeper work, so this case shows only the overview.',
    resultLead:'My work covers role-specific journeys, address search and result states, project cards and statuses, a six-stage roadmap, company registration and a review queue. This case shows a small selection from 170 supplied design images and states. Post-launch outcome data is not available, so I do not claim quantitative impact.',
    metrics:[['3','role-specific journeys'],['6','roadmap stages'],['170','images in the source set']],
    missingTitle:'What is still needed for the final case',
    missing:['A desktop view of successful address search results, if one exists: the supplied screen shows My projects and their statuses.','A true “no address found” state. “No projects” is a different state.','Verified post-launch metrics and the exact count of unique screens, if a numerical outcome is useful.'],
    labels:{problem:'Problem',solution:'Solution',desktop:'Finished desktop screen: address search and My projects',desktopDraft:'Project card states after search',desktopSuccess:'Desktop: draft, review and correction states',mobileInput:'Address suggestions while typing',mobileResults:'Results: different actions for one address',moderation:'Project card under review',myProjects:'Cards in My projects',roadmap:'Roadmap: current and upcoming stages',companyFind:'Find an existing company',companyCreate:'Create a new company profile',admin:'Projects awaiting review',prototype:'Schematic · replace with final screen',results:'Search results',found:'Project found at this address',join:'Join project',continue:'Resume application',stage:'Representative selection'}
  }
};

function renderRealEstateCase(p){
  const c=realEstateCopy[lang], next=projects[(projects.indexOf(p)+1)%projects.length];
  const section=(id,num,title,body)=>`<section class="re-section case-chapter" id="${id}"><div class="case-chapter-heading"><span>${num}</span><h2>${esc(title)}</h2></div>${body}</section>`;
  const media=(path,label,kind='')=>`<figure class="re-media ${kind}"><div class="re-image-frame"><img src="${asset(path)}" alt="${esc(label)}" loading="lazy"></div><figcaption>${esc(label)}</figcaption></figure>`;
  const decision=(problem,solution)=>`<div class="re-decision"><div class="re-problem"><span>${esc(c.labels.problem)}</span><p>${esc(problem)}</p></div><span class="re-decision-arrow" aria-hidden="true">→</span><div class="re-solution"><span aria-hidden="true">✓</span><div><small>${esc(c.labels.solution)}</small><p>${esc(solution)}</p></div></div></div>`;
  const headings=['case-context','case-flow','case-search','case-cards','case-admin','case-impact'];
  const roleCards=c.roles.map(([role,task])=>`<div class="re-role"><strong>${esc(role)}</strong><p>${esc(task)}</p></div>`).join('');
  const flowCards=c.flows.map((flow,i)=>`<article class="re-persona-flow"><div class="re-persona-head"><span>0${i+1}</span><div><h3>${esc(flow.role)}</h3><p>${esc(flow.goal)}</p></div></div><ol>${flow.steps.map((step,j)=>`<li><span>${j+1}</span>${esc(step)}</li>`).join('')}</ol></article>`).join('');
  const caseView=document.getElementById('caseView');
  caseView.dataset.project=p.slug;
  caseView.innerHTML=`
    <div class="case-nav re-nav"><a href="#projects">${c.back}</a><span>01 / ${String(projects.length).padStart(2,'0')}</span></div>
    <header class="case-feature re-feature"><div class="case-kicker"><span>B2B2C</span><span>Product & UX</span><span>${esc(p.year)}</span></div><h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p></header>
    <div class="re-container">
      ${media(p.hero,c.title,'re-hero-media')}
      <div class="case-facts re-facts"><div><span>${c.role}</span><strong>${esc(caseFacts.renovation.role[lang==='ru'?1:0])}</strong></div><div><span>${c.format}</span><strong>B2B2C</strong></div><div><span>${c.period}</span><strong>${esc(p.year)}</strong></div></div>
      <nav class="case-toc re-toc" aria-label="${lang==='ru'?'Разделы кейса':'Case sections'}">${c.nav.map((name,i)=>`<button type="button" data-case-jump="${headings[i]}">${esc(name)}</button>`).join('')}</nav>
      ${section('case-context','01',c.sections[0],`<p class="re-lead">${esc(c.context)}</p><div class="re-role-grid">${roleCards}</div><div class="re-callout">${esc(c.challenge)}</div><p class="re-research-note">${esc(c.research)}</p>`)}
      ${section('case-flow','02',c.sections[1],`<p class="re-lead">${esc(c.flowIntro)}</p><div class="re-persona-flows">${flowCards}</div>`)}
      ${section('case-search','03',c.sections[2],`<p class="re-lead">${esc(c.searchIntro)}</p>${decision(c.searchProblem,c.searchSolution)}<div class="re-video"><div class="re-video-heading"><strong>${esc(c.searchVideo)}</strong><span>00:12 · UX walkthrough</span></div><video autoplay muted loop playsinline controls preload="auto" poster="${asset('renovation-cover.png')}" aria-label="${esc(c.searchVideo)}"><source src="${asset('project-search.mp4')}" type="video/mp4"><a href="${asset('project-search.mp4')}" download>${lang==='ru'?'Скачать видео':'Download video'}</a></video></div><h3 class="re-subhead">${esc(c.searchDesktopTitle)}</h3><p class="re-support-copy">${esc(c.searchDesktopIntro)}</p><div class="re-visual-grid re-visual-grid--desktop">${media('desktop-success.png',c.labels.desktopSuccess,'re-landscape')}</div><h3 class="re-subhead">${esc(c.searchMobileTitle)}</h3><div class="re-visual-grid re-visual-grid--two">${media('search-address.png',c.labels.mobileInput,'re-phone')}${media('mobile-search-results.png',c.labels.mobileResults,'re-phone')}</div>`)}
      ${section('case-cards','04',c.sections[3],`<p class="re-lead">${esc(c.cardsIntro)}</p>${decision(c.cardsProblem,c.cardsSolution)}<div class="re-visual-grid re-visual-grid--three">${media('project-moderation.png',c.labels.moderation,'re-phone')}${media('mobile-my-projects.png',c.labels.myProjects,'re-phone')}${media('project-roadmap.png',c.labels.roadmap,'re-phone')}</div>`)}
      ${section('case-admin','05',c.sections[4],`<p class="re-lead">${esc(c.teamIntro)}</p><div class="re-visual-grid re-visual-grid--two">${media('company-find.png',c.labels.companyFind,'re-phone re-company')}${media('company-create.png',c.labels.companyCreate,'re-phone re-company')}</div>${decision(c.teamProblem,c.teamSolution)}${media('admin-review.png',c.labels.admin,'re-landscape')}`)}
      <section class="case-impact-section re-impact case-chapter" id="case-impact"><div class="case-chapter-heading"><span>06</span><h2>${esc(c.sections[5])}</h2></div><p>${esc(c.resultLead)}</p><div class="case-impact-section-values">${c.metrics.map(([value,label])=>`<div><strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join('')}</div></section>
      <details class="re-edit-notes"><summary>${esc(c.missingTitle)}</summary><ul>${c.missing.map(item=>`<li>${esc(item)}</li>`).join('')}</ul></details>
    </div>
    <a class="case-next" href="${projectLink(next)}"><span>${c.next}</span><strong>${esc(workMeta[next.slug]?.title[lang]||next.title)}</strong><span class="case-next-arrow" aria-hidden="true">↗</span></a>`;
  document.title=c.title+' — '+(lang==='ru'?'Алиса Васильева':'Alisa Vasileva');
}
