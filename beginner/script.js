// Smooth Scroll
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Dark/Light Mode Toggle
const toggleBtn = document.createElement('button');
toggleBtn.innerText = "🌙 Dark Mode";
toggleBtn.className = "btn";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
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
backToTop.className = "btn";
backToTop.style.position = "fixed";
backToTop.style.bottom = "70px";
backToTop.style.right = "20px";
backToTop.style.display = "none";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 300 ? "block" : "none";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Typing Animation
const typingElement = document.getElementById("typing-text");
const textArray = [
  "Aspiring Full Stack Developer",
  "Web Enthusiast",
  "Creative Problem Solver"
];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentText = textArray[textIndex];
  
  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, charIndex--);
  } else {
    typingElement.textContent = currentText.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    textIndex = (textIndex + 1) % textArray.length;
    setTimeout(typeEffect, 300);
  } else {
    setTimeout(typeEffect, isDeleting ? 80 : 120);
  }
}

typeEffect();
