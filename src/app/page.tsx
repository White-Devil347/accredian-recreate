import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/sections/Hero";
import { TrackRecord } from "@/components/sections/TrackRecord";
import { Partnerships } from "@/components/sections/Partnerships";
import { Edge } from "@/components/sections/Edge";
import { DomainExpertise } from "@/components/sections/DomainExpertise";
import { CourseSegmentation } from "@/components/sections/CourseSegmentation";
import { WhoShouldJoin } from "@/components/sections/WhoShouldJoin";
import { CatFramework } from "@/components/sections/CatFramework";
import { DeliveryApproach } from "@/components/sections/DeliveryApproach";
import { Faq } from "@/components/sections/Faq";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCta } from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrackRecord />
        <Partnerships />
        <Edge />
        <DomainExpertise />
        <CourseSegmentation />
        <WhoShouldJoin />
        <CatFramework />
        <DeliveryApproach />
        <Faq />
        <Testimonials />
        <ContactCta />
      </main>
      <Footer />
    </>
  );
}
