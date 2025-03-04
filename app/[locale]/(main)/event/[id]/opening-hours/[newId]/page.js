import { ResetEventCallendar } from "@/components/calendar/ResetEventCallendar";

const page = async ({ params }) => {
  const data = await params;
  return (
    <div>
      <ResetEventCallendar newId={data.newId} />
    </div>
  );
};
export default page;
