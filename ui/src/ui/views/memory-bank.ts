import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderMemoryBank(state: AppViewState) {
  const categories = [
    { id: "preferences", title: "Preferences", icon: icons.settings },
    { id: "context", title: "Context", icon: icons.fileText }, // clipboardList
    { id: "learned", title: "Learned", icon: icons.brain },
    { id: "project", title: "Project", icon: icons.folder },
    { id: "decisions", title: "Decisions", icon: icons.check }, // scale replacement
    { id: "conversations", title: "Conversations", icon: icons.messageSquare },
  ];

  return html`
    <div class="memory-bank">
      <div class="memory-header glass-panel">
        <div class="search-bar">
          <span class="search-icon">${icons.search}</span>
          <input type="text" placeholder="Search memories..." />
        </div>
        <button class="btn btn--primary">${icons.plus} New Memory</button>
      </div>
      <div class="memory-grid">
        ${categories.map(
          (cat) => html`
            <div class="memory-category glass-card">
              <div class="category-header">
                <div class="category-icon">${cat.icon}</div>
                <h3>${cat.title}</h3>
              </div>
              <div class="category-count">0 items</div>
            </div>
          `,
        )}
      </div>
      <div class="memory-list glass-panel">
        <div class="empty-state">
          <div class="empty-icon">${icons.brain}</div>
          <h3>Memory Bank Empty</h3>
          <p>No memories stored yet.</p>
        </div>
      </div>
    </div>
  `;
}
