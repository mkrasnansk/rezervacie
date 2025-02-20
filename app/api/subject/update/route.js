import { subjectUpdate } from "@/actions/db/update/subjectUpdate";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await subjectUpdate(body);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
