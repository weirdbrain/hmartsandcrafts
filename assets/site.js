const languageButton = document.querySelector(".language-toggle");
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

function setLanguage(language) {
  document.documentElement.lang = language === "te" ? "te" : "en";
  document.querySelectorAll("[data-en][data-te]").forEach((element) => {
    element.textContent = element.dataset[language];
  });
  languageButton.textContent = language === "te" ? "English" : "తెలుగు";
  languageButton.setAttribute(
    "aria-label",
    language === "te" ? "Switch language to English" : "భాషను తెలుగుకు మార్చండి",
  );
}

languageButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "te" : "en");
});

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

document.querySelectorAll("#current-year").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
