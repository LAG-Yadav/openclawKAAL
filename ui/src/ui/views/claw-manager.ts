import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderClawManager(state: AppViewState) {
  const claws = [
    {
      id: "claw-alpha",
      name: "Claw Alpha",
      status: "connected",
      type: "WebSocket",
      agents: 3,
      latency: "12ms",
    },
    {
      id: "claw-beta",
      name: "Claw Beta",
      status: "disconnected",
      type: "REST API",
      agents: 5,
      latency: "-",
    },
  ];

  return html`
    <div class="claw-manager">
      <div class="claw-header">
        <button class="btn btn--primary">${icons.plus} Connect Claw</button>
      </div>
      <div class="claw-grid">
        ${claws.map(
          (claw) => html`
            <div class="claw-card glass-panel">
              <div class="claw-card-header">
                <div class="claw-icon">${icons.cpu}</div>
                <div class="claw-info">
                  <h3>${claw.name}</h3>
                  <span class="claw-type badge">${claw.type}</span>
                </div>
                <div class="claw-status">
                  <span class="status-dot ${claw.status === "connected" ? "ok" : "error"}"></span>
                </div>
              </div>
              <div class="claw-stats">
                <div class="stat">
                  <span class="label">Agents</span>
                  <span class="value">${claw.agents}</span>
                </div>
                <div class="stat">
                  <span class="label">Latency</span>
                  <span class="value">${claw.latency}</span>
                </div>
              </div>
              <div class="claw-actions">
                <button class="btn btn--sm btn--secondary">Manage</button>
                <button class="btn btn--sm btn--danger">Disconnect</button>
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
