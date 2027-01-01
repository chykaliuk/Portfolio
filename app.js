const $=q=>document.querySelector(q), all=q=>document.querySelectorAll(q);
const pages=['index','ueber-mich','skills','projekte','zertifikate','kontakt','arbeitsprozess','faq','danke','impressum','datenschutz','404'];
const page=pages.indexOf(document.body.dataset.page),nameFull='Vladyslav Chykaliuk',email='vladcoding0@gmail.com';
let lang='de';
try{lang=localStorage.getItem('vc-lang')||lang}catch{}
lang=new URLSearchParams(location.search).get('lang')||lang;
if(!['de','en','uk'].includes(lang))lang='de';
const t=s=>s.split('|')[['de','en','uk'].indexOf(lang)]||s.split('|')[0];
const icons={arrow:'M5 19 19 5M5 5h14v14',down:'M12 3v18m-7-7 7 7 7-7',mail:'M2 5h20v14H2z M2 6l10 7L22 6',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',menu:'M3 8h18M3 16h18',globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 7v4',close:'M5 5l14 14M5 19 19 5'};
const icon=k=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
const url=i=>(i===0&&location.protocol!=='file:'?'./':pages[i]+'.html')+(location.protocol==='file:'&&lang!=='de'?'?lang='+lang:'');
const mail=body=>'mailto:'+email+'?subject='+encodeURIComponent('Website-Anfrage')+'&body='+encodeURIComponent(body);
function render(){
document.documentElement.lang=lang;
const labels=['Start|Home|Головна','Über mich|About me|Про мене','Skills|Skills|Навички','Projekte|Projects|Проєкти','Zertifikate|Certificates|Сертифікати','Kontakt|Contact|Контакти','Arbeitsprozess|Process|Етапи роботи','FAQ|FAQ|Часті запитання','Danke|Thank you|Дякую','Impressum|Legal notice|Правова інформація','Datenschutz|Privacy|Конфіденційність','Seite nicht gefunden|Page not found|Сторінку не знайдено'].map(t);
const role=t('Webentwickler · Frontend Designer · Interaktive 3D-Websites|Web Developer · Frontend Designer · Interactive 3D Websites|Веброзробник · Frontend-дизайнер · Інтерактивні 3D-сайти');
const country=t('Deutschland|Germany|Німеччина'),cta=t('Projekt anfragen|Request a project|Обговорити проєкт'),work=t('Meine Projekte|My projects|Мої проєкти');
const intro=t('Ich entwickle moderne Websites mit starken visuellen Konzepten, klarer Benutzerführung und interaktiven Details.|I build modern websites with strong visual concepts, clear navigation and interactive details.|Я створюю сучасні сайти з виразним дизайном, зрозумілою навігацією та інтерактивними деталями.');
const draft=mail('Hallo Vladyslav,\r\n\r\nich interessiere mich für eine Website.\r\nMeine Idee: \r\n\r\nViele Grüße');
const emailLabel=t('E-Mail schreiben|Write an email|Написати листа');
const copyLabel=t('E-Mail kopieren|Copy email|Скопіювати e-mail');
const emailBtn=(label=emailLabel,cls='btn primary')=>'<a class="'+cls+' email-action" href="'+draft+'">'+icon('mail')+label+icon('arrow')+'</a>';
const copyBtn=()=>'<button class="copy-email" type="button" data-copy><span>'+copyLabel+': </span><span class="email-value">'+email+'</span><span aria-hidden="true">▢</span></button><span class="copy-status" role="status" aria-live="polite"></span>';

const link=(i,l=labels[i],cls='')=>'<a class="'+cls+'" href="'+url(i)+'">'+l+'</a>';
const nav=i=>'<a data-nav="'+i+'" href="'+(!page?(i?'#'+pages[i]:'#top'):url(i))+'">'+labels[i]+'</a>';
const contacts='<div class="contacts"><span>'+icon('pin')+country+'</span><a href="tel:+4915511524497">+49 155 11524497</a><a href="tel:+380966046995">+380 96 604 6995</a><a class="email-action" href="'+draft+'">'+email+'</a></div>';
const projectData=[
['Youthoo Autoservice','youthoo-autoservice','Eine Werkstatt in Kiel stellt ihre Leistungen und Reparaturfälle vor. Der Weg zur Terminanfrage ist kurz.|A Kiel auto shop presents its services and repairs with a direct route to booking enquiries.|Сайт автомайстерні в Кілі з описом послуг, прикладами ремонту та зручним записом.','HTML · CSS · JavaScript'],
['RAUMWERK','RAUMWERK','Eine Website für Malerei und Raumgestaltung, auf der Farben, Materialien und Räume im Mittelpunkt stehen.|A painting and interior design website focused on colour, materials and spaces.|Сайт про фарбування й оформлення інтер’єрів з акцентом на кольорах та матеріалах.','UI/UX · CSS · Responsive Design'],
['DRIVEON Fahrschule','driveon-fahrschule','Führerscheinklassen, Preise und ein interaktives Theoriequiz für eine Fahrschule in Hannover.|Licence categories, prices and an interactive theory quiz for a driving school in Hanover.|Категорії прав, ціни та інтерактивний тест з теорії для автошколи в Ганновері.','JavaScript · UI/UX · CSS'],
["TERRA VOYAGE","TERRA-VOYAGE","Eine Reise-Website als Demo mit interaktivem 3D-Globus, Hotelbeispielen und persönlichem Reiseplaner.|A travel website demo with an interactive 3D globe, sample hotels and a personal trip planner.|Демо туристичного сайту з інтерактивним 3D-глобусом, прикладами готелів та персональним планувальником подорожей.","Three.js · WebGL · UI/UX"]];
const skills=['HTML','CSS','JavaScript','Angular','Responsive Webdesign|Responsive web design|Адаптивний вебдизайн','UI/UX','3D Webdesign|3D web design|3D-вебдизайн','Animation|Animation|Анімація','GitHub','Erstellung moderner Unternehmenswebsites|Modern business websites|Сучасні корпоративні сайти'];
const processSteps=[
['Idee|Idea|Ідея','Wir klären, wen die Website erreichen und was sie ermöglichen soll.|We define the audience and what they should be able to do.|Визначаємо аудиторію та завдання сайту.'],
['Design|Design|Дизайн','Ich entwerfe Seitenstruktur, Farben und Typografie.|I plan the layout, colours and typography.|Підбираю структуру, кольори та шрифти.'],
['Entwicklung|Development|Розробка','Ich setze das Design um und teste die Interaktionen auf verschiedenen Geräten.|I build the site and test interactions across devices.|Реалізую дизайн і тестую взаємодію на різних пристроях.'],
['Veröffentlichung|Launch|Публікація','Nach der gemeinsamen Prüfung geht die Website online.|After a joint review, the website goes live.|Після спільної перевірки публікуємо сайт.']];
const faq=[
['Welche Websites erstellen Sie?|What websites do you build?|Які сайти ви створюєте?','Ich entwickle Unternehmenswebsites, Landingpages und persönliche Portfolios, auf Wunsch mit interaktiven 3D-Elementen.|I build business websites, landing pages and portfolios with optional interactive 3D elements.|Створюю корпоративні сайти, лендинги та портфоліо, за бажанням з інтерактивними 3D-елементами.'],
['Wie lange dauert die Erstellung einer Website?|How long does a website take?|Скільки часу займає розробка?','Das hängt von den Inhalten, der Seitenzahl und den Funktionen ab. Nach unserem ersten Gespräch kann ich den Aufwand einschätzen.|It depends on the content, page count and features. I can estimate the work after our first conversation.|Це залежить від матеріалів, кількості сторінок і функцій. Після першої розмови зможу оцінити обсяг роботи.'],
['Können Sie eine Website für ein kleines Unternehmen erstellen?|Can you build a small business website?|Чи створюєте ви сайти для малого бізнесу?','Ja. Ich strukturiere Ihr Angebot so, dass Besucher schnell die passende Leistung und Ihre Kontaktdaten finden.|Yes. I make it easy for visitors to find the right service and contact you.|Так. Допоможу відвідувачам швидко знайти потрібну послугу та зв’язатися з вами.'],
['Arbeiten Sie deutschlandweit?|Do you work across Germany?|Чи працюєте ви по всій Німеччині?','Ja, wir können das gesamte Projekt online abstimmen.|Yes, we can coordinate the entire project online.|Так, усі етапи можемо узгодити онлайн.'],
['Kann ich eine bestehende Website verbessern lassen?|Can you improve an existing website?|Чи можна вдосконалити наявний сайт?','Ja. Schicken Sie mir den Link und Ihre Ziele. Ich prüfe Design, Bedienbarkeit und mobile Darstellung.|Yes. Send the link and your goals. I will review the design, usability and mobile layout.|Так. Надішліть посилання й ваші побажання. Я перевірю дизайн, зручність і мобільну версію.']];
const about=t('Ich bin Vladyslav Chykaliuk, ein junger Webentwickler aus Deutschland. Ich gestalte Websites für kleine Unternehmen und entwickle interaktive Portfolio-Projekte. Mein Ausgangspunkt ist die Frage, was Besucher auf einer Seite finden oder tun möchten. Daraus entstehen klare Wege, vom ersten Eindruck bis zur Kontaktaufnahme.|I’m Vladyslav Chykaliuk, a young web developer based in Germany. I design websites for small businesses and build interactive portfolio projects. I start with what visitors want to find or do, then shape a clear path from first impression to first contact.|Я Владислав Чикалюк, молодий веброзробник із Німеччини. Створюю сайти для малого бізнесу й інтерактивні портфоліо. Спочатку з’ясовую, що відвідувачі хочуть знайти або зробити на сайті. Так вибудовую зрозумілий шлях від першого враження до звернення.');
const view=t('Projekt ansehen|View project|Переглянути проєкт'),close=t('Schließen|Close|Закрити');
const titles=[nameFull,labels[1],t('Meine Skills|My skills|Мої навички'),work,t('Meine Zertifikate|My certificates|Мої сертифікати'),labels[5],...labels.slice(6)];
const section=(i,body)=>`<section id="${pages[i]}"><div class="wrap"><${page?'h1':'h2'}>${page?titles[i]:link(i,titles[i])}<em>.</em></${page?'h1':'h2'}>${body}</div></section>`;
const blocks=[
'',
`<div class="bio"><img class="sculpture" src="assets/sculpture.webp" alt="" aria-hidden="true" loading="lazy" width="460" height="460"><p>${about}</p><p class="self-made">${t('Dieses Portfolio habe ich selbst konzipiert und umgesetzt.|I designed and built this portfolio myself.|Це портфоліо я сам спроєктував і реалізував.')}</p>${emailBtn(cta)}<div class="inline-email-fallback">${copyBtn()}</div></div>`,
`<div class="skills">${skills.map((s,i)=>`<div class="tile"><b aria-hidden="true">${['&lt;/&gt;','#','JS','A','▣','✧','◇','◌','⑂','↗'][i]}</b>${t(s)}</div>`).join('')}</div>`,
`<div class="grid">${projectData.map(([n,path,desc,tech],i)=>`<a class="project" target="_blank" rel="noopener noreferrer" href="https://chykaliuk.github.io/${path}/"><figure><img loading="lazy" src="assets/p${i+1}.webp" alt="${labels[0]} – ${n}"><figcaption>${n}</figcaption></figure><small>${tech}</small><p>${t(desc)}</p><strong>${view} ${icon('arrow')}</strong></a>`).join('')}</div>`,
`<div class="gallery">${['1 · 2022','2 · 2023','3 · 2023','2 · 2024','3 · 2024'].map((l,i)=>`<button class="cert" data-cert="${i+1}"><img loading="lazy" src="assets/c${i+1}.webp" alt="LITS – Web Dev ${l}">Digital Learning Course<br>Web Dev · Level ${l} ${icon('arrow')}</button>`).join('')}</div><dialog aria-label="${labels[4]}"><button class="close" aria-label="${close}">${icon('close')}</button><img alt=""><a target="_blank" rel="noopener" class="btn primary">PDF ${t('öffnen|preview|перегляд')} ${icon('arrow')}</a></dialog>`,

`<div class="contact"><div class="contact-info">${contacts}</div><div class="email-panel"><div class="mail-symbol">${icon('mail')}</div><h3>${t('Lassen Sie uns über Ihr Projekt sprechen.|Let’s talk about your project.|Обговорімо ваш проєкт.')}</h3><p>${t('Beschreiben Sie kurz Ihre Idee. Ihr E-Mail-Programm öffnet einen vorbereiteten Entwurf.|Tell me a little about your idea. Your email app opens a prepared draft.|Коротко опишіть свою ідею. Відкриється поштовий застосунок із підготовленою чернеткою.')}</p>${emailBtn()}${copyBtn()}</div></div>`,
`<div class="steps">${processSteps.map(([n,d],i)=>`<article><em>0${i+1}</em><h3>${t(n)}</h3><p>${t(d)}</p></article>`).join('')}</div>`,
faq.map(([q,a])=>`<details><summary>${t(q)}</summary><div class="faq-answer"><div><p>${t(a)}</p></div></div></details>`).join(''),
`<p>${t('Wenn sich Ihr E-Mail-Programm geöffnet hat, senden Sie die Nachricht bitte dort ab.|If your email app has opened, please send the message there.|Якщо поштову програму відкрито, надішліть лист у ній.')}</p><p>${t('Falls sich kein Fenster öffnet, schreiben Sie direkt an|If no window opens, write directly to|Якщо вікно не відкрилося, напишіть на')} <a class="email-action" href="${draft}">${email}</a>.</p>${link(0,labels[0],'btn')}`,
`<p>${t('Persönliches Portfolio von|Personal portfolio of|Особисте портфоліо')} ${nameFull}</p>${contacts}`,
`<p>${t('Verantwortlich für diese Website ist Vladyslav Chykaliuk, Deutschland. Die gewählte Sprache wird im lokalen Browserspeicher hinterlegt, bis Sie die Websitedaten löschen. Diese Seite verwendet keine Analyse- oder Werbedienste. Beim Online-Abruf verarbeitet der Hostingdienst technische Verbindungsdaten wie die IP-Adresse. Der E-Mail-Link öffnet einen vorbereiteten Entwurf in Ihrem E-Mail-Programm. Erst wenn Sie ihn absenden, erhalte ich Ihre Angaben zur Bearbeitung Ihrer Anfrage. Für Auskunft, Berichtigung oder Löschung wenden Sie sich bitte an mich.|Vladyslav Chykaliuk, Germany, is responsible for this site. Your language choice stays in local storage until you clear site data. This site uses no analytics or ads. When accessed online, the host processes connection data such as your IP address. The email link opens a prepared draft in your email app. I receive your details to respond only when you send it. Contact me for access, correction or deletion.|За сайт відповідає Владислав Чикалюк, Німеччина. Вибір мови зберігається у браузері до очищення даних сайту. Аналітика та реклама не використовуються. При перегляді онлайн хостинг обробляє технічні дані, зокрема IP-адресу. Посилання відкриває підготовлену чернетку у поштовому застосунку. Я отримаю дані для відповіді лише після відправлення листа. З питань доступу, виправлення чи видалення даних звертайтеся до мене.')}</p>${contacts}`,
`<p>404</p>${link(0,labels[0]+icon('arrow'),'btn primary')}`];

const logo=link(0,'<img width="74" height="44" src="assets/vc.svg" alt="Vladyslav Chykaliuk">','logo');
const portal=`<div class="portal-scene" aria-label="${t('Interaktives 3D-Portal mit meinen Projekten|Interactive 3D portal with my projects|Інтерактивний 3D-портал з моїми проєктами')}">
<div class="portal-aura" aria-hidden="true"></div><div class="portal-fallback" aria-hidden="true"></div><canvas class="portal-canvas" width="640" height="640" aria-hidden="true"></canvas>
<div class="portal-world">${projectData.map(([n,path],i)=>`<a class="portal-card portal-card-${i+1}" href="https://chykaliuk.github.io/${path}/" target="_blank" rel="noopener noreferrer" aria-label="${view} – ${n}"><span class="portal-browser"><i></i><i></i><i></i><span>${n}</span>${icon('arrow')}</span><img src="assets/p${i+1}.webp" width="1100" height="695" alt="${n}"><span class="portal-card-caption">${n}${icon('arrow')}</span></a>`).join('')}
${['HTML','CSS','JavaScript','Angular','3D'].map((l,i)=>`<span aria-hidden="true" class="portal-chip chip-${i+1}">${l}</span>`).join('')}</div>
</div>`;
const hero=`<div class="hero wrap"><div class="copy"><div class="status"><i></i>${t('Offen für Projektanfragen|Open to project enquiries|Відкритий до проєктів')}</div><h1>Vladyslav <br><span>Chykaliuk</span></h1><div class="role">${role.split(' · ').map(s=>'<span>'+s+'</span>').join(' <em>·</em> ')}</div><p>${intro}</p><div class="actions"><a href="#projekte" class="btn primary">${work}${icon('arrow')}</a>${emailBtn(cta,'btn')}<a href="#ueber-mich" class="more">${labels[1]}${icon('down')}</a></div><div class="hero-email-fallback">${copyBtn()}</div></div>${portal}<div class="rail"><a href="#ueber-mich">${icon('mouse')}${t('Scrollen|Scroll|Гортати')}${icon('down')}</a><span>${icon('pin')}${country}</span></div></div>`;
const top=`<header><div class="scroll-progress" aria-hidden="true"></div><div class="wrap bar">${logo}<nav id="nav">${[0,1,2,3,4,5].map(nav).join('')}</nav><div class="lang">${icon('globe')}${['de','en','uk'].map((l,i)=>`<button data-lang="${l}" aria-pressed="${lang===l}" lang="${l}">${['DE','EN','UA'][i]}</button>`).join('<span>/</span>')}</div><button class="menu" aria-label="${t('Menü|Menu|Меню')}" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></header>`;
const bottom=`<footer><div class="wrap"><div class="foot"><div><strong>${link(0,nameFull)}</strong><p>${t('Webentwicklung · Frontend · 3D Design|Web development · Frontend · 3D Design|Веброзробка · Frontend · 3D-дизайн')}</p></div><div>${contacts}<div class="footer-email">${emailBtn(emailLabel,'btn')}${copyBtn()}</div></div><div class="links">${labels.map((l,i)=>link(i,i===11?'404':l)).join('')}</div></div><small>© ${Math.max(2027,new Date().getFullYear())} ${nameFull} · ${t('Persönliches Portfolio|Personal portfolio|Особисте портфоліо')}</small></div></footer>${emailBtn(cta,'mobile btn primary')}`;
document.title=page===7?t('FAQ zur Website-Erstellung – Webdesign & Projektablauf|Website creation FAQ – Web Design & Project Process|Часті запитання про створення сайтів – вебдизайн та етапи роботи'):page?titles[page]+' – '+nameFull:nameFull+' – '+t('Webentwickler in Deutschland|Web Developer in Germany|Веброзробник у Німеччині');
document.body.innerHTML=top+'<main>'+(page?`<div class="crumb wrap">${link(0)} &nbsp; / &nbsp; ${labels[page]}</div>`+section(page,blocks[page]):hero+[1,2,3,4,6,7,5].map(i=>section(i,blocks[i])).join(''))+'</main>'+bottom;
const menu=open=>{$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open);$('.menu').innerHTML=icon(open?'close':'menu')};
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));
$('nav').onclick=()=>menu(false);
document.onkeydown=e=>{if(e.key==='Escape')menu(false)};
all('[data-lang]').forEach(b=>b.onclick=()=>{
const y=scrollY;
lang=b.dataset.lang;try{localStorage.setItem('vc-lang',lang)}catch{}
if(location.search.includes('lang='))try{history.replaceState(null,'',url(page)+location.hash)}catch{}
render();scrollTo({top:y,behavior:'instant'});$('[aria-pressed=true]').focus({preventScroll:true});
});
all('.cert').forEach(b=>b.onclick=()=>{const d=$('dialog');$('dialog img').src=b.querySelector('img').src;$('dialog img').alt=b.innerText;$('dialog a').href='certificates/'+b.dataset.cert+'.pdf';$('.close').onclick=()=>d.close();d.onclick=e=>{if(e.target===d)d.close()};d.showModal()});
all('[data-copy]').forEach(button=>button.onclick=async()=>{
 const status=button.nextElementSibling;
 let ok=false;
 try{await navigator.clipboard.writeText(email);ok=true}catch{
  const selection=window.getSelection(), range=document.createRange();
  range.selectNodeContents(button.querySelector('.email-value'));
  selection.removeAllRanges();selection.addRange(range);
  try{ok=document.execCommand('copy')}catch{}
  if(ok)selection.removeAllRanges();
 }
 status.textContent=ok?t('E-Mail kopiert.|Email copied.|Адресу скопійовано.'):t('Bitte markierte Adresse kopieren (Strg+C).|Copy the selected address (Ctrl+C).|Скопіюйте виділену адресу (Ctrl+C).');
 if(ok){button.classList.add('copied');setTimeout(()=>{if(button.isConnected){button.classList.remove('copied');status.textContent=''}},2200)}
});
window.enhance?.();
}
function mark(){let n=page;if(!n)all('section').forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.42)n=pages.indexOf(s.id)});all('[data-nav]').forEach(a=>{const active=+a.dataset.nav===n;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current',page?'page':'location');else a.removeAttribute('aria-current')})}
render();mark();



