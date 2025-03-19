import { eventById } from "@/actions/db/get/eventById";
import { eventServicesById } from "@/actions/db/get/eventServicesById";
import { openHoursEventId } from "@/actions/db/get/openHoursEventId";
import { EventDetail } from "@/components/events/EventDetail";

export default async function page({ params }) {
  const { id, event } = await params;
  const eventData = await eventById(event);
  const eventOpenHoursData = await openHoursEventId(event);
  const eventServicesData = await eventServicesById(event);

  return (
    <EventDetail
      id={id}
      eventId={event}
      event={eventData}
      hours={eventOpenHoursData}
      services={eventServicesData.services.map((service) => {
        return { ...service, id: eventServicesData.id, eventId: event };
      })}
    />
  );
}
