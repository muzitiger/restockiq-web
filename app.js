// RestockIQ waitlist form
// ---------------------------------------------------------------------------
// The form posts to Formspree so you can collect emails with zero backend.
// 1. Create a free form at https://formspree.io  (no code needed)
// 2. Replace FORMSPREE_ENDPOINT below with your form URL, e.g.
//    "https://formspree.io/f/abcdwxyz"
// Until then, submissions are logged to the console and show a local note.
// ---------------------------------------------------------------------------
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

const form = document.getElementById("waitlist-form");
const msg = document.getElementById("waitlist-msg");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    if (!email) return;

    msg.textContent = "Sending…";
    msg.className = "form-msg";

    // Placeholder endpoint -> don't actually POST, just acknowledge locally.
    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      console.log("[RestockIQ waitlist]", email);
      msg.textContent = "Thanks! (Demo mode: set FORMSPREE_ENDPOINT in app.js to start collecting.)";
      msg.className = "form-msg ok";
      form.reset();
      return;
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: JSON.stringify({ email, source: "restockiq-landing" }),
      });
      if (res.ok) {
        msg.textContent = "You're on the list — we'll ping you at launch 🚀";
        msg.className = "form-msg ok";
        form.reset();
      } else {
        msg.textContent = "Something went wrong. Please try again.";
        msg.className = "form-msg err";
      }
    } catch (err) {
      msg.textContent = "Network error. Please try again.";
      msg.className = "form-msg err";
    }
  });
}
