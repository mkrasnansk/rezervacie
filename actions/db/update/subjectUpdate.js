import { connectCall } from "../connection";

export const subjectUpdate = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { id, name, bio, address, logo, email } = data;
  const update = [
    id,
    name,
    bio,
    address,
    logo,
    !!data?.available ? 1 : 0,
    email,
  ];


  try {
    const [result, fields] = await db.query(
      `CALL subject_update(?)
        `,
      [update]
    );

    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
