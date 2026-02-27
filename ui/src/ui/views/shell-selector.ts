import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderShellSelector(state: AppViewState) {
  const shells = [
    {
      id: "deep-space",
      name: "Deep Space",
      description: "Cosmic dark with indigo/cyan accents",
      preview: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
    },
    {
      id: "cyber-neon",
      name: "Cyber Neon",
      description: "Cyberpunk noir with hot pink/electric blue",
      preview: "linear-gradient(135deg, #000000 0%, #121212 100%)",
    },
    {
      id: "ocean-depths",
      name: "Ocean Depths",
      description: "Deep sea teal with aquamarine accents",
      preview: "linear-gradient(135deg, #001f3f 0%, #002b55 100%)",
    },
    {
      id: "ember-forge",
      name: "Ember Forge",
      description: "Volcanic warmth with amber/red accents",
      preview: "linear-gradient(135deg, #2b0a00 0%, #4a1500 100%)",
    },
  ];

  return html`
    <div class="shell-selector">
      <div class="shell-header">
        <h2>Shell Themes</h2>
        <p>Customize your Mission Control visual identity.</p>
      </div>
      <div class="shell-grid">
        ${shells.map(
          (shell) => html`
            <div
              class="shell-card glass-card ${state.settings.themeMode === shell.id ? "active" : ""}"
              @click=${() => {
                // Mock theme switching logic - in real app, update state.settings.themeMode and apply class
                console.log(`Switching to theme: ${shell.id}`);
                document.body.className = `theme-${shell.id}`; // Simple switch for demo
              }}
            >
              <div class="shell-preview" style="background: ${shell.preview}"></div>
              <div class="shell-info">
                <h3>${shell.name}</h3>
                <p>${shell.description}</p>
              </div>
              ${state.settings.themeMode === shell.id
                ? html`<div class="active-badge">${icons.check}</div>`
                : ""}
            </div>
          `,
        )}
      </div>
    </div>
  `;
}
