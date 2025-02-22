import { EventCreate } from "@/components/events/EventCreate";

export default async function page({ params }) {
  const { id } = await params;

  return <EventCreate id={id} />;
}
