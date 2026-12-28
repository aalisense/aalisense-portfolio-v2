// Shared building blocks for every case page. Both case renderers use only these pieces,
// so the grid, steps, arrows and image frames stay identical from project to project.

// Intrinsic image sizes: they reserve space before loading, so section links land exactly.
const caseImageSize={
  'motion-portfolio/walkthrough.mp4':[1600,730],'motion-portfolio/about.jpg':[2160,1230],'motion-portfolio/brow.jpg':[2160,1230],'motion-portfolio/buttons.jpg':[1092,615],'motion-portfolio/contact.jpg':[2160,1230],'motion-portfolio/cv-full.jpg':[1555,3656],'motion-portfolio/eating.jpg':[2160,1230],'motion-portfolio/experience.jpg':[2160,1230],'motion-portfolio/feast.jpg':[2160,1230],'motion-portfolio/flight.jpg':[2160,1230],'motion-portfolio/home.jpg':[2160,1230],'motion-portfolio/phone-about.jpg':[780,1688],'motion-portfolio/phone-contact.jpg':[780,1688],'motion-portfolio/phone-eating.jpg':[780,1688],'motion-portfolio/phone-experience.jpg':[780,1688],'motion-portfolio/phone-feast.jpg':[780,1688],'motion-portfolio/phone-home.jpg':[780,1688],'motion-portfolio/phone-skills.jpg':[780,1688],'motion-portfolio/phone-tools.jpg':[780,1688],'motion-portfolio/reel.jpg':[1080,608],'motion-portfolio/skills.jpg':[2160,1230],'motion-portfolio/tongue.jpg':[2160,1230],'motion-portfolio/wink.jpg':[2160,1230],
  'kibertronik/after-home.mp4':[1920,882],'kibertronik/after-courses.mp4':[1920,882],
  'kibertronik/after-course.jpg':[2160,1350],'kibertronik/after-directions.jpg':[2160,1082],'kibertronik/after-full.jpg':[1339,9908],'kibertronik/after-home.jpg':[2160,1260],'kibertronik/after-leisure.jpg':[2160,1350],'kibertronik/after-phone-directions.jpg':[780,1688],'kibertronik/after-phone-home.jpg':[780,1688],'kibertronik/after-phone-programs.jpg':[780,1688],'kibertronik/after-phone-signup.jpg':[780,1688],'kibertronik/after-programs.jpg':[2160,1301],'kibertronik/after-why.jpg':[2160,1099],'kibertronik/after-wins.jpg':[2160,1515],
  'kibertronik/before-home.jpg':[2000,912],'kibertronik/before-lessons.jpg':[2000,930],'kibertronik/before-course.jpg':[2000,900],
  'dawgz/site-desktop.mp4':[1920,1036],'dawgz/site-mobile.mp4':[616,1250],'dawgz/site-cover.jpg':[2200,1187],'dawgz/site-confirm.webp':[1366,1037],
  'dawgz/post-buy.webp':[1000,1000],'dawgz/post-before-after.webp':[1000,1000],'dawgz/post-launch.webp':[1000,1000],'dawgz/post-launchpool.webp':[1000,1000],
  'dawgz/cover-park.webp':[1500,500],'dawgz/cover-sky.png':[1500,500],'dawgz/cover-sunset.webp':[1500,500],'dawgz/cover-city.webp':[1500,500],
  'dawgz/avatar-dog-light.png':[400,400],'dawgz/avatar-dog-dark.png':[400,400],'dawgz/avatar-logo-light.png':[400,400],'dawgz/avatar-logo-dark.png':[400,400],
  'gold-bond/container.webp':[1440,1122],'gold-bond/port.webp':[1440,1122],'gold-bond/sky.webp':[1440,1122],
  'sabra/cover.jpg':[2108,1146],'sabra/logo-cactus.jpg':[1272,1280],'sabra/bag.jpg':[2108,1098],'sabra/cap.jpg':[958,1219],
  'sabra/label.jpg':[958,1219],'sabra/keychain.jpg':[1638,2074],'sabra/badge.jpg':[1218,1292],'sabra/notepad.jpg':[1218,1292],
  'sabra/tshirts.jpg':[1684,944],'sabra/welcome.jpg':[902,1133],'sabra/stage.jpg':[1702,1098],'sabra/statuses.jpg':[2108,697],
  'sabra/profile.jpg':[2108,944],'sabra/icon.jpg':[1218,1092],'sabra/app.jpg':[1218,1100],'sabra/banner.jpg':[2108,836],
  'sabra/poster.jpg':[1218,1642],'sabra/connect-lunch.jpg':[1218,1642],'sabra/people.jpg':[2108,1394],'sabra/wristbands.jpg':[2108,996],
  'sabra/cards.jpg':[2108,731],'sabra/logo-meaning.jpg':[2108,1380],'sabra/construction.jpg':[2026,1523],'sabra/misuse.jpg':[2026,1503],
  'sabra/colors.jpg':[2026,1200],'sabra/fonts.jpg':[2026,1394],'sabra/phone.jpg':[1296,1598],'sabra/brandbook-full.jpg':[1272,18625],
  'tapcity/first-build.mp4':[620,1252],'tapcity/building.mp4':[620,1252],'tapcity/city-pass.mp4':[616,1250],'tapcity/overview.jpg':[2124,1340],
  'games/dragon-bot.mp4':[416,848],
  'games/poker.webp':[750,1624],
  'games/mushroom-result.webp':[1080,1920],
  'games/chest.png':[1100,1201],
  'games/bomb.png':[665,881],
  'games/mushroom-gui-kit.webp':[1636,1631],
  'games/st-patrick-sale.webp':[1920,1080],
  'banners/shipper-banners.jpg':[1458,2000],'banners/shipper-stories.jpg':[1458,2000],'banners/game-bonuses.jpg':[1080,1080],'banners/game-fast-24.jpg':[1080,1080],'banners/game-three-days.jpg':[1080,1080],'banners/game-friday.jpg':[1080,1080],
  'carousels/ai-decisions.jpg':[1347,1132],'carousels/tvoy-prime.jpg':[1435,1246],'carousels/dinner.jpg':[2000,1316],
  'presentations/sabra-network.webp':[1600,2000],
  'presentations/migraine-tracker.webp':[1600,2000],
  'presentations/edchess.webp':[1600,2000],
  'presentations/kav-ole.webp':[1600,2000],
  'presentations/dabbler.webp':[1600,2000],
  'ego-video-1-20261023.mp4':[1280,574],
  'ego-video-2-20261023.mp4':[1280,652],
  'ego-video-3-20261023.mp4':[1280,806],
  'nexis-video.mp4':[2510,1148],
  'nexis-home-screen.m4v':[1280,636],
  'nexis-motion.m4v':[1280,632],
  'nimfai/nimfai-video.mp4':[2124,1228],
  'project-search.mp4':[2108,1236],
  'renovation-mobile-20261023.png':[6768,3745],
  'renovation-desktop-20261023.png':[6768,3745],
  'renovation-image.png':[1528,704],
  'renovation-image-3.png':[1240,539],
  'renovation-cover.png':[1672,941],
  'desktop-success.png':[1920,1575],
  'search-address.png':[750,1624],
  'mobile-search-results.png':[750,3308],
  'project-moderation.png':[750,1624],
  'mobile-my-projects.png':[750,2224],
  'project-roadmap.png':[750,1882],
  'company-find.png':[750,2022],
  'company-create.png':[750,1956],
  'admin-review.png':[1920,1080],
  'ego-hero-20261023.png':[1664,511],
  'ego-mahu-20261023.png':[1440,1896],
  'ego-new-cover.png':[905,1194],
  'ego-section-20261023.png':[1440,1477],
  'ego-vision-20261023.png':[1440,850],
  'nexis-01.png':[1719,1105],
  'nexis-02.png':[1719,1105],
  'nexis-03.png':[1719,1105],
  'nexis-04.png':[1719,1105],
  'nexis-05.png':[1719,1105],
  'nexis-cover-card.png':[905,1194],
  'nexis-cover-hero.png':[1664,511],
  'nexis-trading-demo.png':[2880,1776],
  'cosmopet/before-after-20261023.png':[1911,827],
  'cosmopet/cards-extra.png':[2008,925],
  'cosmopet/hero.png':[1664,511],
  'cosmopet/mobile-screens.png':[1674,1415],
  'cosmopet/new-cover.png':[905,1194],
  'edchess/cover-study.png':[1953,1087],
  'edchess/neon.png':[1668,943],
  'edchess/screens.png':[1920,1080],
  'nimfai-06-large.png':[1400,698],
  'nimfai-cover-large.png':[1664,511],
  'nimfai/03.png':[1400,698],
  'nimfai/05.png':[1400,804],
  'nimfai/06.png':[1400,698],
  'nimfai/cover.png':[905,1194],
  'nimfai/hero.png':[1664,511],
  'mines/cover.png':[905,1194],
  'mines/hero.png':[1664,511],
  'mines/image-01.png':[1920,1080],
  'mines/image-02.png':[1920,1080],
  'level-complete/cover.png':[905,1194],
  'level-complete/hero.png':[1664,511],
  'level-complete/image-01.png':[1920,1080],
  'level-complete/image-03.png':[1920,1080],
  'angazhement-preview.png':[1456,5823],'angazhement/sofas.mp4':[1280,848],'angazhement/first-screen.jpg':[1436,1050],'angazhement/cards.jpg':[1436,632],'angazhement/photos-wireframe.jpg':[1436,894],'angazhement/photos-interface.jpg':[1280,797],'angazhement/consultation.jpg':[1436,390],'angazhement/call-form.jpg':[1436,618],
  'starpay-preview.png':[1440,9786],
  'renovation/admin.jpg':[2000,860],'renovation/card-states.jpg':[1518,864],'renovation/join-steps.jpg':[1950,830],'renovation/path.jpg':[1538,1208],'renovation/phones.jpg':[880,1050],'renovation/research.jpg':[1538,1208],'renovation/roles.jpg':[1538,1208],'renovation/search-map.jpg':[2000,869],'renovation/tender.jpg':[1518,864],'starpay/business.mp4':[1920,970],'starpay/connected.jpg':[790,960],'starpay/dashboard.jpg':[1920,731],'starpay/declined.jpg':[790,960],'starpay/features.jpg':[1920,689],'starpay/nationality.jpg':[946,1186],'starpay/on-ramp.jpg':[1920,970],'starpay/payouts.jpg':[1920,670],'starpay/personal.jpg':[946,1186],'starpay/sign-in.jpg':[946,1186],'starpay/sign-in.mp4':[1920,1192],'starpay/sold.jpg':[1920,895],'starpay/verify.jpg':[946,1186],'starpay/wallets.jpg':[790,960],'starpay/what-is-wallet.jpg':[790,960],'starpay/widget.jpg':[1920,661],'cosmopet/catalog.webp':[1194,2000],'cosmopet/promo.mp4':[1920,882],'cosmopet/orders-wireframe.jpg':[1280,1390],'cosmopet/orders.jpg':[1600,1440],'cosmopet/subscriptions.jpg':[1280,1092],'cosmopet/filter.jpg':[720,1624],'cosmopet/cart.jpg':[720,1624],'cosmopet/pets.jpg':[720,1660],'cosmopet/pet-form.jpg':[720,1660],'cosmopet/reviews.jpg':[720,1660],'cosmopet/cart-total.jpg':[720,1660],
};

