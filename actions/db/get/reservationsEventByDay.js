"use server";
//CALL sp_get_reservations_by_event_and_date(10, '2025-10-20');

import { connectCall } from "../connection";

export const getReservationsEventByDay = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "CONNECTION", status: 500 };
  }
  console.log(data, "data from db");
  const params = [data.event, data.date];
  try {
    const [result, fields] = await db.query(
      `call reservations_get_by_event_and_date(?);`,

      [params]
    );

    await db.end();

    return result[0];
  } catch (error) {
    await db.end();
    console.log(error);

    return { message: "Error", status: 500 };
  }
};
