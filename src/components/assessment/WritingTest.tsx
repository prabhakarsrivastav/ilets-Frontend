import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getWritingContent, FrontendWritingData } from "@/services/apiService";
import Timer from "./Timer";
import { Loader2, PanelRightOpen, PanelRightClose } from "lucide-react";
import QuestionPalette, { PaletteQuestion } from "./QuestionPalette";
import { cn } from "@/lib/utils";

interface WritingTestProps {
  examType: string;
  onNext: (answers: Record<number, string>) => void;
}

const WritingTest = ({ examType, onNext }: WritingTestProps) => {
  const [testData, setTestData] = useState<FrontendWritingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);

  // Fetch writing content from API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getWritingContent(examType);
        setTestData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load writing content');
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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
        <p className="text-lg text-muted-foreground">Loading writing test...</p>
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

  const handleAnswerChange = (taskId: number, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [taskId]: value,
    }));
  };

  const wordCount = (text: string) => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  // Prepare tasks for palette
  const allTasks: PaletteQuestion[] = testData.tasks.map(task => {
    const currentWordCount = wordCount(answers[task.id] || "");
    const isMet = currentWordCount >= task.minWords;
    
    return {
      id: task.id.toString(),
      label: `Task ${task.id}`,
      isAnswered: isMet, // Mark as answered (green) if word count is met
    };
  });

  const handlePaletteNavigation = (questionId: string) => {
     const element = document.getElementById(`task-${questionId}`);
     if (element) {
       element.scrollIntoView({ behavior: 'smooth', block: 'start' });
     }
  };

  return (
    <>
      {/* Main Content Area - Full Page */}
      <div className="min-h-screen bg-gray-50/50 pb-20 pr-0 lg:pr-[340px]">
        <div className="p-4 md:p-8 max-w-full">
          {/* Header Info Block */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-8 flex justify-between items-center">
            <h2 className="text-2xl font-bold">{testData.title}</h2>
            <span className="text-muted-foreground font-medium">1 Hour Time Limit</span>
          </div>

          <div className="space-y-10">
            {testData.tasks.map((task) => (
              <div key={task.id} id={`task-${task.id}`} className="py-8 border-b border-gray-200 space-y-6 scroll-mt-24">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-primary">{task.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1 font-medium">
                        Minimum words required: {task.minWords}
                      </p>
                    </div>
                  </div>
                  
                  <div className="prose prose-lg max-w-none bg-muted/30 p-4 rounded-lg border border-border/50">
                    <p className="font-medium mb-2 text-foreground">{task.prompt}</p>
                    {task.instruction && <p className="text-sm text-muted-foreground">{task.instruction}</p>}
                  </div>
                  
                  {task.imageUrl && (
                    <div className="my-4">
                      <img 
                        src={task.imageUrl} 
                        alt="Task Reference" 
                        className="max-w-full h-auto rounded-lg border border-border shadow-sm"
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <Textarea
                    placeholder="Type your response here..."
                    className="min-h-[350px] font-serif text-lg leading-relaxed resize-y p-4 focus-visible:ring-offset-2"
                    value={answers[task.id] || ""}
                    onChange={(e) => handleAnswerChange(task.id, e.target.value)}
                  />
                  <div className="flex justify-end">
                    <span className={cn(
                      "text-sm font-medium px-3 py-1.5 rounded-full",
                      (wordCount(answers[task.id] || "") >= task.minWords) 
                        ? "bg-green-100 text-green-700" 
                        : "bg-gray-100 text-muted-foreground"
                    )}>
                      Word Count: {wordCount(answers[task.id] || "")} / {task.minWords}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-8 mt-4">
            <Button size="lg" onClick={() => onNext(answers)} className="w-full md:w-auto px-12 h-14 text-lg font-semibold bg-primary hover:bg-primary/90">
              Submit Writing Test
            </Button>
          </div>
        </div>
      </div>

      {/* Fixed Right Sidebar - Overlay */}
      <div className="hidden lg:flex fixed right-0 top-0 bottom-0 w-[320px] flex-col bg-white border-l z-50 shadow-[-5px_0_30px_-15px_rgba(0,0,0,0.15)]">
        <div className="p-6 border-b bg-gray-50/50">
          <div className="flex flex-col items-center justify-center space-y-2">
            <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Time Remaining</span>
            <Timer value={timeLeft} />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto">
          <QuestionPalette 
            questions={allTasks}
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
              questions={allTasks}
              onQuestionClick={(id) => {
                handlePaletteNavigation(id);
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

export default WritingTest;
