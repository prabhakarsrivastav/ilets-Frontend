import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface AssessmentProgressProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
  orientation?: "horizontal" | "vertical";
}

const AssessmentProgress = ({ 
  currentStep, 
  totalSteps, 
  steps, 
  orientation = "horizontal" 
}: AssessmentProgressProps) => {
  if (orientation === "vertical") {
    return (
      <div className="w-full h-full flex flex-col gap-8 relative">
        {/* Vertical Line */}
        <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-muted -z-10">
          <motion.div
            className="w-full bg-accent origin-top"
            initial={{ height: "0%" }}
            animate={{ height: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <div key={step} className="flex items-center gap-4">
              <div className="relative">
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isCompleted || isCurrent ? "hsl(var(--accent))" : "hsl(var(--muted))",
                    scale: isCurrent ? 1.1 : 1,
                  }}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-colors z-10 relative",
                    isCompleted || isCurrent ? "text-accent-foreground" : "text-muted-foreground"
                  )}
                >
                  {isCompleted ? <Check className="h-5 w-5" /> : stepNumber}
                </motion.div>
                {isCurrent && (
                  <motion.div
                    layoutId="activeStepVertical"
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1.4, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "text-sm font-medium transition-colors",
                  isCurrent ? "text-foreground" : "text-muted-foreground"
                )}>
                  {step}
                </span>
                {isCurrent && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-xs text-accent"
                  >
                    In Progress
                  </motion.span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="w-full mb-4 md:mb-10">
      {/* Progress Bar */}
      <div className="relative mb-4 md:mb-8">
        <div className="h-1.5 md:h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep) / totalSteps) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
        <p className="text-xs md:text-sm text-muted-foreground mt-1 md:mt-2 text-right">
          Step {currentStep} of {totalSteps}
        </p>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between items-start">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isCompleted = currentStep > stepNumber;
          const isCurrent = currentStep === stepNumber;

          return (
            <div key={step} className="flex flex-col items-center flex-1">
              <div className="relative">
                <motion.div
                  initial={false}
                  animate={{
                    backgroundColor: isCompleted || isCurrent ? "hsl(var(--accent))" : "hsl(var(--muted))",
                    scale: isCurrent ? 1.1 : 1,
                  }}
                  className={`w-7 h-7 md:w-10 md:h-10 rounded-full flex items-center justify-center text-xs md:text-sm font-semibold transition-colors ${
                    isCompleted || isCurrent
                      ? "text-accent-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3.5 w-3.5 md:h-5 md:w-5" />
                  ) : (
                    stepNumber
                  )}
                </motion.div>
                {isCurrent && (
                  <motion.div
                    layoutId="activeStep"
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1.3, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}
              </div>
              <p
                className={`hidden md:block text-xs mt-2 text-center max-w-[70px] leading-tight ${
                  isCurrent ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                {step}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AssessmentProgress;
