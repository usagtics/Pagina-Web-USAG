import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { homeData } from "@/app/data/home";

export function ScholarshipBanner() {
  const { scholarshipBanner } = homeData;

  return (
    <section className="bg-brand py-14 text-white lg:py-16">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {scholarshipBanner.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {scholarshipBanner.description}
            </p>
          </div>

          <Button
            href={scholarshipBanner.cta.href}
            variant="inverse"
            className="shrink-0"
          >
            {scholarshipBanner.cta.label}
          </Button>
        </div>
      </Container>
    </section>
  );
}
