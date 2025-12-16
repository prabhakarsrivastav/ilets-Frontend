import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getWritingContent, FrontendWritingData } from "@/services/apiService";
import Timer from "./Timer";
import { Loader2, PanelRightOpen, PanelRightClose, PenTool, Clock, AlertCircle, ArrowRight } from "lucide-react";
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
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0); // Will be set from task timeAllocation
  const [isPaletteOpen, setIsPaletteOpen] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  // Fetch writing content from API
  useEffect(() => {
    const fetchContent = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getWritingContent(examType);
        setTestData(data);
        // Set initial timer to first task's time allocation (in seconds)
        if (data.tasks.length > 0) {
          setTimeLeft(data.tasks[0].timeAllocation * 60);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load writing content');
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [examType]);

  // Timer countdown - only runs when test has started
  useEffect(() => {
    if (!hasStarted || !testData) return;
    
    if (timeLeft <= 0) {
      // Time's up for current task - auto-proceed to next task or finish
      if (currentTaskIndex < testData.tasks.length - 1) {
        // Move to next task
        const nextTaskIndex = currentTaskIndex + 1;
        setCurrentTaskIndex(nextTaskIndex);
        setTimeLeft(testData.tasks[nextTaskIndex].timeAllocation * 60);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        // All tasks done
        onNext(answers);
      }
      return;
    }
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, [timeLeft, onNext, answers, hasStarted, testData, currentTaskIndex]);

  const handleStartTest = () => {
    setHasStarted(true);
  };

  const handleNextTask = () => {
    if (!testData) return;
    
    if (currentTaskIndex < testData.tasks.length - 1) {
      // Move to next task with its own timer
      const nextTaskIndex = currentTaskIndex + 1;
      setCurrentTaskIndex(nextTaskIndex);
      setTimeLeft(testData.tasks[nextTaskIndex].timeAllocation * 60);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // All tasks completed - submit
      onNext(answers);
    }
  };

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

  const currentTask = testData.tasks[currentTaskIndex];
  const isLastTask = currentTaskIndex === testData.tasks.length - 1;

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
  const allTasks: PaletteQuestion[] = testData.tasks.map((task, index) => {
    const currentWordCount = wordCount(answers[task.id] || "");
    const isMet = currentWordCount >= task.minWords;
    
    return {
      id: task.id.toString(),
      label: `Task ${task.id}`,
      isAnswered: isMet || index < currentTaskIndex, // Mark as answered if word count met OR task is completed
    };
  });

  // Calculate total time for intro
  const totalTimeMinutes = testData.tasks.reduce((sum, task) => sum + task.timeAllocation, 0);

  return (
    <>
      {/* Intro Screen - Before Test Starts */}
      {!hasStarted ? (
        <div className="min-h-screen bg-gray-50/50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg border p-8 md:p-12">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <PenTool className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-2">IELTS Writing Test</h1>
              <p className="text-muted-foreground">Please read the instructions carefully before beginning</p>
            </div>
            
            <div className="bg-muted/30 rounded-xl p-6 mb-8">
              <p className="text-foreground leading-relaxed">
                The IELTS writing test consists of two tasks: Task 1, in which you describe visual information or write a letter, and Task 2, in which you write an essay in response to a question. Each task has its own time limit. Once the time for a task is up, you will automatically proceed to the next task. The test is timed. Once you begin, you will not be able to stop the timer.
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {testData.tasks.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg border">
                  <span className="font-medium">{task.title}</span>
                  <span className="text-sm text-muted-foreground">{task.timeAllocation} minutes</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 mb-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <AlertCircle className="w-6 h-6 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                Once you click "Begin Test", the timer for Task 1 will start immediately.
              </p>
            </div>

            <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{totalTimeMinutes} Minutes Total</span>
              </div>
              <div className="flex items-center gap-2">
                <PenTool className="w-5 h-5" />
                <span>{testData.tasks.length} Tasks</span>
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-semibold"
              onClick={handleStartTest}
            >
              Begin Test
            </Button>
          </div>
        </div>
      ) : (
      <>
      {/* Main Content Area - Single Task View */}
      <div className="min-h-screen bg-gray-50/50 pb-20 pr-0 lg:pr-[340px]">
        <div className="p-4 md:p-8 max-w-full">
          {/* Header Info Block */}
          <div className="bg-white p-6 rounded-xl shadow-sm border mb-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">{currentTask.title}</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Task {currentTaskIndex + 1} of {testData.tasks.length}
                </p>
              </div>
              <div className="text-right">
                <span className="text-sm text-muted-foreground">Time Limit</span>
                <p className="text-xl font-bold text-primary">{currentTask.timeAllocation} minutes</p>
              </div>
            </div>
          </div>

          {/* Current Task */}
          <div className="py-8 space-y-6">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground font-medium">
                Minimum words required: {currentTask.minWords}
              </p>
              
              <div className="prose prose-lg max-w-none bg-muted/30 p-4 rounded-lg border border-border/50">
                <p className="font-medium mb-2 text-foreground">{currentTask.prompt}</p>
                {currentTask.instruction && <p className="text-sm text-muted-foreground">{currentTask.instruction}</p>}
              </div>
              
              {currentTask.imageUrl && (
                <div className="my-4">
                  <img 
                    src={currentTask.imageUrl} 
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
                value={answers[currentTask.id] || ""}
                onChange={(e) => handleAnswerChange(currentTask.id, e.target.value)}
              />
              <div className="flex justify-end">
                <span className={cn(
                  "text-sm font-medium px-3 py-1.5 rounded-full",
                  (wordCount(answers[currentTask.id] || "") >= currentTask.minWords) 
                    ? "bg-green-100 text-green-700" 
                    : "bg-gray-100 text-muted-foreground"
                )}>
                  Word Count: {wordCount(answers[currentTask.id] || "")} / {currentTask.minWords}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-8 mt-4">
            <Button 
              size="lg" 
              onClick={handleNextTask} 
              className="w-full md:w-auto px-12 h-14 text-lg font-semibold bg-primary hover:bg-primary/90"
            >
              {isLastTask ? "Next" : (
                <>
                  Next Task <ArrowRight className="ml-2 h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Fixed Right Sidebar - Overlay */}
      <div className="hidden lg:flex fixed right-0 top-0 bottom-0 w-[320px] flex-col bg-white border-l z-50 shadow-[-5px_0_30px_-15px_rgba(0,0,0,0.15)]">
        <div className="p-6 border-b bg-gray-50/50">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col items-center space-y-1">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Task {currentTaskIndex + 1} Time
              </span>
              <Timer value={timeLeft} />
            </div>
            <img src="/logo.png" alt="one-EKA Logo" className="h-14 object-contain" />
          </div>
        </div>
        
        <div className="flex-1 overflow-auto">
          <QuestionPalette 
            questions={allTasks}
            currentQuestionId={currentTask.id.toString()}
            onQuestionClick={() => {}} // Disable navigation in per-task mode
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
            <span className="font-bold">Task {currentTaskIndex + 1}</span>
            <Button variant="ghost" size="sm" onClick={() => setIsPaletteOpen(false)}>Close</Button>
          </div>
          <div className="p-4 border-b bg-gray-50">
            <Timer value={timeLeft} />
          </div>
          <div className="flex-1 overflow-auto">
            <QuestionPalette 
              questions={allTasks}
              currentQuestionId={currentTask.id.toString()}
              onQuestionClick={() => setIsPaletteOpen(false)}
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

export default WritingTest;
