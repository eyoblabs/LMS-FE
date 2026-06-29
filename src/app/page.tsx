import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WhyChooseUs } from "@/components/WhyChooseUs";


export default function Page() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyChooseUs />

      </main>
    </>
  );
}