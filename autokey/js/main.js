/* ============================================================
   AUTOKEY — main.js
   Language switch (AR/EN + RTL) · vehicle search · FAQ ·
   mobile nav · WhatsApp / call config · contact form
   ============================================================ */

/* ⚠️ IMPORTANT — Replace with your real contact numbers: */
const AK_CONFIG = {
  phoneDisplay: "+212 6 XX XX XX XX",
  phoneTel: "+212600000000",
  whatsapp: "212600000000"          // country code + number, digits only
};

/* ---------------- Language ---------------- */
function akLang(){
  return localStorage.getItem('ak-lang')
      || (navigator.language && navigator.language.startsWith('ar') ? 'ar' : 'en');
}
function akT(key){
  const dict = (window.AK_I18N || {})[akLang()] || {};
  return dict[key] !== undefined ? dict[key] : key;
}
function akApplyLang(lang){
  localStorage.setItem('ak-lang', lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = akT(el.dataset.i18n);
    if (v.indexOf('<') !== -1) el.innerHTML = v; else el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = akT(el.dataset.i18nPh);
  });
  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.classList.toggle('on', b.dataset.lang === lang);
  });
  // dynamic spots
  renderVehicleResult();
  renderReviews();
  document.querySelectorAll('.js-year').forEach(el => {
    el.textContent = akLang() === 'ar'
      ? '© ' + new Date().getFullYear() + ' AUTOKEY — جميع الحقوق محفوظة'
      : '© ' + new Date().getFullYear() + ' AUTOKEY. All rights reserved.';
  });
  const waTexts = {
    en: "Hello AUTOKEY! I need help with my car key.",
    ar: "مرحباً AUTOKEY! أحتاج مساعدة في مفتاح سيارتي."
  };
  document.querySelectorAll('.js-wa-link').forEach(a => {
    a.href = 'https://wa.me/' + AK_CONFIG.whatsapp + '?text=' + encodeURIComponent(waTexts[akLang()]);
    a.target = '_blank'; a.rel = 'noopener';
  });
  const vsTexts = {
    en: "Hello AUTOKEY! I checked my vehicle on your website and I'd like a quote.",
    ar: "مرحباً AUTOKEY! تحققت من سيارتي في موقعكم وأود الحصول على عرض سعر."
  };
  const vsBtn = document.getElementById('vs-wa-btn');
  if (vsBtn) vsBtn.href = 'https://wa.me/' + AK_CONFIG.whatsapp + '?text=' + encodeURIComponent(vsTexts[akLang()]);

  buildVehicleFormSelects();
  buildServiceSelect();
}

/* ---------------- Phone / call links ---------------- */
function akApplyContact(){
  document.querySelectorAll('.js-phone-display').forEach(el => el.textContent = AK_CONFIG.phoneDisplay);
  document.querySelectorAll('.js-phone-link').forEach(a => a.href = 'tel:' + AK_CONFIG.phoneTel);
}

/* ---------------- Mobile nav ---------------- */
function initNav(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('main-nav');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    nav.classList.toggle('open');
  });
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, {passive:true});
}

/* ---------------- Vehicle search ---------------- */
let lastVehicle = null;

function populateSelect(sel, items, placeholderKey){
  const lang = akLang();
  sel.innerHTML = '';
  const ph = document.createElement('option');
  ph.value = ''; ph.textContent = akT(placeholderKey); ph.disabled = true; ph.selected = true;
  sel.appendChild(ph);
  items.forEach(v => {
    const o = document.createElement('option');
    o.value = v; o.textContent = v;
    sel.appendChild(o);
  });
}

function buildVehicleFormSelects(){
  const mk = document.getElementById('v-make');
  if (!mk) return;
  const D = window.AK_DATA;
  populateSelect(mk, Object.keys(D.vehicles).sort(), 'ph_make');

  const md = document.getElementById('v-model');
  const yr = document.getElementById('v-year');
  md.innerHTML = ''; yr.innerHTML = '';
  const phM = document.createElement('option');
  phM.value=''; phM.textContent = akT('ph_model'); phM.disabled = true; phM.selected = true;
  md.appendChild(phM);
  const phY = document.createElement('option');
  phY.value=''; phY.textContent = akT('ph_year'); phY.disabled = true; phY.selected = true;
  yr.appendChild(phY);
  for (let y = D.yearMax; y >= D.yearMin; y--) {
    const o = document.createElement('option');
    o.value = y; o.textContent = y;
    yr.appendChild(o);
  }
  lastVehicle = null;
  const res = document.getElementById('vsearch-result');
  if (res) res.classList.remove('show');
}

