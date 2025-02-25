

import { favoriteDeleteUserEvent } from "@/actions/db/delete/favoriteDeleteUserEvent";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await favoriteDeleteUserEvent(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
