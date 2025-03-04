import { subjectEventsById } from "@/actions/db/get/subjectEventsById";

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const res = await subjectEventsById(id);
    if (res.length === 0) {
      return Response.json([]);
    }
    const data = res.map((event) => {
      if (!event.start_datetime) {
        event.openHours = true;
      }
      return event;
    });
    console.log(data);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
