import { connectCall } from "../connection";

export const favoriteDeleteUserSubject = async (id) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }

  try {
    const [result, fields] = await db.query(
      `CALL favorite_delete_user_subject(?,?);`,
      [1, id]
    );

    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
