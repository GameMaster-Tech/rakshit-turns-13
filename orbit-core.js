/* =========================================================
   Orbit Thirteen — starfield, confetti, countdown
   ========================================================= */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- small helpers ---------- */

  function hexToRgba(hex, alpha) {
    const clean = hex.replace("#", "");
    const value = parseInt(clean, 16);
    const r = (value >> 16) & 255;
    const g = (value >> 8) & 255;
    const b = value & 255;
    return "rgba(" + r + ", " + g + ", " + b + ", " + Math.max(0, Math.min(1, alpha)) + ")";
  }

  /* =========================================================
     STARFIELD
     ========================================================= */

  class Starfield {
    constructor(canvas, options) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.density = (options && options.density) || 1;
      this.stars = [];
      this.w = 1;
      this.h = 1;
      this.dpr = 1;
      this.warp = 0;
      this.running = false;
      this.raf = null;
      this.colors = ["#FFF7E8", "#FFF7E8", "#FFF7E8", "#FFF7E8", "#FFD84D", "#42E8C5", "#FF9BC2"];

      this.resize = this.resize.bind(this);
      this.frame = this.frame.bind(this);

      window.addEventListener("resize", this.resize);
      this.resize();
      if (!reduceMotion) this.start();
    }

    resize() {
      const rect = this.canvas.getBoundingClientRect();
      this.w = Math.max(1, rect.width);
      this.h = Math.max(1, rect.height);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.round(this.w * this.dpr);
      this.canvas.height = Math.round(this.h * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.makeStars();
      if (reduceMotion) this.draw(0, false);
    }

    makeStars() {
      const area = this.w * this.h;
      const count = Math.max(34, Math.min(190, Math.round((area / 9800) * this.density)));
      this.stars = [];
      for (let i = 0; i < count; i += 1) {
        this.stars.push({
          x: Math.random() * this.w,
          y: Math.random() * this.h,
          r: 0.6 + Math.random() * 1.7,
          z: 0.35 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.2,
          drift: (Math.random() - 0.5) * 0.08,
          color: this.colors[Math.floor(Math.random() * this.colors.length)]
        });
      }
    }

    start() {
      if (reduceMotion || this.running) return;
      this.running = true;
      this.raf = window.requestAnimationFrame(this.frame);
    }

    stop() {
      this.running = false;
      if (this.raf) window.cancelAnimationFrame(this.raf);
      this.raf = null;
    }

    warpOn(strength) {
      if (reduceMotion) return;
      this.warp = Math.max(this.warp, strength);
    }

    frame(now) {
      if (!this.running) return;
      this.draw(now, true);
      this.raf = window.requestAnimationFrame(this.frame);
    }

    draw(now, animate) {
      const ctx = this.ctx;
      const w = this.w;
      const h = this.h;
      ctx.clearRect(0, 0, w, h);

      if (animate) {
        this.warp *= 0.962;
        if (this.warp < 0.01) this.warp = 0;
      }

      const t = now * 0.001;

      for (let i = 0; i < this.stars.length; i += 1) {
        const s = this.stars[i];

        if (animate) {
          s.x += s.drift * s.z;
          s.y -= 0.035 * s.z;
          if (s.x < -4) s.x = w + 4;
          else if (s.x > w + 4) s.x = -4;
          if (s.y < -4) s.y = h + 4;
        }

        const twinkle = animate ? 0.58 + 0.42 * Math.sin(t * s.speed + s.phase) : 0.8;
        const alpha = (0.32 + s.z * 0.62) * twinkle;
        const r = s.r * (0.7 + s.z * 0.55);

        if (this.warp > 0.015) {
          const dx = s.x - w / 2;
          const dy = s.y - h / 2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + dx * this.warp * 0.55, s.y + dy * this.warp * 0.55);
          ctx.strokeStyle = hexToRgba(s.color, Math.min(0.85, alpha + this.warp * 0.35));
          ctx.lineWidth = r;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(s.color, Math.min(1, alpha + this.warp * 0.2));
        ctx.fill();
      }
    }
  }

  /* =========================================================
     CONFETTI
     ========================================================= */

  const CONFETTI_COLORS = ["#FFD84D", "#FF6B4A", "#42E8C5", "#FF9BC2", "#FFF7E8", "#6C4DFF"];

  function fireConfetti(originEl, options) {
    if (reduceMotion || !originEl) return;

    const opts = options || {};
    const count = opts.count || 140;
    const power = opts.power || 1;
    const spread = opts.spread || Math.PI * 2;
    const angleCenter = typeof opts.angle === "number" ? opts.angle : -Math.PI / 2;
    const isDialog = !!originEl.closest("dialog[open]");
    const host = isDialog ? originEl : document.body;

    const rect = isDialog ? host.getBoundingClientRect() : null;
    const w = isDialog ? Math.max(1, rect.width) : window.innerWidth;
    const h = isDialog ? Math.max(1, rect.height) : window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const canvas = document.createElement("canvas");
    canvas.className = isDialog ? "confetti-canvas" : "page-confetti";
    canvas.setAttribute("aria-hidden", "true");
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    host.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetRect = originEl.getBoundingClientRect();
    let ox;
    let oy;
    if (opts.origin) {
      ox = opts.origin.x * w;
      oy = opts.origin.y * h;
    } else {
      ox = targetRect.left + targetRect.width / 2 - (isDialog ? rect.left : 0);
      oy = targetRect.top + targetRect.height / 2 - (isDialog ? rect.top : 0);
    }
    ox = Math.max(0, Math.min(w, ox));
    oy = Math.max(0, Math.min(h, oy));

    const particles = [];
    for (let i = 0; i < count; i += 1) {
      const angle = spread >= Math.PI * 2 ? Math.random() * Math.PI * 2 : angleCenter + (Math.random() - 0.5) * spread;
      const speed = (1.8 + Math.random() * 6.6) * power;
      const size = 6 + Math.random() * 8;
      particles.push({
        x: ox + (Math.random() - 0.5) * 12,
        y: oy + (Math.random() - 0.5) * 12,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 1.4,
        vy: Math.sin(angle) * speed - 1.35 * Math.random() * power,
        gravity: 0.066 + Math.random() * 0.05,
        drag: 0.992,
        width: size * (0.55 + Math.random() * 0.8),
        height: size * (0.6 + Math.random() * 0.7),
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rotation: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.32,
        wobble: Math.random() * Math.PI * 2,
        shape: Math.random() < 0.26 ? "circle" : "rect"
      });
    }

    const duration = opts.duration || 2700;
    const fadeLength = 620;
    const start = performance.now();

    function frame(now) {
      const elapsed = now - start;
      ctx.clearRect(0, 0, w, h);
      const fadeStart = duration - fadeLength;
      const alpha = elapsed > fadeStart ? Math.max(0, 1 - (elapsed - fadeStart) / fadeLength) : 1;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.vx += Math.sin(elapsed * 0.006 + p.wobble) * 0.02;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.width / 2, p.height / 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        }
        ctx.restore();
      }

      if (elapsed < duration) {
        window.requestAnimationFrame(frame);
      } else {
        canvas.remove();
      }
    }

    window.requestAnimationFrame(frame);
  }

  /* =========================================================
     STAR CANVASES
     ========================================================= */

  const pageStarsCanvas = document.getElementById("stars");
  if (pageStarsCanvas) {
    new Starfield(pageStarsCanvas, { density: 1 });
  }


  window.Orbit13 = {
    reduceMotion: reduceMotion,
    fireConfetti: fireConfetti,
    Starfield: Starfield
  };
})();
