/* Typing Effect */
const text =
  " Full-stack web developer | Building scalable & intelligent web systems";
let i = 0;
const typingEl = document.querySelector(".typing");

function type() {
  if (i < text.length) {
    typingEl.textContent += text.charAt(i);
    i++;
    setTimeout(type, 60);
  }
}
type();

/* Reveal on Scroll */
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight - 100;
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < trigger) {
      el.classList.add("active");
    }
  });
}
 
// Reveal scroll for skills bars
function revealSkills() {
  const skills = document.querySelectorAll(".skill-item");
  const triggerPoint = window.innerHeight - 100;

  skills.forEach(skill => {
    const top = skill.getBoundingClientRect().top;

    if (top < triggerPoint) {
      const level = skill.dataset.level;
      skill.querySelector(".skill-fill").style.width = level + "%";
      skill.querySelector(".skill-percent").style.opacity = 1;
    }
  });
}

// دمجها مع الـ reveal العادي
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });

  revealSkills();
});

// للتأكد من التحريك عند فتح الصفحة مباشرة
revealSkills();

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

