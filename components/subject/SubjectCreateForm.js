"use client";
import { Button } from "@/components/button";
import { Divider } from "@/components/divider";
import { Heading, Subheading } from "@/components/heading";
import { Input } from "@/components/input";
import { Text } from "@/components/text";
import { Textarea } from "@/components/textarea";
import { cn } from "@/utils/utils";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Upload } from "../Upload";

export const SubjectCreateForm = () => {
  const router = useRouter();
  const [errorState, setErrorState] = useState("");
  const [logo, setLogo] = useState(null);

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
    fetch(`/api/subject/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({...formData, logo}),
    });
    console.log(formData);
    router.push("/");
  };
  return (
    <div>
      <form
        method="post"
        onSubmit={handleSubmit}
        className="mx-auto max-w-4xl "
      >
        <Heading>Create new subject</Heading>
        <Divider className="my-10 mt-6" />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Organization Name</Subheading>
            <Text>This will be displayed on your public profile.</Text>
          </div>
          <div>
            <Input aria-label="Organization Name" name="name" />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Organization Bio</Subheading>
            <Text>
              This will be displayed on your public profile. Maximum 240
              characters.
            </Text>
          </div>
          <div>
            <Textarea aria-label="Organization Bio" name="bio" />
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div className="space-y-1">
            <Subheading>Organization Email</Subheading>
            <Text>This is how customers can contact you for support.</Text>
          </div>
          <div className="space-y-4">
            <Input
              type="email"
              aria-label="Organization Email"
              name="email"
              placeholder="info@example.com"
              className=""
            />
            {/* <CheckboxField>
              <Checkbox name="email_is_public" defaultChecked />
              <Label>Show email on public profile</Label>
            </CheckboxField> */}
          </div>
        </section>

        <Divider className="my-10" soft />

        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <div className="space-y-1">
            <Subheading>Address</Subheading>
            <Text>This is where your organization is registered.</Text>
          </div>
          <div>
            <Input className="w-[400px]" aria-label="Address" name="address" />
          </div>
        </section>

        <Divider className="my-10" soft />
        <section className="grid gap-x-8 gap-y-6 sm:grid-cols-2 w-full">
          <div className="space-y-1">
            <Subheading>Upload image</Subheading>
            <Text>Upload an image for your organization profile.</Text>
          </div>
          <div className="">
            <Upload setId={(e) => setLogo(e)} />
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
          <Button type="submit">Create subject</Button>
        </div>
      </form>
    </div>
  );
};
