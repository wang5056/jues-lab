// Film controls. Nothing else on the site needs a script.
(function () {
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var start = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  // Calls back with true when the film comes into view and false when it leaves.
  var watch = function (v, f) { if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { f(e[e.length - 1].isIntersecting); }).observe(v); };

  // The opening film: plays by itself, rests when it is out of view, stops when asked.
  var film = document.getElementById('film'), toggle = document.getElementById('filmtoggle'), wanted = !calm;
  if (film && toggle) {
    var label = function () { toggle.className = film.paused ? 'paused' : ''; toggle.setAttribute('aria-label', film.paused ? 'Play the film' : 'Pause the film'); };
    if (calm) { film.removeAttribute('autoplay'); film.pause(); } // the first frame shows all three robots
    toggle.hidden = false;
    toggle.addEventListener('click', function () { wanted = film.paused; if (wanted) start(film); else film.pause(); });
    film.addEventListener('play', label); film.addEventListener('pause', label); label();
    watch(film, function (seen) { if (!seen) film.pause(); else if (wanted && film.paused) start(film); });
  }

  // Clips: a still until asked. A mouse passing over plays one; a click, or the word in the caption, starts and stops it.
  var clips = [].slice.call(document.querySelectorAll('.clip video'));
  var only = function (v) { clips.forEach(function (o) { if (o !== v) o.pause(); }); start(v); };
  clips.forEach(function (v) {
    var b = document.createElement('button'), held = false, timer; b.type = 'button';
    var say = function (w) { b.textContent = w; b.setAttribute('aria-label', w + ' film: ' + v.getAttribute('aria-label')); }; say('Play');
    (v.parentNode.querySelector('figcaption') || v.parentNode).appendChild(b);
    var flip = function () { if (v.paused || !held) { held = true; only(v); } else { held = false; v.pause(); } say(held ? 'Pause' : 'Play'); };
    b.addEventListener('click', flip); v.addEventListener('click', flip);
    v.addEventListener('pause', function () { held = false; say('Play'); });
    if (!calm && window.matchMedia('(hover: hover)').matches) {
      // a short wait, so that scrolling past does not start (and download) every film
      v.addEventListener('mouseenter', function () { timer = setTimeout(function () { if (v.paused) only(v); }, 250); });
      v.addEventListener('mouseleave', function () { clearTimeout(timer); if (!held) v.pause(); });
    }
    watch(v, function (seen) { if (!seen) v.pause(); });
  });
})();