function initVehicleSearch(){
  const mk = document.getElementById('v-make');
  if (!mk) return;
  const md = document.getElementById('v-model');
  const yr = document.getElementById('v-year');
  const btn = document.getElementById('v-check');
  const res = document.getElementById('vsearch-result');

  mk.addEventListener('change', () => {
    const models = (window.AK_DATA.vehicles[mk.value] || []).slice().sort();
    md.innerHTML = '';
    const ph = document.createElement('option');
    ph.value=''; ph.textContent = akT('ph_model'); ph.disabled = true; ph.selected = true;
    md.appendChild(ph);
    models.forEach(m => { const o=document.createElement('option'); o.value=m; o.textContent=m; md.appendChild(o); });
  });

  btn.addEventListener('click', () => {
    if (!mk.value || !md.value || !yr.value) {
      res.classList.add('show');
      document.getElementById('vs-res-title').textContent = akT('vs_select_all');
      document.getElementById('vs-res-text').textContent = '';
      document.getElementById('vs-wa-btn').style.display = 'none';
      return;
    }
    lastVehicle = { make: mk.value, model: md.value, year: yr.value };
    renderVehicleResult();
  });
}

function renderVehicleResult(){
  const res = document.getElementById('vsearch-result');
  if (!res || !lastVehicle) return;
  const {make, model, year} = lastVehicle;
  const title = akT('vs_res_t').replace('{make}', make).replace('{model}', model).replace('{year}', year);
  document.getElementById('vs-res-title').innerHTML = '<b>' + title + '</b>';
  document.getElementById('vs-res-text').textContent = akT('vs_res_p');
  document.getElementById('vs-wa-btn').style.display = '';
  res.classList.add('show');
}

/* ---------------- Contact form (WhatsApp) ---------------- */
function buildServiceSelect(){
  const sel = document.getElementById('f-service');
  if (!sel) return;
  const keys = ['svc1_t','svc2_t','svc3_t','svc4_t','svc5_t','svc6_t','svc7_t'];
  const cur = sel.dataset.picked;
  sel.innerHTML = '';
  const ph = document.createElement('option');
  ph.value=''; ph.textContent = akT('svc_select'); ph.disabled = true;
  if (!cur) ph.selected = true;
  sel.appendChild(ph);
  keys.forEach(k => {
    const o = document.createElement('option');
    o.value = akT(k); o.textContent = akT(k);
    if (o.value === cur) o.selected = true;
    sel.appendChild(o);
  });
}

function initContactForm(){
  const form = document.getElementById('contact-form');
  if (!form) return;
  const sel = document.getElementById('f-service');
  sel.addEventListener('change', () => sel.dataset.picked = sel.value);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => (document.getElementById(id).value || '').trim();
    const lang = akLang();
    let msg;
    if (lang === 'ar') {
      msg = 'مرحباً AUTOKEY،\n\nالاسم: ' + v('f-name') +
            '\nالهاتف: ' + v('f-phone') +
            (v('f-vehicle') ? '\nالسيارة: ' + v('f-vehicle') : '') +
            (v('f-service') ? '\nالخدمة: ' + v('f-service') : '') +
            '\n\nالرسالة: ' + v('f-message');
    } else {
      msg = 'Hello AUTOKEY,\n\nName: ' + v('f-name') +
            '\nPhone: ' + v('f-phone') +
            (v('f-vehicle') ? '\nVehicle: ' + v('f-vehicle') : '') +
            (v('f-service') ? '\nService: ' + v('f-service') : '') +
            '\n\nMessage: ' + v('f-message');
    }
    window.open('https://wa.me/' + AK_CONFIG.whatsapp + '?text=' + encodeURIComponent(msg), '_blank');
    document.getElementById('form-success').classList.add('show');
    form.reset();
    delete sel.dataset.picked;
  });
}

/* ---------------- Reviews ---------------- */
function renderReviews(){
  const wrap = document.getElementById('reviews-grid');
  if (!wrap) return;
  const lang = akLang();
  wrap.innerHTML = '';
  window.AK_DATA.reviews.forEach(r => {
    const text = lang === 'ar' ? r.text_ar : r.text_en;
    const card = document.createElement('div');
    card.className = 'card review-card reveal visible';
    card.innerHTML =
      '<div class="stars" aria-label="5/5">★★★★★</div>' +
      '<p>"' + text + '"</p>' +
      '<div class="review-who">' +
        '<div class="avatar">' + r.name.charAt(0) + '</div>' +
        '<div><strong>' + r.name + '</strong>' +
        '<span>' + r.location + (r.sample ? ' <em class="sample-tag">' + akT('sample') + '</em>' : '') + '</span></div>' +
      '</div>';
    wrap.appendChild(card);
  });
}

/* ---------------- FAQ accordion ---------------- */
function initFaq(){
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const open = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(o => {
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!open) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });
}

/* ---------------- Reveal on scroll ---------------- */
function initReveal(){
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) en.target.classList.add('visible'); });
  }, {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  akApplyContact();
  initVehicleSearch();
  initContactForm();
  initFaq();
  initReveal();
  akApplyLang(akLang());
  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.addEventListener('click', () => akApplyLang(b.dataset.lang));
  });
});
