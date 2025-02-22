import { eventById } from "@/actions/db/get/eventById";
import { EventDetail } from "@/components/events/EventDetail";

export default async function page({ params }) {
  const { id } = await params;
  const event = await eventById(id);
  return <EventDetail event={event} />;
}
