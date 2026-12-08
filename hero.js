/* ============================================================
   HERO / HJEM PAGE (index.html only)

   The motion itself (title rising in, the bobbing arrow) is pure CSS in hero.css.
   This file only does two things:
     1. The pause/play button for the background video (an autoplaying video should
        always be stoppable — WCAG 2.2.2).
     2. Respects "reduce motion": if the visitor has that on, the video starts paused
        and just shows its poster frame.
   ============================================================ */
function initHero() {
  const video = document.querySelector('.hero__video');
  const button = document.querySelector('.hero__pause');
  if (!video || !button) return;

  function setPaused(paused) {
    if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
    button.textContent = paused ? '[ spill av ]' : '[ pause ]';
    button.setAttribute(
      'aria-label',
      paused ? 'Spill av bakgrunnsvideo' : 'Sett bakgrunnsvideo på pause'
    );
  }

  button.addEventListener('click', () => setPaused(!video.paused));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setPaused(true);
  }
}

initHero();
