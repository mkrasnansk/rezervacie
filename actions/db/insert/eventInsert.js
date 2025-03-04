import { connectCall } from "../connection";

export const eventInsert = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const { id, name, description, performer, available } = data;
    const start = !!data.start_time ? data.start_time : null;
    const capacity = !!data.capacity ? data.capacity : null;
    const props = [
      id,
      name,
      description,
      start,
      capacity,
      performer,
      available,
    ];
    console.log(props);

    const [result, fields] = await db.query(
      `CALL event_insert(?)
        `,
      [props]
    );

    await db.end();
    console.log("-------------------------");

    console.log( result[0][0].inserted_event_id);
    console.log("-------------------------");

    return { status: 200, message: "Success", id: result[0][0].inserted_event_id };
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
