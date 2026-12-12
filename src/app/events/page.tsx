import { redirect } from "next/navigation";

/* /events has no page of its own: it opens Upcoming Events. The full Past
   Events page lives at /events/past, which is where the navbar links. */
export default function EventsPage() {
  redirect("/events/upcoming");
}
