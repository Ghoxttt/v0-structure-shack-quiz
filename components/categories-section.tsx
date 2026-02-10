import { categories } from "@/lib/quiz-data";
import { CategoryCard } from "@/components/category-card";

export function CategoriesSection() {
  return (
    <section id="categories" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="mb-10 text-center">
        <h2 className="font-heading text-3xl font-bold tracking-tight md:text-4xl">
          Choose a Body System
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Dive into any of the five major systems of the human body. Each
          category contains focused quizzes with detailed explanations.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
