import { describe, expect, it } from "vitest"

import { filterImportantMeetingEvents } from "@/lib/important-meeting-events"
import type { CalendarEvent } from "@/lib/google"

function event(summary: string, attendees: string[]): CalendarEvent {
  return {
    id: summary,
    summary,
    start: new Date("2026-07-27T14:00:00Z"),
    end: new Date("2026-07-27T14:30:00Z"),
    attendees,
  }
}

describe("filterImportantMeetingEvents", () => {
  it("hides solo calendar items and keeps meetings with another attendee", () => {
    const events = [
      event("Gym", []),
      event("Focus time", ["owner@example.com"]),
      event("Client review", ["owner@example.com", "client@example.com"]),
    ]

    expect(filterImportantMeetingEvents(events, "owner@example.com")).toEqual([
      events[2],
    ])
  })

  it("limits the dashboard after removing personal events", () => {
    const personalEvents = Array.from({ length: 10 }, (_, index) =>
      event(`Personal ${index}`, []),
    )
    const importantEvents = Array.from({ length: 11 }, (_, index) =>
      event(`Meeting ${index}`, ["owner@example.com", `guest${index}@example.com`]),
    )

    expect(
      filterImportantMeetingEvents(
        [...personalEvents, ...importantEvents],
        "owner@example.com",
      ),
    ).toEqual(importantEvents.slice(0, 10))
  })
})
