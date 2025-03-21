"use server";
import { connectCall } from "../connection";

export const reservationEventInsert = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "CONNECTION", status: 500 };
  }
  try {
    const {
      user_id,
      event_id,
      service_id,
      service_name,
      duration,
      reservation_datetime,
      status,
    } = data;

    const props = [
      user_id,
      event_id,
      service_id,
      service_name,
      duration,
      reservation_datetime,
      status,
    ];

    const [result, fields] = await db.query(
      `CALL reservation_event_insert(?);`,
      [props]
    );

    await db.end();

    return {
      status: 200,
      message: "Success",
      id: result[0][0].new_reservation_id,
    };
  } catch (error) {
    console.log(error.code);
    await db.end();

    return {
      message: error?.code === "ER_DUP_ENTRY" ? "DUPLICATE" : "Error",
      status: error?.code === "ER_DUP_ENTRY" ? 409 : 500,
    };
  }
};
