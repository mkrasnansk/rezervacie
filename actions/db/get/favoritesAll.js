import { connectCall } from "../connection";

export const favoritesAll = async () => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }

  try {
    const [result, fields] = await db.query(`call favorites_all_get_user(?);`, [1]);

    await db.end();

    return { subjects: result[0], events: result[1] };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
