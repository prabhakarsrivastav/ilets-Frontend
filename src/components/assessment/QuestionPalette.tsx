import React from 'react';
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, Circle } from "lucide-react";

export interface PaletteQuestion {
  id: string;
  label: string;
  isAnswered: boolean;
  sectionId?: number; // useful for navigating to specific sections
}

interface QuestionPaletteProps {
  questions: PaletteQuestion[];
  currentQuestionId?: string;
  onQuestionClick: (id: string, sectionId?: number) => void;
  className?: string;
}

const QuestionPalette: React.FC<QuestionPaletteProps> = ({
  questions,
  currentQuestionId,
  onQuestionClick,
  className,
}) => {
  // Calculate stats
  const total = questions.length;
  const answered = questions.filter(q => q.isAnswered).length;
  const progress = Math.round((answered / total) * 100) || 0;

  return (
    <div className={cn("bg-card border-l border-border h-full flex flex-col w-full max-w-[280px] shadow-sm", className)}>
      <div className="p-4 border-b border-border bg-muted/20">
        <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2">
          Question Navigator
        </h3>
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="flex items-center gap-1.5 text-green-600">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {answered} Answered
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Circle className="w-3.5 h-3.5" />
            {total - answered} Left
          </span>
        </div>
        <div className="mt-3 h-1.5 w-full bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="grid grid-cols-4 gap-2">
          {questions.map((q) => (
            <Button
              key={q.id}
              variant={q.isAnswered ? "default" : "outline"}
              size="sm"
              className={cn(
                "h-10 w-full text-xs font-medium transition-all",
                q.isAnswered 
                  ? "bg-green-600 hover:bg-green-700 text-white border-transparent" 
                  : "text-muted-foreground hover:text-foreground",
                currentQuestionId === q.id && "ring-2 ring-primary ring-offset-2"
              )}
              onClick={() => onQuestionClick(q.id, q.sectionId)}
            >
              {q.label}
            </Button>
          ))}
        </div>
      </ScrollArea>
      
      <div className="p-4 border-t border-border bg-muted/10 text-[10px] text-center text-muted-foreground">
        Click a number to navigate
      </div>
    </div>
  );
};

export default QuestionPalette;
