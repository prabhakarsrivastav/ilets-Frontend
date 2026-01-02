import { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AssessmentProgress from "@/components/assessment/AssessmentProgress";
import PersonalInfoForm from "@/components/assessment/PersonalInfoForm";
import AudioCheck from "@/components/assessment/AudioCheck";
import ListeningTest from "@/components/assessment/ListeningTest";
import ReadingTest from "@/components/assessment/ReadingTest";
import WritingTest from "@/components/assessment/WritingTest";
import BookingCalendar from "@/components/assessment/BookingCalendar";
import BookingConfirmation from "@/components/assessment/BookingConfirmation";
import SpeakingDisclaimer from "@/components/assessment/SpeakingDisclaimer";
import FullscreenWarning from "@/components/assessment/FullscreenWarning";
import { 
  createAssessmentSession, 
  updateAssessmentProgress,
  AssessmentSession 
} from "@/services/apiService";
import { useToast } from "@/hooks/use-toast";
import { useFullscreen } from "@/hooks/useFullscreen";


const steps = [
  "Personal Info",
  "Audio Check",
  "Listening Test",
  "Reading Test",
  "Writing Test",
  "Book Speaking Test"
];

const Assessment = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [personalInfo, setPersonalInfo] = useState<Record<string, string>>({});
  const [booking, setBooking] = useState<{ date: Date; time: string; type: string } | null>(null);
  const [assessmentSession, setAssessmentSession] = useState<AssessmentSession | null>(null);
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, string>>({});
  const [readingAnswers, setReadingAnswers] = useState<Record<string, string>>({});
  const [writingAnswers, setWritingAnswers] = useState<Record<number, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { isFullscreen, exitAttempted, enterFullscreen, exitFullscreen, dismissWarning } = useFullscreen();

  // Test is in progress if currentStep is 2-5 (Audio Check, Listening, Reading, Writing)
  const isTestInProgress = currentStep >= 2 && currentStep <= 6;

  // Handle re-entering fullscreen
  const handleReEnterFullscreen = () => {
    dismissWarning();
    enterFullscreen();
  };

  // Handle leaving the test
  const handleLeaveTest = () => {
    dismissWarning();
    exitFullscreen();
  };

  // Exit fullscreen when test is complete (booking step or confirmation)
  useEffect(() => {
    if (currentStep >= 6 && isFullscreen) {
      exitFullscreen();
    }
  }, [currentStep, isFullscreen, exitFullscreen]);

  const handlePersonalInfoSubmit = async (data: Record<string, string>) => {
    setIsSubmitting(true);
    try {
      // Try to create assessment session in backend
      const session = await createAssessmentSession({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        examType: data.examType,
      });
      console.log('Assessment session created:', session);
      setAssessmentSession(session);
    } catch (error) {
      console.error('Failed to create assessment session:', error);
      // Show warning but continue anyway - backend might be unavailable
      toast({
        title: "Note",
        description: "Could not save to server. Your progress may not be saved, but you can continue with the assessment.",
        variant: "default",
      });
    }
    
    // Proceed to audio check (fullscreen is handled by AudioCheck component)
    setPersonalInfo(data);
    setCurrentStep(2); // Go to Audio Check
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsSubmitting(false);
  };

  const handleAudioCheckComplete = () => {
    // AudioCheck already handles fullscreen, just proceed to listening
    setCurrentStep(3); // Go to Listening Test
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleListeningComplete = async (answers: Record<string, string>) => {
    setListeningAnswers(answers);
    if (assessmentSession) {
      console.log('Updating listening progress for session:', assessmentSession.id);
      try {
        const result = await updateAssessmentProgress(assessmentSession.id, {
          currentStep: 4, // Moving to Reading
          completedSection: 'listening',
          answers,
        });
        console.log('Listening progress updated:', result);
      } catch (error) {
        console.error('Failed to save listening progress:', error);
      }
    } else {
      console.log('No assessment session - skipping progress update');
    }
    setCurrentStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReadingComplete = async (answers: Record<string, string>) => {
    setReadingAnswers(answers);
    if (assessmentSession) {
      try {
        await updateAssessmentProgress(assessmentSession.id, {
          currentStep: 5, // Moving to Writing
          completedSection: 'reading',
          answers,
        });
      } catch (error) {
        console.error('Failed to save reading progress:', error);
      }
    }
    setCurrentStep(5);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWritingComplete = async (answers: Record<number, string>) => {
    setWritingAnswers(answers);
    if (assessmentSession) {
      try {
        await updateAssessmentProgress(assessmentSession.id, {
          currentStep: 6, // Moving to Speaking Disclaimer
          completedSection: 'writing',
          answers,
        });
      } catch (error) {
        console.error('Failed to save writing progress:', error);
      }
    }
    setCurrentStep(6); // Go to Speaking Disclaimer
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSpeakingDisclaimerSubmit = () => {
    setCurrentStep(7); // Go to Booking Calendar
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBookingConfirm = async (bookingData: { 
    date: Date; 
    time: string; 
    type: string;
    country: string;
    age: string;
    preferredLanguage: string;
    purpose: string;
    scheduleId?: string;
    slotIndex?: number;
    isCustom?: boolean;
    customRequest?: {
      requestedDates: Date[];
      requestedTimes: string[];
      message: string;
    };
  }) => {
    const { country, age, preferredLanguage, purpose, scheduleId, slotIndex, isCustom, customRequest, ...bookingInfo } = bookingData;
    setPersonalInfo(prev => ({ ...prev, country, age, preferredLanguage, purpose }));
    setBooking(bookingInfo);
    
    // Submit booking to backend
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    
    try {
      // Prepare guest info from personal info form
      const guestInfo = {
        fullName: personalInfo.fullName || '',
        email: personalInfo.email || '',
        phone: personalInfo.phone || '',
      };
      
      if (isCustom && customRequest) {
        // Custom appointment request
        const response = await fetch(`${API_URL}/api/bookings/custom`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            guestInfo,
            requestedDates: customRequest.requestedDates.map(d => d.toISOString()),
            requestedTimes: customRequest.requestedTimes,
            message: customRequest.message,
            details: {
              country,
              age,
              preferredLanguage,
              purpose,
              consultationType: bookingData.type,
            },
          }),
        });
        
        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message);
        }
        
        toast({
          title: "Custom Request Submitted",
          description: "Your custom appointment request has been submitted. The admin will review and confirm.",
        });
      } else {
        // Standard booking from scheduled slot
        const response = await fetch(`${API_URL}/api/bookings`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            scheduleId,
            slotIndex,
            guestInfo,
            date: bookingData.date.toISOString(),
            timeSlot: {
              startTime: bookingData.time.split(' - ')[0],
              endTime: bookingData.time.split(' - ')[1] || bookingData.time,
            },
            details: {
              country,
              age,
              preferredLanguage,
              purpose,
              consultationType: bookingData.type,
            },
          }),
        });
        
        const data = await response.json();
        if (!data.success) {
          throw new Error(data.message);
        }
        
        toast({
          title: "Booking Confirmed",
          description: "Your speaking assessment has been booked successfully!",
        });
      }
    } catch (error: any) {
      console.error('Failed to submit booking:', error);
      toast({
        title: "Booking Saved Locally",
        description: "Could not save to server, but your booking details have been recorded.",
        variant: "default",
      });
    }
    
    if (assessmentSession) {
      try {
        await updateAssessmentProgress(assessmentSession.id, {
          currentStep: 8, // Completed - Confirmation
          completedSection: 'speaking',
          booking: {
            date: bookingData.date.toISOString(),
            time: bookingData.time,
            type: bookingData.type,
          },
        });
      } catch (error) {
        console.error('Failed to save speaking booking:', error);
      }
    }
    
    setCurrentStep(8);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <PersonalInfoForm
            data={personalInfo}
            onNext={handlePersonalInfoSubmit}
            isSubmitting={isSubmitting}
          />
        );
      case 2:
        return (
          <AudioCheck onNext={handleAudioCheckComplete} />
        );
      case 3:
        return (
          <ListeningTest
            examType={personalInfo.examType || "General"}
            onNext={handleListeningComplete}
          />
        );
      case 4:
        return (
          <ReadingTest
            examType={personalInfo.examType || "General"}
            onNext={handleReadingComplete}
          />
        );
      case 5:
        return (
          <WritingTest
            examType={personalInfo.examType || "General"}
            onNext={handleWritingComplete}
          />
        );
      case 6:
        return (
          <SpeakingDisclaimer onSubmit={handleSpeakingDisclaimerSubmit} />
        );
      case 7:
        return (
          <BookingCalendar
            onConfirm={handleBookingConfirm}
          />
        );
      case 8:
        return booking ? (
          <BookingConfirmation booking={booking} personalInfo={personalInfo} />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Free Immigration Assessment | one-EKA Solutions</title>
        <meta
          name="description"
          content="Take our free Canadian immigration assessment to discover your eligibility and best pathway to Canada."
        />
      </Helmet>

      {/* Fullscreen Warning Modal */}
      <FullscreenWarning 
        isVisible={isTestInProgress && exitAttempted && !isFullscreen}
        onReEnterFullscreen={handleReEnterFullscreen}
        onLeaveTest={handleLeaveTest}
      />

      <div className="min-h-screen bg-background relative overflow-hidden flex flex-col assessment-athiti">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 via-primary/5 to-transparent pointer-events-none" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-40 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
        
        {/* Hide header/footer in fullscreen test mode */}
        {!isTestInProgress && <Header />}
        
        {/* Test components (steps 3-5) render full page without wrapper */}
        {isTestInProgress && currentStep >= 3 && currentStep <= 5 ? (
          <div className="flex-grow relative z-10">
            {/* Header with logos and progress */}
            <div className="px-2 py-2 md:py-3 bg-white/80 backdrop-blur-sm border-b sticky top-0 z-40 pr-0 lg:pr-[340px]">
              <div className="max-w-full px-1 md:px-2">
                {/* IELTS Logo and Progress Bar on same row */}
                <div className="flex items-center gap-2 md:gap-4">
                  <img src="/logoilets.png" alt="IELTS Logo" className="h-10 md:h-16 lg:h-20 object-contain flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <AssessmentProgress
                      currentStep={currentStep}
                      totalSteps={6}
                      steps={steps}
                    />
                  </div>
                  <img src="/canada.png" alt="Canada" className="h-12 md:h-20 lg:h-24 object-contain flex-shrink-0" />
                </div>
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {renderStep()}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <main className={`flex-grow ${isTestInProgress ? 'pt-8' : 'pt-32'} pb-20 px-4 relative z-10`}>
            <div className="container mx-auto max-w-5xl">
              
              {/* Header Section - Hidden during fullscreen test */}
              {!isTestInProgress && (
                <div className="text-center mb-12">
                  {/* Logo row */}
                  <div className="flex items-center justify-between mb-8">
                    <img src="/logoilets.png" alt="IELTS Logo" className="h-12 md:h-14 object-contain" />
                    <img src="/logo.png" alt="one-EKA Logo" className="h-12 md:h-14 object-contain" />
                  </div>
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-bold text-primary mb-4"
                    style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}
                  >
                    Immigration Assessment
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-muted-foreground max-w-2xl mx-auto"
                  >
                    Complete our comprehensive assessment to discover your best pathway to Canadian immigration.
                  </motion.p>
                </div>
              )}

              {/* Progress Indicator */}
              {currentStep < 7 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-10"
                >
                  <AssessmentProgress
                    currentStep={currentStep}
                    totalSteps={6}
                    steps={steps}
                  />
                </motion.div>
              )}

              {/* Form Container - Only for non-test steps */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-card/50 backdrop-blur-xl rounded-3xl p-6 md:p-12 shadow-elegant border border-white/20 relative overflow-hidden"
              >
                {/* Decorative top border */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-50" />
                
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {renderStep()}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </main>
        )}
        {!isTestInProgress && <Footer />}
      </div>
    </>
  );
};

export default Assessment;
