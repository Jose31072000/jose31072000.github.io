(function () {
  var KEY = "dc-lang";

  function current() {
    return document.documentElement.getAttribute("data-lang") === "en" ? "en" : "es";
  }

  function apply(lang) {
    var next = lang === "en" ? "en" : "es";
    document.documentElement.lang = next;
    document.documentElement.setAttribute("data-lang", next);
    document.title = next === "en"
      ? "Días Contigo — Happy moments with your child (draft)"
      : "Días Contigo — Momentos felices con tu hijo (borrador)";
    var buttons = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-lang-btn") === next;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    try {
      localStorage.setItem(KEY, next);
    } catch (err) {}
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", next === "en"
        ? "An app for mothers and fathers of children ages 0 to 7. A daily plan to stay present, together or apart."
        : "App para madres y padres de niños de 0 a 7 años. Un plan diario para estar presentes, juntos o a distancia.");
    }
    var labeled = document.querySelectorAll("[data-aria-es]");
    for (var a = 0; a < labeled.length; a++) {
      labeled[a].setAttribute("aria-label", labeled[a].getAttribute(next === "en" ? "data-aria-en" : "data-aria-es"));
    }
    renderPlan();
    paintBreed((ob && ob.getAttribute("data-breed")) || "miel");
  }

  var langButtons = document.querySelectorAll("[data-lang-btn]");
  for (var b = 0; b < langButtons.length; b++) {
    langButtons[b].addEventListener("click", function () {
      apply(this.getAttribute("data-lang-btn"));
    });
  }

  var phone = document.getElementById("plan-phone");
  var steps = phone ? phone.querySelectorAll("[data-step]") : [];
  var bar = phone ? phone.querySelector("[data-daily-bar]") : null;
  var counts = phone ? phone.querySelectorAll("[data-done-count]") : [];
  var pointsNodes = phone ? phone.querySelectorAll("[data-points]") : [];
  var live = phone ? phone.querySelector("[data-daily-live]") : null;
  var confettiRoot = phone ? phone.querySelector("[data-confetti]") : null;
  var motionOK = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

  function tally() {
    var n = 0;
    var pts = 0;
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].classList.contains("is-done")) {
        n += 1;
        pts += Number(steps[i].getAttribute("data-award") || 0);
      }
    }
    return { n: n, pts: pts };
  }

  function renderPlan() {
    if (!phone) return;
    var info = tally();
    var total = steps.length || 1;
    if (bar) bar.style.setProperty("--w", Math.round((info.n / total) * 100) + "%");
    if (live) {
      live.setAttribute("aria-valuenow", String(info.n));
      live.setAttribute("aria-valuemax", String(total));
      live.setAttribute(
        "aria-label",
        current() === "en"
          ? info.n + " of " + total + " steps today"
          : info.n + " de " + total + " pasos de hoy"
      );
    }
    for (var i = 0; i < counts.length; i++) counts[i].textContent = String(info.n);
    var score = String(60 + info.pts);
    for (var j = 0; j < pointsNodes.length; j++) pointsNodes[j].textContent = score;
  }

  for (var s = 0; s < steps.length; s++) {
    steps[s].addEventListener("click", function () {
      var was = this.classList.contains("is-done");
      this.classList.toggle("is-done");
      this.setAttribute("aria-pressed", this.classList.contains("is-done") ? "true" : "false");
      if (!was && this.classList.contains("is-done")) burst(this);
      renderPlan();
    });
  }

  function burst(origin) {
    if (!motionOK || !confettiRoot) return;
    var colors = ["#ff8a3d", "#ffc83d", "#2f8f5b", "#7ec8f0", "#ff6b8a", "#e44516"];
    var rect = confettiRoot.getBoundingClientRect();
    var spot = origin.getBoundingClientRect();
    var top = ((spot.top + spot.height / 2 - rect.top) / rect.height) * 100;
    var left = ((spot.left + spot.width / 2 - rect.left) / rect.width) * 100;
    for (var i = 0; i < 16; i++) {
      var bit = document.createElement("i");
      bit.style.background = colors[i % colors.length];
      bit.style.left = left + "%";
      bit.style.top = top + "%";
      bit.style.setProperty("--x", Math.random() * 140 - 70 + "px");
      bit.style.setProperty("--y", Math.random() * -120 - 12 + "px");
      if (i % 3 === 0) bit.style.borderRadius = "50%";
      confettiRoot.appendChild(bit);
      window.setTimeout(function (el) {
        el.remove();
      }, 900, bit);
    }
  }

  var ob = document.querySelector("[data-ob]");
  var PUPS = {
    miel: { src: "assets/mascotas/golden.svg", look: "Miel, golden retriever puppy, smiling" },
    coco: { src: "assets/mascotas/beagle.svg", look: "Coco, tricolor beagle puppy, winking" },
    canela: { src: "assets/mascotas/caniche.svg", look: "Canela, apricot poodle puppy, calm" },
    durazno: { src: "assets/mascotas/salchicha.svg", look: "Durazno, chocolate dachshund puppy, celebrating" }
  };
  var SLOTS = {
    hero: { es: "en la portada", en: "on the cover" },
    preview: { es: "en la vista previa, según la edad", en: "in the age preview" },
    a1: { es: "de 0 a 1 años, el más pequeño", en: "ages 0 to 1, the smallest in this range" },
    a2: { es: "de 2 a 3 años", en: "ages 2 to 3" },
    a3: { es: "de 4 a 5 años", en: "ages 4 to 5" },
    a4: { es: "de 6 a 7 años, el más grande de este rango", en: "ages 6 to 7, the largest in this range" }
  };

  function paintAlts() {
    var lang = current();
    var fixed = document.querySelectorAll("[data-alt-es]");
    for (var i = 0; i < fixed.length; i++) {
      fixed[i].alt = fixed[i].getAttribute(lang === "en" ? "data-alt-en" : "data-alt-es") || "";
    }
  }

  function paintBreed(name) {
    var info = PUPS[name] || PUPS.miel;
    var lang = current();
    var nodes = document.querySelectorAll("[data-pup-swap]");
    for (var i = 0; i < nodes.length; i++) {
      var slot = nodes[i].getAttribute("data-slot") || "hero";
      var phrase = (SLOTS[slot] || SLOTS.hero)[lang];
      nodes[i].src = info.src;
      nodes[i].alt = info.look + ", " + phrase + ".";
    }
    paintAlts();
  }

  function setBreed(name) {
    if (ob) ob.setAttribute("data-breed", name);
    var buttons = document.querySelectorAll("[data-breed-btn]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-breed-btn") === name;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    paintBreed(name);
  }

  function setAge(size) {
    if (!ob) return;
    ob.setAttribute("data-size", size);
    var buttons = document.querySelectorAll("[data-age-btn]");
    for (var i = 0; i < buttons.length; i++) {
      var on = buttons[i].getAttribute("data-age-btn") === size;
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  var breedButtons = document.querySelectorAll("[data-breed-btn]");
  for (var bi = 0; bi < breedButtons.length; bi++) {
    breedButtons[bi].addEventListener("click", function () {
      setBreed(this.getAttribute("data-breed-btn"));
    });
  }

  var ageButtons = document.querySelectorAll("[data-age-btn]");
  for (var ai = 0; ai < ageButtons.length; ai++) {
    ageButtons[ai].addEventListener("click", function () {
      setAge(this.getAttribute("data-age-btn"));
    });
  }

  apply(current());
})();
