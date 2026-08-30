/**
 * WEAVV — Guest Conversations, Organized.
 * Luxury Wedding Operations Platform Client Logic & Purposeful Motion Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileNav();
  initProgressRail();
  initProblemMessageSequence();
  initOperationalEnginePipeline();
  initCommandCenterLinkage();
  initCapabilityChips();
  initContactModal();
  initContactForms();
  initSmoothScroll();
});

/* --------------------------------------------------------------------------
   01. Header & Navigation Scroll State
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   02. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const closeBtn = document.querySelector('.mobile-close-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const backdrop = document.querySelector('.mobile-nav-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');

  if (!toggleBtn || !mobileNav || !backdrop) return;

  const openMenu = () => {
    mobileNav.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    mobileNav.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  backdrop.addEventListener('click', closeMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* --------------------------------------------------------------------------
   03. Section-Aware Progress Rail (Scroll Sunset & Hover Persistence)
   -------------------------------------------------------------------------- */
function initProgressRail() {
  const rail = document.querySelector('.site-progress-rail');
  const railItems = document.querySelectorAll('.progress-rail-item');
  if (!rail || !railItems.length) return;

  // Check reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Scroll sunset management: Show on scroll, fade out after pause, stay when hovered
  let scrollSunsetTimer = null;
  let isHovered = false;

  rail.addEventListener('mouseenter', () => {
    isHovered = true;
    rail.classList.add('is-scrolling');
  });

  rail.addEventListener('mouseleave', () => {
    isHovered = false;
    if (scrollSunsetTimer) clearTimeout(scrollSunsetTimer);
    scrollSunsetTimer = setTimeout(() => {
      if (!isHovered) rail.classList.remove('is-scrolling');
    }, 1200);
  });

  window.addEventListener('scroll', () => {
    rail.classList.add('is-scrolling');
    if (scrollSunsetTimer) clearTimeout(scrollSunsetTimer);
    scrollSunsetTimer = setTimeout(() => {
      if (!isHovered) {
        rail.classList.remove('is-scrolling');
      }
    }, 1600);
  }, { passive: true });

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -40% 0px',
    threshold: 0.15
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        railItems.forEach(item => {
          if (item.getAttribute('data-section') === id) {
            item.classList.add('active');
          } else {
            item.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  document.querySelectorAll('#hero, #problem, #how-it-works, #console, #contact').forEach(section => {
    sectionObserver.observe(section);
  });
}

/* --------------------------------------------------------------------------
   04. Problem Section: Inbound Chat Message Arrival Sequence
   -------------------------------------------------------------------------- */
function initProblemMessageSequence() {
  const problemSection = document.getElementById('problem');
  if (!problemSection) return;

  // If reduced-motion is requested, show immediately
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    problemSection.classList.add('problem-animated');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        problemSection.classList.add('problem-animated');
      } else {
        // Reset when out of view so it gracefully plays on re-entry
        problemSection.classList.remove('problem-animated');
      }
    });
  }, { threshold: 0.2 });

  observer.observe(problemSection);
}

/* --------------------------------------------------------------------------
   05. Operational Engine: Primary 4-Stage Transformation (Stops at Decision)
   -------------------------------------------------------------------------- */
