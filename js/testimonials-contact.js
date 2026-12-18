/* ==========================================================================
   TESTIMONIALS ORBITAL CAROUSEL (4s Left->Right Auto-Rotate + Liquid Wave)
   & CREATIVE CONTACT COLLABORATION STUDIO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     1. TESTIMONIALS ORBITAL CAROUSEL + CURVED LIQUID WAVE BACKGROUND WIPE
     ======================================================================== */
  const TESTIMONIALS = [
    {
      name: 'Taha Hashmi',
      role: 'Owner | Glamur Paints & Inventocube',
      review: 'Smart, on-time n organised guy, I highly recommend him for work. Good luck buddy!',
      stars: 5,
      image: 'assets/tahahashmi.webp',
      imgPos: '50% 22%',
      imgFit: 'cover',
      bg: '#CBE7FA',          // Sky blue
      ink: '#0F2940',
      subInk: '#274E70',
      quoteAccent: '#2563EB',
      watermark: 'Glamur',
      darkTheme: false,
      cardBg: '#EBF6FE',
    },
    {
      name: 'Phillip Livoti',
      role: 'CEO | Replica Copy Industries',
      review:
        'Sohail built the Replica Copy Industries website with a clear understanding of our business and the clients we serve. He presented our litigation support and e-discovery services in a clean, professional site that is easy to navigate. His communication and attention to detail made the process smooth, and the finished website gives us a strong online presence. I would recommend him for website development.',
      stars: 5,
      image: 'assets/phillip.jpeg',
      imgPos: '50% 50%',
      imgFit: 'contain',
      bg: '#EDE2D0',          // Beige
      ink: '#2A2016',
      subInk: '#5E4B37',
      quoteAccent: '#A56D2B',
      watermark: 'REPLICA COPY',
      darkTheme: false,
      cardBg: '#E7E3D9',
    },
    {
      name: 'Sami Yousefzai',
      role: 'Founder | Primeura',
      review:
        'Sohail built a website for Primeura that presents our software, cloud, AI, and marketing services clearly and professionally. He understood what we wanted the site to communicate and made it easy for visitors to explore our work and get in touch. He was responsive throughout the project and paid close attention to the details. I am very pleased with the result.',
      stars: 5,
      image: 'assets/sami.jpg',
      imgPos: '50% 18%',
      imgFit: 'cover',
      bg: '#C0556E',          // Light green
      ink: '#FFFFFF',
      subInk: '#FFFFFF',
      quoteAccent: '#EB5D45',
      watermark: 'PRIMEURA',
      darkTheme: false,
      cardBg: '#EDF8F0',
    },
    {
      name: 'Sudarshan S',
      role: 'CEO & Founder | Lords Empire Realty',
      review:
        'Working with Sohail on the Lords Empire Realty website was a great experience. He understood our vision for a premium real estate presence and built a site that presents our property listings, communities, and services clearly. The design feels professional, and visitors can explore opportunities and contact us with ease. His attention to detail and communication made the project smooth from start to finish.',
      stars: 5,
      image: 'assets/sudarshan.webp',
      imgPos: '50% 12%',
      imgFit: 'contain',
      bg: '#A47F49',          // Rich Blue
      ink: '#FFFFFF',
      subInk: '#CEE2FF',
      quoteAccent: '#1B1918',
      watermark: 'LORDS EMPIRE',
      darkTheme: true,
      cardBg: '#1B1918',
    },
    {
      name: 'Omer Khalil',
      role: 'Owner | Omer Perfumes',
      review:
        'Sohail built an online store for Omer Perfumes that showcases our fragrance collection beautifully and makes it easy for customers to discover and shop their favorites. He understood the premium feel we wanted while keeping the browsing experience simple and clear. Communication was smooth throughout, and I am very pleased with the finished website.',
      stars: 5,
      image: 'assets/omer.webp',
      imgPos: '50% 24%',
      imgFit: 'cover',
      bg: '#ECE0D4',          // Grey
      ink: '#1C1F26',
      subInk: '#4A515E',
      quoteAccent: '#3D4452',
      watermark: 'OMER PERFUMES',
      darkTheme: false,
      cardBg: '#EFF1F4',
    },
    
  ];

  const section = document.getElementById('testimonials');
  const bgBase = document.getElementById('tBgBase');
  const waveLayer = document.getElementById('tWaveLayer');
  const wavePath = document.getElementById('tWavePath');
  const watermarkEl = document.getElementById('tWatermark');
  const orbitCardsEl = document.getElementById('tOrbitCards');
  const contentPanel = document.getElementById('tContentPanel');
  const starsEl = document.getElementById('tStars');
  const nameEl = document.getElementById('tClientName');
  const roleEl = document.getElementById('tClientRole');
  const quoteEl = document.getElementById('tQuoteText');
  const dotsEl = document.getElementById('tDots');
  const prevBtn = document.getElementById('tPrevBtn');
  const nextBtn = document.getElementById('tNextBtn');
  const brandMarkEl = document.querySelector('.hero-brand-mark');

  if (section && orbitCardsEl) {
    const N = TESTIMONIALS.length;
    let activeIdx = 0;
    let isHovered = false;
    let isSectionVisible = false;
    let autoTimer = null;
    let waveRaf = null;

    // Render 5 golden stars helper
    function renderStars(count) {
      if (!starsEl) return;
      starsEl.innerHTML = '';
      for (let i = 0; i < count; i++) {
        const span = document.createElement('span');
        span.className = 't-star';
        span.style.setProperty('--star-i', String(i));
        span.innerHTML =
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
          '<path d="M12 2.2l2.92 5.92 6.53.95-4.73 4.61 1.12 6.5L12 17.1l-5.84 3.08 1.12-6.5-4.73-4.61 6.53-.95L12 2.2z"/>' +
          '</svg>';
        starsEl.appendChild(span);
      }
    }

    // Build orbital portrait cards & bottom progress dots
    const cardEls = [];
    const dotEls = [];

    TESTIMONIALS.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 't-orbit-card';
      card.setAttribute('aria-label', `View testimonial from ${item.name}`);
      card.style.setProperty('--card-bg', item.cardBg);

      const frame = document.createElement('div');
      frame.className = 't-card-frame';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = `${item.name} — ${item.role}`;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.style.objectFit = item.imgFit;
      img.style.objectPosition = item.imgPos;

      frame.appendChild(img);
      card.appendChild(frame);

      card.addEventListener('click', () => {
        if (idx === activeIdx) return;
        const diff = ((idx - activeIdx) % N + N) % N;
        // Pick shortest direction for the liquid wave wipe
        const dir = diff <= N / 2 ? 1 : -1;
        goToSlide(idx, dir);
        restartAutoCycle();
      });

      orbitCardsEl.appendChild(card);
      cardEls.push(card);

      if (dotsEl) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 't-dot';
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Testimonial ${idx + 1}: ${item.name}`);
        dot.addEventListener('click', () => {
          if (idx === activeIdx) return;
          const dir = idx > activeIdx ? 1 : -1;
          goToSlide(idx, dir);
          restartAutoCycle();
        });
        dotsEl.appendChild(dot);
        dotEls.push(dot);
      }
    });

    function syncBrandMarkTheme() {
      if (!brandMarkEl || !isSectionVisible) return;
      brandMarkEl.classList.toggle('is-on-dark', Boolean(TESTIMONIALS[activeIdx].darkTheme));
    }

    // Curved organic liquid-wave SVG sweep (matching OffSip reference screen recording!)
    function animateLiquidWave(newBg, dir = 1) {
      if (!wavePath || !waveLayer || !bgBase) return;
      if (waveRaf) cancelAnimationFrame(waveRaf);

      wavePath.setAttribute('fill', newBg);
      waveLayer.style.opacity = '1';

      const duration = 740;
      const startTime = performance.now();
      const W = 1440;
      const H = 900;

      // dir > 0 => wave sweeps Left -> Right (matching left-to-right carousel motion!)
      // dir < 0 => wave sweeps Right -> Left
      function frame(now) {
        const rawT = Math.min(1, (now - startTime) / duration);
        // Smooth expo-out curve
        const t = 1 - Math.pow(1 - rawT, 3.2);
        const bulge = Math.sin(rawT * Math.PI) * 340;

        let d;
        if (dir >= 0) {
          // Sweep from left edge (0) to right edge (W) with an organic curved S-wave crest!
          const leadX = t * (W + 260) - 80;
          const c1x = leadX + bulge * 0.95;
          const c2x = leadX - bulge * 0.55;
          d = `M 0,0 L ${leadX.toFixed(1)},0 C ${c1x.toFixed(1)},${(H * 0.32).toFixed(1)} ${c2x.toFixed(1)},${(H * 0.68).toFixed(1)} ${leadX.toFixed(1)},${H} L 0,${H} Z`;
        } else {
          // Sweep from right edge (W) to left edge (0)
          const leadX = W - t * (W + 260) + 80;
          const c1x = leadX - bulge * 0.95;
          const c2x = leadX + bulge * 0.55;
          d = `M ${W},0 L ${leadX.toFixed(1)},0 C ${c1x.toFixed(1)},${(H * 0.32).toFixed(1)} ${c2x.toFixed(1)},${(H * 0.68).toFixed(1)} ${leadX.toFixed(1)},${H} L ${W},${H} Z`;
        }

        wavePath.setAttribute('d', d);

        if (rawT < 1) {
          waveRaf = requestAnimationFrame(frame);
        } else {
          bgBase.style.backgroundColor = newBg;
          waveLayer.style.opacity = '0';
          waveRaf = null;
        }
      }

      waveRaf = requestAnimationFrame(frame);
    }

    function applyThemeVars(item) {
      section.style.setProperty('--t-ink', item.ink);
      section.style.setProperty('--t-sub-ink', item.subInk);
      section.style.setProperty('--t-quote-accent', item.quoteAccent);
      section.classList.toggle('is-dark-theme', Boolean(item.darkTheme));
      syncBrandMarkTheme();
    }

    function updateOrbitPositions() {
      for (let i = 0; i < N; i++) {
        // Next numbered testimonial sits on the LEFT (-1) so advancing 1->2->3->4->5 glides LEFT -> RIGHT!
        let diff = (i - activeIdx + N) % N;
        if (diff > Math.floor(N / 2)) diff -= N;
        const slot = -diff;

        const card = cardEls[i];
        card.dataset.slot = String(slot);
        card.setAttribute('aria-current', slot === 0 ? 'true' : 'false');
        card.tabIndex = Math.abs(slot) <= 1 ? 0 : -1;
      }

      dotEls.forEach((dot, idx) => {
        const isCurrent = idx === activeIdx;
        dot.classList.toggle('is-active', isCurrent);
        dot.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });
    }

    function goToSlide(nextIdx, dir = 1, instant = false) {
      activeIdx = ((nextIdx % N) + N) % N;
      const item = TESTIMONIALS[activeIdx];

      updateOrbitPositions();
      applyThemeVars(item);

      if (instant) {
        if (bgBase) bgBase.style.backgroundColor = item.bg;
        if (waveLayer) waveLayer.style.opacity = '0';
      } else {
        animateLiquidWave(item.bg, dir);
      }

      // Smooth watermark swap
      if (watermarkEl) {
        if (instant) {
          watermarkEl.textContent = item.watermark;
        } else {
          watermarkEl.classList.add('is-swapping');
          setTimeout(() => {
            watermarkEl.textContent = item.watermark;
            watermarkEl.classList.remove('is-swapping');
          }, 210);
        }
      }

      // Smooth text content transition
      if (contentPanel && !instant) {
        contentPanel.classList.add('is-swapping');
        setTimeout(() => {
          renderStars(item.stars);
          if (nameEl) nameEl.textContent = item.name;
          if (roleEl) roleEl.textContent = item.role;
          if (quoteEl) quoteEl.textContent = item.review;
          contentPanel.classList.remove('is-swapping');
        }, 200);
      } else {
        renderStars(item.stars);
        if (nameEl) nameEl.textContent = item.name;
        if (roleEl) roleEl.textContent = item.role;
        if (quoteEl) quoteEl.textContent = item.review;
      }
    }

    // Left -> Right auto-advance every 4 seconds in exact numbered order (1 -> 2 -> 3 -> 4 -> 5)!
    function stepLeftToRight() {
      goToSlide(activeIdx + 1, 1);
    }

    function stepRightToLeft() {
      goToSlide(activeIdx - 1, -1);
    }

    function restartAutoCycle() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = setInterval(() => {
        if (!isHovered && !document.hidden) {
          stepLeftToRight();
        }
      }, 4000); // Exact 4s iteration delay
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        stepRightToLeft();
        restartAutoCycle();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stepLeftToRight();
        restartAutoCycle();
      });
    }

    section.addEventListener('mouseenter', () => {
      isHovered = true;
    });
    section.addEventListener('mouseleave', () => {
      isHovered = false;
    });

    // Track visibility so brand mark adapts seamlessly on Dr. Kushal's deep blue slide
    // and ALWAYS clears when scrolling into #ventures-clouds or #contact!
    const tObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isSectionVisible = entry.isIntersecting;
          if (isSectionVisible) {
            syncBrandMarkTheme();
          } else if (brandMarkEl) {
            brandMarkEl.classList.remove('is-on-dark');
          }
        });
      },
      { threshold: 0.35 }
    );
    tObs.observe(section);

    // Initialize slide 0 (Ritesh Safariya — Sky Blue)
    goToSlide(0, 1, true);
    restartAutoCycle();
  }

  /* ========================================================================
     2. CONTACT SECTION — LIVE PAKISTAN CLOCK, COPY EMAIL, SERVICE PILLS & FORM
     ======================================================================== */
  // Live Pakistan (PKT) Clock
  const clockEl = document.getElementById('contactLiveClock');
  if (clockEl) {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-PK', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        clockEl.textContent = `${fmt.format(new Date())} PKT`;
      } catch {
        clockEl.textContent = 'Pakistan (PKT)';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // One-Click Copy Email
  const copyBtn = document.getElementById('copyEmailBtn');
  const copyText = document.getElementById('copyEmailText');
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('sohailasghar.workofficial@gmail.com');
        copyText.textContent = 'Copied ✓';
        copyBtn.classList.add('is-copied');
      } catch {
        copyText.textContent = 'sohailasghar.workofficial@gmail.com';
      }
      setTimeout(() => {
        copyText.textContent = 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  // Multi-Select Service Pills
  const pillsWrap = document.getElementById('contactServicePills');
  const selectedServicesInput = document.getElementById('contactSelectedServices');
  const syncSelectedServices = () => {
    if (!selectedServicesInput || !pillsWrap) return;
    const services = Array.from(pillsWrap.querySelectorAll('.service-pill.is-active'))
      .map((button) => button.dataset.service)
      .filter(Boolean);
    selectedServicesInput.value = services.length ? services.join(', ') : 'General Inquiry';
  };
  if (pillsWrap) {
    pillsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.service-pill');
      if (!btn) return;
      btn.classList.toggle('is-active');
      btn.setAttribute('aria-pressed', String(btn.classList.contains('is-active')));
      syncSelectedServices();
    });
  }

  // Send project briefs to the portfolio inbox through FormSubmit.
  const briefForm = document.getElementById('contactBriefForm');
  const formStatus = document.getElementById('contactFormStatus');
  if (briefForm) {
    const submitButton = briefForm.querySelector('.contact-submit-btn');
    const submitLabel = submitButton?.querySelector('span');
    briefForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (submitButton?.disabled) return;
      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const messageInput = document.getElementById('contactMessage');
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const msgVal = messageInput.value.trim();

      if (!nameVal || !emailVal || !msgVal) {
        if (formStatus) {
          formStatus.textContent = 'Please fill in your name, email, and project vision.';
          formStatus.classList.add('is-error');
        }
        return;
      }
      if (!emailInput.checkValidity()) {
        if (formStatus) {
          formStatus.textContent = 'Please enter a valid email address.';
          formStatus.classList.add('is-error');
        }
        emailInput.focus();
        return;
      }

      syncSelectedServices();
      nameInput.value = nameVal;
      emailInput.value = emailVal;
      messageInput.value = msgVal;
      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending...';
      if (formStatus) {
        formStatus.classList.remove('is-error');
        formStatus.textContent = 'Sending your project brief...';
      }
      try {
        const payload = Object.fromEntries(new FormData(briefForm).entries());
        const response = await fetch('https://formsubmit.co/ajax/sohailasghar.workofficial@gmail.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (!response.ok || (result.success !== true && result.success !== 'true')) {
          throw new Error('Form submission was not accepted');
        }
        if (formStatus) formStatus.textContent = 'Thanks! Your project brief has been submitted.';
        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
      } catch {
        if (formStatus) {
          formStatus.textContent = 'Could not send your brief. Please try again or email me directly.';
          formStatus.classList.add('is-error');
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = 'Send Project Brief';
      }
    });
  }

  // Back to Top Button
  const topBtn = document.getElementById('backToTopBtn');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      if (typeof window.__syncSmoothScroll === 'function') {
        window.__syncSmoothScroll(0);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smoothly scroll to Contact when clicking the top-right "Book a call" button
  const bookCallBtn = document.getElementById('bookCallBtn');
  const contactSection = document.getElementById('contact');
  if (bookCallBtn && contactSection) {
    bookCallBtn.addEventListener('click', () => {
      const targetY = contactSection.offsetTop;
      if (typeof window.__syncSmoothScroll === 'function') {
        window.__syncSmoothScroll(targetY);
      }
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  }
});
