import { connectCall } from "../connection";

export const eventServicesById = async (id) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }

  try {
    const [result, fields] = await db.query(
      `select * from event_services o where o.event_id = ?;`,

      [id]
    );

    await db.end();

    return result[0]?.services ?? [];
  } catch (error) {
    await db.end();
    console.log(error);

    return { message: "Error", status: 500 };
  }
};
