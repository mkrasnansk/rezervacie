import { connectCall } from "../connection";

export const closeDayEventCallendar = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { eventId, day } = data;
  const props = [eventId, day];

  try {
    const [result, fields] = await db.query(
      `CALL event_close_day(?)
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