function initOperationalEnginePipeline() {
  const engineSection = document.getElementById('how-it-works');
  if (!engineSection) return;

  const stageCards = engineSection.querySelectorAll('.flow-stage-card');
  const connectors = engineSection.querySelectorAll('.flow-arrow-connector');
  const confirmBtn = engineSection.querySelector('.engine-btn-confirm');
  const reviewBtn = engineSection.querySelector('.engine-btn-review');

  // Interactive human decision buttons
  if (confirmBtn) {
    confirmBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmBtn.classList.toggle('is-confirmed');
      if (confirmBtn.classList.contains('is-confirmed')) {
        confirmBtn.textContent = '✓ Confirmed by Planner';
      } else {
        confirmBtn.textContent = 'Confirm';
      }
    });
  }

  if (reviewBtn) {
    reviewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const details = engineSection.querySelector('.assist-details-text');
      if (details) {
        details.innerHTML = '<strong>Verified:</strong> Rajesh available &bull; Innova Crysta assigned &bull; Hotel front desk notified';
        setTimeout(() => {
          details.innerHTML = 'Arrival: 18:40 &bull; Suggested driver: Rajesh';
        }, 4000);
      }
    });
  }

  // If reduced-motion is active, mark all stages as resolved immediately
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stageCards.forEach((card, idx) => {
      card.classList.add('engine-stage-active', `stage-${idx + 1}-resolved`);
    });
    return;
  }

  let animationTimer = null;

  const runTransformation = () => {
    // Clear any previous timeouts
    if (animationTimer) clearTimeout(animationTimer);

    // Reset initial state
    stageCards.forEach(c => c.className = 'flow-stage-card');
    connectors.forEach(a => a.classList.remove('engine-pulse-active'));
    if (confirmBtn) {
      confirmBtn.classList.remove('is-confirmed');
      confirmBtn.textContent = 'Confirm';
    }

    // Step 01: Highlight Guest Conversation
    if (stageCards[0]) stageCards[0].classList.add('engine-stage-active', 'stage-1-resolved');

    // Pulse 1 -> Step 02: WEAVV Extracts Key Data
    animationTimer = setTimeout(() => {
      if (connectors[0]) connectors[0].classList.add('engine-pulse-active');

      setTimeout(() => {
        if (connectors[0]) connectors[0].classList.remove('engine-pulse-active');
        if (stageCards[1]) stageCards[1].classList.add('engine-stage-active', 'stage-2-resolved');

        // Pulse 2 -> Step 03: Information Structured
        setTimeout(() => {
          if (connectors[1]) connectors[1].classList.add('engine-pulse-active');

          setTimeout(() => {
            if (connectors[1]) connectors[1].classList.remove('engine-pulse-active');
            if (stageCards[2]) stageCards[2].classList.add('engine-stage-active', 'stage-3-resolved');

            // Pulse 3 -> Step 04: Surfaced for Planner Review (STOPS HERE AT DECISION POINT)
            setTimeout(() => {
              if (connectors[2]) connectors[2].classList.add('engine-pulse-active');

              setTimeout(() => {
                if (connectors[2]) connectors[2].classList.remove('engine-pulse-active');
                if (stageCards[3]) stageCards[3].classList.add('engine-stage-active', 'stage-4-resolved');
                // The animation visibly stops here at the human decision point.
              }, 400);
            }, 550);

          }, 400);
        }, 550);

      }, 400);
    }, 600);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runTransformation();
      } else {
        // Reset when user scrolls away
        if (animationTimer) clearTimeout(animationTimer);
        stageCards.forEach(c => c.className = 'flow-stage-card');
        connectors.forEach(a => a.classList.remove('engine-pulse-active'));
      }
    });
  }, { threshold: 0.25 });

  observer.observe(engineSection);
}

/* --------------------------------------------------------------------------
   06. Planner Command Center: Realistic Interactive Workspace & Decision Engine
   -------------------------------------------------------------------------- */
