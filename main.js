// Famly website: language toggle (BM/EN), mobile menu, scroll reveal.
// Bahasa Melayu text lives in index.html; English overrides are below.
(function () {
  "use strict";

  var EN = {
    "skip": "Skip to content",
    "nav.features": "Features",
    "nav.goals": "Goals",
    "nav.pricing": "Pricing",
    "nav.faq": "FAQ",
    "hero.eyebrow": "For Malaysian families",
    "hero.title": "Run your household <span class=\"grad\">together</span>, without the headache.",
    "hero.lead": "Share expenses, track bills, keep one grocery list and a family calendar, all in one app that updates instantly for everyone.",
    "store.soon": "Coming soon to",
    "hero.note": "Free to start. Available in English & Bahasa Melayu.",
    "mock.hi": "Good morning 👋",
    "mock.month": "Spent this month",
    "mock.budget": "62% of budget",
    "mock.bill": "TNB bill",
    "mock.due": "Due in 3 days",
    "mock.goal": "Raya fund",
    "mock.list": "Groceries",
    "mock.items": "4 items left",
    "mock.split": "Split 4 ways",
    "mock.remind": "Bill reminder",
    "strip.myr": "Exact ringgit & sen",
    "strip.lang": "Bilingual",
    "strip.liveT": "Real-time",
    "strip.live": "Updates for every member",
    "strip.darkT": "Dark & light",
    "strip.dark": "Follows your phone",
    "features.eyebrow": "Everything in one place",
    "features.title": "What your family needs, every day",
    "f1.t": "Split Bills",
    "f1.d": "Record who paid for what. Split equally or by custom amounts, and Famly works out who owes whom.",
    "f2.t": "Family wallet",
    "f2.d": "Log income and spending by category, set monthly budgets and see where the money goes.",
    "f3.t": "Bills & reminders",
    "f3.d": "Recurring bills like electricity, water and internet. Get notified before the due date and mark them paid.",
    "f4.t": "Shopping lists",
    "f4.d": "One list for everyone. Tick an item off at the shop and the rest of the family sees it instantly.",
    "f5.t": "Family calendar",
    "f5.d": "Weddings, clinic appointments, school sports day. Every family event with reminders for each member.",
    "f6.t": "Member roles",
    "f6.d": "Owner, Admin and Member. Invite family with a link, and control who can see financial details.",
    "goals.badge": "Famly Plus",
    "goals.title": "Savings Goals: save for your family's dreams",
    "goals.lead": "Raya, umrah, school holidays, an emergency fund. Set a target and date, record each member's savings, and see how much to save each month to get there on time.",
    "goals.l1": "Progress and projected completion date",
    "goals.l2": "Contributions by family member",
    "goals.l3": "Up to 30 active goals at once",
    "goals.g1": "Raya money 2027",
    "goals.g2": "Family umrah",
    "goals.g3": "Emergency fund",
    "goals.onTrack": "On track",
    "goals.need": "RM 550 a month",
    "goals.done": "Goal reached 🎉",
    "goals.caption": "Sample screen. Figures are illustrative only.",
    "pricing.eyebrow": "Simple pricing",
    "pricing.title": "Start free. Upgrade when you need to.",
    "pricing.sub": "One Plus subscription covers your whole family in Famly.",
    "pricing.forever": "Forever",
    "pricing.free1": "Up to 5 family members",
    "pricing.free2": "1 active shopping list",
    "pricing.free3": "6 months of history",
    "pricing.free4": "3 budgets & 3-month summary",
    "pricing.free5": "1 reminder per event",
    "pricing.save": "Save 35% yearly",
    "pricing.month": "/month",
    "pricing.year": "or RM99.90 a year",
    "pricing.plus1": "Up to 15 family members",
    "pricing.plus2": "Savings Goals (30 active goals)",
    "pricing.plus3": "50 shopping lists & 50 budgets",
    "pricing.plus4": "Full history & 12-month trends",
    "pricing.plus5": "3 reminders per event",
    "pricing.fine": "On the web, card payments are processed securely by Stripe. In the iOS and Android apps, subscriptions are purchased through the App Store or Google Play. Subscriptions renew automatically until cancelled, and can be cancelled at any time.",
    "trust.title": "Famly is a notebook, not a bank",
    "trust.body": "Famly does not hold, transfer or safeguard your money. All balances and payments in the app are records to help your family discuss and plan. Actual payments are still made through your own bank or e-wallet.",
    "trust.body2": "Financial data is only visible to family members who have been given access.",
    "faq.title": "Frequently asked questions",
    "faq.q1": "Is Famly free?",
    "faq.a1": "Yes. The Free plan can be used forever. Famly Plus is an option for families who want more members, Savings Goals and full history.",
    "faq.q2": "Does every member need to subscribe to Plus?",
    "faq.a2": "No. One owner or admin subscribes, and Plus applies to that whole family in Famly. This is not Apple or Google Family Sharing.",
    "faq.q3": "Can I pay bills directly from Famly?",
    "faq.a3": "No. Famly only keeps records. Pay as usual, then mark the bill as paid in the app.",
    "faq.q4": "What happens to my goals if I stop subscribing?",
    "faq.a4": "Existing goals stay viewable and can be deleted, but cannot be added to or updated until you subscribe again.",
    "faq.q5": "When will Famly be available?",
    "faq.a5": "Famly is in development and will launch on the App Store and Google Play soon.",
    "foot.tag": "Run your household, together."
  };

  var MS = {};
  var textNodes = document.querySelectorAll("[data-i18n]");
  var htmlNodes = document.querySelectorAll("[data-i18n-html]");
  textNodes.forEach(function (el) { MS[el.dataset.i18n] = el.textContent; });
  htmlNodes.forEach(function (el) { MS[el.dataset.i18nHtml] = el.innerHTML; });
  var originalTitle = document.title;

  function setLang(lang) {
    var dict = lang === "en" ? EN : MS;
    textNodes.forEach(function (el) {
      var v = dict[el.dataset.i18n];
      if (v != null) el.textContent = v;
    });
    htmlNodes.forEach(function (el) {
      var v = dict[el.dataset.i18nHtml];
      if (v != null) el.innerHTML = v; // static strings defined in this file only
    });
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Famly: Run your family's money & home, together" : originalTitle;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    try { localStorage.setItem("famly-lang", lang); } catch (e) { /* storage unavailable */ }
  }

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });

  var saved = null;
  try { saved = localStorage.getItem("famly-lang"); } catch (e) { /* storage unavailable */ }
  if (saved === "en" || saved === "ms") setLang(saved);

  // Mobile menu
  var btn = document.getElementById("menuBtn");
  var links = document.getElementById("navLinks");
  btn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });

  // Scroll reveal
  var targets = document.querySelectorAll(".feat, .goal, .plan, details, .head, .trust");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { t.classList.add("reveal"); io.observe(t); });
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());
})();
