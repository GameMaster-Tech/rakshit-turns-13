/* =========================================================
   Orbit Thirteen — countdown
   ========================================================= */

(function () {
  "use strict";

  const { fireConfetti } = window.Orbit13;

  /* =========================================================
     COUNTDOWN
     ========================================================= */

  const birthday = new Date(2026, 11, 28, 0, 0, 0, 0);
  const countdownEl = document.getElementById("countdown");
  const countdownLabel = document.getElementById("countdownLabel");
  const countdownNote = document.getElementById("countdownNote");
  const countdownDigits = document.getElementById("countdownDigits");
  const countdownUnlocked = document.getElementById("countdownUnlocked");
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  let autoCelebrated = false;

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function updateCountdown() {
    if (!countdownEl) return;
    const now = new Date();
    const diff = birthday.getTime() - now.getTime();

    if (diff > 0) {
      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      cdDays.textContent = pad2(days);
      cdHours.textContent = pad2(hours);
      cdMinutes.textContent = pad2(minutes);
      cdSeconds.textContent = pad2(seconds);
      countdownEl.classList.remove("is-unlocked");
      countdownDigits.hidden = false;
      countdownUnlocked.hidden = true;
      return;
    }

    const isBirthday = now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 28;
    countdownEl.classList.add("is-unlocked");
    countdownDigits.hidden = true;
    countdownUnlocked.hidden = false;

    if (isBirthday) {
      countdownLabel.textContent = "Level 13 unlocked";
      countdownNote.textContent = "Today is the day";
      countdownUnlocked.textContent = "Today is the day. Happy birthday, Rakshit!";
      if (!autoCelebrated) {
        autoCelebrated = true;
        window.setTimeout(function () {
          fireConfetti(document.getElementById("top"), { count: 130, power: 1, origin: { x: 0.5, y: 0.4 } });
        }, 850);
      }
    } else {
      countdownLabel.textContent = "Orbit 13 in progress";
      countdownNote.textContent = "28 December 2026";
      countdownUnlocked.textContent = "Level 13 unlocked. Happy birthday, Rakshit.";
    }
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
