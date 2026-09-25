/**
 * Vaultic site runtime — ~4 KB, no dependencies, no trackers.
 *
 * Everything here is progressive enhancement: the page is complete and
 * readable with this file blocked. It handles the sticky nav state, the mobile
 * menu, scroll reveals, the pointer spotlight on cards and the active section
 * marker.
 */
(function () {
  "use strict";

  /* The inline bootstrap in <head> added `js` and armed a timer that strips it
     again. Clearing the timer here is what says "the runtime arrived"; if this
     file never loads, the timer fires and every revealable element is shown. */
  if (window.__reveal) clearTimeout(window.__reveal);

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ── Sticky nav state ──────────────────────────────────────────────────── */

  var nav = document.querySelector("[data-nav]");
  if (nav) {
    var stuck = false;
    var onScroll = function () {
      var next = window.scrollY > 12;
      if (next !== stuck) {
        stuck = next;
        nav.classList.toggle("is-stuck", stuck);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ── Mobile menu ───────────────────────────────────────────────────────── */

  var toggle = document.querySelector("[data-nav-toggle]");
  var menu = document.querySelector("[data-nav-menu]");

  if (toggle && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", function () {
      setMenu(menu.hidden);
    });

    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && !menu.hidden) setMenu(false);
    });
  }

  /* ── Scroll reveal ─────────────────────────────────────────────────────── */

  var revealables = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window) || reduced.matches) {
    Array.prototype.forEach.call(revealables, function (el) {
      el.classList.add("is-in");
    });
  } else {
    var revealer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var delay = entry.target.getAttribute("data-reveal-delay");
          if (delay) entry.target.style.setProperty("--reveal-delay", delay + "ms");
          entry.target.classList.add("is-in");
          revealer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 }
    );

    Array.prototype.forEach.call(revealables, function (el) {
      revealer.observe(el);
    });
  }

  /* ── Pointer spotlight on cards ────────────────────────────────────────── */

  if (fine.matches && !reduced.matches) {
    Array.prototype.forEach.call(
      document.querySelectorAll("[data-spotlight]"),
      function (grid) {
        var frame = 0;

        grid.addEventListener(
          "pointermove",
          function (event) {
            if (frame) return;
            frame = requestAnimationFrame(function () {
              frame = 0;
              var card = event.target.closest(".card");
              if (!card) return;
              var box = card.getBoundingClientRect();
              card.style.setProperty("--mx", event.clientX - box.left + "px");
              card.style.setProperty("--my", event.clientY - box.top + "px");
            });
          },
          { passive: true }
        );
      }
    );
  }

  /* ── Active section in the nav ─────────────────────────────────────────── */

  var links = document.querySelectorAll('.nav__links a[href*="#"]');

  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    Array.prototype.forEach.call(links, function (link) {
      var id = link.getAttribute("href").split("#")[1];
      if (id) byId[id] = link;
    });

    var sections = Object.keys(byId)
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    if (sections.length) {
      /* Track what is on screen and mark only the first section in document
         order. Toggling per entry lights up several links at once on a tall
         window, which reads as a bug. */
      var visible = [];

      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var index = visible.indexOf(entry.target.id);
            if (entry.isIntersecting && index === -1) visible.push(entry.target.id);
            if (!entry.isIntersecting && index !== -1) visible.splice(index, 1);
          });

          var current = sections
            .map(function (section) {
              return section.id;
            })
            .filter(function (id) {
              return visible.indexOf(id) !== -1;
            })[0];

          Object.keys(byId).forEach(function (id) {
            byId[id].classList.toggle("is-active", id === current);
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      sections.forEach(function (section) {
        spy.observe(section);
      });
    }
  }

  /* ── Support address ───────────────────────────────────────────────────── */

  /* The address is baked into the markup at build time; this only keeps the
     mailto and the visible text in step if one of them is ever edited alone. */
  var mailLink = document.querySelector("[data-support-email]");
  if (mailLink) {
    var address = (mailLink.getAttribute("href") || "").replace("mailto:", "");
    if (address) {
      Array.prototype.forEach.call(
        document.querySelectorAll("[data-support-email]"),
        function (el) {
          el.setAttribute("href", "mailto:" + address);
        }
      );
    }
  }
})();
