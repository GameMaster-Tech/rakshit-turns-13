/* =========================================================
   Orbit Thirteen — manifest + ticker content
   ========================================================= */

(function () {
  "use strict";

  const manifestItems = [
    ["Curiosity", "Ask the question nobody else thought to ask."],
    ["A hobby that makes no sense", "Make something just because it is fun."],
    ["One impossible trick", "Learn it until your friends say “wait, again.”"],
    ["A book that keeps you up late", "“One more chapter” is a completely valid bedtime."],
    ["A joke you can barely finish", "The kind that makes you laugh before the punchline."],
    ["One brave first try", "Try the thing before you feel completely ready."],
    ["A new friend", "Say hello first. It counts as a superpower."],
    ["Mud on your shoes", "Go outside. Get happily lost in something real."],
    ["One spectacular mistake", "It is proof that you tried something interesting."],
    ["A song on repeat", "Let it soundtrack the whole year. No apologies."],
    ["A promise to yourself", "Keep it, especially when it is kind."],
    ["A very serious dessert", "Birthday law says the calories do not count."],
    ["A whole lot of you", "Loud, curious, funny, and exactly enough."]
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
