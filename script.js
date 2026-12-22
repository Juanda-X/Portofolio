document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle (accessible + Escape support)
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (menuToggle && primaryNav) {
    const closeMenu = () => {
      primaryNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // 2. Project Category Filter (real filtering + empty state handling)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectEntries = document.querySelectorAll('.project-entry');
  const emptyState = document.getElementById('projects-empty');
  const resetFilterBtn = document.getElementById('reset-filter-btn');

  const applyFilter = (category) => {
    let visibleCount = 0;

    projectEntries.forEach((entry) => {
      const entryCategory = entry.getAttribute('data-category');
      const shouldShow = category === 'all' || entryCategory === category;
      entry.hidden = !shouldShow;
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    filterButtons.forEach((btn) => {
      const isMatch = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter') || 'all';
      applyFilter(category);
    });
  });

  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
      applyFilter('all');
    });
  }

  // 3. Copy Email Action with live feedback
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-status');
  const emailAddress = 'juancolab17@gmail.com';

  if (copyEmailBtn && copyStatus) {
    copyEmailBtn.addEventListener('click', async () => {
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(emailAddress);
          copied = true;
        } catch {
          copied = false;
        }
      }

      if (!copied) {
        const helper = document.createElement('textarea');
        helper.value = emailAddress;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        try {
          copied = document.execCommand('copy');
        } catch {
          copied = false;
        }
        document.body.removeChild(helper);
      }

      if (copied) {
        copyStatus.textContent = 'Email juancolab17@gmail.com berhasil disalin ke clipboard.';
        copyEmailBtn.textContent = 'Tersalin';
        window.setTimeout(() => {
          copyEmailBtn.textContent = 'Salin Email';
        }, 2500);
      } else {
        copyStatus.textContent = 'Gagal menyalin otomatis. Silakan klik tautan email di sebelah kiri.';
      }
    });
  }
});
