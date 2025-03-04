import { connectCall } from "../connection";

export const eventById = async (id) => {
  const db = await connectCall();

  try {
    const [result, fields] = await db.query(
      `select * from events e
       where e.event_id = ?;
       `,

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