function initCommandCenterLinkage() {
  const consoleSection = document.getElementById('console');
  if (!consoleSection) return;

  const changeRows = consoleSection.querySelectorAll('.app-change-row');
  const confirmBtn = document.getElementById('app-btn-confirm');
  const reviewBtn = document.getElementById('app-btn-review');
  const editBtn = document.getElementById('app-btn-edit');
  const statusPill = document.getElementById('detail-status-pill');
  const filterBtns = consoleSection.querySelectorAll('.feed-filter-btn');
  const searchInput = document.getElementById('feed-search-input');
  const weddingSwitcher = document.getElementById('wedding-switcher-btn');
  const sidebarNavItems = consoleSection.querySelectorAll('.sidebar-nav-item');
  const pendingCountText = document.getElementById('pending-count-text');
  const badgeCount = document.getElementById('badge-changes-count');

  let currentSelectedId = 'rahul';
  let confirmedChanges = new Set(['ananya', 'vikram']);

  // Change details mock database
  const changesData = {
    rahul: {
      title: 'Rahul Mehta • Flight & Arrival Change',
      meta: 'Logged via WhatsApp • 10:14 AM • Udaipur International (UDR)',
      quote: '"We\'re arriving 15 Dec at 18:40 instead. Can you change our airport pickup?"',
      entities: [
        { lbl: 'Arrival', val: '15 Dec • 18:40', highlight: true },
        { lbl: 'Transfer', val: 'Airport pickup required', highlight: false },
        { lbl: 'Guests', val: '2 Adults', highlight: false }
      ],
      impactOld: '14 Dec • 18:40',
      impactNew: '15 Dec • 18:40',
      impactLabel: 'Airport Transfer Manifest',
      drivers: [
        { name: 'Rajesh • Innova Crysta (RJ 27 PA 4412)', reason: 'Available for revised 18:40 arrival slot at Gate 2' },
        { name: 'Vikram • Mercedes E-Class (RJ 27 EA 1008)', reason: 'VIP fleet reserve stationed at Lake Palace' },
        { name: 'Mahesh • Toyota Vellfire (RJ 27 PB 9900)', reason: 'Stationed at Udaivilas arrival porch' }
      ]
    },
    priya: {
      title: 'Priya Shah & Family • Meal Preference Added',
      meta: 'Logged via WhatsApp • 09:48 AM • Banquet & Catering Operations',
      quote: '"Confirming 4 guests for our party. We need strictly Jain meals for all dinners."',
      entities: [
        { lbl: 'Dietary', val: 'Jain (Strict)', highlight: true },
        { lbl: 'Guests', val: '4 Confirmed', highlight: false },
        { lbl: 'Events', val: 'All 4 Functions', highlight: false }
      ],
      impactOld: 'Standard Vegetarian',
      impactNew: '4x Jain Catering Manifest',
      impactLabel: 'Master F&B Manifest',
      drivers: [
        { name: 'Chef Anand • Executive Banquet Kitchen', reason: 'Flagged for Sangeet & Reception specialized buffet section' },
        { name: 'Hospitality Desk • Jagmandir Island', reason: 'Live tasting menu notes attached' }
      ]
    },
    kabir: {
      title: 'Kabir Sen • Arrival Information Received',
      meta: 'Logged via WhatsApp • Yesterday • Emirates EK 500 (Dubai)',
      quote: '"Arriving from Dubai with 6 family members on 15 Dec at 14:15 with 8 suitcases."',
      entities: [
        { lbl: 'Flight', val: 'EK 500 (14:15)', highlight: true },
        { lbl: 'Party', val: '6 Guests + 8 Bags', highlight: false },
        { lbl: 'Luggage', val: 'Luggage Van Req.', highlight: false }
      ],
      impactOld: 'Flight Pending',
      impactNew: '15 Dec • 14:15 (6 Pax)',
      impactLabel: 'Fleet Capacity Allocation',
      drivers: [
        { name: 'Mahesh & Vikram • 2x Luxury Van (RJ 27 PA 8821)', reason: 'Multi-passenger fleet allocation for heavy luggage' },
        { name: 'Airport Coordinator • Terminal 2 Lead', reason: 'Meet & Greet porter service assigned' }
      ]
    },
    ananya: {
      title: 'Ananya Roy • Room Block Note',
      meta: 'Logged via WhatsApp • Yesterday • Lakeview Heritage Wing',
      quote: '"Late check-in requested for Lakeview Suite 304 due to late Mumbai connection."',
      entities: [
        { lbl: 'Room', val: 'Lakeview Suite 304', highlight: true },
        { lbl: 'Check-in', val: '23:30 (Late Arrival)', highlight: false },
        { lbl: 'Welcome', val: 'In-Room Dining Ready', highlight: false }
      ],
      impactOld: 'Standard Check-in (14:00)',
      impactNew: 'Late Arrival Key Hold (23:30)',
      impactLabel: 'Front Desk Room Allocation',
      drivers: [
        { name: 'Suresh • Front Office Concierge', reason: 'Room pre-keyed and welcome tea arranged at night' }
      ]
    },
    vikram: {
      title: 'Vikram Malhotra • RSVP Confirmed',
      meta: 'Logged via WhatsApp • 2d ago • Master RSVP Manifest',
      quote: '"Confirmed for all 3 days, arriving with Natasha on morning flight."',
      entities: [
        { lbl: 'RSVP', val: 'Confirmed (2 Pax)', highlight: true },
        { lbl: 'Attendance', val: 'Mehendi, Sangeet, Pheras', highlight: false },
        { lbl: 'Hamper', val: 'Delivered to Room', highlight: false }
      ],
      impactOld: 'RSVP Pending',
      impactNew: '2 Confirmed Attendees',
      impactLabel: 'Master Event Registry',
      drivers: [
        { name: 'Guest Relations • Welcome Team', reason: 'Personalized gifting hamper allocated' }
      ]
    }
  };

  let driverIndex = 0;

  const updateCounts = () => {
    let pendingCount = 0;
    changeRows.forEach(row => {
      const id = row.getAttribute('data-change-id');
      if (!confirmedChanges.has(id)) {
        pendingCount++;
      }
    });
    if (pendingCountText) pendingCountText.textContent = `${pendingCount} need review`;
    if (badgeCount) badgeCount.textContent = pendingCount;
  };

  const updateDetailView = (changeId) => {
    currentSelectedId = changeId;
    driverIndex = 0;
    const data = changesData[changeId];
    if (!data) return;

    const nameEl = document.getElementById('detail-target-name');
    const quoteEl = document.getElementById('detail-wa-quote');
    const metaEl = document.getElementById('detail-meta-text');
    const impactOldEl = document.getElementById('detail-impact-old');
    const impactNewEl = document.getElementById('detail-impact-new');
    const impactLinkEl = document.getElementById('detail-record-link');
    const driverValEl = document.getElementById('detail-driver-val');
    const reasonValEl = document.getElementById('detail-reason-val');
    const entityGrid = document.getElementById('detail-entity-grid');

    if (nameEl) nameEl.textContent = data.title;
    if (metaEl) metaEl.textContent = data.meta;
    if (quoteEl) quoteEl.textContent = data.quote;
    if (impactOldEl) impactOldEl.textContent = data.impactOld;
    if (impactNewEl) impactNewEl.textContent = data.impactNew;
    if (impactLinkEl) impactLinkEl.textContent = data.impactLabel;

    if (driverValEl && data.drivers && data.drivers[0]) {
      const parts = data.drivers[0].name.split(' • ');
      driverValEl.innerHTML = `<strong>${parts[0]}</strong> &bull; ${parts.slice(1).join(' • ')}`;
    }
    if (reasonValEl && data.drivers && data.drivers[0]) {
      reasonValEl.textContent = data.drivers[0].reason;
    }

    if (entityGrid && data.entities) {
      entityGrid.innerHTML = data.entities.map(e => `
        <div class="entity-cell">
          <span class="entity-lbl">${e.lbl}</span>
          <span class="entity-val ${e.highlight ? 'highlight-gold' : ''}">${e.val}</span>
        </div>
      `).join('');
    }

    // Refresh button state based on confirmation status
    const isAlreadyConfirmed = confirmedChanges.has(changeId);
    if (confirmBtn) {
      if (isAlreadyConfirmed) {
        confirmBtn.classList.add('is-confirmed');
        confirmBtn.textContent = '✓ Confirmed by Planner';
      } else {
        confirmBtn.classList.remove('is-confirmed');
        confirmBtn.textContent = 'Confirm';
      }
    }

    if (statusPill) {
      if (isAlreadyConfirmed) {
        statusPill.textContent = '✓ Confirmed by Planner';
        statusPill.style.color = '#4ADE80';
        statusPill.style.backgroundColor = 'rgba(74, 222, 128, 0.18)';
        statusPill.style.borderColor = 'rgba(74, 222, 128, 0.5)';
      } else {
        statusPill.textContent = 'Pending Planner Decision';
        statusPill.style.color = 'var(--gold-light)';
        statusPill.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
        statusPill.style.borderColor = 'rgba(197, 160, 89, 0.4)';
      }
    }
  };

  // Row selection
  changeRows.forEach(row => {
    row.addEventListener('click', () => {
      changeRows.forEach(r => r.classList.remove('is-selected'));
      row.classList.add('is-selected');
      const changeId = row.getAttribute('data-change-id');
      updateDetailView(changeId);
    });
  });

  // Filter Buttons
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.getAttribute('data-filter');

      changeRows.forEach(row => {
        const rowId = row.getAttribute('data-change-id');
        const isConfirmed = confirmedChanges.has(rowId);

        if (filter === 'all') {
          row.style.display = 'flex';
        } else if (filter === 'review') {
          row.style.display = isConfirmed ? 'none' : 'flex';
        } else if (filter === 'confirmed') {
          row.style.display = isConfirmed ? 'flex' : 'none';
        }
      });
    });
  });

  // Search input matching
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      changeRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(q) ? 'flex' : 'none';
      });
    });
  }

  // Human Confirmation Action
  if (confirmBtn) {
    confirmBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isConfirmed = confirmedChanges.has(currentSelectedId);

      const activeRow = consoleSection.querySelector(`.app-change-row[data-change-id="${currentSelectedId}"]`);
      const rowBadge = activeRow ? activeRow.querySelector('.app-status-badge') : null;

      if (!isConfirmed) {
        confirmedChanges.add(currentSelectedId);
        confirmBtn.classList.add('is-confirmed');
        confirmBtn.textContent = '✓ Confirmed by Planner';

        if (rowBadge) {
          rowBadge.className = 'app-status-badge badge-resolved';
          rowBadge.textContent = '✓ Confirmed';
        }
        if (activeRow) activeRow.classList.add('is-resolved');

        if (statusPill) {
          statusPill.textContent = '✓ Confirmed by Planner';
          statusPill.style.color = '#4ADE80';
          statusPill.style.backgroundColor = 'rgba(74, 222, 128, 0.18)';
          statusPill.style.borderColor = 'rgba(74, 222, 128, 0.5)';
        }
      } else {
        confirmedChanges.delete(currentSelectedId);
        confirmBtn.classList.remove('is-confirmed');
        confirmBtn.textContent = 'Confirm';

        if (rowBadge) {
          rowBadge.className = 'app-status-badge badge-attention';
          rowBadge.textContent = 'Needs Review';
        }
        if (activeRow) activeRow.classList.remove('is-resolved');

        if (statusPill) {
          statusPill.textContent = 'Pending Planner Decision';
          statusPill.style.color = 'var(--gold-light)';
          statusPill.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
          statusPill.style.borderColor = 'rgba(197, 160, 89, 0.4)';
        }
      }
      updateCounts();
    });
  }

  // Edit / Cycle options
  if (editBtn) {
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const data = changesData[currentSelectedId];
      if (!data || !data.drivers || data.drivers.length <= 1) return;

      driverIndex = (driverIndex + 1) % data.drivers.length;
      const driverObj = data.drivers[driverIndex];

      const driverValEl = document.getElementById('detail-driver-val');
      const reasonValEl = document.getElementById('detail-reason-val');

      if (driverValEl) {
        const parts = driverObj.name.split(' • ');
        driverValEl.innerHTML = `<strong>${parts[0]}</strong> &bull; ${parts.slice(1).join(' • ')}`;
      }
      if (reasonValEl) {
        reasonValEl.textContent = driverObj.reason;
      }
    });
  }

  // Review Change expansion
  if (reviewBtn) {
    reviewBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const quoteEl = document.getElementById('detail-wa-quote');
      if (quoteEl) {
        const prev = quoteEl.innerHTML;
        quoteEl.innerHTML = `<strong>Operational Verification:</strong> Guest WhatsApp number authenticated. Manifest synchronized with Udaipur Airport Transport Desk.`;
        setTimeout(() => {
          quoteEl.innerHTML = prev;
        }, 3500);
      }
    });
  }

  // Wedding Switcher
  if (weddingSwitcher) {
    let isJaipur = false;
    weddingSwitcher.addEventListener('click', () => {
      isJaipur = !isJaipur;
      const nameEl = document.getElementById('app-wedding-name');
      const locEl = document.getElementById('app-wedding-loc');

      if (isJaipur) {
        if (nameEl) nameEl.textContent = 'Rohan & Tanya';
        if (locEl) locEl.textContent = 'Jaipur, Nov 2026';
      } else {
        if (nameEl) nameEl.textContent = 'Aarav & Meera';
        if (locEl) locEl.textContent = 'Udaipur, Dec 2026';
      }
    });
  }

  // Sidebar navigation tabs
  sidebarNavItems.forEach(item => {
    item.addEventListener('click', () => {
      sidebarNavItems.forEach(i => i.classList.remove('is-active'));
      item.classList.add('is-active');
      const tab = item.getAttribute('data-tab');
      const feedTitle = consoleSection.querySelector('.feed-pane-title');

      if (tab === 'inbox') {
        if (feedTitle) feedTitle.textContent = 'GUEST WHATSAPP INBOX';
      } else if (tab === 'travel') {
        if (feedTitle) feedTitle.textContent = 'AIRPORT & FLEET DISPATCH';
      } else if (tab === 'operations') {
        if (feedTitle) feedTitle.textContent = 'BANQUET & ROOM ALLOCATION';
      } else if (tab === 'guests') {
        if (feedTitle) feedTitle.textContent = 'MASTER GUEST REGISTRY';
      } else {
        if (feedTitle) feedTitle.textContent = 'NEEDS YOUR ATTENTION';
      }
    });
  });

  updateCounts();
}

