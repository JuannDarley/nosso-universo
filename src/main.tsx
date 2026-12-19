import { createRoot } from "react-dom/client";
import {
  lazy,
  Suspense,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import {
  Infinity as Infinite,
  ArrowRight,
  Earth,
  Clock3,
  Orbit,
  HeartHandshake,
  Music2,
  Sun,
  MapPin,
  LayoutGrid,
  VolumeX,
  Volume2,
  Maximize,
  Minimize,
  Menu,
  X,
  Heart,
  Mail,
  Sparkle,
} from "lucide-react";
import gsap from "gsap";
import {
  config,
  titles,
  quotes,
  signature,
  letters,
  memories,
  daily,
  emotions,
  secret,
  type Note,
} from "./data/story";
import { elapsed, countdown, day, openingSeconds, OPENING_MODE, OPENING_AT } from "./time";
import Player from "./Player";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "./style.css";
const Space = lazy(() => import("./scenes/Space"));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const cache: Record<string, string> = {};
function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return cache[key];
  }
}
function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    cache[key] = value;
  }
}
const destinations = [
  { label: "Início", icon: Infinite },
  { label: "Mundo", icon: Earth, shortcut: true },
  { label: "Tempo", icon: Clock3 },
  { label: "Cartas", icon: Mail, shortcut: true },
  { label: "Memórias", icon: Orbit, shortcut: true },
  { label: "Abra quando", icon: HeartHandshake },
  { label: "Música", icon: Music2, shortcut: true },
  { label: "Hoje", icon: Sun },
  { label: "Encontro", icon: MapPin },
  { label: "Para você", icon: Heart },
];
const gl = !!document.createElement("canvas").getContext("webgl2");
const stars = Array.from({ length: innerWidth < 650 ? 55 : 145 }, (_, i) => (
  <i
    key={i}
    style={{
      left: Math.random() * 100 + "%",
      top: Math.random() * 94 + "%",
      animationDelay: -Math.random() * 6 + "s",
    }}
  />
));
function magnifyDock(nav: HTMLElement, x?: number) {
  const buttons = Array.from(nav.querySelectorAll("button"));
  const bounds = buttons.map((button) => button.getBoundingClientRect());
  buttons.forEach((button, index) => {
    const { left, width } = bounds[index];
    if (x === undefined || !width) {
      button.style.removeProperty("--proximity");
      return;
    }
    const distance = Math.abs(x - left - width / 2) / width;
    const proximity =
      (1 + Math.cos(Math.PI * Math.min(distance / 1.75, 1))) / 2;
    button.style.setProperty("--proximity", proximity.toFixed(3));
  });
}

