import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Volume2, Play, Pause, CheckCircle2, Info } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useFullscreen } from "@/hooks/useFullscreen";

interface AudioCheckProps {
  onNext: () => void;
}

const AudioCheck = ({ onNext }: AudioCheckProps) => {
  // Speaker test state
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasListened, setHasListened] = useState(false);
  const [canHear, setCanHear] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const { enterFullscreen } = useFullscreen();

  // Enter fullscreen when component mounts
  useEffect(() => {
    enterFullscreen();
  }, [enterFullscreen]);



  // Speaker test handlers
  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setHasListened(true);
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const canProceed = hasListened && canHear;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-5 max-w-2xl mx-auto"
    >
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2" style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}>
          Audio Check
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Verify your audio is working before the test
        </p>
      </div>

      {/* Speaker Test Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
            <Volume2 className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Speaker Test</h3>
            <p className="text-sm text-slate-500">Play audio to test your speakers</p>
          </div>
          {hasListened && (
            <CheckCircle2 className="w-5 h-5 text-green-600 ml-auto" />
          )}
        </div>

        <audio ref={audioRef} src="/test_audio.mp3" preload="metadata" />

        <div className="flex items-center gap-4">
          <Button
            onClick={togglePlayPause}
            size="icon"
            className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 text-white"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </Button>

          <div className="flex-1 flex items-center gap-2">
            <span className="text-xs font-mono text-slate-500 w-8">{formatTime(currentTime)}</span>
            <Progress value={progress} className="h-1.5 flex-1" />
            <span className="text-xs font-mono text-slate-500 w-8">{formatTime(duration)}</span>
          </div>
        </div>
      </div>



      {/* Speaker Confirmation */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-start gap-3">
          <Checkbox 
            id="audio-confirm"
            checked={canHear}
            onCheckedChange={(checked) => setCanHear(checked === true)}
            disabled={!hasListened}
            className="mt-0.5 border-red-300 data-[state=checked]:bg-red-600 data-[state=checked]:border-red-600"
          />
          <Label 
            htmlFor="audio-confirm" 
            className={`text-sm cursor-pointer leading-relaxed ${!hasListened ? 'text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}
          >
            I can hear the audio clearly
          </Label>
        </div>
      </div>

      {/* Notice */}
      <div className="flex items-start gap-3 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-lg p-4">
        <Info className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-red-800 dark:text-red-200">
          <strong>Important:</strong> The test cannot be paused once started. Ensure you're in a quiet environment.
        </p>
      </div>

      {/* Continue Button */}
      <div className="flex justify-center pt-2">
        <Button
          onClick={onNext}
          disabled={!canProceed}
          size="lg"
          className="min-w-[200px] bg-red-600 hover:bg-red-700 text-white disabled:bg-slate-300 disabled:text-slate-500"
        >
          {canProceed ? "Start Test" : "Complete All Checks"}
        </Button>
      </div>
    </motion.div>
  );
};

export default AudioCheck;
