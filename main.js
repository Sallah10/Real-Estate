/* ═══════════════════════════════════════════
   Lade Olagbenro & Co. — main.js
═══════════════════════════════════════════ */

/* ── Property detail data ── */
const PROPS = {
  P001: {
    title: '4-Bed Detached Duplex',
    address: 'No. 8, Aare Avenue, New Bodija Estate, Ibadan, Oyo State',
    price: '₦45,000,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-res', icon: 'ti-building',
    chips: [
      { icon: 'ti-bed',              label: '<strong>4</strong> Bedrooms' },
      { icon: 'ti-bath',             label: '<strong>3</strong> Bathrooms' },
      { icon: 'ti-ruler-2',          label: '<strong>320</strong> sqm' },
      { icon: 'ti-file-certificate', label: 'C of O' },
    ],
    desc: 'A well-finished detached duplex in a quiet estate with 24-hour security, paved roads, and a reliable borehole water supply. The property sits on approximately 320 sqm of land and features a spacious living area, a fitted kitchen, a BQ, and a 2-car garage. Ideal for a family or a professional buyer looking for a move-in ready home in one of Ibadan\'s most sought-after addresses.',
    agentAv: 'AO', agentName: 'Adunola Olagbenro', agentRole: 'Senior Agent · Ibadan',
  },
  P002: {
    title: '2-Bed Terrace House',
    address: 'Maitama District, Abuja, FCT',
    price: '₦3,800,000/yr',
    status: 'For rent', statusClass: 'b-rent',
    gradient: 'g-ter', icon: 'ti-home',
    chips: [
      { icon: 'ti-bed',  label: '<strong>2</strong> Bedrooms' },
      { icon: 'ti-bath', label: '<strong>2</strong> Bathrooms' },
      { icon: 'ti-car',  label: 'Parking' },
    ],
    desc: 'A neatly maintained 2-bedroom terrace in a secure Maitama enclave. The property comes with constant water supply, pre-paid meter, and access to a shared garden. Suitable for a working professional or small family relocating to Abuja. Available from the 1st of next month.',
    agentAv: 'BK', agentName: 'Bimbo Kuforiji', agentRole: 'Agent · Abuja',
  },
  P003: {
    title: '500 sqm Corner Plot',
    address: 'Bodija Extension, Ibadan, Oyo State',
    price: '₦12,500,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-land', icon: 'ti-trees',
    chips: [
      { icon: 'ti-ruler-2',          label: '<strong>500</strong> sqm' },
      { icon: 'ti-file-certificate', label: 'C of O' },
      { icon: 'ti-road',             label: 'Corner piece' },
    ],
    desc: 'A well-positioned corner plot at the heart of Bodija Extension, one of the fastest-growing residential corridors in Ibadan. The land is dry, flat, and survey-ready. Certificate of Occupancy available. Suitable for residential or mixed-use development. All documents are clean.',
    agentAv: 'AO', agentName: 'Adunola Olagbenro', agentRole: 'Senior Agent · Ibadan',
  },
  P004: {
    title: 'Office Suite, God\'s Own Plaza',
    address: 'Suite 13, God\'s Own Plaza, Area 11, Garki, Abuja',
    price: '₦2,500,000/yr',
    status: 'For rent', statusClass: 'b-rent',
    gradient: 'g-com', icon: 'ti-building-store',
    chips: [
      { icon: 'ti-ruler-2', label: '<strong>85</strong> sqm' },
      { icon: 'ti-car',     label: 'Parking' },
      { icon: 'ti-plug',    label: 'Dedicated power' },
    ],
    desc: 'A fully partitioned office suite in one of Garki\'s busiest commercial plazas. The space comprises a reception, two private offices, a conference room, and a kitchenette. 24-hour security, dedicated parking slots, and back-up generator are included in the service charge.',
    agentAv: 'BK', agentName: 'Bimbo Kuforiji', agentRole: 'Agent · Abuja',
  },
  P005: {
    title: '3-Bed Semi-Detached Bungalow',
    address: 'Alakia Estate, Ibadan, Oyo State',
    price: '₦28,000,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-bung', icon: 'ti-smart-home',
    chips: [
      { icon: 'ti-bed',  label: '<strong>3</strong> Bedrooms' },
      { icon: 'ti-bath', label: '<strong>2</strong> Bathrooms' },
      { icon: 'ti-ruler-2', label: '<strong>240</strong> sqm' },
    ],
    desc: 'A tidy semi-detached bungalow in the serene Alakia Estate. This property features a large living room, modern kitchen, tiled floors throughout, and a small garden at the rear. Good road network and close proximity to the express highway make it an excellent choice for commuters.',
    agentAv: 'AO', agentName: 'Adunola Olagbenro', agentRole: 'Senior Agent · Ibadan',
  },
  P006: {
    title: 'Commercial Plaza, Town Centre',
    address: 'Osogbo Town Centre, Osun State',
    price: '₦120,000,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-com', icon: 'ti-building-community',
    chips: [
      { icon: 'ti-ruler-2',          label: '<strong>650</strong> sqm' },
      { icon: 'ti-file-certificate', label: 'Govt. Title' },
      { icon: 'ti-building',         label: '2 floors' },
    ],
    desc: 'A two-storey commercial plaza strategically located in Osogbo\'s central business district. The property consists of 18 lockup shops and 4 open-plan office spaces. Currently 80% tenanted with strong rental yield. Price has been reduced for a quick sale — first serious offer considered.',
    agentAv: 'TF', agentName: 'Taiwo Faleye', agentRole: 'Agent · Osogbo',
  },
  P007: {
    title: '1,000 sqm Plot of Land',
    address: 'Pepsi Cola Area, Osogbo, Osun State',
    price: '₦8,500,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-land', icon: 'ti-map',
    chips: [
      { icon: 'ti-ruler-2',          label: '<strong>1,000</strong> sqm' },
      { icon: 'ti-file-certificate', label: 'C of O' },
    ],
    desc: 'A spacious plot of land in the popular Pepsi Cola neighbourhood of Osogbo. The land is accessible via a tarred road, fenced on two sides, and sits in a rapidly developing area with good infrastructure. Certificate of Occupancy is registered and clean. Perfect for residential or commercial development.',
    agentAv: 'TF', agentName: 'Taiwo Faleye', agentRole: 'Agent · Osogbo',
  },
  P008: {
    title: '5-Bed Luxury Mansion',
    address: 'Jabi Lake Estate, Jabi, Abuja, FCT',
    price: '₦185,000,000',
    status: 'For sale', statusClass: 'b-sale',
    gradient: 'g-lux', icon: 'ti-crown',
    chips: [
      { icon: 'ti-bed',     label: '<strong>5</strong> Bedrooms' },
      { icon: 'ti-bath',    label: '<strong>5</strong> Bathrooms' },
      { icon: 'ti-ruler-2', label: '<strong>680</strong> sqm' },
      { icon: 'ti-swimming-pool', label: 'Pool' },
    ],
    desc: 'An exquisitely finished 5-bedroom mansion in the exclusive Jabi Lake Estate. Features include a private pool, home cinema, smart lighting, chef\'s kitchen, triple-car garage, and a fully staffed BQ. The property is fully detached on a 680 sqm plot with a perimeter fence and automated gate. A rare find.',
    agentAv: 'BK', agentName: 'Bimbo Kuforiji', agentRole: 'Agent · Abuja',
  },
};

