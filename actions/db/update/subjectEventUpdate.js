import { connectCall } from "../connection";

export const subjectEventUpdate = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { eventId, id, name, description, performer, available } = data;
  const start = !!data.start_time ? data.start_time : null;
  const capacity = !!data.capacity ? data.capacity : null;
  const props = [
    eventId,
    id,
    name,
    description,
    start,
    capacity,
    performer,
    available,
  ];

  try {
    const [result, fields] = await db.query(
      `CALL event_update(?)
        `,
      [props]
    );

    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
