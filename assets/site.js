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
