import React from "react"
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Bone,
  Dumbbell,
  Heart,
  Brain,
  Wind,
} from "lucide-react";
import type { QuizCategory } from "@/lib/quiz-data";

const iconMap: Record<string, React.ElementType> = {
  Bone,
  Dumbbell,
  Heart,
  Brain,
  Wind,
};

interface CategoryCardProps {
  category: QuizCategory;
}

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = iconMap[category.icon] || Bone;

  return (
    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
      <div
        className="absolute inset-x-0 top-0 h-1"
        style={{ backgroundColor: category.color }}
      />
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-lg"
            style={{
              backgroundColor: `${category.color}15`,
              color: category.color,
            }}
          >
            <Icon className="h-6 w-6" />
          </div>
          <Badge variant="secondary" className="text-xs">
            {category.difficulty}
          </Badge>
        </div>
        <CardTitle className="mt-3 font-heading text-xl">
          {category.title}
        </CardTitle>
        <CardDescription className="leading-relaxed">
          {category.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          <span>{category.quizzes.length} quizzes</span>
          <span className="h-1 w-1 rounded-full bg-muted-foreground/40" />
          <span>{category.questionCount} questions</span>
        </div>
        <Button
          variant="outline"
          className="w-full gap-2 transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary bg-transparent"
          asChild
        >
          <Link href={`/category/${category.id}`}>
            Explore Quizzes
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
