import { connectCall } from "../connection";

export const eventById = async (id) => {
  const db = await connectCall();

  try {
    const [result, fields] = await db.query(
      `select * from events where event_id = ?;`,
      [id]
    );

    await db.end();

    return result[0];
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
