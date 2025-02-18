import { subjectSearchByName } from "@/actions/db/search/subjectSearchByName";

export async function POST(request) {
  const body = await request.json();
  try {
    const data = await subjectSearchByName(body);
    console.log(data);

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
