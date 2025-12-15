import { motion, AnimatePresence } from "framer-motion";
import { Monitor, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface FullscreenWarningProps {
  isVisible: boolean;
  onReEnterFullscreen: () => void;
  onLeaveTest?: () => void;
}

const FullscreenWarning = ({ isVisible, onReEnterFullscreen, onLeaveTest }: FullscreenWarningProps) => {
  const navigate = useNavigate();

  const handleLeaveTest = () => {
    if (onLeaveTest) {
      onLeaveTest();
    }
    navigate('/');
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", damping: 30, stiffness: 400 }}
          className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-sm w-full overflow-hidden"
        >
          {/* Top accent bar - Red */}
          <div className="h-1 bg-red-600" />
          
          <div className="p-6">
            {/* Icon and Title Row */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                <Monitor className="w-5 h-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Fullscreen Required
                </h3>
                <p className="text-sm text-slate-500">
                  Test mode is active
                </p>
              </div>
            </div>

            {/* Message */}
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-5 leading-relaxed">
              Please remain in fullscreen mode for a fair testing environment. Your progress is saved.
            </p>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={onReEnterFullscreen}
                className="flex-1 h-10 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg"
              >
                <Monitor className="w-4 h-4 mr-2" />
                Continue
              </Button>
              
              <Button
                onClick={handleLeaveTest}
                variant="ghost"
                className="h-10 px-4 text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4 mr-1" />
                Exit
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FullscreenWarning;
