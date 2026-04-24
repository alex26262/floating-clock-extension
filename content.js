// Floating Digital Clock - Edge Extension
// Injects a persistent clock on every page, swaps corners on hover near top-right

(function () {
  // Prevent duplicate injection (e.g. on dynamic page reloads)
  if (document.getElementById('floating-clock-widget')) return;

  // ── Create the clock element ──────────────────────────────────────────────
  const clock = document.createElement('div');
  clock.id = 'floating-clock-widget';
  clock.classList.add('clock-right');

  clock.innerHTML = `
    <span id="floating-clock-time">00:00</span>
    <span id="floating-clock-dot">:</span>
    <span id="floating-clock-seconds">00</span>
  `;

  document.body.appendChild(clock);

  // ── Clock tick ────────────────────────────────────────────────────────────
  function updateClock() {
    const now = new Date();

    let hours   = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Format with leading zeros
    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    document.getElementById('floating-clock-time').textContent = `${hh}:${mm}`;
    document.getElementById('floating-clock-seconds').textContent = ss;
  }

  updateClock(); // Set immediately, don't wait 1 second
  setInterval(updateClock, 1000);

  // ── Corner swap logic ─────────────────────────────────────────────────────
  // The "trigger zone" is the top-right corner of the viewport.
  // When the mouse enters that zone, move the clock to the top-left.
  // When the mouse leaves the zone AND is no longer over the clock itself, restore.

  const TRIGGER_WIDTH  = 180; // px from right edge
  const TRIGGER_HEIGHT = 60;  // px from top edge

  let isInCorner = false;

  document.addEventListener('mousemove', function (e) {
    const vw = window.innerWidth;
    const inTriggerZone =
      e.clientX >= vw - TRIGGER_WIDTH &&
      e.clientY <= TRIGGER_HEIGHT;

    if (inTriggerZone && !isInCorner) {
      isInCorner = true;
      clock.classList.remove('clock-right');
      clock.classList.add('clock-left');
    } else if (!inTriggerZone && isInCorner) {
      // Only move back if mouse is also not hovering the clock in its new position
      const rect = clock.getBoundingClientRect();
      const overClock =
        e.clientX >= rect.left && e.clientX <= rect.right &&
        e.clientY >= rect.top  && e.clientY <= rect.bottom;

      if (!overClock) {
        isInCorner = false;
        clock.classList.remove('clock-left');
        clock.classList.add('clock-right');
      }
    }
  });

  // Also restore when mouse leaves the window entirely
  document.addEventListener('mouseleave', function () {
    isInCorner = false;
    clock.classList.remove('clock-left');
    clock.classList.add('clock-right');
  });

})();
