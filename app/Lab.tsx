import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Check,
  Play,
  Terminal,
  Workflow,
  Calculator,
  Braces,
} from "lucide-react";
export const services = [
  "Software sob medida",
  "ERP e PDV",
  "Plataformas SaaS",
  "Web e mobile",
  "APIs e integrações",
  "Inteligência artificial",
  "Automação",
  "QA e testes",
  "Arquitetura de software",
];
export const whats = "https://wa.me/5586999482285";
const commands: Record<string, string> = {
  about:
    "KODE SYSTEMS • Empresa brasileira de engenharia de software e automação.",
  services: services.join(" • "),
  projects:
    "TilimBR — PDV e delivery • tilimbr.com.br\nInfo Rotas — consulta de transporte eleitoral",
  team: "Savio Luz — Full Stack Developer\nGleiser Wesley — Senior Full Stack Developer e Tech Lead",
  contact: "WhatsApp (86) 99948-2285",
  help: "Digite kode -- seguido de about, services, projects, team, contact ou help.",
};
function Output({ text }: { text: string }) {
  const [n, set] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      return set(text.length);
    let k = 0;
    const id = setInterval(() => {
      set((k += 4));
      if (k >= text.length) clearInterval(id);
    }, 19);
    return () => clearInterval(id);
  }, [text]);
  return <pre aria-live="polite">{text.slice(0, n)}</pre>;
}
function Console() {
  const [cmd, set] = useState(""),
    [result, show] = useState("help");
  return (
    <>
      <div className="chips">
        {Object.keys(commands).map((c) => (
          <button key={c} onClick={() => show(c)}>
            --{c}
          </button>
        ))}
      </div>
      <pre>❯ kode --{result}</pre>
      <Output
        key={result}
        text={
          Object.hasOwn(commands, result)
            ? commands[result]
            : "Comando desconhecido. Tente kode --help."
        }
      />
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          show(cmd.trim().replace(/^kode\s+--/, ""));
          set("");
        }}
      >
        <input
          aria-label="Comando do terminal"
          placeholder="kode --services"
          value={cmd}
          maxLength={70}
          onChange={(e) => set(e.target.value)}
        />
        <button className="primary">Executar</button>
      </form>
    </>
  );
}
function Flow({ qa = false }) {
  const steps = qa
    ? ["Login", "Cadastro", "Venda", "Pagamento", "Confirmação"]
    : [
        "Pedido recebido",
        "Validação",
        "Processamento",
        "Atualização",
        "Notificação",
      ];
  const [n, set] = useState(0);
  useEffect(() => {
    if (n > 0 && n <= 5) {
      const id = setTimeout(() => set(n + 1), 550);
      return () => clearTimeout(id);
    }
  }, [n]);
  return (
    <>
      <ol aria-live="polite">
        {steps.map((s, i) => (
          <li key={s} className={n > i ? "on" : ""}>
            {n > i + 1 ? <Check size={16} /> : n === i + 1 ? "…" : "○"} {s}
          </li>
        ))}
      </ol>
      <button
        className="outline"
        disabled={n > 0 && n < 6}
        onClick={() => set(1)}
      >
        <Play size={16} />
        {n === 6 ? "Repetir" : qa ? "Rodar testes" : "Iniciar fluxo"}
      </button>
    </>
  );
}
const money = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
function Calc() {
  const [values, set] = useState(["5", "2", "30", "60", "22"]);
  const [people, hours, cost, rate, days] = values.map(Number),
    saved = (people * hours * days * rate) / 100;
  return (
    <div className="calc">
      <div>
        {[
          "Funcionários",
          "Horas por pessoa/dia",
          "Custo por hora (R$)",
          "Automação (%)",
          "Dias por mês",
        ].map((s, i) => (
          <label key={s}>
            {s}
            <input
              type="number"
              min={0}
              step={i === 1 || i === 2 ? 0.01 : 1}
              max={[100000, 24, 100000, 100, 31][i]}
              value={values[i]}
              onChange={(e) =>
                set(values.map((v, j) => (j === i ? e.target.value : v)))
              }
            />
          </label>
        ))}
      </div>
      <div aria-live="polite">
        {values.every(
          (v, i) =>
            v !== "" &&
            +v >= 0 &&
            +v <= [100000, 24, 100000, 100, 31][i] &&
            ([1, 2].includes(i) || Number.isInteger(+v)),
        ) ? (
          <>
            <small>Potencial mensal</small>
            <h3>
              {saved.toLocaleString("pt-BR")} h • {money(saved * cost)}
            </h3>
            <p>{money(saved * cost * 12)} por ano</p>Hoje ·{" "}
            {money(people * hours * days * cost)}
            <div className="bar" />
            Após automação ·{" "}
            {money(people * hours * days * cost - saved * cost)}
            <div
              className="bar green"
              style={{ width: (rate === 100 ? 0 : 100 - rate) + "%" }}
            />
            <p>
              Estimativa bruta do valor das horas liberadas, sem custos de
              implantação.
            </p>
            <a
              href={whats + "?text=Quero%20automatizar%20minha%20empresa"}
              target="_blank"
              rel="noreferrer"
            >
              Quero automatizar minha empresa ↗
            </a>
          </>
        ) : (
          <p>Revise os campos. Use até 24 horas, 100% e 31 dias.</p>
        )}
      </div>
    </div>
  );
}
export function Demo({ id }: { id: number }) {
  const [n, set] = useState(0),
    [s, change] = useState(""),
    [mods, select] = useState(["Pedidos"]);
  if (id === 0)
    return (
      <>
        <div className="chips">
          {["Pedidos", "Estoque", "Vendas", "Relatórios"].map((x) => (
            <button
              key={x}
              aria-pressed={mods.includes(x)}
              onClick={() =>
                select(
                  mods.includes(x) ? mods.filter((y) => y !== x) : [...mods, x],
                )
              }
            >
              {x}
            </button>
          ))}
        </div>
        <pre>{mods.length ? mods.join(" → ") : "Selecione os módulos"}</pre>
      </>
    );
  if (id === 1)
    return (
      <>
        <h3>Café especial · R$ 8</h3>
        <div className="chips">
          <button disabled={!n} onClick={() => set(n - 1)}>
            −
          </button>
          {n}
          <button
            onClick={() => {
              change("");
              set(n + 1);
            }}
          >
            +
          </button>
          <button
            disabled={!n}
            onClick={() => {
              change("Venda concluída • " + money(n * 8));
              set(0);
            }}
          >
            Receber {money(n * 8)}
          </button>
        </div>
        <p role="status">{s}</p>
      </>
    );
  if (id === 2)
    return (
      <>
        <button className="outline" onClick={() => set(1 - n)}>
          {n ? "Últimos 30 dias" : "Últimos 7 dias"} ⇄
        </button>
        <h3>{n ? 423 : 95} assinaturas</h3>
        <div className="graph">
          {(n
            ? [32, 68, 40, 71, 63, 89, 98]
            : [50, 40, 60, 82, 54, 92, 77]
          ).map((h, i) => (
            <i key={i} style={{ height: h + "%" }} />
          ))}
        </div>
      </>
    );
  if (id === 3)
    return (
      <>
        <button className="outline" onClick={() => set(1 - n)}>
          Ver em {n ? "desktop" : "smartphone"} ⇄
        </button>
        <div className="device" style={{ width: n ? "160px" : "100%" }}>
          <strong>Minha loja</strong>
          <div className="chips">
            <button onClick={() => change("Pedido selecionado")}>Pedido</button>
            <button onClick={() => change("Cliente selecionado")}>
              Cliente
            </button>
          </div>
          {s}
        </div>
      </>
    );
  if (id === 4)
    return (
      <>
        <pre>GET /api/v1/kode/solutions</pre>
        <button className="outline" onClick={() => set(n + 1)}>
          Executar GET
        </button>
        {n > 0 && (
          <Output
            key={n}
            text={JSON.stringify(
              {
                company: "KODE SYSTEMS",
                services: [
                  "Software Engineering",
                  "Artificial Intelligence",
                  "Business Automation",
                  "Digital Products",
                  "Quality Assurance",
                ],
                status: "success",
              },
              null,
              2,
            )}
          />
        )}
      </>
    );
  if (id === 5)
    return (
      <>
        <label>
          Descreva uma solicitação
          <input
            placeholder="Preciso da segunda via do boleto"
            value={s}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <p>Triagem simulada por palavras-chave</p>
        <h3>
          {!s
            ? "Aguardando texto"
            : /pag|boleto|pix|fatura/i.test(s)
              ? "Financeiro"
              : /erro|falha|acesso/i.test(s)
                ? "Suporte"
                : /preço|orçamento|compra/i.test(s)
                  ? "Comercial"
                  : "Atendimento geral"}
        </h3>
      </>
    );
  if (id === 6 || id === 7) return <Flow qa={id === 7} />;
  return (
    <>
      <div className="chips">
        {["Aplicativo", "API", "Banco de dados"].map((x, i) => (
          <button key={x} aria-pressed={n === i} onClick={() => set(i)}>
            {x}
          </button>
        ))}
      </div>
      <pre>
        {
          [
            "O cliente envia um pedido à API.",
            "A API valida o pedido e consulta o estoque.",
            "O banco registra a venda e atualiza o estoque.",
          ][n]
        }
      </pre>
    </>
  );
}
export function Lab() {
  const [tab, set] = useState(0);
  return (
    <div className="panel">
      <div className="chips">
        {[Terminal, Braces, Workflow, Calculator].map((Icon, i) => (
          <button key={i} aria-pressed={tab === i} onClick={() => set(i)}>
            <Icon size={17} />
            {["Terminal", "API", "Automação", "Produtividade"][i]}
          </button>
        ))}
      </div>
      <hr />
      <small>
        {tab === 3 ? "Calculadora • estimativa" : "Simulação local • KODE LAB"}
      </small>
      {
        [
          <Console key="c" />,
          <Demo key="d" id={4} />,
          <Flow key="f" />,
          <Calc key="a" />,
        ][tab]
      }
    </div>
  );
}
const questions = [
  "Qual solução você procura?",
  "Qual é o seu segmento?",
  "Qual é o principal desafio?",
  "Qual é a expectativa de prazo?",
  "Seu nome e empresa",
];
export function Brief({ initial }: { initial: string }) {
  const [i, step] = useState(0),
    [ans, set] = useState([initial, "", "", "", "", ""]);
  const update = (j: number, x: string) =>
    set(ans.map((v, k) => (j === k ? x : v)));
  const msg =
    "Olá, KODE SYSTEMS! Quero conversar sobre um projeto.\n" +
    ["Solução", "Segmento", "Desafio", "Prazo", "Nome", "Empresa"]
      .map((q, j) => q + " — " + ans[j].trim())
      .join("\n");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (i < 5) step(i + 1);
      }}
    >
      <small>
        {i < 5 ? "Projeto / 0" + (i + 1) + " de 05" : "Confira antes de enviar"}
      </small>
      <h3 id="modalTitle">{questions[i] || "Resumo do projeto"}</h3>
      {i === 0 ? (
        <div className="chips">
          {Array.from(
            new Set([
              ...services,
              "Aplicativo mobile",
              "Consultoria tecnológica",
              "Outro projeto",
            ]),
          ).map((x) => (
            <button
              type="button"
              key={x}
              aria-pressed={ans[0] === x}
              onClick={() => update(0, x)}
            >
              {x}
            </button>
          ))}
        </div>
      ) : i === 5 ? (
        <pre>{msg}</pre>
      ) : (
        <div key={i}>
          {(i === 4 ? [4, 5] : [i]).map((j) => (
            <label key={j}>
              {["", "Segmento", "Desafio", "Prazo", "Nome", "Empresa"][j]}
              <input
                required
                maxLength={j === 2 ? 500 : 90}
                value={ans[j]}
                onChange={(e) => update(j, e.target.value)}
              />
            </label>
          ))}
        </div>
      )}
      <p>
        Os dados ficam neste navegador até você abrir o WhatsApp para revisar e
        enviar.
      </p>
      <div className="chips">
        {i > 0 && (
          <button type="button" onClick={() => step(i - 1)}>
            Voltar
          </button>
        )}
        {i < 5 ? (
          <button
            className="primary"
            disabled={!ans[i].trim() || (i === 4 && !ans[5].trim())}
          >
            {i === 4 ? "Revisar" : "Continuar"} →
          </button>
        ) : (
          <a
            className="primary"
            href={whats + "?text=" + encodeURIComponent(msg)}
            target="_blank"
            rel="noreferrer"
          >
            Abrir WhatsApp <ArrowUpRight />
          </a>
        )}
      </div>
    </form>
  );
}
