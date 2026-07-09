import { getResume } from "@/lib/data";
import ResumeView from "@/components/ResumeView";

export const revalidate = 60;

export default async function Page() {
  const data = await getResume();
  return <ResumeView data={data} />;
}
