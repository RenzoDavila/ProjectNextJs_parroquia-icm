"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error no controlado en la aplicación:", error);
  }, [error]);

  return (
    <html lang="es">
      <body>
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "2rem",
            background: "#f8fafc",
            color: "#1f2937",
            fontFamily: "Arial, sans-serif",
            textAlign: "center",
          }}
        >
          <div>
            <h1 style={{ fontSize: "1.75rem", marginBottom: "0.75rem" }}>
              Estamos teniendo problemas
            </h1>
            <p style={{ marginBottom: "1.5rem" }}>
              Ocurrió un error inesperado. Puedes intentar cargar la página de
              nuevo.
            </p>
            <button
              onClick={reset}
              style={{
                padding: "0.75rem 1.25rem",
                border: 0,
                borderRadius: "0.5rem",
                background: "#002f57",
                color: "white",
                cursor: "pointer",
              }}
            >
              Intentar nuevamente
            </button>
            <button
              onClick={() => window.location.assign("/")}
              style={{
                display: "inline-block",
                marginLeft: "0.75rem",
                color: "#002f57",
                border: 0,
                background: "transparent",
                cursor: "pointer",
              }}
            >
              Ir al inicio
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
