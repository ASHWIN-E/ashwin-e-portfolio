/* ============================================================
   script.js — Ashwin E Portfolio
   Vanilla JavaScript only. Beginner-friendly, section by section.
   Everything runs after the page loads (script tag is at the
   end of <body>, so all elements above it already exist).
   ============================================================ */

"use strict";

/* ---------- Small helper: show a toast message ---------- */
var toastTimer = null;
function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.hidden = true; }, 4200);
}

/* ============================================================
   1. DARK / LIGHT MODE TOGGLE
   Stores the choice in localStorage so it is remembered.
   ============================================================ */
(function initTheme() {
  var toggleBtn = document.getElementById("theme-toggle");
  var savedTheme = null;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (e) { /* file:// may block it — fine */ }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.setAttribute("data-theme", "light");
      toggleBtn.innerHTML = "&#9790;";           /* moon symbol */
      toggleBtn.setAttribute("aria-label", "Switch to dark mode");
    } else {
      document.documentElement.removeAttribute("data-theme");
      toggleBtn.innerHTML = "&#9728;";           /* sun symbol */
      toggleBtn.setAttribute("aria-label", "Switch to light mode");
    }
  }
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", function () {
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var next = isLight ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch (e) { /* ignore */ }
    showToast(next === "light" ? "Light mode on." : "Dark mode on.");
  });
})();

/* ============================================================
   2. MOBILE HAMBURGER MENU
   ============================================================ */
(function initMobileMenu() {
  var hamburger = document.getElementById("hamburger");
  var navLinks = document.getElementById("nav-links");

  function closeMenu() {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open menu");
  }

  hamburger.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  /* Close the menu after tapping a link (mobile UX) */
  var links = navLinks.querySelectorAll("a");
  links.forEach(function (link) { link.addEventListener("click", closeMenu); });

  /* Close if the window grows to desktop size */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) closeMenu();
  });
})();

/* ============================================================
   3. HEADER SHADOW + BACK-TO-TOP BUTTON (on scroll)
   ============================================================ */
(function initScrollEffects() {
  var header = document.getElementById("site-header");
  var backToTopBtn = document.getElementById("back-to-top");

  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    header.classList.toggle("scrolled", y > 10);
    backToTopBtn.classList.toggle("show", y > 500);
  }, { passive: true });

  backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* ============================================================
   4. SCROLL-REVEAL ANIMATIONS
   Elements with class "reveal" fade/slide in when visible.
   Also triggers the skill progress bars (.reveal.visible ...).
   ============================================================ */
(function initReveal() {
  var elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); /* animate only once */
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(function (el) { observer.observe(el); });
})();

/* ============================================================
   5. ACTIVE NAVIGATION HIGHLIGHTING
   Highlights the nav link for the section currently on screen.
   ============================================================ */
(function initActiveNav() {
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        navLinks.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  sections.forEach(function (section) { observer.observe(section); });
})();

/* ============================================================
   6. TYPING ANIMATION IN THE HERO
   Types a phrase, pauses, deletes it, then types the next one.
   ★ EDIT: change the phrases array to match yourself.
   ============================================================ */
(function initTyping() {
  var phrases = [
    "BCA 1st-Year Student",
    "Aspiring Programmer",
    "Learning HTML, CSS & JavaScript",
    "Future Software Developer"
  ];
  var target = document.getElementById("typed-text");
  var phraseIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function tick() {
    var current = phrases[phraseIndex];
    if (!deleting) {
      charIndex++;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) { deleting = true; return setTimeout(tick, 1600); }
      return setTimeout(tick, 75);
    } else {
      charIndex--;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        return setTimeout(tick, 350);
      }
      return setTimeout(tick, 40);
    }
  }
  tick();
})();

/* ============================================================
   7. ACHIEVEMENTS FILTER
   Clicking a pill shows only cards of that category.
   ============================================================ */
(function initAchievementFilter() {
  var buttons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll(".achievement-card");
  var emptyNote = document.getElementById("achievements-empty");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      var filter = btn.getAttribute("data-filter");
      var visibleCount = 0;
      cards.forEach(function (card) {
        var show = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("hidden-by-filter", !show);
        if (show) visibleCount++;
      });
      emptyNote.hidden = visibleCount !== 0;
    });
  });

  /* Placeholder "View proof" links explain themselves instead of
     jumping around the page. Replace the href in index.html when
     you have a real certificate/proof link. */
  document.querySelectorAll("[data-proof-link]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (link.getAttribute("href") === "#achievements") {
        event.preventDefault();
        showToast("Placeholder link — replace the href in index.html with your real certificate/proof URL when you earn it.");
      }
    });
  });
})();

