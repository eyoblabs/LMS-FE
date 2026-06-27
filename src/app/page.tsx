import { Navbar } from "@/components/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="p-8 text-center">Landing Page</div>
      </main>
    </>
  );
}