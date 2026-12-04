
import type { Metadata } from "next";
import { Suspense } from "react";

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

async function BookingContent({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <BookingForm
      initialExperience={params.experience ?? ""}
      initialDate={params.date ?? ""}
      initialPeople={params.people ?? "2"}
    />
  );
}

function BookingFallback() {
  return (
    <div className="mx-auto min-h-[500px] max-w-5xl animate-pulse rounded-3xl bg-white p-8">
      <div className="mb-8 h-5 w-40 rounded bg-gray-200" />
      <div className="mb-6 h-8 w-2/3 rounded bg-gray-200" />
      <div className="grid gap-4 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 rounded-2xl bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
}

export default function BookingPage({ searchParams }: PageProps) {
  return (
    <main className="min-h-screen bg-white text-white">
      <PageBanner
        breadcrumb={{ PT: "Reservas", EN: "Bookings" }}
        title={{
          PT: "Reserve a sua experiência",
          EN: "Book your experience",
        }}
      />

      <Suspense fallback={<BookingFallback />}>
        <BookingContent searchParams={searchParams} />
      </Suspense>

    </main>
  );
}
