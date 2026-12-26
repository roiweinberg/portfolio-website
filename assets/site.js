// Scroll reveal for elements marked .reveal (progressive enhancement; v1 behaviour)
(function(){
  var els = [].slice.call(document.querySelectorAll('.reveal'));
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){ e.classList.add('in-view'); }); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in-view'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  els.forEach(function(e){ io.observe(e); });
})();

// Case study images: scroll reveal + click-to-zoom lightbox (v1 behaviour)
(function(){
  var imgs = [].slice.call(document.querySelectorAll('.visual img'));
  if(!imgs.length) return;

  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    imgs.forEach(function(i){ io.observe(i); });
  } else {
    imgs.forEach(function(i){ i.classList.add('in-view'); });
  }

  var overlay = document.createElement('div');
  overlay.className = 'lightbox';
  var big = document.createElement('img');
  overlay.appendChild(big);
  document.body.appendChild(overlay);
  imgs.forEach(function(img){
    img.addEventListener('click', function(){
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      overlay.classList.add('active');
    });
  });
  overlay.addEventListener('click', function(){ overlay.classList.remove('active'); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') overlay.classList.remove('active'); });
})();

// Carousel: scroll-snap track + prev/next buttons + dots
(function(){
  document.querySelectorAll('.carousel').forEach(function(c){
    var track = c.querySelector('.carousel-track');
    var slides = [].slice.call(c.querySelectorAll('.carousel-slide'));
    var dotsWrap = c.querySelector('.carousel-dots');
    var prev = c.querySelector('[data-dir="-1"]');
    var next = c.querySelector('[data-dir="1"]');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dots = slides.map(function(_, i){
      var d = document.createElement('button');
      d.type = 'button'; d.className = 'carousel-dot';
      d.setAttribute('aria-label', 'Go to image ' + (i + 1));
      d.addEventListener('click', function(){ go(i); });
      dotsWrap.appendChild(d);
      return d;
    });
    function current(){
      return Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / (slides[0].offsetWidth + 16))));
    }
    function go(i){
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    }
    function update(){
      var i = current();
      dots.forEach(function(d, k){ if(k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    }
    prev.addEventListener('click', function(){ go(current() - 1); });
    next.addEventListener('click', function(){ go(current() + 1); });
    track.addEventListener('scroll', function(){ window.requestAnimationFrame(update); }, { passive: true });
    c.addEventListener('keydown', function(e){
      if(e.key === 'ArrowLeft'){ go(current() - 1); }
      if(e.key === 'ArrowRight'){ go(current() + 1); }
    });
    window.addEventListener('resize', update);
    update();
  });
})();
