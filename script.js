/* ============================================================
   Aghiad | أغيد — ملف الأعمال الفاخر (النسخة الثانية)
   التفاعلات: القائمة، التمرير، الظهور، العدّاد، النموذج
   ============================================================ */

(function () {
  "use strict";

  /* ---------- سنة الفوتر التلقائية ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------- الهيدر عند التمرير ---------- */
  var header = document.getElementById("siteHeader");
  var toTop = document.getElementById("toTop");

  function onScroll() {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }
    if (toTop) {
      toTop.classList.toggle("show", window.scrollY > 500);
    }
    updateActiveLink();
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- زر العودة للأعلى ---------- */
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- قائمة الجوال ---------- */
  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");

  function closeMenu() {
    if (mainNav) mainNav.classList.remove("open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (event) {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  /* ---------- تمييز الرابط النشط حسب القسم الظاهر ---------- */
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = ["home", "about", "projects", "process", "faq", "contact"]
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function updateActiveLink() {
    if (!sections.length || !navLinks.length) return;
    var current = sections[0].id;
    var offset = 140;

    sections.forEach(function (section) {
      if (window.scrollY + offset >= section.offsetTop) {
        current = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
  }

  /* ---------- ظهور العناصر عند التمرير ---------- */
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  /* ---------- عدّاد الأرقام ---------- */
  var counters = document.querySelectorAll(".counter");

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var duration = 1200;
    var start = null;

    function step(timestamp) {
      if (!start) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.round(target * progress);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  } else {
    counters.forEach(function (counter) {
      counter.textContent = counter.getAttribute("data-target");
    });
  }

  /* ---------- نموذج التواصل ---------- */
  var form = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = document.getElementById("senderName");
      var messageInput = document.getElementById("senderMessage");
      var name = nameInput ? nameInput.value.trim() : "";
      var message = messageInput ? messageInput.value.trim() : "";

      if (!name || !message) {
        if (formNote) {
          formNote.textContent = "فضلاً اكتب الاسم والرسالة قبل الإرسال.";
          formNote.classList.add("error");
        }
        return;
      }

      if (formNote) {
        formNote.textContent = "شكراً لك يا " + name + "! تم استلام رسالتك بنجاح.";
        formNote.classList.remove("error");
      }

      form.reset();
    });
  }

  /* ---------- تهيئة أولية ---------- */
  onScroll();
})();