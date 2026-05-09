import { supabase } from "./supabase";

const courses = [
  {
    number: "01",
    name: "Crypto Fundamentals",
    tagline: "Everything you need to go from zero to confident.",
    includes: [
      "How blockchain works",
      "Bitcoin vs altcoins explained",
      "How to read a crypto market",
    ],
    price: "$49",
  },
  {
    number: "02",
    name: "Reading the Market",
    tagline: "Learn to interpret price action without the noise.",
    includes: [
      "Candlestick patterns & volume",
      "Support, resistance & trend lines",
      "When to buy, hold, or exit",
    ],
    price: "$79",
  },
  {
    number: "03",
    name: "Portfolio Strategy",
    tagline: "Build a portfolio designed to survive volatility.",
    includes: [
      "Allocation frameworks for crypto",
      "Risk management principles",
      "Rebalancing and position sizing",
    ],
    price: "$79",
  },
  {
    number: "04",
    name: "DeFi & Beyond",
    tagline: "Understand the next layer of crypto before everyone else does.",
    includes: [
      "How DeFi protocols work",
      "Yield, liquidity, and risk",
      "Wallets, bridges, and staying safe",
    ],
    price: "$99",
  },
];

export function renderAppShell(rootElement, currentPath) {
  rootElement.innerHTML = `
    <div class="app-shell">
      <nav class="site-nav">
        <div class="nav-inner">
          <a class="brand" href="/dashboard" data-route>CompareCrypto.ai</a>
          <div class="nav-links">
            <a href="/dashboard" data-route class="${currentPath === "/dashboard" || currentPath === "/" ? "active" : ""}">Dashboard</a>
            <a href="/watchlist" data-route class="${currentPath === "/watchlist" ? "active" : ""}">Watchlist</a>
          </div>
        </div>
      </nav>
      <main id="page-content" class="page-content"></main>
    </div>
  `;
}

export function renderDashboardPage(container) {
  container.innerHTML = `
    <section class="placeholder-page">
      <h1>Dashboard</h1>
      <p>Track crypto intelligence signals and compare assets in real time.</p>
    </section>
  `;
}

export function renderWatchlistPage(container) {
  container.innerHTML = `
    <section class="placeholder-page">
      <h1>Watchlist</h1>
      <p>Create and monitor focused watchlists across high-conviction assets.</p>
    </section>
  `;
}

