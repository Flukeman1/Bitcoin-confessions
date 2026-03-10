import { useState } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Courier+Prime:ital,wght@0,400;0,700;1,400&display=swap');`;

const css = `
${FONTS}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #050505;
  --surface: #0a0a0a;
  --surface2: #111;
  --border: #1e1e1e;
  --red: #c0392b;
  --red-dim: rgba(192,57,43,0.1);
  --red-glow: rgba(192,57,43,0.25);
  --orange: #f7931a;
  --text: #e8e0d0;
  --muted: #555;
  --gold: #f5c842;
  --green: #27ae60;
  --white: #f0ece4;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Courier Prime', monospace;
  min-height: 100vh;
  background-image:
    radial-gradient(ellipse 80% 50% at 50% 0%, rgba(192,57,43,0.07), transparent),
    radial-gradient(ellipse 40% 40% at 90% 90%, rgba(192,57,43,0.04), transparent);
}

.app { max-width: 860px; margin: 0 auto; padding: 0 20px 100px; }

/* NAV */
.nav {
  display: flex; justify-content: space-between; align-items: center;
  padding: 20px 0; border-bottom: 1px solid var(--border);
}
.nav-brand { display: flex; align-items: center; gap: 12px; }
.nav-icon {
  width: 36px; height: 36px; background: var(--red);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; color: #fff; font-weight: 900;
}
.nav-name { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 900; }
.nav-name span { color: var(--red); font-style: italic; }
.nav-sub { font-size: 9px; color: var(--muted); letter-spacing: 0.2em; text-transform: uppercase; margin-top: 2px; }
.nav-tabs { display: flex; gap: 2px; }
.nav-tab {
  font-family: 'Courier Prime', monospace; font-size: 10px;
  letter-spacing: 0.15em; text-transform: uppercase;
  padding: 8px 16px; border: 1px solid transparent;
  background: none; color: var(--muted); cursor: pointer; transition: all 0.15s;
}
.nav-tab:hover { color: var(--text); }
.nav-tab.active { color: var(--red); border-color: var(--red); background: var(--red-dim); }
.connect-btn {
  font-family: 'Courier Prime', monospace; font-size: 11px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  padding: 10px 20px; border: 1px solid var(--red);
  background: none; color: var(--red); cursor: pointer; transition: all 0.2s;
}
.connect-btn:hover { background: var(--red); color: #fff; }
.connect-btn.on { background: var(--red); color: #fff; }

/* HERO */
.hero {
  text-align: center; padding: 64px 20px 52px;
  border-bottom: 1px solid var(--border); position: relative; overflow: hidden;
}
.hero::before {
  content: '✝'; position: absolute; font-size: 400px; opacity: 0.015;
  top: 50%; left: 50%; transform: translate(-50%, -50%);
  color: var(--red); pointer-events: none; font-family: serif;
}
.hero-eyebrow {
  display: inline-flex; align-items: center; gap: 8px;
  border: 1px solid var(--red); padding: 5px 16px;
  font-size: 9px; letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--red); margin-bottom: 28px;
}
.hero-eyebrow::before { content: '●'; animation: pulse 2s infinite; font-size: 7px; }
@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.2} }

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: clamp(42px, 9vw, 88px);
  font-weight: 900; line-height: 1; margin-bottom: 16px; letter-spacing: -0.02em;
}
.hero-title em { font-style: italic; color: var(--red); }
.hero-sub {
  font-size: 13px; color: var(--muted); line-height: 1.85;
  max-width: 440px; margin: 0 auto 36px;
}
.hero-sub strong { color: var(--text); }
.hero-btns { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; }
.btn-red {
  display: inline-flex; align-items: center; gap: 8px;
  background: var(--red); color: #fff; border: none; padding: 14px 32px;
  font-family: 'Courier Prime', monospace; font-size: 12px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.2s;
}
.btn-red:hover { background: #e74c3c; box-shadow: 0 0 40px var(--red-glow); }
.btn-ghost {
  display: inline-flex; align-items: center; gap: 8px;
  background: none; color: var(--text); border: 1px solid var(--border); padding: 14px 32px;
  font-family: 'Courier Prime', monospace; font-size: 12px;
  letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer; transition: all 0.2s;
}
.btn-ghost:hover { border-color: var(--red); color: var(--red); }

/* STATS */
.stats {
  display: grid; grid-template-columns: repeat(4, 1fr);
  border: 1px solid var(--border); border-top: 2px solid var(--red); margin: 32px 0 2px;
}
.stat { padding: 22px 16px; text-align: center; border-right: 1px solid var(--border); }
.stat:last-child { border-right: none; }
.stat-val { font-family: 'Playfair Display', serif; font-size: 28px; color: var(--red); line-height: 1; }
.stat-lbl { font-size: 9px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted); margin-top: 6px; }

/* CONFESSION FORM */
.confession-form {
  background: var(--surface); border: 1px solid var(--border);
  border-top: 2px solid var(--red); padding: 32px; margin-bottom: 2px;
  animation: fadeIn 0.35s ease;
}
.form-title { font-family: 'Playfair Display', serif; font-size: 24px; font-style: italic; color: var(--red); margin-bottom: 4px; }
.form-sub { font-size: 11px; color: var(--muted); margin-bottom: 24px; line-height: 1.7; }
.field { display: flex; flex-direction: column; gap: 7px; margin-bottom: 12px; }
.field label { font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--muted); }
.field input, .field textarea, .field select {
  background: var(--surface2); border: 1px solid var(--border);
  color: var(--text); font-family: 'Courier Prime', monospace; font-size: 13px;
  padding: 12px 14px; outline: none; resize: none; transition: border-color 0.2s;
}
.field input:focus,.field textarea:focus,.field select:focus { border-color: var(--red); }
.field textarea { min-height: 100px; }
.field select option { background: #0a0a0a; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.char-count { font-size: 10px; color: var(--muted); text-align: right; }

.anon-toggle {
  display: flex; align-items: center; gap: 12px; margin-bottom: 16px;
  padding: 14px 16px; border: 1px solid var(--border); cursor: pointer;
  transition: border-color 0.2s;
}
.anon-toggle:hover { border-color: var(--red); }
.anon-toggle.on { border-color: var(--red); background: var(--red-dim); }
.toggle-box {
  width: 20px; height: 20px; border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
  color: var(--red); font-size: 14px; flex-shrink: 0;
}
.anon-toggle.on .toggle-box { border-color: var(--red); background: var(--red); color: #fff; }
.toggle-label { font-size: 11px; }
.toggle-sub { font-size: 10px; color: var(--muted); margin-top: 2px; }

.confess-btn {
  width: 100%; background: var(--red); color: #fff; border: none; padding: 16px;
  font-family: 'Courier Prime', monospace; font-size: 13px; font-weight: 700;
  letter-spacing: 0.15em; text-transform: uppercase; cursor: pointer; transition: all 0.2s;
}
.confess-btn:hover { background: #e74c3c; }
.confess-btn:disabled { opacity: 0.3; cursor: not-allowed; }

/* FEED */
.sec-header { display: flex; justify-content: space-between; align-items: center; padding: 28px 0 14px; }
.sec-title { font-family: 'Playfair Display', serif; font-size: 26px; font-style: italic; }
.sec-count { font-size: 11px; color: var(--muted); }

.filters { display: flex; gap: 2px; margin-bottom: 16px; flex-wrap: wrap; }
.filter {
  font-family: 'Courier Prime', monospace; font-size: 10px; letter-spacing: 0.12em;
  text-transform: uppercase; padding: 7px 14px; border: 1px solid var(--border);
  background: none; color: var(--muted); cursor: pointer; transition: all 0.15s;
}
.filter:hover { color: var(--text); border-color: var(--muted); }
.filter.active { background: var(--red-dim); color: var(--red); border-color: var(--red); }

/* CONFESSION CARD */
.card {
  background: var(--surface); border: 1px solid var(--border);
  margin-bottom: 2px; transition: border-color 0.2s; animation: slideUp 0.3s ease;
  position: relative; overflow: hidden;
}
.card::before {
  content: ''; position: absolute; left: 0; top: 0; bottom: 0;
  width: 3px; background: transparent; transition: background 0.2s;
}
.card:hover { border-color: rgba(192,57,43,0.3); }
.card:hover::before { background: var(--red); }
.card.sinner::before { background: var(--red); }
.card.saint::before { background: var(--gold); }

.card-head {
  padding: 18px 24px 14px; border-bottom: 1px solid var(--border);
  display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;
}
.card-identity { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.anon-badge {
  font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase;
  padding: 3px 10px; background: rgba(255,255,255,0.04); color: var(--muted); border: 1px solid var(--border);
}
.wallet-badge {
  font-size: 10px; color: var(--orange); background: rgba(247,147,26,0.1);
  padding: 3px 10px; border: 1px solid rgba(247,147,26,0.2);
}
.cat-badge {
  font-size: 9px; letter-spacing: 0.12em; text-transform: uppercase; padding: 3px 8px;
}
.cat-hodl-fail { background: rgba(192,57,43,0.12); color: var(--red); }
.cat-fud { background: rgba(245,200,66,0.1); color: var(--gold); }
.cat-first-buy { background: rgba(39,174,96,0.1); color: var(--green); }
.cat-paper-hands { background: rgba(192,57,43,0.2); color: #e74c3c; }
.cat-diamond-hands { background: rgba(86,204,242,0.1); color: #56ccf2; }
.cat-regret { background: rgba(155,89,182,0.1); color: #9b59b6; }

.absolution {
  font-family: 'Playfair Display', serif; font-size: 13px; font-style: italic;
  color: var(--muted); white-space: nowrap;
}
.absolved { color: var(--green); }

.card-body { padding: 20px 24px 16px; }
.confession-text {
  font-family: 'Playfair Display', serif; font-size: 20px; font-style: italic;
  line-height: 1.6; color: var(--white);
}
.confession-text::before { content: '"'; color: var(--red); opacity: 0.5; font-size: 28px; line-height: 0; vertical-align: -8px; margin-right: 4px; }
.confession-text::after { content: '"'; color: var(--red); opacity: 0.5; font-size: 28px; line-height: 0; vertical-align: -8px; margin-left: 4px; }
.card-time { font-size: 10px; color: var(--muted); margin-top: 12px; }

.card-actions {
  padding: 12px 24px; border-top: 1px solid var(--border);
  display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
}
.act-btn {
  display: flex; align-items: center; gap: 6px;
  font-family: 'Courier Prime', monospace; font-size: 11px;
  color: var(--muted); background: none; border: 1px solid var(--border);
  padding: 6px 12px; cursor: pointer; transition: all 0.15s;
}
.act-btn:hover { color: var(--red); border-color: var(--red); background: var(--red-dim); }
.act-btn.on { color: var(--red); border-color: var(--red); background: var(--red-dim); }
.act-btn.absolve:hover { color: var(--green); border-color: var(--green); background: rgba(39,174,96,0.08); }
.act-btn.absolve.on { color: var(--green); border-color: var(--green); background: rgba(39,174,96,0.08); }
.reactions { display: flex; gap: 4px; }
.react-btn {
  display: flex; align-items: center; gap: 5px;
  font-family: 'Courier Prime', monospace; font-size: 11px;
  color: var(--muted); background: none; border: 1px solid var(--border);
  padding: 5px 10px; cursor: pointer; transition: all 0.15s;
}
.react-btn:hover { border-color: var(--red); background: var(--red-dim); color: var(--text); transform: scale(1.08); }
.react-btn.on { border-color: var(--red); background: var(--red-dim); color: var(--text); }
.react-emoji { font-size: 14px; }
.tip-row { display: flex; gap: 3px; margin-left: auto; }
.tip-in {
  background: var(--surface2); border: 1px solid var(--border);
  color: var(--text); font-family: 'Courier Prime', monospace; font-size: 11px;
  padding: 6px 10px; width: 110px; outline: none;
}
.tip-in:focus { border-color: var(--orange); }
.tip-go {
  background: var(--orange); color: #000; border: none; padding: 6px 14px;
  font-family: 'Courier Prime', monospace; font-size: 11px; font-weight: 700;
  cursor: pointer; transition: all 0.15s;
}
.tip-go:hover { background: #ffaa33; }

/* HALL OF SHAME */
.shame-card {
  background: var(--surface); border: 1px solid var(--border);
  display: flex; align-items: center; margin-bottom: 2px;
  transition: border-color 0.2s; animation: slideUp 0.3s ease;
}
.shame-card:hover { border-color: rgba(192,57,43,0.3); }
.shame-rank {
  font-family: 'Playfair Display', serif; font-size: 28px; font-style: italic;
  width: 64px; text-align: center; padding: 20px 0;
  border-right: 1px solid var(--border); flex-shrink: 0;
}
.r1{color:var(--red)} .r2{color:#c0392b;opacity:.7} .r3{color:#c0392b;opacity:.5} .rn{color:var(--muted)}
.shame-info { padding: 16px 20px; flex: 1; min-width: 0; }
.shame-text { font-family: 'Playfair Display', serif; font-style: italic; font-size: 16px; color: var(--white); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.shame-meta { font-size: 10px; color: var(--muted); margin-top: 6px; }
.shame-stats { padding: 16px 20px; text-align: right; flex-shrink: 0; }
.shame-sins { font-family: 'Playfair Display', serif; font-size: 22px; color: var(--red); }
.shame-absolved { font-size: 10px; color: var(--green); margin-top: 4px; }

/* FAQ */
.faq-item { background: var(--surface); border: 1px solid var(--border); margin-bottom: 2px; }
.faq-q {
  padding: 18px 24px; display: flex; justify-content: space-between; align-items: center;
  cursor: pointer; transition: background 0.15s; font-size: 13px;
}
.faq-q:hover { background: var(--red-dim); }
.faq-icon { color: var(--red); font-size: 20px; flex-shrink: 0; margin-left: 16px; }
.faq-a { padding: 16px 24px 20px; font-size: 12px; color: var(--muted); line-height: 1.85; border-top: 1px solid var(--border); }
.faq-a strong { color: var(--text); }

/* FOOTER */
.footer {
  margin-top: 64px; padding: 32px 0; border-top: 1px solid var(--border);
  display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;
}
.footer-brand { font-family: 'Playfair Display', serif; font-size: 20px; font-style: italic; }
.footer-brand span { color: var(--red); }
.footer-powered { font-size: 10px; color: var(--muted); }
.footer-powered strong { color: var(--orange); }

/* TOAST */
.toast {
  position: fixed; bottom: 28px; left: 50%; transform: translateX(-50%);
  background: var(--red); color: #fff; padding: 12px 28px;
  font-size: 12px; font-weight: 700; letter-spacing: 0.1em; z-index: 999;
  animation: toastIn 0.3s ease; white-space: nowrap;
}
@keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)} }
@keyframes fadeIn { from{opacity:0}to{opacity:1} }
@keyframes slideUp { from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)} }
.empty { text-align:center; padding:60px 20px; color:var(--muted); font-style:italic; font-family:'Playfair Display',serif; font-size:18px; }

@media(max-width:640px){
  .stats{grid-template-columns:1fr 1fr}
  .form-grid{grid-template-columns:1fr}
  .nav-tabs{display:none}
  .tip-row{display:none}
  .hero-title{font-size:42px}
  .shame-text{display:none}
}
`;

