import { connectCall } from "../connection";

export const eventSubjectDelete = async (data) => {
  const db = await connectCall();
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
