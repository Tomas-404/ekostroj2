/* EKOSTROJ s.r.o. – interakcie */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const still = root.classList.contains('no-motion');

  /* rok a roky skúseností */
  const now = new Date().getFullYear();
  $$('[data-years]').forEach(el => { el.textContent = now - 2000; });
  const y = $('#year'); if (y) y.textContent = now;

  /* hlavička: tieň + plávajúce tlačidlá */
  const header = $('.header');
  const hero = $('.hero');
  const onScroll = () => {
    const sy = window.scrollY;
    header && header.classList.toggle('is-scrolled', sy > 44);
    const limit = hero ? hero.offsetTop + hero.offsetHeight * 0.8 : 600;
    document.body.classList.toggle('is-past-hero', sy > limit);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* mobilné menu */
  const burger = $('.burger');
  const nav = $('#nav');
  const closeMenu = () => { if (!nav) return; nav.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); };
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); burger.focus(); } });
    document.addEventListener('click', e => { if (nav.classList.contains('is-open') && !e.target.closest('.header')) closeMenu(); });
  }

  /* aktívna položka menu */
  const links = $$('.nav ul a[href^="#"]');
  const targets = links.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && targets.length) {
    const setCurrent = id => links.forEach(a => {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(t => spy.observe(t));
  }

  /* reveal */
  const rv = $$('.rv');
  if (still || !('IntersectionObserver' in window)) {
    rv.forEach(el => el.classList.add('is-seen'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('rv')) : [];
        const i = Math.max(0, sibs.indexOf(el));
        el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
        el.classList.add('is-seen');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(el => io.observe(el));
  }

  /* filtre (technika + galéria) */
  const sorter = (attr, listSel) => {
    const btns = $$('[' + attr + ']');
    const items = $$(listSel + ' > li');
    btns.forEach(b => b.addEventListener('click', () => {
      const f = b.getAttribute(attr);
      btns.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      items.forEach(it => { it.hidden = !(f === 'all' || it.dataset.cat === f); });
    }));
  };
  sorter('data-filter', '#fleet');
  sorter('data-gfilter', '#gallery');

  /* záujem o službu → predvyplniť formulár */
  const fService = $('#f-service');
  $$('[data-service]').forEach(a => a.addEventListener('click', () => {
    if (!fService) return;
    const v = a.dataset.service;
    const opt = [...fService.options].find(o => o.value === v || o.text === v);
    if (opt) fService.value = opt.value || opt.text;
  }));

  /* záložky cenníka */
  const tabs = $$('.ledger__tabs [role="tab"]');
  const selectTab = (t, focus) => {
    tabs.forEach(x => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      const p = document.getElementById(x.getAttribute('aria-controls'));
      if (p) p.hidden = !on;
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', e => {
      let n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });

  /* kalkulačka */
  const calc = $('#kalkulacka');
  if (calc) {
    const machine = $('#c-machine'), addons = $('#c-addons'), hours = $('#c-hours'), truck = $('#c-truck'), km = $('#c-km');
    const hoursOut = $('#c-hours-out'), kmOut = $('#c-km-out'), total = $('#c-total'), totalVat = $('#c-total-vat');
    const eur = n => n.toLocaleString('sk-SK', { maximumFractionDigits: 0 }) + ' €';
    const fill = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
    const run = () => {
      const isJcb = machine.selectedIndex === 1;
      addons.disabled = !isJcb;
      const add = isJcb ? $$('input:checked', addons).reduce((s, c) => s + Number(c.value), 0) : 0;
      const m = Number(machine.value);
      const h = Number(hours.value), k = Number(km.value);
      const sum = (m ? (m + add) * h : 0) + Number(truck.value) * k;
      hoursOut.textContent = h + ' h';
      kmOut.textContent = k + ' km';
      total.textContent = eur(sum);
      totalVat.textContent = eur(sum * 1.23);
      fill(hours); fill(km);
    };
    calc.addEventListener('input', run);
    calc.addEventListener('change', run);
    calc.addEventListener('submit', e => e.preventDefault());
    run();

    const send = $('#c-send');
    send && send.addEventListener('click', () => {
      const parts = [];
      if (Number(machine.value)) {
        let s = machine.options[machine.selectedIndex].text.split(' – ')[0] + ', ' + hours.value + ' h';
        const ad = !addons.disabled ? $$('input:checked', addons).map(c => c.dataset.name) : [];
        if (ad.length) s += ' (+ ' + ad.join(', ') + ')';
        parts.push(s);
      }
      if (Number(truck.value)) parts.push(truck.options[truck.selectedIndex].text.split(' – ')[0] + ', ' + km.value + ' km');
      const msg = $('#f-msg');
      if (msg) msg.value = 'Dobrý deň, mám záujem o: ' + (parts.join('; ') || 'nezáväznú ponuku') + '. Orientačná cena z kalkulačky: ' + total.textContent + ' bez DPH. Prosím o ponuku.';
      if (fService) fService.value = Number(machine.value) ? 'Zemné a výkopové práce' : 'Autodoprava a dovoz materiálu';
      const k = $('#kontakt');
      k && k.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
      setTimeout(() => $('#f-name') && $('#f-name').focus({ preventScroll: true }), still ? 0 : 600);
    });
  }

  /* galéria – prehliadač */
  const viewer = $('#viewer');
  if (viewer && typeof viewer.showModal === 'function') {
    const fig = $('figure', viewer), cap = $('figcaption', viewer);
    const img = document.createElement('img');
    img.alt = '';
    fig.insertBefore(img, cap);
    let list = [], idx = 0, opener = null;
    const show = i => {
      idx = (i + list.length) % list.length;
      const b = list[idx], src = $('img', b);
      img.src = src.currentSrc || src.src;
      img.alt = src.alt;
      cap.textContent = ($('.cap', b) || {}).textContent || src.alt;
    };
    $$('#gallery button').forEach(b => b.addEventListener('click', () => {
      list = $$('#gallery li:not([hidden]) button');
      opener = b;
      show(list.indexOf(b));
      viewer.showModal();
    }));
    $('.viewer__close', viewer).addEventListener('click', () => viewer.close());
    $('.viewer__prev', viewer).addEventListener('click', () => show(idx - 1));
    $('.viewer__next', viewer).addEventListener('click', () => show(idx + 1));
    viewer.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
    viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
    viewer.addEventListener('close', () => { opener && opener.focus(); });
  }

  /* mapa na klik */
  const mapBtn = $('.map__load');
  mapBtn && mapBtn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://maps.google.com/maps?q=Kuch%C3%BD%C5%88a%20231%2C%20900%2052%20Kuch%C3%BD%C5%88a&z=14&output=embed';
    f.title = 'Mapa – EKOSTROJ s.r.o., Kuchyňa 231';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    mapBtn.replaceWith(f);
  });

  /* kontaktný formulár */
  const form = $('#contact-form');
  if (form) {
    const status = $('.form__status', form);
    const setStatus = (msg, ok) => { status.textContent = msg; status.className = 'form__status ' + (ok ? 'is-ok' : 'is-err'); };
    const messages = {
      name: 'Zadajte meno a priezvisko.',
      phone: 'Zadajte telefónne číslo, napr. 0907 123 456.',
      email: 'Zadajte platný e-mail, napr. jan@firma.sk.',
      message: 'Napíšte aspoň krátku správu (min. 10 znakov).',
      gdpr: 'Bez súhlasu nemôžeme dopyt spracovať.'
    };
    const check = input => {
      const err = document.getElementById(input.getAttribute('aria-describedby'));
      const bad = !input.checkValidity();
      const field = input.closest('.field');
      field && field.classList.toggle('is-bad', bad);
      input.setAttribute('aria-invalid', String(bad));
      if (err) err.textContent = bad ? (messages[input.name] || 'Skontrolujte toto pole.') : '';
      return !bad;
    };
    const required = $$('[required]', form);
    required.forEach(i => {
      i.addEventListener('blur', () => { if (i.value || i.type === 'checkbox') check(i); });
      i.addEventListener('input', () => { if (i.getAttribute('aria-invalid') === 'true') check(i); });
      i.addEventListener('change', () => { if (i.type === 'checkbox') check(i); });
    });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const bad = required.filter(i => !check(i));
      if (bad.length) { bad[0].focus(); setStatus('Skontrolujte, prosím, označené polia.', false); return; }
      const btn = $('button[type="submit"]', form), label = $('.btn-label', btn);
      btn.disabled = true; label.textContent = 'Odosielam…';
      try {
        const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json', 'X-Requested-With': 'fetch' } });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok !== false) {
          form.reset();
          setStatus(data.message || 'Ďakujeme, správa bola odoslaná. Ozveme sa čo najskôr.', true);
        } else {
          setStatus(data.message || 'Správu sa nepodarilo odoslať. Zavolajte nám na 0907 777 775.', false);
        }
      } catch (_) {
        setStatus('Správu sa nepodarilo odoslať. Skontrolujte pripojenie alebo nám zavolajte na 0907 777 775.', false);
      } finally {
        btn.disabled = false; label.textContent = 'Odoslať správu';
      }
    });

    if (/[?&]odoslane=1/.test(location.search)) setStatus('Ďakujeme, správa bola odoslaná. Ozveme sa čo najskôr.', true);
  }
})();