const csIcon={
  right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  out:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  zoom:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>',
  media:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="13" rx="3"/><path d="M8 3h9a4 4 0 0 1 4 4v9"/></svg>',
  play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  pause:'<svg class="cs-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5.5h3.4v13H7zM13.6 5.5H17v13h-3.4z"/></svg>',
  arrowDown:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  down:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 21h14"/></svg>'
};
const csText=()=>lang==='ru'
  ?{back:'Все проекты',next:'Следующий проект',sections:'Разделы кейса',open:'Открыть крупно',full:'На весь экран',whole:'Страница целиком',scroll:'Листайте вниз',close:'Закрыть',media:'Все медиа проекта',prev:'Назад',forward:'Дальше',video:'Видео',toggle:'Пауза или продолжить',problem:'Проблема',solution:'Решение'}
  :{back:'All projects',next:'Next project',sections:'Case sections',open:'Open larger',full:'View full screen',whole:'Full page',scroll:'Scroll down',close:'Close',media:'All project media',prev:'Previous',forward:'Next',video:'Video',toggle:'Pause or play',problem:'Problem',solution:'Solution'};

// Cases follow the same order as the cards on the home page.
const csOrder=p=>{
  const i=workOrder.indexOf(p.slug);
  return {number:i+1,total:workOrder.length,next:projects.find(x=>x.slug===workOrder[(i+1)%workOrder.length])};
};