/* ============================================================
   8. CERTIFICATE PREVIEW MODAL
   "View Certificate" buttons open one shared popup.
   ============================================================ */
(function initCertModal() {
  var overlay = document.getElementById("modal-overlay");
  var titleEl = document.getElementById("modal-title");
  var bodyEl = document.getElementById("modal-body");
  var closeBtn = document.getElementById("modal-close");

  function openModal(title, body) {
    titleEl.textContent = title;
    bodyEl.textContent = body;
    overlay.hidden = false;
    closeBtn.focus();
  }
  function closeModal() { overlay.hidden = true; }

  document.querySelectorAll(".cert-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(btn.getAttribute("data-title") || "Certificate",
                btn.getAttribute("data-body") || "");
    });
  });

  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) closeModal(); /* click outside the box */
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });
})();

/* ============================================================
   9. PROJECT "LIVE DEMO" PLACEHOLDER BUTTONS
   Projects not built yet explain themselves honestly.
   When a project is finished, replace the <button> with an
   <a class="btn btn-small btn-outline" href="YOUR-DEMO-URL">.
   ============================================================ */
document.querySelectorAll(".demo-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    showToast("Demo coming soon — this project is still in progress. The GitHub button will host the code once it is built.");
  });
});

/* ============================================================
   10. DOWNLOAD RESUME BUTTON
   Builds a simple text resume in the browser and downloads it.
   ★ EDIT: replace the lines below with your own details, or
   delete this block and link the button to a real PDF file.
   ============================================================ */
(function initResumeDownload() {
  var btn = document.getElementById("download-resume");
  btn.addEventListener("click", function () {
    var lines = [
      "ASHWIN E",
      "BCA 1st-Year Student (Work Integrated) — Jain University",
      "",
      "ABOUT",
      "Enthusiastic BCA student passionate about programming, technology,",
      "problem-solving, and building creative digital solutions.",
      "",
      "SKILLS (IN PROGRESS)",
      "- Programming: C, Python, Java (basic), JavaScript (basic)",
      "- Web: HTML, CSS, JavaScript",
      "- CS Fundamentals: DSA, OOP, DBMS, Networks, Operating Systems (learning)",
      "- Tools: Git & GitHub, VS Code, MySQL, Linux basics",
      "",
      "PROJECTS",
      "- Personal Portfolio Website (HTML, CSS, JavaScript) — this site",
      "- More mini-projects in progress (calculator, to-do app, Python projects)",
      "",
      "EDUCATION",
      "- Bachelor of Computer Applications (BCA), First Year — Jain University",
      "- Expected graduation: [Add your year]",
      "",
      "NOTE: Replace this generated text with your own resume (PDF recommended).",
      "Edit the lines in script.js (section 10)."
    ].join("\n");

    var blob = new Blob([lines], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "Ashwin_E_Resume.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Resume downloaded. (Tip: replace the generated text with your own PDF later.)");
  });
})();

/* ============================================================
   11. CONTACT FORM VALIDATION
   No backend is connected, so nothing is "sent" to a server.
   After validation passes, we build a mailto: link the visitor
   can open in their own email app. This is honest and works
   fully offline.
   ============================================================ */