/* ── State ── */
let activeFilter = 'all';
let activeSlot   = null;
let toastTimer   = null;
const wished     = new Set();

/* ── DOM refs ── */
const navEl        = document.getElementById('nav');
const hamBtn       = document.getElementById('ham');
const drawerEl     = document.getElementById('drawer');
const searchInput  = document.getElementById('search-input');
const statusSel    = document.getElementById('status-filter');
const typeSel      = document.getElementById('type-filter');
const propGrid     = document.getElementById('prop-grid');
const noResults    = document.getElementById('no-results');
const detailOverlay= document.getElementById('detail-overlay');
const detailClose  = document.getElementById('detail-close');
const bookOverlay  = document.getElementById('book-overlay');
const bookClose    = document.getElementById('book-close');
const bookBtn      = document.getElementById('book-btn');
const bookForm     = document.getElementById('book-form');
const contactForm  = document.getElementById('contact-form');
const toastEl      = document.getElementById('toast');
const toastIcon    = document.getElementById('toast-icon');
const toastTitle   = document.getElementById('toast-title');
const toastSub     = document.getElementById('toast-sub');
const backTop      = document.getElementById('back-top');

/* ════════════════
   NAV
════════════════ */
window.addEventListener('scroll', () => {
  navEl.classList.toggle('scrolled', window.scrollY > 8);
  backTop.classList.toggle('show', window.scrollY > 350);
});

