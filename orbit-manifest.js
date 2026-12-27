/* =========================================================
   Orbit Thirteen — manifest + ticker content
   ========================================================= */

(function () {
  "use strict";

  const manifestItems = [
    ["Miami penthouse key", "Top floor. Ocean view. The private elevator only knows your name."],
    ["A Mercedes-AMG ONE", "Formula 1 brain with number plates. Put it on the wall for now."],
    ["A Jacob & Co. Bugatti watch", "A tiny Bugatti engine for your wrist. It actually moves."],
    ["Max Verstappen pace", "Lights out. Full send. Let them chase."],
    ["A rich imagination", "Big money starts as a big idea. Dream in penthouse sizes."],
    ["A signature look", "Wear the attitude. Let the room catch up."],
    ["One very loud “watch this”", "Ego fully charged. Talent arriving right behind it."],
    ["A black card (the real one comes later)", "Confidence first. The limit is a detail."],
    ["A private jet daydream", "Window seat, no queue, snack menu on demand."],
    ["Lights-out reactions", "When the moment starts, be already gone."],
    ["A single, drama-free life", "No girlfriend, no distractions. Just the next level."],
    ["A brave first million", "Count the idea first. The zeros will follow."],
    ["A whole lot of you", "Loud, rich in plans, funny, and exactly enough."]
  ];

  const list = document.getElementById("manifestList");
  if (list) {
    const fragment = document.createDocumentFragment();
    manifestItems.forEach(function (item, index) {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.className = "manifest-item";
      button.setAttribute("aria-pressed", "false");

      const num = document.createElement("span");
      num.className = "item-num";
      num.setAttribute("aria-hidden", "true");
      num.textContent = String(index + 1).padStart(2, "0");

      const body = document.createElement("span");
      body.className = "item-body";

      const title = document.createElement("span");
      title.className = "item-title";
      title.textContent = item[0];

      const copy = document.createElement("span");
      copy.className = "item-copy";
      copy.textContent = item[1];

      body.appendChild(title);
      body.appendChild(copy);

      const stamp = document.createElement("span");
      stamp.className = "item-stamp";
      stamp.setAttribute("aria-hidden", "true");
      stamp.textContent = "Pack";

      button.appendChild(num);
      button.appendChild(body);
      button.appendChild(stamp);
      li.appendChild(button);
      fragment.appendChild(li);
    });
    list.appendChild(fragment);
  }

  const tickerTrack = document.querySelector(".ticker-track");
  if (tickerTrack && tickerTrack.children.length === 1) {
    const clone = tickerTrack.firstElementChild.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    tickerTrack.appendChild(clone);
  }
})();
