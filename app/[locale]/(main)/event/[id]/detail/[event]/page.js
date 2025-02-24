import { eventById } from "@/actions/db/get/eventById";
import { EventDetail } from "@/components/events/EventDetail";

export default async function page({ params }) {
  const { id, event } = await params;
  const eventData = await eventById(event);
  return <EventDetail id={id} event={eventData} />;
}
