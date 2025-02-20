import { subjectSearchByName } from "@/actions/db/search/subjectSearchByName";

export async function GET() {
  try {
    const data = await subjectSearchByName({ search: "a" });

    return Response.json(data);
  } catch (error) {
    return Response.json({ status: 500 });
  }
}
