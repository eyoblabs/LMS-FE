import { Card, CardContent } from "@/components/ui/card";

interface CurriculumReviewCardProps {
  text?: string;
  name?: string;
  role?: string;
}

export function CurriculumReviewCard({
  text = "An authentic theological curriculum structured to deepen understanding of Orthodox dogma, scriptural commentary, and ecclesiastical tradition. Carefully prepared and reviewed by experienced clergy educators.",
  name = "Ecclesiastical Curriculum Review",
  role = "Gubaye Bet Academic Committee",
}: CurriculumReviewCardProps) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="font-italic text-2xl font-semibold text-[#292907]">Curriculum Review</h2>
      <Card className="w-full rounded-2xl border border-[#babab4] bg-white shadow-none">
        <CardContent className="flex flex-col gap-8 p-6">
          <p className="font-sans text-base text-[#292907] md:text-lg">&ldquo;{text}&rdquo;</p>
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-[40px] bg-[#e9e9e9] text-xl font-bold text-[#babab4]">
              DT
            </div>
            <div className="flex flex-col">
              <div className="font-sans text-xl font-medium text-[#292907]">{name}</div>
              <div className="font-sans text-lg text-[#575757]">{role}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
