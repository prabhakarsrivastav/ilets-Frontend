import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Save, Clock, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Question {
  id: string;
  question: string;
  type: "mcq" | "dropdown" | "text" | "yesno" | "rating";
  options?: string[];
  category: string;
}

interface AssessmentQuestionsProps {
  step: number; // 1 = 40 questions, 2 = 5 questions
  purpose: string;
  answers: Record<string, string>;
  onUpdate: (answers: Record<string, string>) => void;
  onNext: () => void;
}

// Step 1: 40 Core Questions
const coreQuestions: Question[] = [
  // Personal Background (1-10)
  { id: "q1", question: "What is your current citizenship?", type: "text", category: "Personal Background" },
  { id: "q2", question: "Do you have dual citizenship?", type: "yesno", category: "Personal Background" },
  { id: "q3", question: "What is your current country of residence?", type: "text", category: "Personal Background" },
  { id: "q4", question: "How long have you lived in your current country?", type: "dropdown", options: ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "More than 10 years"], category: "Personal Background" },
  { id: "q5", question: "What is your marital status?", type: "dropdown", options: ["Single", "Married", "Common-law", "Divorced", "Widowed"], category: "Personal Background" },
  { id: "q6", question: "Do you have dependent children?", type: "yesno", category: "Personal Background" },
  { id: "q7", question: "If yes, how many dependent children?", type: "dropdown", options: ["1", "2", "3", "4", "5+", "N/A"], category: "Personal Background" },
  { id: "q8", question: "Do you have any family members who are Canadian citizens or permanent residents?", type: "yesno", category: "Personal Background" },
  { id: "q9", question: "If yes, what is their relationship to you?", type: "dropdown", options: ["Spouse/Partner", "Parent", "Sibling", "Child", "Other relative", "N/A"], category: "Personal Background" },
  { id: "q10", question: "Have you ever visited Canada before?", type: "yesno", category: "Personal Background" },

  // Education (11-18)
  { id: "q11", question: "What is your highest level of education?", type: "dropdown", options: ["High School", "Trade/Vocational Certificate", "Diploma (1-2 years)", "Bachelor's Degree", "Master's Degree", "Doctorate (PhD)"], category: "Education" },
  { id: "q12", question: "In which country did you complete your highest education?", type: "text", category: "Education" },
  { id: "q13", question: "What was your field of study?", type: "text", category: "Education" },
  { id: "q14", question: "What year did you complete your highest education?", type: "text", category: "Education" },
  { id: "q15", question: "Have you had your foreign credentials assessed (ECA)?", type: "yesno", category: "Education" },
  { id: "q16", question: "Do you have any Canadian educational credentials?", type: "yesno", category: "Education" },
  { id: "q17", question: "Are you interested in studying in Canada?", type: "yesno", category: "Education" },
  { id: "q18", question: "If yes, what level of study?", type: "dropdown", options: ["Language courses", "Certificate/Diploma", "Undergraduate", "Postgraduate", "Doctorate", "N/A"], category: "Education" },

  // Work Experience (19-28)
  { id: "q19", question: "What is your current occupation?", type: "text", category: "Work Experience" },
  { id: "q20", question: "How many years of work experience do you have in total?", type: "dropdown", options: ["Less than 1 year", "1-3 years", "3-5 years", "5-10 years", "More than 10 years"], category: "Work Experience" },
  { id: "q21", question: "Do you have skilled work experience (NOC 0, A, or B)?", type: "yesno", category: "Work Experience" },
  { id: "q22", question: "Have you ever worked in Canada?", type: "yesno", category: "Work Experience" },
  { id: "q23", question: "If yes, for how long?", type: "dropdown", options: ["Less than 1 year", "1-2 years", "2-3 years", "More than 3 years", "N/A"], category: "Work Experience" },
  { id: "q24", question: "Do you currently have a valid job offer from a Canadian employer?", type: "yesno", category: "Work Experience" },
  { id: "q25", question: "Is your job offer supported by an LMIA?", type: "dropdown", options: ["Yes", "No", "LMIA Exempt", "N/A"], category: "Work Experience" },
  { id: "q26", question: "Are you self-employed or a business owner?", type: "yesno", category: "Work Experience" },
  { id: "q27", question: "Do you have management experience?", type: "yesno", category: "Work Experience" },
  { id: "q28", question: "What industry do you work in?", type: "text", category: "Work Experience" },

  // Language Proficiency (29-35)
  { id: "q29", question: "What is your first language?", type: "text", category: "Language Proficiency" },
  { id: "q30", question: "Have you taken an English language test (IELTS/CELPIP)?", type: "yesno", category: "Language Proficiency" },
  { id: "q31", question: "What is your English CLB level?", type: "dropdown", options: ["CLB 4 or below", "CLB 5", "CLB 6", "CLB 7", "CLB 8", "CLB 9", "CLB 10+", "Not tested"], category: "Language Proficiency" },
  { id: "q32", question: "Do you speak French?", type: "yesno", category: "Language Proficiency" },
  { id: "q33", question: "Have you taken a French language test (TEF/TCF)?", type: "yesno", category: "Language Proficiency" },
  { id: "q34", question: "What is your French NCLC level?", type: "dropdown", options: ["NCLC 4 or below", "NCLC 5", "NCLC 6", "NCLC 7", "NCLC 8", "NCLC 9", "NCLC 10+", "Not tested", "N/A"], category: "Language Proficiency" },
  { id: "q35", question: "Are you willing to take/retake a language test?", type: "yesno", category: "Language Proficiency" },

  // Immigration History (36-40)
  { id: "q36", question: "Have you ever applied for a Canadian visa or permit before?", type: "yesno", category: "Immigration History" },
  { id: "q37", question: "Have you ever been refused a Canadian visa?", type: "yesno", category: "Immigration History" },
  { id: "q38", question: "Have you ever been deported from any country?", type: "yesno", category: "Immigration History" },
  { id: "q39", question: "Do you have a valid passport?", type: "yesno", category: "Immigration History" },
  { id: "q40", question: "When does your passport expire?", type: "dropdown", options: ["Within 6 months", "6-12 months", "1-2 years", "More than 2 years"], category: "Immigration History" },
];

