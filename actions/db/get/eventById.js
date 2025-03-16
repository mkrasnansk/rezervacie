import { connectCall } from "../connection";

export const eventById = async (id) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }


  try {
    const [result, fields] = await db.query(
      `select * from events e
       where e.event_id = ?;
       `,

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
