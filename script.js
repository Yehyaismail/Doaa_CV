// Sticky header on scroll
window.addEventListener("scroll", function(){
  const header = document.querySelector("header");
  header.classList.toggle('sticky', window.scrollY > 0);
});

// Responsive navigation sidebar menu
const menuBtn = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");
const navigationItems = document.querySelectorAll(".navigation a");

menuBtn.addEventListener("click",  () => {
  menuBtn.classList.toggle("active");
  navigation.classList.toggle("active");
});

navigationItems.forEach((navigationItem) => {
  navigationItem.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    navigation.classList.remove("active");
  });
});

// Scroll to top button
const scrollBtn = document.querySelector(".scrollToTop-btn");

window.addEventListener("scroll", function(){
  scrollBtn.classList.toggle("active", window.scrollY > 500);
});

scrollBtn.addEventListener("click", () => {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
});

// Reveal elements on scroll
window.addEventListener("scroll", reveal);

function reveal(){
  var reveals = document.querySelectorAll(".reveal");

  for(var i = 0; i < reveals.length; i++){
    var windowHeight = window.innerHeight;
    var revealTop = reveals[i].getBoundingClientRect().top;
    var revealPoint = 50;

    if(revealTop < windowHeight - revealPoint){
      reveals[i].classList.add("active");
    }
  }
}

// Theme switch (Dark / Light)
const themeSwitch = document.querySelector(".theme-switch");
const body = document.body;

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeSwitch.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  themeSwitch.innerHTML = '<i class="fas fa-moon"></i>';
}

themeSwitch.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    themeSwitch.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem("theme", "dark");
  } else {
    themeSwitch.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem("theme", "light");
  }
});

// Language switch (EN / AR) with direction change
const langSwitch = document.querySelector(".lang-switch");
const htmlTag = document.documentElement;

// Load saved language
let currentLang = localStorage.getItem("lang") || "en";
applyLanguage(currentLang);

langSwitch.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  localStorage.setItem("lang", currentLang);
  applyLanguage(currentLang);
});

function applyLanguage(lang) {
  const allElements = document.querySelectorAll("[data-en]");

  allElements.forEach(el => {
    const enText = el.getAttribute("data-en");
    const arText = el.getAttribute("data-ar");
    if (lang === "en" && enText) {
      el.textContent = enText.trim();
    } else if (lang === "ar" && arText) {
      el.textContent = arText.trim();
    }
  });

  if (lang === "en") {
    htmlTag.lang = "en";
    htmlTag.dir = "ltr";
  } else {
    htmlTag.lang = "ar";
    htmlTag.dir = "rtl";
  }
}
