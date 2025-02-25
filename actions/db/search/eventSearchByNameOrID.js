import { connectCall } from "../connection";

export const eventSearchByNameOrID = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { id, search } = data;
  const props = [id, search];

  try {
    const [result, fields] = await db.query(`CALL events_search(?);`, [props]);

    await db.end();

    return result[0];
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
