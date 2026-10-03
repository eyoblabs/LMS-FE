import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ShortCourses } from "@/components/ShortCourse";
import { LongCourses } from "@/components/LongCourses";
import { Teachers } from "@/components/Teachers";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";
import { BeginJourney } from "@/components/BeginJourney";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FCFAF5] dark:bg-[#14180f]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />
        <ShortCourses />
        <LongCourses />
        <Teachers />
        <HowItWorks />
        <FAQ />
        <BeginJourney />
      </main>
      <Footer />
    </div>
  );
}