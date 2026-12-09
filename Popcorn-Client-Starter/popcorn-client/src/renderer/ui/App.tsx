import { useEffect, useState } from 'react';

type AppStatus = Awaited<ReturnType<typeof window.popcorn.getStatus>>;

export default function App() {
  const [status, setStatus] = useState<AppStatus | null>(null);
  const [tab, setTab] = useState('Home');
  const [version, setVersion] = useState('1.21.11');
  const [sources, setSources] = useState({ curseforge: true, modrinth: true, lunar: false, local: true });

  useEffect(() => {
    window.popcorn.getStatus().then(setStatus).catch(() => setStatus(null));
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">P</div>
          <div><div className="brand-name">popcorn<span>.</span></div><div className="brand-sub">MINECRAFT CLIENT</div></div>
        </div>
        <div className="nav-label">LAUNCHER</div>
        {['Home', 'Installations', 'Mods', 'Settings'].map((item) => (
          <button className={`nav-item ${tab === item ? 'active' : ''}`} key={item} onClick={() => setTab(item)}>
            <span className="nav-symbol">{({ Home: '⌂', Installations: '▤', Mods: '◇', Settings: '⚙' } as Record<string, string>)[item]}</span>{item}
          </button>
        ))}
        <div className="sidebar-bottom"><div className="online-dot" /> <span>Launcher shell online</span></div>
      </aside>

      <main className="main-panel">
        <header className="topbar"><div className="breadcrumb">Popcorn Client <span>/</span> {tab}</div><div className="profile-pill"><div className="avatar">Z</div><span>Zdog111</span><span className="chevron">⌄</span></div></header>
        {tab === 'Home' ? (
          <div className="content">
            <section className="welcome-row"><div><div className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</div><h1>Ready to <span>play?</span></h1><p className="muted">Your Minecraft setup, all in one place.</p></div><div className="popcorn-art" aria-hidden="true"><div className="popcorn-kernels">✦ ✧ ✦</div><div className="bucket"><div className="bucket-top">POP</div><div className="bucket-stripes">▥ ▥ ▥</div></div></div></section>
            <section className="play-card"><div className="play-card-top"><div><div className="eyebrow light">SELECTED INSTALLATION</div><h2>Vanilla Minecraft</h2><p>Java Edition · Release</p></div><div className="version-tag">● STABLE</div></div><div className="play-controls"><label className="version-select"><span>GAME VERSION</span><select value={version} onChange={(e) => setVersion(e.target.value)}><option>1.21.11</option><option>1.21.10</option><option>1.21.9</option><option>1.20.6</option><option>1.20.4</option></select></label><button className="play-button" disabled title="Minecraft installation and sign-in are not connected yet"><span>▶</span> PLAY <small>COMING SOON</small></button></div><div className="play-footnote">The Play button will activate after installation and account setup are implemented.</div></section>
            <section className="quick-grid"><div className="quick-card"><div className="quick-icon red">▤</div><div><h3>Installations</h3><p>Keep separate game setups for each version.</p></div><span className="card-arrow">↗</span></div><div className="quick-card"><div className="quick-icon white">◇</div><div><h3>Mod manager</h3><p>Organize your favorite mods and loaders.</p></div><span className="card-arrow">↗</span></div></section>
            <section className="status-strip"><div className="status-left"><span className="status-dot"/><div><strong>Development build</strong><p>{status?.message ?? 'Checking launcher status…'}</p></div></div><span className="build-number">v{status?.appVersion ?? '0.1.0'}</span></section>
          </div>
        ) : tab === 'Mods' ? (
          <div className="content secondary-content">
            <div className="eyebrow">POPCORN MOD FUSION</div>
            <h1>Choose your sources.</h1>
            <p className="muted">Enable the places you want to browse. Compatible mods from different sources can share one installation.</p>
            <div className="source-list">
              <label className="source-row"><span className="source-icon curseforge">C</span><span className="source-copy"><strong>CurseForge</strong><small>Browse projects through its permitted API integration.</small></span><input type="checkbox" checked={sources.curseforge} onChange={(e) => setSources((s) => ({ ...s, curseforge: e.target.checked }))} /></label>
              <label className="source-row"><span className="source-icon modrinth">M</span><span className="source-copy"><strong>Modrinth</strong><small>Browse projects through the Modrinth API.</small></span><input type="checkbox" checked={sources.modrinth} onChange={(e) => setSources((s) => ({ ...s, modrinth: e.target.checked }))} /></label>
              <label className="source-row"><span className="source-icon lunar">L</span><span className="source-copy"><strong>Lunar Client</strong><small>Only official integrations or independently licensed compatible content.</small></span><input type="checkbox" checked={sources.lunar} onChange={(e) => setSources((s) => ({ ...s, lunar: e.target.checked }))} /></label>
              <label className="source-row"><span className="source-icon local">＋</span><span className="source-copy"><strong>Local JAR files</strong><small>Import your own .jar mods from your computer.</small></span><input type="checkbox" checked={sources.local} onChange={(e) => setSources((s) => ({ ...s, local: e.target.checked }))} /></label>
            </div>
            <div className="fusion-note"><strong>{Object.values(sources).filter(Boolean).length} sources enabled</strong><p>Source selection is a UI preview. Provider search, downloads, JAR importing, and compatibility checks are not connected yet. Not every mod works with every Minecraft version or loader.</p></div>
            <div className="coming-card"><div className="coming-icon">✦</div><h2>Mix. Match. Play.</h2><p>Mod Fusion will check game versions, loaders, dependencies, and conflicts before adding mods.</p></div>
          </div>
        ) : (
          <div className="content secondary-content"><div className="eyebrow">POPCORN CLIENT</div><h1>{tab}</h1><p className="muted">This section is part of the starter project. We'll build it next.</p><div className="coming-card"><div className="coming-icon">✦</div><h2>{tab} is popping soon.</h2><p>We're building this one piece at a time.</p></div></div>
        )}
      </main>
    </div>
  );
}