// Step 2: 5 Advanced Questions
const advancedQuestions: Question[] = [
  { id: "adv1", question: "Do you have proof of funds to support yourself and your family in Canada? (Minimum ~$13,757 CAD for single applicant, more for families)", type: "dropdown", options: ["Yes - I have sufficient funds", "Yes - I have partial funds", "No - I need to arrange funds", "Not sure of the requirements"], category: "Financial" },
  { id: "adv2", question: "Do you or any family member have any health conditions that may require medical examination or affect admissibility?", type: "dropdown", options: ["No health conditions", "Yes - Minor conditions (manageable)", "Yes - Serious conditions requiring treatment", "Prefer to discuss privately"], category: "Medical" },
  { id: "adv3", question: "Do you have any criminal record, arrests, or past immigration violations in any country?", type: "dropdown", options: ["No criminal history", "Minor offense (e.g., traffic violation)", "Past offense - completed sentence/pardon", "Yes - pending charges or recent conviction", "Prefer to discuss privately"], category: "Admissibility" },
  { id: "adv4", question: "Which Canadian province are you most interested in settling?", type: "dropdown", options: ["Ontario (Toronto, Ottawa)", "British Columbia (Vancouver, Victoria)", "Alberta (Calgary, Edmonton)", "Quebec (Montreal, Quebec City)", "Manitoba (Winnipeg)", "Saskatchewan (Regina, Saskatoon)", "Atlantic Provinces (NS, NB, PEI, NL)", "No preference - open to suggestions"], category: "Provincial Preference" },
  { id: "adv5", question: "Do you have a Provincial Nomination (PNP) or have you applied for one?", type: "dropdown", options: ["Yes - I have a nomination", "Yes - Application in progress", "No - But interested in PNP", "No - Not interested in PNP", "Not sure what PNP is"], category: "Provincial Preference" },
];

