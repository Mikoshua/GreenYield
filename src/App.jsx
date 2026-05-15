import { useState } from "react";
import { LayoutDashboard, FileText, Coins, ShieldCheck, Settings, LogOut, Bell, Search, MapPin, Camera, Satellite, Wallet, Award, ChevronRight, Leaf, Plus, CheckCircle2, Clock, FileCheck, Building2, Activity, ArrowUpRight, ArrowDownRight, MoreHorizontal, Cloud, Droplets, Wind, Thermometer, Users, Globe, TrendingUp, Sprout, AlertCircle, CircleDollarSign, BookCheck, ShoppingBag, Calendar, ExternalLink } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, AreaChart, Area, RadialBarChart, RadialBar } from "recharts";

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [view, setView] = useState("dashboard");
  const [logModal, setLogModal] = useState(false);
  const [logForm, setLogForm] = useState({ activity: "", category: 0 });
  const [submitting, setSubmitting] = useState(false);
  const [txStatus, setTxStatus] = useState(null);

  const farmer = {
    name: "Mikki Ko", farm: "Ko Family Farm", region: "Quezon Province / PH",
    hectares: 2.4, walletId: "0x8f2a...4e91", crops: "Rice, Vegetables", joined: "Nov 2025"
  };

  const [logs, setLogs] = useState([
    { id: "0x4a8f", activity: "Organic compost application", category: "Soil", date: "Apr 22", time: "08:32", gps: "14.6760, 121.0437", status: "verified", weight: 8, txHash: "0x4a8fc2d1...e7b3" },
    { id: "0x7b2e", activity: "Cover crop planting", category: "Biodiversity", date: "Apr 18", time: "06:15", gps: "14.6762, 121.0440", status: "verified", weight: 12, txHash: "0x7b2e9f4a...d182" },
    { id: "0xc91d", activity: "Drip irrigation install", category: "Water", date: "Apr 10", time: "14:22", gps: "14.6758, 121.0435", status: "verified", weight: 15, txHash: "0xc91d3a7b...4f29" },
    { id: "0xe45a", activity: "No-till farming", category: "Soil", date: "Apr 02", time: "07:48", gps: "14.6761, 121.0438", status: "pending", weight: 10, txHash: "0xe45a8b2c...91fd" },
    { id: "0x2f81", activity: "Hedgerow planting", category: "Biodiversity", date: "Mar 28", time: "09:10", gps: "14.6759, 121.0436", status: "verified", weight: 14, txHash: "0x2f81a7c4...3e91" }
  ]);

  const score = 78;
  const tier = score >= 80 ? "Platinum" : score >= 65 ? "Gold" : score >= 50 ? "Silver" : "Bronze";

  const scoreHistory = [
    { month: "Nov", score: 45 }, { month: "Dec", score: 52 }, { month: "Jan", score: 58 },
    { month: "Feb", score: 64 }, { month: "Mar", score: 71 }, { month: "Apr", score: 78 }
  ];

  const earningsData = [
    { month: "Jan", carbon: 320, loans: 180 }, { month: "Feb", carbon: 450, loans: 240 },
    { month: "Mar", carbon: 580, loans: 320 }, { month: "Apr", carbon: 720, loans: 410 },
    { month: "May", carbon: 890, loans: 520 }, { month: "Jun", carbon: 1100, loans: 680 },
    { month: "Jul", carbon: 1280, loans: 760 }, { month: "Aug", carbon: 1440, loans: 840 }
  ];

  const breakdownData = [
    { name: "Soil", value: 28, color: "#2d4a2b" },
    { name: "Water", value: 22, color: "#4a7c4a" },
    { name: "Biodiv.", value: 18, color: "#8fb87a" },
    { name: "Carbon", value: 10, color: "#c8dcb5" }
  ];

  const handleSubmitLog = () => {
    if (!logForm.activity) return;
    setSubmitting(true);
    setTxStatus("signing");
    setTimeout(() => setTxStatus("broadcasting"), 800);
    setTimeout(() => setTxStatus("confirming"), 1800);
    setTimeout(() => {
      setTxStatus("confirmed");
      setLogs([{ id: "0x" + Math.random().toString(16).slice(2, 6), activity: logForm.activity, category: ["Soil", "Water", "Biodiversity", "Carbon"][logForm.category], date: "Apr 25", time: "14:30", gps: "14.6760, 121.0437", status: "pending", weight: 8, txHash: "0x" + Math.random().toString(16).slice(2, 8) + "...new" }, ...logs]);
    }, 2800);
    setTimeout(() => {
      setSubmitting(false); setTxStatus(null); setLogModal(false); setLogForm({ activity: "", category: 0 });
    }, 4200);
  };

  if (!loggedIn) {
    return <LoginScreen onLogin={() => setLoggedIn(true)} />;
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--gy-bg)", fontFamily: "Inter, -apple-system, sans-serif" }}>
      <style>{styles}</style>
      <Sidebar view={view} setView={setView} />
      <main style={{ flex: 1, marginLeft: 240, padding: "24px 32px" }}>
        <Topbar farmer={farmer} onLogout={() => setLoggedIn(false)} />
        {view === "dashboard" && <DashboardView farmer={farmer} score={score} tier={tier} logs={logs} scoreHistory={scoreHistory} earningsData={earningsData} breakdownData={breakdownData} onLog={() => setLogModal(true)} setView={setView} />}
        {view === "activity" && <ActivityView logs={logs} onLog={() => setLogModal(true)} />}
        {view === "rewards" && <RewardsView score={score} />}
        {view === "score" && <ScoreView score={score} tier={tier} scoreHistory={scoreHistory} breakdownData={breakdownData} />}
      </main>
      {logModal && <LogModal logForm={logForm} setLogForm={setLogForm} submitting={submitting} txStatus={txStatus} onSubmit={handleSubmitLog} onClose={() => !submitting && setLogModal(false)} />}
    </div>
  );
}

