import Image from "next/image";
import { Aboutfeatures } from "@/data/data";
import { User, Users, Globe, Award } from "lucide-react";

const icons = [
  <User key="0" className="h-5 w-5 text-[#292907]" />,
  <Users key="1" className="h-5 w-5 text-[#292907]" />,
  <Globe key="2" className="h-5 w-5 text-[#292907]" />,
  <Award key="3" className="h-5 w-5 text-[#292907]" />
];

export const WhyChooseUs = () => {
  return (
    <section className="w-full bg-[#FCFAF5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <h2 className="text-[#292907] text-[36px] font-bold tracking-[-1px] font-bricolage md:text-[48px] md:leading-[58px]">
            Why Choose Us?
          </h2>
          <p className="mt-4 max-w-[550px] text-[#4a4a2e] text-base leading-7 font-manrope md:text-lg">
            Experience authentic Orthodox education through a modern, accessible, and engaging learning platform.
          </p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 gap-6 items-stretch lg:grid-cols-[7fr_10fr_7fr] lg:gap-8">

          {/* Left Column - Cards */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {Aboutfeatures.slice(0, 2).map(({ title, description }, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-start justify-center rounded-[24px] bg-white p-8 shadow-sm md:p-10">
                <div className="mb-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#f6f6f6]">
                  {icons[idx]}
                </div>
                <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#292907] font-bricolage md:text-[22px]">
                  {title}
                </h3>
                <p className="text-sm leading-7 text-[#4a4a2e] font-manrope md:text-base">
                  {description}
                </p>
              </div>
            ))}
          </div>

          {/* Center Column - Image */}
          <div className="relative h-[400px] overflow-hidden rounded-[16px] lg:h-full">
            <Image
              src="/assets/image-16.png"
              alt="Orthodox education"
              fill
              className="object-cover"
              sizes="(max-width: 486px) 100vw, 33vw"
            />
          </div>

          {/* Right Column - Cards */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {Aboutfeatures.slice(2, 4).map((feature, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-start justify-center rounded-[24px] bg-white p-8 shadow-sm md:p-10">
                <div className="mb-6 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#f6f6f6]">
                  {icons[idx + 2]}
                </div>
                <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight text-[#292907] font-bricolage md:text-[22px]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-7 text-[#4a4a2e] font-manrope md:text-base">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
