import type { Resume } from "@/lib/types";
import Header from "@/components/sections/Header";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import DownloadPDFButton from "@/components/pdf/DownloadPDFButton";

export default function ResumeView({ data }: { data: Resume }) {
  return (
    <main className="animate-fade-in mx-auto w-full max-w-[1080px] px-6 py-16 sm:px-10">
      <div className="mb-6 flex justify-end">
        <DownloadPDFButton data={data} />
      </div>
      <Header profile={data.profile} />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[34fr_66fr]">
        <aside className="order-2 min-w-0 md:order-1">
          <Skills items={data.skills} />
          <Education items={data.education} />
          <Projects items={data.projects} />
        </aside>
        <div className="order-1 min-w-0 md:order-2">
          <Experience items={data.experience} />
        </div>
      </div>
    </main>
  );
}
