import { html, nothing } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderDashboard(state: AppViewState) {
  // Mock data for now, replace with real data later
  const stats = [
    { icon: icons.layers, label: "Total Tasks", value: "0" },
    { icon: icons.check, label: "Completed", value: "0" },
    { icon: icons.users, label: "Active Agents", value: "0" },
    { icon: icons.brain, label: "Memories", value: "0" },
    { icon: icons.fileText, label: "Content Items", value: "0" },
    { icon: icons.calendar, label: "Scheduled", value: "0" },
  ];

  const recentTasks = []; // state.recentTasks ?? []
  const activeAgents = []; // state.activeAgents ?? []
  const connectedClaws = []; // state.connectedClaws ?? []

  const showEmptyState = connectedClaws.length === 0;

  return html`
    <div class="dashboard-container">
      ${showEmptyState
        ? html`
            <div class="glass-panel empty-state">
              <div class="empty-state-icon">${icons.cpu}</div>
              <h2>Welcome to Clawbot Mission Control</h2>
              <p>Connect your first Claw Bot to get started.</p>
              <button class="btn btn--primary" @click=${() => state.setTab("wizard" as any)}>
                ${icons.plus} Connect Claw Bot
              </button>
            </div>
          `
        : html`
            <div class="stats-grid">
              ${stats.map(
                (stat) => html`
                  <div class="glass-card stat-card">
                    <div class="stat-icon">${stat.icon}</div>
                    <div class="stat-info">
                      <div class="stat-value text-gradient">${stat.value}</div>
                      <div class="stat-label">${stat.label}</div>
                    </div>
                  </div>
                `,
              )}
            </div>

            <div class="dashboard-grid">
              <div class="glass-panel recent-tasks">
                <h3>Recent Tasks</h3>
                ${recentTasks.length === 0
                  ? html`<div class="empty-list">No recent tasks</div>`
                  : html`<ul>
                      ${recentTasks.map(
                        (task: any) => html`
                          <li>
                            <span class="task-status">${task.status}</span>
                            <span class="task-title">${task.title}</span>
                          </li>
                        `,
                      )}
                    </ul>`}
              </div>

              <div class="glass-panel active-agents">
                <h3>Active Agents</h3>
                ${activeAgents.length === 0
                  ? html`<div class="empty-list">No active agents</div>`
                  : html`<ul>
                      ${activeAgents.map(
                        (agent: any) => html`
                          <li>
                            <span class="agent-name">${agent.name}</span>
                            <span class="agent-status">${agent.status}</span>
                          </li>
                        `,
                      )}
                    </ul>`}
              </div>

              <div class="glass-panel connected-claws">
                <h3>Connected Claws</h3>
                ${connectedClaws.length === 0
                  ? html`<div class="empty-list">No connected claws</div>`
                  : html`<ul>
                      ${connectedClaws.map(
                        (claw: any) => html`
                          <li>
                            <span class="claw-name">${claw.name}</span>
                            <span class="claw-status">${claw.status}</span>
                          </li>
                        `,
                      )}
                    </ul>`}
              </div>
            </div>
          `}
    </div>
  `;
}