function LoginScreen({ onLogin }) {
  const [connecting, setConnecting] = useState(false);

  const handleConnect = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      onLogin();
    }, 1400);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "Inter, -apple-system, sans-serif" }}>
      <style>{styles}</style>

      {/* Left: hero panel */}
      <div style={{ flex: 1, background: "linear-gradient(160deg, #1e3520 0%, #2d4a2b 60%, #4a7c4a 100%)", color: "white", padding: "48px 56px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden" }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -100, right: -100, width: 320, height: 320, background: "rgba(143,184,122,0.12)", borderRadius: "50%" }}></div>
        <div style={{ position: "absolute", bottom: -150, left: -80, width: 280, height: 280, background: "rgba(143,184,122,0.08)", borderRadius: "50%" }}></div>
        <div style={{ position: "absolute", top: "40%", left: "20%", width: 120, height: 120, background: "rgba(143,184,122,0.06)", borderRadius: "50%" }}></div>

        {/* Logo */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 40, height: 40, background: "var(--gy-leaf)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Leaf size={22} color="var(--gy-green)" strokeWidth={2.5} />
          </div>
          <div>
            <div className="display" style={{ fontSize: 22, color: "white", lineHeight: 1 }}>Green-Yield</div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.6)", letterSpacing: "0.1em", textTransform: "uppercase", marginTop: 2 }}>ASEAN Mainnet</div>
          </div>
        </div>

        {/* Hero text */}
        <div style={{ position: "relative", maxWidth: 480 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", padding: "5px 12px", borderRadius: 999, fontSize: 11, marginBottom: 24 }}>
            <span className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#8fb87a" }}></span>
            Live on Polygon Amoy
          </div>
          <h1 className="display" style={{ fontSize: 48, lineHeight: 1.05, color: "white", margin: 0, marginBottom: 18, letterSpacing: "-0.02em" }}>
            Verified green data.<br />Real rural income.
          </h1>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,0.75)", margin: 0, marginBottom: 32 }}>
            Turn your sustainable farming practices into a digital credit asset that unlocks loans, carbon income, and insurance discounts across Southeast Asia.
          </p>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.15)", borderBottom: "1px solid rgba(255,255,255,0.15)" }}>
            <div>
              <div className="display" style={{ fontSize: 28, color: "white", lineHeight: 1 }}>32K+</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>Active farmers</div>
            </div>
            <div>
              <div className="display" style={{ fontSize: 28, color: "white", lineHeight: 1 }}>4</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>ASEAN countries</div>
            </div>
            <div>
              <div className="display" style={{ fontSize: 28, color: "white", lineHeight: 1 }}>₱205B</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", marginTop: 4 }}>Funding gap</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 11, color: "rgba(255,255,255,0.5)" }}>
          <span>v0.1 · Beta</span>
          <span>Built for ASEAN smallholders</span>
        </div>
      </div>

      {/* Right: login panel */}
      <div style={{ width: 480, background: "var(--gy-bg)", padding: "48px 48px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ maxWidth: 360, margin: "0 auto", width: "100%" }}>
          <div style={{ marginBottom: 32 }}>
            <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Welcome back</div>
            <h2 className="display" style={{ fontSize: 28, color: "var(--gy-ink)", margin: 0, lineHeight: 1.15 }}>Connect your wallet to continue</h2>
            <p style={{ fontSize: 13, color: "var(--gy-ink-soft)", marginTop: 8, lineHeight: 1.5 }}>
              Your farm data lives on the blockchain. Connect MetaMask to access your dashboard.
            </p>
          </div>

          {/* Connect button */}
          <button onClick={handleConnect} disabled={connecting} style={{
            width: "100%", padding: "14px 18px", borderRadius: 12, border: "none",
            background: "var(--gy-green-mid)", color: "white", fontSize: 14, fontWeight: 500,
            cursor: connecting ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
            fontFamily: "inherit", marginBottom: 12, transition: "all 0.15s"
          }}>
            {connecting ? (
              <>
                <span style={{ width: 14, height: 14, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite" }}></span>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
                Connecting to MetaMask...
              </>
            ) : (
              <>
                <Wallet size={16} />
                Connect MetaMask Wallet
              </>
            )}
          </button>

          <button style={{
            width: "100%", padding: "13px 18px", borderRadius: 12, border: "1px solid var(--gy-line)",
            background: "white", color: "var(--gy-ink)", fontSize: 13, fontWeight: 500,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            fontFamily: "inherit", marginBottom: 24
          }}>
            <Sprout size={14} />
            Continue as new farmer
          </button>

          {/* Network info */}
          <div style={{ background: "white", border: "1px solid var(--gy-line-soft)", borderRadius: 12, padding: 16, marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>Network details</div>
            <div style={{ display: "grid", gap: 8, fontSize: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--gy-ink-soft)" }}>Network</span>
                <span style={{ color: "var(--gy-ink)", fontWeight: 500 }}>Polygon Amoy</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--gy-ink-soft)" }}>Chain ID</span>
                <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>80002</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--gy-ink-soft)" }}>Currency</span>
                <span style={{ color: "var(--gy-ink)", fontWeight: 500 }}>POL (test)</span>
              </div>
            </div>
          </div>

          {/* Footer links */}
          <div style={{ display: "flex", justifyContent: "center", gap: 16, fontSize: 11, color: "var(--gy-ink-faint)" }}>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Need help?</a>
            <span>·</span>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Get test POL</a>
            <span>·</span>
            <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy</a>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = `
  :root {
    --gy-bg: #f5f7f2; --gy-card: #ffffff; --gy-ink: #1a2419; --gy-ink-soft: #5a6b58;
    --gy-ink-faint: #8a9888; --gy-line: #e6ecdf; --gy-line-soft: #f0f3ea;
    --gy-green: #1e3520; --gy-green-mid: #2d4a2b; --gy-green-bright: #4a7c4a;
    --gy-leaf: #8fb87a; --gy-leaf-soft: #c8dcb5; --gy-leaf-faint: #e8f0db;
    --gy-cream: #f4ecd6; --gy-warm: #d4a574; --gy-coral: #d97757; --gy-rust: #b8623f;
  }
  * { box-sizing: border-box; }
  body { margin: 0; }
  .display { font-family: 'Fraunces', 'Cormorant Garamond', Georgia, serif; font-weight: 400; letter-spacing: -0.02em; }
  .card { background: white; border-radius: 16px; border: 1px solid var(--gy-line-soft); }
  .pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 500; }
  .btn-primary { background: var(--gy-green-mid); color: white; border: none; padding: 10px 18px; border-radius: 9px; font-weight: 500; cursor: pointer; font-size: 13px; transition: all 0.15s; display: inline-flex; align-items: center; gap: 7px; font-family: inherit; }
  .btn-primary:hover { background: #1a3018; }
  .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .btn-ghost { background: transparent; color: var(--gy-ink); border: 1px solid var(--gy-line); padding: 9px 16px; border-radius: 9px; font-weight: 500; cursor: pointer; font-size: 13px; transition: all 0.15s; font-family: inherit; }
  .btn-ghost:hover { background: var(--gy-bg); }
  .input { width: 100%; padding: 11px 14px; border: 1px solid var(--gy-line); border-radius: 10px; font-size: 14px; font-family: inherit; background: white; transition: border-color 0.15s; }
  .input:focus { outline: none; border-color: var(--gy-green-bright); }
  .nav-item { display: flex; align-items: center; gap: 12px; padding: 9px 14px; border-radius: 9px; color: rgba(255,255,255,0.65); cursor: pointer; font-size: 13px; font-weight: 500; transition: all 0.15s; border: none; background: transparent; width: 100%; text-align: left; font-family: inherit; position: relative; }
  .nav-item:hover { color: white; background: rgba(255,255,255,0.06); }
  .nav-item.active { color: white; background: rgba(143,184,122,0.15); }
  .nav-item.active::before { content: ''; position: absolute; left: -16px; top: 8px; bottom: 8px; width: 3px; background: var(--gy-leaf); border-radius: 0 3px 3px 0; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
  .fade { animation: fadeUp 0.4s ease-out backwards; }
  @keyframes pulse-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  .pulse { animation: pulse-dot 1.5s ease-in-out infinite; }
  .photo-tile { background: linear-gradient(135deg, #b8d4a3 0%, #6b8f5a 100%); border-radius: 7px; position: relative; overflow: hidden; }
  .photo-tile::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 30% 20%, rgba(255,255,255,0.3), transparent 40%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0.15), transparent 50%); }
  .recharts-default-tooltip { background: var(--gy-green) !important; border: none !important; border-radius: 8px !important; padding: 8px 12px !important; }
  .recharts-tooltip-label, .recharts-tooltip-item-list, .recharts-tooltip-item { color: white !important; font-size: 12px !important; font-family: 'Inter', sans-serif !important; }
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--gy-line); border-radius: 4px; }

  .satmap { background: linear-gradient(135deg, #6b8f5a 0%, #4a7c4a 50%, #2d4a2b 100%); position: relative; overflow: hidden; }
  .satmap::before {
    content: ''; position: absolute; inset: 0;
    background-image:
      radial-gradient(ellipse 30px 12px at 20% 30%, rgba(255,255,255,0.15), transparent),
      radial-gradient(ellipse 40px 18px at 70% 60%, rgba(255,255,255,0.1), transparent),
      radial-gradient(ellipse 25px 10px at 45% 80%, rgba(0,0,0,0.2), transparent),
      linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.04) 49%, rgba(255,255,255,0.04) 51%, transparent 52%),
      linear-gradient(-45deg, transparent 48%, rgba(255,255,255,0.04) 49%, rgba(255,255,255,0.04) 51%, transparent 52%);
    background-size: 100% 100%, 100% 100%, 100% 100%, 24px 24px, 24px 24px;
  }
  .field-plot { position: absolute; border: 1.5px solid rgba(143,184,122,0.8); background: rgba(143,184,122,0.15); border-radius: 4px; }
  .field-plot.verified { border-color: rgba(143,184,122,1); background: rgba(143,184,122,0.25); }
  .field-plot.pending { border-color: rgba(212,165,116,0.9); background: rgba(212,165,116,0.2); border-style: dashed; }
`;

function Sidebar({ view, setView }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { id: "activity", label: "Activity Log", icon: <FileText size={16} /> },
    { id: "score", label: "Green Score", icon: <Award size={16} /> },
    { id: "rewards", label: "Rewards", icon: <Coins size={16} /> }
  ];

  return (
    <aside style={{ width: 240, background: "var(--gy-green)", color: "white", position: "fixed", top: 0, bottom: 0, left: 0, display: "flex", flexDirection: "column", padding: "22px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 10px", marginBottom: 28 }}>
        <div style={{ width: 32, height: 32, background: "var(--gy-leaf)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Leaf size={18} color="var(--gy-green)" strokeWidth={2.5} />
        </div>
        <div>
          <div className="display" style={{ fontSize: 18, color: "white", lineHeight: 1 }}>Green-Yield</div>
          <div style={{ fontSize: 9.5, color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: 2 }}>ASEAN Mainnet</div>
        </div>
      </div>

      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", padding: "0 14px 8px" }}>Workspace</div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setView(item.id)} className={`nav-item ${view === item.id ? "active" : ""}`}>
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", padding: "20px 14px 8px" }}>Marketplace</div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <button className="nav-item"><ShoppingBag size={16} /><span>Carbon Buyers</span></button>
        <button className="nav-item"><Building2 size={16} /><span>Bank Partners</span></button>
        <button className="nav-item"><Globe size={16} /><span>ASEAN Network</span></button>
      </nav>

      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textTransform: "uppercase", letterSpacing: "0.1em", padding: "20px 14px 8px" }}>Account</div>
      <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <button className="nav-item"><Settings size={16} /><span>Settings</span></button>
      </nav>

      <div style={{ flex: 1 }}></div>

      <div style={{ background: "var(--gy-leaf-soft)", borderRadius: 12, padding: 14, marginBottom: 12, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -10, right: -10, width: 50, height: 50, background: "var(--gy-leaf)", borderRadius: "50%", opacity: 0.4 }}></div>
        <div style={{ position: "relative" }}>
          <div className="display" style={{ fontSize: 14, color: "var(--gy-green)", lineHeight: 1.2, marginBottom: 4 }}>Verra Partner Mode</div>
          <div style={{ fontSize: 10.5, color: "var(--gy-green-mid)", marginBottom: 10 }}>Sell carbon credits internationally</div>
          <button style={{ background: "var(--gy-green)", color: "white", border: "none", padding: "5px 12px", borderRadius: 7, fontSize: 11, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>Apply</button>
        </div>
      </div>

      <button className="nav-item"><LogOut size={16} /><span>Log out</span></button>
    </aside>
  );
}

function Topbar({ farmer }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
      <div style={{ position: "relative", flex: 1, maxWidth: 360 }}>
        <Search size={15} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--gy-ink-faint)" }} />
        <input placeholder="Search activity, log ID, partner..." style={{ width: "100%", padding: "10px 14px 10px 40px", border: "1px solid var(--gy-line)", borderRadius: 10, fontSize: 13, background: "white", fontFamily: "inherit", outline: "none" }} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "7px 12px", background: "white", border: "1px solid var(--gy-line)", borderRadius: 9, fontSize: 11.5, color: "var(--gy-ink-soft)" }}>
          <span className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4a7c4a" }}></span>
          <span style={{ fontFamily: "monospace" }}>{farmer.walletId}</span>
        </div>
        <button style={{ width: 36, height: 36, borderRadius: 9, border: "1px solid var(--gy-line)", background: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", position: "relative" }}>
          <Bell size={15} color="var(--gy-ink-soft)" />
          <span style={{ position: "absolute", top: 7, right: 8, width: 7, height: 7, background: "var(--gy-coral)", borderRadius: "50%", border: "2px solid white" }}></span>
        </button>
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "4px 11px 4px 4px", background: "white", border: "1px solid var(--gy-line)", borderRadius: 999 }}>
          <div style={{ width: 28, height: 28, borderRadius: "50%", background: "var(--gy-leaf-soft)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gy-green)", fontWeight: 600, fontSize: 11 }}>MS</div>
          <div style={{ lineHeight: 1.3 }}>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--gy-ink)" }}>{farmer.name}</div>
            <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)" }}>{farmer.region}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DashboardView({ farmer, score, tier, logs, scoreHistory, earningsData, breakdownData, onLog, setView }) {
  return (
    <div>
      {/* Page header with quick info */}
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }} className="fade">
        <div>
          <div style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", marginBottom: 4, display: "flex", alignItems: "center", gap: 8 }}>
            <span>Welcome back, {farmer.name.split(" ")[0]}</span>
            <span>·</span>
            <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={11} /> Apr 25, 2026</span>
            <span>·</span>
            <span>Member since {farmer.joined}</span>
          </div>
          <h1 className="display" style={{ fontSize: 28, color: "var(--gy-ink)", margin: 0, lineHeight: 1.1 }}>{farmer.farm}</h1>
          <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 12, color: "var(--gy-ink-soft)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><MapPin size={12} /> {farmer.region}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Sprout size={12} /> {farmer.crops}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Globe size={12} /> {farmer.hectares} hectares</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-ghost" style={{ padding: "9px 14px", fontSize: 12 }}>Export PDF</button>
          <button onClick={onLog} className="btn-primary"><Plus size={14} />Log activity</button>
        </div>
      </div>

      {/* Top stat row - 4 cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 12 }}>
        <StatCard delay={0} label="Green Score" value={score} unit="/100" trend="+8" trendLabel="vs last month" trendUp icon={<Award size={14} />} accent="#2d4a2b" subInfo={`${tier} tier`} />
        <StatCard delay={60} label="Carbon Earnings" value="₱14,440" trend="+22%" trendLabel="this month" trendUp icon={<Leaf size={14} />} accent="#d4a574" subInfo="48 credits issued" />
        <StatCard delay={120} label="Loan Discount" value="2.5%" trend="₱3,200" trendLabel="saved annually" trendUp icon={<Building2 size={14} />} accent="#4a7c4a" subInfo="3 banks active" />
        <StatCard delay={180} label="On-chain Logs" value={logs.length} trend={`${logs.filter(l => l.status === "verified").length} verified`} trendLabel="of 5 total" icon={<FileCheck size={14} />} accent="#d97757" subInfo="84% verified rate" />
      </div>

      {/* Row: Charts + Score breakdown */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "240ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Score progression</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>6-month verified practice trajectory · {score}/100 current</p>
            </div>
            <div style={{ display: "flex", gap: 5 }}>
              {["6M", "1Y", "All"].map((p, i) => (
                <button key={p} style={{ padding: "3px 9px", borderRadius: 6, border: "1px solid var(--gy-line)", background: i === 0 ? "var(--gy-leaf-faint)" : "white", color: i === 0 ? "var(--gy-green)" : "var(--gy-ink-soft)", fontSize: 10.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>{p}</button>
              ))}
            </div>
          </div>
          <div style={{ marginTop: 12, height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scoreHistory} margin={{ top: 8, right: 8, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4a7c4a" stopOpacity={0.25}/>
                    <stop offset="100%" stopColor="#4a7c4a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} domain={[0, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey="score" stroke="#2d4a2b" strokeWidth={2.5} fill="url(#scoreFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {/* Mini-stats below chart */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, paddingTop: 14, borderTop: "1px solid var(--gy-line-soft)", marginTop: 8 }}>
            <MiniStat label="6M growth" value="+33pts" />
            <MiniStat label="Best month" value="+8 (Apr)" />
            <MiniStat label="Avg monthly" value="+5.5pts" />
            <MiniStat label="To Platinum" value="2pts" highlight />
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "300ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Score breakdown</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>By practice category</p>
            </div>
          </div>
          <div style={{ height: 130, position: "relative", marginTop: 8 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={breakdownData} dataKey="value" innerRadius={42} outerRadius={58} paddingAngle={2}>
                  {breakdownData.map((entry, i) => <Cell key={i} fill={entry.color} stroke="none" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
              <div className="display" style={{ fontSize: 22, color: "var(--gy-green)", lineHeight: 1 }}>{score}</div>
              <div style={{ fontSize: 9.5, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{tier}</div>
            </div>
          </div>
          <div style={{ marginTop: 8, display: "grid", gap: 6 }}>
            {breakdownData.map(b => (
              <div key={b.name} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: b.color }}></span>
                <span style={{ color: "var(--gy-ink-soft)", flex: 1 }}>{b.name}</span>
                <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>{b.value} pts</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row: Earnings overview + Weather + Carbon market */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "360ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Earnings overview</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Carbon income vs loan unlocks · 2025 monthly</p>
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              <Legend color="#2d4a2b" label="Carbon" />
              <Legend color="#8fb87a" label="Loans" />
            </div>
          </div>
          <div style={{ marginTop: 12, height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={earningsData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }} barGap={3}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <Tooltip cursor={{ fill: "rgba(45,74,43,0.05)" }} />
                <Bar dataKey="carbon" fill="#2d4a2b" radius={[5, 5, 0, 0]} maxBarSize={22} />
                <Bar dataKey="loans" fill="#8fb87a" radius={[5, 5, 0, 0]} maxBarSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12, paddingTop: 12, borderTop: "1px solid var(--gy-line-soft)", marginTop: 8 }}>
            <MiniStat label="Total carbon YTD" value="₱6,780" />
            <MiniStat label="Total loans" value="₱3,950" />
            <MiniStat label="YoY growth" value="+158%" highlight />
          </div>
        </div>

        {/* Weather card */}
        <div className="card fade" style={{ padding: 20, animationDelay: "400ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Field conditions</h3>
              <p style={{ fontSize: 11, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Live · Quezon Province</p>
            </div>
            <Cloud size={18} color="var(--gy-ink-faint)" />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "16px 0 4px" }}>
            <span className="display" style={{ fontSize: 36, color: "var(--gy-ink)", lineHeight: 1 }}>28</span>
            <span style={{ fontSize: 16, color: "var(--gy-ink-faint)" }}>°C</span>
            <span style={{ fontSize: 11, color: "var(--gy-ink-soft)", marginLeft: "auto" }}>Partly cloudy</span>
          </div>
          <div style={{ display: "grid", gap: 8, paddingTop: 12, marginTop: 8, borderTop: "1px solid var(--gy-line-soft)" }}>
            <WeatherRow icon={<Droplets size={12} />} label="Soil moisture" value="42%" status="optimal" />
            <WeatherRow icon={<Wind size={12} />} label="Wind speed" value="12 km/h" />
            <WeatherRow icon={<Thermometer size={12} />} label="Soil temp" value="24°C" status="optimal" />
            <WeatherRow icon={<Cloud size={12} />} label="Rainfall (7d)" value="48mm" />
          </div>
        </div>

        {/* Carbon market card */}
        <div className="card fade" style={{ padding: 20, animationDelay: "440ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Carbon market</h3>
              <p style={{ fontSize: 11, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Live ASEAN exchange</p>
            </div>
            <CircleDollarSign size={18} color="var(--gy-warm)" />
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6, margin: "16px 0 4px" }}>
            <span className="display" style={{ fontSize: 28, color: "var(--gy-ink)", lineHeight: 1 }}>₱312</span>
            <span style={{ fontSize: 11, color: "var(--gy-ink-faint)" }}>/ tCO₂e</span>
            <span style={{ fontSize: 11, color: "var(--gy-green)", marginLeft: "auto", display: "flex", alignItems: "center", gap: 2 }}>
              <ArrowUpRight size={11} />+4.2%
            </span>
          </div>
          <div style={{ display: "grid", gap: 7, paddingTop: 12, marginTop: 8, borderTop: "1px solid var(--gy-line-soft)" }}>
            <BuyerRow name="Microsoft" amount="₱385" volume="High demand" />
            <BuyerRow name="Shopify" amount="₱340" volume="Medium" />
            <BuyerRow name="Stripe Climate" amount="₱295" volume="Active" />
            <BuyerRow name="JetBlue" amount="₱270" volume="Low" />
          </div>
        </div>
      </div>

      {/* Row: Satellite map + Recent activity */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "500ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Satellite verification</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Sentinel-2 imagery · 14.6760°N, 121.0437°E</p>
            </div>
            <span className="pill" style={{ background: "var(--gy-leaf-faint)", color: "var(--gy-green)" }}>
              <Satellite size={10} />Last sync 6h ago
            </span>
          </div>

          <div className="satmap" style={{ height: 200, borderRadius: 12, position: "relative" }}>
            <div className="field-plot verified" style={{ top: "20%", left: "15%", width: "30%", height: "35%" }}>
              <div style={{ position: "absolute", top: 4, left: 6, fontSize: 9, color: "white", fontWeight: 600 }}>Plot A</div>
            </div>
            <div className="field-plot verified" style={{ top: "25%", left: "55%", width: "28%", height: "30%" }}>
              <div style={{ position: "absolute", top: 4, left: 6, fontSize: 9, color: "white", fontWeight: 600 }}>Plot B</div>
            </div>
            <div className="field-plot pending" style={{ top: "62%", left: "30%", width: "40%", height: "25%" }}>
              <div style={{ position: "absolute", top: 4, left: 6, fontSize: 9, color: "white", fontWeight: 600 }}>Plot C · pending</div>
            </div>
            <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(0,0,0,0.6)", color: "white", fontSize: 9, padding: "3px 7px", borderRadius: 4, fontFamily: "monospace" }}>
              0.5m/px · NDVI 0.78
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginTop: 12 }}>
            <MiniStat label="Plots" value="3 active" />
            <MiniStat label="Verified" value="2 of 3" />
            <MiniStat label="Health (NDVI)" value="0.78" highlight />
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "560ms" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Recent on-chain activity</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Latest blockchain transactions</p>
            </div>
            <button onClick={() => setView("activity")} style={{ background: "transparent", border: "none", fontSize: 11.5, color: "var(--gy-green-mid)", cursor: "pointer", fontWeight: 500, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4 }}>
              View all <ChevronRight size={12} />
            </button>
          </div>
          <div>
            {logs.slice(0, 4).map((log, i) => <ActivityRow key={log.id} log={log} isLast={i === 3} />)}
          </div>
        </div>
      </div>

      {/* Row: Bank partners + ASEAN network + Wallet */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "620ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Loan partners</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Pre-qualified offers</p>
            </div>
            <Building2 size={18} color="var(--gy-ink-faint)" />
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              { bank: "Land Bank", rate: 7.0, base: 9.5, max: "₱150K" },
              { bank: "BPI Agribusiness", rate: 6.3, base: 8.8, max: "₱250K" },
              { bank: "RCBC Microfinance", rate: 7.7, base: 10.2, max: "₱75K" }
            ].map(b => (
              <div key={b.bank} style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, padding: "9px 0", borderBottom: "1px solid var(--gy-line-soft)" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--gy-ink)" }}>{b.bank}</div>
                  <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)" }}>up to {b.max} · 12mo term</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="display" style={{ fontSize: 16, color: "var(--gy-green)", lineHeight: 1 }}>{b.rate}%</div>
                  <div style={{ fontSize: 9.5, color: "var(--gy-ink-faint)", textDecoration: "line-through" }}>{b.base}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "680ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>ASEAN network</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Regional impact</p>
            </div>
            <Globe size={18} color="var(--gy-ink-faint)" />
          </div>
          <div style={{ display: "grid", gap: 9, marginBottom: 12 }}>
            {[
              { country: "Philippines", farmers: "12,847", flag: "PH" },
              { country: "Vietnam", farmers: "8,210", flag: "VN" },
              { country: "Indonesia", farmers: "6,945", flag: "ID" },
              { country: "Thailand", farmers: "4,128", flag: "TH" }
            ].map(c => (
              <div key={c.country} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderBottom: "1px solid var(--gy-line-soft)" }}>
                <div style={{ width: 26, height: 26, borderRadius: 6, background: "var(--gy-leaf-faint)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "var(--gy-green)" }}>{c.flag}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--gy-ink)" }}>{c.country}</div>
                </div>
                <div style={{ fontSize: 12, fontFamily: "monospace", color: "var(--gy-ink-soft)" }}>{c.farmers}</div>
              </div>
            ))}
          </div>
          <div style={{ paddingTop: 4, fontSize: 11, color: "var(--gy-ink-faint)", display: "flex", justifyContent: "space-between" }}>
            <span>Total active</span>
            <span style={{ color: "var(--gy-green)", fontWeight: 600 }}>32,130 farmers</span>
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "740ms", background: "linear-gradient(160deg, #1e3520 0%, #2d4a2b 100%)", color: "white", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, background: "rgba(143,184,122,0.15)", borderRadius: "50%" }}></div>
          <div style={{ position: "absolute", bottom: -40, left: -40, width: 100, height: 100, background: "rgba(143,184,122,0.08)", borderRadius: "50%" }}></div>
          <div style={{ position: "relative" }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", padding: "3px 10px", borderRadius: 999, fontSize: 10.5, marginBottom: 14 }}>
              <span className="pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#8fb87a" }}></span>
              Polygon Amoy
            </div>
            <h3 className="display" style={{ fontSize: 18, margin: 0, lineHeight: 1.2 }}>Wallet status</h3>
            <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.6)", margin: "3px 0 16px" }}>Permanent on-chain ledger</p>
            <div style={{ display: "grid", gap: 8, marginBottom: 16 }}>
              <WalletRow label="Address" value={farmer.walletId} mono />
              <WalletRow label="Total txns" value="24" />
              <WalletRow label="Gas used" value="0.018 POL" mono />
              <WalletRow label="Last activity" value="6h ago" />
            </div>
            <button style={{ width: "100%", background: "white", color: "var(--gy-green)", border: "none", padding: "9px 14px", borderRadius: 9, fontWeight: 500, cursor: "pointer", fontSize: 12.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "inherit" }}>
              View on Polygonscan <ExternalLink size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, trend, trendLabel, trendUp, icon, accent, delay, subInfo }) {
  return (
    <div className="card fade" style={{ padding: 16, animationDelay: `${delay}ms` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: 7, background: `${accent}15`, color: accent, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
        <button style={{ background: "transparent", border: "none", color: "var(--gy-ink-faint)", cursor: "pointer", padding: 4, display: "flex" }}><MoreHorizontal size={13} /></button>
      </div>
      <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
        <span className="display" style={{ fontSize: 24, color: "var(--gy-ink)", lineHeight: 1 }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: "var(--gy-ink-faint)" }}>{unit}</span>}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5 }}>
        <span style={{ background: trendUp ? "var(--gy-leaf-faint)" : "var(--gy-line-soft)", color: trendUp ? "var(--gy-green)" : "var(--gy-ink-soft)", padding: "2px 6px", borderRadius: 4, fontWeight: 500, display: "inline-flex", alignItems: "center", gap: 2 }}>
          {trendUp && <ArrowUpRight size={9} />}{trend}
        </span>
        <span style={{ color: "var(--gy-ink-faint)" }}>{trendLabel}</span>
      </div>
      {subInfo && <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", marginTop: 8, paddingTop: 8, borderTop: "1px solid var(--gy-line-soft)" }}>{subInfo}</div>}
    </div>
  );
}

function MiniStat({ label, value, highlight }) {
  return (
    <div>
      <div style={{ fontSize: 10, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 13, fontWeight: 500, color: highlight ? "var(--gy-green)" : "var(--gy-ink)", fontFamily: "monospace" }}>{value}</div>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5, color: "var(--gy-ink-soft)" }}>
      <span style={{ width: 8, height: 8, borderRadius: 2, background: color }}></span>
      {label}
    </div>
  );
}

function WeatherRow({ icon, label, value, status }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5 }}>
      <div style={{ color: "var(--gy-ink-faint)", display: "flex" }}>{icon}</div>
      <span style={{ color: "var(--gy-ink-soft)", flex: 1 }}>{label}</span>
      <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>{value}</span>
      {status && (
        <span className="pill" style={{ background: "var(--gy-leaf-faint)", color: "var(--gy-green)", fontSize: 9, padding: "1px 6px" }}>{status}</span>
      )}
    </div>
  );
}

function BuyerRow({ name, amount, volume }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5 }}>
      <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--gy-leaf)" }}></div>
      <span style={{ color: "var(--gy-ink)", flex: 1, fontWeight: 500 }}>{name}</span>
      <span style={{ color: "var(--gy-ink-faint)", fontSize: 10 }}>{volume}</span>
      <span style={{ color: "var(--gy-ink)", fontFamily: "monospace", fontWeight: 500 }}>{amount}</span>
    </div>
  );
}

