
import { notFound } from "next/navigation";
import { experiences } from "@/data/experiences";
import ExperienceDetail from "@/components/experiences/ExperienceDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return experiences.map((experience) => ({
    slug: experience.slug,
  }));
}

export default async function ExperiencePage({ params }: PageProps) {
  const { slug } = await params;

  const experience = experiences.find(
    (item) => item.slug === slug
  );

  if (!experience) {
    notFound();
  }

  return <ExperienceDetail experience={experience} />;
}
