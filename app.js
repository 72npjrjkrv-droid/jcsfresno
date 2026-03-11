/* JCS — Janitorial Contracting Service */
(function () {
  "use strict";

  // --- Header scroll effect ---
  var header = document.getElementById("header");
  var lastScroll = 0;

  function onScroll() {
    var scrollY = window.scrollY;
    if (scrollY > 20) {
      header.classList.add("header--scrolled");
    } else {
      header.classList.remove("header--scrolled");
    }
    lastScroll = scrollY;
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  // --- Mobile menu ---
  var menuBtn = document.getElementById("menuBtn");
  var mobileNav = document.getElementById("mobileNav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.classList.toggle("is-open");
      mobileNav.setAttribute("aria-hidden", String(isOpen));
      document.body.style.overflow = isOpen ? "" : "hidden";
    });

    // Close on link click
    var mobileLinks = mobileNav.querySelectorAll("a");
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.classList.remove("is-open");
        mobileNav.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      });
    }
  }

  // --- Sticky mobile CTA ---
  var stickyCta = document.getElementById("stickyCta");
  var heroSection = document.getElementById("hero");

  if (stickyCta && heroSection) {
    var stickyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            stickyCta.classList.remove("is-visible");
          } else {
            stickyCta.classList.add("is-visible");
          }
        });
      },
      { threshold: 0 }
    );
    stickyObserver.observe(heroSection);
  }

  // --- Scroll reveal ---
  var revealElements = document.querySelectorAll(
    ".service-card, .feature, .testimonial-card, .area-tag, .contact-form-wrap, .contact-info"
  );

  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    for (var j = 0; j < revealElements.length; j++) {
      revealElements[j].classList.add("reveal");
    }

    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    for (var k = 0; k < revealElements.length; k++) {
      revealObserver.observe(revealElements[k]);
    }
  }

  // --- Smooth scroll for anchor links ---
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  for (var m = 0; m < anchorLinks.length; m++) {
    anchorLinks[m].addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      if (href === "#") return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Close mobile nav if open
        if (mobileNav && mobileNav.classList.contains("is-open")) {
          menuBtn.setAttribute("aria-expanded", "false");
          mobileNav.classList.remove("is-open");
          mobileNav.setAttribute("aria-hidden", "true");
          document.body.style.overflow = "";
        }
      }
    });
  }
})();
