import { eventOpenHoursInsert } from "@/actions/db/insert/eventOpenHoursInsert";
import { subjectEventUpdate } from "@/actions/db/update/subjectEventUpdate";

export async function POST(request) {
  const body = await request.json();

  try {
    const data = await subjectEventUpdate(body);
    const hoursData = await eventOpenHoursInsert(body);
    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
