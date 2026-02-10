import React from "react"
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Bone, Dumbbell, Heart, Brain, Wind } from "lucide-react";
import { getCategoryById, categories } from "@/lib/quiz-data";
import type { Metadata } from "next";

const iconMap: Record<string, React.ElementType> = {
  Bone,
  Dumbbell,
  Heart,
  Brain,
  Wind,
};

export async function generateStaticParams() {
  return categories.map((c) => ({ categoryId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}): Promise<Metadata> {
  const { categoryId } = await params;
  const category = getCategoryById(categoryId);
  if (!category) return { title: "Not Found" };
  return {
    title: `${category.title} — Anatomy Quiz Hub`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const category = getCategoryById(categoryId);
  if (!category) notFound();

  const Icon = iconMap[category.icon] || Bone;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all categories
          </Link>

          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:gap-5">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: `${category.color}15`,
                color: category.color,
              }}
            >
              <Icon className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
                  {category.title}
                </h1>
                <Badge variant="secondary">{category.difficulty}</Badge>
              </div>
              <p className="mt-1.5 max-w-xl text-muted-foreground">
                {category.description}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {category.quizzes.map((quiz) => (
              <Card
                key={quiz.id}
                className="group transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <CardHeader className="pb-3">
                  <CardTitle className="font-heading text-lg">
                    {quiz.title}
                  </CardTitle>
                  <CardDescription className="leading-relaxed">
                    {quiz.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="mb-4 text-sm text-muted-foreground">
                    {quiz.questions.length} questions
                  </p>
                  <Button
                    className="w-full gap-2 transition-transform group-hover:gap-3"
                    asChild
                  >
                    <Link href={`/category/${category.id}/quiz/${quiz.id}`}>
                      Start Quiz
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
