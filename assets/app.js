/* Shared interactive logic for Vé Vui Chơi Đà Nẵng – Hội An */
(function () {
  // 1. Mobile drawer toggle
  const burger = document.getElementById('hamburgerBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (burger && drawer) {
    burger.addEventListener('click', () => drawer.classList.toggle('open'));
  }

  // 2. Hero carousel
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length > 1) {
    let idx = 0;
    const show = (n) => {
      idx = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle('active', i === idx));
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    setInterval(() => show(idx + 1), 5500);
  }

  // 3. Header live search
  const searchCatalog = [
    { title: 'Vé Sun World Bà Nà Hills (Cáp treo & Buffet)', price: 'Từ 960k', url: 've-ba-na-hills.html' },
    { title: 'Vé Công Viên Suối Khoáng Nóng Núi Thần Tài', price: 'Từ 440k', url: 've-nui-than-tai.html' },
    { title: 'Vé Show Ký Ức Hội An (ECO / HIGH / VIP)', price: 'Từ 530k', url: 've-ky-uc-hoi-an.html' },
    { title: 'Vé Thuyền Thúng Rừng Dừa 7 Mẫu Hội An', price: 'Từ 160k', url: 've-rung-dua-7-mau.html' },
    { title: 'Vé Công Viên Nước Mikazuki 365 Đà Nẵng', price: 'Từ 335k', url: 've-mikazuki-365.html' },
    { title: 'Cẩm nang kinh nghiệm & Mẹo mua vé tiết kiệm', price: 'Blog SEO', url: 'blog/index.html' },
    { title: 'Liên hệ đặt vé & Hệ thống kênh chính thức', price: 'Zalo 24/7', url: 'lien-he.html' }
  ];
  const searchInput = document.getElementById('siteSearchInput');
  const searchBox = document.getElementById('siteSearchResults');
  if (searchInput && searchBox) {
    const prefix = searchInput.dataset.prefix || '';
    const render = (q) => {
      const k = q.trim().toLowerCase();
      const hits = k ? searchCatalog.filter(i => i.title.toLowerCase().includes(k)) : searchCatalog.slice(0, 5);
      if (!hits.length) {
        searchBox.innerHTML = '<a href="https://zalo.me/0329327491" target="_blank"><strong>Không thấy mục bạn cần?</strong><span>Hỏi Zalo 0329 327 491</span></a>';
      } else {
        searchBox.innerHTML = hits.map(i => `<a href="${prefix}${i.url}"><strong>${i.title}</strong><span>${i.price}</span></a>`).join('');
      }
      searchBox.classList.add('open');
    };
    searchInput.addEventListener('focus', () => render(searchInput.value));
    searchInput.addEventListener('input', () => render(searchInput.value));
    document.addEventListener('click', (e) => {
      if (!searchInput.contains(e.target) && !searchBox.contains(e.target)) {
        searchBox.classList.remove('open');
      }
    });
  }

  // 4. Interactive filter tabs (Pricing / Destinations)
  document.querySelectorAll('[data-tab-group]').forEach(group => {
    const btns = group.querySelectorAll('.filter-pill');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.dataset.target;
        const container = document.getElementById(group.dataset.tabGroup);
        if (!container) return;
        container.querySelectorAll('.tab-pane').forEach(p => {
          p.classList.toggle('active', p.id === target);
        });
      });
    });
  });

  // 5. Traveler segment pills inside Lead Card
  document.querySelectorAll('.seg-pill').forEach(p => {
    p.addEventListener('click', () => {
      const parent = p.closest('.seg-pills');
      parent.querySelectorAll('.seg-pill').forEach(x => x.classList.remove('active'));
      p.classList.add('active');
    });
  });

  // 6. All Zalo quick-quote forms
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(inp => {
    if (!inp.value) inp.value = tomorrow;
  });

  document.querySelectorAll('.js-zalo-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const seg = form.querySelector('.seg-pill.active')?.textContent.trim() || 'Khách lẻ';
      const dest = form.querySelector('[name="dest"]')?.value || 'Đà Nẵng – Hội An';
      const date = form.querySelector('[name="date"]')?.value || 'chưa cố định';
      const adults = form.querySelector('[name="adults"]')?.value || '2';
      const kids = form.querySelector('[name="kids"]')?.value || '0';
      const msg = `Chào bạn, mình (${seg}) muốn check giá vé QR ưu đãi: ${dest} | Ngày đi: ${date} | Số lượng: ${adults} người lớn, ${kids} trẻ em.`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(msg).catch(() => {});
      }
      const toast = form.querySelector('.toast-msg');
      if (toast) toast.style.display = 'block';
      window.open('https://zalo.me/0329327491', '_blank', 'noopener');
    });
  });

  // 7. Netlify Identity redirect to /admin
  if (window.netlifyIdentity) {
    window.netlifyIdentity.on('init', user => {
      if (!user) {
        window.netlifyIdentity.on('login', () => { document.location.href = '/admin/'; });
      }
    });
  }
})();
