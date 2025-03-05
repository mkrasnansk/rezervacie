import { eventById } from "@/actions/db/get/eventById";
import { openHoursEventId } from "@/actions/db/get/openHoursEventId";
import { EventEdit } from "@/components/events/EventEdit";

export default async function page({ params }) {
  const { id, event } = await params;
  const eventData = await eventById(event);
  const eventOpenHoursData = await openHoursEventId(event);

  return (
    <EventEdit
      id={id}
      eventId={event}
      eventData={eventData}
      hours={eventOpenHoursData}
    />
  );
}
