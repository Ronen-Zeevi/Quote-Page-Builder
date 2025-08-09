// Content (Hebrew) derived from the user's specification
const PAGE_CONTENT = {
  header: {
    title: "הצעת מחיר לטיול מאורגן לדרום איטליה ופוליה",
    subtitle: "טיול מאורגן לדרום איטליה הלוקח אותנו למחוזות האותנטיים ביותר של ארץ המגף ומפגיש אותנו עם הטעם האמיתי של איטליה."
  },
  pricing: {
    price: "1240",
    currency: "USD",
    price_per: "לאדם בחדר זוגי",
    includes: [
      "טיסות שכר הלוך ושוב תל אביב - נאפולי",
      "אוטובוס תיירים נוח וממוזג",
      "לינה בבתי מלון מדרגת תיירות טובה",
      "מדריך טיולים ישראלי מצוות 'אשת טורס'",
      "כלכלה: לינה וארוחת בוקר",
      "כניסות לאתרים כפי שמצוין במסלול",
      "טיפים לנותני שירותים מקומיים: נהג"
    ],
    excludes: [
      "ביטוחים",
      "הוצאות אישיות",
      "סיורי בחירה",
      "סבלות",
      "מס לינה (במידה וקיים-תשלום ישירות בבית המלון)",
      "טיפ למדריך הישראלי (מקובל לתת 5 אירו לאדם ליום)"
    ]
  },
  itinerary: [
    { day: 1, title: "תל אביב >> נפולי", description: "ניפגש בנמל התעופה בן גוריון לטיסה ישירה לנפולי שבדרום איטליה. לאחר הנחיתה וסידורים פורמליים בשדה התעופה נצא בנסיעה למלוננו.", accommodation: "לינה באזור קמפניה" },
    { day: 2, title: "מפרץ סלרנו / חוות בופלו / ויאטרי סול מארה", description: "נתחיל בעיר הנמל סלרנו, נבקר באתריה המפורסמים ונטייל בטיילת ובמדרחוב. נמשיך לחוות בופלו לייצור גבינות מוצרלה, ונסיים בעיירת אמני החרס ויאטרי סול מארה.", accommodation: "לינה באזור קמפניה" },
    { day: 3, title: "סורנטו / אמלפי / פוזיטנו", description: "יום קסום בנופי אזור אמלפי. ניסע לאורך הכביש המפותל, נעצור בכפרים ציוריים, נצפה על פוזיטנו ונסייר ברחובות אמלפי העתיקה. נבקר גם בעיירת הקיט סורנטו המשקיפה אל הר הגעש ווזוב.", accommodation: "לינה באזור קמפניה" },
    { day: 4, title: "נאפולי", description: "סיור מרתק בנאפולי. נתחיל בכיכר גריבאלדי, נתור את העיר העתיקה, נראה את הדואומו, גלריית אומברטו, תיאטרון סן קרלו ונבלה ברחובות השוקקים.", accommodation: "לינה באזור פוליה" },
    { day: 5, title: "מרטינה פרנקה / אלברובלו / פוליניאנו א-מארה", description: "נסייר באלברובלו, אתר מורשת של אונסק\"ו, הידועה בבתי הטרולי הייחודיים. נבקר בעיר הבארוק מרטינה פרנקה ובפוליניאנו א-מארה, הבנויה על מורדות הצוקים.", accommodation: "לינה באזור פוליה" },
    { day: 6, title: "אוסטוני / לצ'ה", description: "נבקר בעיר הלבנה אוסטוני ונסייר בסמטאותיה. נמשיך ללצ'ה, 'פירנצה של הדרום', הידועה במבני הבארוק המרשימים שלה, נראה את האמפיתיאטרון הרומי ובזיליקת סנטה קרוצ'ה.", accommodation: "לינה באזור פוליה" },
    { day: 7, title: "מערת הנטיפים: גרוטה די קסטלנה / עיר המערות מאטרה", description: "נתחיל בביקור במערת הנטיפים גרוטה די קסטלנה, הנחשבת ליפה בעולם. נמשיך לסיור בעיר מאטרה, בה תושבים עדיין גרים במערות חצובות בסלע ונסייר ברובעי הסאסי המרתקים.", accommodation: "לינה באזור פוליה" },
    { day: 8, title: "בארי / נאפולי >> תל אביב", description: "נצא לבארי, בירת חבל פוליה. נסייר בטיילת ובמרכז העתיק. בהתאם לשעת הטיסה, נשלים קניות וניסע לשדה התעופה בנאפולי לטיסה חזרה לתל אביב.", accommodation: "" }
  ],
  flight_details: {
    outbound: {
      title: "טיסת הלוך: תל אביב - נאפולי",
      operator: "ישראייר",
      flight_number: "6H345",
      date: "20.08.25",
      departure_time: "15:00",
      departure_airport: "תל אביב (TLV)",
      arrival_time: "17:25",
      arrival_airport: "נאפולי (NAP)",
      duration: "03:25 שעות",
      notes: [
        "טיסת שכר",
        "המחיר כולל מזוודה (23 ק\"ג), תיק יד וטרולי",
        "הטיסה אינה כוללת ארוחה",
        "הטיסה יוצאת מטרמינל 3"
      ]
    },
    return: {
      title: "טיסת חזור: נאפולי - תל אביב",
      operator: "ישראייר",
      flight_number: "6H346",
      date: "27.08.25",
      departure_time: "18:25",
      departure_airport: "נאפולי (NAP)",
      arrival_time: "22:20",
      arrival_airport: "תל אביב (TLV)",
      duration: "02:55 שעות",
      notes: [
        "טיסת שכר",
        "המחיר כולל מזוודה (23 ק\"ג), תיק יד וטרולי",
        "הטיסה אינה כוללת ארוחה"
      ]
    }
  },
  accommodation_details: {
    title: "בתי מלון",
    hotels: [
      { name: "Hotel Plaza Caserta", rating: "פרטים", check_in: "20.08.2025", check_out: "23.08.2025" },
      { name: "Hotel Cecere", rating: "פרטים", check_in: "23.08.2025", check_out: "27.08.2025" },
    ],
    note: "*מלונות הטיול הם המוצגים, או דומים להם ברמתם."
  },
  optional_tours: {
    title: "סיורי בחירה",
    tours: [
      { name: "ביקור במערת האיזמרגד ושייט במפרץ אמלפי", description: "הפלגה לאורך חוף אמלפי המפורסם באיטליה כולל העיירות מאיורי ומינורי.", price: "30 יורו" },
      { name: "סיור ערב – באחת מהעיירות טראני / טרנטו / ברינדיזי", description: "נצא לסיור רגלי באחת מהעיירות האותנטיות שלחופי הים האדריאטי. נסייר בנמל הדייגים וסמטאות העיר העתיקה.", price: "25 יורו" }
    ]
  },
  general_information: {
    title: "מידע כללי וחשוב",
    items: [
      { topic: "חשמל", details: "220 וולט, 50 הרץ. שקעים בעלי שני פינים עגולים. מומלץ להביא מפצל ומתאם בינלאומי." },
      { topic: "מטבע", details: "המטבע הרשמי הוא אירו (EUR)." },
      { topic: "תקשורת", details: "קידומת החיוג הבינלאומית של איטליה היא 39. ברוב המלונות והמסעדות יש אינטרנט אלחוטי." },
      { topic: "אשרות כניסה", details: "אזרחים ישראלים אינם זקוקים לוויזה לשהייה של עד 90 יום." },
      { topic: "ביטוח ובריאות", details: "חובה לרכוש ביטוח נסיעות מקיף. מומלץ להתייעץ במרפאת מטיילים לגבי הצורך בחיסונים." }
    ]
  },
  footer: {
    note: "תוכנית הטיול מתארת את האתרים בהם נבקר, אך לא בהכרח את סדר הביקורים או כיוון הנסיעה."
  }
};

