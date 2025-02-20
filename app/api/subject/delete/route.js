import { subjectDelete } from "@/actions/db/delete/subjectDelete";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await subjectDelete(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
