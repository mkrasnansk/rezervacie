import { subjectSearchByName } from "@/actions/db/search/subjectSearchByName";
import { ListSubjects } from "@/components/home/ListSubjects";
import { SearchSubject } from "@/components/home/SearchSubject";
import { Suspense } from "react";

export default async function Home() {
  const data = await await subjectSearchByName({ search: "a" });
  console.log(data);

  return (
    <div className="flex flex-col ">
      {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <ol className="list-inside list-decimal text-sm text-center sm:text-left font-[family-name:var(--font-geist-mono)]">
          <li className="mb-2">
            Get started by editing{" "}
            <code className="bg-black/[.05] dark:bg-white/[.06] px-1 py-0.5 rounded font-semibold">
              app/page.js
            </code>
            .
          </li>
          <li>Save and see your changes instantly.</li>
        </ol> */}

   
      <SearchSubject />
      <Suspense fallback={<div>Loading...</div>}>
        <ListSubjects firstLoadData={data} />
      </Suspense>
    </div>
  );
}
