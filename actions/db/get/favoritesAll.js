import { connectCall } from "../connection";

export const favoritesAll = async () => {
  const db = await connectCall();

  console.log("favoritesAll -----------------------");
  
  try {
    const [result, fields] = await db.query(`call favorites_all_get_user(?);`, [1]);
    console.log(result);

    await db.end();

    return { subjects: result[0], events: result[1] };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
