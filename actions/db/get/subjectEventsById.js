import { connectCall } from "../connection";

export const subjectEventsById = async (id) => {
  const db = await connectCall();
  if (!db) return;

  try {
    const [result, fields] = await db.query(
      `select * from events where subject_id = ?;`,
      [id]
    );

    await db.end();

    return result;
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
