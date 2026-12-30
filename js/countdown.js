/* COUNTDOWN — converts the chosen date into a live days/hours/minutes/seconds timer. */
window.Countdown = {
  start(config, onUnlock) {
    const target = new Date(config.unlockAt).getTime();
    const fields = {
      days: document.querySelector("#days"),
      hours: document.querySelector("#hours"),
      minutes: document.querySelector("#minutes"),
      seconds: document.querySelector("#seconds")
    };

    // Preview only exists as an intentional editing option in config.js.
    if (config.previewMode) {
      onUnlock(false);
      return;
    }

    if (!Number.isFinite(target)) {
      console.error("Invalid unlockAt in config.js. Use an ISO date with a time zone.");
      document.querySelector("#unlock-date").textContent = "Invalid unlock date.";
      return;
    }

    // Ceil prevents showing 00:00:00:00 before midnight actually arrives.
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000));
      fields.days.textContent = String(Math.floor(remaining / 86400)).padStart(2, "0");
      fields.hours.textContent = String(Math.floor(remaining / 3600) % 24).padStart(2, "0");
      fields.minutes.textContent = String(Math.floor(remaining / 60) % 60).padStart(2, "0");
      fields.seconds.textContent = String(remaining % 60).padStart(2, "0");

      if (Date.now() >= target) {
        window.clearInterval(interval);
        document.removeEventListener("visibilitychange", tick);
        onUnlock(watchedCountdown);
      }
    };

    // Compare actual time instead of decrementing a counter so background tabs stay accurate.
    const watchedCountdown = Date.now() < target;
    const interval = window.setInterval(tick, 200);
    document.addEventListener("visibilitychange", tick);
    tick();
  }
};
