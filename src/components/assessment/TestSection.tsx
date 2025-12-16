import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Timer from "./Timer";

interface TestSectionProps {
  title: string;
  description: string;
  onNext: () => void;
}

const TestSection = ({ title, description, onNext }: TestSectionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 text-center"
    >
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2" style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}>
          {title}
        </h2>
        <p className="text-muted-foreground">
          {description}
        </p>
      </div>

      <Timer onTimeUp={onNext} />

      <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
        <p className="text-lg mb-6">Test content for {title} will appear here.</p>
        <Button onClick={onNext} variant="hero" size="lg">
          Complete {title}
        </Button>
      </div>
    </motion.div>
  );
};

export default TestSection;
