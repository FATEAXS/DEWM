(function () {
  /* Per-row synchronized playback speed (0.5x | 1x | 1.5x) */
  document.querySelectorAll('[data-video-row]').forEach((row) => {
    const videos = Array.from(row.querySelectorAll('video'));
    const buttons = Array.from(row.querySelectorAll('.speed-btn'));

    // Keep videos inside a row synced when looping
    if (videos.length > 1) {
      videos[0].addEventListener('seeked', () => {
        if (videos[0].currentTime < 0.15) {
          videos.slice(1).forEach((v) => {
            if (Math.abs(v.currentTime - videos[0].currentTime) > 0.25) {
              v.currentTime = videos[0].currentTime;
            }
          });
        }
      });
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = parseFloat(btn.dataset.speed || '1');
        videos.forEach((v) => {
          v.playbackRate = rate;
        });
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
      });
    });
  });

  /* Interactive Threshold Curtain */
  const curtainWrap = document.getElementById('curtainWrap');
  const curtainTop = document.getElementById('curtainTop');
  const curtainDivider = document.getElementById('curtainDivider');
  const curtainHandle = document.getElementById('curtainHandle');
  const curtainRange = document.getElementById('curtainRange');

  if (curtainWrap && curtainTop && curtainDivider && curtainHandle && curtainRange) {
    function setCurtain(pct) {
      const p = Math.max(2, Math.min(98, pct));
      curtainTop.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      curtainDivider.style.left = `${p}%`;
      curtainHandle.style.left = `${p}%`;
      curtainRange.value = Math.round(p);
    }

    curtainRange.addEventListener('input', (e) => setCurtain(Number(e.target.value)));

    let dragging = false;
    function updateFromClientX(clientX) {
      const rect = curtainWrap.getBoundingClientRect();
      setCurtain(((clientX - rect.left) / rect.width) * 100);
    }
    curtainWrap.addEventListener('pointerdown', (e) => {
      dragging = true;
      curtainWrap.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    curtainWrap.addEventListener('pointermove', (e) => {
      if (dragging) updateFromClientX(e.clientX);
    });
    curtainWrap.addEventListener('pointerup', () => {
      dragging = false;
    });

    setCurtain(50);
  }

  /* Copy BibTeX button */
  const copyBibBtn = document.getElementById('copyBibBtn');
  const bibtexCode = document.getElementById('bibtexCode');
  if (copyBibBtn && bibtexCode) {
    copyBibBtn.addEventListener('click', () => {
      const text = bibtexCode.innerText.trim();
      navigator.clipboard.writeText(text).then(() => {
        copyBibBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBibBtn.textContent = 'Copy';
        }, 1600);
      });
    });
  }
})();
