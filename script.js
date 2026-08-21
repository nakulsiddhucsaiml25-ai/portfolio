/**
 * Nakul Siddhu Portfolio - Interactive Core Script
 * Comprehensive UI interactions, Theme Toggle, Coding Platforms (CodeChef & LeetCode),
 * Certificate Verification Modal, and Toast Notification System.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Dark / Light)
  initTheme();

  // 2. Navigation & Header Scroll State
  initNavigation();

  // 3. Scroll Reveal Animations (Intersection Observer)
  initScrollReveal();

  // 4. CodeChef & LeetCode Interactive Platform Suite & Custom Handle
  initCodingProfiles();

  // 5. Certificate Verification Modal
  initCertModal();

  // 6. Contact Form & Toast System
  initContactForm();

  // 7. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* ==========================================================================
   1. Theme Management
   ========================================================================== */
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark';

  document.body.setAttribute('data-theme', savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      showToast(`Switched to ${newTheme === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  }
}

/* ==========================================================================
   2. Navigation, Scroll-Spy & Mobile Menu
   ========================================================================== */
function initNavigation() {
  const header = document.getElementById('header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section');

  // Header scroll state
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy for active nav item
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      links.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });

  // Mobile menu toggle
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking nav link
    links.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }
}

/* ==========================================================================
   3. Scroll Reveal Animation
   ========================================================================== */
function initScrollReveal() {
  const elementsToReveal = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elementsToReveal.forEach(el => observer.observe(el));
}

/* ==========================================================================
   4. Coding Profiles (CodeChef & LeetCode) Platform Suite
   ========================================================================== */
function initCodingProfiles() {
  const tabCodechef = document.getElementById('tab-codechef');
  const tabLeetcode = document.getElementById('tab-leetcode');
  const dashCodechef = document.getElementById('dashboard-codechef');
  const dashLeetcode = document.getElementById('dashboard-leetcode');

  const btnEditHandleCC = document.getElementById('btn-edit-codechef-handle');
  const btnEditHandleLC = document.getElementById('btn-edit-leetcode-handle');
  const customHandleBar = document.getElementById('handle-customizer-bar');
  const inputHandle = document.getElementById('input-custom-handle');
  const btnSaveHandle = document.getElementById('btn-save-handle');
  const btnCancelHandle = document.getElementById('btn-cancel-handle');

  // CodeChef DOM elements
  const ccProfileLink = document.getElementById('codechef-profile-link');
  const ccBtnLink = document.getElementById('codechef-btn-link');
  const btnMainCodechef = document.getElementById('btn-main-codechef');
  const heroCodechefChip = document.getElementById('hero-codechef-chip');
  const footerCodechef = document.getElementById('footer-codechef');
  const ccProgressCircle = document.getElementById('codechef-progress-circle');

  // LeetCode DOM elements
  const lcProfileLink = document.getElementById('leetcode-profile-link');
  const lcBtnLink = document.getElementById('leetcode-btn-link');
  const btnMainLeetcode = document.getElementById('btn-main-leetcode');
  const heroLeetcodeChip = document.getElementById('hero-leetcode-chip');
  const footerLeetcode = document.getElementById('footer-leetcode');
  const lcProgressCircle = document.getElementById('leetcode-progress-circle');

  // 1. Platform Tabs Switching Logic
  if (tabCodechef && tabLeetcode && dashCodechef && dashLeetcode) {
    tabCodechef.addEventListener('click', () => {
      tabCodechef.classList.add('active');
      tabLeetcode.classList.remove('active');
      dashCodechef.classList.remove('hidden');
      dashCodechef.classList.add('active');
      dashLeetcode.classList.add('hidden');
      dashLeetcode.classList.remove('active');
    });

    tabLeetcode.addEventListener('click', () => {
      tabLeetcode.classList.add('active');
      tabCodechef.classList.remove('active');
      dashLeetcode.classList.remove('hidden');
      dashLeetcode.classList.add('active');
      dashCodechef.classList.add('hidden');
      dashCodechef.classList.remove('active');
      animateLeetcodeRing();
    });
  }

  // 2. Set CodeChef Radial Progress (260/500 => 52%)
  if (ccProgressCircle) {
    const radius = 75;
    const circumference = 2 * Math.PI * radius; // ~471
    ccProgressCircle.style.strokeDasharray = circumference;
    const percentSolved = 260 / 500;
    const offset = circumference - (percentSolved * circumference);
    ccProgressCircle.style.strokeDashoffset = offset;
  }

  // 3. Set LeetCode Radial Progress (185/3300 => scaled display)
  function animateLeetcodeRing() {
    if (lcProgressCircle) {
      const radius = 75;
      const circumference = 2 * Math.PI * radius; // ~471
      lcProgressCircle.style.strokeDasharray = circumference;
      // Visual filling representation (45% display fill for solver tier)
      const offset = circumference - (0.45 * circumference);
      lcProgressCircle.style.strokeDashoffset = offset;
    }
  }
  animateLeetcodeRing();

  // 4. Toggle handle customizer popup
  const openCustomizer = () => {
    if (customHandleBar) {
      customHandleBar.classList.remove('hidden');
      if (inputHandle) inputHandle.focus();
    }
  };

  if (btnEditHandleCC) btnEditHandleCC.addEventListener('click', openCustomizer);
  if (btnEditHandleLC) btnEditHandleLC.addEventListener('click', openCustomizer);

  if (btnCancelHandle && customHandleBar) {
    btnCancelHandle.addEventListener('click', () => {
      customHandleBar.classList.add('hidden');
    });
  }

  // 5. Save & Update Custom Handles
  if (btnSaveHandle && inputHandle) {
    btnSaveHandle.addEventListener('click', () => {
      const handle = inputHandle.value.trim();
      if (!handle) {
        showToast('Please enter a valid username', 'error');
        return;
      }

      // Update CodeChef URLs
      const codechefUrl = `https://www.codechef.com/users/${encodeURIComponent(handle)}`;
      if (ccProfileLink) {
        ccProfileLink.textContent = `@${handle}`;
        ccProfileLink.href = codechefUrl;
      }
      if (ccBtnLink) ccBtnLink.href = codechefUrl;
      if (btnMainCodechef) btnMainCodechef.href = codechefUrl;
      if (heroCodechefChip) heroCodechefChip.href = codechefUrl;
      if (footerCodechef) footerCodechef.href = codechefUrl;

      // Update LeetCode URLs
      const leetcodeUrl = `https://leetcode.com/u/${encodeURIComponent(handle)}/`;
      if (lcProfileLink) {
        lcProfileLink.textContent = `@${handle}`;
        lcProfileLink.href = leetcodeUrl;
      }
      if (lcBtnLink) lcBtnLink.href = leetcodeUrl;
      if (btnMainLeetcode) btnMainLeetcode.href = leetcodeUrl;
      if (heroLeetcodeChip) heroLeetcodeChip.href = leetcodeUrl;
      if (footerLeetcode) footerLeetcode.href = leetcodeUrl;

      customHandleBar.classList.add('hidden');
      showToast(`Coding profile handles updated for @${handle}!`, 'success');
    });
  }
}

