import { EventsForSubject } from "@/components/events/EventsForSubject";

export default async function page({ params }) {
  const { id } = await params;

  
  console.log("id", id);

  return <EventsForSubject id={id} />;
}
