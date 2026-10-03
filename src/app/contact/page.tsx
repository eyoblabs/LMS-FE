import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";



export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#faf8f2] dark:bg-[#14180f]">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center pt-32 pb-16 px-4 text-center">
        <h1 className="font-bricolage text-4xl md:text-5xl font-bold text-[#292907] leading-tight max-w-3xl mb-6 dark:text-[#ece9dd]">
          Let&apos;s Walk This Learning Journey Together
        </h1>
        <p className="font-sans text-xl md:text-2xl text-[#292907] max-w-2xl opacity-90 dark:text-[#c9ccbb]">
          We&apos;re here to answer your questions and help you find the right path in Orthodox education
        </p>
      </section>

      {/* Contact Form and Details */}
      <section className="px-4 pb-20">
        <ContactForm />
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
