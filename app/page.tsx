import Hero from "@/components/home/Hero";
import BookingSearch from "@/components/home/BookingSearch";
import FeaturedExperiences from "@/components/home/FeaturedExperiences";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutPreview from "@/components/home/AboutPreview";
import Destinations from "@/components/home/Destinations";
import GalleryPreview from "@/components/home/GalleryPreview";
import FinalCTA from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <> <section className="bg-white">
      <Hero />
      <section className=" pt-7">
        <BookingSearch />
      </section>

      <section className=" pb-10 pt-10 px-10 lg:px-12">
        <FeaturedExperiences />
      </section>

      <section className="mb-10">
        <WhyChooseUs />
      </section>

      <section className="mb-10">
        <AboutPreview />
      </section>

      <FinalCTA />
      <Destinations />
      <GalleryPreview />
      </section>
    </>
  );
}
