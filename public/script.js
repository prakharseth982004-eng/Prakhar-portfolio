// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Typing effect
const roles = ["Full Stack Developer", "Java Developer", "MERN Stack Enthusiast"];
const typingEl = document.getElementById("typing");
let roleIdx = 0, charIdx = 0, deleting = false;

function type() {
  const word = roles[roleIdx];
  typingEl.textContent = word.slice(0, charIdx);
  if (!deleting && charIdx < word.length) {
    charIdx++;
    setTimeout(type, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (charIdx > 0) {
    charIdx--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
    setTimeout(type, 300);
  }
}
type();

// Load projects from the backend (MongoDB)
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

async function loadProjects() {
  const grid = document.getElementById("projectsGrid");
  const status = document.getElementById("projectsStatus");
  try {
    const res = await fetch("/api/projects");
    if (!res.ok) throw new Error("Request failed");
    const projects = await res.json();
    status.remove();
    grid.innerHTML = projects
      .map((p) => {
        const links = [
          p.github ? `<a href="${escapeHtml(p.github)}" target="_blank" rel="noopener">GitHub</a>` : "",
          p.live ? `<a href="${escapeHtml(p.live)}" target="_blank" rel="noopener">Live Demo</a>` : "",
        ].join("");
        return `
          <article class="card">
            <h4>${escapeHtml(p.title)}</h4>
            <p>${escapeHtml(p.description)}</p>
            <ul class="chips">${p.tech.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
            ${links ? `<div class="links">${links}</div>` : ""}
          </article>`;
      })
      .join("");
  } catch (err) {
    status.textContent = "Could not load projects. Please try again later.";
  }
}
loadProjects();

// Contact form -> backend
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formStatus.className = "form-status";
  formStatus.textContent = "Sending...";

  const payload = {
    name: document.getElementById("name").value.trim(),
    email: document.getElementById("email").value.trim(),
    message: document.getElementById("message").value.trim(),
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Something went wrong");
    formStatus.classList.add("ok");
    formStatus.textContent = data.message;
    form.reset();
  } catch (err) {
    formStatus.classList.add("err");
    formStatus.textContent = err.message;
  }
});
