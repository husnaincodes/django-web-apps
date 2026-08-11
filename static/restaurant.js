document.addEventListener('DOMContentLoaded', () => {
  const revealElements = document.querySelectorAll('.reveal');
  const navbar = document.querySelector('.navbar');
  const alerts = document.querySelectorAll('.alert-message');
  const loadingButtons = document.querySelectorAll('[data-loading-button]');
  const passwordToggles = document.querySelectorAll('[data-toggle-password]');
  const counters = document.querySelectorAll('.counter');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealElements.forEach((el) => observer.observe(el));

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !entry.target.dataset.started) {
          entry.target.dataset.started = 'true';
          const target = Number(entry.target.dataset.target);
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              entry.target.textContent = target;
              clearInterval(timer);
            } else {
              entry.target.textContent = current;
            }
          }, 30);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((counter) => counterObserver.observe(counter));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  if (navbar) {
    const updateNavbar = () => {
      if (window.scrollY > 24) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });
  }

  alerts.forEach((alert) => {
    window.setTimeout(() => {
      alert.style.opacity = '0';
      alert.style.transform = 'translateY(-8px)';
      window.setTimeout(() => alert.remove(), 280);
    }, 4200);
  });

  loadingButtons.forEach((button) => {
    const originalText = button.textContent;
    const loadingText = button.dataset.loadingButton;
    const form = button.closest('form');

    if (!form || !loadingText) {
      return;
    }

    form.addEventListener('submit', () => {
      button.classList.add('is-loading');
      button.disabled = true;
      button.textContent = loadingText;
      window.setTimeout(() => {
        if (button.disabled) {
          button.textContent = loadingText;
        } else {
          button.textContent = originalText;
        }
      }, 1000);
    });
  });

  passwordToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const selector = toggle.dataset.togglePassword;
      const input = selector ? document.querySelector(selector) : null;
      if (!input) {
        return;
      }

      const showPassword = input.getAttribute('type') === 'password';
      input.setAttribute('type', showPassword ? 'text' : 'password');
      toggle.textContent = showPassword ? 'Hide' : 'Show';
    });
  });
});
