import Link from "next/link";

export default function ReproductorPage() {
  return (
    <div className="av-main">
      <div className="av-player">
        {/* HUD */}
        <div className="player-hud">
          <div className="hud-stat">
            <div className="l">JUEGO</div>
            <div className="v">ARKANOID</div>
          </div>
          <div style={{ flex: 1 }}></div>
          <div className="hud-stat">
            <div className="l">PUNTUACIÓN</div>
            <div className="v">2,450</div>
          </div>
          <div className="hud-stat lives">
            <div className="l">VIDAS</div>
            <div className="v">❤️ ❤️ ❤️</div>
          </div>
          <div className="hud-stat level">
            <div className="l">NIVEL</div>
            <div className="v">1 / 5</div>
          </div>
          <div className="hud-actions">
            <button className="btn ghost" style={{ padding: "8px 12px", fontSize: "10px" }}>
              ⏸️ PAUSA
            </button>
            <Link href="/sala" className="btn magenta" style={{ padding: "8px 12px", fontSize: "10px" }}>
              SALIR
            </Link>
          </div>
        </div>

        {/* CRT Screen */}
        <div className="crt">
          <div className="crt-screen">
            <div className="game-arena">
              <div className="grid-floor"></div>
              <div className="crt-content">
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "32px", marginBottom: "16px", color: "var(--yellow)" }}>▬▬▬▬▬</div>
                  <div style={{ fontSize: "64px", marginBottom: "16px" }}>⚪</div>
                  <div style={{ fontSize: "32px", color: "var(--yellow)" }}>▬▬▬▬▬</div>
                </div>
              </div>
            </div>
          </div>
          <div className="crt-bottom">
            <span className="led"></span>
            <span>ARCADE VAULT · PLAYER</span>
            <span style={{ opacity: 0 }}>LED</span>
          </div>
        </div>

        {/* Controls Help */}
        <div style={{ marginTop: "28px", padding: "18px", border: "1px solid var(--line)", background: "var(--bg-2)" }}>
          <div className="pixel" style={{ fontSize: "11px", color: "var(--cyan)", marginBottom: "14px" }}>
            ▸ CONTROLES
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", fontSize: "12px" }}>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--ink-dim)", fontSize: "9px", marginBottom: "6px" }}>← MOVER</div>
              <div className="pixel" style={{ color: "var(--magenta)" }}>A</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--ink-dim)", fontSize: "9px", marginBottom: "6px" }}>MOVER →</div>
              <div className="pixel" style={{ color: "var(--magenta)" }}>D</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--ink-dim)", fontSize: "9px", marginBottom: "6px" }}>DISPARAR</div>
              <div className="pixel" style={{ color: "var(--green)" }}>SPACE</div>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ color: "var(--ink-dim)", fontSize: "9px", marginBottom: "6px" }}>PAUSA</div>
              <div className="pixel" style={{ color: "var(--cyan)" }}>P</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