/* --------------------------------------------------------------------------
   07. Capability Chips: Inline Interactive Breadcrumb Drawers
   -------------------------------------------------------------------------- */
function initCapabilityChips() {
  const chips = document.querySelectorAll('.capability-chip-item');
  if (!chips.length) return;

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const isExpanded = chip.classList.contains('is-expanded');
      chips.forEach(c => {
        c.classList.remove('is-expanded');
        c.setAttribute('aria-expanded', 'false');
      });
      if (!isExpanded) {
        chip.classList.add('is-expanded');
        chip.setAttribute('aria-expanded', 'true');
      }
    });

    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   08. Persistent Contact Modal
   -------------------------------------------------------------------------- */
function initContactModal() {
  const modal = document.querySelector('.contact-modal-overlay');
  const modalClose = document.querySelector('.modal-close-btn');
  const triggerButtons = document.querySelectorAll('.open-contact-modal');

  if (!modal) return;

  const openModal = (e) => {
    if (e) e.preventDefault();
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    const firstInput = modal.querySelector('input');
    if (firstInput) setTimeout(() => firstInput.focus(), 150);
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggerButtons.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   09. Form Handlers & Submission Feedback
   -------------------------------------------------------------------------- */
function initContactForms() {
  const forms = document.querySelectorAll('.inquiry-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = form.querySelector('button[type="submit"]');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      // Instant luxury response
      setTimeout(() => {
        const formBody = form.closest('.closing-form-card') || form.closest('.contact-form-card') || form.closest('.contact-modal-container');
        const formElement = formBody ? formBody.querySelector('form') : form;
        const successState = formBody ? formBody.querySelector('.form-success-state') : null;

        if (formElement && successState) {
          formElement.style.display = 'none';
          successState.style.display = 'block';
        } else {
          alert("Thank you. We'll reach out on WhatsApp to understand your team's workflow.");
        }

        form.reset();
      }, 700);
    });
  });
}

/* --------------------------------------------------------------------------
   10. Smooth Scrolling for Internal Links
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || targetId.startsWith('#modal')) return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
        const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}
