

import { favoriteDeleteUserSubject } from "@/actions/db/delete/favoriteDeleteUserSubject";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await favoriteDeleteUserSubject(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