const AssessmentQuestions = ({
  step,
  purpose,
  answers,
  onUpdate,
  onNext,
}: AssessmentQuestionsProps) => {
  const questions = step === 1 ? coreQuestions : advancedQuestions;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const questionsPerPage = step === 1 ? 5 : 5;
  
  // 60 minute timer for Advanced questions (step 2)
  const [timeRemaining, setTimeRemaining] = useState(60 * 60); // 60 minutes in seconds
  
  useEffect(() => {
    if (step !== 2) return;
    
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [step]);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  
  const isLowTime = timeRemaining <= 5 * 60; // Less than 5 minutes
  const isCriticalTime = timeRemaining <= 1 * 60; // Less than 1 minute

  const startIndex = currentQuestionIndex;
  const endIndex = Math.min(startIndex + questionsPerPage, questions.length);
  const currentQuestions = questions.slice(startIndex, endIndex);

  const handleAnswer = (questionId: string, answer: string) => {
    onUpdate({ ...answers, [questionId]: answer });
  };

  const handleNextPage = () => {
    if (endIndex < questions.length) {
      setCurrentQuestionIndex(endIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      onNext();
    }
  };

  const progress = ((endIndex / questions.length) * 100).toFixed(0);
  const stepLabel = step === 1 ? "Core Assessment (40 Questions)" : "Advanced Assessment (5 Questions)";

  const renderQuestion = (question: Question) => {
    switch (question.type) {
      case "yesno":
        return (
          <RadioGroup
            value={answers[question.id] || ""}
            onValueChange={(value) => handleAnswer(question.id, value)}
            className="flex gap-4"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="yes" id={`${question.id}-yes`} />
              <Label htmlFor={`${question.id}-yes`} className="cursor-pointer">Yes</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="no" id={`${question.id}-no`} />
              <Label htmlFor={`${question.id}-no`} className="cursor-pointer">No</Label>
            </div>
          </RadioGroup>
        );
      case "dropdown":
      case "mcq":
        return (
          <Select
            value={answers[question.id] || ""}
            onValueChange={(value) => handleAnswer(question.id, value)}
          >
            <SelectTrigger className="bg-card w-full">
              <SelectValue placeholder="Select an option" />
            </SelectTrigger>
            <SelectContent className="bg-popover">
              {question.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      case "text":
        return (
          <Textarea
            value={answers[question.id] || ""}
            onChange={(e) => handleAnswer(question.id, e.target.value)}
            placeholder="Type your answer here..."
            className="bg-card"
            rows={2}
          />
        );
      case "rating":
        return (
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleAnswer(question.id, num.toString())}
                className={`w-10 h-10 rounded-lg border-2 transition-all ${
                  answers[question.id] === num.toString()
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-card text-foreground border-border hover:border-accent"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}>
          {stepLabel}
        </h2>
        <p className="text-muted-foreground">
          {progress}% Complete • Questions {startIndex + 1}-{endIndex} of {questions.length}
        </p>
      </div>
      
      {/* Timer for Advanced Questions */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`flex items-center justify-center gap-3 p-4 rounded-xl border-2 mb-6 ${
            isCriticalTime 
              ? "bg-destructive/10 border-destructive text-destructive" 
              : isLowTime 
                ? "bg-yellow-500/10 border-yellow-500 text-yellow-600 dark:text-yellow-400" 
                : "bg-accent/10 border-accent text-accent-foreground"
          }`}
        >
          {isCriticalTime ? (
            <AlertTriangle className="h-6 w-6 animate-pulse" />
          ) : (
            <Clock className={`h-6 w-6 ${isLowTime ? "animate-pulse" : ""}`} />
          )}
          <div className="text-center">
            <p className="text-sm font-medium opacity-80">Time Remaining</p>
            <p className={`text-3xl font-mono font-bold ${isCriticalTime ? "animate-pulse" : ""}`}>
              {formatTime(timeRemaining)}
            </p>
          </div>
          {isLowTime && (
            <p className="text-sm font-medium">
              {isCriticalTime ? "Hurry! Time almost up!" : "Less than 5 minutes left!"}
            </p>
          )}
        </motion.div>
      )}

      {/* Progress bar for current step */}
      <div className="w-full bg-muted rounded-full h-2 mb-6">
        <motion.div
          className="bg-accent h-2 rounded-full"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="space-y-6">
        {currentQuestions.map((question, index) => (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card p-6 rounded-xl shadow-card border border-border/50"
          >
            <div className="flex items-start gap-4 mb-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold">
                {startIndex + index + 1}
              </span>
              <div className="flex-1">
                <p className="text-foreground font-medium mb-1">
                  {question.question}
                </p>
                <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded-full">
                  {question.category}
                </span>
              </div>
            </div>
            <div className="ml-12">{renderQuestion(question)}</div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end items-center gap-4 pt-6 border-t border-border">
        <Button variant="secondary" size="sm">
          <Save className="h-4 w-4 mr-2" />
          Save Progress
        </Button>

        <Button variant="hero" onClick={handleNextPage}>
          {endIndex < questions.length ? "Next" : step === 1 ? "Continue to Advanced Questions" : "Proceed to Booking"}
          <ArrowRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};

export default AssessmentQuestions;
