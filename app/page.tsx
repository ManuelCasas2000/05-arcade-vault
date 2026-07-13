export default function Home() {
  return (
    <div id="root" className="av-bg">
      <div className="av-noise"></div>

      <nav className="av-nav">
        <div className="logo">
          <div className="logo-mark"></div>
          <div className="logo-text">ARCADE VAULT</div>
        </div>
        <div className="links">
          <a href="#" className="active">
            GAMES
          </a>
          <a href="#">SCORES</a>
          <a href="#">HALL OF FAME</a>
        </div>
        <div className="spacer"></div>
        <div className="coin-counter">
          <div className="coin"></div>
          <span>9999</span>
        </div>
      </nav>

      <main className="av-main">
        <div className="av-hero">
          <h1>ARCADE VAULT</h1>
          <div className="sub">
            Welcome to the future of gaming <span className="blink">█</span>
          </div>
        </div>

        <div className="av-filters">
          <div className="av-search">
            <span className="ico">🔍</span>
            <input type="text" placeholder="Search games..." />
          </div>
          <div className="av-chips">
            <div className="chip active">ALL</div>
            <div className="chip">ACTION</div>
            <div className="chip">PUZZLE</div>
            <div className="chip">STRATEGY</div>
          </div>
        </div>

        <div className="av-grid">
          {/* Sample cards with different cover arts */}
          {[
            {
              title: "BRICK BREAKER",
              cover: "cover-bricks",
              desc: "Classic brick breaking action",
            },
            {
              title: "TETRIS LIKE",
              cover: "cover-tetro",
              desc: "Stack and match falling blocks",
            },
            {
              title: "SNAKE GAME",
              cover: "cover-snake",
              desc: "Navigate and consume to grow",
            },
            {
              title: "GLOT RACER",
              cover: "cover-glot",
              desc: "High-speed racing challenge",
            },
            {
              title: "INVADERS",
              cover: "cover-invaders",
              desc: "Defend against incoming enemies",
            },
            {
              title: "ASTEROID",
              cover: "cover-rocas",
              desc: "Blast through asteroid fields",
            },
          ].map((game, idx) => (
            <div key={idx} className="card">
              <div className={`cover ${game.cover}`}>
                <div className="label">1980S</div>
              </div>
              <div className="meta">
                <div className="title">{game.title}</div>
                <div className="desc">{game.desc}</div>
              </div>
              <div className="row">
                <div className="score-badge">
                  <span>HIGH SCORE</span>
                  <b>45500</b>
                </div>
                <button className="btn" style={{ padding: "8px 12px", fontSize: "8px" }}>
                  PLAY
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer style={{ padding: "32px", textAlign: "center", color: "var(--ink-dim)" }}>
        <p style={{ margin: 0, fontSize: "12px", letterSpacing: "0.1em" }}>
          © 2026 ARCADE VAULT • Stay Legendary
        </p>
      </footer>
    </div>
  );
}
