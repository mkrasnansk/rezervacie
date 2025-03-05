import { eventOpenHoursInsert } from "@/actions/db/insert/eventOpenHoursInsert";

export async function POST(request) {
  const body = await request.json();

  try {
    const data = await eventOpenHoursInsert(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