function WalletRow({ label, value, mono }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5 }}>
      <span style={{ color: "rgba(255,255,255,0.6)" }}>{label}</span>
      <span style={{ fontFamily: mono ? "monospace" : "inherit", color: "white" }}>{value}</span>
    </div>
  );
}

function ActivityRow({ log, isLast }) {
  const verified = log.status === "verified";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto auto", gap: 12, alignItems: "center", padding: "10px 0", borderBottom: isLast ? "none" : "1px solid var(--gy-line-soft)" }}>
      <div className="photo-tile" style={{ width: 32, height: 32 }}></div>
      <div>
        <div style={{ fontWeight: 500, fontSize: 12.5, color: "var(--gy-ink)" }}>{log.activity}</div>
        <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", marginTop: 1 }}>
          {log.category} · {log.date} {log.time} · <span style={{ fontFamily: "monospace" }}>{log.txHash}</span>
        </div>
      </div>
      <span className="pill" style={{ background: verified ? "var(--gy-leaf-faint)" : "var(--gy-cream)", color: verified ? "var(--gy-green)" : "#8a6f2a", fontSize: 10 }}>
        <Satellite size={9} />{verified ? "Verified" : "Pending"}
      </span>
      <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--gy-green)", fontFamily: "monospace" }}>+{log.weight}</div>
      <ChevronRight size={13} color="var(--gy-ink-faint)" />
    </div>
  );
}

