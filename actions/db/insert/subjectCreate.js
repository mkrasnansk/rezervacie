import { connectCall } from "../connection";

export const subjectCreate = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { name, bio, address, logo, email } = data;
  const search = [name, bio, address, logo, 1, email];

  try {
    const [result, fields] = await db.query(
      `CALL subject_insert(?)
        `,
      [search]
    );

    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
