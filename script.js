document.documentElement.classList.add('js');

(function () {
    var toggle = document.querySelector('.nav-toggle');
    var nav = document.getElementById('nav-menu');
    if (!toggle || !nav) return;

    function setOpen(open) {
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    }

    toggle.addEventListener('click', function () {
        setOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener('resize', function () {
        if (window.innerWidth > 640 && nav.classList.contains('is-open')) {
            setOpen(false);
        }
    });
})();

document.querySelectorAll('[data-since]').forEach(function (el) {
    el.textContent = new Date().getFullYear() - Number(el.dataset.since);
});

var openLightbox = (function () {
    var dialog = null;
    var imgEl = null;
    var captionEl = null;
    var prevBtn = null;
    var nextBtn = null;
    var closeBtn = null;
    var items = [];
    var current = 0;
    var triggerEl = null;
    var onCloseCb = null;

    function ensureDialog() {
        if (dialog) return;

        dialog = document.createElement('dialog');
        dialog.className = 'lightbox';
        dialog.setAttribute('aria-label', 'Visionneuse photo');
        dialog.innerHTML =
            '<button type="button" class="lightbox-close" aria-label="Fermer la visionneuse">✕</button>' +
            '<button type="button" class="lightbox-prev" aria-label="Photo précédente">‹</button>' +
            '<button type="button" class="lightbox-next" aria-label="Photo suivante">›</button>' +
            '<div class="lightbox-body">' +
            '<figure class="lightbox-figure">' +
            '<img class="lightbox-img" alt="">' +
            '<figcaption class="lightbox-caption"></figcaption>' +
            '</figure>' +
            '</div>';

        imgEl = dialog.querySelector('.lightbox-img');
        captionEl = dialog.querySelector('.lightbox-caption');
        prevBtn = dialog.querySelector('.lightbox-prev');
        nextBtn = dialog.querySelector('.lightbox-next');
        closeBtn = dialog.querySelector('.lightbox-close');

        closeBtn.addEventListener('click', function () {
            dialog.close();
        });

        prevBtn.addEventListener('click', function () {
            show(current - 1);
        });

        nextBtn.addEventListener('click', function () {
            show(current + 1);
        });

        dialog.addEventListener('click', function (e) {
            if (e.target === dialog) {
                dialog.close();
            }
        });

        dialog.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowLeft' && items.length > 1) {
                e.preventDefault();
                show(current - 1);
            } else if (e.key === 'ArrowRight' && items.length > 1) {
                e.preventDefault();
                show(current + 1);
            }
        });

        var touchX = 0;
        var touchY = 0;
        dialog.addEventListener('touchstart', function (e) {
            touchX = e.changedTouches[0].clientX;
            touchY = e.changedTouches[0].clientY;
        }, { passive: true });

        dialog.addEventListener('touchend', function (e) {
            if (items.length <= 1) return;
            var dx = e.changedTouches[0].clientX - touchX;
            var dy = e.changedTouches[0].clientY - touchY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                show(dx < 0 ? current + 1 : current - 1);
            }
        }, { passive: true });

        dialog.addEventListener('close', function () {
            var cb = onCloseCb;
            var target = triggerEl;
            onCloseCb = null;
            triggerEl = null;
            if (cb) {
                target = cb(current) || target;
            }
            if (target && typeof target.focus === 'function') {
                try {
                    target.focus({ preventScroll: true });
                } catch (err) {
                    target.focus();
                }
            }
        });

        document.body.appendChild(dialog);
    }

    function show(idx) {
        if (!items.length) return;
        current = ((idx % items.length) + items.length) % items.length;
        var item = items[current];
        imgEl.src = item.src;
        imgEl.alt = item.alt || '';
        captionEl.textContent = item.caption || '';
        var single = items.length <= 1;
        prevBtn.hidden = single;
        nextBtn.hidden = single;
    }

    return function (list, startIndex, trigger, onClose) {
        if (!list || !list.length) return;
        ensureDialog();
        items = list;
        triggerEl = trigger || null;
        onCloseCb = onClose || null;
        show(startIndex || 0);
        if (!dialog.open) {
            dialog.showModal();
        }
        closeBtn.focus();
    };
})();

document.querySelectorAll('.gallery').forEach(function (gallery) {
    var figures = Array.prototype.slice.call(gallery.querySelectorAll('figure'));
    var items = [];
    var targets = [];

    figures.forEach(function (fig) {
        var img = fig.querySelector('img');
        if (!img) return;
        var fc = fig.querySelector('figcaption');
        var caption = fc ? fc.textContent.trim() : '';
        items.push({
            src: img.getAttribute('src') || img.src,
            alt: img.alt || '',
            caption: caption
        });
        targets.push(img);
    });

    targets.forEach(function (img, idx) {
        var label = items[idx].caption || items[idx].alt || 'photo';
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', 'Agrandir : ' + label);
        img.addEventListener('click', function () {
            openLightbox(items, idx, img);
        });
        img.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(items, idx, img);
            }
        });
    });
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
    var lightboxOpen = false;
    var lastD = slides.map(function () { return 0; });
    var carouselItems = slides.map(function (s, k) {
        return {
            src: imgs[k].getAttribute('src') || imgs[k].src,
            alt: imgs[k].alt || '',
            caption: captions[k]
        };
    });

    function openSlideLightbox() {
        lightboxOpen = true;
        stop();
        openLightbox(carouselItems, index, imgs[index], function (closedIdx) {
            lightboxOpen = false;
            if (closedIdx !== index) {
                go(closedIdx, false);
            }
            start();
            return imgs[index];
        });
    }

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
            } else {
                openSlideLightbox();
            }
        });

        imgs[n].addEventListener('keydown', function (e) {
            if ((e.key === 'Enter' || e.key === ' ') && n === index) {
                e.preventDefault();
                openSlideLightbox();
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
            imgs[k].setAttribute('tabindex', d === 0 ? '0' : '-1');
            if (d === 0) {
                imgs[k].setAttribute('role', 'button');
                imgs[k].setAttribute('aria-label', 'Agrandir : ' + (captions[k] || imgs[k].alt || 'photo'));
            } else {
                imgs[k].removeAttribute('role');
                imgs[k].removeAttribute('aria-label');
            }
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
        if (!userPaused && !hoverPaused && !focusPaused && !lightboxOpen) {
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
