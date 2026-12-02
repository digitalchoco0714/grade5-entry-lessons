/**
 * 초등 5학년 엔트리 수업용 인터랙티브 PPT 공통 스크립트
 */
(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const counterEl = document.getElementById('slideCounter');
  const progressEl = document.getElementById('progressFill');
  const tipToggleBtn = document.getElementById('tipToggleBtn');
  const tipDrawer = document.getElementById('teacherTipDrawer');
  const tipContent = document.getElementById('teacherTipContent');
  const tipCloseBtn = document.getElementById('tipCloseBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  let currentIndex = 0;

  function updateTeacherTip(index) {
    if (!tipContent) return;
    const slide = slides[index];
    const tipText = slide.getAttribute('data-tip') || '이 슬라이드에 등록된 교사용 팁이 없습니다.';
    tipContent.innerHTML = tipText;
  }

  function showSlide(index) {
    if (index < 0 || index >= slides.length) return;
    slides[currentIndex].classList.remove('active');
    currentIndex = index;
    slides[currentIndex].classList.add('active');

    if (counterEl) {
      counterEl.textContent = `${currentIndex + 1} / ${slides.length}`;
    }
    if (progressEl) {
      const pct = ((currentIndex + 1) / slides.length) * 100;
      progressEl.style.width = `${pct}%`;
    }
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === slides.length - 1;

    updateTeacherTip(currentIndex);
    history.replaceState(null, '', `#slide=${currentIndex + 1}`);
  }

  function toggleTip() {
    if (!tipDrawer || !tipToggleBtn) return;
    const isOpen = tipDrawer.classList.toggle('open');
    tipToggleBtn.classList.toggle('active', isOpen);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  // 빈칸 채우기 클릭 이벤트
  document.querySelectorAll('.blank-box').forEach((box) => {
    const placeholder = box.textContent.trim();
    const answer = box.getAttribute('data-answer') || '';
    box.addEventListener('click', () => {
      const revealed = box.classList.toggle('revealed');
      box.textContent = revealed ? answer : placeholder;
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
  if (tipToggleBtn) tipToggleBtn.addEventListener('click', toggleTip);
  if (tipCloseBtn) tipCloseBtn.addEventListener('click', toggleTip);
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

  document.addEventListener('keydown', (e) => {
    const tag = e.target.tagName.toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      showSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showSlide(currentIndex - 1);
    } else if (e.key === 'Home') {
      showSlide(0);
    } else if (e.key === 'End') {
      showSlide(slides.length - 1);
    } else if (e.key.toLowerCase() === 't') {
      toggleTip();
    } else if (e.key.toLowerCase() === 'f') {
      toggleFullscreen();
    }
  });

  // 해시에서 초기 슬라이드 복원
  const hashMatch = window.location.hash.match(/slide=(\d+)/);
  const startIdx = hashMatch ? Math.max(0, Math.min(slides.length - 1, parseInt(hashMatch[1], 10) - 1)) : 0;
  showSlide(startIdx);
})();
