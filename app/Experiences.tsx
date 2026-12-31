"use client";
import { useRef, useState } from "react";
import {
  Sun,
  Timer,
  RotateCcw,
  ArrowDown,
  ShoppingBag,
  Route,
} from "lucide-react";
export function Horizon({ mode }: { mode: number }) {
  return (
    <div className="nx-horizon" data-mode={mode} aria-hidden="true">
      <svg
        viewBox="0 0 1440 850"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient id="hue">
            <stop stopColor="#82969d" stopOpacity=".1" />
            <stop offset=".44" stopColor="#9abca6" stopOpacity=".25" />
            <stop offset=".68" stopColor="#c4ff51" />
            <stop offset=".87" stopColor="#e8ffbd" />
            <stop offset="1" stopColor="#9bfd22" />
          </linearGradient>
          <radialGradient id="sky">
            <stop stopColor="#caff74" stopOpacity=".27" />
            <stop offset="1" stopColor="#caff74" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse fill="url(#sky)" cx="1240" cy="440" rx="450" ry="380" />
        <g fill="none" stroke="url(#hue)" className="nx-waves">
          {Array.from({ length: 58 }, (_, i) => (
            <path
              key={i}
              strokeWidth={i % 9 === 0 ? 1.3 : 0.7}
              opacity={0.22 + (0.5 * i) / 58}
              d={
                "M-80 " +
                (580 + i * 5) +
                " C 470 " +
                (930 - i * 2) +
                " 615 " +
                (920 - i * 11) +
                " 960 " +
                (616 - i * 1.9) +
                " S 1290 " +
                (5 + i * 12) +
                " 1580 " +
                (85 + i * 5)
              }
            />
          ))}
        </g>
        <g
          className="nx-orbits"
          stroke="#d3ffab"
          fill="none"
          transform="rotate(-36 1060 424)"
        >
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              cx="1060"
              cy="424"
              rx={428 + i * 44}
              ry={163 + i * 42}
              opacity={0.22 - i * 0.05}
              strokeDasharray={i === 2 ? "2 9" : "none"}
            />
          ))}
          <circle cx="1488" cy="424" r="4" fill="#cbff38" />
          <circle cx="632" cy="424" r="4" fill="#cbff38" />
        </g>
        {Array.from({ length: 104 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 541) % 1440}
            cy={(i * i * 113) % 849}
            r={i % 7 === 0 ? 1.5 : 0.8}
            fill="#e2ffcd"
            opacity={((i % 8) + 2) / 12}
          />
        ))}
      </svg>
    </div>
  );
}
export function Ambience() {
  const [intensity, set] = useState(76);
  return (
    <label className="nx-light">
      <Sun size={15} /> Fundo{" "}
      <input
        aria-label="Intensidade do fundo"
        type="range"
        min="0"
        max="100"
        value={intensity}
        onChange={(e) => {
          set(+e.target.value);
          e.currentTarget
            .closest<HTMLElement>(".nx-root")
            ?.style.setProperty("--light", String(+e.target.value / 100));
        }}
      />
      <output>{intensity}%</output>
    </label>
  );
}
type Pt = { x: number; y: number };
const depot = { x: 1, y: 5 };
const addresses = [
  { x: 8, y: 1 },
  { x: 3, y: 2 },
  { x: 9, y: 5 },
];
const dist = (a: Pt, b: Pt) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const pos = (p: Pt) => [40 + 52 * p.x, 40 + 44 * p.y];
const permutations = [
  [0, 1, 2],
  [0, 2, 1],
  [1, 0, 2],
  [1, 2, 0],
  [2, 0, 1],
  [2, 1, 0],
];
function itinerary(points: Pt[], order: number[]) {
  let p = depot,
    total = 0;
  let path = "M" + pos(p).join(" ");
  for (const k of order) {
    const q = points[k];
    total += dist(p, q);
    path += " H" + pos(q)[0] + " V" + pos(q)[1];
    p = q;
  }
  return { order, total, path };
}
function Delivery() {
  const [points, move] = useState(addresses),
    [which, pick] = useState(1),
    [smart, opt] = useState(false);
  const svg = useRef<SVGSVGElement>(null),
    drag = useRef(-1);
  const paths = permutations.map((o) => itinerary(points, o)),
    base = paths[0],
    best = paths.reduce((a, b) => (b.total < a.total ? b : a)),
    active = smart ? best : base;
  const km = (v: number) =>
    (v * 0.2).toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " km";
  function update(i: number, x: number, y: number) {
    const q = {
      x: Math.max(0, Math.min(10, x)),
      y: Math.max(0, Math.min(6, y)),
    };
    move((old) =>
      [depot, ...old].some((p) => dist(p, q) === 0)
        ? old
        : old.map((p, j) => (j === i ? q : p)),
    );
  }
  function shift(e: React.PointerEvent<SVGSVGElement>) {
    const m = svg.current?.getScreenCTM();
    if (!m || drag.current < 0) return;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    update(
      drag.current,
      Math.round((pt.x - 40) / 52),
      Math.round((pt.y - 40) / 44),
    );
  }
  return (
    <div className="nx-dock">
      <div className="nx-field">
        <div className="nx-line">
          <small>Mapa simulado</small>
          <button
            onClick={() => {
              move(addresses);
              pick(1);
              opt(false);
            }}
          >
            <RotateCcw size={14} /> Restaurar
          </button>
        </div>
        <svg
          ref={svg}
          viewBox="0 0 600 344"
          className="nx-city"
          onPointerMove={shift}
          onPointerUp={() => (drag.current = -1)}
          onPointerCancel={() => (drag.current = -1)}
        >
          <defs>
            <pattern
              id="blocks"
              x="40"
              y="40"
              width="52"
              height="44"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="4"
                y="4"
                width="44"
                height="36"
                rx="4"
                fill="#202e31"
                stroke="#364347"
              />
              <path d="M8 12H42M18 12V36" stroke="#2f3b3d" fill="none" />
            </pattern>
          </defs>
          <rect width="600" height="344" fill="url(#blocks)" rx="16" />
          {Array.from({ length: 60 }, (_, i) =>
            i % 7 === 2 ? (
              <rect
                key={i}
                x={46 + (i % 10) * 52}
                y={46 + Math.floor(i / 10) * 44}
                width="40"
                height="32"
                rx="3"
                fill="#314936"
              />
            ) : null,
          )}
          {smart && (
            <path
              d={base.path}
              stroke="#a6b8bf"
              opacity=".55"
              strokeWidth="3"
              strokeDasharray="6 6"
              fill="none"
            />
          )}
          <path
            d={active.path}
            stroke="#bfff00"
            opacity=".18"
            strokeWidth="15"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={active.path}
            stroke="#c0ff20"
            strokeWidth="5"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={active.path}
            stroke="#fff"
            strokeWidth="3"
            strokeDasharray="9 22"
            className="nx-route"
            fill="none"
          />
          <g transform="translate(92 260)">
            <rect width="34" height="34" x="-17" y="-17" rx="9" fill="white" />
            <text
              y="6"
              textAnchor="middle"
              fill="#050606"
              fontSize="19"
              fontWeight="bold"
            >
              K
            </text>
          </g>
          {points.map((p, i) => (
            <g
              key={i}
              transform={"translate(" + pos(p).join(" ") + ")"}
              className="nx-pin"
              onPointerDown={(e) => {
                pick(i);
                drag.current = i;
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onLostPointerCapture={() => (drag.current = -1)}
            >
              <circle r="25" fill="transparent" />
              <circle
                r="19"
                fill={i === which ? "#bfff00" : "#101614"}
                stroke="#bfff00"
                strokeWidth="2"
              />
              <text
                textAnchor="middle"
                y="6"
                fontSize="18"
                fontWeight="bold"
                fill={i === which ? "#121711" : "#fff"}
              >
                {"ABC"[i]}
              </text>
            </g>
          ))}
        </svg>
        <div className="nx-line">
          <span>K · Origem</span>
          <span>1 quadra = 200 m</span>
        </div>
      </div>
      <div className="nx-meta">
        <small>Logística / Simulação</small>
        <h3>Mude uma entrega. Veja a rota mudar.</h3>
        <p>
          Arraste um ponto ou selecione uma parada e use as setas. Compare as
          seis ordens de entrega a partir de K, sem volta à origem.
        </p>
        <div className="nx-tools">
          {points.map((p, i) => (
            <button key={i} aria-pressed={i === which} onClick={() => pick(i)}>
              {"ABC"[i]}
            </button>
          ))}
          <span />
          {[
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
          ].map(([x, y], i) => (
            <button
              key={i}
              aria-label={
                "Mover ponto para " +
                ["cima", "baixo", "esquerda", "direita"][i]
              }
              onClick={() =>
                update(which, points[which].x + x, points[which].y + y)
              }
            >
              {"↑↓←→"[i]}
            </button>
          ))}
        </div>
        <div role="status" className="nx-metrics">
          <strong>{km(active.total)}</strong>
          <span>
            K → {active.order.map((i) => "ABC"[i]).join(" → ")}
            <br />
            {smart
              ? base.total === best.total
                ? "A ordem inicial já é mínima"
                : km(base.total - best.total) + " a menos"
              : "Ordem de cadastro"}
          </span>
        </div>
        <button className="primary" onClick={() => opt(!smart)}>
          <Route size={18} />
          {smart ? "Ver ordem original" : "Otimizar percurso"}
        </button>
      </div>
    </div>
  );
}
function TimeModel() {
  const [volume, quantity] = useState(40),
    [time, minutes] = useState(8),
    [pct, rate] = useState(65);
  const hours = (volume * time * 22) / 60;
  const fmt = (n: number) =>
    n.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";
  return (
    <div className="nx-dock">
      <div className="nx-field nx-time">
        <small>Horas no mês • 22 dias</small>
        <div
          className="nx-clock"
          style={{
            background: "conic-gradient(#c1ff22 " + pct + "%,#334348 0%)",
          }}
        >
          <div>
            <strong>{fmt((hours * pct) / 100)}</strong>
            <span>tempo liberado</span>
          </div>
        </div>
        {["Hoje", "Após automação"].map((v, i) => (
          <div key={i}>
            <div className="nx-line">
              <span>{v}</span>
              <b>{fmt(i ? hours * (1 - pct / 100) : hours)}</b>
            </div>
            <div className="nx-meter">
              <i style={{ width: (i ? 100 - pct : 100) + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <div className="nx-meta">
        <small>Automação / Estimativa</small>
        <h3>Quanto tempo sua equipe recupera?</h3>
        <p>
          Ajuste os valores de uma tarefa repetitiva. A simulação considera a
          redução do tempo por tarefa.
        </p>
        {["Tarefas por dia", "Minutos por tarefa", "Redução estimada"].map(
          (v, i) => (
            <label key={v}>
              <span className="nx-line">
                {v}
                <b>{[volume, time, pct + "%"][i]}</b>
              </span>
              <input
                aria-label={v}
                type="range"
                min={i === 2 ? 0 : 1}
                max={[200, 60, 100][i]}
                value={[volume, time, pct][i]}
                onChange={(e) => [quantity, minutes, rate][i](+e.target.value)}
              />
            </label>
          ),
        )}
        <a href="#lab" className="outline">
          Abrir KODE Lab <ArrowDown />
        </a>
      </div>
    </div>
  );
}
export function Playground({ operation }: { operation: React.ReactNode }) {
  const [tab, select] = useState(0);
  return (
    <div id="experiencia" className="nx-play">
      <div className="nx-tabs">
        {[ShoppingBag, Route, Timer].map((I, i) => (
          <button key={i} onClick={() => select(i)} aria-pressed={i === tab}>
            <I size={18} />
            {["Operação", "Rotas", "Tempo"][i]}
          </button>
        ))}
      </div>
      <div key={tab} className="nx-enter">
        {tab === 0 ? operation : tab === 1 ? <Delivery /> : <TimeModel />}
      </div>
    </div>
  );
}
export function Signals() {
  const [month, range] = useState(false),
    [index, focus] = useState(6);
  const series = Array.from({ length: month ? 30 : 7 }, (_, i) =>
    Math.round(7 + i * 0.49 + 6 * Math.sin(0.71 * i) + (i % 5)),
  );
  const total = series.reduce((a, b) => a + b, 0),
    max = Math.max(...series);
  const pts = series.map((v, i) => [
    (i * 300) / (series.length - 1),
    88 - (v / max) * 76,
  ]);
  const line = "M" + pts.map((p) => p.join(" ")).join(" L");
  return (
    <>
      <div className="ks-line">
        <b>{total} acessos</b>
        <button
          onClick={() => {
            range(!month);
            focus(month ? 6 : 29);
          }}
        >
          {month ? "30 dias" : "7 dias"} ⇄
        </button>
      </div>
      <div className="nx-chart">
        <svg viewBox="0 0 300 90" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartFade" x2="0" y2="1">
              <stop stopColor="#bfff00" stopOpacity=".42" />
              <stop offset="1" stopColor="#bfff00" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={line + " L300 90 H0Z"} fill="url(#chartFade)" />
          <path d={line} fill="none" stroke="#c1ff20" strokeWidth="2" />
          <path
            d={"M" + pts[index][0] + " 0v90"}
            stroke="white"
            strokeDasharray="3 4"
          />
          <circle
            cx={pts[index][0]}
            cy={pts[index][1]}
            r="5"
            fill="white"
            stroke="#bfff00"
          />
        </svg>
        <input
          aria-label="Dia do gráfico de acessos"
          type="range"
          min="1"
          max={series.length}
          value={index + 1}
          onChange={(e) => focus(+e.target.value - 1)}
        />
      </div>
      <span>
        Dia {index + 1} · {series[index]} acessos
      </span>
    </>
  );
}
