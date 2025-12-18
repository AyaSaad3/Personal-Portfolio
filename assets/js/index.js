var html = document.documentElement;
var body = document.body;
var themeToggleButton = document.querySelector("#theme-toggle-button");
var settingsToggleButton = document.querySelector("#settings-toggle");
var settingsSidebar = document.querySelector("#settings-sidebar");
var closeSettings = document.querySelector("#close-settings");
var fontOptionButtons = document.querySelectorAll(".font-option");
var fontAlexandria = document.querySelector('[data-font="alexandria"]');
var fontTajawal = document.querySelector('[data-font="tajawal"]');
var fontCairo = document.querySelector('[data-font="cairo"]');
var resetSettings = document.querySelector("#reset-settings");
var themeColorsGrid = document.querySelector("#theme-colors-grid");
var purpleBlue = document.querySelector("#purpleBlue");
var pinkOrange = document.querySelector("#pinkOrange");
var greenEmerald = document.querySelector("#greenEmerald");
var blueCyan = document.querySelector("#blueCyan");
var redRose = document.querySelector("#redRose");
var amberOrange = document.querySelector("#amberOrange");
var portfolioFilter = document.querySelectorAll(".portfolio-filter");
var portfolioItem = document.querySelectorAll(".portfolio-item");
var scrollToTopButton = document.querySelector("#scroll-to-top");
var navLinks = document.querySelectorAll(".nav-links a");
var sections = document.querySelectorAll("section");
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var prevBtn = document.getElementById("prev-testimonial");
var nextBtn = document.getElementById("next-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");

//************************* Theme **************************************
themeToggleButton.addEventListener("click", function () {
  html.classList.toggle("dark");
  var ckeckMode = html.classList.contains("dark") ? "true" : "false";
  localStorage.setItem("darkMode", ckeckMode);
  updateBoxShadows(localStorage.getItem("theme"));
});

var darkMode = localStorage.getItem("darkMode");
if (darkMode === "true") {
  html.classList.add("dark");
} else {
  html.classList.remove("dark");
}

//************************* Setting Button **************************************
settingsToggleButton.addEventListener("click", function () {
  settingsSidebar.classList.remove("translate-x-full");
  settingsToggleButton.style.right = "20rem";
});

closeSettings.addEventListener("click", closeSettingsSidebar);
function closeSettingsSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsToggleButton.style.right = "0";
}

//************************* Font **************************************
function changeFont(fontName) {
  body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  body.classList.add("font-" + fontName);

  fontOptionButtons.forEach(function (item) {
    item.classList.remove("active");
    item.setAttribute("aria-checked", "false");
    item.classList.remove("dark:bg-slate-800");
    item.style.border = "0.8px solid var(--color-slate-700)";
  });

  var currentBtn = document.querySelector('[data-font="' + fontName + '"]');
  currentBtn.classList.add("active");
  currentBtn.setAttribute("aria-checked", "true");
  currentBtn.classList.add("dark:bg-slate-800");
  currentBtn.style.border = "0.8px solid var(--color-primary)";

  localStorage.setItem("font", fontName);
}

fontAlexandria.addEventListener("click", function () {
  changeFont("alexandria");
});
fontTajawal.addEventListener("click", function () {
  changeFont("tajawal");
});
fontCairo.addEventListener("click", function () {
  changeFont("cairo");
});

var font = localStorage.getItem("font");
if (font) {
  changeFont(font);
}

//************************* Color **************************************
themeColorsGrid.innerHTML = `
               <button id="purpleBlue" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #6366f1, #8b5cf6);"></button>
               <button id="pinkOrange" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #ec4899, #f97316);"></button>
               <button id="greenEmerald" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #10b981, #059669);"></button>
               <button id="blueCyan" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #3b82f6, #06b6d4);"></button>
               <button id="redRose" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #ef4444, #f43f5e);"></button>
               <button id="amberOrange" class="w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary" style="background: linear-gradient(135deg, #f59e0b, #ea580c);"></button>
               `;