hamBtn.addEventListener('click', () => {
  const open = drawerEl.classList.toggle('open');
  hamBtn.querySelector('i').className = open ? 'ti ti-x' : 'ti ti-menu-2';
});

drawerEl.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  drawerEl.classList.remove('open');
  hamBtn.querySelector('i').className = 'ti ti-menu-2';
}));

/* smooth anchor scroll */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ════════════════
   HERO QUICK TAGS
════════════════ */
document.querySelectorAll('.hero-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    searchInput.value = tag.dataset.q;
    applyFilters();
    document.getElementById('listings').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ════════════════
   FILTER & SEARCH
════════════════ */
function applyFilters() {
  const query  = searchInput.value.trim().toLowerCase();
  const status = statusSel.value;
  const type   = typeSel.value;
  let   visible = 0;

  document.querySelectorAll('.prop-card').forEach(card => {
    const cType   = card.dataset.type   || '';
    const cCity   = card.dataset.city   || '';
    const cStatus = card.dataset.status || '';
    const cSearch = card.dataset.search || '';

    const matchFilter =
      activeFilter === 'all' || cType === activeFilter || cCity === activeFilter;

    const matchSearch = !query || cSearch.includes(query);

    const matchStatus = !status || cStatus === status;
    const matchType   = !type   || cType   === type;

    const show = matchFilter && matchSearch && matchStatus && matchType;
    card.classList.toggle('hidden', !show);
    if (show) visible++;
  });

  noResults.style.display = visible === 0 ? 'grid' : 'none';
}

document.querySelectorAll('.f-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener('input', applyFilters);
statusSel.addEventListener('change', applyFilters);
typeSel.addEventListener('change', applyFilters);
document.getElementById('search-btn').addEventListener('click', applyFilters);

/* ════════════════
   WISHLIST
════════════════ */
document.querySelectorAll('.prop-wish').forEach(btn => {
  btn.addEventListener('click', e => {
    e.stopPropagation();
    const id = btn.dataset.id;
    if (wished.has(id)) {
      wished.delete(id);
      btn.classList.remove('on');
      btn.querySelector('i').className = 'ti ti-heart';
    } else {
      wished.add(id);
      btn.classList.add('on');
      btn.querySelector('i').className = 'ti ti-heart-filled';
      showToast('success', 'Saved', 'Property added to your shortlist.');
    }
  });
});

/* ════════════════
   PROPERTY DETAIL MODAL
════════════════ */
function openDetail(id) {
  const p = PROPS[id];
  if (!p) return;

  /* populate */
  document.getElementById('dm-bg').className       = 'bg ' + p.gradient;
  document.getElementById('dm-icon').className     = 'ti ' + p.icon;
  document.getElementById('dm-price').textContent  = p.price;
  const statusEl = document.getElementById('dm-status');
  statusEl.textContent  = p.status;
  statusEl.className    = 'p-badge ' + p.statusClass;
  document.getElementById('dm-title').textContent  = p.title;
  document.getElementById('dm-addr').textContent   = p.address;
  document.getElementById('dm-desc').textContent   = p.desc;
  document.getElementById('dm-id').textContent     = 'Ref: ' + id;

  const chipsEl = document.getElementById('dm-chips');
  chipsEl.innerHTML = p.chips.map(c =>
    `<div class="dm-chip"><i class="ti ${c.icon}"></i>${c.label}</div>`
  ).join('');

  document.getElementById('dm-agent-av').textContent   = p.agentAv;
  document.getElementById('dm-agent-name').textContent = p.agentName;
  document.getElementById('dm-agent-role').textContent = p.agentRole;

  /* store prop title for booking modal */
  bookBtn.dataset.propTitle = p.title;

  detailOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('.prop-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('.prop-wish')) return;
    openDetail(card.dataset.id);
  });
});

detailClose.addEventListener('click', closeDetail);
detailOverlay.addEventListener('click', e => { if (e.target === detailOverlay) closeDetail(); });