function ActivityView({ logs, onLog }) {
  const [filter, setFilter] = useState("all");
  const filterCategories = ["all", "Soil", "Water", "Biodiversity", "Carbon"];
  const verifiedCount = logs.filter(l => l.status === "verified").length;
  const pendingCount = logs.filter(l => l.status === "pending").length;
  const totalPoints = logs.filter(l => l.status === "verified").reduce((a, l) => a + l.weight, 0);

  const monthlyActivity = [
    { month: "Nov", count: 2 }, { month: "Dec", count: 3 }, { month: "Jan", count: 4 },
    { month: "Feb", count: 5 }, { month: "Mar", count: 7 }, { month: "Apr", count: 5 }
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }} className="fade">
        <div>
          <div style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", marginBottom: 4 }}>All farming records · permanent on-chain ledger</div>
          <h1 className="display" style={{ fontSize: 28, color: "var(--gy-ink)", margin: 0 }}>Activity log</h1>
          <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 12, color: "var(--gy-ink-soft)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><FileCheck size={12} /> {logs.length} total entries</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><CheckCircle2 size={12} /> {verifiedCount} verified</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={12} /> {pendingCount} pending</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><TrendingUp size={12} /> +{totalPoints} pts earned</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn-ghost" style={{ padding: "9px 14px", fontSize: 12 }}>Export CSV</button>
          <button onClick={onLog} className="btn-primary"><Plus size={14} />New activity</button>
        </div>
      </div>

      {/* Top stats row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 12 }}>
        <StatCard delay={0} label="Total Activities" value={logs.length} trend="+5" trendLabel="this month" trendUp icon={<FileCheck size={14} />} accent="#2d4a2b" subInfo={`${Math.round(verifiedCount/logs.length*100)}% verification rate`} />
        <StatCard delay={60} label="Points Earned" value={totalPoints} trend="+33" trendLabel="6mo growth" trendUp icon={<Award size={14} />} accent="#4a7c4a" subInfo="From 4 categories" />
        <StatCard delay={120} label="Pending Review" value={pendingCount} trend="~24h" trendLabel="avg wait time" icon={<Clock size={14} />} accent="#d4a574" subInfo="Satellite cross-check" />
        <StatCard delay={180} label="Disputed" value="0" trend="100%" trendLabel="clean record" trendUp icon={<ShieldCheck size={14} />} accent="#4a7c4a" subInfo="No challenges filed" />
      </div>

      {/* Activity chart + Verification stats */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "240ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 4 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Activity timeline</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Logs submitted per month · last 6 months</p>
            </div>
            <Legend color="#2d4a2b" label="Activities logged" />
          </div>
          <div style={{ marginTop: 12, height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <Tooltip cursor={{ fill: "rgba(45,74,43,0.05)" }} />
                <Bar dataKey="count" fill="#2d4a2b" radius={[5, 5, 0, 0]} maxBarSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "300ms" }}>
          <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Verification trail</h3>
          <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 16px" }}>Multi-source proof system</p>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              { label: "GPS coordinates", count: logs.length, total: logs.length, color: "#2d4a2b" },
              { label: "Geotagged photos", count: logs.length, total: logs.length, color: "#4a7c4a" },
              { label: "Satellite verified", count: verifiedCount, total: logs.length, color: "#8fb87a" },
              { label: "Field audits", count: 2, total: 5, color: "#d4a574" }
            ].map(v => (
              <div key={v.label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 11.5, color: "var(--gy-ink)" }}>{v.label}</span>
                  <span style={{ fontSize: 11, color: "var(--gy-ink-soft)", fontFamily: "monospace" }}>{v.count}/{v.total}</span>
                </div>
                <div style={{ height: 5, background: "var(--gy-line-soft)", borderRadius: 99 }}>
                  <div style={{ width: `${(v.count/v.total)*100}%`, height: "100%", background: v.color, borderRadius: 99 }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filter bar + log table */}
      <div className="card fade" style={{ padding: 0, animationDelay: "360ms", overflow: "hidden" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--gy-line-soft)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 6 }}>
            {filterCategories.map(f => (
              <button key={f} onClick={() => setFilter(f)} style={{
                padding: "6px 12px", borderRadius: 7, border: "1px solid var(--gy-line)",
                background: filter === f ? "var(--gy-green-mid)" : "white",
                color: filter === f ? "white" : "var(--gy-ink-soft)",
                fontSize: 11.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
                textTransform: "capitalize"
              }}>
                {f}
                {f === "all" && <span style={{ marginLeft: 6, opacity: 0.7 }}>{logs.length}</span>}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 11.5, color: "var(--gy-ink-faint)" }}>
            Sort by: <span style={{ color: "var(--gy-ink)", fontWeight: 500 }}>Most recent</span>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1.5fr 1fr 1fr auto auto auto", gap: 14, padding: "10px 20px", borderBottom: "1px solid var(--gy-line-soft)", background: "var(--gy-bg)", fontSize: 10, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 500 }}>
          <span style={{ width: 32 }}></span>
          <span>Activity</span>
          <span>Location & Time</span>
          <span>Tx Hash</span>
          <span>Status</span>
          <span style={{ textAlign: "right" }}>Points</span>
          <span></span>
        </div>

        <div style={{ padding: "0 20px" }}>
          {logs.filter(l => filter === "all" || l.category === filter).map((log, i, arr) => (
            <div key={log.id} style={{ display: "grid", gridTemplateColumns: "auto 1.5fr 1fr 1fr auto auto auto", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: i === arr.length - 1 ? "none" : "1px solid var(--gy-line-soft)" }}>
              <div className="photo-tile" style={{ width: 32, height: 32 }}></div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--gy-ink)" }}>{log.activity}</div>
                <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", marginTop: 1 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 2, background: log.category === "Soil" ? "#2d4a2b" : log.category === "Water" ? "#4a7c4a" : log.category === "Biodiversity" ? "#8fb87a" : "#d4a574" }}></span>
                    {log.category}
                  </span>
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11.5, color: "var(--gy-ink)", fontFamily: "monospace" }}>{log.gps}</div>
                <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", marginTop: 1 }}>{log.date} · {log.time}</div>
              </div>
              <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--gy-ink-soft)" }}>{log.txHash}</div>
              <span className="pill" style={{ background: log.status === "verified" ? "var(--gy-leaf-faint)" : "var(--gy-cream)", color: log.status === "verified" ? "var(--gy-green)" : "#8a6f2a", fontSize: 10 }}>
                <Satellite size={9} />{log.status === "verified" ? "Verified" : "Pending"}
              </span>
              <div style={{ fontSize: 12, fontWeight: 500, color: "var(--gy-green)", fontFamily: "monospace", textAlign: "right" }}>+{log.weight}</div>
              <button style={{ background: "transparent", border: "none", color: "var(--gy-ink-faint)", cursor: "pointer", display: "flex", padding: 4 }}>
                <ExternalLink size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScoreView({ score, tier, scoreHistory, breakdownData }) {
  const peerData = [
    { tier: "Bronze", you: 0, avg: 35 },
    { tier: "Silver", you: 0, avg: 56 },
    { tier: "Gold", you: 0, avg: 72 },
    { tier: "Platinum", you: 78, avg: 88 }
  ];

  const tiers = [
    { name: "Bronze", min: 0, max: 49, discount: "0.5%", carbon: "₱200/tCO₂e", insurance: "5%" },
    { name: "Silver", min: 50, max: 64, discount: "1.0%", carbon: "₱245/tCO₂e", insurance: "8%" },
    { name: "Gold", min: 65, max: 79, discount: "1.8%", carbon: "₱290/tCO₂e", insurance: "12%" },
    { name: "Platinum", min: 80, max: 100, discount: "2.5%", carbon: "₱340/tCO₂e", insurance: "15%" }
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }} className="fade">
        <div>
          <div style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", marginBottom: 4 }}>Verified credit asset · backed by on-chain data</div>
          <h1 className="display" style={{ fontSize: 28, color: "var(--gy-ink)", margin: 0 }}>Green Credit Score</h1>
          <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 12, color: "var(--gy-ink-soft)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Award size={12} /> {tier} tier active</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><TrendingUp size={12} /> +33 pts in 6 months</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Calendar size={12} /> Next refresh: 6h</span>
          </div>
        </div>
        <button className="btn-ghost" style={{ padding: "9px 14px", fontSize: 12 }}>Download credit report</button>
      </div>

      {/* Big score card + tier ladder */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 24, animationDelay: "60ms", background: "linear-gradient(160deg, #1e3520 0%, #2d4a2b 100%)", color: "white", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, background: "rgba(143,184,122,0.08)", borderRadius: "50%" }}></div>
          <div style={{ position: "absolute", bottom: -60, left: -60, width: 160, height: 160, background: "rgba(143,184,122,0.05)", borderRadius: "50%" }}></div>

          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
            <div>
              <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Current score</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                <span className="display" style={{ fontSize: 72, color: "white", lineHeight: 1 }}>{score}</span>
                <span style={{ fontSize: 18, color: "rgba(255,255,255,0.5)" }}>/ 100</span>
              </div>
              <span className="pill" style={{ background: "rgba(143,184,122,0.25)", color: "#c8dcb5" }}>
                <Award size={10} /> {tier}
              </span>
              <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>Next milestone</div>
                <div style={{ fontSize: 13, color: "white", marginBottom: 8 }}>2 points to <strong>Platinum</strong></div>
                <div style={{ height: 5, background: "rgba(255,255,255,0.1)", borderRadius: 99, marginBottom: 6 }}>
                  <div style={{ width: "78%", height: "100%", background: "#8fb87a", borderRadius: 99 }}></div>
                </div>
                <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)" }}>78 / 80 points needed</div>
              </div>
            </div>
            <div>
              <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>Tier benefits unlocked</div>
              <div style={{ display: "grid", gap: 9 }}>
                {[
                  "1.8% loan rate discount",
                  "₱290/tCO₂e carbon price",
                  "12% insurance premium cut",
                  "Priority verification queue",
                  "Verra partner eligibility"
                ].map((b, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 11.5, color: "rgba(255,255,255,0.85)" }}>
                    <CheckCircle2 size={13} color="#8fb87a" />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="card fade" style={{ padding: 24, animationDelay: "120ms" }}>
          <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Score history</h3>
          <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 12px" }}>6-month trajectory</p>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreHistory} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="#2d4a2b" strokeWidth={2.5} dot={{ fill: "#2d4a2b", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, paddingTop: 12, marginTop: 8, borderTop: "1px solid var(--gy-line-soft)" }}>
            <MiniStat label="Avg/month" value="+5.5" />
            <MiniStat label="Best gain" value="+8 (Apr)" highlight />
            <MiniStat label="Streak" value="6 months" />
          </div>
        </div>
      </div>

      {/* Category breakdown + Peer comparison */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
        <div className="card fade" style={{ padding: 24, animationDelay: "180ms" }}>
          <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Category breakdown</h3>
          <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 16px" }}>Points contribution by practice type</p>
          {breakdownData.map((b, i) => {
            const max = [30, 25, 25, 20][i];
            return (
              <div key={b.name} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5, alignItems: "center" }}>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: "var(--gy-ink)", display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 9, height: 9, borderRadius: 2, background: b.color }}></span>
                    {b.name}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--gy-ink-soft)", fontFamily: "monospace" }}>{b.value} / {max} pts</span>
                </div>
                <div style={{ height: 6, background: "var(--gy-line-soft)", borderRadius: 99 }}>
                  <div style={{ width: `${(b.value/max)*100}%`, height: "100%", background: b.color, borderRadius: 99 }}></div>
                </div>
                <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)", marginTop: 4 }}>
                  {b.name === "Soil" && "Compost · No-till · Cover crops"}
                  {b.name === "Water" && "Drip irrigation · Rainwater harvest"}
                  {b.name === "Biodiv." && "Hedgerows · Mixed cropping"}
                  {b.name === "Carbon" && "Tree planting · Biochar · Reforest"}
                </div>
              </div>
            );
          })}
        </div>

        <div className="card fade" style={{ padding: 24, animationDelay: "240ms" }}>
          <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Peer comparison</h3>
          <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 12px" }}>You vs avg ASEAN farmer at each tier</p>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peerData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <XAxis dataKey="tier" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} domain={[0, 100]} />
                <Tooltip cursor={{ fill: "rgba(45,74,43,0.05)" }} />
                <Bar dataKey="avg" fill="#c8dcb5" radius={[4, 4, 0, 0]} maxBarSize={28} />
                <Bar dataKey="you" fill="#2d4a2b" radius={[4, 4, 0, 0]} maxBarSize={28} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", paddingTop: 12, marginTop: 4, borderTop: "1px solid var(--gy-line-soft)" }}>
            <Legend color="#2d4a2b" label="You" />
            <Legend color="#c8dcb5" label="Tier average" />
          </div>
          <div style={{ marginTop: 12, padding: 12, background: "var(--gy-leaf-faint)", borderRadius: 9, fontSize: 11.5, color: "var(--gy-green)", display: "flex", alignItems: "center", gap: 8 }}>
            <TrendingUp size={14} />
            <span>You're in the <strong>top 22%</strong> of Gold tier farmers in ASEAN</span>
          </div>
        </div>
      </div>

      {/* Tier ladder */}
      <div className="card fade" style={{ padding: 24, animationDelay: "300ms" }}>
        <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Tier ladder</h3>
        <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 16px" }}>Climb tiers to unlock better rates and higher carbon prices</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {tiers.map(t => {
            const isCurrent = score >= t.min && score <= t.max;
            const isPast = score > t.max;
            return (
              <div key={t.name} style={{
                padding: 16, borderRadius: 12,
                border: `1.5px solid ${isCurrent ? "var(--gy-green-mid)" : "var(--gy-line)"}`,
                background: isCurrent ? "var(--gy-leaf-faint)" : isPast ? "var(--gy-bg)" : "white",
                position: "relative"
              }}>
                {isCurrent && (
                  <span className="pill" style={{ background: "var(--gy-green-mid)", color: "white", position: "absolute", top: -8, right: 12, fontSize: 9.5 }}>
                    Current
                  </span>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Award size={14} color={isCurrent ? "var(--gy-green)" : "var(--gy-ink-faint)"} />
                  <span className="display" style={{ fontSize: 16, color: isCurrent ? "var(--gy-green)" : "var(--gy-ink)" }}>{t.name}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", marginBottom: 12 }}>{t.min} – {t.max} pts</div>
                <div style={{ display: "grid", gap: 6, fontSize: 11 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gy-ink-soft)" }}>Loan</span>
                    <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>-{t.discount}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gy-ink-soft)" }}>Carbon</span>
                    <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>{t.carbon}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "var(--gy-ink-soft)" }}>Insurance</span>
                    <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>-{t.insurance}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function RewardsView({ score }) {
  const rateDiscount = score >= 80 ? 2.5 : score >= 65 ? 1.8 : 1.0;
  const carbon = Math.round(score * 18.5);

  const rewardHistory = [
    { month: "Nov", carbon: 320, loans: 0, ins: 80 },
    { month: "Dec", carbon: 450, loans: 0, ins: 80 },
    { month: "Jan", carbon: 580, loans: 240, ins: 120 },
    { month: "Feb", carbon: 720, loans: 410, ins: 120 },
    { month: "Mar", carbon: 890, loans: 520, ins: 180 },
    { month: "Apr", carbon: 1100, loans: 680, ins: 180 }
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }} className="fade">
        <div>
          <div style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", marginBottom: 4 }}>All unlocked benefits · paid via verified Green Score</div>
          <h1 className="display" style={{ fontSize: 28, color: "var(--gy-ink)", margin: 0 }}>Rewards</h1>
          <div style={{ display: "flex", gap: 14, marginTop: 8, fontSize: 12, color: "var(--gy-ink-soft)" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Coins size={12} /> ₱14,440 earned this month</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Wallet size={12} /> ₱8,210 cashed out</span>
            <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={12} /> ₱6,230 pending</span>
          </div>
        </div>
        <button className="btn-primary"><Wallet size={14} />Cash out to GCash</button>
      </div>

      {/* Top reward cards with details */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 12 }}>
        <RewardCard delay={0} icon={<Leaf size={16} />} color="#d4a574" label="Carbon Income"
          value={`₱${carbon.toLocaleString()}`} sub="Pending payout" detail="48 credits @ ₱290 ea"
          progress={{ label: "Available now", percent: 65, of: "₱14,440 total" }} />
        <RewardCard delay={60} icon={<Building2 size={16} />} color="#2d4a2b" label="Loan Discount"
          value={`-${rateDiscount}%`} sub="On all partner banks" detail="Saves ₱3,200/year"
          progress={{ label: "3 banks active", percent: 100, of: "Pre-qualified" }} />
        <RewardCard delay={120} icon={<ShieldCheck size={16} />} color="#d97757" label="Insurance"
          value="-15%" sub="Climate cover premium" detail="Saves ₱360/year"
          progress={{ label: "Active policy", percent: 100, of: "₱2,400 → ₱2,040" }} />
      </div>

      {/* Earnings history chart */}
      <div className="card fade" style={{ padding: 20, marginBottom: 12, animationDelay: "180ms" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 8 }}>
          <div>
            <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Reward earnings history</h3>
            <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Stacked by category · last 6 months</p>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            <Legend color="#d4a574" label="Carbon" />
            <Legend color="#8fb87a" label="Loan savings" />
            <Legend color="#d97757" label="Insurance" />
          </div>
        </div>
        <div style={{ marginTop: 12, height: 200 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rewardHistory} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10.5, fill: "#8a9888" }} />
              <Tooltip cursor={{ fill: "rgba(45,74,43,0.05)" }} />
              <Bar dataKey="carbon" stackId="a" fill="#d4a574" maxBarSize={32} />
              <Bar dataKey="loans" stackId="a" fill="#8fb87a" maxBarSize={32} />
              <Bar dataKey="ins" stackId="a" fill="#d97757" radius={[5, 5, 0, 0]} maxBarSize={32} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Loan offers */}
      <div className="card fade" style={{ padding: 20, marginBottom: 12, animationDelay: "240ms" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <div>
            <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Available loan offers</h3>
            <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Pre-qualified · {getTier(score)} tier discount applied</p>
          </div>
          <span className="pill" style={{ background: "var(--gy-leaf-faint)", color: "var(--gy-green)" }}>
            <CheckCircle2 size={10} /> 3 banks ready
          </span>
        </div>
        {[
          { bank: "Land Bank Rural", base: 9.5, term: "12 mo", amount: "₱150,000", monthly: "₱13,400", fee: "₱500" },
          { bank: "BPI Agribusiness", base: 8.8, term: "24 mo", amount: "₱250,000", monthly: "₱11,800", fee: "₱750" },
          { bank: "RCBC Microfinance", base: 10.2, term: "6 mo", amount: "₱75,000", monthly: "₱13,200", fee: "₱300" }
        ].map((loan, i) => (
          <div key={loan.bank} style={{ display: "grid", gridTemplateColumns: "auto 1.3fr 1fr 1fr auto auto auto", gap: 12, alignItems: "center", padding: "13px 0", borderBottom: i === 2 ? "none" : "1px solid var(--gy-line-soft)" }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--gy-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Building2 size={14} color="var(--gy-ink-soft)" />
            </div>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--gy-ink)" }}>{loan.bank}</div>
              <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)" }}>{loan.term} · up to {loan.amount}</div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, color: "var(--gy-ink-faint)", textTransform: "uppercase" }}>Monthly est.</div>
              <div style={{ fontSize: 12, color: "var(--gy-ink)", fontFamily: "monospace", fontWeight: 500 }}>{loan.monthly}</div>
            </div>
            <div>
              <div style={{ fontSize: 9.5, color: "var(--gy-ink-faint)", textTransform: "uppercase" }}>Setup fee</div>
              <div style={{ fontSize: 12, color: "var(--gy-ink)", fontFamily: "monospace" }}>{loan.fee}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 9.5, color: "var(--gy-ink-faint)", textDecoration: "line-through", fontFamily: "monospace" }}>{loan.base}%</div>
              <div className="display" style={{ fontSize: 17, color: "var(--gy-green)", lineHeight: 1 }}>{(loan.base - rateDiscount).toFixed(1)}%</div>
            </div>
            <span className="pill" style={{ background: "var(--gy-cream)", color: "#8a6f2a", fontSize: 9.5 }}>-{rateDiscount}%</span>
            <button className="btn-primary" style={{ padding: "7px 13px", fontSize: 11.5 }}>Apply</button>
          </div>
        ))}
      </div>

      {/* Carbon market + Insurance side-by-side */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="card fade" style={{ padding: 20, animationDelay: "300ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Carbon credit buyers</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Active corporate purchasers</p>
            </div>
            <ShoppingBag size={18} color="var(--gy-warm)" />
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            {[
              { name: "Microsoft Climate Innovation", price: "₱385", credits: 12, total: "₱4,620" },
              { name: "Shopify Sustainability", price: "₱340", credits: 8, total: "₱2,720" },
              { name: "Stripe Climate", price: "₱295", credits: 14, total: "₱4,130" },
              { name: "JetBlue Carbon Offset", price: "₱270", credits: 5, total: "₱1,350" }
            ].map(b => (
              <div key={b.name} style={{ display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 10, alignItems: "center", padding: "9px 0", borderBottom: "1px solid var(--gy-line-soft)" }}>
                <div style={{ width: 26, height: 26, borderRadius: 6, background: "var(--gy-leaf-faint)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "var(--gy-green)" }}>
                  {b.name.split(" ")[0][0]}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--gy-ink)" }}>{b.name}</div>
                  <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)" }}>{b.credits} credits · {b.price}/tCO₂e</div>
                </div>
                <div style={{ fontSize: 12, fontFamily: "monospace", fontWeight: 500, color: "var(--gy-ink)" }}>{b.total}</div>
                <button style={{ background: "transparent", border: "1px solid var(--gy-line)", padding: "5px 10px", borderRadius: 7, fontSize: 11, color: "var(--gy-ink-soft)", cursor: "pointer", fontFamily: "inherit" }}>Sell</button>
              </div>
            ))}
          </div>
        </div>

        <div className="card fade" style={{ padding: 20, animationDelay: "360ms" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
            <div>
              <h3 className="display" style={{ fontSize: 16, color: "var(--gy-ink)", margin: 0 }}>Climate insurance</h3>
              <p style={{ fontSize: 11.5, color: "var(--gy-ink-faint)", margin: "2px 0 0" }}>Parametric crop coverage · active</p>
            </div>
            <ShieldCheck size={18} color="var(--gy-coral)" />
          </div>
          <div style={{ background: "var(--gy-bg)", borderRadius: 10, padding: 14, marginBottom: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 10, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Coverage</div>
                <div className="display" style={{ fontSize: 22, color: "var(--gy-ink)", lineHeight: 1 }}>₱200K</div>
              </div>
              <div>
                <div style={{ fontSize: 10, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Annual premium</div>
                <div className="display" style={{ fontSize: 22, color: "var(--gy-green)", lineHeight: 1 }}>₱2,040</div>
              </div>
            </div>
            <div style={{ paddingTop: 10, borderTop: "1px solid var(--gy-line)", fontSize: 11, color: "var(--gy-ink-soft)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span>Standard premium</span>
                <span style={{ textDecoration: "line-through", fontFamily: "monospace" }}>₱2,400</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--gy-green)", fontWeight: 500 }}>Green tier discount</span>
                <span style={{ color: "var(--gy-green)", fontWeight: 500, fontFamily: "monospace" }}>-15% (₱360)</span>
              </div>
            </div>
          </div>
          <div style={{ display: "grid", gap: 8 }}>
            <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>Coverage triggers</div>
            {[
              { trigger: "Drought (>30 days no rain)", payout: "₱60K" },
              { trigger: "Excess rainfall (>200mm/week)", payout: "₱45K" },
              { trigger: "Typhoon damage (cat 3+)", payout: "₱95K" }
            ].map(t => (
              <div key={t.trigger} style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, padding: "6px 0", borderBottom: "1px solid var(--gy-line-soft)" }}>
                <span style={{ color: "var(--gy-ink-soft)" }}>{t.trigger}</span>
                <span style={{ color: "var(--gy-ink)", fontWeight: 500, fontFamily: "monospace" }}>up to {t.payout}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RewardCard({ icon, label, value, sub, detail, color, delay, progress }) {
  return (
    <div className="card fade" style={{ padding: 20, animationDelay: `${delay}ms` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ width: 34, height: 34, borderRadius: 9, background: color, color: "white", display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
        <button style={{ background: "transparent", border: "none", color: "var(--gy-ink-faint)", cursor: "pointer", display: "flex", padding: 4 }}><MoreHorizontal size={14} /></button>
      </div>
      <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>{label}</div>
      <div className="display" style={{ fontSize: 28, color: "var(--gy-ink)", lineHeight: 1, marginBottom: 4 }}>{value}</div>
      <div style={{ fontSize: 11.5, color: "var(--gy-ink-soft)", marginBottom: 4 }}>{sub}</div>
      <div style={{ fontSize: 11, color: "var(--gy-ink-faint)" }}>{detail}</div>
      {progress && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--gy-line-soft)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, marginBottom: 5 }}>
            <span style={{ color: "var(--gy-ink-soft)" }}>{progress.label}</span>
            <span style={{ color: "var(--gy-ink)", fontWeight: 500 }}>{progress.percent}%</span>
          </div>
          <div style={{ height: 5, background: "var(--gy-line-soft)", borderRadius: 99, marginBottom: 4 }}>
            <div style={{ width: `${progress.percent}%`, height: "100%", background: color, borderRadius: 99 }}></div>
          </div>
          <div style={{ fontSize: 10.5, color: "var(--gy-ink-faint)" }}>{progress.of}</div>
        </div>
      )}
    </div>
  );
}

function getTier(score) {
  return score >= 80 ? "Platinum" : score >= 65 ? "Gold" : score >= 50 ? "Silver" : "Bronze";
}

function LogModal({ logForm, setLogForm, submitting, txStatus, onSubmit, onClose }) {
  const [photo, setPhoto] = useState(false);
  const [gps, setGps] = useState(false);
  const categories = [
    { id: 0, label: "Soil Health", desc: "Composting, no-till" },
    { id: 1, label: "Water", desc: "Drip, rainwater" },
    { id: 2, label: "Biodiversity", desc: "Cover crops, hedgerows" },
    { id: 3, label: "Carbon", desc: "Tree planting, biochar" }
  ];

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(20,30,18,0.4)", backdropFilter: "blur(4px)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div onClick={e => e.stopPropagation()} className="card" style={{ width: "100%", maxWidth: 540, padding: 28, maxHeight: "90vh", overflow: "auto" }}>
        {!submitting ? (
          <>
            <div style={{ marginBottom: 20 }}>
              <h2 className="display" style={{ fontSize: 22, color: "var(--gy-ink)", margin: "0 0 4px" }}>Log green practice</h2>
              <p style={{ fontSize: 12.5, color: "var(--gy-ink-soft)", margin: 0 }}>Records to Polygon Amoy with GPS, photo hash, and timestamp.</p>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: 8 }}>Category</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => setLogForm({ ...logForm, category: cat.id })} style={{ padding: "10px 12px", borderRadius: 9, border: `1px solid ${logForm.category === cat.id ? "var(--gy-green-mid)" : "var(--gy-line)"}`, background: logForm.category === cat.id ? "var(--gy-leaf-faint)" : "white", cursor: "pointer", textAlign: "left", fontFamily: "inherit" }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500, color: "var(--gy-ink)" }}>{cat.label}</div>
                    <div style={{ fontSize: 10.5, color: "var(--gy-ink-soft)" }}>{cat.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.06em", display: "block", marginBottom: 8 }}>Activity</label>
              <input className="input" placeholder="e.g. Applied 200kg organic compost" value={logForm.activity} onChange={e => setLogForm({ ...logForm, activity: e.target.value })} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 20 }}>
              <button onClick={() => setPhoto(!photo)} style={{ padding: 12, borderRadius: 9, border: `1px dashed ${photo ? "var(--gy-green-mid)" : "var(--gy-line)"}`, background: photo ? "var(--gy-leaf-faint)" : "white", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit" }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: photo ? "var(--gy-green-mid)" : "var(--gy-bg)", color: photo ? "white" : "var(--gy-ink-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {photo ? <CheckCircle2 size={14} /> : <Camera size={14} />}
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--gy-ink)" }}>{photo ? "Photo attached" : "Add photo"}</div>
                  <div style={{ fontSize: 10, color: "var(--gy-ink-soft)" }}>{photo ? "field.jpg · 2.4MB" : "Geotagged"}</div>
                </div>
              </button>
              <button onClick={() => setGps(!gps)} style={{ padding: 12, borderRadius: 9, border: `1px dashed ${gps ? "var(--gy-green-mid)" : "var(--gy-line)"}`, background: gps ? "var(--gy-leaf-faint)" : "white", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: 10, fontFamily: "inherit" }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: gps ? "var(--gy-green-mid)" : "var(--gy-bg)", color: gps ? "white" : "var(--gy-ink-soft)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {gps ? <CheckCircle2 size={14} /> : <MapPin size={14} />}
                </div>
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 500, color: "var(--gy-ink)" }}>{gps ? "GPS captured" : "Capture GPS"}</div>
                  <div style={{ fontSize: 10, color: "var(--gy-ink-soft)", fontFamily: gps ? "monospace" : "inherit" }}>{gps ? "14.6760, 121.0437" : "From device"}</div>
                </div>
              </button>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={onClose} className="btn-ghost" style={{ flex: 1 }}>Cancel</button>
              <button onClick={onSubmit} disabled={!logForm.activity || !photo || !gps} className="btn-primary" style={{ flex: 2, justifyContent: "center" }}>
                Sign & submit <ArrowUpRight size={14} />
              </button>
            </div>
          </>
        ) : <TxProgress status={txStatus} />}
      </div>
    </div>
  );
}

function TxProgress({ status }) {
  const steps = [
    { id: "signing", label: "Sign in MetaMask", icon: <FileCheck size={14} /> },
    { id: "broadcasting", label: "Broadcasting to Amoy", icon: <Activity size={14} /> },
    { id: "confirming", label: "Awaiting confirmation", icon: <Clock size={14} /> },
    { id: "confirmed", label: "Confirmed on-chain", icon: <CheckCircle2 size={14} /> }
  ];
  const order = ["signing", "broadcasting", "confirming", "confirmed"];
  const currentIdx = order.indexOf(status);

  return (
    <div style={{ padding: "12px 0" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 11, color: "var(--gy-ink-faint)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Transaction in progress</div>
        <h3 className="display" style={{ fontSize: 20, color: "var(--gy-ink)", margin: 0 }}>Recording on-chain</h3>
      </div>
      {steps.map((step, i) => {
        const isDone = i < currentIdx || status === "confirmed";
        const isActive = i === currentIdx && status !== "confirmed";
        const isPending = i > currentIdx;
        return (
          <div key={step.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < steps.length - 1 ? "1px solid var(--gy-line-soft)" : "none" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", background: isDone ? "var(--gy-green-mid)" : isActive ? "var(--gy-leaf-faint)" : "var(--gy-bg)", color: isDone ? "white" : isActive ? "var(--gy-green-mid)" : "var(--gy-ink-faint)", display: "flex", alignItems: "center", justifyContent: "center" }} className={isActive ? "pulse" : ""}>
              {step.icon}
            </div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 500, color: isPending ? "var(--gy-ink-faint)" : "var(--gy-ink)" }}>{step.label}</div>
            {isDone && <CheckCircle2 size={14} color="var(--gy-green-bright)" />}
          </div>
        );
      })}
    </div>
  );
}
