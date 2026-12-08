(function () {
  'use strict';

  var data = window.FITNEX_DATA;
  if (!data) return;

  var STORAGE_KEY = 'fitnex_solapur_trial_booking';

  var state = {
    activeDiscipline: 'all',
    activeStandardIndex: 0,
    scheduleSlot: 'All',
    scheduleDiscipline: 'all',
    selectedPlanId: 'quarterly',
    openFaqIndex: 0,
    mobileMenuOpen: false,
    tourModalOpen: false,
    bookingModalOpen: false,
    bookingDiscipline: 'Weights & Strength',
    bookingSlot: 'Morning',
    savedBooking: loadSavedBooking(),
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadSavedBooking() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function persistBooking(booking) {
    try {
      if (!booking) {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
      }
    } catch (e) {
      // Ignore storage errors in private browsing
    }
  }

  /* --------------------------------------------------------------------------
     Resilient Image Fallback Handler
     -------------------------------------------------------------------------- */
  function attachImageFallback(img) {
    if (!img || img.dataset.fallbackBound === 'true') return;
    img.dataset.fallbackBound = 'true';

    img.addEventListener('error', function () {
      var parent = img.parentElement;
      if (!parent) return;

      var label = img.getAttribute('data-fallback') || 'Fitnex Gym Solapur';
      var alt = img.getAttribute('alt') || label;

      var fallback = document.createElement('div');
      fallback.className = 'image-fallback-box';
      fallback.setAttribute('role', 'img');
      fallback.setAttribute('aria-label', alt);
      fallback.innerHTML =
        '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M14.4 14.4 9.6 9.6"></path>' +
        '<path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.828 2.828l-1.768 1.768a2 2 0 1 1 2.829 2.829z"></path>' +
        '<path d="m21.5 21.5-1.4-1.4"></path><path d="M3.9 3.9 2.5 2.5"></path>' +
        '<path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z"></path>' +
        '</svg>' +
        '<span class="image-fallback-label">' +
        escapeHtml(label) +
        '</span>';

      img.replaceWith(fallback);
    });
  }

  function bindAllResilientImages(root) {
    var images = (root || document).querySelectorAll('img.resilient-img');
    images.forEach(attachImageFallback);
  }

  /* --------------------------------------------------------------------------
     Navbar Scroll & Mobile Menu Drawer
     -------------------------------------------------------------------------- */
  function initHeaderAndMobileMenu() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-drawer');
    var iconOpen = document.getElementById('icon-menu-open');
    var iconClose = document.getElementById('icon-menu-close');
    var mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function syncScroll() {
      if (!header) return;
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    function setDrawerOpen(open) {
      state.mobileMenuOpen = open;
      if (!drawer || !toggleBtn || !iconOpen || !iconClose) return;
      drawer.classList.toggle('is-hidden', !open);
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      iconOpen.classList.toggle('is-hidden', open);
      iconClose.classList.toggle('is-hidden', !open);
    }

    window.addEventListener('scroll', syncScroll, { passive: true });
    syncScroll();

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setDrawerOpen(!state.mobileMenuOpen);
      });
    }

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveals & Push Parallax
     -------------------------------------------------------------------------- */
  function initScrollAnimations() {
    var revealEls = document.querySelectorAll('.reveal-on-scroll');
    var prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var delay = entry.target.getAttribute('data-reveal-delay');
              if (delay) {
                entry.target.style.transitionDelay = delay + 'ms';
              }
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.18 }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }

    var pushSection = document.getElementById('push-banner');
    var parallaxWrap = document.getElementById('push-parallax-wrap');
    if (pushSection && parallaxWrap && !prefersReduced) {
      var ticking = false;
      function updateParallax() {
        var rect = pushSection.getBoundingClientRect();
        var vh = window.innerHeight || 800;
        var total = vh + rect.height;
        var progress = Math.min(1, Math.max(0, (vh - rect.top) / total));
        var offsetPct = (progress - 0.5) * 12;
        parallaxWrap.style.transform = 'translate3d(0, ' + offsetPct.toFixed(2) + '%, 0)';
        ticking = false;
      }

      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
          }
        },
        { passive: true }
      );
      updateParallax();
    }
  }

  /* --------------------------------------------------------------------------
     Disciplines Filter & Grid Rendering
     -------------------------------------------------------------------------- */
  function renderDisciplines() {
    var grid = document.getElementById('disciplines-grid');
    if (!grid) return;

    var items =
      state.activeDiscipline === 'all'
        ? data.disciplines
        : data.disciplines.filter(function (item) {
            return item.id === state.activeDiscipline;
          });

    var isSingle = items.length === 1;
    grid.classList.toggle('is-single', isSingle);

    grid.innerHTML = items
      .map(function (item, idx) {
        var highlightsHtml = item.highlights
          .map(function (bullet) {
            return (
              '<li>' +
              '<span aria-hidden="true" class="highlight-square"></span>' +
              '<span>' +
              escapeHtml(bullet) +
              '</span>' +
              '</li>'
            );
          })
          .join('');

        return (
          '<article class="discipline-card' +
          (isSingle ? ' is-featured-single' : '') +
          '" style="animation-delay:' +
          idx * 60 +
          'ms">' +
          '<div class="discipline-media">' +
          '<img src="' +
          escapeHtml(item.image) +
          '" alt="' +
          escapeHtml(item.alt) +
          '" class="discipline-img resilient-img" data-fallback="' +
          escapeHtml(item.name) +
          '" referrerpolicy="no-referrer" loading="lazy" />' +
          '</div>' +
          '<div class="discipline-body">' +
          '<div>' +
          '<p class="discipline-meta">' +
          escapeHtml(item.meta) +
          '</p>' +
          '<h3 class="discipline-title">' +
          escapeHtml(item.name) +
          '</h3>' +
          '<p class="discipline-tagline">' +
          escapeHtml(item.tagline) +
          '</p>' +
          '<p class="discipline-desc">' +
          escapeHtml(item.description) +
          '</p>' +
          '<ul class="discipline-highlights">' +
          highlightsHtml +
          '</ul>' +
          '</div>' +
          '<div class="discipline-footer">' +
          '<button type="button" class="discipline-cta-btn" data-book-discipline="' +
          escapeHtml(item.name) +
          '">' +
          '<span>Book a ' +
          escapeHtml(item.name) +
          ' Trial</span>' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>' +
          '</button>' +
          '<span class="discipline-floor-tag">Guided Floor</span>' +
          '</div>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    bindAllResilientImages(grid);
  }

  function initDisciplines() {
    var tabContainer = document.getElementById('discipline-tabs');
    if (tabContainer) {
      tabContainer.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-discipline-tab]');
        if (!btn) return;
        state.activeDiscipline = btn.getAttribute('data-discipline-tab');
        tabContainer.querySelectorAll('[data-discipline-tab]').forEach(function (tab) {
          var active = tab === btn;
          tab.classList.toggle('is-active', active);
          tab.setAttribute('aria-selected', String(active));
        });
        renderDisciplines();
      });
    }

    var grid = document.getElementById('disciplines-grid');
    if (grid) {
      grid.addEventListener('click', function (e) {
        var cta = e.target.closest('[data-book-discipline]');
        if (!cta) return;
        openBookingModal(cta.getAttribute('data-book-discipline'));
      });
    }

    renderDisciplines();
  }

  /* --------------------------------------------------------------------------
     Standards Carousel
     -------------------------------------------------------------------------- */
  function renderStandards(animate) {
    var dotsEl = document.getElementById('standards-dots');
    var containerEl = document.getElementById('standards-slide-container');
    if (!dotsEl || !containerEl) return;

    var slides = data.standards;
    var current = slides[state.activeStandardIndex];

    dotsEl.innerHTML = slides
      .map(function (slide, idx) {
        var active = idx === state.activeStandardIndex;
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" aria-label="View standard ' +
          escapeHtml(slide.number) +
          ': ' +
          escapeHtml(slide.title) +
          '" data-slide-index="' +
          idx +
          '" class="carousel-dot-btn' +
          (active ? ' is-active' : '') +
          '"></button>'
        );
      })
      .join('');

    if (animate) {
      containerEl.classList.remove('is-transitioning');
      void containerEl.offsetWidth;
      containerEl.classList.add('is-transitioning');
    }

    containerEl.innerHTML =
      '<div class="standard-slide-media">' +
      '<img src="' +
      escapeHtml(current.image) +
      '" alt="' +
      escapeHtml(current.alt) +
      '" class="standard-slide-img resilient-img" data-fallback="' +
      escapeHtml(current.title) +
      '" referrerpolicy="no-referrer" loading="lazy" />' +
      '</div>' +
      '<div class="standard-slide-body">' +
      '<div>' +
      '<div class="standard-slide-topline">' +
      '<span class="tabular-nums">' +
      escapeHtml(current.number) +
      ' / 04</span>' +
      '<span>Fitnex Standard</span>' +
      '</div>' +
      '<h3 class="standard-slide-title">' +
      escapeHtml(current.title) +
      '</h3>' +
      '<p class="standard-slide-subtitle">' +
      escapeHtml(current.subtitle) +
      '</p>' +
      '<p class="standard-slide-desc">' +
      escapeHtml(current.description) +
      '</p>' +
      '<p class="standard-slide-detail">' +
      escapeHtml(current.detail) +
      '</p>' +
      '</div>' +
      '<div class="standard-slide-footer">' +
      '<button type="button" class="btn-architectural btn-light-outline" data-open-booking>' +
      'Experience the Floor' +
      '</button>' +
      '<span class="standard-slide-counter tabular-nums">Slide ' +
      (state.activeStandardIndex + 1) +
      ' of ' +
      slides.length +
      '</span>' +
      '</div>' +
      '</div>';

    bindAllResilientImages(containerEl);
  }

  function initStandardsCarousel() {
    var prevBtn = document.getElementById('standards-prev');
    var nextBtn = document.getElementById('standards-next');
    var dotsEl = document.getElementById('standards-dots');

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        state.activeStandardIndex =
          state.activeStandardIndex === 0
            ? data.standards.length - 1
            : state.activeStandardIndex - 1;
        renderStandards(true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        state.activeStandardIndex =
          state.activeStandardIndex === data.standards.length - 1
            ? 0
            : state.activeStandardIndex + 1;
        renderStandards(true);
      });
    }

    if (dotsEl) {
      dotsEl.addEventListener('click', function (e) {
        var dot = e.target.closest('[data-slide-index]');
        if (!dot) return;
        var nextIdx = parseInt(dot.getAttribute('data-slide-index'), 10);
        if (!isNaN(nextIdx) && nextIdx !== state.activeStandardIndex) {
          state.activeStandardIndex = nextIdx;
          renderStandards(true);
        }
      });
    }

    renderStandards(false);
  }

  /* --------------------------------------------------------------------------
     Schedule Section
     -------------------------------------------------------------------------- */
  function syncScheduleFilterButtons() {
    document.querySelectorAll('[data-slot-filter]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-slot-filter') === state.scheduleSlot;
      btn.classList.toggle('is-dark-active', isMatch);
    });
    document.querySelectorAll('[data-sched-filter]').forEach(function (btn) {
      var isMatch = btn.getAttribute('data-sched-filter') === state.scheduleDiscipline;
      btn.classList.toggle('is-gold-active', isMatch);
    });
  }

  function renderSchedule() {
    var container = document.getElementById('schedule-rows');
    if (!container) return;

    var rows = data.schedule.filter(function (session) {
      var slotMatch = state.scheduleSlot === 'All' || session.slot === state.scheduleSlot;
      var discMatch =
        state.scheduleDiscipline === 'all' || session.discipline === state.scheduleDiscipline;
      return slotMatch && discMatch;
    });

    if (rows.length === 0) {
      container.innerHTML =
        '<div class="schedule-empty">' +
        '<p>No scheduled batch matches those filters. Reset filters to view all sessions.</p>' +
        '<button type="button" id="reset-schedule-btn" class="btn-architectural btn-reserve-spot">Show Full Timetable</button>' +
        '</div>';
      return;
    }

    container.innerHTML = rows
      .map(function (session) {
        var capDisc =
          session.discipline.charAt(0).toUpperCase() + session.discipline.slice(1);
        return (
          '<div class="schedule-row">' +
          '<div class="sched-col-time">' +
          '<p class="sched-time tabular-nums">' +
          escapeHtml(session.time) +
          '</p>' +
          '<p class="sched-day">' +
          escapeHtml(session.dayGroup) +
          ' · ' +
          escapeHtml(session.slot) +
          '</p>' +
          '</div>' +
          '<div class="sched-col-title">' +
          '<p class="sched-title">' +
          escapeHtml(session.title) +
          '</p>' +
          '<p class="sched-zone">' +
          escapeHtml(session.discipline) +
          ' · ' +
          escapeHtml(session.zone) +
          '</p>' +
          '</div>' +
          '<div class="sched-col-coach">' +
          escapeHtml(session.coach) +
          '</div>' +
          '<div class="sched-col-action">' +
          '<button type="button" class="btn-architectural btn-reserve-spot" data-reserve-disc="' +
          escapeHtml(capDisc) +
          '" data-reserve-slot="' +
          escapeHtml(session.slot) +
          '">Reserve Spot</button>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function initSchedule() {
    var slotGroup = document.getElementById('slot-filters');
    var discGroup = document.getElementById('schedule-discipline-filters');
    var rowsEl = document.getElementById('schedule-rows');

    if (slotGroup) {
      slotGroup.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-slot-filter]');
        if (!btn) return;
        state.scheduleSlot = btn.getAttribute('data-slot-filter');
        syncScheduleFilterButtons();
        renderSchedule();
      });
    }

    if (discGroup) {
      discGroup.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-sched-filter]');
        if (!btn) return;
        state.scheduleDiscipline = btn.getAttribute('data-sched-filter');
        syncScheduleFilterButtons();
        renderSchedule();
      });
    }

    if (rowsEl) {
      rowsEl.addEventListener('click', function (e) {
        var resetBtn = e.target.closest('#reset-schedule-btn');
        if (resetBtn) {
          state.scheduleSlot = 'All';
          state.scheduleDiscipline = 'all';
          syncScheduleFilterButtons();
          renderSchedule();
          return;
        }

        var reserveBtn = e.target.closest('[data-reserve-disc]');
        if (reserveBtn) {
          var disc = reserveBtn.getAttribute('data-reserve-disc');
          var slot = reserveBtn.getAttribute('data-reserve-slot');
          openBookingModal(disc, slot);
        }
      });
    }

    syncScheduleFilterButtons();
    renderSchedule();
  }

  /* --------------------------------------------------------------------------
     Membership Plan Switcher
     -------------------------------------------------------------------------- */
  function renderMemberships() {
    var tabsEl = document.getElementById('membership-tabs');
    var detailsEl = document.getElementById('membership-details');
    if (!tabsEl || !detailsEl) return;

    var activePlan =
      data.memberships.find(function (tier) {
        return tier.id === state.selectedPlanId;
      }) || data.memberships[1];

    tabsEl.innerHTML = data.memberships
      .map(function (tier) {
        var isSelected = tier.id === activePlan.id;
        return (
          '<button type="button" role="tab" aria-selected="' +
          isSelected +
          '" data-plan-id="' +
          escapeHtml(tier.id) +
          '" class="tier-tab' +
          (isSelected ? ' is-active' : '') +
          '">' +
          '<span class="tier-tab-duration">' +
          escapeHtml(tier.duration) +
          '</span>' +
          '<span class="tier-tab-price tabular-nums">' +
          escapeHtml(tier.price) +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var featuresHtml = activePlan.features
      .map(function (feat) {
        return '<li>' + escapeHtml(feat) + '</li>';
      })
      .join('');

    detailsEl.innerHTML =
      '<div class="plan-price-row">' +
      '<div>' +
      '<span class="plan-price-amount tabular-nums">' +
      escapeHtml(activePlan.price) +
      '</span>' +
      '<span class="plan-price-cadence tabular-nums">(' +
      escapeHtml(activePlan.cadence) +
      ')</span>' +
      '</div>' +
      (activePlan.featured ? '<span class="plan-popular-label">Most Popular</span>' : '') +
      '</div>' +
      '<p class="plan-summary">' +
      escapeHtml(activePlan.summary) +
      '</p>' +
      '<ul class="plan-features-list">' +
      featuresHtml +
      '</ul>';
  }

  function initMemberships() {
    var tabsEl = document.getElementById('membership-tabs');
    var claimBtn = document.getElementById('membership-claim-btn');

    if (tabsEl) {
      tabsEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-plan-id]');
        if (!btn) return;
        state.selectedPlanId = btn.getAttribute('data-plan-id');
        renderMemberships();
      });
    }

    if (claimBtn) {
      claimBtn.addEventListener('click', function () {
        var activePlan =
          data.memberships.find(function (t) {
            return t.id === state.selectedPlanId;
          }) || data.memberships[1];
        openBookingModal('Membership Inquiry (' + activePlan.duration + ')');
      });
    }

    renderMemberships();
  }

  /* --------------------------------------------------------------------------
     FAQ Accordion
     -------------------------------------------------------------------------- */
  function renderFaq() {
    var listEl = document.getElementById('faq-list');
    if (!listEl) return;

    listEl.innerHTML = data.faqs
      .map(function (item, idx) {
        var isOpen = state.openFaqIndex === idx;
        var iconSvg = isOpen
          ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path></svg>'
          : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';

        return (
          '<div class="faq-item">' +
          '<button type="button" class="faq-trigger" aria-expanded="' +
          isOpen +
          '" data-faq-index="' +
          idx +
          '">' +
          '<h3 class="faq-question">' +
          escapeHtml(item.question) +
          '</h3>' +
          '<span class="faq-icon-box">' +
          iconSvg +
          '</span>' +
          '</button>' +
          (isOpen
            ? '<div class="faq-answer">' + escapeHtml(item.answer) + '</div>'
            : '') +
          '</div>'
        );
      })
      .join('');
  }

  function initFaq() {
    var listEl = document.getElementById('faq-list');
    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-faq-index]');
        if (!btn) return;
        var idx = parseInt(btn.getAttribute('data-faq-index'), 10);
        state.openFaqIndex = state.openFaqIndex === idx ? null : idx;
        renderFaq();
      });
    }
    renderFaq();
  }

  /* --------------------------------------------------------------------------
     Tour Walkthrough Modal
     -------------------------------------------------------------------------- */
  function setTourModalOpen(open) {
    var modal = document.getElementById('tour-modal');
    if (!modal) return;
    state.tourModalOpen = open;
    modal.classList.toggle('is-hidden', !open);
  }

  function initTourModal() {
    var modal = document.getElementById('tour-modal');
    var openLinkBtn = document.getElementById('open-tour-modal');
    var playBtn = document.getElementById('play-tour-trigger');
    var closeBtn = document.getElementById('close-tour-modal');
    var bookTourBtn = document.getElementById('tour-book-btn');

    if (openLinkBtn) {
      openLinkBtn.addEventListener('click', function () {
        setTourModalOpen(true);
      });
    }
    if (playBtn) {
      playBtn.addEventListener('click', function () {
        setTourModalOpen(true);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setTourModalOpen(false);
      });
    }
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) setTourModalOpen(false);
      });
    }
    if (bookTourBtn) {
      bookTourBtn.addEventListener('click', function () {
        setTourModalOpen(false);
        openBookingModal();
      });
    }
  }

  /* --------------------------------------------------------------------------
     Trial Booking Modal & Validation
     -------------------------------------------------------------------------- */
  function resolveSelectDiscipline(label) {
    if (!label) return 'Weights & Strength';
    var lower = label.toLowerCase();
    if (lower.indexOf('cardio') !== -1) return 'Cardio Conditioning';
    if (lower.indexOf('zumba') !== -1) return 'Zumba Studio';
    if (lower.indexOf('yoga') !== -1) return 'Yoga & Mobility';
    if (lower.indexOf('membership') !== -1 || lower.indexOf('tour') !== -1) {
      return 'Complete Club Tour';
    }
    return 'Weights & Strength';
  }

  function renderBookingModalContent(errorMessage) {
    var titleEl = document.getElementById('booking-modal-title');
    var bodyEl = document.getElementById('booking-modal-body');
    if (!titleEl || !bodyEl) return;

    if (state.savedBooking) {
      titleEl.textContent = 'Trial Request Reserved';
      var b = state.savedBooking;

      bodyEl.innerHTML =
        '<div class="booking-confirmed">' +
        '<div class="confirmed-card">' +
        '<svg class="confirmed-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="10"></circle>' +
        '<path d="m9 12 2 2 4-4"></path>' +
        '</svg>' +
        '<div class="confirmed-details">' +
        '<p class="confirmed-name">Thank you, ' +
        escapeHtml(b.name) +
        '. Your visit pass is noted.</p>' +
        '<p>Interest: <strong>' +
        escapeHtml(b.discipline) +
        '</strong> · <span>' +
        escapeHtml(b.slot) +
        ' Batch</span></p>' +
        '<p class="tabular-nums">Callback number: +91 ' +
        escapeHtml(b.phone) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<p class="confirmed-instructions">' +
        'Visit us directly at Asra Bridge, Jule Solapur during your preferred ' +
        escapeHtml(b.slot.toLowerCase()) +
        ' hours, or call ' +
        '<a href="' +
        escapeHtml(data.clubInfo.phoneHref) +
        '" class="confirmed-phone-link">' +
        escapeHtml(data.clubInfo.phone) +
        '</a> for instant confirmation.' +
        '</p>' +
        '<div class="confirmed-footer">' +
        '<button type="button" id="reset-saved-booking" class="btn-reset-booking">Submit Another Request</button>' +
        '<button type="button" id="done-saved-booking" class="btn-architectural btn-done-booking">Done</button>' +
        '</div>' +
        '</div>';

      var resetBtn = document.getElementById('reset-saved-booking');
      var doneBtn = document.getElementById('done-saved-booking');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state.savedBooking = null;
          persistBooking(null);
          renderBookingModalContent('');
        });
      }
      if (doneBtn) {
        doneBtn.addEventListener('click', closeBookingModal);
      }
      return;
    }

    titleEl.textContent = 'Book a Guided Trial';
    var options = [
      'Weights & Strength',
      'Cardio Conditioning',
      'Zumba Studio',
      'Yoga & Mobility',
      'Complete Club Tour',
    ];

    var optionsHtml = options
      .map(function (opt) {
        var selected = opt === state.bookingDiscipline ? ' selected' : '';
        return '<option value="' + escapeHtml(opt) + '"' + selected + '>' + escapeHtml(opt) + '</option>';
      })
      .join('');

    bodyEl.innerHTML =
      '<form id="trial-booking-form" class="booking-form" novalidate>' +
      '<div>' +
      '<label for="trial-name" class="form-label">Full Name</label>' +
      '<input id="trial-name" type="text" required placeholder="e.g. Aarav Deshmukh" class="form-input" />' +
      '</div>' +
      '<div>' +
      '<label for="trial-phone" class="form-label">Mobile Number</label>' +
      '<input id="trial-phone" type="tel" required placeholder="10-digit mobile number" class="form-input tabular-nums" />' +
      '</div>' +
      '<div class="form-two-col">' +
      '<div>' +
      '<label for="trial-discipline" class="form-label">Primary Focus</label>' +
      '<select id="trial-discipline" class="form-select">' +
      optionsHtml +
      '</select>' +
      '</div>' +
      '<div>' +
      '<span class="form-label">Preferred Batch</span>' +
      '<div class="batch-toggle-grid">' +
      '<button type="button" data-batch-slot="Morning" class="batch-toggle-btn' +
      (state.bookingSlot === 'Morning' ? ' is-active' : '') +
      '">Morning</button>' +
      '<button type="button" data-batch-slot="Evening" class="batch-toggle-btn' +
      (state.bookingSlot === 'Evening' ? ' is-active' : '') +
      '">Evening</button>' +
      '</div>' +
      '</div>' +
      '</div>' +
      (errorMessage ? '<p role="alert" class="form-error">' + escapeHtml(errorMessage) + '</p>' : '') +
      '<div class="booking-form-footer">' +
      '<span class="booking-location-note">Asra Bridge · Jule Solapur</span>' +
      '<button type="submit" class="btn-architectural btn-submit-booking">Confirm Trial Visit</button>' +
      '</div>' +
      '</form>';

    var form = document.getElementById('trial-booking-form');
    var nameInput = document.getElementById('trial-name');
    var phoneInput = document.getElementById('trial-phone');
    var discSelect = document.getElementById('trial-discipline');

    bodyEl.querySelectorAll('[data-batch-slot]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.bookingSlot = btn.getAttribute('data-batch-slot');
        bodyEl.querySelectorAll('[data-batch-slot]').forEach(function (other) {
          other.classList.toggle('is-active', other === btn);
        });
      });
    });

    if (discSelect) {
      discSelect.addEventListener('change', function () {
        state.bookingDiscipline = discSelect.value;
      });
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var cleanedName = nameInput ? nameInput.value.trim() : '';
        var digitsOnly = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';

        if (cleanedName.length < 2) {
          renderBookingModalContent('Please enter your full name.');
          var restoredName = document.getElementById('trial-name');
          var restoredPhone = document.getElementById('trial-phone');
          if (restoredName) restoredName.value = cleanedName;
          if (restoredPhone && phoneInput) restoredPhone.value = phoneInput.value;
          return;
        }
        if (digitsOnly.length < 10) {
          renderBookingModalContent('Please enter a valid 10-digit mobile number.');
          var rName = document.getElementById('trial-name');
          var rPhone = document.getElementById('trial-phone');
          if (rName) rName.value = cleanedName;
          if (rPhone && phoneInput) rPhone.value = phoneInput.value;
          return;
        }

        var newBooking = {
          name: cleanedName,
          phone: digitsOnly.slice(-10),
          discipline: discSelect ? discSelect.value : state.bookingDiscipline,
          slot: state.bookingSlot,
          submittedAt: new Date().toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        };

        state.savedBooking = newBooking;
        persistBooking(newBooking);
        renderBookingModalContent('');
      });
    }
  }

  function openBookingModal(preselectedDiscipline, preselectedSlot) {
    var modal = document.getElementById('booking-modal');
    if (!modal) return;
    state.bookingDiscipline = resolveSelectDiscipline(preselectedDiscipline);
    state.bookingSlot = preselectedSlot === 'Evening' ? 'Evening' : 'Morning';
    state.bookingModalOpen = true;
    renderBookingModalContent('');
    modal.classList.remove('is-hidden');
  }

  function closeBookingModal() {
    var modal = document.getElementById('booking-modal');
    if (!modal) return;
    state.bookingModalOpen = false;
    modal.classList.add('is-hidden');
  }

  function initBookingModal() {
    var modal = document.getElementById('booking-modal');
    var closeBtn = document.getElementById('close-booking-modal');

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-open-booking]');
      if (trigger) {
        openBookingModal();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeBookingModal);
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeBookingModal();
      });
    }

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.bookingModalOpen) closeBookingModal();
        if (state.tourModalOpen) setTourModalOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Initialize Application
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    var yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    bindAllResilientImages(document);
    initHeaderAndMobileMenu();
    initScrollAnimations();
    initDisciplines();
    initStandardsCarousel();
    initSchedule();
    initMemberships();
    initFaq();
    initTourModal();
    initBookingModal();
  });
})();
