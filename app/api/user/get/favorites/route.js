

import { favoritesAll } from "@/actions/db/get/favoritesAll";

export async function GET() {
  try {
    const data = await favoritesAll();

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