const CATEGORIES = [
  { id:"hodl-fail", label:"HODL Fail", cls:"cat-hodl-fail" },
  { id:"fud", label:"FUD Moment", cls:"cat-fud" },
  { id:"first-buy", label:"First Buy", cls:"cat-first-buy" },
  { id:"paper-hands", label:"Paper Hands", cls:"cat-paper-hands" },
  { id:"diamond-hands", label:"Diamond Hands", cls:"cat-diamond-hands" },
  { id:"regret", label:"Regret", cls:"cat-regret" },
];

const FAQS = [
  { q:"What is Bitcoin Confessions?", a:"Bitcoin Confessions is a social app on <strong>Bitcoin Layer 1</strong> powered by <strong>OP_NET</strong>. It's an anonymous confessional where Bitcoin holders can post their most embarrassing, funny, or honest crypto moments permanently on-chain. Confessions live on Bitcoin forever." },
  { q:"Is it really anonymous?", a:"You choose. You can post as <strong>fully anonymous</strong> (no wallet address shown) or with your <strong>wallet address visible</strong>. Either way, the confession is stored on Bitcoin L1 via OP_NET. Anonymous posts cannot be traced back to you." },
  { q:"What is 'Absolve'?", a:"Absolution is community forgiveness. If someone confesses to selling Bitcoin at $3K or panicking during a dip, the community can <strong>absolve them</strong> — a green vote that says 'we forgive you, sinner.' The more absolutions, the more forgiven you are." },
  { q:"What is OP_NET?", a:"<strong>OP_NET</strong> is smart contract infrastructure built directly on Bitcoin Layer 1. No sidechains, no bridges. This means your confessions are stored on the most permanent, secure blockchain ever created. They will exist as long as Bitcoin exists." },
  { q:"Is this part of the OP_NET Vibecode Challenge?", a:"Yes! Bitcoin Confessions was built for <strong>Week 3: The Breakthrough</strong> of the OP_NET Vibecode Challenge at vibecode.finance. Theme: Everything that ran on ETH and SOL, now on Bitcoin." },
];

