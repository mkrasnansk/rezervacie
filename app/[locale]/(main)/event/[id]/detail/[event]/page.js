import { eventById } from "@/actions/db/get/eventById";
import { openHoursEventId } from "@/actions/db/get/openHoursEventId";
import { EventDetail } from "@/components/events/EventDetail";

export default async function page({ params }) {
  const { id, event } = await params;
  const eventData = await eventById(event);
  const eventOpenHoursData = await openHoursEventId(event);

  console.log(eventOpenHoursData);

  return <EventDetail id={id} event={eventData} hours={eventOpenHoursData} />;
}
