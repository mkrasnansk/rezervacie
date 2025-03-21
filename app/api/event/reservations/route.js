import { getReservationsEventByDay } from "@/actions/db/get/reservationsEventByDay";

export async function GET(request) {
  const event = request?.nextUrl?.searchParams.get("event");
  const date = request?.nextUrl?.searchParams.get("date");

  try {
    const data = await getReservationsEventByDay({ event: event, date: date });
    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
