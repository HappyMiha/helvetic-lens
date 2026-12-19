import { redirect } from "next/navigation";
import { todayDestination } from "@/lib/today-navigation";
import { Company } from "./company/company";
export { metadata } from "./company/page";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") query.set(key, value);
  }
  const target = todayDestination(query);
  if (target !== "/today") redirect(target);
  return <Company />;
}