(function initContactForm() {
  var form = document.getElementById("contact-form");
  var successBox = document.getElementById("form-success");
  var mailtoLink = document.getElementById("mailto-link");

  function setError(inputId, message) {
    var input = document.getElementById(inputId);
    var errorEl = document.querySelector('[data-error-for="' + inputId + '"]');
    errorEl.textContent = message || "";
    input.classList.toggle("field-error", Boolean(message));
    return !message;
  }

  function validate() {
    var name = document.getElementById("field-name").value.trim();
    var email = document.getElementById("field-email").value.trim();
    var subject = document.getElementById("field-subject").value.trim();
    var message = document.getElementById("field-message").value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var ok = true;

    ok = setError("field-name", name.length < 2 ? "Please enter your name (at least 2 characters)." : "") && ok;
    ok = setError("field-email", !emailPattern.test(email) ? "Please enter a valid email address." : "") && ok;
    ok = setError("field-subject", subject.length < 3 ? "Please enter a subject (at least 3 characters)." : "") && ok;
    ok = setError("field-message", message.length < 10 ? "Please write a message of at least 10 characters." : "") && ok;
    return { ok: ok, name: name, email: email, subject: subject, message: message };
  }

  /* Clear an error as soon as the user starts fixing the field */
  ["field-name", "field-email", "field-subject", "field-message"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () { setError(id, ""); });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var result = validate();
    if (!result.ok) {
      successBox.hidden = true;
      showToast("Please fix the highlighted fields and try again.");
      return;
    }
    /* Build a mailto link to YOUR email (★ replace in index.html too) */
    var to = "ashwin.e@example.com";
    var body = "Hi Ashwin,\n\n" + result.message + "\n\n— " + result.name + " (" + result.email + ")";
    mailtoLink.href = "mailto:" + to +
      "?subject=" + encodeURIComponent(result.subject) +
      "&body=" + encodeURIComponent(body);
    successBox.hidden = false;
    showToast("Message checked. Use the button below to send it from your email app.");
  });
})();

/* ---------- Footer year (auto-updates) ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ============================================================
   12. ROCKET CURSOR WITH FIRE TRAIL
   A small rocket follows your mouse, rotates to face the
   direction you move, and leaves flickering fire particles
   behind its tail. Desktop (fine pointer) only — phones/tablets
   and reduced-motion users keep the normal cursor.
   How it works:
   - mousemove records where the mouse is and how fast it moves
   - a requestAnimationFrame loop eases the rocket toward the
     mouse and spawns a fire particle at its tail while moving
   ============================================================ */
(function initRocketCursor() {
  if (!window.matchMedia("(pointer: fine)").matches) return;            /* no mouse = no rocket */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var rocket = document.getElementById("rocket-cursor");
  var trail = document.getElementById("rocket-trail");
  if (!rocket || !trail) return;

  document.body.classList.add("rocket-active"); /* hides native cursor (CSS) */

  var mouseX = -100, mouseY = -100;       /* real mouse position */
  var rocketX = -100, rocketY = -100;     /* rocket position (eased toward mouse) */
  var lastMouseX = null, lastMouseY = null;
  var speed = 0;                          /* how fast the mouse last moved */
  var currentAngle = 45, targetAngle = 45; /* rocket faces up; 45° = up-right to start */
  var lastSpawnX = 0, lastSpawnY = 0, lastSpawnTime = 0;

  /* Record mouse position + movement direction */
  window.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    rocket.classList.add("visible");
    if (lastMouseX !== null) {
      var dx = mouseX - lastMouseX;
      var dy = mouseY - lastMouseY;
      var dist = Math.hypot(dx, dy);
      if (dist > 1) {
        speed = dist;
        /* SVG rocket points up (0°). +90° makes it face the movement direction. */
        targetAngle = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      }
    }
    lastMouseX = mouseX;
    lastMouseY = mouseY;
  }, { passive: true });

  /* Create one small fire particle at (x, y) that fades away */
  function spawnParticle(x, y) {
    if (trail.childElementCount > 70) trail.firstChild.remove(); /* cap for performance */
    var p = document.createElement("span");
    p.className = "trail-particle";
    var size = 5 + Math.random() * 8; /* random size 5–13px */
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.setProperty("--dx", (Math.random() * 24 - 12) + "px"); /* random drift */
    p.style.setProperty("--dy", (Math.random() * 24 - 12) + "px");
    p.addEventListener("animationend", function () { p.remove(); });
    trail.appendChild(p);
  }

  /* Shortest way to turn from one angle to another (avoids spinning the long way) */
  function shortestTurn(from, to) {
    var diff = (to - from) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff;
  }

  /* Animation loop: ease rocket to mouse, rotate smoothly, emit fire */
  function animate() {
    rocketX += (mouseX - rocketX) * 0.4;
    rocketY += (mouseY - rocketY) * 0.4;
    currentAngle += shortestTurn(currentAngle, targetAngle) * 0.18;
    rocket.style.transform = "translate(" + rocketX + "px," + rocketY + "px) rotate(" + currentAngle + "deg)";

    /* Tail position = rocket centre minus nose direction × 16px.
       Nose direction for angle a (0° = up): (sin a, -cos a). */
    var rad = currentAngle * Math.PI / 180;
    var tailX = rocketX - Math.sin(rad) * 16;
    var tailY = rocketY + Math.cos(rad) * 16;

    var now = performance.now();
    var distFromSpawn = Math.hypot(rocketX - lastSpawnX, rocketY - lastSpawnY);
    if (speed > 2 && distFromSpawn > 7 && now - lastSpawnTime > 24) {
      spawnParticle(tailX, tailY);
      if (speed > 16) spawnParticle(tailX + (Math.random() * 8 - 4), tailY + (Math.random() * 8 - 4));
      lastSpawnX = rocketX;
      lastSpawnY = rocketY;
      lastSpawnTime = now;
    }

    rocket.classList.toggle("speeding", speed > 14); /* bigger flame when moving fast */
    speed *= 0.82; /* flame shrinks again as the mouse slows down */
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  /* Grow over links/buttons; hand the normal cursor back inside form fields */
  document.addEventListener("mouseover", function (event) {
    var target = event.target;
    var inField = target.closest && target.closest("input, textarea, select");
    document.body.classList.toggle("show-native-cursor", Boolean(inField));
    rocket.classList.toggle("native-hidden", Boolean(inField));
    var interactive = target.closest && target.closest("a, button, .filter-btn");
    rocket.classList.toggle("is-hover", Boolean(interactive) && !inField);
  });

  /* Hide the rocket when the mouse leaves the window */
  document.documentElement.addEventListener("mouseleave", function () {
    rocket.classList.remove("visible");
  });
})();

