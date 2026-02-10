import { Target, CheckCircle2, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: Target,
    title: "Pick a System",
    description:
      "Choose from skeletal, muscular, cardiovascular, nervous, or respiratory systems to focus your study.",
  },
  {
    icon: CheckCircle2,
    title: "Answer Questions",
    description:
      "Work through multiple-choice questions with immediate feedback and detailed explanations after each answer.",
  },
  {
    icon: TrendingUp,
    title: "Track Your Score",
    description:
      "See your results at the end of each quiz with a breakdown of correct and incorrect answers.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="border-y bg-secondary/30 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            A simple, effective approach to mastering anatomy.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div className="relative mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary font-heading text-xs font-bold text-primary-foreground">
                  {index + 1}
                </span>
              </div>
              <h3 className="font-heading text-lg font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 max-w-xs leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
