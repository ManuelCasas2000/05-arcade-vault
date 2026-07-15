import Link from "next/link";

export default function AuthPage() {
  return (
    <div className="av-auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="mark"></div>
          <h2>ARCADE VAULT</h2>
        </div>

        <div className="auth-tabs">
          <button className="on">INICIAR SESIÓN</button>
          <button>CREAR CUENTA</button>
        </div>

        <div className="field">
          <label>CORREO ELECTRÓNICO</label>
          <input type="email" placeholder="jugador@vault.gg" disabled />
        </div>

        <div className="field">
          <label>CONTRASEÑA</label>
          <input type="password" placeholder="••••••••" disabled />
        </div>

        <div className="field" style={{ display: "flex", flexDirection: "row", alignItems: "center" }}>
          <input type="checkbox" id="remember" disabled style={{ marginRight: "8px", width: "auto" }} />
          <label htmlFor="remember" style={{ margin: 0, fontSize: "11px" }}>
            Recuérdame en este dispositivo
          </label>
        </div>

        <button className="btn xl pulse" style={{ width: "100%", marginTop: "16px" }} disabled>
          ▶ INICIAR SESIÓN
        </button>

        <div className="auth-divider"></div>

        <div style={{ textAlign: "center", fontSize: "11px", color: "var(--ink-dim)", marginBottom: "12px" }}>
          ¿No tienes cuenta? <Link href="/" style={{ color: "var(--cyan)" }}>Crear una aquí</Link>
        </div>

        <div style={{ padding: "12px", background: "rgba(0,245,255,0.05)", border: "1px solid var(--line)", borderRadius: "4px", fontSize: "10px", color: "var(--ink-faint)", textAlign: "center" }}>
          📝 Pantalla placeholder. Autenticación en desarrollo.
        </div>
      </div>
    </div>
  );
}
