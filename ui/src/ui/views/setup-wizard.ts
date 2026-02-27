import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderSetupWizard(state: AppViewState) {
  const steps = [
    { id: "welcome", label: "Welcome" },
    { id: "protocol", label: "Protocol" },
    { id: "endpoint", label: "Endpoint" },
    { id: "test", label: "Test" },
    { id: "configure", label: "Configure" },
    { id: "summary", label: "Summary" },
  ];

  const currentStepIndex = 0; // state.wizardStep ?? 0

  return html`
    <div class="setup-wizard">
      <div class="wizard-progress glass-panel">
        ${steps.map(
          (step, index) => html`
            <div class="step-item ${index <= currentStepIndex ? "active" : ""}">
              <div class="step-circle">${index + 1}</div>
              <span class="step-label">${step.label}</span>
              ${index < steps.length - 1 ? html`<div class="step-line"></div>` : ""}
            </div>
          `,
        )}
      </div>

      <div class="wizard-content glass-panel">
        <div class="step-content">
          <div class="welcome-step">
            <div class="welcome-icon">${icons.rocket}</div>
            <h2>Welcome to Clawbot Mission Control</h2>
            <p>
              Let's get your command center set up. Connect your first Claw Bot to start
              orchestrating agents.
            </p>
            <div class="requirements">
              <h3>You will need:</h3>
              <ul>
                <li>${icons.check} A running Claw Bot instance</li>
                <li>${icons.check} Connection endpoint (host & port)</li>
                <li>${icons.check} Auth token (optional but recommended)</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="wizard-actions">
          <button class="btn btn--secondary" disabled>Back</button>
          <button class="btn btn--primary">Next ${icons.arrowDown}</button>
        </div>
      </div>
    </div>
  `;
}
