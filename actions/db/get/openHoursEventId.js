import { connectCall } from "../connection";

export const openHoursEventId = async (id) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }

  try {
    const [result, fields] = await db.query(
      `select * from event_opening_hours o where o.event_id = ?;`,

      [id]
    );

    await db.end();

    return result[0];
  } catch (error) {
    await db.end();
    console.log(error);

    return { message: "Error", status: 500 };
  }
};