const csLead=text=>`<p class="cs-lead">${esc(text)}</p>`;
const csNote=text=>`<p class="cs-note">${esc(text)}</p>`;
const csCallout=(text,label='')=>`<div class="cs-callout"><p>${label?`<strong>${esc(label)}:</strong> `:''}${esc(text)}</p></div>`;

// A real sequence: numbered points joined by one line. `vertical` keeps it a column at any width.
const csSteps=(steps,vertical=false)=>`<ol class="cs-steps${vertical?' cs-steps--vertical':''}" style="--steps:${steps.length}">${steps.map((step,i)=>`<li><span class="cs-num" aria-hidden="true">${i+1}</span><strong>${esc(step)}</strong></li>`).join('')}</ol>`;
const csDecision=([problem,solution])=>`<div class="cs-decision"><div class="cs-problem"><span class="cs-label">${csText().problem}</span><p>${esc(problem)}</p></div><span class="cs-arrow" aria-hidden="true">${csIcon.right}</span><div class="cs-solution"><span class="cs-label">${csIcon.check}${csText().solution}</span><p>${esc(solution)}</p></div></div>`;

const csImg=(path,alt,eager=false)=>{
  const size=caseImageSize[path];
  return `<img src="${asset(path)}" alt="${esc(alt)}"${size?` width="${size[0]}" height="${size[1]}"`:''}${eager?'':' loading="lazy"'}>`;
};
// Screens keep their own proportions. Very long pages show one part (from `y` pixels down) and open in full on click.
const csShot=(path,caption,{phone=false,y=0}={})=>{
  const [w,h]=caseImageSize[path]||[16,9], long=phone?h/w>2.75:h/w>1;
  const t=csText();
  return `<figure class="cs-shot${phone?' cs-shot--phone':''}${long?' cs-shot--long':''}"><button type="button" class="cs-frame" data-media="${esc(path)}" aria-label="${esc((long?t.full:t.open)+': '+caption)}">${csImg(path,caption).replace('<img ',y?`<img style="object-position:50% ${(y/(h-w*10/16)*100).toFixed(2)}%" `:'<img ')}<span class="cs-zoom-hint" aria-hidden="true">${csIcon.zoom}${long&&!phone?`<span>${t.full}</span>`:''}</span></button><figcaption>${esc(caption)}</figcaption></figure>`;
};
// The main picture is one button: it opens the gallery with everything the project has.
const csHero=(p,images)=>`<button type="button" class="cs-hero${images.length>1?' cs-hero--duo':''}" data-media="${esc(images[0][0])}" aria-label="${esc(csText().media)}: ${csMedia(p).length}">${images.map(([path,alt])=>{const [w,h]=caseImageSize[path];return csImg(path,alt,true).replace('<img ',h/w>1&&images.length===1?'<img class="is-long" ':'<img ');}).join('')}<span class="cs-hero-button" aria-hidden="true">${csIcon.media}${csText().media}<b>${csMedia(p).length}</b></span></button>`;
// Videos play by themselves while they are on screen. A click pauses, the next click continues.
const csPlayer=(path,poster,caption,expand=true)=>{
  const [w,h]=caseImageSize[path]||[16,9], t=csText();
  return `<div class="cs-video" style="--ratio:${w}/${h}"><button type="button" class="cs-toggle" aria-label="${esc(t.toggle+': '+caption)}"><video muted loop playsinline preload="metadata" poster="${asset(poster)}" src="${asset(path)}" width="${w}" height="${h}"></video><span class="cs-play" aria-hidden="true">${csIcon.play}${csIcon.pause}</span></button>${expand?`<button type="button" class="cs-expand" data-media="${esc(path)}" aria-label="${esc(t.open+': '+caption)}">${csIcon.zoom}</button>`:''}</div>`;
};
const csVideo=(path,poster,caption)=>`<figure class="cs-shot"><div class="cs-frame">${csPlayer(path,poster,caption)}</div><figcaption>${esc(caption)}</figcaption></figure>`;
// All pictures and videos of a project in even rows. Every item keeps its proportions; captions are in the gallery.
const csMosaic=p=>`<section class="cs-mosaic cs-mosaic--${p.gallery}" aria-label="${esc(csText().media)}">${csMedia(p).map(m=>{
  const [w,h]=caseImageSize[m.path]||[16,9];
  return `<div style="--r:${(w/h).toFixed(4)}">${m.video?csPlayer(m.path,m.poster,m.caption):csTile(m.path,m.caption)}</div>`;
}).join('')}</section>`;
const csPhones=shots=>`<div class="cs-phones">${shots.map(([path,caption])=>csShot(path,caption,{phone:true})).join('')}</div>`;

