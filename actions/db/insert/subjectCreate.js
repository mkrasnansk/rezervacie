import { connectCall } from "../connection";

export const subjectCreate = async (data) => {
  const db = await connectCall();
  const { name, bio, address, logo, email } = data;
  const search = [name, bio, address, logo, 1, email];

  console.log(search, "search");

  try {
    const [result, fields] = await db.query(
      `CALL subject_insert(?)
        `,
      [search]
    );

    await db.end();
    console.log(result, "result");

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
