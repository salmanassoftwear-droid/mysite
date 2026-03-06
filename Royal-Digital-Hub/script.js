document.addEventListener("DOMContentLoaded", async () => {
  /* ================= LOAD HEADER & FOOTER ================= */
  async function loadHTML(id, file) {
    const el = document.getElementById(id);
    if (!el) return;

    const res = await fetch(file);
    el.innerHTML = await res.text();
  }

  await loadHTML("siteHeader", "header.html");
  await loadHTML("siteFooter", "footer.html");
  await loadHTML("siteTestimonials", "testimonials.html");
  
  /* ================= FOOTER YEAR (AUTO) ================= */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ================= MOBILE NAV TOGGLE ================= */
  initNavbar();

  /* ================= FADE-IN ON SCROLL ================= */
  initReveal();

  /* ================= TESTIMONIAL SLIDER ================= */
  initTestimonials();
});


/* ================= NAVBAR FUNCTION ================= */
function initNavbar() {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("navMenu");

  if (!navToggle || !navMenu) return;

  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
  });

  // close menu when click link
  navMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navMenu.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  // close menu when click outside
  document.addEventListener("click", (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      navMenu.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}
// Mobile dropdown toggle (one level)
document.querySelectorAll(".has-dropdown > .drop-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (window.innerWidth > 992) return; // desktop uses hover
    e.preventDefault();

    const li = link.closest(".has-dropdown");
    li.classList.toggle("open");

    // close other dropdowns
    document.querySelectorAll(".has-dropdown").forEach((item) => {
      if (item !== li) item.classList.remove("open");
    });
  });
});

/* ================= REVEAL FUNCTION ================= */
function initReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.88;

    revealEls.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < triggerBottom) el.classList.add("show");
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
}


/* ================= TESTIMONIALS FUNCTION ================= */
function initTestimonials() {
  const rdhTrack = document.getElementById("rdhTrack");
  const rdhDots = document.getElementById("rdhDots");
  const rdhPrev = document.querySelector(".rdh-t-nav.prev");
  const rdhNext = document.querySelector(".rdh-t-nav.next");
  const rdhSlider = document.querySelector(".rdh-t-slider");

  // if testimonials not on page, skip safely
  if (!rdhTrack || !rdhDots || !rdhSlider) return;

  const REVIEWS = [
    { name: "Ayaan Khan", time: "2 months ago", rating: 5, text: "Very professional team. My website looks premium and loads fast." },
    { name: "Priya Sharma", time: "3 months ago", rating: 5, text: "Great communication and on-time delivery. Highly recommended." },
    { name: "Rahul Verma", time: "4 months ago", rating: 5, text: "SEO work is excellent. We started getting quality leads quickly." },
    { name: "Neha Patel", time: "5 months ago", rating: 5, text: "Creative designs and clean branding. Loved the output." },
    { name: "Imran Ali", time: "6 months ago", rating: 5, text: "Fast support and good guidance. The whole process was smooth." },
    { name: "Sana Mirza", time: "6 months ago", rating: 5, text: "Best digital marketing services. Ads performance improved." },
    { name: "Arjun Reddy", time: "7 months ago", rating: 5, text: "They built a modern responsive site. Great UI and speed." },
    { name: "Meera Joshi", time: "8 months ago", rating: 5, text: "Brand creatives are premium. Perfect for my business." },
    { name: "Naveen Kumar", time: "9 months ago", rating: 5, text: "Printing quality is top-notch and affordable." },
    { name: "Fatima Noor", time: "10 months ago", rating: 5, text: "Professional work and fast delivery. Strongly recommended." },
    { name: "Suresh Naik", time: "10 months ago", rating: 5, text: "Website + SEO both handled well. Good results." },
    { name: "Ritika Singh", time: "11 months ago", rating: 5, text: "Very supportive team. They fixed issues quickly." },
    { name: "Abdul Jasim", time: "11 months ago", rating: 5, text: "Best quality service. Clean work and timely updates." },
    { name: "Md Haroon", time: "12 months ago", rating: 5, text: "Best services. My business got more visibility online." },
    { name: "Abrialam", time: "12 months ago", rating: 5, text: "Best graphic design service. Professional and creative." }
  ];

  const stars = (n) => "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);

  function cardHTML(r) {
    const initial = (r.name || "U").trim().charAt(0).toUpperCase();
    return `
      <article class="rdh-card">
        <div class="rdh-card-top">
          <div class="rdh-user">
            <div class="rdh-avatar">${initial}</div>
            <div>
              <div class="rdh-name">${r.name}</div>
              <div class="rdh-time">${r.time}</div>
            </div>
          </div>
          <div class="rdh-gicon" aria-hidden="true"></div>
        </div>

        <div class="rdh-stars" aria-label="${r.rating} star rating">${stars(r.rating)}</div>
        <div class="rdh-text">${r.text}</div>

        <div class="rdh-foot">
          <span class="rdh-dotg"></span>
          <span>Posted on Google</span>
        </div>
      </article>
    `;
  }

  rdhTrack.innerHTML = REVIEWS.map(cardHTML).join("");

  let index = 0;
  let perView = 3;
  let timer = null;
  let hovering = false;

  function calcPerView() {
    const w = window.innerWidth;
    if (w <= 600) return 1;
    if (w <= 992) return 2;
    return 3;
  }

  function maxIndex() {
    return Math.max(0, REVIEWS.length - perView);
  }

  function buildDots() {
    const total = maxIndex() + 1;
    rdhDots.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const b = document.createElement("button");
      b.className = "rdh-t-dot" + (i === index ? " active" : "");
      b.addEventListener("click", () => {
        index = i;
        move();
      });
      rdhDots.appendChild(b);
    }
  }

  function move() {
    perView = calcPerView();
    if (index > maxIndex()) index = maxIndex();

    const gap = 22; // must match CSS gap
    const card = rdhTrack.querySelector(".rdh-card");
    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const offset = index * (cardWidth + gap);

    rdhTrack.style.transform = `translateX(${-offset}px)`;
    buildDots();
  }

  function next() {
    index = index >= maxIndex() ? 0 : index + 1;
    move();
  }

  function prev() {
    index = index <= 0 ? maxIndex() : index - 1;
    move();
  }

  rdhNext?.addEventListener("click", next);
  rdhPrev?.addEventListener("click", prev);

  function start() {
    stop();
    timer = setInterval(() => {
      if (!hovering) next();
    }, 3000);
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  rdhSlider.addEventListener("mouseenter", () => (hovering = true));
  rdhSlider.addEventListener("mouseleave", () => (hovering = false));

  window.addEventListener("resize", move);

  requestAnimationFrame(() => {
    move();
    start();
  });
}