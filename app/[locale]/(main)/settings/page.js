import { Heading } from "@/components/heading";
import { FeaturesSettings } from "@/components/settings/FeaturesSettings";

const page = async () => {
  return (
    <div className="mx-auto max-w-4xl ">
      <Heading>Settings</Heading>
      <FeaturesSettings />
    </div>
  );
};
export default page;