// Curated image queries for hero & gallery (Unsplash Source)
const IMAGE_QUERIES = [
  { q: 'Amalfi Coast', alt: 'חוף אמלפי' },
  { q: 'Positano Italy', alt: 'פוזיטנו' },
  { q: 'Sorrento Italy', alt: 'סורנטו' },
  { q: 'Alberobello trulli', alt: 'אלברובלו - בתי טרולי' },
  { q: 'Matera Italy sassi', alt: 'מאטרה - עיר המערות' },
  { q: 'Polignano a Mare', alt: 'פוליניאנו א-מארה' },
  { q: 'Naples Italy', alt: 'נאפולי' },
  { q: 'Lecce Italy', alt: 'לצ\'ה' }
];

function unsplash(query, w = 1600, h = 900){
  return `https://source.unsplash.com/${w}x${h}/?${encodeURIComponent(query)}`;
}

function formatNumber(numString){
  const n = Number(numString || 0);
  return n.toLocaleString('he-IL');
}

function byId(id){ return document.getElementById(id); }

function renderHeader(){
  byId('title').textContent = PAGE_CONTENT.header.title;
  byId('subtitle').textContent = PAGE_CONTENT.header.subtitle;
}

function renderPricing(){
  byId('price-amount').textContent = formatNumber(PAGE_CONTENT.pricing.price);
  byId('price-per').textContent = PAGE_CONTENT.pricing.price_per;
  // Short includes preview in the price box
  const mini = byId('mini-includes-list');
  PAGE_CONTENT.pricing.includes.slice(0,3).forEach(item => {
    const li = document.createElement('li');
    li.textContent = item;
    mini.appendChild(li);
  });
}

function renderIncludesExcludes(){
  const incUl = byId('includes-list');
  const excUl = byId('excludes-list');
  PAGE_CONTENT.pricing.includes.forEach(item => { const li = document.createElement('li'); li.textContent = item; incUl.appendChild(li); });
  PAGE_CONTENT.pricing.excludes.forEach(item => { const li = document.createElement('li'); li.textContent = item; excUl.appendChild(li); });
}

