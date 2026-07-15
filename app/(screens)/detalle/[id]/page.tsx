import Link from "next/link";
import { games } from "@/app/data";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetallePage({ params }: PageProps) {
  const { id } = await params;
  const game = games.find((g) => g.id === id);

  if (!game) {
    return (
      <div className="av-main" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <div style={{ textAlign: "center", padding: "40px 20px" }}>
          <div className="pixel" style={{ fontSize: "24px", color: "var(--magenta)", marginBottom: "12px" }}>
            JUEGO NO ENCONTRADO
          </div>
          <p style={{ color: "var(--ink-dim)", marginBottom: "20px" }}>El juego que buscas no existe.</p>
          <Link href="/sala" className="btn lg">
            ← VOLVER
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="av-main">
      <section style={{ maxWidth: "1320px", margin: "0 auto", padding: "32px 32px" }}>
        <Link href="/sala" style={{ color: "var(--cyan)", textDecoration: "underline", marginBottom: "32px", display: "inline-block" }}>
          ← Volver a la Sala
        </Link>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", marginBottom: "48px" }}>
          {/* Cover */}
          <div
            style={{
              backgroundColor: "var(--line)",
              border: "2px solid var(--cyan)",
              padding: "32px",
              textAlign: "center",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "400px",
              fontSize: "120px",
            }}
          >
            🎮
          </div>

          {/* Details */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <h1 className="pixel" style={{ fontSize: "28px", color: "var(--yellow)", marginBottom: "12px" }}>
                {game.name}
              </h1>

              <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                <div style={{ color: "var(--yellow)", fontSize: "14px" }}>⭐ {game.rating}</div>
                <div style={{ backgroundColor: "var(--line)", padding: "4px 12px", fontSize: "12px", color: "var(--ink-dim)" }}>
                  {game.category}
                </div>
              </div>

              <p style={{ color: "var(--ink)", lineHeight: "1.6", marginBottom: "24px" }}>
                {game.description}
              </p>

              <div style={{ marginBottom: "32px" }}>
                <div style={{ marginBottom: "12px" }}>
                  <p className="pixel" style={{ fontSize: "10px", color: "var(--ink-dim)" }}>
                    ID DEL JUEGO
                  </p>
                  <p style={{ fontFamily: "var(--mono)", color: "var(--cyan)" }}>{game.id}</p>
                </div>
                <div>
                  <p className="pixel" style={{ fontSize: "10px", color: "var(--ink-dim)" }}>
                    CATEGORÍA
                  </p>
                  <p style={{ color: "var(--ink)" }}>{game.category}</p>
                </div>
              </div>
            </div>

            <Link href="/reproductor" className="btn xl pulse" style={{ width: "100%", textAlign: "center" }}>
              ▶ JUGAR AHORA
            </Link>
          </div>
        </div>

        {/* How to Play */}
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: "32px" }}>
          <h2 className="pixel" style={{ fontSize: "16px", color: "var(--cyan)", marginBottom: "12px" }}>
            CÓMO JUGAR
          </h2>
          <p style={{ color: "var(--ink)", lineHeight: "1.6" }}>
            Controla tu personaje, esquiva obstáculos y recolecta puntos. Usa el teclado para moverte y disparar. Intenta alcanzar el máximo puntaje posible.
          </p>
        </div>
      </section>
    </div>
  );
}
