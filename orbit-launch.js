/* =========================================================
   Orbit Thirteen — launch sequence
   ========================================================= */

(function () {
  "use strict";

  const { reduceMotion, fireConfetti, Starfield } = window.Orbit13;

  document.body.insertAdjacentHTML(
    "beforeend",
    `<dialog class="launch-dialog" id="launchDialog" aria-label="Birthday launch sequence"><div class="launch-stage" id="launchStage"><canvas id="launchStars" class="launch-stars" aria-hidden="true"></canvas><div class="launch-rings" aria-hidden="true"><span></span><span></span><span></span></div><button class="launch-skip" id="launchSkip" type="button">Skip the countdown</button><p class="sr-only" id="launchLive" aria-live="assertive"></p><div class="launch-count" id="launchCount" aria-hidden="true">3</div><div class="launch-final" id="launchFinal" hidden><p class="launch-kicker">Lift-off confirmed</p><h2 id="launchTitle">Level <span class="launch-13">13</span><br>has entered<br>the chat.</h2><p class="launch-sub">Happy birthday, Rakshit. The universe just got a whole lot louder.</p><form method="dialog"><button class="btn btn-primary launch-continue" type="submit">Continue the mission</button></form></div></div></dialog>`
  );

  /* =========================================================
     LAUNCH DIALOG
     ========================================================= */

  const launchBtn = document.getElementById("launchBtn");
  const launchDialog = document.getElementById("launchDialog");
  const launchStage = document.getElementById("launchStage");
  const launchStarsCanvas = document.getElementById("launchStars");
  const launchCount = document.getElementById("launchCount");
  const launchFinal = document.getElementById("launchFinal");
  const launchSkip = document.getElementById("launchSkip");
  const launchLive = document.getElementById("launchLive");

  let launchField = null;
  let launchTimers = [];
  let launchFinished = false;

  function clearLaunchTimers() {
    launchTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    launchTimers = [];
  }

  function popCount(value) {
    launchCount.textContent = value;
    launchCount.classList.remove("is-popping");
    void launchCount.offsetWidth;
    launchCount.classList.add("is-popping");
    launchLive.textContent = value;
  }

  function showLaunchFinale() {
    if (launchFinished) return;
    launchFinished = true;
    clearLaunchTimers();
    launchCount.hidden = true;
    launchCount.classList.remove("is-popping");
    launchSkip.hidden = true;
    launchFinal.hidden = false;
    launchLive.textContent = "Lift-off! Level 13 has entered the chat. Happy birthday, Rakshit.";

    if (launchField) launchField.warpOn(1);
    fireConfetti(launchStage, { count: 200, power: 1.12, origin: { x: 0.5, y: 0.4 } });

    launchTimers.push(
      window.setTimeout(function () {
        if (launchField) launchField.warpOn(0.72);
        fireConfetti(launchStage, { count: 85, power: 0.9, origin: { x: 0.5, y: 0.34 } });
      }, 420)
    );
  }

  function startLaunch() {
    if (!launchDialog || launchDialog.open) return;

    launchFinished = false;
    clearLaunchTimers();
    launchCount.hidden = false;
    launchFinal.hidden = true;
    launchSkip.hidden = false;
    document.documentElement.classList.add("dialog-open");
    launchDialog.showModal();

    if (!launchField) {
      launchField = new Starfield(launchStarsCanvas, { density: 0.9 });
    }
    launchField.resize();
    if (launchField) {
      launchField.warp = 0;
      launchField.start();
    }

    if (reduceMotion) {
      showLaunchFinale();
      return;
    }

    const sequence = ["3", "2", "1"];
    let step = 0;

    function tick() {
      popCount(sequence[step]);
      step += 1;
      if (step < sequence.length) {
        launchTimers.push(window.setTimeout(tick, 760));
      } else {
        launchTimers.push(window.setTimeout(showLaunchFinale, 760));
      }
    }

    tick();
  }

  if (launchBtn && launchDialog) {
    launchBtn.addEventListener("click", startLaunch);

    launchSkip.addEventListener("click", function () {
      showLaunchFinale();
    });

    launchDialog.addEventListener("close", function () {
      clearLaunchTimers();
      document.documentElement.classList.remove("dialog-open");
      if (launchField) launchField.stop();
      launchCount.classList.remove("is-popping");
      const leftover = launchStage.querySelectorAll(".confetti-canvas");
      leftover.forEach(function (node) {
        node.remove();
      });
    });

    launchDialog.addEventListener("click", function (event) {
      if (event.target === launchDialog && !launchFinished) {
        launchDialog.close();
      }
    });
  }

})();
