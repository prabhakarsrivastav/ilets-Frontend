import { Button } from "@/components/ui/button";
import { Mic, Info } from "lucide-react";

interface SpeakingDisclaimerProps {
  onSubmit: () => void;
}

const SpeakingDisclaimer = ({ onSubmit }: SpeakingDisclaimerProps) => {
  return (
    <div className="min-h-screen bg-gray-50/50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg border p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mic className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">IELTS Speaking Test</h1>
          <p className="text-muted-foreground">Important Information</p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-blue-900 leading-relaxed">
              IELTS speaking practice will be carried out at the appointment that you book with Mr. Sanders. He will give you the results of the Listening, Reading and Writing tests at that meeting.
            </p>
          </div>
        </div>

        <Button 
          size="lg" 
          className="w-full h-14 text-lg font-semibold"
          onClick={onSubmit}
        >
          Submit Assessment
        </Button>
      </div>
    </div>
  );
};

export default SpeakingDisclaimer;
