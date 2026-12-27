/* =========================================================
   Orbit Thirteen — the 13th floor surprise vault
   ========================================================= */

(function () {
  "use strict";

  const { reduceMotion, fireConfetti } = window.Orbit13;

  /* ---------- behavior ---------- */

  const vaultBtn = document.getElementById("vaultBtn");
  const dialog = document.getElementById("vaultDialog");
  const stage = document.getElementById("vaultStage");
  const reveal = document.getElementById("vaultReveal");
  const floorEl = document.getElementById("vaultFloor");
  const closeBtn = document.getElementById("vaultClose");
  const backBtn = document.getElementById("vaultBack");
  const shareBtn = document.getElementById("vaultShare");
  const shareNote = document.getElementById("vaultShareNote");
  if (!vaultBtn || !dialog || !stage || !reveal || !floorEl) return;

  let floorTimer = null;
  let revealTimer = null;
  let burstTimers = [];

  function clearTimers() {
    if (floorTimer) {
      window.clearInterval(floorTimer);
      floorTimer = null;
    }
    if (revealTimer) {
      window.clearTimeout(revealTimer);
      revealTimer = null;
    }
    burstTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    burstTimers = [];
  }

  function playFanfare() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;
    try {
      const ctx = new AudioCtor();
      if (ctx.state === "suspended" && ctx.resume) ctx.resume();
      const master = ctx.createGain();
      master.gain.value = 0.06;
      master.connect(ctx.destination);
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach(function (freq, i) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i % 2 ? "triangle" : "sine";
        osc.frequency.value = freq;
        const start = now + i * 0.085;
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.9, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
        osc.connect(gain);
        gain.connect(master);
        osc.start(start);
        osc.stop(start + 0.5);
      });
      const bass = ctx.createOscillator();
      const bassGain = ctx.createGain();
      bass.type = "sine";
      bass.frequency.setValueAtTime(160, now);
      bass.frequency.exponentialRampToValueAtTime(52, now + 0.28);
      bassGain.gain.setValueAtTime(0.65, now);
      bassGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
      bass.connect(bassGain);
      bassGain.connect(master);
      bass.start(now);
      bass.stop(now + 0.45);
      window.setTimeout(function () {
        try {
          if (ctx.close) ctx.close();
        } catch (error) {}
      }, 1800);
    } catch (error) {}
  }

  function finishReveal() {
    if (!dialog.open) return;
    floorEl.textContent = "13";
    reveal.hidden = false;
    void stage.offsetWidth;
    stage.classList.add("is-open");
    playFanfare();
    if (reduceMotion) return;
    burstTimers.push(
      window.setTimeout(function () {
        if (!dialog.open) return;
        fireConfetti(stage, { count: 170, power: 1.18, spread: Math.PI * 2, origin: { x: 0.5, y: 0.4 } });
      }, 480)
    );
    burstTimers.push(
      window.setTimeout(function () {
        if (!dialog.open) return;
        fireConfetti(stage, { count: 90, power: 0.95, spread: Math.PI * 2, origin: { x: 0.5, y: 0.3 } });
      }, 980)
    );
  }

  function openVault() {
    if (dialog.open) return;
    clearTimers();
    stage.classList.remove("is-open");
    reveal.hidden = true;
    floorEl.textContent = "01";
    shareNote.textContent = "";
    dialog.showModal();
    document.documentElement.classList.add("dialog-open");

    if (reduceMotion) {
      finishReveal();
      return;
    }

    let floor = 1;
    floorTimer = window.setInterval(function () {
      floor += 1;
      if (floor >= 13) {
        window.clearInterval(floorTimer);
        floorTimer = null;
        floorEl.textContent = "13";
        revealTimer = window.setTimeout(finishReveal, 320);
      } else {
        floorEl.textContent = String(floor).padStart(2, "0");
      }
    }, 95);
  }

  function closeVault() {
    if (dialog.open) dialog.close();
  }

  dialog.addEventListener("close", function () {
    clearTimers();
    document.documentElement.classList.remove("dialog-open");
    stage.classList.remove("is-open");
    reveal.hidden = true;
    stage.querySelectorAll(".confetti-canvas").forEach(function (node) {
      node.remove();
    });
  });

  vaultBtn.addEventListener("click", openVault);
  closeBtn.addEventListener("click", closeVault);
  backBtn.addEventListener("click", closeVault);

  if (shareBtn) {
    shareBtn.addEventListener("click", function () {
      const url = "https://rakshit-turns-13.vercel.app/";
      const payload = {
        title: "Rakshit Turns 13 · Orbit Thirteen",
        text: "Thirteen trips around the sun. Big money plans. Max pace. Miami views. Open the launch bay.",
        url: url
      };
      if (navigator.share) {
        navigator
          .share(payload)
          .then(function () {
            shareNote.textContent = "Sent. Go make someone's day.";
          })
          .catch(function (error) {
            if (error && error.name === "AbortError") return;
            shareNote.textContent = "Could not open sharing. Copy the link from the address bar.";
          });
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(url)
          .then(function () {
            shareNote.textContent = "Link copied. Send it to someone with taste.";
          })
          .catch(function () {
            shareNote.textContent = url;
          });
        return;
      }
      shareNote.textContent = url;
    });
  }
})();