function flightCardHtml(f){
  const notes = f.notes.map(n => `<li>${n}</li>`).join('');
  return `
    <h3>${f.title}</h3>
    <div class="flight-row">
      <span class="flight-pill">${f.operator}</span>
      <span class="flight-pill">${f.flight_number}</span>
      <span class="flight-pill">${f.date}</span>
    </div>
    <p class="meta">יציאה: ${f.departure_airport} • ${f.departure_time}</p>
    <p class="meta">נחיתה: ${f.arrival_airport} • ${f.arrival_time}</p>
    <p class="meta">משך טיסה: ${f.duration}</p>
    <ul class="icon-list">${notes}</ul>
  `;
}

function renderFlights(){
  byId('outbound-card').innerHTML = flightCardHtml(PAGE_CONTENT.flight_details.outbound);
  byId('return-card').innerHTML = flightCardHtml(PAGE_CONTENT.flight_details.return);
}

function renderItinerary(){
  const root = byId('itinerary-list');
  PAGE_CONTENT.itinerary.forEach((d, idx) => {
    const details = document.createElement('details');
    if(idx === 0) details.open = true;
    const summary = document.createElement('summary');
    const badge = document.createElement('span');
    badge.className = 'day-badge';
    badge.textContent = `יום ${d.day}`;
    const title = document.createElement('span');
    title.textContent = d.title;
    summary.appendChild(badge);
    summary.appendChild(title);

    const panel = document.createElement('div');
    panel.className = 'panel';
    const p = document.createElement('p');
    p.textContent = d.description;
    const acc = document.createElement('div');
    acc.className = 'accommodation';
    acc.textContent = d.accommodation ? `מקום לינה: ${d.accommodation}` : '';
    panel.appendChild(p);
    panel.appendChild(acc);

    details.appendChild(summary);
    details.appendChild(panel);
    root.appendChild(details);
  });

  // Allow single-open accordion
  root.addEventListener('toggle', (e) => {
    if(e.target.tagName.toLowerCase() !== 'details' || !e.target.open) return;
    [...root.querySelectorAll('details')].forEach(d => { if(d !== e.target) d.open = false; });
  });
}

function renderHotels(){
  byId('hotels-title').textContent = PAGE_CONTENT.accommodation_details.title;
  byId('hotels-note').textContent = PAGE_CONTENT.accommodation_details.note;
  const list = byId('hotels-list');
  PAGE_CONTENT.accommodation_details.hotels.forEach(h => {
    const card = document.createElement('div');
    card.className = 'hotel-card';
    card.innerHTML = `
      <h3>${h.name}</h3>
      <div class="dates">כניסה: ${h.check_in} • יציאה: ${h.check_out}</div>
    `;
    list.appendChild(card);
  });
}

function renderOptionalTours(){
  byId('optional-tours-title').textContent = PAGE_CONTENT.optional_tours.title;
  const list = byId('optional-tours-list');
  PAGE_CONTENT.optional_tours.tours.forEach(t => {
    const card = document.createElement('div');
    card.className = 'tour-card';
    card.innerHTML = `
      <div>
        <div style="font-weight:800;margin-bottom:6px">${t.name}</div>
        <div class="muted">${t.description}</div>
      </div>
      <div class="price">${t.price}</div>
    `;
    list.appendChild(card);
  });
}

function renderGeneralInfo(){
  byId('general-info-title').textContent = PAGE_CONTENT.general_information.title;
  const root = byId('general-info-list');
  PAGE_CONTENT.general_information.items.forEach(i => {
    const dt = document.createElement('dt'); dt.textContent = i.topic;
    const dd = document.createElement('dd'); dd.textContent = i.details;
    root.appendChild(dt); root.appendChild(dd);
  });
}

function renderFooter(){
  byId('footer-note').textContent = PAGE_CONTENT.footer.note;
}

function renderGallery(){
  const grid = byId('gallery-grid');
  IMAGE_QUERIES.forEach(({q, alt}) => {
    const img = document.createElement('img');
    img.src = unsplash(q, 800, 600);
    img.loading = 'lazy';
    img.alt = `${alt} - איטליה`;
    grid.appendChild(img);
  });
}

function setupHeroCarousel(){
  const hero = document.getElementById('hero');
  const images = IMAGE_QUERIES.slice(0, 4).map(it => unsplash(it.q, 1600, 900));
  let idx = 0;
  function setBg(url){
    hero.style.backgroundImage = `url('${url}')`;
  }
  setBg(images[0]);
  setInterval(() => { idx = (idx + 1) % images.length; setBg(images[idx]); }, 5000);
}

function setupInteractions(){
  // Intersection observer for reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('.card').forEach(el => io.observe(el));

  // Back to top
  const back = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 400){ back.classList.add('show'); } else { back.classList.remove('show'); }
  });
  back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // CTA
  const cta = document.getElementById('cta-book');
  cta.addEventListener('click', () => {
    document.getElementById('optional-tours').scrollIntoView({ behavior: 'smooth' });
  });
}

function init(){
  renderHeader();
  renderPricing();
  renderIncludesExcludes();
  renderFlights();
  renderItinerary();
  renderHotels();
  renderOptionalTours();
  renderGallery();
  renderGeneralInfo();
  renderFooter();
  setupHeroCarousel();
  setupInteractions();
}

document.addEventListener('DOMContentLoaded', init);