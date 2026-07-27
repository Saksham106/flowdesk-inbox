import type { CalendarEvent } from "@/lib/google"

export function filterImportantMeetingEvents(
  events: CalendarEvent[],
  calendarEmail: string,
): CalendarEvent[] {
  const ownerEmail = calendarEmail.trim().toLowerCase()

  return events
    .filter((event) =>
      event.attendees.some(
        (attendee) => attendee.trim().toLowerCase() !== ownerEmail,
      ),
    )
    .slice(0, 10)
}
