import { eventSubjectDelete } from "@/actions/db/delete/eventSubjectDelete";

export async function POST(request) {
  const body = await request.json();

  try {
    const data = await eventSubjectDelete(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
