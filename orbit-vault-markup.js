/* =========================================================
   Orbit Thirteen — the 13th floor markup
   ========================================================= */

(function () {
  "use strict";

  const letterSection = document.querySelector(".letter-section");
  if (!letterSection) return;

  /* ---------- decorative hero art ---------- */

  const heroArt = document.querySelector(".hero-art");
  if (heroArt) {
    heroArt.innerHTML = `<div class="orbit-panel">
      <div class="orbit-ring orbit-ring-a"></div>
      <div class="orbit-ring orbit-ring-b"></div>
      <div class="orbit-ring orbit-ring-c"></div>
      <span class="orbit-dot dot-a"></span>
      <span class="orbit-dot dot-b"></span>
      <span class="orbit-dot dot-c"></span>
      <span class="orbit-comet"></span>
      <span class="orbit-note note-a">Miami penthouse</span>
      <span class="orbit-note note-b">AMG ONE</span>
      <span class="orbit-note note-c">Max pace</span>
      <span class="orbit-note note-d">Jacob &amp; Co.</span>
      <div class="big-13">13</div>
      <div class="orbit-caption"><span>Orbit</span><span>No. 13</span></div>
    </div>`;
  }

  /* ---------- ticker copy ---------- */

  const tickerGroup = document.querySelector(".ticker-group");
  if (tickerGroup) {
    tickerGroup.innerHTML = `<span>Happy birthday Rakshit</span><span class="ticker-star">✦</span><span>Miami penthouse loading</span><span class="ticker-star">✦</span><span>AMG ONE dreams</span><span class="ticker-star">✦</span><span>Max Verstappen pace</span><span class="ticker-star">✦</span><span>Jacob &amp; Co. on the wrist</span><span class="ticker-star">✦</span><span>Single. Unbothered. Rich in plans.</span><span class="ticker-star">✦</span><span>Cake is a food group</span><span class="ticker-star">✦</span>`;
  }

  /* ---------- cake decoration ---------- */

  const cakeAssembly = document.getElementById("cakeAssembly");
  if (cakeAssembly) {
    cakeAssembly.insertAdjacentHTML(
      "beforeend",
      `<div class="cake-frosting" aria-hidden="true"></div><div class="cake-layer-top" aria-hidden="true"></div><div class="cake-layer-bottom" aria-hidden="true"><span class="cake-badge">13</span></div><div class="cake-plate" aria-hidden="true"></div>`
    );
    cakeAssembly.insertAdjacentHTML(
      "afterend",
      `<span class="stage-sparkle sparkle-a" aria-hidden="true">✦</span><span class="stage-sparkle sparkle-b" aria-hidden="true">✦</span><span class="stage-sparkle sparkle-c" aria-hidden="true">✦</span>`
    );
  }

  /* ---------- section markup ---------- */

  letterSection.insertAdjacentHTML(
    "beforebegin",
    `<section class="vault-section section" id="vault" aria-labelledby="vaultHeading">
      <div class="wrap vault-layout">
        <div class="vault-copy">
          <p class="section-tag"><span class="tag-dot" aria-hidden="true"></span> The 13th floor · members only</p>
          <h2 id="vaultHeading">The 13th floor <span class="vault-gold">is expecting you.</span></h2>
          <p>A Miami penthouse. A Mercedes-AMG ONE. A Jacob &amp; Co. Bugatti on the wrist. Max Verstappen pace. Zero distractions. <span class="vault-list">The universe checked your birthday file and said: “obviously.”</span></p>
          <p class="vault-note">One door stands between you and the rich list. It is ridiculous. Press it anyway.</p>
        </div>
        <div class="vault-card-wrap">
          <button class="vault-card" id="vaultBtn" type="button" aria-haspopup="dialog" aria-controls="vaultDialog">
            <span class="vault-card-top"><span>Orbit Thirteen</span><span class="vault-card-tier">Black · Member 013</span></span>
            <span class="vault-card-mid">
              <span class="vault-card-chip" aria-hidden="true"></span>
              <span class="vault-card-waves" aria-hidden="true"><span></span><span></span><span></span></span>
              <span class="vault-card-enter">Tap to enter ↗</span>
            </span>
            <span class="vault-card-number">13 · 1228 · 2026 · 0013</span>
            <span class="vault-card-emblem" aria-hidden="true">13</span>
            <span class="vault-card-holder">
              <span class="vault-card-label">Cardholder</span>
              <span class="vault-card-name">Rakshit Khanna</span>
            </span>
            <span class="vault-card-foot">
              <span><span class="vault-card-label">Member since</span>28 · 12 · 2026</span>
              <span><span class="vault-card-label">Status</span>Single &amp; unbothered</span>
            </span>
          </button>
          <p class="vault-hint">✦ Tap the black card. It knows your name.<span class="vault-fanfare">Warning: includes one tiny fanfare.</span></p>
        </div>
      </div>
    </section>`
  );

  /* ---------- dialog markup ---------- */

  document.body.insertAdjacentHTML(
    "beforeend",
    `<dialog class="vault-dialog" id="vaultDialog" aria-labelledby="vaultTitle">
      <div class="vault-stage" id="vaultStage">
        <button class="vault-close" id="vaultClose" type="button">Close</button>
        <div class="vault-doors" aria-hidden="true">
          <div class="vault-door vault-door-left"></div>
          <div class="vault-door vault-door-right"></div>
        </div>
        <div class="vault-floor" aria-hidden="true">
          <span class="vault-floor-label">Orbit 13 private elevator</span>
          <span class="vault-floor-number" id="vaultFloor">01</span>
          <span class="vault-floor-sub">Going up</span>
        </div>
        <div class="vault-reveal" id="vaultReveal" hidden>
          <p class="vault-eyebrow">Orbit 13 private access · Floor 13</p>
          <h2 id="vaultTitle">Welcome to <span class="vault-gold">the 13th floor,</span> Rakshit.</h2>
          <p class="vault-sub">The elevator only stops here for one person. The skyline is yours. So is the attitude.</p>
          <div class="rich-list">
            <div class="rich-list-head"><span>Official rich list</span><span>File no. 013</span></div>
            <ul class="rich-rows">
              <li class="rich-row"><span class="rich-key">Property</span><div><h3>Miami penthouse</h3><p>Top floor. Ocean view. A private elevator that only knows your name.</p></div></li>
              <li class="rich-row"><span class="rich-key">Garage</span><div><h3>Mercedes-AMG ONE</h3><p>Formula 1 brain. Road-legal teeth. Lights out and away you go.</p></div></li>
              <li class="rich-row"><span class="rich-key">Wrist</span><div><h3>Jacob &amp; Co. Bugatti Chiron Tourbillon</h3><p>A miniature Bugatti engine on your wrist. It actually moves.</p></div></li>
              <li class="rich-row"><span class="rich-key">Pace</span><div><h3>Max Verstappen mode</h3><p>Start first. Push flat out. Let them chase.</p></div></li>
              <li class="rich-row"><span class="rich-key">Status</span><div><h3>Single. Rich in plans. Unbothered.</h3><p>No girlfriend, no drama. Ego fully charged, attitude included.</p></div></li>
            </ul>
            <div class="rich-list-foot"><span>Certified · 28 December 2026</span><span class="rich-seal">Orbit 13 ✓</span></div>
          </div>
          <p class="rich-fineprint">Fine print: all assets are certified future plans. For now, enjoy the cake.</p>
          <div class="vault-actions">
            <button class="vault-share" id="vaultShare" type="button">Share this birthday <span aria-hidden="true">↗</span></button>
            <button class="vault-back" id="vaultBack" type="button">Back to the party</button>
            <span class="vault-share-note" id="vaultShareNote" role="status" aria-live="polite"></span>
          </div>
        </div>
      </div>
    </dialog>`
  );

})();
