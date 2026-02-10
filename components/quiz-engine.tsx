"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Target,
  Clock,
} from "lucide-react";
import Link from "next/link";
import type { Quiz } from "@/lib/quiz-data";
import { cn } from "@/lib/utils";

interface QuizEngineProps {
  quiz: Quiz;
  categoryId: string;
  categoryTitle: string;
  categoryColor: string;
}

export function QuizEngine({
  quiz,
  categoryId,
  categoryTitle,
  categoryColor,
}: QuizEngineProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + (isAnswered ? 1 : 0)) / quiz.questions.length) * 100;
  const isCorrect = selectedAnswer === question?.correctAnswer;

  const handleSelectAnswer = useCallback(
    (index: number) => {
      if (isAnswered) return;
      setSelectedAnswer(index);
      setIsAnswered(true);
      setAnswers((prev) => [...prev, index]);
      if (index === question.correctAnswer) {
        setScore((prev) => prev + 1);
      }
    },
    [isAnswered, question?.correctAnswer]
  );

  const handleNext = useCallback(() => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsComplete(true);
    }
  }, [currentQuestion, quiz.questions.length]);

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setAnswers([]);
    setIsComplete(false);
  }, []);

  if (isComplete) {
    const percentage = Math.round((score / quiz.questions.length) * 100);
    let grade: string;
    let gradeColor: string;
    if (percentage >= 90) {
      grade = "Excellent";
      gradeColor = "text-success";
    } else if (percentage >= 70) {
      grade = "Good";
      gradeColor = "text-primary";
    } else if (percentage >= 50) {
      grade = "Fair";
      gradeColor = "text-[hsl(38,92%,50%)]";
    } else {
      grade = "Needs Practice";
      gradeColor = "text-destructive";
    }

    return (
      <div className="mx-auto max-w-2xl">
        <Card className="overflow-hidden">
          <div className="h-2 bg-primary" />
          <CardHeader className="pb-4 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-heading text-2xl">
              Quiz Complete!
            </CardTitle>
            <CardDescription>{quiz.title}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-8 flex flex-col items-center gap-2">
              <span className={cn("font-heading text-5xl font-bold", gradeColor)}>
                {percentage}%
              </span>
              <span className="text-lg font-medium text-muted-foreground">
                {grade}
              </span>
              <p className="text-sm text-muted-foreground">
                {score} of {quiz.questions.length} correct
              </p>
            </div>

            <div className="mb-8 grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-1 rounded-lg bg-secondary p-3">
                <Target className="h-5 w-5 text-muted-foreground" />
                <span className="font-heading text-lg font-bold">{quiz.questions.length}</span>
                <span className="text-xs text-muted-foreground">Questions</span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-lg bg-success/10 p-3">
                <CheckCircle2 className="h-5 w-5 text-success" />
                <span className="font-heading text-lg font-bold text-success">{score}</span>
                <span className="text-xs text-muted-foreground">Correct</span>
              </div>
              <div className="flex flex-col items-center gap-1 rounded-lg bg-destructive/10 p-3">
                <XCircle className="h-5 w-5 text-destructive" />
                <span className="font-heading text-lg font-bold text-destructive">
                  {quiz.questions.length - score}
                </span>
                <span className="text-xs text-muted-foreground">Incorrect</span>
              </div>
            </div>

            <div className="mb-6 space-y-2">
              <h3 className="font-heading text-sm font-semibold text-muted-foreground">
                Answer Review
              </h3>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {quiz.questions.map((q, i) => {
                  const wasCorrect = answers[i] === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        "flex h-9 w-full items-center justify-center rounded-md text-xs font-bold",
                        wasCorrect
                          ? "bg-success/15 text-success"
                          : "bg-destructive/15 text-destructive"
                      )}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleRestart}
                variant="outline"
                className="flex-1 gap-2 bg-transparent"
              >
                <RotateCcw className="h-4 w-4" />
                Try Again
              </Button>
              <Button className="flex-1 gap-2" asChild>
                <Link href={`/category/${categoryId}`}>
                  More {categoryTitle} Quizzes
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Question {currentQuestion + 1} of {quiz.questions.length}
          </span>
          <Badge
            variant="secondary"
            className="gap-1"
          >
            <Clock className="h-3 w-3" />
            Score: {score}/{currentQuestion + (isAnswered ? 1 : 0)}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-xl leading-relaxed">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {question.options.map((option, index) => {
              let variant: string;
              if (!isAnswered) {
                variant =
                  selectedAnswer === index ? "selected" : "default";
              } else if (index === question.correctAnswer) {
                variant = "correct";
              } else if (index === selectedAnswer) {
                variant = "incorrect";
              } else {
                variant = "dimmed";
              }

              return (
                <button
                  key={`${question.id}-${index}`}
                  type="button"
                  onClick={() => handleSelectAnswer(index)}
                  disabled={isAnswered}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-all",
                    variant === "default" &&
                      "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
                    variant === "selected" &&
                      "border-primary bg-primary/5",
                    variant === "correct" &&
                      "border-success bg-success/10",
                    variant === "incorrect" &&
                      "border-destructive bg-destructive/10",
                    variant === "dimmed" && "border-border/50 opacity-50"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                      variant === "default" &&
                        "bg-secondary text-secondary-foreground",
                      variant === "selected" &&
                        "bg-primary text-primary-foreground",
                      variant === "correct" &&
                        "bg-success text-success-foreground",
                      variant === "incorrect" &&
                        "bg-destructive text-destructive-foreground",
                      variant === "dimmed" &&
                        "bg-secondary/50 text-muted-foreground"
                    )}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1 text-sm font-medium">{option}</span>
                  {isAnswered && index === question.correctAnswer && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
                  )}
                  {isAnswered &&
                    index === selectedAnswer &&
                    index !== question.correctAnswer && (
                      <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                    )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-6 space-y-4">
              <div
                className={cn(
                  "rounded-lg border p-4",
                  isCorrect
                    ? "border-success/30 bg-success/5"
                    : "border-destructive/30 bg-destructive/5"
                )}
              >
                <p className="mb-1 text-sm font-semibold">
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {question.explanation}
                </p>
              </div>
              <Button onClick={handleNext} className="w-full gap-2">
                {currentQuestion < quiz.questions.length - 1
                  ? "Next Question"
                  : "See Results"}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
