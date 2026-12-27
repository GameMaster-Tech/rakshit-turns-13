/* =========================================================
   Orbit Thirteen — manifest, cake bay, wish machine
   ========================================================= */

(function () {
  "use strict";

  const { fireConfetti } = window.Orbit13;

  /* =========================================================
     MANIFEST
     ========================================================= */

  const manifestItems = Array.prototype.slice.call(document.querySelectorAll(".manifest-item"));
  const manifestCount = document.getElementById("manifestCount");
  const ringFill = document.getElementById("ringFill");
  const progressCard = document.getElementById("progressCard");
  const manifestTitle = document.getElementById("manifestTitle");
  const manifestText = document.getElementById("manifestText");
  const resetManifest = document.getElementById("resetManifest");
  const RING_CIRCUMFERENCE = 2 * Math.PI * 54;

  function updateManifest(celebrate) {
    if (!manifestItems.length) return;
    const packed = manifestItems.filter(function (item) {
      return item.getAttribute("aria-pressed") === "true";
    }).length;

    manifestCount.textContent = String(packed);
    ringFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - packed / manifestItems.length));
    resetManifest.hidden = packed === 0;
    progressCard.classList.toggle("is-complete", packed === manifestItems.length);

    if (packed === 0) {
      manifestTitle.textContent = "Cargo bay empty";
      manifestText.textContent = "Start stamping. Your orbit kit is waiting.";
    } else if (packed === manifestItems.length) {
      manifestTitle.textContent = "Cargo full. You are cleared for orbit 13.";
      manifestText.textContent = "Every essential is packed. Go make this year a good one.";
    } else {
      manifestTitle.textContent = packed === 1 ? "One essential packed" : packed + " essentials packed";
      manifestText.textContent =
        packed >= 10
          ? "So close. The launch pad is getting excited."
          : "Looking good. Keep stamping the essentials.";
    }

    if (celebrate && packed === manifestItems.length) {
      fireConfetti(progressCard, { count: 135, power: 1 });
    }
  }

  if (manifestItems.length) {
    ringFill.style.strokeDasharray = String(RING_CIRCUMFERENCE);
    ringFill.style.strokeDashoffset = String(RING_CIRCUMFERENCE);

    manifestItems.forEach(function (item) {
      item.addEventListener("click", function () {
        const wasPacked = item.getAttribute("aria-pressed") === "true";
        const nextState = !wasPacked;
        item.setAttribute("aria-pressed", String(nextState));
        const stamp = item.querySelector(".item-stamp");
        if (stamp) stamp.textContent = nextState ? "Packed" : "Pack";
        updateManifest(nextState);
      });
    });

    resetManifest.addEventListener("click", function () {
      manifestItems.forEach(function (item) {
        item.setAttribute("aria-pressed", "false");
        const stamp = item.querySelector(".item-stamp");
        if (stamp) stamp.textContent = "Pack";
      });
      updateManifest(false);
      manifestItems[0].focus({ preventScroll: true });
    });

    updateManifest(false);
  }

  /* =========================================================
     CAKE BAY
     ========================================================= */

  const CANDLE_COUNT = 13;
  const candlesEl = document.getElementById("candles");
  const cakeStatus = document.getElementById("cakeStatus");
  const cakeWish = document.getElementById("cakeWish");
  const relightBtn = document.getElementById("relightBtn");
  const cakeStage = document.querySelector(".cake-stage");
  const cakeAssembly = document.getElementById("cakeAssembly");

  function countLitCandles() {
    if (!candlesEl) return 0;
    return CANDLE_COUNT - candlesEl.querySelectorAll(".candle.is-out").length;
  }

  function updateCakeStatus(celebrate) {
    const lit = countLitCandles();
    const allOut = lit === 0;

    cakeStatus.textContent = allOut
      ? "Wish launched! 13 of 13 flames out."
      : lit + " flame" + (lit === 1 ? "" : "s") + " still dancing";
    cakeStatus.classList.toggle("is-done", allOut);
    cakeWish.hidden = !allOut;
    relightBtn.hidden = !allOut;
    cakeStage.classList.toggle("is-celebrating", allOut);

    if (allOut && celebrate) {
      fireConfetti(cakeAssembly, { count: 150, power: 1.06 });
      window.setTimeout(function () {
        fireConfetti(cakeAssembly, { count: 70, power: 0.82 });
      }, 360);
    }
  }

  function blowCandle(button) {
    if (button.classList.contains("is-out")) return;
    button.classList.add("is-out");
    button.setAttribute("aria-pressed", "true");
    button.setAttribute("aria-label", button.dataset.candle + " is out");
    updateCakeStatus(true);
  }

  if (candlesEl) {
    for (let i = 1; i <= CANDLE_COUNT; i += 1) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "candle";
      button.dataset.candle = "Candle " + i;
      button.setAttribute("aria-label", "Blow out candle " + i);
      button.setAttribute("aria-pressed", "false");
      button.innerHTML =
        '<span class="candle-flame" aria-hidden="true"></span>' +
        '<span class="candle-wick" aria-hidden="true"></span>' +
        '<span class="candle-stick" aria-hidden="true"></span>';
      button.addEventListener("click", function () {
        blowCandle(button);
      });
      candlesEl.appendChild(button);
    }

    relightBtn.addEventListener("click", function () {
      const candles = candlesEl.querySelectorAll(".candle");
      candles.forEach(function (candle, index) {
        candle.classList.remove("is-out");
        candle.setAttribute("aria-pressed", "false");
        candle.setAttribute("aria-label", "Blow out candle " + (index + 1));
        candle.dataset.candle = "Candle " + (index + 1);
      });
      updateCakeStatus(false);
      candles[0].focus({ preventScroll: true });
    });

    updateCakeStatus(false);
  }

  /* =========================================================
     WISH MACHINE
     ========================================================= */

  const dispatches = [
    { type: "Birthday dare", kind: "dare", text: "Eat dessert first today. Birthday law is completely on your side." },
    { type: "Orbit forecast", kind: "forecast", text: "Your year ahead contains: one brilliant idea, two unexpected friendships, and an unreasonable amount of laughter." },
    { type: "Power-up", kind: "powerup", text: "New ability unlocked: walking into a room and immediately making it more fun." },
    { type: "Birthday dare", kind: "dare", text: "Send a voice note to a friend. Make it dramatic. Announce that you are thirteen now." },
    { type: "Orbit forecast", kind: "forecast", text: "A puzzle you cannot solve today will make perfect sense next week. Keep the puzzle." },
    { type: "Permission slip", kind: "permission", text: "You are officially allowed to be a beginner at something new. No talent required." },
    { type: "Birthday dare", kind: "dare", text: "Invent a holiday. Name it after yourself. Celebrate it with snacks." },
    { type: "Power-up", kind: "powerup", text: "Secret weapon: asking for help. Use it whenever. It never runs out." },
    { type: "Orbit forecast", kind: "forecast", text: "A very good song, a very good book, and one very late night are heading your way." },
    { type: "Permission slip", kind: "permission", text: "You do not have to be great at everything. You only have to be curious." },
    { type: "Birthday dare", kind: "dare", text: "Give your next sandwich a ridiculous name and serve it with total confidence." },
    { type: "Power-up", kind: "powerup", text: "Ability activated: making a boring day interesting with one weirdly specific fact." },
    { type: "Orbit forecast", kind: "forecast", text: "This is your main-character year. The plot gets good from here." }
  ];

  const transmitBtn = document.getElementById("transmitBtn");
  const transmission = document.getElementById("transmission");
  const ticketType = document.getElementById("ticketType");
  const ticketText = document.getElementById("ticketText");
  const ticketSerial = document.getElementById("ticketSerial");
  let dispatchBag = [];
  let lastDispatchIndex = -1;
  let ticketNumber = 1;
  let spinTimer = null;

  function refillBag() {
    dispatchBag = dispatches.map(function (_, index) {
      return index;
    });
    for (let i = dispatchBag.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = dispatchBag[i];
      dispatchBag[i] = dispatchBag[j];
      dispatchBag[j] = temp;
    }
  }

  function nextDispatch() {
    if (!dispatchBag.length) refillBag();
    let index = dispatchBag.pop();
    if (index === lastDispatchIndex && dispatchBag.length) {
      const j = Math.floor(Math.random() * dispatchBag.length);
      const other = dispatchBag[j];
      dispatchBag[j] = index;
      index = other;
    }
    lastDispatchIndex = index;
    return dispatches[index];
  }

  if (transmitBtn) {
    transmitBtn.addEventListener("click", function () {
      const dispatch = nextDispatch();
      ticketNumber += 1;
      ticketNumber = ticketNumber > 999 ? 1 : ticketNumber;

      ticketType.textContent = dispatch.type;
      ticketType.dataset.type = dispatch.kind;
      ticketText.textContent = dispatch.text;
      ticketSerial.textContent = "No. " + String(ticketNumber).padStart(3, "0");

      transmission.classList.remove("is-printing");
      void transmission.offsetWidth;
      transmission.classList.add("is-printing");

      transmitBtn.classList.add("is-spinning");
      if (spinTimer) window.clearTimeout(spinTimer);
      spinTimer = window.setTimeout(function () {
        transmitBtn.classList.remove("is-spinning");
      }, 420);
    });
  }
})();
