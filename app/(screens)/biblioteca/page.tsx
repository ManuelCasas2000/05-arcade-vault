import Link from "next/link";
import { currentUser } from "@/app/data";
import { GameCover } from "@/app/components/GameCover";

export default function BibliotecaPage() {
  const userLibrary = currentUser.library;
  const avgRating =
    userLibrary.length > 0
      ? (userLibrary.reduce((sum, g) => sum + g.rating, 0) / userLibrary.length).toFixed(1)
      : "—";

  return (
    <div className="av-main">
      <section className="av-hero">
        <h1>
          <span style={{ color: "var(--cyan)" }}>MI BIBLIOTECA</span>
        </h1>
        <div className="av-sub pixel" style={{ color: "var(--yellow)" }}>
          {userLibrary.length} juegos en tu colección
        </div>
      </section>

      <section className="av-main">
        {/* User Info */}
        <div style={{ maxWidth: "1320px", margin: "0 auto", padding: "0 32px 32px", textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "12px" }}>👤</div>
          <div className="pixel" style={{ fontSize: "20px", color: "var(--yellow)", marginBottom: "4px" }}>
            {currentUser.name}
          </div>
          <div style={{ color: "var(--ink-faint)", fontSize: "12px" }}>ID: {currentUser.id}</div>
        </div>

        {/* Games Grid */}
        {userLibrary.length > 0 ? (
          <>
            <div className="av-grid">
              {userLibrary.map((game) => (
                <Link key={game.id} href={`/detalle/${game.id}`} className="card">
                  <div className="cover">
                    <GameCover gameId={game.id} />
                    <div className="label">{game.category}</div>
                  </div>
                  <div className="meta">
                    <div className="title">{game.name}</div>
                    <div className="desc">{game.description}</div>
                    <div className="row">
                      <div className="score-badge">
                        <span>RATING</span>
                        <b>{game.rating}</b>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Stats */}
            <div
              style={{
                maxWidth: "1200px",
                margin: "80px auto",
                padding: "0 32px",
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "32px",
              }}
            >
              <div style={{ textAlign: "center", padding: "20px", borderLeft: "1px solid var(--line)" }}>
                <div className="stat-n neon-yellow">{userLibrary.length}</div>
                <div className="stat-u pixel">JUEGOS</div>
              </div>
              <div style={{ textAlign: "center", padding: "20px", borderLeft: "1px solid var(--line)" }}>
                <div className="stat-n neon-yellow">{avgRating}</div>
                <div className="stat-u pixel">RATING PROMEDIO</div>
              </div>
              <div style={{ textAlign: "center", padding: "20px", borderLeft: "1px solid var(--line)" }}>
                <div className="stat-n neon-cyan">0h</div>
                <div className="stat-u pixel">TIEMPO TOTAL</div>
              </div>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div className="neon-magenta pixel" style={{ fontSize: "16px", marginBottom: "12px" }}>
              TU BIBLIOTECA ESTÁ VACÍA
            </div>
            <p style={{ color: "var(--ink-dim)", marginBottom: "20px" }}>
              Ve a la sala de juegos para agregar juegos a tu colección
            </p>
            <Link href="/sala" className="btn lg">
              EXPLORAR SALA
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
