// ActiveValencia: tiny script. No cookies, no analytics, no third-party requests.
(function () {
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

  // Pre-select the experience from ?experience=padel|tapas|wine
  var select = document.getElementById("experience");
  if (select) {
    var wanted = new URLSearchParams(location.search).get("experience");
    if (wanted) select.value = wanted;
    var day = new URLSearchParams(location.search).get("date");
    var dateInput = document.querySelector("input[name=date]");
    if (day && dateInput && /^\d{4}-\d{2}-\d{2}$/.test(day)) dateInput.value = day;
  }

  // Enquiry form. While the form action still holds the YOUR_FORM_ID placeholder,
  // it falls back to opening the visitor's email app with the message filled in.
  var form = document.getElementById("enquiry");
  if (!form) return;
  var status = document.getElementById("form-status");
  var email = form.getAttribute("data-email");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (form.elements["company"].value) return; // honeypot
    if (!form.checkValidity()) { form.reportValidity(); return; }

    var data = new FormData(form);
    var live = form.action.indexOf("YOUR_FORM_ID") === -1;

    if (live) {
      status.textContent = "Sending...";
      fetch(form.action, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("bad status");
          form.reset();
          status.textContent = "Thanks! We will reply within one working day.";
        })
        .catch(function () {
          status.textContent = "Something went wrong. Please email us at " + email + ".";
        });
      return;
    }

    var body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Experience: " + data.get("experience"),
      "Preferred date: " + (data.get("date") || "flexible"),
      "Group size: " + (data.get("group") || "-"),
      "",
      data.get("message") || ""
    ].join("\n");
    location.href = "mailto:" + email +
      "?subject=" + encodeURIComponent("Visit request: " + data.get("experience")) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "Opening your email app...";
  });
})();