var themes = {
  purpleBlue: { primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  pinkOrange: { primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
  greenEmerald: { primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  blueCyan: { primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
  redRose: { primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  amberOrange: { primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
};

function changeTheme(themeName) {
  var theme = themes[themeName];
  html.style.setProperty("--color-primary", theme.primary);
  html.style.setProperty("--color-secondary", theme.secondary);
  html.style.setProperty("--color-accent", theme.accent);
  localStorage.setItem("theme", themeName);
  updateBoxShadows(themeName);
}

var themeButtons = themeColorsGrid.querySelectorAll("button");
themeButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    changeTheme(btn.id);
  });
});

function updateBoxShadows(themeName) {
  themeButtons.forEach(function (item) {
    item.style.boxShadow = "";
  });

  var currentBtn = document.getElementById(themeName);
  currentBtn.style.boxShadow = `0px 0px 0px 2px ${
    html.classList.contains("dark") ? "#0F172B" : "white"
  }, 0px 0px 0px 4px var(--color-primary)`;
}

var theme = localStorage.getItem("theme");
if (theme) {
  changeTheme(theme);
  updateBoxShadows(theme);
}
resetSettings.addEventListener("click", function () {
  changeFont("tajawal");
  changeTheme("purpleBlue");
  updateBoxShadows("purpleBlue");
  closeSettingsSidebar();
});

//************************* Navs and Tabs **************************************
function navsAndTabs(projectName) {
  portfolioFilter.forEach(function (item) {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
    item.classList.remove(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "hover:shadow-lg",
      "hover:shadow-primary/50"
    );
    item.classList.add(
      "bg-white",
      "dark:bg-slate-800",
      "text-slate-600",
      "dark:text-slate-300",
      "hover:bg-slate-100",
      "dark:hover:bg-slate-700",
      "border",
      "border-slate-300",
      "dark:border-slate-700"
    );
  });

  var currentBtn = document.querySelector(
    '[data-filter = "' + projectName + '"]'
  );
  currentBtn.classList.add("active");
  currentBtn.setAttribute("aria-pressed", "true");
  currentBtn.classList.add(
    "bg-linear-to-r",
    "from-primary",
    "to-secondary",
    "text-white",
    "hover:shadow-lg",
    "hover:shadow-primary/50"
  );
  currentBtn.classList.remove(
    "bg-white",
    "dark:bg-slate-800",
    "text-slate-600",
    "dark:text-slate-300",
    "hover:bg-slate-100",
    "dark:hover:bg-slate-700",
    "border",
    "border-slate-300",
    "dark:border-slate-700"
  );

  portfolioItem.forEach(function (item) {
    item.classList.add("hidden");
  });

  if (projectName === "all") {
    portfolioItem.forEach(function (item) {
      item.classList.remove("hidden");
    });
  } else {
    var matchingItems = document.querySelectorAll(
      '[data-category="' + projectName + '"]'
    );
    matchingItems.forEach(function (item) {
      item.classList.remove("hidden");
    });
  }
}

portfolioFilter.forEach(function (btn) {
  btn.addEventListener("click", function () {
    navsAndTabs(btn.getAttribute("data-filter"));
  });
});

//************************* Scoll to Top **************************************
function scrollToTop() {
  if (window.scrollY > 300) {
    scrollToTopButton.classList.replace("opacity-0", "opacity-100");
    scrollToTopButton.classList.replace("invisible", "visible");
  } else {
    scrollToTopButton.classList.replace("opacity-100", "opacity-0");
    scrollToTopButton.classList.replace("visible", "invisible");
  }
}
scrollToTop();
window.addEventListener("scroll", scrollToTop);

scrollToTopButton.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
  });
});

//************************* Navbar **************************************
function updateLink() {
  var current = "";
  var scrollPosition = window.scrollY;

  sections.forEach(function (section) {
    var top = section.offsetTop - 100;
    var bottom = top + section.offsetHeight;

    if (scrollPosition >= top && scrollPosition < bottom) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

updateLink();
window.addEventListener("scroll", updateLink);

//************************* Carousel **************************************
var cardCount = cards.length;
var currentIndex = 0;
var i = 0;
var dec;

nextBtn.addEventListener("click", nextCard);
prevBtn.addEventListener("click", prevCard);

carousel.style.transform = `translateX(${0}%)`;
function nextCard() {
  increseCard();
}

function prevCard() {
  decreseCard();
}

function getVisibleCards() {
  if (window.innerWidth >= 1024) {
    return 3;
  }
  if (window.innerWidth >= 640) {
    return 2;
  }
  return 1;
}

function getMaxIndex() {
  return cardCount - getVisibleCards();
}

function updateCarousel() {
  if (getVisibleCards() == 3) dec = 33.3333;
  else if (getVisibleCards() == 2) dec = 50;
  else dec = 100;

  var maxIndex = getMaxIndex();

  if (currentIndex > maxIndex) {
    currentIndex = 0;
    i = 0;
  }

  if (currentIndex < 0) {
    currentIndex = maxIndex;
    i = maxIndex * dec;
  }
}

function increseCard() {
  currentIndex++;
  updateCarousel();
  i = currentIndex * dec;
  carousel.style.transform = `translateX(${i}%)`;
  updateIndicator();
}

function decreseCard() {
  currentIndex--;
  updateCarousel();
  i = currentIndex * dec;
  carousel.style.transform = `translateX(${i}%)`;
  updateIndicator();
}

function updateIndicator() {
  indicators.forEach(function (dot, index) {
    dot.classList.add("bg-slate-400", "dark:bg-slate-600");
    dot.classList.remove("active", "bg-accent", "scale-125");
    dot.setAttribute("aria-selected", "false");

    if (index === currentIndex) {
      dot.classList.add("active", "bg-accent", "scale-125");
      dot.classList.remove("bg-slate-400", "dark:bg-slate-600");
      dot.setAttribute("aria-selected", "true");
    }
  });
}

indicators.forEach(function (dot) {
  dot.addEventListener("click", function () {
    currentIndex = Number(dot.getAttribute("data-index"));
    updateCarousel();
    i = currentIndex * dec;
    carousel.style.transform = `translateX(${i}%)`;
    updateIndicator();
  });
});

updateIndicator("0");