// The whole page in a window of its own: scroll it in place, or open it full screen.
const csFullPage=(path,title,label=csText().whole)=>{
  const t=csText(), [w,h]=caseImageSize[path];
  return `<div class="cs-browser"><div class="cs-browser-bar"><i></i><i></i><i></i><button type="button" data-media="${esc(path)}">${csIcon.zoom}${t.full}</button></div><div class="cs-browser-view" tabindex="0" role="region" aria-label="${esc(label+': '+title)}"><img src="${asset(path)}" alt="${esc(label+': '+title)}" width="${w}" height="${h}" loading="lazy"></div><span class="cs-browser-hint" aria-hidden="true">${csIcon.arrowDown}${t.scroll}</span></div>`;
};
// The hint leaves once the page has been scrolled (scroll events do not bubble, so this listens on capture).
document.addEventListener('scroll',event=>{
  if(event.target.classList?.contains('cs-browser-view'))event.target.parentElement.classList.toggle('is-scrolled',event.target.scrollTop>24);
},{capture:true,passive:true});

const csChapter=(id,i,title,body,extra='')=>`<section class="cs-card cs-chapter ${extra}" id="${id}"><h2>${i?`<span class="cs-num" aria-hidden="true">${i}</span>`:''}${esc(title)}</h2>${body}</section>`;

