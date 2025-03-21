import { EventDetailSus } from "@/components/sus/EventDetailSus";
import { Suspense } from "react";

export default async function page({ params }) {
  const { id, event } = await params;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <EventDetailSus id={id} event={event} />
    </Suspense>
  );
}
