// ===== Header scroll state =====
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== Mobile nav =====
const burger = document.getElementById('burgerBtn');
const mobileNav = document.getElementById('mobileNav');
burger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));

// ===== Hero 3D tilt =====
const hero3d = document.getElementById('hero3d');
const stack = document.getElementById('browserStack');
if (hero3d && window.matchMedia('(pointer: fine)').matches) {
  hero3d.addEventListener('mousemove', (e) => {
    const r = hero3d.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    stack.style.transform = `rotateY(${px * 16}deg) rotateX(${-py * 14}deg)`;
  });
  hero3d.addEventListener('mouseleave', () => {
    stack.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// ===== Pricing tabs =====
const pTabs = document.querySelectorAll('.p-tab');
const pPanels = document.querySelectorAll('.price-panel');
pTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    pTabs.forEach(t => t.classList.remove('active'));
    pPanels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.price-panel[data-panel="${tab.dataset.tab}"]`).classList.add('active');
  });
});

// ===== Gallery filter =====
const gFilters = document.querySelectorAll('.g-filter');
const gItems = document.querySelectorAll('.g-item');
gFilters.forEach(f => {
  f.addEventListener('click', () => {
    gFilters.forEach(x => x.classList.remove('active'));
    f.classList.add('active');
    const val = f.dataset.filter;
    gItems.forEach(item => {
      item.classList.toggle('hide', val !== 'all' && item.dataset.cat !== val);
    });
  });
});

// ===== FAQ accordion =====
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// ===== Calculator =====
const calcTotal = document.getElementById('calcTotal');
const calcJenisLabel = document.getElementById('calcJenis');
const calcCta = document.getElementById('calcCta');
const radios = document.querySelectorAll('input[name="jenis"]');
const checks = document.querySelectorAll('.calc-check input[type="checkbox"]');

function formatRupiah(num) {
  return 'Rp ' + num.toLocaleString('id-ID');
}

function calcUpdate() {
  let base = parseInt(document.querySelector('input[name="jenis"]:checked').value, 10);
  let nama = document.querySelector('input[name="jenis"]:checked').dataset.nama;
  let extra = 0;
  checks.forEach(c => {
    if (c.checked) extra += parseInt(c.dataset.price, 10);
  });
  const total = base + extra;
  calcTotal.textContent = formatRupiah(total);
  calcJenisLabel.textContent = nama;
  calcCta.href = `https://wa.me/6281234567890?text=${encodeURIComponent('Halo Althirstore, saya ingin konsultasi untuk Website ' + nama + ' dengan estimasi ' + formatRupiah(total))}`;
}

radios.forEach(r => r.addEventListener('change', calcUpdate));
checks.forEach(c => c.addEventListener('change', calcUpdate));
calcUpdate();

// ===== Contact form -> WhatsApp =====
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('fNama').value.trim();
  const wa = document.getElementById('fWa').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const jenis = document.getElementById('fJenis').value;
  const pesan = document.getElementById('fPesan').value.trim();
  if (!nama || !wa) {
    alert('Mohon isi Nama dan WhatsApp terlebih dahulu.');
    return;
  }
  const text = `Halo Althirstore, saya ingin konsultasi:%0A` +
    `Nama: ${nama}%0A` +
    `WhatsApp: ${wa}%0A` +
    (email ? `Email: ${email}%0A` : '') +
    `Jenis Layanan: ${jenis}%0A` +
    (pesan ? `Pesan: ${pesan}` : '');
  formMsg.classList.add('show');
  window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  // Reset form after 3 seconds
  setTimeout(() => {
    form.reset();
    formMsg.classList.remove('show');
  }, 3000);
});