import { favoriteInsertUserEvent } from "@/actions/db/insert/favoriteInsertUserEvent";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await favoriteInsertUserEvent(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
