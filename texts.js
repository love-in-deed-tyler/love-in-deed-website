// The text sign-up page (/texts), opened from the QR poster at food distribution. Saves to the
// volunteer portal, where staff with the Roster page see who signed up.
// This is the portal's public key: it can only call what the portal lets anyone call.
const PORTAL = "https://mrowugjcjvlxdxyetzgq.supabase.co";
const KEY = "sb_publishable_7Z7hTdbWltltLBKL1j-Qdg_KhG0UzHJ";

const form = document.getElementById("texts-form");
const status = document.getElementById("texts-status");
const phone = form.elements.phone;
const WORDS = {
  en: {
    name: "Please enter your first name.",
    phone: "Please enter your cell number with its area code.",
    agree: "Please check the box to agree to texts.",
    sending: "Sending…",
    failed: "That didn’t send. Please check your connection and try again.",
  },
  es: {
    name: "Escriba su nombre.",
    phone: "Escriba su número de celular con el código de área.",
    agree: "Marque la casilla para aceptar los textos.",
    sending: "Enviando…",
    failed: "No se pudo enviar. Revise su conexión e intente de nuevo.",
  },
};
const lang = () => document.documentElement.lang === "es" ? "es" : "en";

function setLang(next) {
  document.documentElement.lang = next;
  document.querySelectorAll(".lang-switch button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === next)));
  status.textContent = "";
}
document.querySelectorAll(".lang-switch button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
const asked = new URLSearchParams(location.search).get("lang");
setLang(asked === "es" || (!asked && /^es\b/i.test(navigator.language)) ? "es" : "en");

phone.addEventListener("input", () => {
  const d = phone.value.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  phone.value = [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join("-");
});

const say = (key) => {
  status.textContent = WORDS[lang()][key];
  status.className = "form-status bad";
  status.focus();
};

function done() {
  form.hidden = true;
  status.textContent = "";
  document.getElementById("texts-done").hidden = false;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = form.elements;
  const digits = f.phone.value.replace(/\D/g, "");
  if (!f.first.value.trim()) return say("name");
  if (digits.length !== 10) return say("phone");
  if (!f.agree.checked) return say("agree");
  // Left empty by people; filled in by spam robots.
  if (f.website.value) return done();
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  try {
    const res = await fetch(`${PORTAL}/rest/v1/rpc/submit_text_signup`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_first_name: f.first.value.trim(), p_phone: digits, p_language: lang() }),
    });
    if (!res.ok) throw new Error(String(res.status));
    done();
  } catch {
    button.disabled = false;
    say("failed");
  }
});