function renderCasePage(p,{title,intro,tags,facts,hero,nav,chapters}){
  const t=csText(), order=csOrder(p), nextTitle=workMeta[order.next.slug]?.title[lang]||order.next.title;
  const link=p.link?`<a class="cs-visit" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${esc((p.linkLabel?.[lang]||ui[lang].visitSite).replace(/\s*↗\s*$/,''))}${csIcon.out}</a>`:'';
  const view=document.getElementById('caseView');
  view.dataset.project=p.slug;
  view.innerHTML=`<div class="cs-page">
    <div class="cs-top"><a class="cs-back" href="#projects">${csIcon.left}${t.back}</a><span>${order.number} / ${order.total}</span></div>
    <header class="cs-card cs-header">
      <div class="cs-tags">${tags.map(tag=>`<span>${esc(tag)}</span>`).join('')}</div>
      <h1>${esc(title)}</h1><p class="cs-intro">${esc(intro)}</p>
      <div class="cs-meta"><dl>${facts.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>${link}</div>
    </header>
    ${hero}
    ${nav.length?`<nav class="cs-toc" aria-label="${t.sections}">${nav.map(([id,name])=>`<button type="button" data-case-jump="${id}">${esc(name)}</button>`).join('')}</nav>`:''}
    ${chapters}
    <a class="cs-next" href="${projectLink(order.next)}"><span><small>${t.next}</small><strong>${esc(nextTitle)}</strong></span><span class="cs-next-arrow" aria-hidden="true">${csIcon.right}</span></a>
  </div>`;
  watchVideos(view);
  document.title=title+' — '+(lang==='ru'?'Алиса Васильева':'Alisa Vasileva');
}

