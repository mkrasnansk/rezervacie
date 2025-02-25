import { eventSearchByNameOrID } from "@/actions/db/search/eventSearchByNameOrID";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await eventSearchByNameOrID(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
