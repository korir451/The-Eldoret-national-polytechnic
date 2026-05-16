const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

if (hamburger && nav) {
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("nav--open");
  });
}

async function loadAnnouncements() {
  const box = document.getElementById("announcements");
  if (!box) return;

  // If backend announcements route isn't implemented yet, show placeholders.
  try {
    const res = await fetch("http://localhost:5000/api/announcements");
    if (!res.ok) throw new Error("Failed");
    const items = await res.json();
    box.innerHTML = (items.length ? items : []).slice(0, 4).map(a => `
      <div class="list__item">
        <div class="list__title">${a.title ?? "Announcement"}</div>
        <div class="list__meta">${a.created_at ? new Date(a.created_at).toLocaleString() : ""}</div>
        <div>${(a.message ?? "").slice(0, 120)}</div>
      </div>
    `).join("");
  } catch {
    box.innerHTML = [
      { t: "Notice", m: "Admin announcements will appear here once backend CRUD is enabled." },
      { t: "Admissions", m: "Check Admissions page for the next intake schedule." },
      { t: "Departments", m: "Explore courses and units taught per department." }
    ].map(x => `
      <div class="list__item">
        <div class="list__title">${x.t}</div>
        <div>${x.m}</div>
      </div>
    `).join("");
  }
}

loadAnnouncements();