export function renderLearnPage(container) {
  const courseCards = courses
    .map(
      (course) => `
        <article class="course-card">
          <span class="course-number">${course.number}</span>
          <h3>${course.name}</h3>
          <p class="course-tagline">${course.tagline}</p>
          <h4>What's included</h4>
          <ul>
            ${course.includes.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <div class="course-card-footer">
            <span class="course-price">${course.price}</span>
            <button class="btn btn-primary enroll-trigger" data-course="${course.name}" type="button">Enroll Now</button>
          </div>
        </article>
      `,
    )
    .join("");

  container.innerHTML = `
    <div class="learn-page">
      <section class="learn-hero">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="hero-content">
          <h1>Master Crypto. Build Real Conviction.</h1>
          <p>Structured courses for investors who want to understand the market — not just follow it.</p>
          <div class="hero-trust-badges">
            <span>4 Courses Available</span>
            <span>Lifetime Access</span>
          </div>
        </div>
      </section>

      <section class="learn-section">
        <div class="section-heading">
          <h2>Course Catalog</h2>
        </div>
        <div id="course-grid" class="course-grid">
          ${courseCards}
        </div>
      </section>

      <section class="learn-section">
        <div class="section-heading">
          <h2>How It Works</h2>
        </div>
        <div class="how-it-works">
          <article class="step-card">
            <span>01 Purchase</span>
            <p>Choose your course and complete checkout securely via Stripe.</p>
          </article>
          <article class="step-card">
            <span>02 Access</span>
            <p>Get instant lifetime access to all course materials.</p>
          </article>
          <article class="step-card">
            <span>03 Learn</span>
            <p>Work through structured lessons at your own pace.</p>
          </article>
        </div>
      </section>

      <section class="learn-section instructor">
        <div class="section-heading">
          <h2>Built by a crypto investor, for crypto investors.</h2>
        </div>
        <div class="instructor-content">
          <div class="avatar">CC</div>
          <p>These courses were built from years of navigating real markets — not theory. Every lesson is designed to give you practical frameworks you can apply immediately.</p>
        </div>
      </section>

      <section class="learn-section">
        <div class="section-heading">
          <h2>FAQ</h2>
        </div>
        <div class="faq-list">
          <article class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              Do I get lifetime access?
            </button>
            <div class="faq-answer" hidden>
              Yes. Once you purchase a course, you have permanent access including all future updates.
            </div>
          </article>
          <article class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              What if I'm a complete beginner?
            </button>
            <div class="faq-answer" hidden>
              Crypto Fundamentals is built specifically for beginners. No prior knowledge needed.
            </div>
          </article>
          <article class="faq-item">
            <button type="button" class="faq-question" aria-expanded="false">
              Is there a bundle option?
            </button>
            <div class="faq-answer" hidden>
              A full bundle at a discounted rate is coming soon. Drop your email on any course to be notified.
            </div>
          </article>
        </div>
      </section>

      <section class="learn-footer-cta">
        <h2>Ready to invest in your knowledge?</h2>
        <p>Join hundreds of investors learning to navigate crypto with confidence.</p>
        <button id="browse-courses-btn" class="btn btn-primary" type="button">Browse Courses</button>
      </section>
    </div>

    <div id="waitlist-modal" class="waitlist-modal" role="dialog" aria-modal="true" aria-labelledby="waitlist-title" hidden>
      <div class="waitlist-backdrop" data-close-modal></div>
      <div class="waitlist-panel">
        <button class="modal-close" type="button" aria-label="Close" data-close-modal>×</button>
        <h3 id="waitlist-title">Payment coming soon — drop your email to be notified</h3>
        <p id="waitlist-course-name" class="modal-course-name"></p>
        <form id="waitlist-form" class="waitlist-form">
          <label for="waitlist-email">Email</label>
          <input id="waitlist-email" type="email" name="email" required placeholder="you@example.com" />
          <button type="submit" class="btn btn-primary">Submit</button>
          <p id="waitlist-feedback" class="waitlist-feedback" aria-live="polite"></p>
        </form>
      </div>
    </div>
  `;

  const waitlistModal = container.querySelector("#waitlist-modal");
  const waitlistForm = container.querySelector("#waitlist-form");
  const waitlistFeedback = container.querySelector("#waitlist-feedback");
  const waitlistCourseName = container.querySelector("#waitlist-course-name");
  const waitlistEmailInput = container.querySelector("#waitlist-email");
  const browseCoursesButton = container.querySelector("#browse-courses-btn");
  const faqButtons = container.querySelectorAll(".faq-question");

  let selectedCourse = "";

  const closeModal = () => {
    waitlistModal.hidden = true;
    waitlistForm.reset();
    waitlistFeedback.textContent = "";
    waitlistFeedback.classList.remove("success", "error");
  };

  const openModal = (courseName) => {
    selectedCourse = courseName;
    waitlistCourseName.textContent = `Course selected: ${courseName}`;
    waitlistFeedback.textContent = "";
    waitlistFeedback.classList.remove("success", "error");
    waitlistModal.hidden = false;
    waitlistEmailInput.focus();
  };

  container.querySelectorAll(".enroll-trigger").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.course || ""));
  });

  container.querySelectorAll("[data-close-modal]").forEach((target) => {
    target.addEventListener("click", closeModal);
  });

  waitlistForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    waitlistFeedback.textContent = "";
    waitlistFeedback.classList.remove("success", "error");

    const email = waitlistEmailInput.value.trim();
    if (!email) {
      waitlistFeedback.textContent = "Please enter a valid email.";
      waitlistFeedback.classList.add("error");
      return;
    }

    if (!supabase) {
      waitlistFeedback.textContent = "Supabase configuration missing. Add your project keys to submit.";
      waitlistFeedback.classList.add("error");
      return;
    }

    const { error } = await supabase.from("course_waitlist").insert({
      email,
      course_name: selectedCourse,
      created_at: new Date().toISOString(),
    });

    if (error) {
      waitlistFeedback.textContent = "Unable to submit right now. Please try again.";
      waitlistFeedback.classList.add("error");
      return;
    }

    waitlistFeedback.textContent = "You are on the waitlist. We will notify you as soon as checkout is live.";
    waitlistFeedback.classList.add("success");
    waitlistForm.reset();
  });

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      const isExpanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isExpanded));
      if (answer) {
        answer.hidden = isExpanded;
      }
    });
  });

  browseCoursesButton.addEventListener("click", () => {
    const courseGrid = container.querySelector("#course-grid");
    if (courseGrid) {
      courseGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}