const SAMPLE = [
  { id:1, anon:true, wallet:"", text:"I sold 10 BTC at $200 in 2013 to pay my rent. I still think about it every single day.", cat:"hodl-fail", sins:142, absolves:89, tips:0.0055, time:"3 hours ago", sinned:false, absolved:false, reactions:{relatable:54,tragic:98,respect:12}, reacted:{} },
  { id:2, anon:false, wallet:"bc1q...7fx2", text:"I told my entire family Bitcoin was a scam in 2017. They listened to me. I am so sorry.", cat:"regret", sins:98, absolves:201, tips:0.0031, time:"6 hours ago", sinned:false, absolved:false, reactions:{relatable:88,tragic:44,respect:31}, reacted:{} },
  { id:3, anon:true, wallet:"", text:"I panic sold at the bottom of every single dip for 3 years straight. Paper hands champion.", cat:"paper-hands", sins:77, absolves:44, tips:0.0018, time:"1 day ago", sinned:false, absolved:false, reactions:{relatable:121,tragic:33,respect:8}, reacted:{} },
  { id:4, anon:false, wallet:"bc1q...k3p9", text:"I bought my first Bitcoin at $68,000 ATH because a YouTuber told me to. I am still holding.", cat:"first-buy", sins:33, absolves:156, tips:0.0042, time:"2 days ago", sinned:false, absolved:false, reactions:{relatable:76,tragic:19,respect:88}, reacted:{} },
  { id:5, anon:true, wallet:"", text:"I called Bitcoin a Ponzi scheme on Twitter for 2 years. I have since deleted those tweets.", cat:"fud", sins:211, absolves:67, tips:0.0009, time:"3 days ago", sinned:false, absolved:false, reactions:{relatable:44,tragic:22,respect:5}, reacted:{} },
  { id:6, anon:false, wallet:"bc1q...m8r1", text:"I have diamond hands. Never sold a single sat since 2019. No confession, just a testimony.", cat:"diamond-hands", sins:12, absolves:388, tips:0.0088, time:"4 days ago", sinned:false, absolved:false, reactions:{relatable:33,tragic:4,respect:299}, reacted:{} },
];

