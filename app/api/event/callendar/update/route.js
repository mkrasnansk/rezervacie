import { daysEventCallendarUpdate } from "@/actions/db/update/daysEventCallendarUpdate";

export async function POST(request) {
  const body = await request.json();

  try {
    const data = await daysEventCallendarUpdate(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
