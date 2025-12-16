import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getListeningContent, FrontendListeningData, FrontendQuestion } from "@/services/apiService";
import Timer from "./Timer";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, PanelRightOpen, PanelRightClose } from "lucide-react";
import QuestionPalette, { PaletteQuestion } from "./QuestionPalette";
import { cn } from "@/lib/utils";

interface ListeningTestProps {
  onNext: (answers: Record<string, string>) => void;
  examType?: string;
}

const ListeningTest = ({ onNext, examType = "General" }: ListeningTestProps) => {
  const [testData, setTestData] = useState<FrontendListeningData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  // 30 minutes 51 seconds = 1851 seconds
  const [timeLeft, setTimeLeft] = useState(1851);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Fetch listening content from API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getListeningContent(examType);
        setTestData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load listening content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [examType]);

  useEffect(() => {
    if (timeLeft <= 0) {
      onNext(answers);
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onNext, answers]);

  // Auto-play audio on mount
  useEffect(() => {
    if (audioRef.current && testData?.audioUrl) {
      audioRef.current.play().catch(e => console.log("Audio autoplay failed:", e));
    }
  }, [testData?.audioUrl]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-lg text-muted-foreground">Loading listening test...</p>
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

  const formatAudioTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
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
        return null;
    }
  };

  return (
    <>
      {/* Main Content Area - Full Page */}
      <div className="min-h-screen bg-gray-50/50 pb-20 pr-0 lg:pr-[340px]">
        <div className="p-4 md:p-8 max-w-full">
          {/* Header Info Block */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
            <h2 className="text-2xl font-bold mb-4">{testData.title}</h2>
            {/* Audio Player */}
            {testData.audioUrl && (
              <div className="bg-gray-50 p-4 rounded-lg border">
                <div className="flex items-center gap-4 mb-2">
                  <span className="font-medium text-sm">Volume Check</span>
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.1" 
                    defaultValue="1"
                    onChange={(e) => {
                      const audio = document.querySelector('audio');
                      if (audio) audio.volume = parseFloat(e.target.value);
                    }}
                    className="w-32 accent-primary"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <audio 
                    ref={audioRef}
                    src={testData.audioUrl} 
                    className="hidden"
                    onTimeUpdate={(e) => {
                      const audio = e.currentTarget;
                      setAudioCurrentTime(audio.currentTime);
                      if (audio.duration) {
                        setAudioProgress((audio.currentTime / audio.duration) * 100);
                      }
                    }}
                    onLoadedMetadata={(e) => {
                      setAudioDuration(e.currentTarget.duration);
                    }}
                    onPause={(e) => {
                      const audio = e.currentTarget;
                      if (!audio.ended) {
                        audio.play();
                      }
                    }}
                  />
                  <div className="flex items-center gap-2 flex-1">
                    <span className="text-xs font-mono whitespace-nowrap text-muted-foreground w-10 text-right">
                      {formatAudioTime(audioCurrentTime)}
                    </span>
                    <Progress value={audioProgress} className="h-1.5 flex-1" />
                    <span className="text-xs font-mono whitespace-nowrap text-muted-foreground w-10">
                      {formatAudioTime(audioDuration)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section Instructions */}
          <div className="bg-white p-6 rounded-lg border mb-6">
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: currentSection.text }} />
            </div>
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
              {isLastSection ? "Complete Listening Test" : "Next Section"}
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
  );
};

export default ListeningTest;
