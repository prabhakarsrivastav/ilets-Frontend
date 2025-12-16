import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getReadingContent, FrontendReadingData, FrontendQuestion } from "@/services/apiService";
import Timer from "./Timer";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, PanelRightOpen, PanelRightClose, BookOpen, Clock, AlertCircle } from "lucide-react";
import QuestionPalette, { PaletteQuestion } from "./QuestionPalette";
import { cn } from "@/lib/utils";

interface ReadingTestProps {
  examType: string;
  onNext: (answers: Record<string, string>) => void;
}

const ReadingTest = ({ examType, onNext }: ReadingTestProps) => {
  const [testData, setTestData] = useState<FrontendReadingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  // Fetch reading content from API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getReadingContent(examType);
        setTestData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load reading content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [examType]);

  // Timer only runs when test has started
  useEffect(() => {
    if (!hasStarted) return;
    if (timeLeft <= 0) {
      onNext(answers);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onNext, answers, hasStarted]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-lg text-muted-foreground">Loading reading test...</p>
      </div>
    );
  }

  if (error || !testData) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-lg text-destructive mb-4">{error || 'No content available'}</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  const currentSection = testData.sections[currentSectionIndex];
  const isLastSection = currentSectionIndex === testData.sections.length - 1;
  const isFirstSection = currentSectionIndex === 0;

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNextSection = () => {
    if (isLastSection) {
      onNext(answers);
    } else {
      setCurrentSectionIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevSection = () => {
    if (!isFirstSection) {
      setCurrentSectionIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Prepare questions for palette
  const allQuestions: PaletteQuestion[] = testData.sections.flatMap(section => 
    section.questions.map(q => ({
      id: q.id,
      label: q.displayNumber?.toString() || q.id.split('_q').pop() || q.id,
      isAnswered: !!answers[q.id],
      sectionId: section.id
    }))
  );

  const handlePaletteNavigation = (questionId: string, sectionId?: number) => {
    if (sectionId !== undefined) {
      // Find index of section with this sectionId
      const sectionIndex = testData.sections.findIndex(s => s.id === sectionId);
      if (sectionIndex !== -1 && sectionIndex !== currentSectionIndex) {
        setCurrentSectionIndex(sectionIndex);
      }
    }
    
    // Scroll to question after render
    setTimeout(() => {
      const element = document.getElementById(questionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
  };

  const renderQuestionInput = (question: FrontendQuestion) => {
    switch (question.type) {
      case "text":
        return (
          <Input
            value={answers[question.id] || ""}
            onChange={(e) => handleAnswerChange(question.id, e.target.value)}
            placeholder="Type your answer here..."
            className="max-w-md"
          />
        );
      case "select":
        return (
          <Select
            value={answers[question.id]}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
          >
            <SelectTrigger className="max-w-md">
              <SelectValue placeholder="Select an answer" />
            </SelectTrigger>
            <SelectContent>
              {question.options?.map((option: string) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case "radio":
        return (
          <RadioGroup
             value={answers[question.id]}
             onValueChange={(value) => handleAnswerChange(question.id, value)}
             className="space-y-2"
           >
             {question.options?.map((option: string) => (
               <div key={option} className="flex items-center space-x-2">
                 <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                 <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
               </div>
             ))}
           </RadioGroup>
        );
      default:
        // Render RadioGroup for default case too (handling true/false fallback)
        return (
          <RadioGroup
            value={answers[question.id]}
            onValueChange={(value) => handleAnswerChange(question.id, value)}
            className="space-y-2"
          >
            {question.options?.map((option: string) => (
              <div key={option} className="flex items-center space-x-2">
                <RadioGroupItem value={option} id={`${question.id}-${option}`} />
                <Label htmlFor={`${question.id}-${option}`}>{option}</Label>
              </div>
            ))}
          </RadioGroup>
        );
    }
  };

  return (
    <>
      {/* Intro Screen - Before Test Starts */}
      {!hasStarted ? (
        <div className="min-h-screen bg-gray-50/50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg border p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">IELTS Reading Test</h1>
              <p className="text-muted-foreground">Please read the instructions carefully before beginning</p>
            </div>
            
            <div className="bg-muted/30 rounded-xl p-6 mb-8">
              <p className="text-foreground leading-relaxed">
                The IELTS Reading test consists of 40 questions based on three passages, which assess your reading skills through various question types. The test is timed. Once you begin, you will not be able to stop the timer. You will have 60 minutes to complete the test. Your answers will automatically be saved.
              </p>
            </div>

            <div className="flex items-center gap-4 mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                Once you click "Begin Test", the 60-minute timer will start immediately.
              </p>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>60 Minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>40 Questions</span>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-semibold"
              onClick={() => setHasStarted(true)}
            >
              Begin Test
            </Button>
          </div>
        </div>
      ) : (
      <>
      {/* Main Content Area - Full Page */}
      <div className="min-h-screen bg-gray-50/50 pb-20 pr-0 lg:pr-[340px]">
        <div className="p-4 md:p-8 max-w-full">
          {/* Header Info Block */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-8 flex justify-between items-center">
            <h2 className="text-2xl font-bold">{testData.title}</h2>
            <div className="text-muted-foreground font-medium">
              Section {currentSectionIndex + 1} of {testData.sections.length}
            </div>
          </div>

          {/* Passage Text */}
          <div className="bg-white p-6 rounded-lg border mb-6">
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: currentSection.text }} />
            </div>
            
            {/* Passage Image */}
            {currentSection.imageUrl && (
              <div className="mt-6 pt-6 border-t">
                <img 
                  src={currentSection.imageUrl} 
                  alt={`${currentSection.title} illustration`}
                  className="max-w-full h-auto rounded-lg border shadow-sm"
                />
              </div>
            )}
          </div>

          {/* Questions - Full Width */}
          <div className="space-y-6">
            {currentSection.questions.map((question) => (
              <div key={question.id} id={question.id} className="py-6 border-b border-gray-200 scroll-mt-24">
                {question.instruction && (
                   <div className="prose prose-lg max-w-none mb-4 text-muted-foreground bg-muted/30 p-4 rounded-lg" dangerouslySetInnerHTML={{ __html: question.instruction }} />
                )}
                
                <div className="space-y-3">
                  <Label className="text-lg font-medium leading-relaxed block">
                    <span className="font-bold text-primary mr-2">
                       {question.displayNumber ?? question.id.split('_q').pop()}.
                    </span>
                    {question.text}
                  </Label>
                  
                  <div className="pt-2">
                    {renderQuestionInput(question)}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 mt-8 border-t">
            <Button
              variant="outline"
              onClick={handlePrevSection}
              disabled={isFirstSection}
              size="lg"
              className="text-base px-8 h-12"
            >
              Previous Section
            </Button>
            <Button onClick={handleNextSection} size="lg" className="text-base px-8 h-12 bg-primary hover:bg-primary/90">
              {isLastSection ? "Complete Reading Test" : "Next Section"}
            </Button>
          </div>
        </div>
      </div>

      {/* Fixed Right Sidebar - Overlay */}
      <div className="hidden lg:flex fixed right-0 top-0 bottom-0 w-[320px] flex-col bg-white border-l z-50 shadow-[-5px_0_30px_-15px_rgba(0,0,0,0.15)]">
        <div className="p-6 border-b bg-gray-50/50">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col items-center space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Time Remaining</span>
              <Timer value={timeLeft} />
            </div>
            <img src="/logo.png" alt="one-EKA Logo" className="h-14 object-contain" />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto">
          <QuestionPalette 
            questions={allQuestions}
            onQuestionClick={handlePaletteNavigation}
            className="h-full border-none shadow-none w-full"
          />
        </div>
      </div>

      {/* Mobile Toggle for Palette */}
      <div className="fixed bottom-6 right-6 lg:hidden z-50">
        <Button
          size="icon"
          className="h-14 w-14 rounded-full shadow-lg"
          onClick={() => setIsPaletteOpen(!isPaletteOpen)}
        >
          {isPaletteOpen ? <PanelRightClose /> : <PanelRightOpen />}
        </Button>
      </div>

      {/* Mobile Slide-over Palette */}
      <div className={cn(
        "fixed inset-y-0 right-0 w-[300px] bg-white shadow-2xl z-50 transform transition-transform duration-300 lg:hidden",
        isPaletteOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="h-full flex flex-col">
          <div className="p-4 border-b flex justify-between items-center">
            <span className="font-bold">Navigator</span>
            <Button variant="ghost" size="sm" onClick={() => setIsPaletteOpen(false)}>Close</Button>
          </div>
          <div className="p-4 border-b bg-gray-50">
            <Timer value={timeLeft} />
          </div>
          <div className="flex-1 overflow-auto">
            <QuestionPalette 
              questions={allQuestions}
              onQuestionClick={(id, sId) => {
                handlePaletteNavigation(id, sId);
                setIsPaletteOpen(false);
              }}
              className="h-full border-none shadow-none"
            />
          </div>
        </div>
      </div>
      </>
      )}
    </>
  );
};

export default ReadingTest;
