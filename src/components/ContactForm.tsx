"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { ContactFormSchema, contactFormSchema } from "@/lib/form-validation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { contactFields } from "@/data/data"
import { contactInfo } from "@/data/data"
import { globeArcs } from "@/data/data"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";

const World = dynamic(
  () => import("@/components/ui/globe").then((mod) => mod.World),
  { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-[#292907]/50" /> }
);


export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
      consent: false,
    },
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setIsLoading(true);
    try {
      // TODO: Replace with actual API submission
      console.log("Contact form submitted:", data);
      await new Promise((resolve) => setTimeout(resolve, 1500)); // Mock network delay
      toast.success("Your message has been sent successfully!");
      reset();
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-center gap-8 lg:flex-row pb-20">
      {/* Contact Form Card */}
      <Card className="w-full lg:w-[680px] rounded-2xl border-0 bg-white shadow-sm shrink-0 dark:bg-[#1e2318] dark:border dark:border-[#2a3624]">
        <CardContent className="flex flex-col gap-10 p-8">
          <header>
            <h2 className="font-bricolage text-[32px] font-semibold leading-10 text-[#292907] dark:text-[#ece9dd]">
              Get in touch
            </h2>
          </header>

          <form className="flex w-full flex-col gap-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-6">
              {contactFields.map((field) => (
                <div key={field.id} className="flex flex-col gap-2.5">
                  <Label
                    htmlFor={field.id}
                    className="font-manrope text-lg font-normal leading-[26px] text-[#292907] dark:text-[#ece9dd]"
                  >
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    type={field.type}
                    placeholder={field.placeholder}
                    disabled={isLoading}
                    className="h-auto rounded-[10px] border-[#e7e7e7] px-4 py-3 font-sans text-base text-[#292907] placeholder:text-[#7e7b7b] shadow-none disabled:opacity-50 dark:border-[#2a3624] dark:bg-[#151c12] dark:text-[#ece9dd]"
                    {...register(field.id as keyof ContactFormSchema)}
                  />
                  {errors[field.id as keyof ContactFormSchema] && (
                    <p className="text-sm text-red-500">
                      {errors[field.id as keyof ContactFormSchema]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex w-full flex-col gap-2.5">
              <Label
                htmlFor="subject"
                className="font-manrope text-lg font-normal leading-[26px] text-[#292907] dark:text-[#ece9dd]"
              >
                Subject
              </Label>
              <Input
                id="subject"
                type="text"
                placeholder="Subject.."
                disabled={isLoading}
                className="h-auto rounded-[10px] border-[#e7e7e7] px-4 py-3 font-sans text-base text-[#292907] placeholder:text-[#7e7a7a] shadow-none disabled:opacity-50 dark:border-[#2a3624] dark:bg-[#151c12] dark:text-[#ece9dd]"
                {...register("subject")}
              />
              {errors.subject && (
                <p className="text-sm text-red-500">{errors.subject.message}</p>
              )}
            </div>

            <div className="flex w-full flex-col gap-2.5">
              <Label
                htmlFor="message"
                className="font-manrope text-lg font-normal leading-[26px] text-[#292907] dark:text-[#ece9dd]"
              >
                Message
              </Label>
              <Textarea
                id="message"
                placeholder="Write Something"
                disabled={isLoading}
                className="min-h-[140px] resize-y rounded-[10px] border-[#e7e7e7] px-4 py-3 font-sans text-base text-[#292907] placeholder:text-[#7e7b7b] shadow-none disabled:opacity-50 dark:border-[#2a3624] dark:bg-[#151c12] dark:text-[#ece9dd]"
                {...register("message")}
              />
              {errors.message && (
                <p className="text-sm text-red-500">{errors.message.message}</p>
              )}
            </div>

            {/* Form Consent Checkbox */}
            <div className="flex flex-col gap-1.5">
              <label className={`flex items-start gap-3 cursor-pointer ${isLoading ? 'pointer-events-none opacity-50' : ''}`}>
                <input
                  type="checkbox"
                  disabled={isLoading}
                  aria-invalid={!!errors.consent}
                  aria-describedby={errors.consent ? "consent-error" : undefined}
                  className="mt-1 h-4 w-4 rounded border-[#babab4] text-[#292907] focus-visible:ring-2 focus-visible:ring-[#292907] focus-visible:ring-offset-1 focus:outline-none cursor-pointer"
                  {...register("consent")}
                />
                <span className="font-manrope text-xs sm:text-sm leading-snug text-[#40423A]">
                  I consent to having Gubaye Bet process my submitted personal information to respond to my inquiry in accordance with the{" "}
                  <Link href="/privacy" className="font-semibold underline text-[#292907] hover:text-[#40572D] focus-visible:ring-1 focus-visible:ring-[#292907]">
                    Privacy Policy
                  </Link>.
                </span>
              </label>
              {errors.consent && (
                <p id="consent-error" className="text-xs text-red-500 font-medium pl-7">
                  {errors.consent.message}
                </p>
              )}
            </div>

            <div className="mt-2 flex w-full flex-col items-start gap-10">
              <Button
                type="submit"
                disabled={isLoading}
                className="group relative flex h-[48px] w-[180px] cursor-pointer items-center justify-center overflow-hidden rounded-[50px] border border-[#282906] bg-[#282906] pl-6 pr-14 font-manrope text-sm font-bold tracking-[-0.18px] text-white transition-all duration-300 hover:text-[#282906] disabled:opacity-50"
              >
                <span className="pointer-events-none absolute inset-y-[3px] right-[3px] w-[42px] rounded-full bg-[#FCFAF5] transition-all duration-700 ease-in-out group-hover:w-[calc(100%-6px)]" />
                <span className="relative z-10 flex items-center">
                  {isLoading ? <Spinner className="mr-2" /> : "SUBMIT"}
                </span>
                <div className="absolute right-[4px] top-[3px] z-10 flex h-[40px] w-[40px] items-center justify-center rounded-full">
                  <Image src="/icons/icon-14.svg" alt="Arrow" width={40} height={40} />
                </div>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Side Info Cards */}
      <div className="flex w-full lg:w-[570px] flex-col rounded-2xl overflow-hidden shadow-sm shrink-0">
        {/* Interactive Globe */}
        <div className="h-[400px] w-full rounded-t-2xl flex items-center justify-center overflow-hidden">
          <World
            globeConfig={{
              pointSize: 4,
              globeColor: "#062056",
              showAtmosphere: true,
              atmosphereColor: "#FFFFFF",
              atmosphereAltitude: 0.1,
              emissive: "#062056",
              emissiveIntensity: 0.1,
              shininess: 0.9,
              polygonColor: "rgba(255,255,255,0.7)",
              ambientLight: "#38bdf8",
              directionalLeftLight: "#ffffff",
              directionalTopLight: "#ffffff",
              pointLight: "#ffffff",
              arcTime: 1000,
              arcLength: 0.9,
              rings: 1,
              maxRings: 3,
              initialPosition: { lat: 22.3193, lng: 114.1694 },
              autoRotate: true,
              autoRotateSpeed: 1,
            }}
            data={globeArcs}
          />
        </div>
        <Card className="w-full rounded-none border-0 bg-transparent shadow-none">
          <CardContent className="flex flex-col gap-1 p-1">
            {contactInfo.map(({ title, value }, index) => (
              <article
                key={title}
                className={`flex flex-col items-start gap-2 pl-3 pb-4 ${index < contactInfo.length - 1
                  ? "border-b border-[#eae6e6] dark:border-[#2a3624]"
                  : ""
                  }`}
              >
                <h3 className="font-bricolage text-2xl font-semibold leading-8 text-[#292907] dark:text-[#ece9dd]">
                  {title}
                </h3>
                <p className="font-manrope text-lg font-normal leading-[26px] text-[#292907]/80 dark:text-[#c9ccbb]">
                  {value}
                </p>
              </article>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
