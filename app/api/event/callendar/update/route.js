import { daysEventCallendarUpdate } from "@/actions/db/update/daysEventCallendarUpdate";

export async function POST(request) {
  const body = await request.json();

  console.log(body, "body");

  try {
    const data = await daysEventCallendarUpdate(body);
    console.log(data, "data");

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
