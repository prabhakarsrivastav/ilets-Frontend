import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Volume2, VolumeX, Play, Pause, CheckCircle2, Info, Mic, Square } from "lucide-react";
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

  // Mic test state
  const [isRecording, setIsRecording] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [recordedAudio, setRecordedAudio] = useState<string | null>(null);
  const [isPlayingRecording, setIsPlayingRecording] = useState(false);
  const [micWorks, setMicWorks] = useState(false);
  const [hasDoneMicTest, setHasDoneMicTest] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const playbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const peakLevelRef = useRef<number>(0);
  const isRecordingRef = useRef<boolean>(false);

  const { enterFullscreen } = useFullscreen();

  // Enter fullscreen and setup mic when component mounts
  useEffect(() => {
    enterFullscreen();
    setupMicrophone();
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, [enterFullscreen]);

  const setupMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      audioContextRef.current = new AudioContext();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      analyzerRef.current = audioContextRef.current.createAnalyser();
      analyzerRef.current.fftSize = 256;
      source.connect(analyzerRef.current);

      monitorMicLevel();
    } catch (error) {
      console.error('Failed to setup microphone:', error);
    }
  };

  const monitorMicLevel = () => {
    if (!analyzerRef.current) return;

    const dataArray = new Uint8Array(analyzerRef.current.frequencyBinCount);
    
    const updateLevel = () => {
      if (!analyzerRef.current) return;
      
      analyzerRef.current.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
      const level = Math.min(100, (average / 128) * 100);
      setMicLevel(level);
      
      // Track peak level during recording using ref
      if (isRecordingRef.current && level > peakLevelRef.current) {
        peakLevelRef.current = level;
      }
      
      animationFrameRef.current = requestAnimationFrame(updateLevel);
    };
    
    updateLevel();
  };

  // Start recording
  const startRecording = () => {
    if (!streamRef.current) return;

    recordedChunksRef.current = [];
    peakLevelRef.current = 0;
    isRecordingRef.current = true;
    
    const mediaRecorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = mediaRecorder;

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        recordedChunksRef.current.push(event.data);
      }
    };

    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunksRef.current, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedAudio(url);
      setHasDoneMicTest(true);
      
      // Mic works if peak level was above 5 (very low threshold)
      const detected = peakLevelRef.current > 5;
      console.log('Peak level during recording:', peakLevelRef.current, 'Mic works:', detected);
      setMicWorks(detected);
    };

    mediaRecorder.start();
    setIsRecording(true);

    // Auto-stop after 5 seconds
    setTimeout(() => {
      if (mediaRecorderRef.current?.state === 'recording') {
        stopRecording();
      }
    }, 5000);
  };

  // Stop recording
  const stopRecording = () => {
    isRecordingRef.current = false;
    if (mediaRecorderRef.current?.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  // Play recorded audio
  const playRecording = () => {
    if (!recordedAudio) return;

    if (playbackAudioRef.current) {
      playbackAudioRef.current.pause();
    }

    playbackAudioRef.current = new Audio(recordedAudio);
    playbackAudioRef.current.onended = () => setIsPlayingRecording(false);
    playbackAudioRef.current.play();
    setIsPlayingRecording(true);
  };

  // Cleanup recorded audio URL
  useEffect(() => {
    return () => {
      if (recordedAudio) {
        URL.revokeObjectURL(recordedAudio);
      }
    };
  }, [recordedAudio]);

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

  const canProceed = hasListened && canHear && hasDoneMicTest && micWorks;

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
          Audio & Microphone Check
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Verify your audio and microphone are working before the test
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

      {/* Microphone Test Card */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
            <Mic className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Microphone Test</h3>
            <p className="text-sm text-slate-500">Record a short clip to test your mic</p>
          </div>
          {hasDoneMicTest && (
            micWorks ? (
              <CheckCircle2 className="w-5 h-5 text-green-600 ml-auto" />
            ) : (
              <div className="ml-auto text-xs text-red-600 font-medium">No audio detected</div>
            )
          )}
        </div>

        {/* Mic Level Indicator */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs text-slate-500 w-16">Mic Level</span>
          <div className="flex-1 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 transition-all duration-75"
              style={{ width: `${micLevel}%` }}
            />
          </div>
        </div>

        {/* Record Controls */}
        <div className="flex items-center gap-3">
          {!isRecording ? (
            <Button
              onClick={startRecording}
              className="bg-red-600 hover:bg-red-700 text-white"
              disabled={isPlayingRecording}
            >
              <Mic className="w-4 h-4 mr-2" />
              {hasDoneMicTest ? 'Record Again' : 'Record (5s)'}
            </Button>
          ) : (
            <Button
              onClick={stopRecording}
              variant="outline"
              className="border-red-600 text-red-600"
            >
              <Square className="w-4 h-4 mr-2" />
              Stop Recording
            </Button>
          )}

          {recordedAudio && !isRecording && (
            <Button
              onClick={playRecording}
              variant="outline"
              disabled={isPlayingRecording}
            >
              <Play className="w-4 h-4 mr-2" />
              {isPlayingRecording ? 'Playing...' : 'Play Back'}
            </Button>
          )}
        </div>

        {isRecording && (
          <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            Recording... Speak now
          </div>
        )}

        {hasDoneMicTest && !micWorks && !isRecording && (
          <div className="mt-3 text-sm text-amber-600">
            We couldn't detect audio. Please try recording again and speak louder.
          </div>
        )}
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
