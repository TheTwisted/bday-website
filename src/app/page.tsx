import { Backdrop } from "@/components/backdrop";
import { DetailsSection } from "@/components/details-section";
import { Hero } from "@/components/hero";
import { SectionSnap } from "@/components/section-snap";

export default function Home() {
  return (
    <>
      <SectionSnap />
      <Backdrop />
      <Hero />
      <DetailsSection />
    </>
  );
}
