import { eventOpenHoursInsert } from "@/actions/db/insert/eventOpenHoursInsert";

export async function POST(request) {
  const body = await request.json();

  console.log(body, "body");

  try {
    const data = await eventOpenHoursInsert(body);
    console.log(data, "data");

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