/* ============================================================
   13. SMOOTH SCROLLING (eased anchors + wheel inertia)
   Makes scrolling feel different and smoother:
   1. Nav/anchor clicks glide with an ease curve (distance-based
      duration) instead of the browser's built-in smooth scroll.
   2. Mouse-wheel scrolling gets gentle inertia — the page eases
      toward your wheel target instead of jumping instantly.
      (Touch scrolling is left native; form fields, the modal and
      the mobile menu also keep native scrolling.)
   3. A progress bar at the top + subtle hero parallax on scroll.
   Skipped entirely for reduced-motion users.
   ============================================================ */
(function initSmoothScrolling() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js-smooth"); /* JS easing takes over (CSS) */

  var HEADER_OFFSET = 84; /* matches scroll-padding-top in style.css */
  var progressBar = document.getElementById("scroll-progress");
  var heroBg = document.querySelector(".hero-bg");
  var wheelTarget = window.scrollY;
  var wheelRunning = false;
  var tweenId = 0;            /* increment to cancel a running anchor animation */
  var lastProgrammaticY = -1; /* last scroll position set by this script */

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }
  function clampY(y) { return Math.min(Math.max(y, 0), maxScroll()); }
  function jumpScroll(y) {
    lastProgrammaticY = y;
    window.scrollTo({ top: y, behavior: "instant" });
  }
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  /* --- 1. Eased anchor scrolling --- */
  function animateScrollTo(targetY) {
    var startY = window.scrollY;
    var dist = Math.abs(targetY - startY);
    if (dist < 2) return;
    var duration = Math.min(1500, Math.max(650, 650 + dist * 0.35));
    var myTween = ++tweenId;
    var startTime = performance.now();
    function step(now) {
      if (myTween !== tweenId) return; /* cancelled by wheel/touch/key */
      var t = Math.min(1, (now - startTime) / duration);
      var y = startY + (targetY - startY) * easeInOutCubic(t);
      jumpScroll(y);
      wheelTarget = targetY;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href").slice(1);
      var targetY = 0;
      if (id) {
        var section = document.getElementById(id);
        if (!section) return; /* let the browser handle it */
        targetY = clampY(section.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
      }
      event.preventDefault();
      if (id) window.history.pushState(null, "", "#" + id);
      animateScrollTo(targetY);
    });
  });

  /* --- 2. Wheel inertia (fine-pointer devices only) --- */
  function wheelStep() {
    var diff = wheelTarget - window.scrollY;
    if (Math.abs(diff) < 1) {
      jumpScroll(wheelTarget);
      wheelRunning = false;
      return;
    }
    jumpScroll(window.scrollY + diff * 0.16); /* ease 16% of the way each frame */
    requestAnimationFrame(wheelStep);
  }

  if (window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("wheel", function (event) {
      if (event.ctrlKey) return; /* pinch-zoom: leave native */
      var target = event.target;
      var exempt = target.closest && target.closest("textarea, select, input, .modal, .nav-links");
      if (exempt) return; /* fields/popups scroll natively */
      var delta = event.deltaY;
      if (event.deltaMode === 1) delta *= 33;               /* lines -> px */
      else if (event.deltaMode === 2) delta *= window.innerHeight; /* pages -> px */
      if (!delta) return;
      event.preventDefault();
      tweenId++; /* wheel input cancels any anchor animation */
      if (!wheelRunning) wheelTarget = window.scrollY;
      wheelTarget = clampY(wheelTarget + delta);
      if (!wheelRunning) {
        wheelRunning = true;
        requestAnimationFrame(wheelStep);
      }
    }, { passive: false });
  }

  /* Cancel animations when the user takes over (touch or keyboard) */
  window.addEventListener("touchstart", function () { tweenId++; }, { passive: true });
  window.addEventListener("keydown", function (event) {
    var keys = ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "];
    var target = event.target;
    var inField = target.closest && target.closest("input, textarea, select");
    if (!inField && keys.indexOf(event.key) !== -1) tweenId++;
  });

  /* --- 3. Progress bar + hero parallax (updated on every scroll) --- */
  function onScroll() {
    var y = window.scrollY;
    /* If the scroll did not come from this script (keyboard, scrollbar
       drag), resync the wheel target so inertia continues from here. */
    if (Math.abs(y - lastProgrammaticY) > 2) wheelTarget = y;

    var limit = maxScroll();
    var pct = limit > 0 ? y / limit : 0;
    if (progressBar) progressBar.style.transform = "scaleX(" + pct + ")";

    /* Hero background drifts slower than the page for depth */
    if (heroBg && y < window.innerHeight) {
      heroBg.style.transform = "translateY(" + (y * 0.25) + "px)";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* ============================================================
   14. 3D DOUBLE-DOOR INTRO
   Two fiery doors stand at the centre of a dark futuristic
   screen showing "WELCOME TO MY WORLD" and ASHWIN E.
   Clicking "ENTER MY WORLD" (or a door) opens both doors
   outward in 3D (CSS rotateY, 1.8s), light bursts through,
   and the scene zooms forward like a camera moving through
   the doorway into the portfolio behind.
   - Scrolling is locked while the doors are closed.
   - "Skip intro" fades straight through.
   - Reduced-motion users never see the door.
   - If JS is disabled, a <noscript> style hides the overlay.
   TIMING NOTE: delays below match the CSS transitions
   (door swing 1.8s; fade/zoom starts at 1050ms, lasts 0.8s).
   ============================================================ */
(function initDoorIntro() {
  var overlay = document.getElementById("door-overlay");
  if (!overlay) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    overlay.remove(); /* straight to the portfolio */
    return;
  }

  var enterBtn = document.getElementById("door-enter-btn");
  var skipBtn = document.getElementById("door-skip-btn");
  var panels = [
    document.getElementById("door-panel-left"),
    document.getElementById("door-panel-right")
  ];
  var opened = false;

  document.body.classList.add("door-locked"); /* prevent scrolling behind the doors */
  if (enterBtn) enterBtn.focus({ preventScroll: true });

  function removeOverlay(delay) {
    setTimeout(function () { overlay.remove(); }, delay);
  }

  /* Cinematic opening: doors swing out, then camera zooms through */
  function openDoors() {
    if (opened) return;
    opened = true;
    overlay.classList.add("opening"); /* doors swing outward (1.8s in CSS) */
    setTimeout(function () {
      overlay.classList.add("open"); /* scene zooms + fades (0.8s in CSS) */
      document.body.classList.remove("door-locked");
    }, 1050);
    removeOverlay(1950);
  }

  /* Skip: fade straight through without the swing */
  function skipIntro() {
    if (opened) return;
    opened = true;
    overlay.classList.add("open");
    document.body.classList.remove("door-locked");
    removeOverlay(850);
  }

  if (enterBtn) enterBtn.addEventListener("click", openDoors);
  if (skipBtn) skipBtn.addEventListener("click", skipIntro);
  panels.forEach(function (panel) {
    if (!panel) return;
    panel.addEventListener("click", openDoors);
    panel.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDoors();
      }
    });
  });
})();
