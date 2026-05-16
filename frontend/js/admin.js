let token = "";

function setStatus(msg, ok) {
  const el = document.getElementById("status");
  if (!el) return;
  el.textContent = msg;
  el.style.color = ok ? "#16a34a" : "#ef4444";
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    setStatus("Logging in...", true);
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();
    if (!res.ok) {
      setStatus(data?.message || "Login failed", false);
      return;
    }

    token = data.token;
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("status").textContent = "Login successful";
    document.getElementById("welcome").textContent = `Welcome, ${data.user.fullname} (${data.user.role})`;

    const debug = document.getElementById("debug");
    if (debug) debug.textContent = JSON.stringify({ tokenPreview: token.slice(0, 18) + "...", user: data.user }, null, 2);
  } catch (e) {
    setStatus("Network error - ensure backend is running", false);
  }
}

