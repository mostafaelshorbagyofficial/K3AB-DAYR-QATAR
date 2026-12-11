/**
 * K3AB DAYR × QATAR — INTEGRATED MEDIA & TOURISM PARTNERSHIP PROPOSAL
 * Interactive Presentation Engine with Strict Bilingual Support (AR / EN)
 * Presented by ProMedia
 */

document.addEventListener('DOMContentLoaded', () => {
  const sections = Array.from(document.querySelectorAll('.slide-section'));
  const navTrack = document.querySelector('.nav-timeline-fill');
  const navSteps = Array.from(document.querySelectorAll('.nav-timeline-step'));
  const navCounterCurrent = document.querySelector('.nav-counter-current');
  const navCounterTotal = document.querySelector('.nav-counter-total');
  const navbar = document.querySelector('.top-navbar');
  const prevBtn = document.getElementById('prevSlideBtn');
  const nextBtn = document.getElementById('nextSlideBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const galleryModal = document.getElementById('galleryModal');
  const videoModal = document.getElementById('videoModal');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn');
  const langBtns = document.querySelectorAll('.lang-btn');

  let currentSectionIndex = 0;
  const totalSections = sections.length;

  if (navCounterTotal) {
    navCounterTotal.textContent = String(totalSections).padStart(2, '0');
  }

  // Strictly Separated Bilingual Tooltips (16 Slides)
  const timelineTitles = {
    en: [
      '01 Cover',
      '02 Who We Are',
      '03 Project Concept',
      '04 Creative Vision',
      '05 Season Format',
      '06 Episode Roadmap',
      '07 Why It\'s Different',
      '08 Media Deliverables',
      '09 Reach & Distribution',
      '10 Partnership Proposal',
      '11 Potential Partners',
      '12 What We Deliver',
      '13 Proposed Timeline',
      '14 Partnership Models',
      '15 Next Steps',
      '16 Closing'
    ],
    ar: [
      '01 الغلاف',
      '02 من نحن؟',
      '03 فكرة المشروع',
      '04 الرؤية الإبداعية',
      '05 شكل الموسم',
      '06 خريطة الحلقات',
      '07 لماذا هذا الموسم مختلف؟',
      '08 المخرجات الإعلامية',
      '09 الانتشار والوصول',
      '10 مقترح التعاون',
      '11 شركاء محتملون',
      '12 ماذا نقدم للشريك؟',
      '13 الجدول الزمني',
      '14 نماذج الشراكة',
      '15 الخطوات التالية',
      '16 الختام'
    ]
  };

  const pageTitles = {
    en: 'K3AB DAYR × QATAR | Integrated Media & Tourism Partnership Proposal — ProMedia',
    ar: 'كعب داير × قطر | مقترح شراكة إعلامية وسياحية متكاملة — بروميديا'
  };

  const buttonTitles = {
    en: { prev: 'Previous Slide', next: 'Next Slide', fullscreen: 'Toggle Fullscreen' },
    ar: { prev: 'الشريحة السابقة', next: 'الشريحة التالية', fullscreen: 'ملء الشاشة' }
  };

  function setLanguage(lang) {
    const validLang = lang === 'en' ? 'en' : 'ar';

    document.documentElement.lang = validLang;
    document.documentElement.dir = validLang === 'ar' ? 'rtl' : 'ltr';
    document.title = pageTitles[validLang];

    if (prevBtn) prevBtn.title = buttonTitles[validLang].prev;
    if (nextBtn) nextBtn.title = buttonTitles[validLang].next;
    if (fullscreenBtn) fullscreenBtn.title = buttonTitles[validLang].fullscreen;

    langBtns.forEach(btn => {
      if (btn.getAttribute('data-lang') === validLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    navSteps.forEach((step, idx) => {
      const tooltip = step.querySelector('.nav-timeline-tooltip');
      const dot = step.querySelector('.nav-timeline-dot');
      const label = timelineTitles[validLang][idx] || `${idx + 1}`;
      if (tooltip) tooltip.textContent = label;
      if (dot) dot.setAttribute('aria-label', label);
    });

    try {
      localStorage.setItem('k3abdayr_qatar_lang', validLang);
    } catch (e) {}

    updateNav(currentSectionIndex);
  }

  langBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setLanguage(btn.getAttribute('data-lang'));
    });
  });

  function updateNav(index) {
    currentSectionIndex = index;

    if (navCounterCurrent) {
      navCounterCurrent.textContent = String(index + 1).padStart(2, '0');
    }

    if (navTrack && totalSections > 1) {
      const progressPercent = (index / (totalSections - 1)) * 100;
      navTrack.style.width = `${Math.max(5, progressPercent)}%`;
    }

    navSteps.forEach((step, i) => {
      if (i === index) {
        step.classList.add('active');
        step.classList.remove('passed');
      } else if (i < index) {
        step.classList.remove('active');
        step.classList.add('passed');
      } else {
        step.classList.remove('active', 'passed');
      }
    });

    const activeSection = sections[index];
    if (activeSection && navbar) {
      const isDark =
        activeSection.classList.contains('theme-cinematic') ||
        activeSection.classList.contains('theme-blue') ||
        activeSection.classList.contains('cover-section') ||
        activeSection.classList.contains('closing-section');

      if (isDark) {
        navbar.classList.add('is-dark-section');
      } else {
        navbar.classList.remove('is-dark-section');
      }
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = sections.indexOf(entry.target);
        if (index !== -1) {
          updateNav(index);
        }
      }
    });
  }, {
    root: null,
    rootMargin: '-20% 0px -20% 0px',
    threshold: 0.2
  });

  sections.forEach(section => observer.observe(section));

  // ProMedia Intro Screen Handlers
  const promediaIntro = document.getElementById('promedia-intro');
  const enterBtn = document.getElementById('enterPresentationBtn');
  if (enterBtn) {
    enterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      goToSlide(0);
    });
  }

  if (promediaIntro) {
    const introObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (navbar) navbar.classList.add('is-dark-section');
          if (navCounterCurrent) navCounterCurrent.textContent = '00';
          if (navTrack) navTrack.style.width = '0%';
          navSteps.forEach(s => s.classList.remove('active', 'passed'));
        }
      });
    }, { threshold: 0.4 });
    introObserver.observe(promediaIntro);
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSections) return;
    const targetSection = sections[index];
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  }

  navSteps.forEach((step, i) => {
    step.addEventListener('click', () => goToSlide(i));
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(Math.max(0, currentSectionIndex - 1));
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      return;
    }

    const isRtl = document.documentElement.dir === 'rtl';

    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(Math.max(0, currentSectionIndex - 1));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (isRtl) {
        goToSlide(Math.max(0, currentSectionIndex - 1));
      } else {
        goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (isRtl) {
        goToSlide(Math.min(totalSections - 1, currentSectionIndex + 1));
      } else {
        goToSlide(Math.max(0, currentSectionIndex - 1));
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(totalSections - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullscreen();
    }
  });

  function toggleFullscreen() {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    if (!isFullscreen) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (document.documentElement.webkitRequestFullscreen) {
        document.documentElement.webkitRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
    }
  }

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', toggleFullscreen);
  }

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (galleryModal) galleryModal.classList.remove('active');
    if (videoModal) videoModal.classList.remove('active');
    document.body.style.overflow = '';
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflow = '';
    document.documentElement.style.overflowX = 'hidden';
  }

  modalCloseBtns.forEach(btn => btn.addEventListener('click', closeAllModals));

  [galleryModal, videoModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
      });
    }
  });

  document.querySelectorAll('[data-gallery-src]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang === 'en' ? 'en' : 'ar';
      const imgSrc = el.getAttribute('data-gallery-src');
      const imgTitle =
        (lang === 'ar' ? el.getAttribute('data-gallery-title-ar') : el.getAttribute('data-gallery-title-en')) ||
        el.getAttribute('data-gallery-title') ||
        '';

      const modalImg = document.getElementById('galleryModalImg');
      const modalTitle = document.getElementById('galleryModalTitle');

      if (modalImg) modalImg.src = imgSrc;
      if (modalTitle) modalTitle.textContent = imgTitle;
      openModal(galleryModal);
    });
  });

  // Video Player Fullscreen & Viewport Restorer (Android & iOS)
  const outroVideo = document.querySelector('.outro-main-video-el');
  if (outroVideo) {
    outroVideo.setAttribute('playsinline', '');
    outroVideo.setAttribute('webkit-playsinline', 'true');
    outroVideo.setAttribute('x5-playsinline', 'true');

    const restorePlayerLayout = () => {
      document.body.style.overflow = '';
      document.body.style.overflowX = 'hidden';
      document.documentElement.style.overflow = '';
      document.documentElement.style.overflowX = 'hidden';
      outroVideo.style.width = '100%';
      outroVideo.style.height = '100%';
      outroVideo.style.objectFit = 'contain';
    };

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) restorePlayerLayout();
    });
    document.addEventListener('webkitfullscreenchange', () => {
      if (!document.webkitFullscreenElement) restorePlayerLayout();
    });
    outroVideo.addEventListener('webkitendfullscreen', restorePlayerLayout);
  }

  // Default to Arabic on load (since this proposal is for Qatar / Arab audience)
  let initialLang = 'ar';
  try {
    const saved = localStorage.getItem('k3abdayr_qatar_lang');
    if (saved === 'ar' || saved === 'en') {
      initialLang = saved;
    }
  } catch (e) {}

  setLanguage(initialLang);
  updateNav(0);
});
