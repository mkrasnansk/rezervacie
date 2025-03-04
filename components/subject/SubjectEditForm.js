"use client";
import { Button } from "@/components/button";
import { Divider } from "@/components/divider";
import { Heading, Subheading } from "@/components/heading";
import { Input } from "@/components/input";
import { Text } from "@/components/text";
import { Textarea } from "@/components/textarea";
import { handleSetSearchSubjects } from "@/store/features/search/subjectsSearchSlice";
import { cn, fetcher } from "@/utils/utils";
import { CldImage as CldImageDefault } from "next-cloudinary";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useSWR from "swr";
import { Checkbox, CheckboxField } from "../checkbox";
import { Label } from "../fieldset";
import { Upload } from "../Upload";
import { handleSetActiveEditId } from "@/store/features/subject/subjectsStateSlice";
import { DescriptionFormFieldSection } from "../DescriptionFormFieldSection";

export const SubjectEditForm = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [errorState, setErrorState] = useState("");
  const [logo, setLogo] = useState(null);
  const subjectId = useSelector((state) => state.subjectsState.activeEditId);
  const [isAvailable, setIsAvailable] = useState(false);
  const {
    data: storeData,
    error,
    isLoading,
    isValidating,
  } = useSWR(`/api/subject?id=${subjectId}`, fetcher, {
    revalidateIfStale: false,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.target);
    const formData = Object.fromEntries(data.entries());

    const requiredFields = ["name", "bio", "email", "address"];
    for (const field of requiredFields) {
      if (!formData[field]) {
        setErrorState(`Please fill out the ${field} field.`);
        return;
      } else {
        setErrorState("OK");
      }
    }
    const logoUpdate = !!logo ? logo : storeData.logo_path;

    fetch(`/api/subject/update`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...formData, id: subjectId, logo: logoUpdate }),
    }).then((res) => {
      if (res.status === 200) {
        fetch(`/api/search/subjects/firstLoad`)
          .then((res) => {
            return res.json();
          })
          .then((data) => {
            dispatch(handleSetSearchSubjects(data));
            // dispatch(handleSetActiveEditId(null));
            router.push("/");
          });
      }
    });
  };
  useEffect(() => {
    if (!storeData || isLoading) return;
    if (!subjectId) {
      router.push("/");
      return;
    }
    console.log(storeData.is_available);

    setIsAvailable(!!storeData.is_available);
  }, [storeData]);

  if (isLoading) return <div>Loading...</div>;
  if (isValidating) return <div>Loading...</div>;
  if (error) return <div>Error...</div>;

  return (
    <div>
      <form
        method="post"
        onSubmit={handleSubmit}
        className="mx-auto max-w-4xl "
      >
        <Heading>Edit subject</Heading>
        <Divider className="my-10 mt-6" />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Organization Name"
            description="This will be displayed on your public profile."
          />

          <div>
            <Input
              aria-label="Organization Name"
              name="name"
              defaultValue={storeData.name}
            />
          </div>
        </section>
        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Organization Bio"
            description="This will be displayed on your public profile. Maximum 240 characters."
          />
          <div>
            <Textarea
              aria-label="Organization Bio"
              name="bio"
              defaultValue={storeData.description}
            />
          </div>
        </section>
        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Organization Email"
            description="This is how customers can contact you for support."
          />
          <div className="space-y-4">
            <Input
              type="email"
              aria-label="Organization Email"
              name="email"
              placeholder="info@example.com"
              className=""
              defaultValue={storeData?.email}
            />
            {/* <CheckboxField>
              <Checkbox name="email_is_public" defaultChecked />
              <Label>Show email on public profile</Label>
            </CheckboxField> */}
          </div>
        </section>
        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <DescriptionFormFieldSection
            heading="Available"
            description="This section provides information about the availability of the subject."
          />
          <div className="space-y-4">
            <CheckboxField>
              <Checkbox
                className="text-white stroke-lime-300 fill-white"
                name="available"
                defaultChecked={!!storeData.is_available}
                onClick={() => setIsAvailable(!isAvailable)}
              />
              <Label>Available subject</Label>
            </CheckboxField>
          </div>
        </section>
        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <DescriptionFormFieldSection
            heading="Address"
            description="This is where your organization is registered."
          />
          <div>
            <Input
              className="w-[400px]"
              aria-label="Address"
              name="address"
              defaultValue={storeData?.address}
            />
          </div>
        </section>
        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <DescriptionFormFieldSection
            heading="Upload image"
            description="Upload an image for your organization profile."
          />
          <div className="flex items-center justify-between mr-4 mb-2">
            <Upload setId={(e) => setLogo(e)} />
            <div>
              {!!storeData.logo_path && (
                <CldImageDefault
                  src={storeData.logo_path} // Use this sample image or upload your own via the Media Explorer
                  width="100" // Transform the image: auto-crop to square aspect_ratio
                  height="100"
                  alt={storeData.logo_path}
                  className="aspect-3/2 rounded-lg shadow-sm"
                  crop={{
                    type: "auto",
                    source: true,
                  }}
                />
              )}
            </div>
          </div>
        </section>
        <Divider className="my-10" soft />
        {/* <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Currency</Subheading>
            <Text>The currency that your organization will be collecting.</Text>
          </div>
          <div>
            <Select aria-label="Currency" name="currency" defaultValue="cad">
              <option value="cad">CAD - Canadian Dollar</option>
              <option value="usd">USD - United States Dollar</option>
            </Select>
          </div>
        </section> */}
        <div className="flex justify-end gap-4 items-center">
          <span
            className={cn(
              errorState === "OK" ? "text-green-500" : "text-red-500"
            )}
          >
            {errorState}
          </span>{" "}
          <Button type="button" onClick={() => router.push("/")}>
            Close
          </Button>
          <Button type="submit">Update subject</Button>
        </div>
      </form>
    </div>
  );
};
//TODO - dokoncit edit form
