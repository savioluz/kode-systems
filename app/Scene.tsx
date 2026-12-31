import { particles } from "./particles";
import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
const vertex = `
attribute vec4 p;
uniform float time,mode,scroll,scale;
uniform vec2 mouse;
varying vec4 color;
void main(){
float id=p.w, t=time, r=fract(sin(id*4167.1)*43758.54);
vec3 v=p.xyz;
bool dust=id<0.;
bool green=id>2.;
float edge=green?id-2.:id;
float a=.1*sin(t*.47)+mouse.x*.24;
float b=.06*cos(t*.54)-mouse.y*.19;
if(dust){
 v.y+=sin(t*.24+id)*.034;
 v.x+=.022*cos(t*.37+id);
 color=vec4(.79,1.,.38,.13+.65*pow(r,3.));
 if(id< -2.){
 v.y=-.46+.15*sin(v.x*3.+v.z*4.+t*.48)+.15*v.z;
 color=vec4(.7,1.,.23,.07+.22*r);
 }
}else{
 float bend=sin(mode*3.14159265);
 float rad=.47+.16*sin(id*58.+t);
 vec3 sphere=normalize(vec3(sin(id*630.),cos(id*139.),sin(id*267.)))*rad;
 vec3 ring=vec3(cos(id*240.)*rad,sin(id*240.)*rad*.54,.23*cos(id*12.));
 v=mix(v,sphere,clamp(mode,0.,1.));
 v=mix(v,ring,clamp(mode-1.,0.,1.));
 v.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*v.xz;
 v.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*v.yz;
 v.xy+=.008*vec2(cos(t*.56),sin(t*.85));
 float dist=distance(mouse,v.xy);
 v.xy+=normalize(v.xy-mouse+.0001)*exp(-dist*15.)*.052;
 v+=scroll*scroll*(sphere*1.55);
 v.xy+=bend*.06*vec2(cos(id*470.),sin(id*333.));
 float shimmer=.5+.5*sin(p.x*8.+p.y*5.-time*1.9);
 float alpha=.12+.37*edge+.27*shimmer+.16*r;
 color=vec4(green?vec3(.57+.26*r,1.,.005):vec3(.88,.95,1.),alpha);
}
gl_Position=vec4(v.xy*(1.+v.z*.24),v.z*.2,1.);
gl_PointSize=scale*(dust?.62+r*r*1.65:1.05+edge*.62+r*.78);
}`;
export default function Scene({
  mode,
  setMode,
  paused,
}: {
  mode: number;
  setMode: (n: number) => void;
  paused: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null),
    target = useRef(mode),
    freeze = useRef(paused);
  target.current = mode;
  freeze.current = paused;
  useEffect(() => {
    const el = canvas.current!,
      gl =
        innerWidth <= 1024
          ? null
          : el.getContext("webgl", {
              alpha: true,
              premultipliedAlpha: true,
              failIfMajorPerformanceCaveat: true,
            });
    if (!gl) return particles(el, target, freeze);
    const program = gl.createProgram()!;
    function shader(type: number, code: string) {
      const s = gl!.createShader(type)!;
      gl!.shaderSource(s, code);
      gl!.compileShader(s);
      gl!.attachShader(program, s);
    }
    shader(gl.VERTEX_SHADER, vertex);
    shader(
      gl.FRAGMENT_SHADER,
      `precision mediump float;varying vec4 color;void main(){float k=1.-smoothstep(.27,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(color.rgb*color.a*k,color.a*k);}`,
    );
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    const data: number[] = [];
    // Coordenadas das faces da marca no banner original
    function face(poly: number[][], green = 0) {
      let x0 = Math.min(...poly.map((p) => p[0])),
        x1 = Math.max(...poly.map((p) => p[0]));
      for (let x = x0; x <= x1; x += 0.69) {
        let ys: number[] = [];
        poly.forEach(([a, b], i) => {
          const [c, d] = poly[(i + 1) % poly.length];
          if (x >= Math.min(a, c) && x < Math.max(a, c))
            ys.push(b + ((x - a) * (d - b)) / (c - a));
        });
        for (let y = Math.min(...ys); y < Math.max(...ys); y += 0.69)
          point(x, y, 0, green);
      }
      function point(x: number, y: number, z: number, k: number) {
        const deep = z * 0.008;
        data.push(
          (x - 56) / 103 - deep * 0.57,
          (70 - y) / 103 - deep * 0.44,
          -deep,
          k + Math.random() * 0.85,
        );
      }
      poly.forEach(([x, y], i) => {
        const [a, b] = poly[(i + 1) % poly.length],
          n = Math.hypot(a - x, b - y) * 2.6;
        for (let j = 0; j < n; j++) {
          for (let z = 0; z <= 17; z += z === 0 ? 1 : 2)
            point(
              x + ((a - x) * j) / n,
              y + ((b - y) * j) / n,
              z,
              green + (z === 0 ? 0.98 : 0.08),
            );
        }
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
      2,
    );
    for (let i = 0; i < 5100; i++)
      data.push(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        i < 1150 ? -Math.random() : -2 - Math.random(),
      );
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 4, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    const loc = (n: string) => gl.getUniformLocation(program, n);
    const [tm, md, sc, sz, ms] = [
      "time",
      "mode",
      "scroll",
      "scale",
      "mouse",
    ].map(loc);
    let x = 0,
      y = 0,
      u = 0,
      v = 0,
      m = 0,
      frame = 0,
      last = -100,
      t = 0,
      visible = true;
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      x = ((e.clientX - b.left) / b.width) * 2 - 1;
      y = 1 - ((e.clientY - b.top) / b.height) * 2;
      if (Math.max(Math.abs(x), Math.abs(y)) > 1) x = y = 0;
    };
    const obs = new IntersectionObserver(([a]) => (visible = a.isIntersecting));
    obs.observe(el);
    window.addEventListener("pointermove", move);
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (
        !visible ||
        now - last < 32 ||
        !gl ||
        (freeze.current &&
          last > 0 &&
          m === target.current &&
          el.clientWidth === el.width / Math.min(devicePixelRatio, 2))
      )
        return;
      const w = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2));
      if (el.width !== w) {
        el.width = el.height = w;
        gl.viewport(0, 0, w, w);
      }
      if (!freeze.current) t += Math.min(0.06, (now - last) / 1000);
      last = now;
      u += (x - u) * 0.09;
      v += (y - v) * 0.09;
      m = freeze.current ? target.current : m + (target.current - m) * 0.085;
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(tm, t);
      gl.uniform2f(ms, freeze.current ? 0 : u, freeze.current ? 0 : v);
      gl.uniform1f(md, m);
      gl.uniform1f(
        sc,
        freeze.current
          ? 0
          : Math.min(
              1,
              Math.max(0, -el.getBoundingClientRect().top / el.clientWidth),
            ),
      );
      gl.uniform1f(sz, Math.max(0.85, w / 625));
      gl.drawArrays(gl.POINTS, 0, data.length / 4);
      el.style.opacity = "1";
    }
    draw(1);
    return () => {
      cancelAnimationFrame(frame);
      obs.disconnect();
      window.removeEventListener("pointermove", move);
      gl.deleteProgram(program);
    };
  }, []);
  return (
    <div className="scene">
      <div className="gridlines" />
      <div className="visual">
        <img src="/symbol.svg" alt="" className="fallback" />
        <canvas ref={canvas} aria-hidden="true" />
      </div>
      <div className="marks" aria-hidden="true">
        <span>+</span>
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>
      <div className="switch">
        <button
          aria-label="Visual anterior"
          onClick={() => setMode((mode + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <small aria-live="polite">
          0{mode + 1} <i>/</i> 03
        </small>
        <button
          aria-label="Próximo visual"
          onClick={() => setMode((mode + 1) % 3)}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
