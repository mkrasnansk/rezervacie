import { connectCall } from "../connection";

export const eventSubjectDelete = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { id, eventId } = data;
  const props = [eventId, id];

  try {
    const [result, fields] = await db.query(
      `CALL event_delete(?)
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
