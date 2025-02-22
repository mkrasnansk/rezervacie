import { connectCall } from "../connection";

export const eventInsert = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  const { id, name, description, start_time, capacity, performer, available } =
    data;
  const props = [
    id,
    name,
    description,
    start_time,
    capacity,
    performer,
    available,
  ];

  try {
    const [result, fields] = await db.query(
      `CALL event_insert(?)
        `,
      [props]
    );

    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
