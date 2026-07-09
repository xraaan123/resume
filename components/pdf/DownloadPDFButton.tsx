"use client";

import { useEffect, useState } from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import type { Resume } from "@/lib/types";
import ResumePDF from "@/components/pdf/ResumePDF";

const buttonClass =
  "no-print inline-flex items-center gap-2 rounded-sm border border-ink/20 px-4 py-2 text-xs font-medium uppercase tracking-widest text-ink/80 transition-colors hover:border-accent hover:text-accent";

function slugify(name: string) {
  return name.trim().toLowerCase().replace(/\s+/g, "-");
}

export default function DownloadPDFButton({ data }: { data: Resume }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <span className={buttonClass}>Download PDF</span>;
  }

  const fileName = `${slugify(data.profile?.name ?? "resume")}-resume.pdf`;

  return (
    <PDFDownloadLink
      document={<ResumePDF data={data} />}
      fileName={fileName}
      className={buttonClass}
    >
      {({ loading }) => (loading ? "Preparing…" : "Download PDF")}
    </PDFDownloadLink>
  );
}
