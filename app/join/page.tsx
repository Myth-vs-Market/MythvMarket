import { redirect } from "next/navigation";

// /join is the link for bios and posts. It keeps the UTM tags and jumps to the form.
export default async function Join({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(sp)) {
    if (typeof v === "string") qs.set(k, v);
  }
  const q = qs.toString();
  redirect(`/${q ? `?${q}` : ""}#signup`);
}
