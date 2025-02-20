import { subjectById } from "@/actions/db/get/subjectById";

export async function GET(request) {
  const id = request?.nextUrl?.searchParams.get("id");

  try {
    const data = await subjectById(id);


    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
