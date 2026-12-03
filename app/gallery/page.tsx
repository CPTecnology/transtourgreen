import type { Metadata } from "next";
import GalleryPageContent from "@/components/GalleryPageContent";
import { getGalleryImages } from "@/lib/cloudinary";

export const metadata: Metadata = {
  title: "Galeria | Trans Tour Green Monte",
  description:
    "Explore fotografias das paisagens, praias, montanhas e experiências da Trans Tour Green Monte em Cabo Verde.",
};

export default async function GalleryPage() {
  let images: string[] = [];

  try {
    images = await getGalleryImages();
  } catch (error) {
    console.error("Erro ao carregar galeria do Cloudinary:", error);
  }

  return <GalleryPageContent images={images} />;
}
