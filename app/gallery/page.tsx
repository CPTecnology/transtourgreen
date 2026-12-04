import type { Metadata } from "next";
import GalleryPageContent from "@/components/GalleryPageContent";

export const metadata: Metadata = {
  title: "Galeria | Trans Tour Green Monte",
  description:
    "Explore fotografias das paisagens, praias, montanhas e experiências da Trans Tour Green Monte em Cabo Verde.",
};

const galleryImages = [
  "/images/1.jpeg",
  "/images/2.jpeg",
  "/images/3.jpeg",
  "/images/4.jpeg",
  "/images/5.jpeg",
  "/images/6.jpeg",
  "/images/7.jpeg",
  "/images/8.jpeg",
  "/images/9.jpeg",
  "/images/10.jpeg",
  "/images/11.jpeg",
  "/images/12.jpeg",
  "/images/13.jpeg",
  "/images/14.jpg",
  "/images/222.jpg",
  "/images/baia.jpg",
  "/images/banner.jpg",
  "/images/cesaria.jpg",
  "/images/cova.jpeg",
  "/images/fontainhas.jpeg",
  "/images/fund1.jpg",
  "/images/fund2.jpg",
  "/images/fund3.jpg",
  "/images/img1.jpg",
  "/images/img2.jpg",
  "/images/img3.jpg",
  "/images/monte.jpg",
  "/images/sao.jpeg",
  "/images/sao1.jpeg",
  "/images/sao3.jpeg",
  "/images/sinta1.jpg",
  "/images/sinta2.jpg",
  "/images/tart1.jpg",
  "/images/vale.jpg",
  "/images/experiences/1.jpg",
  "/images/hero/fund.jpg",
];

export default function GalleryPage() {
  return <GalleryPageContent images={galleryImages} />;
}
