import { html } from "lit";
import { t } from "../../i18n/index.ts";
import { icons } from "../icons.ts";
import type { AppViewState } from "../app-view-state.ts";

export function renderCalendar(state: AppViewState) {
  // Mock calendar data
  const currentMonth = "February 2026";
  const days = Array.from({ length: 28 }, (_, i) => i + 1);
  const events = [
    { id: 1, day: 27, title: "Release v1.4.0", type: "publish" },
    { id: 2, day: 28, title: "Team Sync", type: "task" },
  ];

  return html`
    <div class="calendar-view">
      <div class="calendar-sidebar glass-panel">
        <h3>Upcoming Events</h3>
        <div class="event-list">
          ${events.map(
            (event) => html`
              <div class="event-item">
                <div class="event-date">Feb ${event.day}</div>
                <div class="event-details">
                  <div class="event-title">${event.title}</div>
                  <div class="event-type badge badge--${event.type}">${event.type}</div>
                </div>
              </div>
            `,
          )}
        </div>
      </div>
      <div class="calendar-main glass-panel">
        <div class="calendar-header">
          <button class="btn btn--icon">${icons.arrowDown}</button> <!-- Should be left/right -->
          <h2>${currentMonth}</h2>
          <button class="btn btn--icon">${icons.arrowDown}</button>
          <div class="spacer"></div>
          <button class="btn btn--primary">${icons.plus} New Event</button>
        </div>
        <div class="calendar-grid">
          <div class="weekday">Sun</div>
          <div class="weekday">Mon</div>
          <div class="weekday">Tue</div>
          <div class="weekday">Wed</div>
          <div class="weekday">Thu</div>
          <div class="weekday">Fri</div>
          <div class="weekday">Sat</div>
          ${days.map((day) => {
            const dayEvents = events.filter((e) => e.day === day);
            return html`
              <div class="calendar-day ${day === 27 ? "today" : ""}">
                <div class="day-number">${day}</div>
                <div class="day-events">
                  ${dayEvents.map(
                    (event) => html`
                      <div class="calendar-event event-${event.type}">${event.title}</div>
                    `,
                  )}
                </div>
              </div>
            `;
          })}
        </div>
      </div>
    </div>
  `;
}
