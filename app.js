/* ─── State ──────────────────────────────────────────────────────────────── */
let currentSource = "bible";
let selectedThemes = new Set();
let currentIndex = 0;
let filteredQuotes = [];
let touchStartX = 0;
let isDragging = false;

/* ─── Init ───────────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  renderThemes();
  updateQuotes();
  setupSourceToggle();
  setupNavButtons();
  setupSwipe();
  setupKeyboard();
  window.addEventListener("resize", onResize);
});

/* ─── Theme rendering & selection ───────────────────────────────────────── */
function renderThemes() {
  const grid = document.getElementById("themesGrid");
  themes.forEach((theme) => {
    const btn = document.createElement("button");
    btn.className = "theme-btn";
    btn.dataset.themeId = theme.id;
    btn.setAttribute("aria-pressed", "false");
    btn.innerHTML =
      `<span class="theme-emoji" aria-hidden="true">${theme.emoji}</span>` +
      `<span class="theme-label">${theme.label}</span>`;
    btn.addEventListener("click", () => toggleTheme(theme.id, btn));
    grid.appendChild(btn);
  });
}

function toggleTheme(themeId, btn) {
  if (selectedThemes.has(themeId)) {
    selectedThemes.delete(themeId);
    btn.classList.remove("active");
    btn.setAttribute("aria-pressed", "false");
  } else {
    selectedThemes.add(themeId);
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
  }
  currentIndex = 0;
  updateQuotes();
}

/* ─── Source toggle ──────────────────────────────────────────────────────── */
function setupSourceToggle() {
  document.querySelectorAll(".toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.source === currentSource) return;
      currentSource = btn.dataset.source;

      document.querySelectorAll(".toggle-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      document.body.dataset.source = currentSource;
      currentIndex = 0;
      updateQuotes();
    });
  });
}

/* ─── Quote filtering & rendering ───────────────────────────────────────── */
function updateQuotes() {
  const sourceQuotes = quotesData[currentSource] || [];

  if (selectedThemes.size === 0) {
    filteredQuotes = [...sourceQuotes];
  } else {
    filteredQuotes = sourceQuotes.filter((q) =>
      q.themes.some((t) => selectedThemes.has(t))
    );
  }

  // De-duplicate by text (some Harry Potter quotes span multiple theme sections)
  const seen = new Set();
  filteredQuotes = filteredQuotes.filter((q) => {
    if (seen.has(q.text)) return false;
    seen.add(q.text);
    return true;
  });

  renderQuotes();
}

function renderQuotes() {
  const track = document.getElementById("quoteTrack");
  const emptyState = document.getElementById("emptyState");
  const quotesSection = document.getElementById("quotesSection");
  const resultsCount = document.getElementById("resultsCount");

  if (filteredQuotes.length === 0) {
    quotesSection.hidden = true;
    emptyState.hidden = false;
    return;
  }

  quotesSection.hidden = false;
  emptyState.hidden = true;

  const count = filteredQuotes.length;
  resultsCount.textContent = `${count} quote${count !== 1 ? "s" : ""}`;

  track.innerHTML = "";
  filteredQuotes.forEach((quote) => {
    const card = document.createElement("article");
    card.className = "quote-card";
    card.setAttribute("role", "article");

    const themeTags = quote.themes
      .map((t) => {
        const theme = themes.find((th) => th.id === t);
        return theme
          ? `<span class="quote-theme-tag">${theme.emoji} ${theme.label}</span>`
          : "";
      })
      .join("");

    card.innerHTML = `
      <blockquote>
        <p class="quote-text">&ldquo;${escapeHtml(quote.text)}&rdquo;</p>
        <footer class="quote-ref">&#8212; <cite>${escapeHtml(quote.reference)}</cite></footer>
      </blockquote>
      <div class="quote-theme-tags" aria-label="Themes">${themeTags}</div>
    `;
    track.appendChild(card);
  });

  setCardWidths();
  updatePosition(false);
  renderDots();
}

/* ─── Carousel navigation ────────────────────────────────────────────────── */
function goToQuote(index) {
  currentIndex = Math.max(0, Math.min(index, filteredQuotes.length - 1));
  updatePosition(true);
  renderDots();
}

function prev() {
  if (currentIndex > 0) goToQuote(currentIndex - 1);
}

function next() {
  if (currentIndex < filteredQuotes.length - 1) goToQuote(currentIndex + 1);
}

function setCardWidths() {
  const viewport = document.getElementById("quoteViewport");
  const w = viewport.clientWidth;
  document.querySelectorAll(".quote-card").forEach((card) => {
    card.style.width = w + "px";
  });
}

function updatePosition(animate) {
  const viewport = document.getElementById("quoteViewport");
  const track = document.getElementById("quoteTrack");
  const cardWidth = viewport.clientWidth;

  track.style.transition = animate
    ? "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)"
    : "none";
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;

  document.getElementById("prevBtn").disabled = currentIndex === 0;
  document.getElementById("nextBtn").disabled =
    currentIndex >= filteredQuotes.length - 1;
}

/* ─── Dots indicator ─────────────────────────────────────────────────────── */
function renderDots() {
  const container = document.getElementById("dotsContainer");
  const total = filteredQuotes.length;

  if (total <= 1) {
    container.innerHTML = "";
    return;
  }

  if (total <= 12) {
    container.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.className = "dot" + (i === currentIndex ? " active" : "");
      dot.setAttribute("aria-label", `Go to quote ${i + 1}`);
      dot.addEventListener("click", () => goToQuote(i));
      container.appendChild(dot);
    }
  } else {
    container.innerHTML = `<span class="quote-counter" aria-live="polite">${currentIndex + 1} / ${total}</span>`;
  }
}

/* ─── Nav buttons ────────────────────────────────────────────────────────── */
function setupNavButtons() {
  document.getElementById("prevBtn").addEventListener("click", prev);
  document.getElementById("nextBtn").addEventListener("click", next);
}

/* ─── Touch / mouse swipe ────────────────────────────────────────────────── */
function setupSwipe() {
  const viewport = document.getElementById("quoteViewport");

  // Touch events
  viewport.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
      isDragging = true;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (e) => {
      if (!isDragging) return;
      const diff = touchStartX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
      isDragging = false;
    },
    { passive: true }
  );

  // Mouse drag (desktop)
  viewport.addEventListener("mousedown", (e) => {
    touchStartX = e.clientX;
    isDragging = true;
    e.preventDefault();
  });

  viewport.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    const diff = touchStartX - e.clientX;
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev();
    isDragging = false;
  });

  viewport.addEventListener("mouseleave", () => {
    isDragging = false;
  });
}

/* ─── Keyboard navigation ────────────────────────────────────────────────── */
function setupKeyboard() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  });
}

/* ─── Resize handler ─────────────────────────────────────────────────────── */
function onResize() {
  setCardWidths();
  updatePosition(false);
}

/* ─── Utility ────────────────────────────────────────────────────────────── */
function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
