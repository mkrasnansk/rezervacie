

import { favoriteInsertUserSubject } from "@/actions/db/insert/favoriteInsertUserSubject";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await favoriteInsertUserSubject(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
