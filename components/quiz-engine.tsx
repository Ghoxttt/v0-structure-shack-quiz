"use client";

import { useState, useCallback, useEffect, useRef } from "react";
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
  Timer,
  Play,
  Minus,
  Plus,
  AlertTriangle,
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

type QuizPhase = "timer-select" | "playing" | "complete";

const PRESET_TIMES = [5, 10, 15, 20, 30, 40];

export function QuizEngine({
  quiz,
  categoryId,
  categoryTitle,
  categoryColor,
}: QuizEngineProps) {
  const [phase, setPhase] = useState<QuizPhase>("timer-select");
  const [timePerQuestion, setTimePerQuestion] = useState(15);
  const [timeLeft, setTimeLeft] = useState(15);
  const [timedOut, setTimedOut] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + (isAnswered ? 1 : 0)) / quiz.questions.length) * 100;
  const isCorrect = selectedAnswer === question?.correctAnswer;

  // Clear timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer countdown logic
  useEffect(() => {
    if (phase !== "playing" || isAnswered) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    setTimeLeft(timePerQuestion);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Time's up — auto-answer as incorrect
          if (timerRef.current) clearInterval(timerRef.current);
          timerRef.current = null;
          setIsAnswered(true);
          setAnswers((a) => [...a, null]);
          setTimedOut((t) => t + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [phase, currentQuestion, isAnswered, timePerQuestion]);

  const handleStartQuiz = useCallback(() => {
    setTimeLeft(timePerQuestion);
    setPhase("playing");
  }, [timePerQuestion]);

  const adjustTime = useCallback((delta: number) => {
    setTimePerQuestion((prev) => Math.max(5, Math.min(40, prev + delta)));
  }, []);

  const handleSelectAnswer = useCallback(
    (index: number) => {
      if (isAnswered) return;
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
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
      setPhase("complete");
    }
  }, [currentQuestion, quiz.questions.length]);

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setAnswers([]);
    setTimedOut(0);
    setPhase("timer-select");
  }, []);

  // Timer selection screen
  if (phase === "timer-select") {
    return (
      <div className="mx-auto max-w-2xl">
        <Card className="overflow-hidden">
          <div className="h-2 bg-primary" />
          <CardHeader className="pb-4 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Timer className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-heading text-2xl">
              Set Your Timer
            </CardTitle>
            <CardDescription>
              Choose how many seconds you get per question. Challenge yourself with less time!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-8 flex flex-col items-center gap-6">
              {/* Large time display with +/- controls */}
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full bg-transparent"
                  onClick={() => adjustTime(-5)}
                  disabled={timePerQuestion <= 5}
                >
                  <Minus className="h-4 w-4" />
                  <span className="sr-only">Decrease time</span>
                </Button>
                <div className="flex flex-col items-center">
                  <span className="font-heading text-6xl font-bold text-primary">
                    {timePerQuestion}
                  </span>
                  <span className="text-sm text-muted-foreground">seconds per question</span>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-10 w-10 rounded-full bg-transparent"
                  onClick={() => adjustTime(5)}
                  disabled={timePerQuestion >= 40}
                >
                  <Plus className="h-4 w-4" />
                  <span className="sr-only">Increase time</span>
                </Button>
              </div>

              {/* Preset buttons */}
              <div className="flex flex-wrap justify-center gap-2">
                {PRESET_TIMES.map((t) => (
                  <Button
                    key={t}
                    variant={timePerQuestion === t ? "default" : "outline"}
                    size="sm"
                    className={cn(
                      "min-w-14",
                      timePerQuestion !== t && "bg-transparent"
                    )}
                    onClick={() => setTimePerQuestion(t)}
                  >
                    {t}s
                  </Button>
                ))}
              </div>

              {/* Difficulty hint */}
              <div className="flex items-center gap-2 rounded-lg bg-secondary px-4 py-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {timePerQuestion <= 10
                    ? "Expert mode — lightning fast!"
                    : timePerQuestion <= 20
                      ? "Standard pace — balanced challenge"
                      : "Relaxed mode — take your time"}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <p className="text-sm text-muted-foreground">
                {quiz.questions.length} questions &middot; {quiz.title}
              </p>
              <Button onClick={handleStartQuiz} size="lg" className="w-full gap-2 text-base">
                <Play className="h-5 w-5" />
                Start Quiz
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (phase === "complete") {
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

            <div className={cn("mb-8 grid gap-4", timedOut > 0 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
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
              {timedOut > 0 && (
                <div className="flex flex-col items-center gap-1 rounded-lg bg-[hsl(38,92%,50%)]/10 p-3">
                  <AlertTriangle className="h-5 w-5 text-[hsl(38,92%,50%)]" />
                  <span className="font-heading text-lg font-bold text-[hsl(38,92%,50%)]">{timedOut}</span>
                  <span className="text-xs text-muted-foreground">Timed Out</span>
                </div>
              )}
            </div>

            <div className="mb-6 space-y-2">
              <h3 className="font-heading text-sm font-semibold text-muted-foreground">
                Answer Review
              </h3>
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {quiz.questions.map((q, i) => {
                  const wasCorrect = answers[i] === q.correctAnswer;
                  const wasTimedOut = answers[i] === null;
                  return (
                    <div
                      key={q.id}
                      className={cn(
                        "flex h-9 w-full items-center justify-center rounded-md text-xs font-bold",
                        wasCorrect
                          ? "bg-success/15 text-success"
                          : wasTimedOut
                            ? "bg-[hsl(38,92%,50%)]/15 text-[hsl(38,92%,50%)]"
                            : "bg-destructive/15 text-destructive"
                      )}
                      title={wasTimedOut ? "Timed out" : wasCorrect ? "Correct" : "Incorrect"}
                    >
                      {wasTimedOut ? (
                        <Clock className="h-3.5 w-3.5" />
                      ) : (
                        i + 1
                      )}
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
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className={cn(
                "gap-1 tabular-nums transition-colors",
                !isAnswered && timeLeft <= 5 && timeLeft > 0 && "border-destructive/50 bg-destructive/10 text-destructive",
                timeLeft === 0 && "border-destructive/50 bg-destructive/10 text-destructive"
              )}
            >
              <Timer className="h-3 w-3" />
              {timeLeft}s
            </Badge>
            <Badge
              variant="secondary"
              className="gap-1"
            >
              <Clock className="h-3 w-3" />
              {score}/{currentQuestion + (isAnswered ? 1 : 0)}
            </Badge>
          </div>
        </div>
        <div className="relative">
          <Progress value={progress} className="h-2" />
          {/* Timer bar underneath */}
          {!isAnswered && (
            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className={cn(
                  "h-full rounded-full transition-all duration-1000 ease-linear",
                  timeLeft > 5 ? "bg-primary" : "bg-destructive"
                )}
                style={{ width: `${(timeLeft / timePerQuestion) * 100}%` }}
              />
            </div>
          )}
        </div>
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
              {selectedAnswer === null ? (
                <div className="rounded-lg border border-[hsl(38,92%,50%)]/30 bg-[hsl(38,92%,50%)]/5 p-4">
                  <div className="mb-1 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 text-[hsl(38,92%,50%)]" />
                    <p className="text-sm font-semibold">{"Time's up!"}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    The correct answer was{" "}
                    <span className="font-semibold text-foreground">
                      {question.options[question.correctAnswer]}
                    </span>
                    . {question.explanation}
                  </p>
                </div>
              ) : (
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
              )}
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
