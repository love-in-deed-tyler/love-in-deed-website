// Sends the Apply form to the volunteer portal, where the team reads it on the New volunteers page.
// This is the portal's public key: it can only call what the portal lets anyone call.
const PORTAL = "https://mrowugjcjvlxdxyetzgq.supabase.co";
const KEY = "sb_publishable_7Z7hTdbWltltLBKL1j-Qdg_KhG0UzHJ";

const form = document.getElementById("apply-form");
const status = document.getElementById("apply-status");
const phone = form.elements.phone;

phone.addEventListener("input", () => {
  const d = phone.value.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  phone.value = [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join("-");
});

const say = (text, bad) => {
  status.textContent = text;
  status.className = bad ? "form-status bad" : "form-status";
  status.focus();
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const f = form.elements;
  const digits = f.phone.value.replace(/\D/g, "");
  if (!f.first.value.trim() || !f.last.value.trim()) return say("Please enter your first and last name.", true);
  if (digits.length !== 10) return say("Please enter your cell number with its area code.", true);
  if (f.email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) return say("Please check your email address.", true);
  if (!f.role.value) return say("Please pick where you would like to help.", true);
  if (!f.why.value.trim()) return say("Please tell us why you want to serve.", true);
  if (!f.weeks.value) return say("Please answer whether you can serve 4 Wednesdays in a row.", true);
  if (!f.months.value) return say("Please answer whether you can join us every other Wednesday for 6 months.", true);
  // Not sent: the rotation is the heart of how we serve, so we'd rather hear from them when it fits.
  if (f.months.value === "no") return say("No worries, life gets full! Our rotation is every other Wednesday for 6 months, so we’d love to hear from you when you have room for that. We’ll be here.");
  // Left empty by people; filled in by spam robots.
  if (f.website.value) return done();
  const button = form.querySelector("button[type=submit]");
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    const res = await fetch(`${PORTAL}/rest/v1/rpc/submit_application`, {
      method: "POST",
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        p_first_name: f.first.value.trim(),
        p_last_name: f.last.value.trim(),
        p_phone: digits,
        p_email: f.email.value.trim(),
        p_role: f.role.value,
        p_heard: f.heard.value.trim(),
        p_why: f.why.value.trim(),
        p_better_way: f.better.value.trim(),
        p_four_weeks: f.weeks.value === "yes",
        p_referred: f.referred.value.trim(),
        p_texts_ok: f.texts.checked,
      }),
    });
    if (!res.ok) throw new Error(String(res.status));
    done();
  } catch {
    button.disabled = false;
    button.textContent = "Send my volunteer request";
    say("That didn’t send. Please check your connection and try again, or email gabe@loveindeedtyler.org.", true);
  }
});

function done() {
  window.location.href = "thank-you.html";
}
