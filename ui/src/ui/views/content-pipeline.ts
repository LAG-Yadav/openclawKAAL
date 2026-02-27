import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderContentPipeline(state: AppViewState) {
  const stages = [
    { id: "ideas", title: "Ideas", icon: icons.lightbulb },
    { id: "research", title: "Research", icon: icons.search },
    { id: "outline", title: "Outline", icon: icons.fileText },
    { id: "script", title: "Script", icon: icons.file },
    { id: "assets", title: "Assets", icon: icons.image },
    { id: "editing", title: "Editing", icon: icons.scissors },
    { id: "scheduled", title: "Scheduled", icon: icons.calendarCheck },
    { id: "published", title: "Published", icon: icons.rocket },
  ];

  return html`
    <div class="content-pipeline">
      <div class="pipeline-header">
        <button class="btn btn--primary">${icons.plus} New Content</button>
      </div>
      <div class="pipeline-stages">
        ${stages.map(
          (stage) => html`
            <div class="pipeline-stage glass-panel">
              <div class="stage-header">
                <div class="stage-icon">${stage.icon}</div>
                <h3>${stage.title}</h3>
              </div>
              <div class="stage-content">
                <div class="empty-stage">Empty</div>
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
