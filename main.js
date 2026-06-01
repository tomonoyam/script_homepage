(() => {
  let current = 0;
  let typing = false;
  let typeTimer = null;

  const container = document.getElementById('scene-container');
  const narratorEl = document.getElementById('narrator');
  const nextBtn = document.getElementById('next-btn');
  const progressFill = document.getElementById('progress-fill');

  function renderScene(index) {
    const scene = SCENES[index];

    // Remove old scenes
    container.querySelectorAll('.scene').forEach(el => {
      el.classList.remove('active');
      setTimeout(() => el.remove(), 900);
    });

    // Build new scene div
    const div = document.createElement('div');
    div.className = 'scene';
    div.id = `scene-${scene.id}`;
    div.style.background = scene.bg || '#0d0520';

    // Label
    const label = document.createElement('div');
    label.className = 'scene-label';
    label.textContent = scene.label;
    div.appendChild(label);

    // SVG illustration
    const svgWrap = document.createElement('div');
    svgWrap.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;';
    svgWrap.innerHTML = scene.renderSVG();
    div.appendChild(svgWrap);

    container.appendChild(div);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => div.classList.add('active'));
    });

    // Progress
    const pct = (index / (SCENES.length - 1)) * 100;
    progressFill.style.width = pct + '%';

    // Typewriter narration
    typeNarration(scene.narration || '');

    // Last scene: change button
    if (index === SCENES.length - 1) {
      nextBtn.textContent = '最初から ↺';
    } else {
      nextBtn.textContent = '次へ ▶';
    }
  }

  function typeNarration(text) {
    clearTimeout(typeTimer);
    typing = true;
    nextBtn.disabled = true;
    narratorEl.textContent = '';

    // Remove old cursor
    const oldCursor = document.querySelector('.cursor');
    if (oldCursor) oldCursor.remove();

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    narratorEl.after(cursor);

    let i = 0;
    const speed = 28; // ms per char

    function tick() {
      if (i < text.length) {
        narratorEl.textContent += text[i];
        i++;
        typeTimer = setTimeout(tick, speed);
      } else {
        typing = false;
        nextBtn.disabled = false;
        cursor.remove();
      }
    }
    tick();
  }

  function skipTyping() {
    if (!typing) return;
    clearTimeout(typeTimer);
    typing = false;
    const scene = SCENES[current];
    narratorEl.textContent = scene.narration || '';
    nextBtn.disabled = false;
    const cursor = document.querySelector('.cursor');
    if (cursor) cursor.remove();
  }

  nextBtn.addEventListener('click', () => {
    if (typing) {
      skipTyping();
      return;
    }
    if (current === SCENES.length - 1) {
      current = 0;
    } else {
      current++;
    }
    renderScene(current);
  });

  // Click on narration area to skip typing too
  document.getElementById('text-box').addEventListener('click', skipTyping);

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      nextBtn.click();
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (typing) { skipTyping(); return; }
      if (current > 0) {
        current--;
        renderScene(current);
      }
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) nextBtn.click();
    else if (dx > 0 && current > 0 && !typing) { current--; renderScene(current); }
  }, { passive: true });

  // Init
  renderScene(0);
})();
