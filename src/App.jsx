import React, { useState, useEffect, useRef, useCallback } from "react";
import demoVideo from "./assets/demo.mp4";
import {
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  MessageSquare,
  Mic,
  Cloud,
  Search,
  Megaphone,
  ArrowRight,
  Menu,
  X,
  Flame,
  Sun,
  Moon,
  Snowflake,
  Server,
  UploadCloud,
  ShieldCheck,
  Globe2,
  Link2,
  ListChecks,
  Sparkles,
} from "lucide-react";

/* ----------------------------- Static data ----------------------------- */

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#pipeline", label: "How scoring works" },
  { href: "#dashboard", label: "Dashboard" },
  { href: "#contact", label: "Contact" },
];

const SERVICES = [
  {
    id: "calling",
    icon: Phone,
    name: "AI calling",
    tagline: "Inbound and outbound voice agents",
    description:
      "An AI voice agent answers every incoming call and can also place outbound calls on your behalf. Each conversation is recorded, transcribed, and summarised automatically, then scored so you know exactly who to follow up with first.",
    bullets: [
      "Inbound calls answered 24/7, no hold music",
      "Outbound calling campaigns run on autopilot",
      "Full call recording and transcript for every call",
      "Auto-summary of intent, objections, and next step",
    ],
  },
  {
    id: "chatbot",
    icon: MessageSquare,
    name: "AI chatbot",
    tagline: "A trained assistant for your website",
    description:
      "Register your business, add your FAQs and product details, and get a chat widget that opens on its own page and can be shared anywhere. Visitors can type or speak in the language they're comfortable in, and every conversation rolls up to the same dashboard as your calls.",
    bullets: [
      "Trained on the FAQs and details you provide",
      "Opens on its own shareable page or embeds anywhere",
      "Voice input with a mic button, replies in text and audio",
      "Speaks the customer's language, not just English",
    ],
  },
  {
    id: "cloud",
    icon: Cloud,
    name: "Cloud & hosting",
    tagline: "Storage, deployment, upkeep",
    description:
      "We store your data, deploy your website, and keep it running. That covers hosting, storage, backups, and the routine maintenance that most teams don't have time for.",
    bullets: [
      "Managed storage for your files and media",
      "Website deployment with zero-downtime releases",
      "Ongoing monitoring, backups, and patching",
      "One team to call when something needs fixing",
    ],
  },
  {
    id: "seo",
    icon: Search,
    name: "SEO",
    tagline: "Get found before you get called",
    description:
      "Technical fixes, on-page optimisation, and content structure aimed at moving your pages up the results for the searches your customers are actually making.",
    bullets: [
      "Technical audit and on-page fixes",
      "Keyword mapping tied to real buying intent",
      "Content structure built for search and for people",
      "Monthly ranking and traffic reporting",
    ],
  },
  {
    id: "marketing",
    icon: Megaphone,
    name: "Digital marketing",
    tagline: "Bring the traffic, then convert it",
    description:
      "Paid, social, and content campaigns designed to feed the same funnel your calling and chatbot agents already work — so every channel ends up in one dashboard.",
    bullets: [
      "Search and social ad campaigns",
      "Content and social calendar management",
      "Landing pages built to convert",
      "Everything reported alongside your lead scores",
    ],
  },
];

const PIPELINE_STEPS = [
  {
    title: "Conversation happens",
    body: "A customer calls in, gets called, or opens the chat widget.",
  },
  {
    title: "Transcript captured",
    body: "Every word is transcribed automatically, no manual note-taking.",
  },
  {
    title: "AI summarises it",
    body: "Intent, tone, objections, and requests are pulled out in plain language.",
  },
  {
    title: "Lead is scored",
    body: "Signals like urgency, budget, and interest are weighed into a score.",
  },
  {
    title: "Tagged and pushed",
    body: "The conversation lands on your dashboard as cold, warm, or hot.",
  },
];

const CHATBOT_STEPS = [
  {
    title: "Register and add FAQs",
    body: "Create your business profile and paste in whatever content, FAQs, or product details you want the bot to know.",
  },
  {
    title: "Preview and customise",
    body: "Open the bot on its own page, try it out, choose the languages it should speak.",
  },
  {
    title: "Share the link",
    body: "Send the link anywhere or embed the widget on your site. Every chat flows back to your dashboard.",
  },
];

const DASHBOARD_ROWS = [
  {
    company: "Aarav Textiles",
    initials: "AT",
    channel: "call",
    direction: "inbound",
    summary: "Asked about bulk pricing for cotton yarn, wants a quote by Friday.",
    tag: "hot",
    time: "2m ago",
  },
  {
    company: "Lumen Interiors",
    initials: "LI",
    channel: "chat",
    summary: "Browsed the warranty FAQ, left without sharing contact details.",
    tag: "cold",
    time: "14m ago",
  },
  {
    company: "Kavya Skincare",
    initials: "KS",
    channel: "call",
    direction: "outbound",
    summary: "Interested, but wants to check with a partner before deciding.",
    tag: "warm",
    time: "26m ago",
  },
  {
    company: "Orbit Fitness",
    initials: "OF",
    channel: "chat",
    summary: "Asked about pricing in Tamil, requested a demo call.",
    tag: "hot",
    time: "41m ago",
  },
  {
    company: "Nilaya D\u00e9cor",
    initials: "ND",
    channel: "call",
    direction: "inbound",
    summary: "General enquiry, asked to be called back next month.",
    tag: "cold",
    time: "1h ago",
  },
];

