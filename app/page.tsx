"use client";
import { memo, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pause,
  Play,
  Menu,
  X,
  ShoppingBag,
  MapPin,
  Store,
  House,
  BusFront,
  Route,
  Check,
  Plus,
  Minus,
  MoveHorizontal,
} from "lucide-react";

const wa = "https://wa.me/5586999482285";
const work = [
  {
    name: "TilimBR",
    tag: "PDV e delivery",
    desc: "Vendas no balcão e pedidos de delivery em uma única operação.",
    href: "https://tilimbr.com.br/",
    cta: "Conhecer o TilimBR",
    steps: ["Pedido recebido", "Em preparo", "Saiu para entrega", "Entregue"],
    actions: [
      "Iniciar preparo",
      "Despachar pedido",
      "Concluir entrega",
      "Novo pedido",
    ],
  },
  {
    name: "Info Rotas",
    tag: "Mobilidade e serviço público",
    desc: "Consulta de rotas, horários e veículos do transporte eleitoral no Piauí.",
    href: "https://inforotas.tre-pi.jus.br/",
    cta: "Acessar o Info Rotas",
    steps: ["Terminal", "Ponto de embarque", "Local de votação"],
    actions: ["Ir ao embarque", "Seguir viagem", "Reiniciar trajeto"],
  },
];
const skills = [
  [
    "Software sob medida",
    "Desenhamos sistemas de gestão, pontos de venda e plataformas SaaS a partir do fluxo de trabalho da sua equipe.",
  ],
  [
    "Produtos web e mobile",
    "Criamos interfaces para clientes e operadores, do primeiro protótipo à versão em produção.",
  ],
  [
    "Integrações e automação",
    "Conectamos ferramentas por APIs e aplicamos IA à triagem de demandas e à organização de dados.",
  ],
  [
    "Arquitetura e qualidade",
    "Estruturamos serviços, revisamos integrações e automatizamos testes dos fluxos críticos.",
  ],
];
const team = [
  [
    "Savio Luz",
    "Sócio-fundador · Full Stack",
    "Une experiência em gestão empresarial e desenvolvimento para projetar sistemas de vendas, integrações e testes automatizados.",
    "savio",
    "savio-luz",
  ],
  [
    "Gleiser Wesley",
    "Sócio · Tech Lead",
    "Com mais de 20 anos em TI, atua na liderança técnica, na arquitetura de sistemas e no desenvolvimento de aplicações corporativas.",
    "gleiser",
    "gleiserwesley",
  ],
];
type Point = [number, number];
const iso = (x: number, y: number): Point => [
  460 + (x - y) * 43,
  365 + (x + y - 10) * 22,
];
const draw = (pts: Point[]) => "M" + pts.map((p) => p.join(" ")).join("L");
const paths = [
  [
    [1, 7],
    [3, 7],
    [3, 5],
    [5, 5],
    [5, 3],
    [8, 3],
    [8, 2],
  ],
  [
    [1, 7],
    [1, 5],
    [4, 5],
    [4, 2],
    [7, 2],
    [7, 1],
    [9, 1],
  ],
];
const route = (k: number) => paths[k].map(([x, y]) => iso(x, y));
function block(x: number, y: number, size: number, h: number, seed: number) {
  const [a, b] = iso(x, y),
    w = size * 43,
    d = size * 22;
  const light = seed % 4 === 0;
  return (
    <g key={seed} transform={"translate(" + a + " " + b + ")"}>
      <path
        d={
          draw([
            [0, -d],
            [w, 0],
            [0, d],
            [-w, 0],
          ]) + "Z"
        }
        fill="#05090a"
        stroke="#627075"
        strokeWidth=".7"
      />
      <path
        d={
          draw([
            [-w, 0],
            [-w, -h],
            [0, d - h],
            [0, d],
          ]) + "Z"
        }
        fill="url(#leftFace)"
        stroke="#556269"
        strokeWidth=".6"
      />
      <path
        d={
          draw([
            [w, 0],
            [w, -h],
            [0, d - h],
            [0, d],
          ]) + "Z"
        }
        fill="url(#rightFace)"
        stroke="#354449"
        strokeWidth=".7"
      />
      <path
        d={
          draw([
            [0, -h - d],
            [w, -h],
            [0, d - h],
            [-w, -h],
          ]) + "Z"
        }
        fill={light ? "#414e51" : "url(#ceiling)"}
        stroke="#738282"
        strokeWidth=".9"
      />
      {h > 18 && (
        <>
          <path
            d={
              draw([
                [0, -h - d * 0.72],
                [w * 0.72, -h],
                [0, d * 0.72 - h],
                [-w * 0.72, -h],
              ]) + "Z"
            }
            fill="#202b31"
            stroke="#859398"
            strokeWidth=".65"
          />
          <path
            transform="skewY(27)"
            d={
              "M" +
              (-w + 3) +
              " " +
              (d - h + 4) +
              "v" +
              (h - 8) +
              "h" +
              (w - 6) +
              "v-" +
              (h - 8) +
              "Z"
            }
            fill={light ? "url(#lit)" : "url(#office)"}
            opacity=".9"
          />
          <path
            transform="skewY(-27)"
            d={
              "M3 " +
              (d - h + 4) +
              "v" +
              (h - 8) +
              "h" +
              (w - 6) +
              "v-" +
              (h - 8) +
              "Z"
            }
            fill="url(#office)"
            opacity=".6"
          />
        </>
      )}
    </g>
  );
}
const City = memo(function City({ index }: { index: number }) {
  const blocks: React.ReactNode[] = [];
  for (let sum = 0; sum <= 18; sum++)
    for (let x = 0; x < 10; x++) {
      const y = sum - x;
      if (y < 0 || y > 9) continue;
      const seed = (x * 71 + y * 131 + x * y * 97) % 101;
      const border = x === 0 || y === 0 || x === 9 || y === 9;
      const high = (x < 4 && y < 4) || (x >= 6 && y >= 5 && sum < 14);
      const h = border ? 4 : high ? 22 + (seed % 93) : 7 + (seed % 23);
      const id = (x * 10 + y) * 6;
      blocks.push(block(x + 0.5, y + 0.5, 0.86, 3, id));
      if (index === 1 && seed % 3 !== 0) continue;
      if (seed % 3 === 1) blocks.push(block(x + 0.5, y + 0.5, 0.66, h, id + 1));
      else
        for (let j = 0; j < 4; j++)
          if ((seed + j) % 6)
            blocks.push(
              block(
                x + 0.29 + 0.42 * (j % 2),
                y + 0.29 + 0.42 * Math.floor(j / 2),
                0.33,
                j === 0 ? h : h * (0.32 + j * 0.11),
                id + j + 1,
              ),
            );
    }
  return (
    <g mask="url(#fadeCity)">
      <g stroke="#829396" strokeWidth=".8" opacity=".47">
        {Array.from({ length: 33 }, (_, i) => (
          <path
            key={i}
            d={
              draw([iso(i - 11, -14), iso(i - 11, 24)]) +
              draw([iso(-14, i - 11), iso(24, i - 11)])
            }
          />
        ))}
      </g>
      {blocks}
    </g>
  );
});
function Beacon({
  x,
  y,
  n,
  index,
  active,
  select,
}: {
  x: number;
  y: number;
  n: number;
  index: number;
  active: boolean;
  select: () => void;
}) {
  const I = index
    ? [BusFront, MapPin, Route][n]
    : [Store, ShoppingBag, House][n];
  return (
    <g
      className="ko-pin"
      onClick={select}
      transform={"translate(" + x + " " + y + ")"}
    >
      <ellipse rx="34" ry="17" fill="url(#pulse)" />
      <ellipse
        rx="20"
        ry="10"
        fill="none"
        stroke="currentColor"
        className="ko-sonar"
      />
      <circle r="5" fill="white" />
      <path d="M0 0V-56" stroke="currentColor" strokeWidth="1.7" />
      <g className={active ? "ko-marker selected" : "ko-marker"}>
        <circle cy="-80" r="43" fill="transparent" />
        <circle
          cy="-80"
          r="31"
          fill="#081211"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <I x={-14} y={-94} width={28} height={28} strokeWidth={1.75} />
      </g>
    </g>
  );
}
function Atlas({
  index,
  stage,
  onStage,
}: {
  index: number;
  stage: number;
  onStage: (n: number) => void;
}) {
  const line = route(index),
    points = draw(line),
    stops = [0, 3, 6];
  return (
    <div className="ko-visual">
      <svg viewBox="0 0 920 710" className="ko-world" aria-hidden="true">
        <defs>
          <radialGradient id="shade">
            <stop offset=".42" stopColor="white" />
            <stop offset=".73" stopColor="#aaa" />
            <stop offset="1" stopColor="black" />
          </radialGradient>
          <radialGradient id="pulse">
            <stop stopColor="currentColor" stopOpacity=".9" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
          <mask id="fadeCity">
            <ellipse cx="460" cy="345" rx="548" ry="319" fill="url(#shade)" />
          </mask>
          <linearGradient id="ceiling" x2="1" y2="1">
            <stop stopColor="#718083" />
            <stop offset="1" stopColor="#1e2c30" />
          </linearGradient>
          <linearGradient id="leftFace" x2="0" y2="1">
            <stop stopColor="#364144" />
            <stop offset="1" stopColor="#10181b" />
          </linearGradient>
          <linearGradient id="rightFace" x2="0" y2="1">
            <stop stopColor="#182229" />
            <stop offset="1" stopColor="#060b10" />
          </linearGradient>
          {["lit", "office"].map((p, i) => (
            <pattern
              key={p}
              id={p}
              width="12"
              height="7"
              patternUnits="userSpaceOnUse"
            >
              <rect width="12" height="7" fill="#1b282e" />
              <rect
                width="3"
                height="3"
                fill={i ? "#74858a" : "currentColor"}
                opacity=".7"
              />
              <rect x="5" width="6" height="3" fill="#05090c" />
            </pattern>
          ))}
          <filter id="shine" x="-60%" y="-90%" width="220%" height="280%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>
        <g opacity=".5" fill="none" stroke="currentColor">
          <ellipse cx="460" cy="366" rx="436" ry="246" strokeDasharray="1 9" />
          <ellipse
            cx="460"
            cy="366"
            rx="387"
            ry="214"
            opacity=".35"
            strokeWidth=".8"
          />
        </g>
        <City index={index} />
        {index === 1 && (
          <g
            fill="none"
            stroke="currentColor"
            opacity=".42"
            mask="url(#fadeCity)"
          >
            {Array.from({ length: 34 }, (_, i) => (
              <path
                key={i}
                d={
                  "M 0 " +
                  (200 + i * 9) +
                  " Q 155 " +
                  (255 + i * 14) +
                  " 443 " +
                  (470 + i * 3) +
                  " T 910 " +
                  (195 + i * 11)
                }
              />
            ))}
          </g>
        )}
        <g fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path
            d={points}
            stroke="currentColor"
            strokeWidth="24"
            opacity=".85"
            filter="url(#shine)"
          />
          <path d={points} stroke="currentColor" strokeWidth="8" />
          <path
            d={points}
            stroke="white"
            strokeWidth="3"
            strokeDasharray="13 52"
            className="ko-moving"
          />
        </g>
        {stops.map((i, n) => (
          <Beacon
            key={i}
            x={line[i][0]}
            y={line[i][1]}
            n={n}
            index={index}
            active={
              stage === (index ? n : [0, 2, 3][n]) ||
              (!index && stage === 1 && n === 0)
            }
            select={() => onStage(index ? n : [0, 2, 3][n])}
          />
        ))}
      </svg>
      <div className="ko-readout">
        <span className="ko-led" />
        <span aria-live="polite">{work[index].steps[stage]}</span>
        <button
          onClick={() => onStage((stage + 1) % work[index].steps.length)}
          aria-label="Avançar demonstração"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
const details = ["Projeto", "Soluções", "Estúdio", "Contato"];
export default function Page() {
  const [index, change] = useState(0),
    [stage, setStage] = useState(0),
    [panel, setPanel] = useState(-1),
    [service, choose] = useState(0),
    [paused, pause] = useState(false),
    [menu, toggle] = useState(false),
    [brief, setBrief] = useState("");
  const frame = useRef<HTMLDivElement>(null),
    dialog = useRef<HTMLDialogElement>(null),
    origin = useRef<Point | null>(null),
    lastScroll = useRef(0);
  const item = work[index];
  function switchTo(i: number) {
    if (i !== index) {
      setStage(0);
      change(i);
    }
    toggle(false);
  }
  function show(n: number) {
    toggle(false);
    setPanel(n);
  }
  useEffect(() => {
    pause(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    if (panel >= 0) {
      dialog.current?.showModal();
      dialog.current?.scrollTo?.(0, 0);
    } else dialog.current?.close();
  }, [panel]);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(false);
      if (panel >= 0 || e.ctrlKey || e.metaKey || e.altKey) return;
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        switchTo(1 - index);
      }
    }
    function wheel(e: WheelEvent) {
      if (
        panel >= 0 ||
        menu ||
        e.ctrlKey ||
        innerHeight < frame.current!.scrollHeight - 5
      )
        return;
      const amt = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(amt) < 16 || Date.now() - lastScroll.current < 820) return;
      lastScroll.current = Date.now();
      switchTo(amt > 0 ? 1 : 0);
    }
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [index, panel, menu]);
  function go() {
    setStage((stage + 1) % item.steps.length);
  }
  return (
    <div
      id="ko"
      ref={frame}
      data-project={index}
      className={paused ? "still" : ""}
      onPointerMove={(e) => {
        if (paused || panel >= 0 || e.pointerType !== "mouse") return;
        const t = e.currentTarget;
        t.style.setProperty("--dx", (e.clientX / innerWidth - 0.5) * 26 + "px");
        t.style.setProperty(
          "--dy",
          (e.clientY / innerHeight - 0.5) * 20 + "px",
        );
      }}
      onPointerDown={(e) => {
        if (
          panel >= 0 ||
          e.button !== 0 ||
          (e.target as Element).closest("a,button,.ko-pin")
        )
          return;
        origin.current = [e.clientX, e.clientY];
      }}
      onPointerCancel={() => (origin.current = null)}
      onPointerUp={(e) => {
        const o = origin.current;
        origin.current = null;
        if (
          o &&
          Math.abs(o[0] - e.clientX) > 55 &&
          Math.abs(o[1] - e.clientY) < 65
        )
          switchTo(1 - index);
      }}
    >
      <style>{css}</style>
      <div aria-hidden="true" className="ko-air"></div>
      <div className="ko-head">
        <button
          className="ko-brand"
          aria-label="KODE SYSTEMS · início"
          onClick={() => {
            switchTo(0);
            setStage(0);
          }}
        >
          <img src="/kode.png" alt="KODE SYSTEMS" />
        </button>
        <div
          role="navigation"
          aria-label="Navegação"
          className={"ko-nav " + (menu ? "show" : "")}
        >
          <button
            className="ko-current"
            onClick={() => {
              toggle(false);
              frame.current?.scrollIntoView?.();
            }}
          >
            Projetos
          </button>
          <button onClick={() => show(1)}>Soluções</button>
          <button onClick={() => show(2)}>Estúdio</button>
        </div>
        <button className="ko-contact" onClick={() => show(3)}>
          Vamos conversar <ArrowUpRight size={17} />
        </button>
        <button
          className="ko-mobile"
          onClick={() => toggle(!menu)}
          aria-label="Menu"
          aria-expanded={menu}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <main className="ko-main" key={index}>
        <div className="ko-copy">
          <div className="ko-label">
            <span /> {item.tag}
          </div>
          <h1>
            {item.name}
            <i>.</i>
          </h1>
          <p>{item.desc}</p>
          <button className="ko-action" onClick={() => show(0)}>
            Ver projeto <ArrowUpRight size={20} />
          </button>
        </div>
        <Atlas {...{ index, stage }} onStage={setStage} />
      </main>
      <div className="ko-controls">
        <div className="ko-count">
          <b>0{index + 1}</b>
          <div>
            {work.map((w, i) => (
              <button
                key={i}
                aria-label={"Mostrar " + w.name}
                aria-pressed={i === index}
                onClick={() => switchTo(i)}
              />
            ))}
          </div>
          02
        </div>
        <div className="ko-drag">
          <MoveHorizontal size={18} /> Arraste para explorar
        </div>
        <div className="ko-buttons">
          <button
            aria-label={paused ? "Retomar animações" : "Pausar animações"}
            onClick={() => pause(!paused)}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
          <button
            aria-label="Projeto anterior"
            onClick={() => switchTo(1 - index)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Próximo projeto"
            onClick={() => switchTo(1 - index)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <dialog
        aria-labelledby="ko-title"
        ref={dialog}
        onCancel={() => show(-1)}
        onClick={(e) => {
          if (e.target === dialog.current) show(-1);
        }}
      >
        <div className="ko-sheet" key={panel}>
          <div className="ko-top">
            <div className="ko-label">
              <span />
              {details[panel]}
            </div>
            <button aria-label="Fechar" onClick={() => show(-1)}>
              <X />
            </button>
          </div>
          {panel === 0 ? (
            <>
              <h2 id="ko-title">{item.name}</h2>
              <p>
                {index
                  ? "Na plataforma do TRE-PI, o eleitor pode consultar o itinerário por município ou conferir a placa de um veículo credenciado."
                  : "O TilimBR reúne pedidos presenciais e de delivery. A equipe acompanha o que entrou no caixa, o que está em preparo e o que já saiu para entrega."}
              </p>
              <div className="ko-box">
                <small>Simulação ilustrativa</small>
                <div className="ko-track">
                  {item.steps.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setStage(i)}
                      aria-pressed={i === stage}
                    >
                      {i < stage ? <Check size={16} /> : <span>0{i + 1}</span>}
                      {s}
                    </button>
                  ))}
                </div>
                <button className="ko-link" onClick={go}>
                  {item.actions[stage]} <ArrowRight size={17} />
                </button>
              </div>
              <a
                className="ko-action"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
                {item.cta}
                <ArrowUpRight size={18} />
              </a>
            </>
          ) : panel === 1 ? (
            <>
              <h2 id="ko-title">O que fazemos</h2>
              {skills.map(([title, text], i) => (
                <div key={title} className="ko-skill">
                  <button
                    aria-expanded={service === i}
                    onClick={() => choose(service === i ? -1 : i)}
                  >
                    {title}
                    {service === i ? <Minus /> : <Plus />}
                  </button>
                  {service === i && <p>{text}</p>}
                </div>
              ))}
              <button
                className="ko-action"
                onClick={() => {
                  if (!brief && service >= 0)
                    setBrief(
                      "Gostaria de conversar sobre " +
                        skills[service][0].toLowerCase() +
                        ".",
                    );
                  show(3);
                }}
              >
                Falar sobre um projeto
                <ArrowRight size={17} />
              </button>
            </>
          ) : panel === 2 ? (
            <>
              <h2 id="ko-title">KODE Systems</h2>
              <p>
                Somos um estúdio brasileiro de engenharia de software.
                Trabalhamos com quem vive a operação para desenhar, desenvolver
                e testar cada sistema.
              </p>
              {team.map(([name, role, bio, img, slug]) => (
                <div key={name} className="ko-person">
                  <img src={"/" + img + ".webp"} alt={name} />
                  <div>
                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={"https://www.linkedin.com/in/" + slug + "/"}
                    >
                      {name} <ArrowUpRight size={17} />
                    </a>
                    <small>{role}</small>
                    <p>{bio}</p>
                  </div>
                </div>
              ))}
            </>
          ) : panel === 3 ? (
            <>
              <h2 id="ko-title">Vamos conversar?</h2>
              <p>
                Conte o que você quer desenvolver ou melhorar na sua empresa.
              </p>
              <label htmlFor="ko-notes">Seu projeto</label>
              <textarea
                id="ko-notes"
                placeholder="Quero integrar as vendas do balcão ao delivery…"
                maxLength={650}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
              />
              <a
                className="ko-action"
                href={
                  wa +
                  "?text=" +
                  encodeURIComponent(
                    "Olá, KODE Systems! " +
                      (brief.trim() ||
                        "Gostaria de conversar sobre um projeto."),
                  )
                }
                rel="noreferrer"
                target="_blank"
              >
                Abrir WhatsApp <ArrowUpRight size={17} />
              </a>
              <p className="ko-note">
                +55 (86) 99948-2285
                <br />O texto será compartilhado com o WhatsApp ao abrir o link.
                Você decide quando enviar.
              </p>
            </>
          ) : null}
        </div>
      </dialog>
    </div>
  );
}
const css = `
body{margin:0;background:#060909}
#ko,#ko *{box-sizing:border-box}
#ko{--accent:#bdff16;--tone:157,218,66;--dx:0px;--dy:0px;--pad:clamp(30px,6vw,124px);min-height:100svh;display:grid;grid-template-rows:auto 1fr auto;overflow:hidden;position:relative;isolation:isolate;color:#f6f7f4;background:#050809;font:15px/1.55 'Inter Variable',Arial,sans-serif;touch-action:pan-y pinch-zoom}
#ko[data-project="1"]{--accent:#65e1fc;--tone:42,166,225}
#ko .ko-air{position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 74% 48%,rgba(var(--tone),.13),transparent 42%),radial-gradient(ellipse at 70% 60%,#17303777,transparent 64%),linear-gradient(112deg,#040505 24%,#0c1012 75%,#050708)}
#ko .ko-air:before{content:'';position:absolute;inset:0;background-image:radial-gradient(#d4f0ee54 .65px,transparent 1px),radial-gradient(#b6f49d50 .7px,transparent 1px);background-size:79px 131px,133px 71px;mask-image:linear-gradient(110deg,transparent 20%,#000);transform:translate(var(--dx),var(--dy));transition:transform .7s ease-out}
#ko button,#ko a{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:0;font:inherit;text-decoration:none;cursor:pointer;background:none;border:0;color:inherit;transition:color .25s,background .25s,border-color .25s,transform .25s;-webkit-tap-highlight-color:transparent}
#ko button:hover,#ko a:hover{color:var(--accent)}
#ko :focus-visible{outline:2px solid var(--accent);outline-offset:5px}
#ko .ko-head,#ko .ko-controls{display:flex;align-items:center;justify-content:space-between;position:relative;margin:0 var(--pad);z-index:3}
#ko .ko-head{height:clamp(94px,13svh,148px)}
#ko .ko-brand img{width:148px;display:block;mix-blend-mode:screen}
#ko .ko-brand{mix-blend-mode:screen}
#ko .ko-nav{position:absolute;display:flex;left:50%;transform:translateX(-50%);gap:36px;color:#bec5c5;font-size:14px}
#ko .ko-nav button{min-height:44px}
#ko .ko-nav .ko-current{color:white}
#ko .ko-current:before,#ko .ko-led{content:'';display:inline-block;width:6px;height:6px;background:var(--accent);border-radius:50%;box-shadow:0 0 14px rgba(var(--tone),.75)}
#ko .ko-contact{border:1px solid #ffffff4d;padding:12px 19px;border-radius:40px;font-size:14px;font-weight:500;background:#10141599}
#ko .ko-contact:hover{border-color:var(--accent)}
#ko .ko-contact svg,#ko .ko-link{color:var(--accent)}
#ko .ko-mobile{display:none}
#ko .ko-main{position:relative;display:flex;align-items:center;min-height:475px;user-select:none;cursor:grab}
#ko .ko-main:active{cursor:grabbing}
#ko .ko-copy{margin-left:var(--pad);position:relative;z-index:2;pointer-events:none;padding:36px 0}
#ko .ko-copy>*{animation:koUp .7s cubic-bezier(.22,.75,.21,1) both}
#ko .ko-copy button{pointer-events:auto}
#ko .ko-label,#ko small,#ko .ko-count,#ko .ko-drag{display:flex;align-items:center;gap:14px;color:var(--accent);font:400 11px/1.55 'JetBrains Mono',monospace;letter-spacing:.16em;text-transform:uppercase}
#ko .ko-label span{width:32px;height:1px;background:currentColor}
#ko h1,#ko h2{font-family:'Space Grotesk Variable',Arial,sans-serif;font-weight:530;line-height:1.01;margin:0;color:#fff;letter-spacing:-.059em}
#ko h1{font-size:clamp(90px,9.85vw,185px);margin:24px 0;animation-delay:.04s}
#ko[data-project="1"] h1{font-size:clamp(69px,8.1vw,156px)}
#ko h1 i{font-style:normal;color:var(--accent)}
#ko p{color:#bbc2c4;margin:0;font:400 16px/1.6 'Inter Variable',Arial,sans-serif}
#ko .ko-copy p{font-size:clamp(17px,1.39vw,24px);max-width:min(32vw,455px);letter-spacing:-.02em;line-height:1.55;animation-delay:.11s}
#ko .ko-action{margin-top:36px;background:var(--accent);color:#0b100b;font-size:15px;letter-spacing:-.015em;font-weight:600;min-height:55px;padding:0 23px 0 26px;gap:26px;border-radius:45px;animation-delay:.17s}
#ko .ko-action:hover{color:#070907;background:white;transform:translateY(-3px)}
#ko .ko-action svg,#ko .ko-contact svg{transition:.2s}
#ko .ko-action:hover svg,#ko .ko-contact:hover svg{transform:translate(2px,-2px)}
#ko .ko-visual{position:absolute;right:-2%;width:min(66vw,124svh);height:116%;top:-8%;display:grid;place-items:center;color:var(--accent);animation:koIn .92s cubic-bezier(.16,.72,.22,1) both;perspective:1100px}
#ko .ko-world{position:absolute;width:100%;height:100%;overflow:visible;transform:translate3d(var(--dx),var(--dy),0);transition:transform .68s cubic-bezier(.2,.63,.22,1)}
#ko .ko-pin{cursor:pointer}
#ko .ko-marker{transform-origin:0 -80px;transition:transform .32s}
#ko .ko-marker.selected circle+circle,#ko .ko-pin:hover .ko-marker circle+circle{fill:var(--accent);stroke:var(--accent)}
#ko .ko-marker.selected svg,#ko .ko-pin:hover svg{color:#070d0a}
#ko .ko-marker.selected,#ko .ko-pin:hover .ko-marker{transform:scale(1.23)}
#ko .ko-moving{animation:koGo 1.4s linear infinite}
#ko .ko-sonar{transform-origin:0 0;animation:koEcho 3s infinite}
#ko .ko-readout{position:absolute;bottom:12%;background:#0a0f10bb;border:1px solid #dcffe426;border-radius:30px;display:flex;gap:12px;align-items:center;padding:6px 6px 6px 17px;backdrop-filter:blur(12px);box-shadow:0 12px 32px #0004;color:#f2f5f3;font-size:13px}
#ko .ko-readout button{width:34px;height:34px;border-radius:50%;background:#ffffff10}
#ko .ko-readout button:hover{background:var(--accent);color:#050606}
#ko .ko-controls{height:clamp(104px,14svh,155px);border-top:1px solid #ffffff21}
#ko .ko-count{font-size:13px;letter-spacing:.03em;color:#a5aaaf}
#ko .ko-count b{color:white;font-weight:500}
#ko .ko-count div{display:flex;gap:4px}
#ko .ko-count button{width:54px;height:44px}
#ko .ko-count button:before{content:'';background:#434b4d;width:100%;height:2px;transition:.5s}
#ko .ko-count [aria-pressed=true]:before,#ko .ko-count button:hover:before{background:var(--accent)}
#ko .ko-drag{position:absolute;left:50%;transform:translateX(-50%);letter-spacing:.1em;font-size:10px;color:#adb6b7}
#ko .ko-buttons{display:flex;align-items:center;gap:10px}
#ko .ko-buttons button,#ko .ko-top button{width:54px;height:54px;border:1px solid #ffffff42;border-radius:50%}
#ko .ko-buttons button:first-child{border:0;color:#c1c8ca;width:42px}
#ko .ko-buttons button:hover,#ko .ko-top button:hover{border-color:var(--accent);background:#ffffff08}
#ko dialog{padding:0;color:#f5f8f7;background:linear-gradient(152deg,#141c1e,#090c0d);border:1px solid #ffffff24;border-radius:24px;width:min(570px,93vw);max-height:91dvh;overflow:auto;box-shadow:0 30px 100px #0009}
#ko dialog::backdrop{background:#020406b3;backdrop-filter:blur(12px)}
#ko .ko-sheet{padding:clamp(22px,3vw,44px);animation:koUp .34s both}
#ko .ko-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:30px}
#ko .ko-top button{width:40px;height:40px}
#ko h2{font-size:clamp(36px,4vw,56px);margin-bottom:20px;letter-spacing:-.055em}
#ko .ko-box{border-block:1px solid #fff2;padding:22px 0;margin:24px 0 0}
#ko .ko-link{font-size:14px}
#ko .ko-track{display:grid;gap:9px;margin:20px 0}
#ko .ko-track button{justify-content:flex-start;color:#b6bfc0;font-size:15px;min-height:33px}
#ko .ko-track [aria-pressed=true]{color:var(--accent)}
#ko .ko-track span{font:13px 'JetBrains Mono',monospace}
#ko .ko-skill{border-bottom:1px solid #fff2}
#ko .ko-skill button{width:100%;text-align:left;justify-content:space-between;padding:17px 0;font-size:18px}
#ko .ko-skill button[aria-expanded=true]{color:var(--accent)}
#ko .ko-skill p{font-size:15px;padding-bottom:18px}
#ko .ko-person{display:flex;gap:20px;margin-top:24px;padding-top:24px;border-top:1px solid #ffffff26}
#ko .ko-person img{width:85px;height:85px;border-radius:50%;filter:grayscale(.75);transition:.35s}
#ko .ko-person:hover img{filter:none}
#ko .ko-person a{font-size:20px;font-weight:550}
#ko .ko-person small{font-size:10px;letter-spacing:.05em;margin:4px 0 9px}
#ko .ko-person p{font-size:14px}
#ko label{display:block;margin-top:22px}
#ko textarea{font:inherit;color:white;width:100%;min-height:126px;border-radius:14px;padding:15px;background:#0005;border:1px solid #fff3;resize:vertical;margin-top:8px}
#ko .ko-note{margin-top:24px;font-size:13px}
@keyframes koUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes koIn{from{opacity:0;transform:translate3d(4%,2%,0) scale(.94)}to{opacity:1;transform:none}}
@keyframes koGo{to{stroke-dashoffset:-130}}
@keyframes koEcho{0%{transform:scale(.45);opacity:.9}100%{transform:scale(2);opacity:0}}
#ko.still *{animation:none!important}
#ko.still .ko-world{transform:none}
@media(max-width:1000px){#ko{--pad:5vw}#ko .ko-nav{gap:20px}#ko .ko-brand img{width:126px}#ko .ko-head{height:88px}#ko .ko-contact{font-size:13px;padding:10px 14px}#ko .ko-visual{width:70vw;right:-7%}#ko .ko-copy p{max-width:36vw}#ko h1{font-size:9.7vw}#ko .ko-readout{bottom:14%}}
@media(max-width:780px){
#ko{--pad:6vw;min-height:100svh}
#ko .ko-head{height:76px;gap:12px}
#ko .ko-mobile{display:flex;min-height:40px;min-width:28px}
#ko .ko-nav{display:none}
#ko .ko-nav.show{display:flex;position:absolute;top:100%;flex-direction:column;width:100%;padding:15px;background:#0c1011fa;border:1px solid #ffffff29;border-radius:20px;gap:6px}
#ko .ko-brand img{width:105px}
#ko .ko-contact{margin-left:auto;font-size:12px;gap:5px;padding:10px 12px}
#ko .ko-main{display:flex;flex-direction:column;align-items:stretch;justify-content:center;min-height:0}
#ko .ko-copy{padding:clamp(24px,4vh,46px) 0 0;margin-right:var(--pad)}
#ko .ko-label{font-size:10px;gap:10px}
#ko h1,#ko[data-project="1"] h1{font-size:min(16vw,86px);margin:12px 0 14px}
#ko .ko-copy p{font-size:16px;max-width:360px}
#ko .ko-action{margin-top:22px;min-height:48px;font-size:14px;gap:18px;padding:0 21px}
#ko .ko-visual{position:relative;top:auto;right:auto;align-self:center;flex:1;width:min(119vw,690px);min-height:clamp(290px,89vw,505px);margin:-8px 0 16px}
#ko .ko-readout{bottom:1%;font-size:12px;padding:4px 4px 4px 13px}
#ko .ko-drag{display:none}
#ko .ko-controls{height:82px}
#ko .ko-count{gap:9px;font-size:12px}
#ko .ko-count button{width:33px}
#ko .ko-buttons{gap:7px}
#ko .ko-buttons button{width:44px;height:44px}
#ko .ko-buttons button:first-child{width:30px}
#ko .ko-person img{width:58px;height:58px}#ko .ko-person{gap:12px}
}
@media(max-width:365px){#ko .ko-brand img{width:87px}#ko .ko-contact{font-size:11px;padding:9px}#ko .ko-head{gap:6px}#ko .ko-controls{height:68px}}
@media(prefers-reduced-motion:reduce){#ko *{animation:none!important;transition:none!important}#ko .ko-world{transform:none}}
`;
