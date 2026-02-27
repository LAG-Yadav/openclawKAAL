import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderTaskBoard(state: AppViewState) {
  const columns = [
    { id: "ideas", title: "Ideas", tasks: [] },
    { id: "queued", title: "Queued", tasks: [] },
    { id: "in-progress", title: "In Progress", tasks: [] },
    { id: "review", title: "Review", tasks: [] },
    { id: "done", title: "Done", tasks: [] },
  ];

  return html`
    <div class="task-board">
      <div class="board-header">
        <button class="btn btn--primary">${icons.plus} New Task</button>
      </div>
      <div class="board-columns">
        ${columns.map(
          (col) => html`
            <div class="board-column glass-panel">
              <div class="column-header">
                <h3>${col.title}</h3>
                <span class="count-badge">${col.tasks.length}</span>
              </div>
              <div class="column-content">
                ${col.tasks.length === 0
                  ? html`<div class="empty-column">No tasks</div>`
                  : html`<div class="task-list">
                      <!-- Tasks will go here -->
                    </div>`}
              </div>
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
