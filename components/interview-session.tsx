"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import { evaluateAnswer, type JobRole, type FeedbackResult } from "@/lib/interview-data"
import { ChevronLeft, ChevronRight, Send, RotateCcw, CheckCircle2, AlertCircle, HelpCircle, Lightbulb } from "lucide-react"

interface InterviewSessionProps {
  role: JobRole
  onBack: () => void
}

type AnswerState = {
  answer: string
  feedback: FeedbackResult | null
  submitted: boolean
}

export function InterviewSession({ role, onBack }: InterviewSessionProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(
    Object.fromEntries(role.questions.map(q => [q.id, { answer: "", feedback: null, submitted: false }]))
  )

  const currentQuestion = role.questions[currentQuestionIndex]
  const currentAnswer = answers[currentQuestion.id]
  const progress = ((currentQuestionIndex + 1) / role.questions.length) * 100

  const completedCount = Object.values(answers).filter(a => a.submitted).length

  const handleAnswerChange = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { ...prev[currentQuestion.id], answer: value }
    }))
  }

  const handleSubmit = () => {
    const feedback = evaluateAnswer(currentAnswer.answer, currentQuestion)
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { ...prev[currentQuestion.id], feedback, submitted: true }
    }))
  }

  const handleRetry = () => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { answer: "", feedback: null, submitted: false }
    }))
  }

  const goToNext = () => {
    if (currentQuestionIndex < role.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const getFeedbackIcon = (type: FeedbackResult["type"]) => {
    switch (type) {
      case "good":
        return <CheckCircle2 className="h-6 w-6 text-green-600" />
      case "improve":
        return <AlertCircle className="h-6 w-6 text-amber-500" />
      case "unclear":
        return <HelpCircle className="h-6 w-6 text-red-500" />
    }
  }

  const getFeedbackStyles = (type: FeedbackResult["type"]) => {
    switch (type) {
      case "good":
        return "bg-green-50 border-green-200 text-green-800"
      case "improve":
        return "bg-amber-50 border-amber-200 text-amber-800"
      case "unclear":
        return "bg-red-50 border-red-200 text-red-800"
    }
  }

  const getFeedbackBadge = (type: FeedbackResult["type"]) => {
    switch (type) {
      case "good":
        return <Badge className="bg-green-600 text-green-50 hover:bg-green-700">Good Answer</Badge>
      case "improve":
        return <Badge className="bg-amber-500 text-amber-50 hover:bg-amber-600">Needs Improvement</Badge>
      case "unclear":
        return <Badge className="bg-red-500 text-red-50 hover:bg-red-600">Unclear</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onBack} className="gap-2">
            <ChevronLeft className="h-4 w-4" />
            Change Role
          </Button>
          <div className="h-6 w-px bg-border" />
          <div className="flex items-center gap-2">
            <span className="text-2xl">{role.icon}</span>
            <span className="font-semibold text-foreground">{role.title}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">
            {completedCount} of {role.questions.length} completed
          </span>
          <Badge variant="outline" className="font-mono">
            Q{currentQuestionIndex + 1}/{role.questions.length}
          </Badge>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-center gap-2">
          {role.questions.map((q, index) => (
            <button
              key={q.id}
              onClick={() => setCurrentQuestionIndex(index)}
              className={cn(
                "h-2.5 w-2.5 rounded-full transition-all",
                index === currentQuestionIndex 
                  ? "bg-primary scale-125" 
                  : answers[q.id].submitted 
                    ? answers[q.id].feedback?.type === "good"
                      ? "bg-green-500"
                      : answers[q.id].feedback?.type === "improve"
                        ? "bg-amber-500"
                        : "bg-red-500"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
              )}
              aria-label={`Go to question ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Question Card */}
      <Card className="border-2">
        <CardHeader className="pb-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              {currentQuestionIndex + 1}
            </div>
            <CardTitle className="text-xl leading-relaxed text-balance">
              {currentQuestion.text}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Tips */}
          <div className="flex flex-wrap gap-2">
            <Lightbulb className="h-4 w-4 text-muted-foreground mt-0.5" />
            {currentQuestion.tips.map((tip, index) => (
              <Badge key={index} variant="secondary" className="text-xs font-normal">
                {tip}
              </Badge>
            ))}
          </div>

          {/* Answer Input */}
          <div className="space-y-3">
            <Textarea
              placeholder="Type your answer here... Be specific and use examples from your experience."
              value={currentAnswer.answer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              disabled={currentAnswer.submitted}
              className={cn(
                "min-h-[160px] resize-none text-base leading-relaxed",
                currentAnswer.submitted && "opacity-70"
              )}
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {currentAnswer.answer.split(/\s+/).filter(w => w.length > 0).length} words
              </span>
              {!currentAnswer.submitted ? (
                <Button 
                  onClick={handleSubmit} 
                  disabled={currentAnswer.answer.trim().length < 10}
                  className="gap-2"
                >
                  <Send className="h-4 w-4" />
                  Submit Answer
                </Button>
              ) : (
                <Button variant="outline" onClick={handleRetry} className="gap-2 bg-transparent">
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </Button>
              )}
            </div>
          </div>

          {/* Feedback */}
          {currentAnswer.feedback && (
            <div className={cn(
              "rounded-xl border-2 p-5 space-y-4 transition-all animate-in fade-in slide-in-from-bottom-2 duration-300",
              getFeedbackStyles(currentAnswer.feedback.type)
            )}>
              <div className="flex items-start gap-3">
                {getFeedbackIcon(currentAnswer.feedback.type)}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    {getFeedbackBadge(currentAnswer.feedback.type)}
                  </div>
                  <p className="text-sm font-medium">{currentAnswer.feedback.message}</p>
                </div>
              </div>
              <div className="space-y-2 pl-9">
                <p className="text-xs font-semibold uppercase tracking-wide opacity-70">Suggestions to improve:</p>
                <ul className="space-y-1.5">
                  {currentAnswer.feedback.suggestions.map((suggestion, index) => (
                    <li key={index} className="text-sm flex items-start gap-2">
                      <span className="opacity-50">•</span>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={goToPrevious}
          disabled={currentQuestionIndex === 0}
          className="gap-2 bg-transparent"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          onClick={goToNext}
          disabled={currentQuestionIndex === role.questions.length - 1}
          className="gap-2"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
