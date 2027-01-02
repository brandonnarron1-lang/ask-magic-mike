import type { Metadata } from "next";
import { BlackDiamondShell } from "./components/black-diamond/BlackDiamondShell";
import { HomepageStructuredData } from "./components/seo/HomepageStructuredData";
import { publicPageMetadata } from "./lib/publicMetadata";

export const metadata: Metadata = publicPageMetadata({
  title: "Wilson, NC Real Estate Advice | Ask Magic Mike",
  description: "Ask Mike Eatmon of Our Town Properties about your next move in Wilson, NC. Request a home value review, compare selling options or ask about a property.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HomepageStructuredData />
      <BlackDiamondShell />
    </>
  );
}
