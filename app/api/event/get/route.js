import { eventById } from "@/actions/db/get/eventById";

export async function GET(request) {
  const id = request?.nextUrl?.searchParams.get("id");

  try {
    const data = await eventById(id);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