const TAG_META = {
  hot: { icon: Flame, label: "Hot", color: "var(--coral)", bg: "var(--coral-dim)" },
  warm: { icon: Sun, label: "Warm", color: "var(--amber)", bg: "var(--amber-dim)" },
  cold: { icon: Snowflake, label: "Cold", color: "var(--cyan)", bg: "var(--cyan-dim)" },
};

const LANGUAGES = [
  {
    id: "en",
    label: "English",
    user: "What are your pricing plans?",
    bot: "We have three plans \u2014 Starter, Growth, and Scale. Want a quick comparison?",
  },
  {
    id: "ta",
    label: "தமிழ்",
    user: "உங்கள் விலை திட்டங்கள் என்ன?",
    bot: "எங்களிடம் மூன்று திட்டங்கள் உள்ளன — Starter, Growth, Scale. விரைவான ஒப்பீடு வேண்டுமா?",
  },
  {
    id: "hi",
    label: "हिन्दी",
    user: "आपकी प्राइसिंग प्लान क्या हैं?",
    bot: "हमारे पास तीन प्लान हैं — Starter, Growth, Scale. क्या आप जल्दी तुलना चाहेंगे?",
  },
];

/* ----------------------------- Small helpers ---------------------------- */

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ as: Tag = "div", className = "", style, children }) {
  const [ref, visible] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`ef-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}

function TagPill({ tag }) {
  const meta = TAG_META[tag];
  const Icon = meta.icon;
  return (
    <span
      className="ef-pill"
      style={{ color: meta.color, background: meta.bg, borderColor: meta.color }}
    >
      <Icon size={13} strokeWidth={2.3} />
      {meta.label}
    </span>
  );
}

/* -------------------------- Lead field visual --------------------------- */

function LeadField() {
  const [dots, setDots] = useState([]);
  const idRef = useRef(0);

  const zoneFor = useCallback((r) => {
    if (r < 42) return "hot";
    if (r < 78) return "warm";
    return "cold";
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      idRef.current += 1;
      const angle = Math.random() * 360;
      const radius = 18 + Math.random() * 100;
      const zone = zoneFor(radius);
      const dot = { id: idRef.current, angle, radius, zone };
      setDots((prev) => [...prev.slice(-14), dot]);
      setTimeout(() => {
        setDots((prev) => prev.filter((d) => d.id !== dot.id));
      }, 2600);
    }, 750);
    return () => clearInterval(interval);
  }, [zoneFor]);

  return (
    <div className="ef-field">
      <div className="ef-field-sweep" />
      <svg viewBox="0 0 300 300" className="ef-field-rings" aria-hidden="true">
        <circle cx="150" cy="150" r="120" className="ef-ring ef-ring-cold" />
        <circle cx="150" cy="150" r="78" className="ef-ring ef-ring-warm" />
        <circle cx="150" cy="150" r="42" className="ef-ring ef-ring-hot" />
      </svg>
      {dots.map((d) => {
        const rad = (d.angle * Math.PI) / 180;
        const x = 150 + d.radius * Math.cos(rad);
        const y = 150 + d.radius * Math.sin(rad);
        const color =
          d.zone === "hot" ? "var(--coral)" : d.zone === "warm" ? "var(--amber)" : "var(--cyan)";
        return (
          <span
            key={d.id}
            className="ef-blip"
            style={{ left: `${(x / 300) * 100}%`, top: `${(y / 300) * 100}%`, background: color }}
          />
        );
      })}
      <div className="ef-field-core">
        <Sparkles size={18} strokeWidth={1.6} />
      </div>
    </div>
  );
}

/* ------------------------------ Chat demo ------------------------------- */

function ChatDemo() {
  const [langId, setLangId] = useState("en");
  const [listening, setListening] = useState(false);
  const lang = LANGUAGES.find((l) => l.id === langId);

  const onMic = () => {
    if (listening) return;
    setListening(true);
    setTimeout(() => setListening(false), 1500);
  };

  return (
    <div className="ef-chatcard">
      <div className="ef-chatcard-head">
        <span className="ef-dot" />
        <span className="ef-dot" />
        <span className="ef-dot" />
        <span className="ef-chatcard-title">Lead dashboard</span>
        <div className="ef-lang-group" role="group" aria-label="Choose a language">
          {LANGUAGES.map((l) => (
            <button
              key={l.id}
              className={`ef-lang-pill ${l.id === langId ? "is-active" : ""}`}
              onClick={() => setLangId(l.id)}
              type="button"
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
      <div className="ef-chatcard-body" style={{ gap: 10 }}>
        <div style={{ display: "grid", gap: 8 }}>
          {[
            { key: "hot", label: "Hot", subtitle: "12 ready now", color: "var(--coral)" },
            { key: "warm", label: "Warm", subtitle: "8 comparing", color: "var(--amber)" },
            { key: "cold", label: "Cold", subtitle: "5 exploring", color: "var(--cyan)" },
          ].map((item) => (
            <div
              key={item.key}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 12px",
                borderRadius: 10,
                background: "var(--panel)",
                border: "1px solid var(--border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: item.color }} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>{item.subtitle}</div>
                </div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: item.color }}>●</span>
            </div>
          ))}
        </div>
        <div style={{ padding: "10px 12px", borderRadius: 10, background: "var(--panel-2)", border: "1px solid var(--border)" }}>
          <div style={{ fontSize: 11.5, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
            Latest intent
          </div>
          <div style={{ fontSize: 13, color: "var(--text)" }}>{lang.user}</div>
          <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 6 }}>{lang.bot}</div>
        </div>
      </div>
      <div className="ef-chatcard-input">
        <span className="ef-input-fake">Type a message&hellip;</span>
        <button
          className={`ef-mic ${listening ? "is-listening" : ""}`}
          onClick={onMic}
          type="button"
          aria-label="Speak your question"
        >
          <Mic size={16} strokeWidth={2.1} />
        </button>
      </div>
    </div>
  );
}

/* -------------------------- Service detail mock -------------------------- */

function ServiceMock({ id }) {
  if (id === "calling") {
    const calls = [
      { dir: "in", n: "+91 98••• 4021", dur: "4:12", tag: "hot", note: "Wants bulk quote by Friday" },
      { dir: "out", n: "+91 90••• 7735", dur: "2:48", tag: "warm", note: "Checking with partner" },
      { dir: "in", n: "+91 87••• 1190", dur: "0:51", tag: "cold", note: "General enquiry only" },
    ];
    return (
      <div className="ef-mock-card">
        <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid var(--border)", background: "var(--panel)" }}>
          <video
            src={demoVideo}
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: 240, objectFit: "contain", display: "block", background: "var(--panel-2)", borderRadius: 16 }}
          />
        </div>
        {calls.map((c, i) => (
          <div className="ef-call-row" key={i}>
            <span className={`ef-call-dir ${c.dir === "in" ? "is-in" : "is-out"}`}>
              {c.dir === "in" ? <PhoneIncoming size={14} /> : <PhoneOutgoing size={14} />}
            </span>
            <div className="ef-call-info">
              <span className="ef-call-number">{c.n}</span>
              <span className="ef-call-note">{c.note}</span>
            </div>
            <span className="ef-call-dur">{c.dur}</span>
            <TagPill tag={c.tag} />
          </div>
        ))}
      </div>
    );
  }
  if (id === "chatbot") {
    return <ChatDemo />;
  }
  if (id === "cloud") {
    const items = [
      { icon: Server, label: "Storage" },
      { icon: UploadCloud, label: "Deploy" },
      { icon: ShieldCheck, label: "Monitor & backup" },
    ];
    return (
      <div className="ef-mock-card ef-cloud-row">
        {items.map((it, i) => {
          const Icon = it.icon;
          return (
            <div className="ef-cloud-item" key={i}>
              <div className="ef-cloud-icon">
                <Icon size={20} strokeWidth={1.7} />
              </div>
              <span>{it.label}</span>
              {i < items.length - 1 && <span className="ef-cloud-link" />}
            </div>
          );
        })}
      </div>
    );
  }
  if (id === "seo") {
    const points = "0,58 20,52 40,54 60,38 80,30 100,14";
    return (
      <div className="ef-mock-card">
        <div className="ef-seo-head">
          <span>Keyword rank</span>
          <span className="ef-seo-badge">#42 &rarr; #6</span>
        </div>
        <svg viewBox="0 0 100 60" className="ef-seo-chart" preserveAspectRatio="none">
          <polyline points={points} className="ef-seo-line" />
        </svg>
        <div className="ef-seo-labels">
          <span>Week 1</span>
          <span>Week 6</span>
        </div>
      </div>
    );
  }
  const channels = [
    { label: "Search ads", pct: 72 },
    { label: "Social", pct: 54 },
    { label: "Content", pct: 61 },
    { label: "Email", pct: 40 },
  ];
  return (
    <div className="ef-mock-card">
      {channels.map((c, i) => (
        <div className="ef-chan-row" key={i}>
          <span className="ef-chan-label">{c.label}</span>
          <div className="ef-chan-bar">
            <div className="ef-chan-fill" style={{ width: `${c.pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------- App ---------------------------------- */

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [activeService, setActiveService] = useState(SERVICES[0].id);
  const [formSent, setFormSent] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("echofield-theme") || "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    document.body.style.backgroundColor = theme === "dark" ? "#0A0E17" : "#F6F8FC";
    document.body.style.color = theme === "dark" ? "#E8ECF4" : "#0F172A";
    window.localStorage.setItem("echofield-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const scrollTo = (e, href) => {
    e.preventDefault();
    setNavOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeMeta = SERVICES.find((s) => s.id === activeService);

  const onSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="ef-root" data-theme={theme}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

        .ef-root {
          --void: #0A0E17;
          --panel: #111927;
          --panel-2: #16202f;
          --border: #24304a;
          --border-soft: #1b2536;
          --text: #E8ECF4;
          --muted: #8B96AB;
          --cyan: #38BDF8;
          --cyan-dim: rgba(56,189,248,0.14);
          --amber: #FBBF24;
          --amber-dim: rgba(251,191,36,0.14);
          --coral: #FB6A4A;
          --coral-dim: rgba(251,106,74,0.14);
          --nav-bg: rgba(10,14,23,0.72);
          --display: 'Space Grotesk', sans-serif;
          --body: 'Inter', sans-serif;
          --mono: 'JetBrains Mono', monospace;
          background: var(--void);
          color: var(--text);
          font-family: var(--body);
          line-height: 1.55;
          overflow-x: hidden;
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .ef-root[data-theme="light"] {
          --void: #F6F8FC;
          --panel: #FFFFFF;
          --panel-2: #F2F5FB;
          --border: #D9E2F0;
          --border-soft: #E7EBF5;
          --text: #0F172A;
          --muted: #5B6474;
          --cyan: #0F6FFF;
          --cyan-dim: rgba(15,111,255,0.12);
          --amber: #B7791F;
          --amber-dim: rgba(183,121,31,0.14);
          --coral: #CE4F2D;
          --coral-dim: rgba(206,79,45,0.12);
          --nav-bg: rgba(255,255,255,0.82);
        }
        .ef-root * { box-sizing: border-box; }
        .ef-root a { color: inherit; text-decoration: none; }
        .ef-root button { font-family: var(--body); cursor: pointer; }
        .ef-wrap { max-width: 1180px; margin: 0 auto; padding: 0 28px; }
        .ef-eyebrow {
          font-family: var(--mono); font-size: 12px; letter-spacing: 0.14em;
          text-transform: uppercase; color: var(--cyan); display: inline-flex;
          align-items: center; gap: 8px;
        }
        .ef-eyebrow::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: var(--cyan); box-shadow: 0 0 0 4px var(--cyan-dim); }
        h1, h2, h3 { font-family: var(--display); font-weight: 600; margin: 0; letter-spacing: -0.01em; }
        p { margin: 0; }

        /* nav */
        .ef-nav {
          position: sticky; top: 0; z-index: 50;
          background: var(--nav-bg); backdrop-filter: blur(14px);
          border-bottom: 1px solid var(--border-soft);
        }
        .ef-nav-inner { display: flex; align-items: center; justify-content: space-between; padding: 16px 28px; max-width: 1180px; margin: 0 auto; }
        .ef-logo { display: flex; align-items: center; gap: 9px; font-family: var(--display); font-size: 18px; font-weight: 700; }
        .ef-logo-mark { width: 26px; height: 26px; border-radius: 8px; background: linear-gradient(135deg, var(--cyan), #1c6f96); display: flex; align-items: center; justify-content: center; color: var(--void); }
        .ef-nav-links { display: flex; gap: 30px; }
        .ef-nav-links a { font-size: 14.5px; color: var(--muted); transition: color 0.2s ease; }
        .ef-nav-links a:hover { color: var(--text); }
        .ef-nav-cta { display: flex; align-items: center; gap: 12px; }
        .ef-theme-toggle {
          width: 40px; height: 40px; border-radius: 999px; border: 1px solid var(--border);
          background: var(--panel); color: var(--text); display: inline-flex; align-items: center; justify-content: center;
          transition: transform 0.18s ease, border-color 0.18s ease, background 0.2s ease;
        }
        .ef-theme-toggle:hover { border-color: var(--cyan); transform: translateY(-1px); }
        .ef-btn {
          font-family: var(--body); font-weight: 600; font-size: 14px;
          padding: 10px 18px; border-radius: 9px; border: 1px solid transparent;
          display: inline-flex; align-items: center; gap: 8px; transition: transform 0.18s ease, background 0.2s ease, border-color 0.2s ease;
        }
        .ef-btn:active { transform: scale(0.97); }
        .ef-btn-primary { background: var(--cyan); color: #04202e; }
        .ef-btn-primary:hover { background: #5ccdfa; }
        .ef-btn-ghost { border-color: var(--border); color: var(--text); }
        .ef-btn-ghost:hover { border-color: var(--cyan); color: var(--cyan); }
        .ef-burger { display: none; background: none; border: none; color: var(--text); }
        .ef-mobile-menu { display: none; }

        /* hero */
        .ef-hero { padding: 96px 0 64px; position: relative; }
        .ef-hero-grid { display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 56px; align-items: center; }
        .ef-hero h1 { font-size: 50px; line-height: 1.08; margin: 18px 0 22px; }
        .ef-hero-sub { font-size: 17px; color: var(--muted); max-width: 480px; margin-bottom: 32px; }
        .ef-hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; }
        .ef-capstrip { margin-top: 56px; display: flex; flex-wrap: wrap; gap: 10px 14px; }
        .ef-cap { font-family: var(--mono); font-size: 12px; color: var(--muted); border: 1px solid var(--border-soft); padding: 6px 12px; border-radius: 999px; }

        /* lead field */
        .ef-field { position: relative; width: 100%; max-width: 380px; aspect-ratio: 1/1; margin: 0 auto; }
        .ef-field-rings { position: absolute; inset: 0; width: 100%; height: 100%; }
        .ef-ring { fill: none; stroke-width: 1; }
        .ef-ring-cold { stroke: rgba(56,189,248,0.35); }
        .ef-ring-warm { stroke: rgba(251,191,36,0.35); }
        .ef-ring-hot { stroke: rgba(251,106,74,0.4); }
        .ef-field-sweep {
          position: absolute; inset: 6%; border-radius: 50%;
          background: conic-gradient(from 0deg, rgba(56,189,248,0.22), transparent 26%);
          animation: ef-spin 4.5s linear infinite;
        }
        .ef-field-core {
          position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
          width: 34px; height: 34px; border-radius: 50%; background: var(--panel-2);
          border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--cyan);
        }
        .ef-blip {
          position: absolute; width: 8px; height: 8px; border-radius: 50%; transform: translate(-50%, -50%);
          animation: ef-blip 2.6s ease-out forwards;
        }
        @keyframes ef-blip {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.4); }
          15% { opacity: 1; transform: translate(-50%, -50%) scale(1.3); }
          70% { opacity: 0.85; transform: translate(-50%, -50%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -50%) scale(0.6); }
        }
        @keyframes ef-spin { to { transform: rotate(360deg); } }
        .ef-field-legend { display: flex; justify-content: center; gap: 20px; margin-top: 18px; }
        .ef-legend-item { display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: var(--muted); }

        /* pill */
        .ef-pill {
          display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 600;
          padding: 4px 10px; border-radius: 999px; border: 1px solid; font-family: var(--body); white-space: nowrap;
        }

        /* section shell */
        .ef-section { padding: 88px 0; border-top: 1px solid var(--border-soft); }
        .ef-section-head { max-width: 620px; margin-bottom: 48px; }
        .ef-section-head h2 { font-size: 34px; margin: 14px 0 12px; }
        .ef-section-head p { color: var(--muted); font-size: 16px; }

        /* reveal */
        .ef-reveal { opacity: 0; transform: translateY(22px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .ef-reveal.is-visible { opacity: 1; transform: translateY(0); }

        /* services console */
        .ef-console { display: grid; grid-template-columns: 300px 1fr; gap: 0; border: 1px solid var(--border); border-radius: 16px; overflow: hidden; background: var(--panel); }
        .ef-console-list { border-right: 1px solid var(--border); }
        .ef-tab {
          width: 100%; text-align: left; background: none; border: none; color: var(--muted);
          padding: 20px 22px; display: flex; align-items: center; gap: 13px; border-bottom: 1px solid var(--border-soft);
          font-size: 14.5px; transition: background 0.18s ease, color 0.18s ease;
        }
        .ef-tab-icon { width: 34px; height: 34px; border-radius: 9px; background: var(--panel-2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--muted); transition: color 0.18s ease, background 0.18s ease; }
        .ef-tab:hover { color: var(--text); }
        .ef-tab.is-active { background: var(--panel-2); color: var(--text); }
        .ef-tab.is-active .ef-tab-icon { color: var(--cyan); background: var(--cyan-dim); }
        .ef-tab-name { font-weight: 600; display: block; color: var(--text); }
        .ef-tab-tagline { font-size: 12.5px; color: var(--muted); }
        .ef-console-detail { padding: 40px; display: grid; gap: 28px; }
        .ef-console-detail h3 { font-size: 22px; }
        .ef-console-desc { color: var(--muted); font-size: 15px; margin-top: 10px; }
        .ef-bullets { list-style: none; padding: 0; margin: 18px 0 0; display: grid; gap: 10px; }
        .ef-bullets li { display: flex; gap: 10px; font-size: 14px; color: var(--text); }
        .ef-bullets li::before { content: ''; width: 6px; height: 6px; margin-top: 7px; border-radius: 50%; background: var(--cyan); flex-shrink: 0; }

        .ef-mock-card { background: var(--panel-2); border: 1px solid var(--border); border-radius: 12px; padding: 18px; display: grid; gap: 12px; }
        .ef-call-row { display: flex; align-items: center; gap: 12px; padding: 10px; border-radius: 9px; background: var(--panel); }
        .ef-call-dir { width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .ef-call-dir.is-in { background: var(--cyan-dim); color: var(--cyan); }
        .ef-call-dir.is-out { background: var(--amber-dim); color: var(--amber); }
        .ef-call-info { display: flex; flex-direction: column; flex: 1; min-width: 0; }
        .ef-call-number { font-family: var(--mono); font-size: 12.5px; }
        .ef-call-note { font-size: 12.5px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .ef-call-dur { font-family: var(--mono); font-size: 12px; color: var(--muted); }

        .ef-chatcard { background: var(--panel-2); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
        .ef-chatcard-head { display: flex; align-items: center; gap: 6px; padding: 12px 16px; border-bottom: 1px solid var(--border); }
        .ef-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--border); }
        .ef-chatcard-title { font-size: 12.5px; color: var(--muted); margin-left: 6px; flex: 1; }
        .ef-lang-group { display: flex; gap: 6px; }
        .ef-lang-pill { font-size: 11.5px; padding: 4px 9px; border-radius: 999px; border: 1px solid var(--border); background: none; color: var(--muted); transition: all 0.18s ease; }
        .ef-lang-pill.is-active { border-color: var(--cyan); color: var(--cyan); background: var(--cyan-dim); }
        .ef-chatcard-body { padding: 18px 16px; display: grid; gap: 10px; min-height: 90px; }
        .ef-bubble { max-width: 82%; padding: 9px 13px; border-radius: 12px; font-size: 13.5px; }
        .ef-bubble-user { justify-self: end; background: var(--cyan-dim); color: var(--text); border-bottom-right-radius: 4px; }
        .ef-bubble-bot { justify-self: start; background: var(--panel); border: 1px solid var(--border); border-bottom-left-radius: 4px; }
        .ef-chatcard-input { display: flex; align-items: center; gap: 10px; padding: 12px 16px; border-top: 1px solid var(--border); }
        .ef-input-fake { flex: 1; font-size: 13px; color: var(--muted); }
        .ef-mic { width: 32px; height: 32px; border-radius: 50%; border: 1px solid var(--border); background: var(--panel); color: var(--muted); display: flex; align-items: center; justify-content: center; position: relative; }
        .ef-mic.is-listening { color: var(--coral); border-color: var(--coral); }
        .ef-mic.is-listening::after { content: ''; position: absolute; inset: -6px; border-radius: 50%; border: 1px solid var(--coral); animation: ef-pulse 1.1s ease-out infinite; }
        @keyframes ef-pulse { 0% { transform: scale(0.85); opacity: 0.9; } 100% { transform: scale(1.5); opacity: 0; } }

        .ef-cloud-row { display: flex; align-items: center; justify-content: center; gap: 0; padding: 30px 12px; }
        .ef-cloud-item { display: flex; flex-direction: column; align-items: center; gap: 10px; font-size: 12.5px; color: var(--muted); position: relative; padding: 0 26px; }
        .ef-cloud-icon { width: 52px; height: 52px; border-radius: 14px; background: var(--panel); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--cyan); }
        .ef-cloud-link { position: absolute; top: 26px; left: 100%; width: 26px; height: 1px; background: repeating-linear-gradient(90deg, var(--border) 0 6px, transparent 6px 10px); }

        .ef-seo-head { display: flex; justify-content: space-between; align-items: center; font-size: 13px; color: var(--muted); }
        .ef-seo-badge { font-family: var(--mono); color: var(--cyan); }
        .ef-seo-chart { width: 100%; height: 90px; }
        .ef-seo-line { fill: none; stroke: var(--cyan); stroke-width: 1.6; }
        .ef-seo-labels { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--muted); }

        .ef-chan-row { display: flex; align-items: center; gap: 14px; }
        .ef-chan-label { width: 84px; font-size: 12.5px; color: var(--muted); flex-shrink: 0; }
        .ef-chan-bar { flex: 1; height: 6px; border-radius: 999px; background: var(--panel); overflow: hidden; }
        .ef-chan-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--cyan), #7dd8fb); }

        /* pipeline */
        .ef-pipeline { display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px; position: relative; }
        .ef-pipeline::before { content: ''; position: absolute; top: 22px; left: 8%; right: 8%; height: 1px; background: var(--border); }
        .ef-pipe-step { position: relative; background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 20px 16px; }
        .ef-pipe-num { width: 26px; height: 26px; border-radius: 50%; background: var(--cyan-dim); color: var(--cyan); font-family: var(--mono); font-size: 12px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; position: relative; z-index: 1; }
        .ef-pipe-step h3 { font-size: 15px; margin-bottom: 6px; }
        .ef-pipe-step p { font-size: 13px; color: var(--muted); }

        /* chatbot steps */
        .ef-steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .ef-step-card { border: 1px solid var(--border); background: var(--panel); border-radius: 14px; padding: 26px; }
        .ef-step-num { font-family: var(--mono); font-size: 13px; color: var(--cyan); margin-bottom: 12px; display: block; }
        .ef-step-card h3 { font-size: 17px; margin-bottom: 8px; }
        .ef-step-card p { font-size: 13.5px; color: var(--muted); }

        /* dashboard */
        .ef-dash { border: 1px solid var(--border); border-radius: 16px; overflow: hidden; background: var(--panel); }
        .ef-dash-head { display: grid; grid-template-columns: 1.4fr 2.6fr 0.8fr 0.6fr; gap: 12px; padding: 14px 22px; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); border-bottom: 1px solid var(--border); }
        .ef-dash-row { display: grid; grid-template-columns: 1.4fr 2.6fr 0.8fr 0.6fr; gap: 12px; padding: 16px 22px; align-items: center; border-bottom: 1px solid var(--border-soft); transition: background 0.18s ease; }
        .ef-dash-row:last-child { border-bottom: none; }
        .ef-dash-row:hover { background: var(--panel-2); }
        .ef-dash-company { display: flex; align-items: center; gap: 10px; }
        .ef-avatar { width: 32px; height: 32px; border-radius: 9px; background: var(--panel-2); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-family: var(--mono); font-size: 11px; color: var(--cyan); flex-shrink: 0; }
        .ef-dash-name { font-size: 14px; font-weight: 600; display: block; }
        .ef-dash-channel { font-size: 11.5px; color: var(--muted); display: flex; align-items: center; gap: 5px; }
        .ef-dash-summary { font-size: 13.5px; color: var(--muted); }
        .ef-dash-time { font-size: 12px; color: var(--muted); font-family: var(--mono); text-align: right; }

        /* contact */
        .ef-contact-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 56px; }
        .ef-contact-list { display: grid; gap: 18px; margin-top: 28px; }
        .ef-contact-item { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; color: var(--muted); }
        .ef-contact-item b { color: var(--text); display: block; font-size: 13px; margin-bottom: 2px; }
        .ef-form { display: grid; gap: 14px; background: var(--panel); border: 1px solid var(--border); border-radius: 16px; padding: 28px; }
        .ef-field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .ef-form label { font-size: 12.5px; color: var(--muted); display: block; margin-bottom: 6px; }
        .ef-form input, .ef-form select, .ef-form textarea {
          width: 100%; background: var(--panel-2); border: 1px solid var(--border); border-radius: 9px;
          padding: 10px 12px; color: var(--text); font-family: var(--body); font-size: 14px; transition: border-color 0.18s ease, box-shadow 0.18s ease;
        }
        .ef-form input:focus, .ef-form select:focus, .ef-form textarea:focus { outline: none; border-color: var(--cyan); box-shadow: 0 0 0 3px var(--cyan-dim); }
        .ef-form textarea { resize: vertical; min-height: 90px; }
        .ef-success { display: flex; align-items: center; gap: 10px; color: var(--cyan); font-size: 14px; padding: 10px 0; }

        /* footer */
        .ef-footer { border-top: 1px solid var(--border-soft); padding: 56px 0 32px; }
        .ef-footer-grid { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 32px; }
        .ef-footer-tag { color: var(--muted); font-size: 13.5px; margin-top: 12px; max-width: 260px; }
        .ef-footer h4 { font-size: 13px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 14px; font-weight: 600; }
        .ef-footer ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
        .ef-footer a { font-size: 13.5px; color: var(--muted); transition: color 0.18s ease; }
        .ef-footer a:hover { color: var(--cyan); }
        .ef-footer-bottom { margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--border-soft); display: flex; justify-content: space-between; font-size: 12.5px; color: var(--muted); }

        @media (max-width: 980px) {
          .ef-hero-grid { grid-template-columns: 1fr; }
          .ef-hero h1 { font-size: 38px; }
          .ef-console { grid-template-columns: 1fr; }
          .ef-console-list { display: flex; overflow-x: auto; border-right: none; border-bottom: 1px solid var(--border); }
          .ef-tab { flex-shrink: 0; width: auto; border-bottom: none; }
          .ef-pipeline { grid-template-columns: repeat(2, 1fr); }
          .ef-pipeline::before { display: none; }
          .ef-steps-grid { grid-template-columns: 1fr; }
          .ef-dash-head { display: none; }
          .ef-dash-row { grid-template-columns: 1fr; gap: 8px; }
          .ef-contact-grid { grid-template-columns: 1fr; }
          .ef-field-row { grid-template-columns: 1fr; }
          .ef-footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 720px) {
          .ef-nav-links { display: none; }
          .ef-nav-cta .ef-btn-ghost { display: none; }
          .ef-burger { display: block; }
          .ef-mobile-menu.is-open { display: flex; flex-direction: column; gap: 4px; padding: 8px 28px 18px; border-bottom: 1px solid var(--border-soft); }
          .ef-mobile-menu a { padding: 10px 0; font-size: 15px; color: var(--muted); }
        }
        @media (prefers-reduced-motion: reduce) {
          .ef-reveal { transition: none; opacity: 1; transform: none; }
          .ef-field-sweep, .ef-blip, .ef-mic.is-listening::after { animation: none; }
        }
      `}</style>

      {/* NAV */}
      <header className="ef-nav">
        <div className="ef-nav-inner">
          <a href="#top" className="ef-logo" onClick={(e) => scrollTo(e, "#top")}>
            <span className="ef-logo-mark"><Sparkles size={15} strokeWidth={2.2} /></span>
            Echofield
          </a>
          <nav className="ef-nav-links">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
            ))}
          </nav>
          <div className="ef-nav-cta">
            <button className="ef-theme-toggle" onClick={toggleTheme} type="button" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a href="#contact" className="ef-btn ef-btn-ghost" onClick={(e) => scrollTo(e, "#contact")}>Sign in</a>
            <a href="#contact" className="ef-btn ef-btn-primary" onClick={(e) => scrollTo(e, "#contact")}>
              Book a demo <ArrowRight size={15} />
            </a>
            <button className="ef-burger" onClick={() => setNavOpen((v) => !v)} aria-label="Toggle menu">
              {navOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className={`ef-mobile-menu ${navOpen ? "is-open" : ""}`}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => scrollTo(e, l.href)}>{l.label}</a>
          ))}
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="ef-hero">
        <div className="ef-wrap ef-hero-grid">
          <div>
            <span className="ef-eyebrow">AI growth infrastructure</span>
            <h1>Every conversation, <br />read before it's over.</h1>
            <p className="ef-hero-sub">
              Echofield answers your calls, chats with your customers, hosts your website, and tells you
              exactly who's ready to buy &mdash; in the languages your customers actually speak.
            </p>
            <div className="ef-hero-ctas">
              <a href="#contact" className="ef-btn ef-btn-primary" onClick={(e) => scrollTo(e, "#contact")}>
                Book a demo <ArrowRight size={15} />
              </a>
              <a href="#pipeline" className="ef-btn ef-btn-ghost" onClick={(e) => scrollTo(e, "#pipeline")}>
                See how scoring works
              </a>
            </div>
            <div className="ef-capstrip">
              {["Inbound + outbound calling", "Auto transcription & summaries", "Hot / warm / cold scoring", "5+ Indian languages", "Cloud hosting & upkeep", "SEO & digital marketing"].map(
                (c) => (
                  <span className="ef-cap" key={c}>{c}</span>
                )
              )}
            </div>
          </div>
          <div>
            <LeadField />
            <div className="ef-field-legend">
              <span className="ef-legend-item"><Snowflake size={13} color="var(--cyan)" /> Cold &mdash; exploring</span>
              <span className="ef-legend-item"><Sun size={13} color="var(--amber)" /> Warm &mdash; comparing</span>
              <span className="ef-legend-item"><Flame size={13} color="var(--coral)" /> Hot &mdash; ready</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="ef-section">
        <div className="ef-wrap">
          <Reveal className="ef-section-head">
            <span className="ef-eyebrow">What we run for you</span>
            <h2>One console. Five ways to grow.</h2>
            <p>Pick a service to see how it works and what lands on your dashboard.</p>
          </Reveal>
          <Reveal>
            <div className="ef-console">
              <div className="ef-console-list">
                {SERVICES.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.id}
                      className={`ef-tab ${activeService === s.id ? "is-active" : ""}`}
                      onClick={() => setActiveService(s.id)}
                      type="button"
                    >
                      <span className="ef-tab-icon"><Icon size={17} strokeWidth={1.8} /></span>
                      <span>
                        <span className="ef-tab-name">{s.name}</span>
                        <span className="ef-tab-tagline">{s.tagline}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="ef-console-detail">
                <div>
                  <h3>{activeMeta.name}</h3>
                  <p className="ef-console-desc">{activeMeta.description}</p>
                  <ul className="ef-bullets">
                    {activeMeta.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
                <ServiceMock id={activeService} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PIPELINE */}
      <section id="pipeline" className="ef-section">
        <div className="ef-wrap">
          <Reveal className="ef-section-head">
            <span className="ef-eyebrow">Behind the scenes</span>
            <h2>How a conversation becomes a lead score</h2>
            <p>The same pipeline runs whether the conversation happened on a call or in the chatbot.</p>
          </Reveal>
          <Reveal>
            <div className="ef-pipeline">
              {PIPELINE_STEPS.map((s, i) => (
                <div className="ef-pipe-step" key={s.title}>
                  <span className="ef-pipe-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHATBOT SETUP */}
      <section className="ef-section">
        <div className="ef-wrap">
          <Reveal className="ef-section-head">
            <span className="ef-eyebrow">Setting up the chatbot</span>
            <h2>Live in three steps</h2>
            <p>No developer needed to get a trained, multilingual chatbot in front of your customers.</p>
          </Reveal>
          <Reveal>
            <div className="ef-steps-grid">
              {CHATBOT_STEPS.map((s, i) => (
                <div className="ef-step-card" key={s.title}>
                  <span className="ef-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* DASHBOARD */}
      <section id="dashboard" className="ef-section">
        <div className="ef-wrap">
          <Reveal className="ef-section-head">
            <span className="ef-eyebrow">One inbox for every channel</span>
            <h2>Calls and chats, scored side by side</h2>
            <p>Every conversation, whatever channel it came from, lands here already summarised and tagged.</p>
          </Reveal>
          <Reveal>
            <div className="ef-dash">
              <div className="ef-dash-head">
                <span>Company</span>
                <span>Summary</span>
                <span>Status</span>
                <span style={{ textAlign: "right" }}>Time</span>
              </div>
              {DASHBOARD_ROWS.map((r) => (
                <div className="ef-dash-row" key={r.company}>
                  <div className="ef-dash-company">
                    <span className="ef-avatar">{r.initials}</span>
                    <div>
                      <span className="ef-dash-name">{r.company}</span>
                      <span className="ef-dash-channel">
                        {r.channel === "call" ? (
                          r.direction === "inbound" ? <PhoneIncoming size={12} /> : <PhoneOutgoing size={12} />
                        ) : (
                          <MessageSquare size={12} />
                        )}
                        {r.channel === "call" ? `${r.direction} call` : "chat"}
                      </span>
                    </div>
                  </div>
                  <span className="ef-dash-summary">{r.summary}</span>
                  <TagPill tag={r.tag} />
                  <span className="ef-dash-time">{r.time}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="ef-section">
        <div className="ef-wrap ef-contact-grid">
          <Reveal>
            <span className="ef-eyebrow">Get started</span>
            <h2 style={{ fontSize: 34, marginTop: 14 }}>Let's set up your console</h2>
            <p style={{ color: "var(--muted)", marginTop: 12, fontSize: 15.5 }}>
              Tell us which service you want to start with, and we'll walk you through a working demo
              built around your business.
            </p>
            <div className="ef-contact-list">
              <div className="ef-contact-item">
                <Globe2 size={17} color="var(--cyan)" />
                <div><b>Coimbatore, Tamil Nadu</b>Working with businesses across India</div>
              </div>
              <div className="ef-contact-item">
                <Link2 size={17} color="var(--cyan)" />
                <div><b>hello@echofield.in</b>We reply within one business day</div>
              </div>
              <div className="ef-contact-item">
                <ListChecks size={17} color="var(--cyan)" />
                <div><b>No long-term lock-in</b>Start with one service, add more when you're ready</div>
              </div>
            </div>
          </Reveal>
          <Reveal>
            {formSent ? (
              <div className="ef-form">
                <div className="ef-success">
                  <Sparkles size={16} /> Request received &mdash; we'll be in touch shortly.
                </div>
              </div>
            ) : (
              <form className="ef-form" onSubmit={onSubmit}>
                <div className="ef-field-row">
                  <div>
                    <label htmlFor="ef-name">Name</label>
                    <input id="ef-name" placeholder="Your name" required />
                  </div>
                  <div>
                    <label htmlFor="ef-company">Company</label>
                    <input id="ef-company" placeholder="Business name" required />
                  </div>
                </div>
                <div>
                  <label htmlFor="ef-email">Email</label>
                  <input id="ef-email" type="email" placeholder="name@company.com" required />
                </div>
                <div>
                  <label htmlFor="ef-service">Service you're interested in</label>
                  <select id="ef-service" defaultValue="">
                    <option value="" disabled>Choose a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="ef-message">What are you trying to solve?</label>
                  <textarea id="ef-message" placeholder="Tell us a bit about your business" />
                </div>
                <button type="submit" className="ef-btn ef-btn-primary" style={{ justifyContent: "center" }}>
                  Request a demo <ArrowRight size={15} />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="ef-footer">
        <div className="ef-wrap">
          <div className="ef-footer-grid">
            <div>
              <a href="#top" className="ef-logo" onClick={(e) => scrollTo(e, "#top")}>
                <span className="ef-logo-mark"><Sparkles size={15} strokeWidth={2.2} /></span>
                Echofield
              </a>
              <p className="ef-footer-tag">
                AI calling, chatbots, hosting, SEO, and digital marketing &mdash; one console for how your
                business grows.
              </p>
            </div>
            <div>
              <h4>Services</h4>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}><a href="#services" onClick={(e) => scrollTo(e, "#services")}>{s.name}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Product</h4>
              <ul>
                <li><a href="#pipeline" onClick={(e) => scrollTo(e, "#pipeline")}>How scoring works</a></li>
                <li><a href="#dashboard" onClick={(e) => scrollTo(e, "#dashboard")}>Dashboard</a></li>
                <li><a href="#contact" onClick={(e) => scrollTo(e, "#contact")}>Book a demo</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>hello@echofield.in</li>
                <li>Coimbatore, Tamil Nadu</li>
              </ul>
            </div>
          </div>
          <div className="ef-footer-bottom">
            <span>&copy; {new Date().getFullYear()} Echofield</span>
            <span>Built for businesses that don't want to miss a hot lead</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
