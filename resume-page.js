// Resume page (#resume). Facts come from Alisa's CV files; edit the text here for both languages.
// After an edit, regenerate the downloadable PDFs: print /?lang=en#resume and /?lang=ru#resume to PDF.
const resumeLinks={
  telegram:'https://t.me/aalicedesign',
  linkedin:'https://www.linkedin.com/in/alisa-vasileva-742667119/',
  email:'vasalice25@gmail.com'
};
const resumeCopy={
  en:{
    name:'Alisa Vasileva',role:'Lead UX/UI & Product Designer',status:'open to work',download:'Download PDF',
    summary:'I take products from an ambiguous problem to research, clear user flows, prototypes, polished interfaces and developer handoff. I combine hands-on design with team leadership, and I use AI tools to speed up ideation and prototyping.',
    metrics:[['5+','years of commercial experience'],['30+','digital products'],['15+','projects led end to end'],['10','projects run at the same time as a manager']],
    titles:{experience:'Experience',skills:'Skills',tools:'Tools',industries:'Industries',education:'Education',languages:'Languages'},
    jobs:[
      {period:'2026',length:'2 months',role:'Project Manager',company:'Geeks Arts',type:'project-based',points:[
        'Managed 10 projects for international clients at the same time, with all communication in English.',
        'Ran planning and tracking in Asana: tasks, priorities, deadlines and statuses.',
        'Coordinated the team, kept projects moving and recruited new people.']},
      {period:'2024–2026',role:'Senior UX/UI Designer, Team Lead',company:'EGO Digital',links:[['Company website','https://ego-digital.com/']],points:[
        'Led UX/UI for international clients, including projects involving IBM: from complex requirements to production-ready interfaces.',
        'Led 4–5 designers: set priorities, delegated tasks, mentored and ran design reviews.',
        'As a designer, worked on 5–6 products in parallel, side by side with developers.',
        'Owned UX/UI from product discovery and user flows to high-fidelity prototypes and handoff.',
        'Used product metrics and user behavior insights to find UX issues and improve user journeys.',
        'Ran design QA after handoff, so the released product matched the design.',
        'Redesigned and launched the agency’s website around its AI-first positioning, with clearer paths to enquiry.']},
      {period:'2022–2024',role:'UX/UI Designer, Web3 / Crypto',company:'Roobinium',links:[['Company website','https://roobinium.io/']],points:[
        'Led 15+ full-cycle projects, from user research and UX architecture to UI and developer handoff.',
        'Designed the EdChess Telegram game from first concept to launch. It later reached 75K+ registered wallets and about 18K monthly active users.',
        'Shaped its user journeys, game screens and gamification.',
        'Defined visual direction and design strategy for 10+ startups, including 5+ Web3 and crypto games.',
        'Created guidelines and component libraries for 5+ Web3 and FinTech startups.',
        'Ran design reviews and mentored junior designers and interns.']},
      {period:'2023–2024',role:'UX/UI Design Teacher',company:'Code & Puzzle',links:[['Code website','https://code-edu.ru/'],['Puzzle website','https://puzzle-edu.ru/']],points:[
        'Co-developed and taught a full UX/UI course, from design basics to a portfolio, for teenagers from orphanages and remote regions of Russia.',
        'Mentored 3 students who went on to get their first design internships.']},
      {period:'2021 – now',role:'UX/UI Designer',company:'Freelance',points:[
        'Led 20+ digital products from research to release.',
        'Built project teams of designers and developers and owned quality and deadlines.',
        'Ran UX audits and usability tests, defined redesign strategies and improved flows for conversion.',
        'Designed gamified Telegram mini apps with engagement and retention mechanics.']}
    ],
    skills:[
      ['Research and product UX','UX research, competitor analysis, usability testing, UX audits, JTBD, customer journey maps, information architecture, user flows, conversion optimization, product metrics'],
      ['UI and design systems','Web, iOS and Android, Apple HIG, Material Design, UI kits, design tokens, Figma components and variables, interactive prototypes, microinteractions'],
      ['Game design','Mobile game UX/UI, gamification, engagement and retention mechanics, motion concepts'],
      ['Leadership and projects','Team management, mentoring, design reviews, planning and prioritization, hiring, client and stakeholder communication'],
      ['Delivery','Developer handoff, design QA, release support'],
      ['AI in design','Ideation, fast prototypes and visual experiments with AI tools']
    ],
    industries:['B2B & B2C SaaS','FinTech','E-commerce','Mobile games','Web3 & crypto','Corporate websites'],
    education:[['Yandex Practicum','UX/UI Design for Apps'],['Fungi Studio','Game UI Design']],
    languages:[['Russian','native'],['English','B2+'],['Chinese','HSK 2–3']]
  },
  ru:{
    name:'Алиса Васильева',role:'Lead UX/UI и продуктовый дизайнер',status:'открыта к работе',download:'Скачать PDF',
    summary:'Веду продукт от неясной задачи к исследованию, понятным сценариям, прототипам, готовому интерфейсу и передаче в разработку. Совмещаю практический дизайн с руководством командой, а AI‑инструменты использую, чтобы быстрее проверять идеи и собирать прототипы.',
    metrics:[['5+','лет коммерческого опыта'],['30+','цифровых продуктов'],['15+','проектов полного цикла'],['10','проектов одновременно веду как менеджер']],
    titles:{experience:'Опыт работы',skills:'Навыки',tools:'Программы',industries:'Отрасли',education:'Обучение',languages:'Языки'},
    jobs:[
      {period:'2026',length:'2 месяца',role:'Project Manager',company:'Geeks Arts',type:'проектная работа',points:[
        'Одновременно вела 10 проектов иностранных клиентов, всё общение на английском.',
        'Планировала и контролировала работу в Asana: задачи, приоритеты, сроки, статусы.',
        'Координировала команду, отвечала за движение проекта и подбирала людей.']},
      {period:'2024–2026',role:'Senior UX/UI Designer, Team Lead',company:'EGO Digital',links:[['Сайт компании','https://ego-digital.com/']],points:[
        'Отвечала за UX/UI в проектах международных клиентов, включая проекты с IBM: от сложных требований до готовых к разработке интерфейсов.',
        'Руководила командой из 4–5 дизайнеров: приоритеты, задачи, наставничество, дизайн-ревью.',
        'Как дизайнер одновременно вела 5–6 продуктов в связке с разработчиками.',
        'Вела UX/UI от исследования продукта и сценариев до детальных прототипов и передачи в разработку.',
        'По метрикам продукта и поведению пользователей находила проблемы UX и улучшала сценарии.',
        'Проводила Design QA после передачи: следила, чтобы готовый продукт соответствовал макетам.',
        'Переделала и запустила сайт агентства под AI-first позиционирование, с более понятным путём к заявке.']},
      {period:'2022–2024',role:'UX/UI Designer, Web3 / Crypto',company:'Roobinium',links:[['Сайт компании','https://roobinium.io/']],points:[
        'Вела 15+ проектов полного цикла: от исследования и UX-архитектуры до UI и передачи в разработку.',
        'Спроектировала игру EdChess в Telegram от первой идеи до запуска. Позже она набрала 75 000+ зарегистрированных кошельков и около 18 000 активных пользователей в месяц.',
        'Продумала её пользовательские сценарии, игровые экраны и геймификацию.',
        'Определяла визуальное направление и дизайн-стратегию для 10+ стартапов, включая 5+ Web3- и крипто-игр.',
        'Создала гайдлайны и библиотеки компонентов для 5+ стартапов в Web3 и FinTech.',
        'Проводила дизайн-ревью, наставляла начинающих дизайнеров и стажёров.']},
      {period:'2023–2024',role:'Преподаватель UX/UI-дизайна',company:'«Код» и «Пазл»',links:[['Сайт «Код»','https://code-edu.ru/'],['Сайт «Пазл»','https://puzzle-edu.ru/']],points:[
        'Совместно разработала и вела полный курс UX/UI, от основ до портфолио, для подростков из детских домов и регионов России.',
        'Трое моих учеников получили первые стажировки в дизайне.']},
      {period:'2021 – сейчас',role:'UX/UI Designer',company:'Фриланс',points:[
        'Провела 20+ цифровых продуктов от исследования до релиза.',
        'Собирала команды из дизайнеров и разработчиков под проект, отвечала за качество и сроки.',
        'Проводила UX-аудиты и юзабилити-тесты, определяла стратегию редизайна, улучшала сценарии ради конверсии.',
        'Проектировала игровые мини-приложения в Telegram с механиками вовлечения и удержания.']}
    ],
    skills:[
      ['Исследования и продуктовый UX','UX-исследования, анализ конкурентов, юзабилити-тесты, UX-аудит, JTBD, CJM, информационная архитектура, user flow, оптимизация конверсии, продуктовые метрики'],
      ['UI и дизайн-системы','Веб, iOS и Android, Apple HIG, Material Design, UI-киты, дизайн-токены, компоненты и переменные в Figma, интерактивные прототипы, микроанимации'],
      ['Игровой дизайн','UX/UI мобильных игр, геймификация, механики вовлечения и удержания, моушн-концепты'],
      ['Команда и проекты','Руководство командой, наставничество, дизайн-ревью, планирование и приоритеты, подбор людей, общение с клиентами и стейкхолдерами'],
      ['Передача в разработку','Handoff, Design QA, сопровождение до релиза'],
      ['AI в дизайне','Поиск идей, быстрые прототипы и визуальные эксперименты с AI-инструментами']
    ],
    industries:['B2B и B2C SaaS','FinTech','E-commerce','Мобильные игры','Web3 и крипто','Корпоративные сайты'],
    education:[['Яндекс Практикум','UX/UI-дизайн приложений'],['Fungi Studio','UI-дизайн игровых интерфейсов']],
    languages:[['Русский','родной'],['Английский','B2+'],['Китайский','HSK 2–3']]
  }
};
const resumeTools=[['Figma','figma'],['Photoshop','photoshop'],['Jira','jira'],['Asana',''],['Claude','claude'],['ChatGPT','openai']];

