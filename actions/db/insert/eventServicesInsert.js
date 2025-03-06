import { connectCall } from "../connection";

export const eventServicesInsert = async ({ eventId, bodyServices }) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {

    const props = [eventId, JSON.stringify(bodyServices)];

    const [result, fields] = await db.query(`CALL event_upsert_services(?);`, [
      props,
    ]);

    await db.end();

    return {
      status: 200,
      message: "Success",
    };
  } catch (error) {
    console.log(error);
    await db.end();

    return { message: "Error", status: 500 };
  }
};
