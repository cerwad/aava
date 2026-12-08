document.querySelectorAll('[data-since]').forEach(function (el) {
    el.textContent = new Date().getFullYear() - Number(el.dataset.since);
});

(function () {
    var c = document.querySelector('.carousel');
    if (!c) return;

    var stage = c.querySelector('.carousel-stage') || c;
    var slides = Array.prototype.slice.call(c.querySelectorAll('.slide'));
    var N = slides.length;
    if (!N) return;

    var imgs = slides.map(function (s) { return s.querySelector('img'); });
    var captions = slides.map(function (s) {
        var fc = s.querySelector('figcaption');
        return fc ? fc.textContent.trim() : '';
    });
    var ratios = imgs.map(function (img) {
        var w = Number(img.getAttribute('width')) || img.naturalWidth || 3;
        var h = Number(img.getAttribute('height')) || img.naturalHeight || 2;
        return w / h;
    });

    var captionEl = c.querySelector('.carousel-caption');
    var dotsWrap = c.querySelector('.dots');
    var pauseBtn = c.querySelector('.pause');
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var index = 0;
    var timer = null;
    var userPaused = reduced;
    var hoverPaused = false;
    var focusPaused = false;
    var lastD = slides.map(function () { return 0; });

    slides.forEach(function (slide, n) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', 'Photo ' + (n + 1) + ' sur ' + N);
        btn.addEventListener('click', function () {
            go(n, true);
            reset();
        });
        dotsWrap.appendChild(btn);

        slide.addEventListener('click', function () {
            if (n !== index) {
                go(n, true);
                reset();
            }
        });
    });

    var dotBtns = dotsWrap.querySelectorAll('button');

    function signedDist(k, active) {
        var d = (k - active) % N;
        if (d > N / 2) d -= N;
        if (d <= -N / 2) d += N;
        return d;
    }

    function layout(animate) {
        var stageH = stage.clientHeight || 360;
        var stageW = stage.clientWidth || window.innerWidth;
        var maxW = stageW * 0.78;
        var gap = stageW <= 680 ? 12 : 22;
        var peekScale = 0.86;
        var farScale = 0.78;

        var widths = ratios.map(function (ar, k) {
            var w = stageH * ar;
            var h = stageH;
            if (w > maxW) {
                w = maxW;
                h = w / ar;
            }
            imgs[k].style.width = Math.round(w) + 'px';
            imgs[k].style.height = Math.round(h) + 'px';
            return w;
        });

        var w0 = widths[index];
        var prevIdx = (index - 1 + N) % N;
        var nextIdx = (index + 1) % N;
        var leftOuter = -(w0 / 2 + gap + widths[prevIdx] * peekScale);
        var rightOuter = w0 / 2 + gap + widths[nextIdx] * peekScale;

        slides.forEach(function (slide, k) {
            var d = signedDist(k, index);
            var tx = 0;
            var sc = 1;

            if (d === 0) {
                tx = 0;
                sc = 1;
            } else if (d === -1) {
                tx = -(w0 / 2 + gap + (widths[k] * peekScale) / 2);
                sc = peekScale;
            } else if (d === 1) {
                tx = w0 / 2 + gap + (widths[k] * peekScale) / 2;
                sc = peekScale;
            } else if (d < -1) {
                tx = leftOuter - gap - (widths[k] * farScale) / 2;
                sc = farScale;
            } else {
                tx = rightOuter + gap + (widths[k] * farScale) / 2;
                sc = farScale;
            }

            var wrapTeleport = Math.abs(d) >= 2 && Math.abs(lastD[k]) >= 2 && (d > 0) !== (lastD[k] > 0);
            if (!animate || wrapTeleport) {
                slide.classList.add('no-anim');
            }

            slide.classList.toggle('on', d === 0);
            slide.classList.toggle('peek', Math.abs(d) === 1);
            slide.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
            slide.style.transform = 'translate(calc(-50% + ' + Math.round(tx) + 'px), -50%) scale(' + sc + ')';

            if (Math.abs(d) <= 1) {
                imgs[k].removeAttribute('loading');
            }

            if (!animate || wrapTeleport) {
                void slide.offsetWidth;
                slide.classList.remove('no-anim');
            }

            lastD[k] = d;
        });
    }

    function go(n, animate) {
        index = ((n % N) + N) % N;
        layout(animate !== false);
        if (captionEl) {
            captionEl.textContent = captions[index];
        }
        dotBtns.forEach(function (btn, k) {
            btn.setAttribute('aria-current', k === index ? 'true' : 'false');
        });
    }

    function syncPauseBtn() {
        if (!pauseBtn) return;
        pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
        pauseBtn.setAttribute('aria-label', userPaused ? 'Relancer le diaporama' : 'Mettre le diaporama en pause');
        pauseBtn.textContent = userPaused ? '▶' : '❚❚';
    }

    function stop() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    function start() {
        stop();
        if (!userPaused && !hoverPaused && !focusPaused) {
            timer = setInterval(function () {
                go(index + 1, true);
            }, 6000);
        }
    }

    function reset() {
        start();
    }

    c.querySelector('.prev').addEventListener('click', function () {
        go(index - 1, true);
        reset();
    });

    c.querySelector('.next').addEventListener('click', function () {
        go(index + 1, true);
        reset();
    });

    if (pauseBtn) {
        pauseBtn.addEventListener('click', function () {
            userPaused = !userPaused;
            syncPauseBtn();
            start();
        });
    }

    c.addEventListener('mouseenter', function () {
        hoverPaused = true;
        stop();
    });

    c.addEventListener('mouseleave', function () {
        hoverPaused = false;
        start();
    });

    c.addEventListener('focusin', function () {
        focusPaused = true;
        stop();
    });

    c.addEventListener('focusout', function (e) {
        if (!c.contains(e.relatedTarget)) {
            focusPaused = false;
            start();
        }
    });

    c.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(index - 1, true);
            reset();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(index + 1, true);
            reset();
        }
    });

    var touchX = 0;
    var touchY = 0;
    c.addEventListener('touchstart', function (e) {
        touchX = e.changedTouches[0].clientX;
        touchY = e.changedTouches[0].clientY;
    }, { passive: true });

    c.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].clientX - touchX;
        var dy = e.changedTouches[0].clientY - touchY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            go(dx < 0 ? index + 1 : index - 1, true);
            reset();
        }
    }, { passive: true });

    window.addEventListener('resize', function () {
        layout(false);
    });

    syncPauseBtn();
    go(0, false);
    start();
})();