function renderResume(){
  const c=resumeCopy[lang], t=c.titles, view=document.getElementById('caseView');
  const asana='<svg class="cv-asana" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.2" r="4.4"/><circle cx="6.2" cy="16.6" r="4.4"/><circle cx="17.8" cy="16.6" r="4.4"/></svg>';
  const job=j=>`<li><div class="cv-when"><strong>${esc(j.period)}</strong>${j.length?`<span>${esc(j.length)}</span>`:''}</div><div class="cv-what"><h3>${esc(j.role)} <span>· ${esc(j.company)}</span>${j.type?`<em>${esc(j.type)}</em>`:''}</h3><ul>${j.points.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${j.links?`<p class="cv-links">${j.links.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener">${esc(name)}${csIcon.out}</a>`).join('')}</p>`:''}</div></li>`;
  const side=(title,body)=>`<section class="cs-card"><h2>${esc(title)}</h2>${body}</section>`;
  const pairs=list=>`<dl class="cv-pairs">${list.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
  view.dataset.project='resume';
  view.innerHTML=`<div class="cs-page cv-page">
    <div class="cs-top"><a class="cs-back" href="#projects">${csIcon.left}${csText().back}</a><a class="cs-visit" href="assets/Alisa-Vasileva-CV-${lang}.pdf" download>${csIcon.down}${c.download}</a></div>
    <header class="cs-card cv-header">
      <img src="assets/profile-photo-small.jpg" alt="${esc(c.name)}">
      <div><div class="cv-name"><h1>${esc(c.name)}</h1><span>${esc(c.status)}</span></div><p class="cv-role">${esc(c.role)}</p></div>
      <p class="cv-summary">${esc(c.summary)}</p>
      <address><a href="${resumeLinks.telegram}" target="_blank" rel="noopener">Telegram <span>${resumeLinks.telegram.replace('https://','')}</span></a><a href="${resumeLinks.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="mailto:${resumeLinks.email}">${resumeLinks.email}</a></address>
    </header>
    <ul class="cv-metrics">${c.metrics.map(([v,l])=>`<li><strong>${esc(v)}</strong><span>${esc(l)}</span></li>`).join('')}</ul>
    <div class="cv-columns">
      <section class="cs-card cv-experience"><h2>${esc(t.experience)}</h2><ol>${c.jobs.map(job).join('')}</ol></section>
      <div class="cv-side">
        ${side(t.skills,`<dl class="cv-skills">${c.skills.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`)}
        ${side(t.tools,`<ul class="cv-chips cv-tools">${resumeTools.map(([name,icon])=>`<li>${icon?`<img src="assets/tools/${icon}-small.png" alt="">`:asana}${name}</li>`).join('')}</ul>`)}
        ${side(t.languages,pairs(c.languages))}
        ${side(t.education,pairs(c.education))}
        ${side(t.industries,`<ul class="cv-chips">${c.industries.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}
      </div>
    </div>
  </div>`;
  document.title=lang==='ru'?'Алиса Васильева — резюме':'Alisa Vasileva — Resume';
}
