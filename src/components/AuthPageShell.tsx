// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Button } from "@/components/ui/button";
// import { AuthBackground } from "@/components/AuthBackground";

// interface AuthPageShellProps {
//   title: string;
//   subtitle: string;
//   heroImage: string;
//   heroAlt: string;
//   children: React.ReactNode;
//   footer?: React.ReactNode;
// }

// export function AuthPageShell({
//   title,
//   subtitle,
//   heroImage,
//   heroAlt,
//   children,
//   footer,
// }: AuthPageShellProps) {
//   const router = useRouter();

//   return (
//     <main className="flex min-h-screen w-full items-center justify-center bg-[#f5f5f0] p-4 relative">
//       <AuthBackground />
//       <section className="mx-auto grid w-full max-w-[960px] grid-cols-1 overflow-hidden rounded-[17px] bg-white shadow-lg md:grid-cols-2 md:h-[638px] relative z-10">
//         <div className="flex flex-col overflow-y-auto bg-white px-6 pb-10 pt-6 md:px-[18px] md:pb-8 md:pt-[18px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
//           <header className="mb-[18px] flex items-start justify-between">
//             <Link href="/">
//               <Image
//                 src="/assets/logo.png"
//                 alt="Logo"
//                 width={48}
//                 height={48}
//                 className="rounded-full bg-[#282906]"
//                 priority
//               />
//             </Link>
//           </header>

//           <div className="flex flex-1 items-start">
//             <div className="w-full max-w-[432px]">
//               <div className="flex flex-col gap-6">
//                 <header className="flex flex-col">
//                   <h1 className="font-bricolage text-[32px] font-semibold leading-10 tracking-[-0.21px] text-black">
//                     {title}
//                   </h1>
//                   <p className="font-manrope text-lg font-medium leading-6 tracking-[-0.19px] text-black">
//                     {subtitle}
//                   </p>
//                 </header>

//                 <div className="flex flex-col gap-[17px]">
//                   {children}
//                   {footer}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <aside className="relative hidden md:block">
//           <Image
//             src={heroImage}
//             alt={heroAlt}
//             fill
//             className="object-cover"
//             priority
//           />
//           <Button
//             type="button"
//             aria-label="Close"
//             onClick={() => router.push("/")}
//             className="absolute right-[22px] top-6 flex h-[43px] w-[43px] items-center justify-center rounded-full bg-[#faf8f2] transition-transform hover:scale-105"
//           >
//             <Image
//               src="/icons/close.svg"
//               alt="Close"
//               width={20}
//               height={20}
//             />
//           </Button>
//         </aside>
//       </section>
//     </main>
//   );
// }
