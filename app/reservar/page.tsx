
import type { Metadata } from "next";

import PageBanner from "@/components/PageBanner";
import FinalCTA from "@/components/home/FinalCTA";
import BookingForm from "@/components/experiences/BookingForm";

export const metadata: Metadata = {
  title: "Reservar uma experiência | Trans Tour Green Monte",
  description:
    "Solicite a sua reserva para descobrir São Vicente, Santo Antão e outras experiências em Cabo Verde.",
};

interface PageProps {
  searchParams: Promise<{
    experience?: string;
    date?: string;
    people?: string;
  }>;
}

export default async function BookingPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <main className="min-h-screen bg-[#F5F7F2]">
      <PageBanner
        breadcrumb={{ PT: "Reservas", EN: "Bookings" }}
        title={{
          PT: "A sua próxima experiência começa aqui",
          EN: "Your next experience starts here",
        }}
        image="/images/fund2.jpg"
      />

      <BookingForm
        initialExperience={params.experience ?? ""}
        initialDate={params.date ?? ""}
        initialPeople={params.people ?? "2"}
      />

      <FinalCTA />
    </main>
  );
}
