import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderTeamStructure(state: AppViewState) {
  const roles = [
    { id: "developer", title: "Developer", icon: icons.fileCode },
    { id: "writer", title: "Writer", icon: icons.penLine }, // penTool
    { id: "designer", title: "Designer", icon: icons.image }, // palette -> image fallback
    { id: "researcher", title: "Researcher", icon: icons.search }, // microscope -> search
    { id: "operator", title: "Operator", icon: icons.rocket },
    { id: "growth", title: "Growth", icon: icons.barChart }, // trendingUp -> barChart
  ];

  const agents = []; // state.agentsList?.agents ?? []

  return html`
    <div class="team-structure">
      <div class="team-header">
        <button class="btn btn--primary">${icons.plus} New Agent</button>
      </div>
      <div class="team-grid">
        ${roles.map(
          (role) => html`
            <div class="role-column glass-panel">
              <div class="role-header">
                <div class="role-icon">${role.icon}</div>
                <h3>${role.title}</h3>
              </div>
              <div class="role-agents">
                ${agents.filter((a: any) => a.role === role.id).length === 0
                  ? html`<div class="empty-role">No agents</div>`
                  : html`<div class="agent-list"></div>`}
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
