import { connectCall } from "../connection";

export const subjectEventUpdate = async (data) => {
  const db = await connectCall();
  const {
    eventId,
    id,
    name,
    description,
    start_time,
    capacity,
    performer,
    available,
  } = data;
  const props = [
    eventId,
    id,
    name,
    description,
    start_time,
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
