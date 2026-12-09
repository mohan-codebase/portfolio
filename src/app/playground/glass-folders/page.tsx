import type { Metadata } from "next";
import { notFound } from "next/navigation";

import GlassFolderCardsDemo from "@/components/glass-folder-cards-demo";

export const metadata: Metadata = {
  title: "Glass folders (playground)",
  robots: { index: false, follow: false },
};

/** A local-only preview of the glass folder component. Production builds answer with a 404. */
export default function GlassFoldersPlayground() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main id="main">
      <GlassFolderCardsDemo />
    </main>
  );
}
