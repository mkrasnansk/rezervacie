import { subjectById } from "@/actions/db/get/subjectById";
import { EventsForSubject } from "@/components/events/EventsForSubject";

export default async function page({ params }) {
  const { id } = await params;
  const subject = await subjectById(id);

  if (!subject) {
    return <div>Subject not found</div>;
  }

  return <EventsForSubject id={id} subject={subject} />;
}
