/* script.js — loader + fondo + lightbox para el póster */
(() => {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => setTimeout(() => loader?.classList.add('hidden'), 500));

  // Fondo simple
  const bgCanvas = document.getElementById('bgCanvas');
  if (bgCanvas){
    const ctx = bgCanvas.getContext('2d');
    function resize(){
      const w = innerWidth, h = innerHeight;
      bgCanvas.width = w * devicePixelRatio;
      bgCanvas.height = h * devicePixelRatio;
      bgCanvas.style.width = w + 'px';
      bgCanvas.style.height = h + 'px';
      ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
    }
    function draw(){
      const w = bgCanvas.width/devicePixelRatio, h = bgCanvas.height/devicePixelRatio;
      const g = ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#001621'); g.addColorStop(1,'#031a2a');
      ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
      requestAnimationFrame(draw);
    }
    addEventListener('resize', resize);
    resize(); requestAnimationFrame(draw);
  }

  // Lightbox para el póster
  const posterImg = document.getElementById('posterImg');
  const modal = document.getElementById('posterModal');
  const modalClose = document.getElementById('posterClose');

  function openModal(){
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(){
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  posterImg?.addEventListener('click', openModal);
  modalClose?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e)=>{ if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeModal(); });

  // Lightbox para el documento (Google Docs)
  const docTrigger = document.querySelector('.doc-trigger');
  const docModal = document.getElementById('docModal');
  const docClose = document.getElementById('docClose');
  function openDocModal(){
    docModal?.classList.add('open');
    docModal?.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeDocModal(){
    docModal?.classList.remove('open');
    docModal?.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }
  docTrigger?.addEventListener('click', (e)=>{ openDocModal(); });
  docClose?.addEventListener('click', closeDocModal);
  docModal?.addEventListener('click', (e)=>{ if (e.target === docModal) closeDocModal(); });
  document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeDocModal(); });

})();
