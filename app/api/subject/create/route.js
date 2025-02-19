import { subjectCreate } from "@/actions/db/insert/subjectCreate";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await subjectCreate(body);
    console.log(data);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
