'use strict';

function createPrologue(onFinish) {
  const overlay = document.querySelector('.intro');
  const canvas = overlay.querySelector('canvas');
  const context = canvas.getContext('2d');
  const skip = overlay.querySelector('button');
  const content = document.querySelector('#page');
  const forest = new Image();
  const rabbit = new Image();
  forest.src = 'assets/forest.webp';
  rabbit.src = 'assets/rabbit.webp';
  const motes = Array.from({length: 82}, (_, i) => ({
    x: (i * 259.1) % 1774,
    y: 125 + (i * 93.21) % 600,
    size: 1 + (i % 4) * .53
  }));
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
  const mix = (start, end, f) => start + (end - start) * f;

  // The atlas supplies textures for the joints, in the coordinates of drawing 2.
  // Cache them offscreen once to avoid clipping the large atlas on every frame.
  let rig;
  function prepareRig() {
    function sprite(region, path, decorate) {
      const [x, y, w, h] = region;
      const layer = document.createElement('canvas');
      layer.width = w;
      layer.height = h;
      const brush = layer.getContext('2d');
      brush.translate(-x, -y);
      brush.clip(new Path2D(path));
      brush.drawImage(rabbit, 0, 0);
      if (decorate) decorate(brush);
      return (c, px, py) => c.drawImage(layer, x - px, y - py);
    }
    return {
      ears: sprite([437, 7, 123, 110],
        'M442 30 L493 7 L553 8 L555 84 Q548 98 530 113 L439 103Z'),
      head: sprite([515, 79, 104, 91],
        'M522 150 Q510 126 532 102 L549 84 L556 80 L616 80 L616 164 L582 168 Q547 163 522 150'),
      coat: sprite([465, 149, 132, 149],
        'M468 255 L513 177 L524 153 Q555 152 586 166 L595 206 L585 216 L577 245 L576 286 L566 268 L549 279 Q534 265 520 272 L487 292 L478 269Z',
        brush => {
          // Continue the velvet underneath the moving front leg.
          const velvet = brush.createLinearGradient(502, 208, 555, 241);
          velvet.addColorStop(0, '#561522');
          velvet.addColorStop(.55, '#79232e');
          velvet.addColorStop(1, '#42111b');
          brush.fillStyle = velvet;
          brush.fill(new Path2D('M512 193 Q529 178 545 200 L552 229 L560 267 L543 278 L505 252 L507 220Z'));
          brush.strokeStyle = '#cd9052';
          brush.lineWidth = 1.6;
          brush.stroke(new Path2D('M514 198 Q531 178 545 201 M499 240 L526 253 Q513 257 499 240'));
        }),
      paw: sprite([504, 187, 58, 91],
        'M511 212 Q514 188 530 191 Q551 193 543 226 Q561 245 555 269 Q547 283 533 268 L532 257 Q502 245 511 212'),
      watch: sprite([577, 172, 77, 109],
        'M578 221 L610 176 L641 170 L657 222 L651 282 L585 282 Q575 255 578 221'),
      tail: sprite([429, 271, 47, 73],
        'M465 275 Q476 302 464 335 Q431 341 429 308 L429 276Z'),
      thigh: sprite([457, 252, 93, 90],
        'M466 273 L485 292 Q517 269 527 271 Q548 276 543 303 Q532 327 498 339 Q453 346 466 273'),
      foot: sprite([477, 321, 90, 26],
        'M478 337 Q512 320 547 324 Q565 328 564 345 L477 345Z')
    };
  }

  // Time, hip coordinates and tangents (pixels/second). A grounded hold
  // compresses the legs before each continuous ballistic arc.
  const route = [
    [0, 384, 550, 0, 0], [.81, 384, 550, 0, 0],
    [1.08, 392, 550, 65, 0], [1.22, 433, 497, 493, -622],
    [1.51, 581, 405, 508, 0], [1.78, 718, 496, 490, 641],
    [1.91, 765, 550, 80, 0], [2.04, 771, 550, 20, 0],
    [2.19, 779, 550, 120, 0], [2.34, 836, 472, 545, -820],
    [2.68, 1025, 332, 557, 0], [3.02, 1194, 483, 365, 876],
    [3.34, 1260, 868, 70, 1530], [4.16, 1260, 1100, 0, 0]
  ];
  // Angles in world space, in degrees. Ears and watch lag behind the spine.
  // t, spine, gaze, ears, arm, thigh, foot, watch, scale
  const keys = [
    [0, 0, 43, 32, -4, 0, 0, -9, 1],
    [.38, -2, 48, 37, -6, 0, 0, -12, 1],
    [.62, -3, -6, 4, -3, 0, 0, -6, 1],
    [.78, 0, 0, -9, 0, 0, 0, 2, 1],
    [1.07, 34, 17, -23, 10, 0, 0, 10, 1],
    [1.22, 22, -6, -32, -33, 50, 96, 16, 1],
    [1.37, 33, -4, -41, -59, 71, 144, 23, 1],
    [1.51, 52, 5, -38, -65, 80, 158, 18, 1],
    [1.66, 68, 32, -16, -32, 63, 119, 9, 1],
    [1.78, 62, 37, 7, 4, 28, 46, -8, 1],
    [1.91, 40, 26, 11, 1, 0, 0, -10, 1],
    [2.05, 21, 10, -7, -7, 0, 0, 3, 1],
    [2.19, 34, 16, -21, 2, 0, 0, 6, 1],
    [2.36, 16, -12, -40, -37, 50, 110, 17, 1],
    [2.52, 31, -8, -47, -61, 76, 149, 20, 1],
    [2.68, 61, 15, -31, -66, 88, 167, 18, 1],
    [2.88, 102, 56, 12, -39, 106, 200, 4, .96],
    [3.06, 136, 95, 54, -24, 136, 235, -12, .85],
    [3.34, 155, 127, 90, -19, 158, 260, -23, .68],
    [4.16, 155, 127, 90, -19, 158, 260, -23, .68]
  ];
  function sample(table, time, channels) {
    let n = 0;
    while (n < table.length - 2 && time > table[n + 1][0]) n++;
    const a = table[n], b = table[n + 1];
    const span = b[0] - a[0], u = clamp((time - a[0]) / span);
    function tangent(i, j) {
      if (table === route) return table[i][j + 2];
      if (!i || i === table.length - 1) return 0;
      const last = table[i - 1], now = table[i], next = table[i + 1];
      const left = (now[j] - last[j]) / (now[0] - last[0]);
      const right = (next[j] - now[j]) / (next[0] - now[0]);
      return left * right <= 0 ? 0 : 2 * left * right / (left + right);
    }
    return Array.from({length: channels}, (_, index) => {
      const j = index + 1;
      return mix(a[j], b[j], smooth(u)) + span * u * (1 - u) *
        ((1 - u) * tangent(n, j) - u * tangent(n + 1, j));
    });
  }
  function drawRabbit(t, x, y, mobileScale) {
    const c = context;
    const [spine, gaze, ears, arm, leg, foot, watch, size] = sample(keys, t, 8);
    const rad = Math.PI / 180;
    const height = clamp((550 - y) / 180);
    c.save();
    c.translate(x + 16, 605);
    c.scale(mobileScale * (1 - height * .32), .16 * mobileScale);
    const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 155);
    shadow.addColorStop(0, 'rgba(22,8,37,' + (.64 - .47 * height) * (1 - smooth((x - 840) / 180)) + ')');
    shadow.addColorStop(1, 'rgba(22,8,37,0)');
    c.fillStyle = shadow;
    c.fillRect(-155, -155, 310, 310);
    c.restore();

    c.save();
    if (t > 2.58) {
      c.clip(new Path2D('M0 0V590H1040C1131 620 1195 648 1264 643C1395 648 1470 592 1530 572H1774V0Z'));
    }
    c.translate(x, 603 + (y - 603) * mobileScale);
    c.scale(size * mobileScale, size * mobileScale);
    function joint(dx, dy, angle, draw) {
      c.save();
      c.translate(dx, dy);
      c.rotate(angle * rad);
      draw();
      c.restore();
    }
    function fur(x, y, w, h) {
      c.save();
      c.beginPath();
      c.ellipse(x, y, w, h, 0, 0, 2 * Math.PI);
      c.clip();
      c.drawImage(rabbit, 489, 293, 41, 26, x - w, y - h, 2 * w, 2 * h);
      c.restore();
    }
    function hindLeg(far) {
      const swing = leg * (far ? .85 : 1);
      joint(far ? 23 : 0, far ? -3 : 0, swing, () => {
        if (far) c.scale(.94, .99);
        joint(-8, 46, foot - swing, () => rig.foot(c, 498, 332));
        rig.thigh(c, 506, 286);
      });
    }
    hindLeg(true);
    joint(0, 0, spine * .64, () => {
      rig.tail(c, 506, 286);
      fur(-2, 4, 40, 34);
    });
    hindLeg(false);
    joint(0, 0, spine, () => {
      // Far foreleg holds the watch by the ring. The dial hangs freely.
      joint(64, -68, watch - spine * .5, () => rig.watch(c, 582, 223));
      fur(38, -49, 32, 46);
      fur(48, -134, 32, 22);
      rig.coat(c, 506, 286);
      joint(53, -132, gaze - spine, () => {
        joint(-15, -52, ears - gaze, () => rig.ears(c, 540, 100));
        rig.head(c, 559, 154);
      });
      joint(22, -78, arm - spine, () => rig.paw(c, 528, 208));
    });
    c.restore();
  }

  function draw(t) {
    const c = context;
    const [x, y] = sample(route, t, 2);
    const width = canvas.width;
    const height = canvas.height;
    const zoom = smooth((t - 3.14) / .97);
    const fit = Math.max(width / 1774, height / 887);
    const k = fit * (1 + .09 * smooth(t / 2.9) + zoom ** 2 * 5);
    const half = width / (2 * k);
    const follow = 425 + 384 * smooth((t - .91) / 1.1) + 451 * smooth((t - 2.09) / 1.10);
    const focus = mix(follow, x + 46 * (1 - smooth((t - 2.7) / .45)), .63 * (1 - smooth((t - 2.9) / .3)));
    const center = Math.min(1774 - half, Math.max(half, focus));
    const top = Math.min(887 - height / k, mix(443.5, 613, zoom) - height / (2 * k));
    c.setTransform(k, 0, 0, k, width / 2 - center * k, -top * k);
    c.drawImage(forest, 0, 0);
    const mobileScale = Math.min(1, width / (fit * 421));
    if (t < 3.34) drawRabbit(t, x, y, mobileScale);
    c.save();
    c.fillStyle = '#ffe6a1';
    c.shadowColor = '#ffbd57';
    c.shadowBlur = 8;
    for (const m of motes) {
      c.beginPath();
      c.globalAlpha = .52 + .44 * Math.sin(t * 3 + m.x);
      c.arc(m.x + Math.sin(t + m.y) * 14, m.y - t * 15, m.size, 0, Math.PI * 2);
      c.fill();
    }
    if (t > 3.01) {
      const p = (t - 3.01) / .95;
      for (let i = 0; i < 46; i++) {
        const a = i * 2.4;
        const r = (60 + i % 9 * 19) * p;
        c.beginPath();
        c.globalAlpha = clamp(1 - p);
        c.arc(1240 + r * Math.cos(a), 590 + r * Math.sin(a) - 95 * p, 2, 0, 7);
        c.fill();
      }
    }
    c.restore();
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.fillStyle = 'rgba(28,18,47,' + smooth((t - 3.62) / .51) + ')';
    c.fillRect(0, 0, width, height);
  }

  let tween;
  let session = 0;
  let timeout;
  function resize() {
    const dpr = Math.min(devicePixelRatio, 2, 2100 / Math.max(innerWidth, innerHeight));
    canvas.width = Math.round(overlay.clientWidth * dpr);
    canvas.height = Math.round(overlay.clientHeight * dpr);
  }
  function finish() {
    if (overlay.hidden) return;
    session++;
    tween?.kill();
    clearTimeout(timeout);
    window.removeEventListener('resize', resize);
    overlay.hidden = true;
    content.inert = false;
    document.body.classList.remove('playing-intro');
    onFinish();
  }
  async function play(replay = false) {
    if (!overlay.hidden) return;
    if (!context || !window.gsap) return onFinish();
    const id = ++session;
    if (replay) window.scrollTo({top: 0, behavior: 'instant'});
    content.inert = true;
    overlay.hidden = false;
    document.body.classList.add('playing-intro');
    window.addEventListener('resize', resize);
    timeout = setTimeout(finish, 8000);
    if (replay) skip.focus({preventScroll: true});
    try {
      await Promise.all([forest.decode(), rabbit.decode()]);
      if (id !== session) return;
      rig ??= prepareRig();
      resize();
      draw(0);
      const clock = {time: 0};
      tween = gsap.to(clock, {
        time: 4.16, duration: 4.16, ease: 'none',
        onUpdate: () => draw(clock.time),
        onComplete: finish
      });
    } catch {
      if (id === session) finish();
    }
  }

  skip.addEventListener('click', finish);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') finish();
  });
  return play;
}
