import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LiveAttackSimulation from "./pages/LiveAttackSimulation";
import "./index.css";

const rootEl = document.getElementById("live-attack-simulation-root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <LiveAttackSimulation />
    </StrictMode>
  );
}