// Visual case: heading, one line of text and rows of pictures; the whole document closes it.
const csTile=(path,caption)=>`<button type="button" class="cs-tile" data-media="${esc(path)}" aria-label="${esc(csText().open+': '+caption)}">${csImg(path,caption)}</button>`;
const csRow=items=>`<div class="cs-row">${items.map(item=>{
  const [w,h]=caseImageSize[item[0]];
  return `<div${item[3]?' class="is-video"':''} style="--r:${(w/h).toFixed(4)}">${item[3]?csPlayer(item[0],item[3].poster,item[lang==='ru'?2:1]):csTile(item[0],item[lang==='ru'?2:1])}</div>`;
}).join('')}</div>`;
// A story opens with its main picture, or with a video that plays right away.
const csStoryHero=(p,title)=>{
  const hero=caseStories[p.slug].hero;
  if(!hero)return '';
  return hero[3]?`<section class="cs-lead-video">${csRow([hero])}</section>`:csHero(p,[[p.hero,title]]);
};
const csStory=(p,title)=>{
  const story=caseStories[p.slug], at=lang==='ru'?2:1;
  // Short screen recordings side by side, each with its own heading.
  const steps=items=>`<div class="cs-scenes">${items.map(([path,,,{poster},label],i)=>`<div class="cs-scene"><h3>${esc(label[lang][0])}</h3><p>${esc(label[lang][1])}</p>${csPlayer(path,poster,items[i][at])}</div>`).join('')}</div>`;
  return story.chapters.map(chapter=>`<section class="cs-story"${chapter.tab?` id="${chapter.tab.id}"`:''}><div class="cs-story-head"><h2>${esc(chapter.title[lang])}</h2><p>${esc(chapter.text[lang])}</p></div>${(chapter.rows||[]).map(csRow).join('')}${chapter.steps?steps(chapter.steps):''}</section>`).join('')
    +(story.full?csChapter('case-page',0,story.fullTitle[lang],csFullPage(story.full[0],title,story.fullTitle[lang])):'');
};

const csCalm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const playVideo=video=>{const box=video.closest('.cs-video');video.play().then(()=>box.classList.remove('is-paused'),()=>{if(video.paused&&video.isConnected&&video.dataset.seen)box.classList.add('is-paused');});};
const videoObserver=new IntersectionObserver(entries=>entries.forEach(({target:video,isIntersecting})=>{
  video.dataset.seen=isIntersecting?'1':'';
  syncVideo(video);
}),{threshold:.25});
// Plays only what is visible, not stopped by the visitor and not covered by the gallery.
function syncVideo(video){
  const stopped=video.closest('.cs-video').classList.contains('is-paused');
  if(video.dataset.seen&&!stopped&&!csGallery.dialog?.open)playVideo(video);else video.pause();
}
function watchVideos(view){
  videoObserver.disconnect();
  view.querySelectorAll('video').forEach(video=>{
    if(csCalm())video.closest('.cs-video').classList.add('is-paused');
    videoObserver.observe(video);
  });
}
document.addEventListener('click',event=>{
  const button=event.target.closest('.cs-toggle');
  if(!button)return;
  const video=button.querySelector('video');
  if(video.paused)playVideo(video);else{video.pause();button.parentElement.classList.add('is-paused');}
});