function closeDetail() {
  detailOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

/* ════════════════
   BOOKING MODAL
════════════════ */
bookBtn.addEventListener('click', () => {
  document.getElementById('book-prop-name').textContent = bookBtn.dataset.propTitle || '';
  /* set min date to tomorrow */
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('bdate').min = tomorrow.toISOString().split('T')[0];
  activeSlot = null;
  document.querySelectorAll('.ts').forEach(t => t.classList.remove('on'));
  bookOverlay.classList.add('open');
});

bookClose.addEventListener('click', closeBooking);
bookOverlay.addEventListener('click', e => { if (e.target === bookOverlay) closeBooking(); });

function closeBooking() {
  bookOverlay.classList.remove('open');
  bookForm.reset();
  clearBookErrors();
  activeSlot = null;
  document.querySelectorAll('.ts').forEach(t => t.classList.remove('on'));
}

/* time slot toggle */
document.querySelectorAll('.ts').forEach(ts => {
  ts.addEventListener('click', () => {
    document.querySelectorAll('.ts').forEach(t => t.classList.remove('on'));
    ts.classList.add('on');
    activeSlot = ts.dataset.slot;
    document.getElementById('err-slot').classList.remove('show');
  });
});

/* close modals on Escape */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeDetail(); closeBooking(); }
});

/* ════════════════
   FORM VALIDATION
════════════════ */
function val(input, errId, test) {
  const ok = test(input.value.trim());
  input.classList.toggle('err', !ok);
  input.classList.toggle('ok', ok);
  const errEl = document.getElementById(errId);
  if (errEl) errEl.classList.toggle('show', !ok);
  return ok;
}

function clearBookErrors() {
  ['err-bname','err-bphone','err-bdate','err-slot'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('show');
  });
  bookForm.querySelectorAll('.f-inp').forEach(i => i.classList.remove('err','ok'));
}

contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const f = contactForm;
  const ok = [
    val(f.fname,   'err-fname',   v => v.length > 1),
    val(f.lname,   'err-lname',   v => v.length > 1),
    val(f.email,   'err-email',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)),
    val(f.subject, 'err-subject', v => v !== ''),
    val(f.message, 'err-message', v => v.length > 9),
  ].every(Boolean);

  if (!ok) {
    showToast('error', 'Check your form', 'Please fill in all required fields.');
    return;
  }
  showToast('success', 'Message sent!', 'We\'ll get back to you within one business day.');
  contactForm.reset();
  contactForm.querySelectorAll('.f-inp').forEach(i => i.classList.remove('ok','err'));
});

bookForm.addEventListener('submit', e => {
  e.preventDefault();
  const f = bookForm;
  let ok = true;

  if (!f.bname.value.trim()) { document.getElementById('err-bname').classList.add('show'); f.bname.classList.add('err'); ok = false; }
  else { document.getElementById('err-bname').classList.remove('show'); f.bname.classList.remove('err'); }

  if (!f.bphone.value.trim()) { document.getElementById('err-bphone').classList.add('show'); f.bphone.classList.add('err'); ok = false; }
  else { document.getElementById('err-bphone').classList.remove('show'); f.bphone.classList.remove('err'); }

  if (!f.bdate.value) { document.getElementById('err-bdate').classList.add('show'); f.bdate.classList.add('err'); ok = false; }
  else { document.getElementById('err-bdate').classList.remove('show'); f.bdate.classList.remove('err'); }

  if (!activeSlot) { document.getElementById('err-slot').classList.add('show'); ok = false; }

  if (!ok) return;

  closeBooking();
  closeDetail();
  showToast('success', 'Inspection booked!', `${activeSlot} slot confirmed. An agent will call you to confirm.`);
});

/* ════════════════
   TOAST
════════════════ */
function showToast(type, title, sub) {
  clearTimeout(toastTimer);
  toastEl.className = 'toast ' + type;
  toastIcon.className = 'ti t-ico ' + (type === 'success' ? 'ti-circle-check' : 'ti-alert-circle');
  toastTitle.textContent = title;
  toastSub.textContent   = sub;
  toastEl.classList.add('show');
  toastTimer = setTimeout(hideToast, 4500);
}

function hideToast() {
  toastEl.classList.remove('show');
}

document.getElementById('toast-close').addEventListener('click', hideToast);

/* ════════════════
   REVEAL ON SCROLL
════════════════ */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ════════════════
   COUNTER ANIMATION
════════════════ */
function animCount(el, target) {
  const dur = 1600, start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target) + '+';
    if (p < 1) requestAnimationFrame(tick);
  })(start);
}

const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const n = parseInt(e.target.dataset.count);
      if (n) animCount(e.target, n);
      cntObs.unobserve(e.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('[data-count]').forEach(el => cntObs.observe(el));
