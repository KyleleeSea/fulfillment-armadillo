/* Fulfillment Armadillo — site interactions
   No dependencies. Every motion path respects prefers-reduced-motion. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Sticky nav ===== */
  var nav = document.getElementById('nav');
  if (nav) {
    var ticking = false;
    var applyScrolled = function () {
      nav.classList.toggle('nav--scrolled', window.scrollY > 24);
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyScrolled);
      }
    }, { passive: true });
    applyScrolled();
  }

  /* ===== Mobile menu ===== */
  var toggle = document.querySelector('.nav__toggle');
  var mobile = document.getElementById('nav-mobile');
  if (toggle && nav && mobile) {
    var setMenu = function (open) {
      nav.classList.toggle('nav--open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', function () {
      setMenu(!nav.classList.contains('nav--open'));
    });

    // Close after tapping any link in the panel.
    mobile.addEventListener('click', function (e) {
      if (e.target.closest('a')) { setMenu(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('nav--open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    // If the viewport grows past the mobile breakpoint, drop the open state
    // so the desktop nav is never left in a half-open configuration.
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (e) {
      if (e.matches) { setMenu(false); }
    });
  }

  /* ===== Code tabs =====
     Both the class and the `hidden` attribute are kept in sync: the class
     drives the CSS, the attribute keeps non-active panels out of the a11y
     tree even though .codeblock--active would otherwise out-specify it. */
  var tablist = document.querySelector('.codepanel__tabs[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('.codetab'));

    var selectTab = function (tab, focus) {
      tabs.forEach(function (t) {
        var active = t === tab;
        t.classList.toggle('codetab--active', active);
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;

        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.classList.toggle('codeblock--active', active);
          panel.hidden = !active;
        }
      });
      if (focus) { tab.focus(); }
    };

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
    });

    // Standard tablist keyboard model: arrows move, Home/End jump.
    tablist.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i === -1) { return; }
      var next = null;
      if (e.key === 'ArrowRight') { next = tabs[(i + 1) % tabs.length]; }
      else if (e.key === 'ArrowLeft') { next = tabs[(i - 1 + tabs.length) % tabs.length]; }
      else if (e.key === 'Home') { next = tabs[0]; }
      else if (e.key === 'End') { next = tabs[tabs.length - 1]; }
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  }

  /* ===== Scroll reveal ===== */
  var revealables = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    // No observer, or motion is unwelcome: show everything immediately.
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    Array.prototype.forEach.call(revealables, function (el) {
      revealObserver.observe(el);
    });
  }

  /* ===== Metric count-up ===== */
  var counters = document.querySelectorAll('.metric__num[data-count]');

  var runCount = function (el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (isNaN(target)) { return; }

    var duration = 1300;
    var start = null;

    var frame = function (now) {
      if (start === null) { start = now; }
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      var value = (target * eased).toFixed(decimals);
      // Thousands separators only matter above 999; none of these reach it,
      // but toLocaleString keeps it correct if the numbers ever change.
      el.textContent = Number(value).toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      }) + suffix;
      if (p < 1) { window.requestAnimationFrame(frame); }
    };
    window.requestAnimationFrame(frame);
  };

  if (!reduceMotion && 'IntersectionObserver' in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target); // once only
        }
      });
    }, { threshold: 0.5 });

    Array.prototype.forEach.call(counters, function (el) {
      countObserver.observe(el);
    });
  }
  // When motion is reduced the markup's static text already reads correctly,
  // so there is deliberately nothing to do in the else branch.
})();
