import { connectCall } from "../connection";

export const daysEventCallendarUpdate = async (data) => {
  const db = await connectCall();
  if (!db) {
    return { message: "Error", status: 500 };
  }
  try {
    const eventId = data.eventId;
    const time_interval = !!data.time_interval ? data.time_interval : null;

    const daysOfWeek = [1, 2, 3, 4, 5, 6, 7];
    const openCloseTimes = daysOfWeek.map((day) => {
      const open = data[`${day}_open`] || null;
      const close = data[`${day}_close`] || null;
      const isOpen = open && close ? 1 : 0;
      return [isOpen, open, close];
    });
    const props = [eventId, time_interval, ...openCloseTimes.flat()];

    const [result, fields] = await db.query(
      `CALL event_update_opening_hours(
        ?, ?,
        ?, ?, ?, 
        ?, ?, ?,  
        ?, ?, ?,  
        ?, ?, ?,  
        ?, ?, ?,  
        ?, ?, ?,  
        ?, ?, ?   
    );`,

      props
    );
    await db.end();

    return { status: 200, message: "Success" };
  } catch (error) {
    await db.end();

    return { message: "Error", status: 500 };
  }
};