// Everything the project has, in viewing order, without repeats.
function csMedia(p){
  const isVideo=path=>/\.(mp4|m4v)$/.test(path), at=lang==='ru'?2:1;
  if(caseGalleryItems[p.slug])return caseGalleryItems[p.slug].map(item=>({path:item[0],caption:item[at],video:isVideo(item[0]),...item[3]}));
  const story=caseStories[p.slug];
  if(story)return [story.hero,...story.chapters.flatMap(chapter=>[...(chapter.rows||[]).flat(),...(chapter.steps||[])]),story.full].filter(Boolean)
    .map(item=>({path:item[0],caption:item[at],video:isVideo(item[0]),long:item===story.full,...item[3]}));
  const extra=caseExtras[p.slug], hero=extra.hero[lang], captions=extra.captions[lang];
  const list=[{path:p.hero,caption:hero}];
  if(p.cover!==p.hero)list.push({path:p.cover,caption:lang==='ru'?'Обложка проекта.':'Project cover.'});
  p.media.forEach(([type,path,poster],i)=>{
    if(caseGalleryDuplicates.includes(path)||list.some(x=>x.path===path))return;
    const [w,h]=caseImageSize[path]||[16,9];
    list.push({path,poster,caption:captions[i],video:type==='video',long:h>w});
  });
  return list;
}

