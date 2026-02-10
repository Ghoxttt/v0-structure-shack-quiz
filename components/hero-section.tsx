import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, Trophy, Users } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(199_89%_48%/0.08),transparent_60%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-16 pt-20 text-center md:pb-24 md:pt-28">
        <Badge
          variant="secondary"
          className="mb-6 gap-1.5 px-3 py-1.5 text-xs font-medium"
        >
          <BookOpen className="h-3.5 w-3.5" />
          120+ anatomy questions across 5 systems
        </Badge>

        <h1 className="font-heading text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          Master Human Anatomy,
          <br />
          <span className="text-primary">One Quiz at a Time</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground">
          Interactive quizzes covering the skeletal, muscular, cardiovascular,
          nervous, and respiratory systems. Spot structures, identify functions,
          and master anatomy.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="gap-2 text-base" asChild>
            <Link href="/#categories">
              Start Learning
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="gap-2 text-base bg-transparent" asChild>
            <Link href="/#how-it-works">How It Works</Link>
          </Button>
        </div>

        <div className="mt-16 grid w-full max-w-xl grid-cols-3 gap-6">
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <span className="font-heading text-2xl font-bold">5</span>
            <span className="text-xs text-muted-foreground">Body Systems</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
              <Trophy className="h-5 w-5 text-accent" />
            </div>
            <span className="font-heading text-2xl font-bold">12</span>
            <span className="text-xs text-muted-foreground">Quizzes</span>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <span className="font-heading text-2xl font-bold">120+</span>
            <span className="text-xs text-muted-foreground">Questions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