function Modal({
  children,
  close,
}: {
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <button aria-label="Fechar" className="round close" onClick={close}>
          <X />
        </button>
        {children}
      </article>
    </dialog>
  );
}
function Clock({ page }: { page: number }) {
  const [now, set] = useState(Date.now);
  useEffect(() => {
    const timer = setInterval(() => set(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  if (page === 7)
    return (
      <p className="daily">{daily[day(config.zone, now) % daily.length]}</p>
    );
  const values =
    page === 2
      ? elapsed(config.start, config.zone, now)
      : countdown(config, now);
  return (
    values && (
      <div className="clock">
        {values.map((v, i) => (
          <div key={i}>
            <strong key={v}>{String(v).padStart(2, "0")}</strong>
            {
              ["Anos", "Meses", "Dias", "Horas", "Minutos", "Segundos"].slice(
                -values.length,
              )[i]
            }
          </div>
        ))}
      </div>
    )
  );
}
function App() {
  const [page, set] = useState(0),
    [menu, toggle] = useState(false),
    [note, show] = useState<Note | null>(null),
    [opening, open] = useState(-1),
    [sound, mute] = useState(false),
    [full, expand] = useState(false);
  const ambient = useRef<AudioContext | null>(null);
  function audio() {
    if (ambient.current) {
      void ambient.current.close();
      ambient.current = null;
      mute(false);
      return;
    }
    const ctx = (ambient.current = new AudioContext());
    [146.83, 220, 293.66, 369.99, 440, 554.37].forEach((f, i) => {
      const tone = ctx.createOscillator(),
        gain = ctx.createGain(),
        wave = ctx.createOscillator(),
        depth = ctx.createGain();
      wave.frequency.value = 0.035 + i * 0.011;
      depth.gain.value = 0.013;
      wave.connect(depth).connect(gain.gain);
      gain.gain.value = 0.014;
      tone.frequency.value = f;
      tone.connect(gain).connect(ctx.destination);
      tone.start();
      wave.start();
    });
    mute(true);
  }
  useEffect(() => {
    const change = () => expand(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", change);
    return () => document.removeEventListener("fullscreenchange", change);
  }, []);
  function go(n: number) {
    if (opening >= 0) return;
    toggle(false);
    gsap.killTweensOf("main");
    if (n === 6 && sound) audio();
    const finish = () => {
      window.scrollTo(0, 0);
      set(n);
      gsap.set("main", { clearProps: "all" });
      if (!reduced)
        gsap.fromTo(".sky", { scale: 1.13 }, { scale: 1, duration: 1.6 });
    };
    if (reduced) finish();
    else
      gsap.to("main", {
        overwrite: true,
        opacity: 0,
        duration: 0.2,
        onComplete: finish,
      });
  }
  function letter(n: Note, i: number) {
    if (opening >= 0) return;
    open(i);
    setTimeout(
      () => {
        show(n);
        open(-1);
      },
      reduced ? 0 : 750,
    );
  }
  const intro = page === 0;
  return (
    <div
      className={intro ? "app" : "app inside"}
      onPointerMove={(e) => {
        if (!reduced && e.pointerType === "mouse")
          gsap.to(".dust", {
            x: (e.clientX / innerWidth) * 16 - 8,
            y: (e.clientY / innerHeight) * 16 - 8,
            duration: 1,
            overwrite: true,
          });
      }}
    >
      <div className="sky" />
      <div className="dust">{stars}</div>
      <header>
        <button
          className="brand"
          aria-label="Voltar à introdução"
          onClick={() => go(0)}
        >
          <Infinite size={46} strokeWidth={1.15} />
        </button>
        <div>
          {page !== 6 && (
            <button
              className="round"
              aria-label={sound ? "Silenciar" : "Som ambiente"}
              onClick={audio}
            >
              {sound ? <Volume2 /> : <VolumeX />}
            </button>
          )}
          {document.fullscreenEnabled && (
            <button
              className="round"
              aria-label="Tela cheia"
              onClick={() =>
                full
                  ? document.exitFullscreen()
                  : document.documentElement.requestFullscreen()
              }
            >
              {full ? <Minimize /> : <Maximize />}
            </button>
          )}
          {intro && read("visited") && (
            <button
              className="round"
              aria-label="Explorar nosso universo"
              onClick={() => goMenu()}
            >
              <Menu />
            </button>
          )}
        </div>
      </header>
      <button
        className="secret"
        aria-label="Estrela"
        onClick={() => show(secret)}
      >
        ✦
      </button>
      <main>
        <section key={page}>
          {intro ? (
            <>
              <div className="ornament">
                <span>✦</span>
              </div>
              <h1>
                Nosso <em>Infinito</em>
              </h1>
            </>
          ) : (
            <h2 aria-live="polite">{titles[page]}</h2>
          )}
          {(page === 1 || page === 4) && (
            <>
              {!gl && page === 1 && (
                <div className="pair">
                  <b>✦</b>········<b>✦</b>
                </div>
              )}
              {gl && (
                <Suspense fallback={<div className="space" />}>
                  <Space earth={page === 1} still={reduced} select={show} />
                </Suspense>
              )}
              {page === 1 ? (
                <small>{config.places.map((p) => p.name).join("　✦　")}</small>
              ) : (
                <>
                  <p className="memory-footer">{quotes[4]}</p>
                  <div className="choices">
                    {memories.map((m) => (
                      <button key={m.title} onClick={() => show(m)}>
                        <Sparkle />
                        {m.title}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
          {[2, 7, 8].includes(page) && <Clock page={page} />}
          {page === 3 && (
            <div className="letters">
              {letters.map((l, i) => (
                <button
                  className={opening === i ? "opening" : ""}
                  key={i}
                  onClick={() => letter(l, i)}
                >
                  <div className="env" style={{ animationDelay: -i + "s" }}>
                    <span className="paper">♡</span>
                    <b />
                    <Heart size={15} fill="currentColor" />
                  </div>
                  {l.title}
                </button>
              ))}
            </div>
          )}
          {page === 5 && (
            <div className="choices emotions">
              {emotions.map(({ title, messages }, i) => (
                <button
                  key={title}
                  className={opening === i ? "opening" : ""}
                  onClick={() => {
                    const k = "message" + i,
                      index = Number(read(k) || 0) % messages.length;
                    save(k, String(index + 1));
                    letter({ title, ...messages[index] }, i);
                  }}
                >
                  <Mail />
                  {title}
                </button>
              ))}
            </div>
          )}
          {page === 6 && <Player gl={gl} still={reduced} />}
          {page === 8 && (
            <div className="pair">
              <b>✦</b>
              <b>✦</b>
            </div>
          )}
          {page === 9 && (
            <div className="end">
              {Array.from({ length: 128 }, (_, i) => {
                const t = (i * Math.PI) / 64;
                return (
                  <i
                    key={i}
                    style={{
                      left: 50 + 47 * Math.cos(t) + "%",
                      top: 50 + 40 * Math.sin(2 * t) + "%",
                      animationDelay: i * 0.018 + "s",
                    }}
                  />
                );
              })}
            </div>
          )}
          {page !== 4 &&
            quotes[page] &&
            quotes[page]
              .split("\n\n")
              .map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          {intro && (
            <button
              className="cta"
              onClick={() => {
                save("visited", "1");
                go(1);
              }}
            >
              Entre no nosso universo <ArrowRight />
            </button>
          )}
          {page === 9 && (
            <>
              <p>
                <em>{signature}</em>
              </p>
              <button className="cta" onClick={() => go(0)}>
                Voltar ao início
              </button>
            </>
          )}
        </section>
      </main>
      {intro ? (
        <footer>
          <Heart size={15} />{" "}
          {config.start.slice(0, 10).split("-").reverse().join(" . ")}
        </footer>
      ) : (
        <nav
          aria-label="Nosso universo"
          onPointerMove={(e) => {
            if (e.pointerType === "mouse" && !reduced)
              magnifyDock(e.currentTarget, e.clientX);
          }}
          onPointerLeave={(e) => magnifyDock(e.currentTarget)}
          onPointerCancel={(e) => magnifyDock(e.currentTarget)}
        >
          {destinations.map(
            ({ label, icon: Icon, shortcut }, i) =>
              i > 0 && (
                <button
                  key={label}
                  className={shortcut ? "shortcut" : "wide"}
                  aria-current={page === i ? "page" : undefined}
                  onClick={() => go(i)}
                >
                  <Icon size={21} />
                  {label}
                </button>
              ),
          )}
          <button
            className="more"
            aria-haspopup="dialog"
            data-active={!destinations[page].shortcut}
            onClick={goMenu}
          >
            <LayoutGrid size={21} />
            Mais
          </button>
        </nav>
      )}
      {menu && (
        <Modal close={() => toggle(false)}>
          <div className="explore">
            {destinations.map(({ label, icon: Icon }, i) => (
              <button
                key={label}
                aria-current={page === i ? "page" : undefined}
                onClick={() => go(i)}
              >
                <Icon size={22} />
                {label}
              </button>
            ))}
          </div>
        </Modal>
      )}
      {note && (
        <Modal close={() => show(null)}>
          <Heart />
          <h2>{note.title}</h2>
          {note.date}
          <p>{note.text}</p>
          {note.image && <img src={note.image} alt={note.title} />}
          {note.audio && <audio controls src={note.audio} />}
        </Modal>
      )}
    </div>
  );
  function goMenu() {
    if (opening < 0) toggle(true);
  }
}
function Preview() {
  const [now, setNow] = useState(Date.now);
  const [simulation, simulate] = useState<number | null>(null);
  const target = import.meta.env.DEV ? simulation ?? OPENING_AT : OPENING_AT;
  const seconds = openingSeconds(now, target);
  const finished = seconds === 0;
  const [opened, reveal] = useState(() => (OPENING_MODE === "COUNTDOWN" && Date.now() >= OPENING_AT && !import.meta.env.DEV));
  useEffect(() => {
    if (finished) {
      const delay = setTimeout(() => reveal(true), reduced ? 0 : 1100);
      return () => clearTimeout(delay);
    }
    const refresh = () => setNow(Date.now());
    const timer = setInterval(refresh, 200);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, [finished]);
  if (opened) return <App />;
  const digits = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <div className={finished ? "app waiting unveil" : "app waiting"}>
      <div className="sky" />
      <div className="dust">{stars}</div>
      <main>
        <section>
          <Infinite size={66} className="seal" />
          <div className="dateLine">20 DE DEZEMBRO · 2026</div>
          <h1>
            Nosso <em>Infinito</em>
          </h1>
          <p>Meu amor, guardei um universo inteiro para você. Faltam só…</p>
          <div className="timer" role="timer" aria-label="Tempo até a abertura">
            {digits.map((value, i) => (
              <div key={i}>
                <span>{String(value).padStart(2, "0")}</span>
                {["Dias", "Horas", "Minutos", "Segundos"][i]}
              </div>
            ))}
          </div>
          <small>✦　À meia-noite em Lisboa　✦</small>
        </section>
      </main>
      {import.meta.env.DEV && <button
        className="simulate"
        onClick={() => {
          const t = Date.now();
          setNow(t);
          simulate(simulation ? null : t + 10000);
        }}
      >
        {simulation ? "Cancelar simulação" : "Simular os últimos 10 segundos"}
      </button>}
    </div>
  );
}
createRoot(document.getElementById("root")!).render(
  OPENING_MODE === "PREVIEW" && !(import.meta.env.DEV && new URLSearchParams(location.search).has("previa")) ? <App /> : <Preview />,
);
