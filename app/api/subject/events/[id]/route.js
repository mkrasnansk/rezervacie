import { subjectEventsById } from "@/actions/db/get/subjectEventsById";

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const data = await subjectEventsById(id);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
