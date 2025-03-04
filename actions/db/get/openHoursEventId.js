import { connectCall } from "../connection";

export const openHoursEventId = async (id) => {
  const db = await connectCall();

  try {
    const [result, fields] = await db.query(
      `select * from event_opening_hours o where o.event_id = ?;`,

      [id]
    );

    await db.end();
    console.log(result);

    return result[0];
  } catch (error) {
    await db.end();
    console.log(error);

    return { message: "Error", status: 500 };
  }
};
