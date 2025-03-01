import { eventInsert } from "@/actions/db/insert/eventInsert";

export async function POST(request) {
  const body = await request.json();

  try {
    const data = await eventInsert(body);
    console.log(data, "data");

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
