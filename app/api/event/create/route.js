import { eventInsert } from "@/actions/db/insert/eventInsert";
import { eventServicesInsert } from "@/actions/db/insert/eventServicesInsert";

export async function POST(request) {
  const body = await request.json();


  const bodyServicesKeys = Object.keys(body).filter((key) =>
    key.includes("service")
  );

  const bodyServices = bodyServicesKeys
    .filter((key) => !key.includes("duration"))
    .map((key) => {
      return {
        name: body[key],
        duration: body[`${key}-duration`],
      };
    });
  try {
    const data = await eventInsert(body);
    const dataServices = await eventServicesInsert({
      bodyServices,
      eventId: data.id,
    });

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