// Gallery: swipe, arrows, keyboard or thumbnails. Esc, the button, a click beside the picture or Back closes it.
const csGallery={items:[],index:0,dialog:null,moving:false};
function openGallery(p,start){
  const t=csText(), g=csGallery;
  g.items=csMedia(p);
  if(!g.dialog){
    const d=g.dialog=document.createElement('dialog');
    d.className='cs-viewer';
    document.body.append(d);
    d.addEventListener('click',event=>{
      const thumb=event.target.closest('[data-slide]');
      if(thumb)return showSlide(+thumb.dataset.slide);
      const step=event.target.closest('[data-step]');
      if(step)return showSlide(g.index+Number(step.dataset.step));
      if(event.target.closest('.cs-viewer-close')||event.target.matches('.cs-slide'))d.close();
    });
    d.addEventListener('keydown',event=>{
      if(event.key!=='ArrowRight'&&event.key!=='ArrowLeft')return;
      event.preventDefault();showSlide(g.index+(event.key==='ArrowRight'?1:-1));
    });
    d.addEventListener('close',()=>{
      d.querySelectorAll('video').forEach(v=>{v.dataset.seen='';v.pause();});
      document.querySelectorAll('#caseView video').forEach(syncVideo);
      if(history.state?.gallery)history.back();
    });
    window.addEventListener('popstate',()=>{if(d.open&&!history.state?.gallery)d.close();});
    window.addEventListener('resize',()=>{if(d.open)scrollToSlide(true);});
  }
  const d=g.dialog, many=g.items.length;
  const picture=m=>{
    const [w,h]=caseImageSize[m.path]||[16,9];
    if(m.video)return csPlayer(m.path,m.poster,m.caption,false);
    return `<img src="${asset(m.path)}" alt="${esc(m.caption)}" loading="lazy" width="${w}" height="${h}">`;
  };
  const thumb=m=>{
    const [w,h]=caseImageSize[m.path]||[16,9];
    return `<img src="${asset(m.video?m.poster:m.path)}" alt="" loading="lazy"${m.y?` style="object-position:50% ${(m.y/(h-w*10/16)*100).toFixed(2)}%"`:''}>${m.video?csIcon.play:''}`;
  };
  d.setAttribute('aria-label',t.media);
  d.innerHTML=`<div class="cs-viewer-top"><p><strong>${esc(workMeta[p.slug]?.title[lang]||p.title)}</strong><span class="cs-viewer-count" aria-live="polite"></span></p><button type="button" class="cs-viewer-close" aria-label="${t.close}">${csIcon.close}</button></div>
    <div class="cs-viewer-stage"><div class="cs-track" tabindex="-1">${g.items.map(m=>`<div class="cs-slide${m.long?' cs-slide--long':''}">${picture(m)}</div>`).join('')}</div>
    <button type="button" class="cs-step cs-step--prev" data-step="-1" aria-label="${t.prev}">${csIcon.left}</button><button type="button" class="cs-step cs-step--next" data-step="1" aria-label="${t.forward}">${csIcon.right}</button></div>
    <p class="cs-viewer-caption"></p>
    <div class="cs-thumbs">${g.items.map((m,i)=>`<button type="button" data-slide="${i}" aria-label="${i+1} / ${many}. ${m.video?t.video+'. ':''}${esc(m.caption)}">${thumb(m)}</button>`).join('')}</div>`;
  let timer=0;
  const track=d.querySelector('.cs-track');
  track.addEventListener('scroll',()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{
      // Moved by a button or a key: finish exactly on that slide. Moved by hand: read where it stopped.
      if(g.moving){g.moving=false;if(Math.abs(track.scrollLeft-g.index*track.clientWidth)>1)scrollToSlide(true);return;}
      const i=Math.round(track.scrollLeft/track.clientWidth);
      if(i!==g.index&&g.items[i]){g.index=i;updateSlide();}
    },90);
  },{passive:true});
  for(const type of ['pointerdown','touchstart','wheel'])track.addEventListener(type,()=>{g.moving=false;},{passive:true});
  d.showModal();
  document.querySelectorAll('#caseView video').forEach(v=>v.pause());
  history.pushState({gallery:true},'');
  g.index=start;
  scrollToSlide(true);updateSlide();
  d.querySelector('.cs-step--next').focus({preventScroll:true});
}
function scrollToSlide(instant){
  const track=csGallery.dialog.querySelector('.cs-track');
  const calm=instant||csGallery.moving||matchMedia('(prefers-reduced-motion: reduce)').matches;
  csGallery.moving=Math.abs(track.scrollLeft-csGallery.index*track.clientWidth)>1;
  track.scrollTo({left:csGallery.index*track.clientWidth,behavior:calm?'instant':'smooth'});
}
function showSlide(next){
  const g=csGallery, previous=g.index;
  g.index=(next+g.items.length)%g.items.length;
  scrollToSlide(Math.abs(g.index-previous)>1);updateSlide();
}
function updateSlide(){
  const g=csGallery, d=g.dialog, i=g.index;
  d.querySelector('.cs-viewer-count').textContent=`${i+1} / ${g.items.length}`;
  d.querySelector('.cs-viewer-caption').textContent=g.items[i].caption;
  d.querySelectorAll('.cs-slide').forEach((slide,n)=>{
    slide.inert=n!==i;
    const image=slide.querySelector('img'), video=slide.querySelector('video');
    if(image&&Math.abs(n-i)<2)image.loading='eager';
    if(!video)return;
    video.dataset.seen=n===i?'1':'';
    if(n!==i)video.pause();
    else if(csCalm())video.parentElement.parentElement.classList.add('is-paused');
    else playVideo(video);
  });
  const strip=d.querySelector('.cs-thumbs');
  strip.querySelectorAll('button').forEach((b,n)=>n===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  const active=strip.children[i];
  strip.scrollTo({left:active.offsetLeft-(strip.clientWidth-active.offsetWidth)/2,behavior:'smooth'});
}
document.getElementById('caseView').addEventListener('click',event=>{
  const trigger=event.target.closest('[data-media]');
  if(!trigger)return;
  const p=projects.find(x=>x.slug===document.getElementById('caseView').dataset.project), list=csMedia(p);
  // The main picture starts from the beginning; a screen in the text opens on itself (a long page opens whole).
  const same=list.map((m,i)=>m.path===trigger.dataset.media?i:-1).filter(i=>i>=0);
  openGallery(p,trigger.matches('.cs-hero')?0:Math.max(0,same.at(-1)??0));
});
