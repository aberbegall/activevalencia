// ActiveValencia: tiny script. No cookies. The only third-party request is Cloudflare Web Analytics (cookie-free),
// and only once CF_ANALYTICS_TOKEN below is filled in.
(function () {
  // Cloudflare Web Analytics: paste the site token from Cloudflare > Analytics & Logs > Web Analytics.
  var CF_ANALYTICS_TOKEN = "2f4f3ec23ddb4ba589485808b52f0093";
  if (CF_ANALYTICS_TOKEN) {
    var beacon = document.createElement("script");
    beacon.defer = true;
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: CF_ANALYTICS_TOKEN }));
    document.head.appendChild(beacon);
  }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Pre-select the experience from ?experience=boat|tapas|padel|surf|group
  var select = document.getElementById("experience");
  if (select) {
    var wanted = new URLSearchParams(location.search).get("experience");
    if (wanted) select.value = wanted;
    var day = new URLSearchParams(location.search).get("date");
    var dateInput = document.querySelector("input[name=date]");
    if (day && dateInput && /^\d{4}-\d{2}-\d{2}$/.test(day)) dateInput.value = day;
  }

  // Forms that email the owner (enquiry, cancellation). Each posts to the form's "action" (a form-forwarding
  // service that emails the request to the owner). They never open the visitor's email app.
  document.querySelectorAll("form.js-send").forEach(function (form) {
    var status = form.querySelector(".status");
    var button = form.querySelector("button[type=submit]");
    var email = form.getAttribute("data-email");
    var thanks = form.getAttribute("data-success") || "Thanks! We got your request and will reply within one working day.";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (form.elements["company"].value) return; // honeypot: bots fill this in
      if (!form.checkValidity()) { form.reportValidity(); return; }

      if (form.action.indexOf("YOUR_FORM_ID") !== -1) { // placeholder: no sending service connected yet
        status.textContent = "Sending is not set up yet. Please email us at " + email + ".";
        return;
      }

      button.disabled = true;
      status.textContent = "Sending...";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (body) {
            if (!r.ok || body.success === false || body.success === "false") throw new Error("not sent");
          });
        })
        .then(function () {
          form.reset();
          status.textContent = thanks;
        })
        .catch(function () {
          status.textContent = "Sorry, that did not send. Please try again or email us at " + email + ".";
        })
        .then(function () { button.disabled = false; });
    });
  });
})();
