(function () {
  // 1. Light / Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  themeToggle.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
  });

  // 2. Live Kuala Lumpur Clock
  const clockEl = document.getElementById('kl-clock');
  function updateClock() {
    const now = new Date();
    const formatted = now.toLocaleTimeString('en-US', {
      timeZone: 'Asia/Kuala_Lumpur',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    clockEl.textContent = 'KL · ' + formatted;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // 3. Mobile Hamburger Menu Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function setMobileMenu(open) {
    mobileMenu.classList.toggle('hidden', !open);
    iconOpen.classList.toggle('hidden', open);
    iconClose.classList.toggle('hidden', !open);
    mobileBtn.setAttribute('aria-expanded', String(open));
  }

  mobileBtn.addEventListener('click', () => {
    const isOpen = !mobileMenu.classList.contains('hidden');
    setMobileMenu(!isOpen);
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  // 4. Staggered Scroll-Reveal (IntersectionObserver)
  const reveals = document.querySelectorAll('.reveal');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  // 5. Active Navigation Highlight on Scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const active = link.getAttribute('data-nav') === id;
            link.classList.toggle('is-active', active);
            link.classList.toggle('text-[#111113]', active);
            link.classList.toggle('dark:text-[#F4F4F2]', active);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  sections.forEach((section) => navObserver.observe(section));

  // 6. Journey Timeline Interactive Year Filter
  const filterBtns = document.querySelectorAll('.timeline-filter');
  const timelineGroups = document.querySelectorAll('.timeline-group');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const year = btn.getAttribute('data-year');

      filterBtns.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle('bg-[#111113]', isSelected);
        b.classList.toggle('text-white', isSelected);
        b.classList.toggle('dark:bg-[#F4F4F2]', isSelected);
        b.classList.toggle('dark:text-[#111113]', isSelected);
        b.classList.toggle('text-[#5C5C63]', !isSelected);
        b.classList.toggle('dark:text-[#9898A0]', !isSelected);
      });

      timelineGroups.forEach((group) => {
        const groupYear = group.getAttribute('data-group-year');
        const show = year === 'all' || groupYear === year;
        group.classList.toggle('hidden', !show);
        if (show) {
          group.classList.add('is-visible');
        }
      });
    });
  });

  // 7. Copy Email Button
  const copyBtn = document.getElementById('copy-email-btn');
  const emailText = 'phonehtetpaing51@gmail.com';

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = emailText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }

    copyBtn.textContent = 'Copied ✓';
    copyBtn.classList.add('text-[#EA580C]', 'dark:text-[#F97316]', 'border-[#EA580C]', 'dark:border-[#F97316]');

    setTimeout(() => {
      copyBtn.textContent = 'Copy Email';
      copyBtn.classList.remove('text-[#EA580C]', 'dark:text-[#F97316]', 'border-[#EA580C]', 'dark:border-[#F97316]');
    }, 2000);
  });
})();