export default function BitcoinConfessions() {
  const [tab, setTab] = useState("confessions");
  const [confessions, setConfessions] = useState(SAMPLE);
  const [connected, setConnected] = useState(false);
  const [wallet, setWallet] = useState("");
  const [filter, setFilter] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [anon, setAnon] = useState(true);
  const [form, setForm] = useState({ text:"", cat:"hodl-fail" });
  const [tipAmts, setTipAmts] = useState({});
  const [toast, setToast] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const totalConfessions = confessions.length;
  const totalSins = confessions.reduce((s,c)=>s+c.sins,0);
  const totalAbsolves = confessions.reduce((s,c)=>s+c.absolves,0);
  const totalTips = confessions.reduce((s,c)=>s+c.tips,0).toFixed(4);
  const hallOfShame = [...confessions].sort((a,b)=>b.sins-a.sins);
  const filtered = filter==="all" ? confessions : confessions.filter(c=>c.cat===filter);

  function toast_(msg){ setToast(msg); setTimeout(()=>setToast(""),3000); }

  function connect(){
    if(connected){ setConnected(false); setWallet(""); setShowForm(false); return; }
    const a="bc1q"+Math.random().toString(36).slice(2,8)+"..."+Math.random().toString(36).slice(2,6);
    setWallet(a); setConnected(true); setShowForm(true); toast_("⚡ OP_WALLET connected. Confess your sins.");
  }

  function react(id, type){
    if(!connected){ toast_("Connect your wallet to react!"); return; }
    setConfessions(confessions.map(c=>{
      if(c.id!==id) return c;
      const already = c.reacted[type];
      return {
        ...c,
        reactions:{ ...c.reactions, [type]: already ? c.reactions[type]-1 : c.reactions[type]+1 },
        reacted:{ ...c.reacted, [type]: !already }
      };
    }));
  }

  function submit(){
    if(!form.text.trim()) return;
    const newC = {
      id:Date.now(), anon, wallet: anon?"":wallet,
      text:form.text, cat:form.cat,
      sins:0, absolves:0, tips:0, time:"just now", sinned:false, absolved:false, isNew:true,
      reactions:{relatable:0,tragic:0,respect:0}, reacted:{}
    };
    setConfessions([newC,...confessions]);
    setForm({text:"",cat:"hodl-fail"}); setShowForm(false);
    toast_("🔥 Confession posted on Bitcoin L1. Forever.");
  }

  function sin(id){
    if(!connected){ toast_("Connect your wallet to react!"); return; }
    setConfessions(confessions.map(c=>c.id===id?{...c,sins:c.sinned?c.sins-1:c.sins+1,sinned:!c.sinned}:c));
  }

  function absolve(id){
    if(!connected){ toast_("Connect your wallet to absolve!"); return; }
    setConfessions(confessions.map(c=>c.id===id?{...c,absolves:c.absolved?c.absolves-1:c.absolves+1,absolved:!c.absolved}:c));
  }

  function sendTip(id){
    if(!connected){ toast_("Connect your wallet to tip!"); return; }
    const amt=parseFloat(tipAmts[id]);
    if(!amt||amt<=0){ toast_("Enter a valid BTC amount"); return; }
    setConfessions(confessions.map(c=>c.id===id?{...c,tips:+(c.tips+amt).toFixed(4)}:c));
    setTipAmts({...tipAmts,[id]:""}); toast_(`⚡ ${amt} BTC sent in solidarity!`);
  }

  function share(text){
    const msg = `"${text.slice(0,100)}..." — confessed on Bitcoin Confessions on Bitcoin L1 🔥 #opnetvibecode #BitcoinConfessions`;
    navigator.clipboard?.writeText(msg); toast_("📋 Copied! Share your sin on Twitter.");
  }

  function catInfo(id){ return CATEGORIES.find(c=>c.id===id)||CATEGORIES[0]; }
  function rankCls(i){ return ["r1","r2","r3","rn"][Math.min(i,3)]; }

  return (
    <>
      <style>{css}</style>
      <div className="app">

        {/* NAV */}
        <nav className="nav">
          <div className="nav-brand">
            <div className="nav-icon">†</div>
            <div>
              <div className="nav-name">Bitcoin<span>Confessions</span></div>
              <div className="nav-sub">Powered by OP_NET · Bitcoin L1</div>
            </div>
          </div>
          <div className="nav-tabs">
            {[["confessions","🔥 Confessions"],["shame","😈 Hall of Shame"],["faq","❓ FAQ"]].map(([t,l])=>(
              <button key={t} className={`nav-tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{l}</button>
            ))}
          </div>
          <button className={`connect-btn ${connected?"on":""}`} onClick={connect}>
            {connected?`⚡ ${wallet}`:"⚡ Connect Wallet"}
          </button>
        </nav>

        {/* HERO */}
        <div className="hero">
          <div className="hero-eyebrow">Bitcoin L1 · OP_NET Vibecode · Week 3: The Breakthrough</div>
          <h1 className="hero-title">Confess Your<br/><em>Bitcoin Sins.</em></h1>
          <p className="hero-sub">
            The anonymous confessional on Bitcoin Layer 1.
            Post your most <strong>embarrassing, honest, or legendary</strong> crypto moments — permanently on-chain.
            Get absolved by the community. Tip fellow sinners.
          </p>
          <div className="hero-btns">
            <button className="btn-red" onClick={connect}>
              {connected?"🔥 Make a Confession":"⚡ Connect & Confess"}
            </button>
            <button className="btn-ghost" onClick={()=>setTab("shame")}>😈 Hall of Shame</button>
          </div>
        </div>

        {/* STATS */}
        <div className="stats">
          <div className="stat"><div className="stat-val">{totalConfessions}</div><div className="stat-lbl">Confessions</div></div>
          <div className="stat"><div className="stat-val">{totalSins}</div><div className="stat-lbl">Sins Cast</div></div>
          <div className="stat"><div className="stat-val">{totalAbsolves}</div><div className="stat-lbl">Absolutions</div></div>
          <div className="stat"><div className="stat-val">₿{totalTips}</div><div className="stat-lbl">BTC in Solidarity</div></div>
        </div>

        {/* CONFESSIONS TAB */}
        {tab==="confessions" && <>
          {showForm && (
            <div className="confession-form">
              <div className="form-title">Confess Your Sin</div>
              <div className="form-sub">Your words will be burned onto Bitcoin L1 forever. There is no delete button. Choose wisely — or recklessly.</div>

              <div className={`anon-toggle ${anon?"on":""}`} onClick={()=>setAnon(!anon)}>
                <div className="toggle-box">{anon?"✓":""}</div>
                <div>
                  <div className="toggle-label">{anon?"Anonymous confession":"Showing wallet address"}</div>
                  <div className="toggle-sub">{anon?"Your wallet address will NOT be shown":"Your wallet address WILL be visible on your confession"}</div>
                </div>
              </div>

              <div className="field">
                <label>Your Confession</label>
                <textarea maxLength={280}
                  placeholder={`"I sold 5 BTC at $400 to buy a TV. The TV broke. The Bitcoin did not."`}
                  value={form.text} onChange={e=>setForm({...form,text:e.target.value})}/>
                <div className="char-count">{form.text.length} / 280</div>
              </div>
              <div className="field">
                <label>Category of Sin</label>
                <select value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>
                  {CATEGORIES.map(c=><option key={c.id} value={c.id}>{c.label}</option>)}
                </select>
              </div>
              <button className="confess-btn" disabled={!form.text.trim()} onClick={submit}>
                🔥 Burn This Confession onto Bitcoin L1
              </button>
            </div>
          )}

          <div className="sec-header">
            <div className="sec-title">The Confessional</div>
            <div className="sec-count">{filtered.length} confessions</div>
          </div>
          <div className="filters">
            <button className={`filter ${filter==="all"?"active":""}`} onClick={()=>setFilter("all")}>All</button>
            {CATEGORIES.map(c=>(
              <button key={c.id} className={`filter ${filter===c.id?"active":""}`} onClick={()=>setFilter(c.id)}>
                {c.label}
              </button>
            ))}
          </div>

          {filtered.length===0 && <div className="empty">No confessions in this category yet.<br/>Be the first to sin.</div>}

          {filtered.map(c=>(
            <div key={c.id} className={`card ${c.absolves>c.sins?"saint":"sinner"}`}>
              <div className="card-head">
                <div className="card-identity">
                  {c.anon
                    ? <span className="anon-badge">👤 Anonymous</span>
                    : <span className="wallet-badge">{c.wallet}</span>
                  }
                  <span className={`cat-badge ${catInfo(c.cat).cls}`}>{catInfo(c.cat).label}</span>
                  {c.isNew && <span className="cat-badge" style={{background:"rgba(39,174,96,0.1)",color:"var(--green)"}}>NEW</span>}
                </div>
                <div className={`absolution ${c.absolves>c.sins?"absolved":""}`}>
                  {c.absolves>c.sins?"✝ Absolved":"⚡ "+c.sins+" sins"}
                </div>
              </div>
              <div className="card-body">
                <div className="confession-text">{c.text}</div>
                <div className="card-time">{c.time} · ₿{typeof c.tips==="number"?c.tips.toFixed(4):c.tips} received in solidarity</div>
              </div>
              <div className="card-actions">
                <button className={`act-btn ${c.sinned?"on":""}`} onClick={()=>sin(c.id)}>
                  🔥 {c.sins} Sin
                </button>
                <button className={`act-btn absolve ${c.absolved?"on":""}`} onClick={()=>absolve(c.id)}>
                  ✝ {c.absolves} Absolve
                </button>
                <div className="reactions">
                  {[["relatable","😂","Relatable"],["tragic","😭","Tragic"],["respect","🫡","Respect"]].map(([type,emoji,label])=>(
                    <button key={type} className={`react-btn ${c.reacted[type]?"on":""}`} onClick={()=>react(c.id,type)} title={label}>
                      <span className="react-emoji">{emoji}</span> {c.reactions[type]}
                    </button>
                  ))}
                </div>
                <button className="act-btn" onClick={()=>share(c.text)}>⤴ Share</button>
                <div className="tip-row">
                  <input className="tip-in" type="number" step="0.0001" min="0" placeholder="BTC solidarity"
                    value={tipAmts[c.id]||""} onChange={e=>setTipAmts({...tipAmts,[c.id]:e.target.value})}/>
                  <button className="tip-go" onClick={()=>sendTip(c.id)}>⚡ Tip</button>
                </div>
              </div>
            </div>
          ))}
        </>}

        {/* HALL OF SHAME */}
        {tab==="shame" && <>
          <div className="sec-header">
            <div className="sec-title">😈 Hall of Shame</div>
            <div className="sec-count">Ranked by sins received</div>
          </div>
          {hallOfShame.map((c,i)=>(
            <div key={c.id} className="shame-card">
              <div className={`shame-rank ${rankCls(i)}`}>{i+1}</div>
              <div className="shame-info">
                <div className="shame-text">{c.text}</div>
                <div className="shame-meta">{c.anon?"Anonymous":c.wallet} · {catInfo(c.cat).label}</div>
              </div>
              <div className="shame-stats">
                <div className="shame-sins">🔥 {c.sins}</div>
                <div className="shame-absolved">✝ {c.absolves} absolved</div>
              </div>
            </div>
          ))}
        </>}

        {/* FAQ */}
        {tab==="faq" && <>
          <div className="sec-header"><div className="sec-title">❓ FAQ</div></div>
          {FAQS.map((f,i)=>(
            <div key={i} className="faq-item">
              <div className="faq-q" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                {f.q}
                <span className="faq-icon">{openFaq===i?"−":"+"}</span>
              </div>
              {openFaq===i && <div className="faq-a" dangerouslySetInnerHTML={{__html:f.a}}/>}
            </div>
          ))}
        </>}

        {/* FOOTER */}
        <div className="footer">
          <div className="footer-brand">Bitcoin<span>Confessions</span></div>
          <div className="footer-powered">Built on <strong>OP_NET</strong> · Bitcoin Layer 1 · #opnetvibecode</div>
        </div>

      </div>
      {toast && <div className="toast">{toast}</div>}
    </>
  );
}