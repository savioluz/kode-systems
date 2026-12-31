// Projeção leve para navegadores sem aceleração WebGL.
export function particles(
  el: HTMLCanvasElement,
  target: { current: number },
  freeze: { current: boolean },
) {
  const ctx = el.getContext("2d");
  if (!ctx) return;
  const c = ctx,
    points: number[][] = [];
  function face(poly: number[][], green = 0) {
    const path = new Path2D();
    poly.forEach(([x, y]) => path.lineTo(x, y));
    path.closePath();
    for (let x = 0; x < 115; x += 1.02)
      for (let y = 0; y < 142; y += 1.02) {
        if (c.isPointInPath(path, x, y))
          points.push([x, y, 0, green, Math.random()]);
      }
    poly.forEach(([x, y], i) => {
      const [u, v] = poly[(i + 1) % poly.length],
        n = Math.hypot(u - x, v - y);
      for (let j = 0; j < n; j += 0.62)
        for (let z = 0; z <= 12; z += 2)
          points.push([
            x + ((u - x) * j) / n,
            y + ((v - y) * j) / n,
            z,
            green + 2,
            Math.random(),
          ]);
    });
  }
  face([
    [0, 32],
    [53, 0],
    [53, 50],
    [5, 81],
    [5, 119],
    [0, 122],
  ]);
  face([
    [8, 83],
    [33, 67],
    [114, 116],
    [72, 141],
    [8, 102],
  ]);
  face(
    [
      [54, 55],
      [82, 35],
      [114, 54],
      [82, 74],
    ],
    1,
  );
  let px = 0,
    py = 0,
    dx = 0,
    dy = 0,
    frame = 0,
    last = -100,
    t = 0,
    m = 0,
    visible = true;
  const obs = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
  obs.observe(el);
  function move(e: PointerEvent) {
    const b = el.getBoundingClientRect();
    px = ((e.clientX - b.left) / b.width - 0.5) * 640;
    py = ((e.clientY - b.top) / b.height - 0.5) * 640;
    if (Math.abs(px) > 320 || Math.abs(py) > 320) px = py = 0;
  }
  window.addEventListener("pointermove", move);
  let prevScroll = -1;
  function draw(now: number) {
    frame = requestAnimationFrame(draw);
    if (!visible || now - last < 45) return;
    if (
      last > 0 &&
      Math.abs(m - target.current) < 0.005 &&
      prevScroll === scrollY &&
      Math.abs(px - dx) + Math.abs(py - dy) < 1 &&
      el.width === Math.round(el.clientWidth * Math.min(1.6, devicePixelRatio))
    )
      return;
    prevScroll = scrollY;
    const w = Math.round(el.clientWidth * Math.min(1.6, devicePixelRatio));
    if (freeze.current && last > 0 && m === target.current && el.width === w)
      return;
    if (el.width !== w) el.width = el.height = w;
    if (!freeze.current) t += Math.min(0.07, (now - last) * 0.001);
    last = now;
    dx = freeze.current ? 0 : dx + (px - dx) * 0.09;
    dy = freeze.current ? 0 : dy + (py - dy) * 0.09;
    m = freeze.current ? target.current : m + (target.current - m) * 0.12;
    const k = w / 640,
      s = freeze.current
        ? 0
        : Math.min(
            1,
            Math.max(0, -el.getBoundingClientRect().top / el.clientWidth),
          ) ** 2;
    c.setTransform(k, 0, 0, k, w / 2, w / 2);
    c.clearRect(-320, -320, 640, 640);
    const glow = c.createRadialGradient(92, -46, 0, 92, -46, 150);
    glow.addColorStop(0, "#bdff0040");
    glow.addColorStop(1, "#bdff0000");
    c.fillStyle = glow;
    c.fillRect(-100, -200, 365, 330);
    c.fillStyle = "#c1ff32";
    for (let i = 0; i < 900; i++) {
      let x = Math.sin(i * 83.27) * 310,
        y = Math.cos(i * 61.48) * 285;
      c.globalAlpha = 0.23 + 0.21 * Math.sin(i + t);
      c.fillRect(x, y + 8 * Math.cos(i + t * 0.6), i % 7 === 0 ? 2 : 1, 1.4);
    }
    c.strokeStyle = "#bfff00";
    c.lineWidth = 0.55;
    for (let j = 0; j < 21; j++) {
      c.beginPath();
      c.globalAlpha = 0.13;
      for (let x = -320; x < 320; x += 6) {
        let y = 83 + 57 * Math.sin(x * 0.011 + j * 0.068 + t * 0.46) + j * 3;
        c.lineTo(x, y);
        if ((x + 320) % 30 === 0) c.fillRect(x, y, 1.7, 1.7);
      }
      c.stroke();
    }
    const a = 0.09 * Math.sin(t * 0.51) + dx * 0.0009,
      b = 0.05 * Math.cos(t * 0.61) + dy * 0.0007;
    let prev = -1;
    for (let i = 0; i < points.length; i++) {
      const [u, v, z, g, r] = points[i],
        xx = (u - 56) * 3.05,
        yy = (v - 70) * 3.05;
      let x = xx * Math.cos(a) - z * (1.8 + a * 4) + yy * a * 0.19,
        y =
          yy * Math.cos(b) +
          z * (1.32 - b * 3) +
          xx * b * 0.31 +
          5 * Math.sin(t * 0.85);
      const f = Math.min(1, m + s),
        rr = m > 1 ? 155 + Math.sin(i * 1.5) * 45 : 160 * Math.sqrt(r);
      if (f > 0.001) {
        x += (rr * Math.cos(i * 2.4 + t * 0.25) * (1 + s) - x) * f;
        y +=
          (rr *
            Math.sin(i * 2.4 + t * 0.25) *
            (1 + s) *
            (1 - 0.46 * Math.max(0, m - 1)) -
            y) *
          f;
      }
      if (dx || dy) {
        let l = Math.hypot(x - dx, y - dy);
        if (l < 70) {
          x += (x - dx) * (1 - l / 70);
          y += (y - dy) * (1 - l / 70);
        }
      }
      if (prev !== g) {
        c.fillStyle = g % 2 ? "#bfff00" : "#eef6ff";
        prev = g;
      }
      c.globalAlpha =
        g >= 2
          ? z
            ? 0.31 + 0.34 * r
            : 0.99
          : 0.34 + 0.35 * r + 0.24 * Math.sin(u * 0.075 + v * 0.04 - t * 1.5);
      let size = g >= 2 ? 1.48 : 1.4 + r * 0.85;
      c.fillRect(x, y, size, size);
    }
    el.classList.add("cpu");
    el.style.opacity = "1";
  }
  draw(1);
  return () => {
    window.removeEventListener("pointermove", move);
    obs.disconnect();
    cancelAnimationFrame(frame);
  };
}
