import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { QuizEngine } from "@/components/quiz-engine";
import { ArrowLeft } from "lucide-react";
import { getCategoryById, getQuizById, categories } from "@/lib/quiz-data";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const paths: { categoryId: string; quizId: string }[] = [];
  for (const category of categories) {
    for (const quiz of category.quizzes) {
      paths.push({ categoryId: category.id, quizId: quiz.id });
    }
  }
  return paths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string; quizId: string }>;
}): Promise<Metadata> {
  const { categoryId, quizId } = await params;
  const category = getCategoryById(categoryId);
  const quiz = getQuizById(categoryId, quizId);
  if (!category || !quiz) return { title: "Not Found" };
  return {
    title: `${quiz.title} — ${category.title} — Anatomy Quiz Hub`,
    description: quiz.description,
  };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<{ categoryId: string; quizId: string }>;
}) {
  const { categoryId, quizId } = await params;
  const category = getCategoryById(categoryId);
  const quiz = getQuizById(categoryId, quizId);

  if (!category || !quiz) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <Link
            href={`/category/${category.id}`}
            className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {category.title}
          </Link>

          <div className="mb-8">
            <h1 className="font-heading text-2xl font-bold tracking-tight md:text-3xl">
              {quiz.title}
            </h1>
            <p className="mt-1.5 text-muted-foreground">{quiz.description}</p>
          </div>

          <QuizEngine
            quiz={quiz}
            categoryId={category.id}
            categoryTitle={category.title}
            categoryColor={category.color}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
