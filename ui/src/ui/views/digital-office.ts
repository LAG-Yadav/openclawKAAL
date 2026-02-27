import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderDigitalOffice(state: AppViewState) {
  const activityTypes = [
    { id: "idle", label: "Idle", color: "gray" },
    { id: "thinking", label: "Thinking", color: "yellow" },
    { id: "building", label: "Building", color: "blue" },
    { id: "reviewing", label: "Reviewing", color: "purple" },
    { id: "blocked", label: "Blocked", color: "red" },
  ];

  const agents = []; // state.agentsList?.agents ?? []

  const showEmptyState = agents.length === 0;

  return html`
    <div class="digital-office">
      <div class="office-header glass-panel">
        <div class="activity-legend">
          ${activityTypes.map(
            (type) => html`
              <div class="legend-item">
                <span class="status-dot ${type.color}"></span>
                <span class="label">${type.label}</span>
              </div>
            `,
          )}
        </div>
        <div class="office-actions">
          <button class="btn btn--secondary">Connect Claw</button>
          <button class="btn btn--primary">${icons.plus} Deploy Agent</button>
        </div>
      </div>

      <div class="office-floor glass-panel">
        ${showEmptyState
          ? html`
              <div class="empty-state">
                <div class="empty-icon">${icons.users}</div>
                <h3>Office is Empty</h3>
                <p>Deploy agents to see them work here.</p>
              </div>
            `
          : html`
              <div class="workstations">
                <!-- Agent workstations will go here -->
              </div>
            `}
      </div>
    </div>
  `;
}
