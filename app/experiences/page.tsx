
import type { Metadata } from "next";

import BookingSearch from "@/components/home/BookingSearch";
import FeaturedExperiences from "@/components/home/FeaturedExperiences";
import FinalCTA from "@/components/home/FinalCTA";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = {
  title: "Experiências | Trans Tour Green Monte",
  description:
    "Descubra experiências inesquecíveis em São Vicente e Santo Antão. Explore Cabo Verde ao seu ritmo.",
};

export default function ExperiencesPage() {
  return (
    <main className="min-h-screen bg-[#F5F7F2]">

      {/* HERO */}
      <PageBanner
        breadcrumb={{ PT: "Experiências", EN: "Experiences" }}
        title={{
          PT: "Experiências feitas ao seu ritmo",
          EN: "Experiences at your own pace",
        }}
        image="/images/fund3.jpg"
      />

      {/* BOOKING SEARCH */}
      <div className="relative z-20 mx-auto -mt-10 w-full max-w-[1250px] px-5 sm:px-8">
        <BookingSearch />
      </div>

      {/* EXPERIENCE LIST */}
      <FeaturedExperiences />

      {/* FINAL CTA */}
      <FinalCTA />

    </main>
  );
}
