// Dark/Light Mode Toggle
const toggleBtn = document.createElement('button');
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 15px";
toggleBtn.style.border = "none";
toggleBtn.style.borderRadius = "8px";
toggleBtn.style.cursor = "pointer";
document.body.appendChild(toggleBtn);

let darkMode = false;
toggleBtn.addEventListener('click', () => {
  darkMode = !darkMode;
  document.body.style.background = darkMode ? "#121212" : "#fff";
  document.body.style.color = darkMode ? "#f1f1f1" : "#333";
  toggleBtn.innerText = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Back-to-top Button
const backToTop = document.createElement('button');
backToTop.innerText = "⬆️";
backToTop.style.position = "fixed";
backToTop.style.bottom = "60px";
backToTop.style.right = "20px";
backToTop.style.padding = "10px 15px";
backToTop.style.border = "none";
backToTop.style.borderRadius = "8px";
backToTop.style.cursor = "pointer";
backToTop.style.display = "none";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
