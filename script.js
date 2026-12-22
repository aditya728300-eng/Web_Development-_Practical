const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const searchInput = document.getElementById("searchInput");
const practicalCards = [...document.querySelectorAll(".practical-card")];
const noResults = document.getElementById("noResults");

const savedTheme = localStorage.getItem("wd-theme");
if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeToggle.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("wd-theme", isDark ? "dark" : "light");
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  practicalCards.forEach((card) => {
    const matches = card.dataset.title.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
});

document.getElementById("demoForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get("name");
  document.getElementById("formMessage").textContent = `Thank you, ${name}! Form submitted successfully.`;
  event.currentTarget.reset();
});

let count = 0;
document.getElementById("counterButton").addEventListener("click", () => {
  count += 1;
  document.getElementById("counterValue").textContent = count;
});

document.getElementById("changeTextButton").addEventListener("click", () => {
  document.getElementById("changeText").textContent = "Text changed using JavaScript DOM manipulation!";
});
