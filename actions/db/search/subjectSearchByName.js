import { connectCall } from "../connection";

export const subjectSearchByName = async ({ search = "" }) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const [result, fields] = await db.query(
      `CALL subjects_search_by_name(?)
        `,
      [search]
    );

    await db.end();

    return result[0];
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