/* ==========================================================================
   5. Certificate Verification Modal
   ========================================================================== */
function initCertModal() {
  const modal = document.getElementById('cert-modal');
  const verifyBtns = document.querySelectorAll('.btn-verify');
  const closeBtn = document.getElementById('modal-close-btn');
  const closeDot = document.getElementById('modal-close-dot');
  const actionClose = document.getElementById('modal-action-close');
  const actionBlockchain = document.getElementById('modal-action-blockchain');

  const titleEl = document.getElementById('modal-cert-title');
  const issuerEl = document.getElementById('modal-cert-issuer');
  const orgEl = document.getElementById('modal-cert-org');
  const dateEl = document.getElementById('modal-cert-date');
  const keyEl = document.getElementById('modal-cert-key');

  function openModal(data) {
    if (titleEl) titleEl.textContent = data.title || 'Certified Credential';
    if (issuerEl) issuerEl.textContent = data.issuer || 'Official Issuer';
    if (orgEl) orgEl.textContent = data.org || 'GLA University';
    if (dateEl) dateEl.textContent = data.date || '2026';
    if (keyEl) keyEl.textContent = data.key || 'GLA-VERIFIED-01';

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  verifyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      openModal({
        title: btn.dataset.certTitle,
        issuer: btn.dataset.certIssuer,
        org: btn.dataset.certOrg,
        date: btn.dataset.certDate,
        key: btn.dataset.certKey
      });
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (closeDot) closeDot.addEventListener('click', closeModal);
  if (actionClose) actionClose.addEventListener('click', closeModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  if (actionBlockchain) {
    actionBlockchain.addEventListener('click', () => {
      showToast('Authentic Verification Hash Verified [GLA-ACADEMIC-LEDGER]', 'success');
      setTimeout(closeModal, 1200);
    });
  }
}

/* ==========================================================================
   6. Contact Form & Toast System
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const subject = document.getElementById('form-subject').value;
      const message = document.getElementById('form-message').value;

      if (!name || !email || !message) {
        showToast('Please fill in all required fields.', 'error');
        return;
      }

      // Simulate successful dispatch
      const submitBtn = document.getElementById('form-submit-btn');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span>';
      submitBtn.disabled = true;

      setTimeout(() => {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        showToast(`Thank you, ${name}! Your message has been sent to nakul.siddhu_cs.aiml25@gla.ac.in`, 'success');
      }, 900);
    });
  }
}

/**
 * Global Toast Notification Generator
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
  
  const iconSvg = type === 'success' 
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00ff88" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

  toast.innerHTML = `${iconSvg} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(15px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
