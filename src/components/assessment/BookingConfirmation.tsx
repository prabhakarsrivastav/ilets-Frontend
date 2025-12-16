import { motion } from "framer-motion";
import { format } from "date-fns";
import { CheckCircle2, Calendar, Clock, Video, Phone, MapPin, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BookingConfirmationProps {
  booking: {
    date: Date;
    time: string;
    type: string;
  };
  personalInfo: Record<string, string>;
}

const BookingConfirmation = ({ booking, personalInfo }: BookingConfirmationProps) => {
  const getTypeIcon = () => {
    switch (booking.type) {
      case "video":
        return Video;
      case "phone":
        return Phone;
      default:
        return MapPin;
    }
  };

  const TypeIcon = getTypeIcon();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      {/* Success Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="mb-8"
      >
        <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle2 className="h-14 w-14 text-green-600" />
        </div>
      </motion.div>

      {/* Confirmation Message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-8"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4" style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}>
          Booking Confirmed!
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Your consultation has been scheduled with{" "}
          <span className="text-foreground font-semibold">L. B. Sanders</span>{" "}
          (RCIC #R712724)
        </p>
      </motion.div>

      {/* Booking Details Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-card rounded-2xl shadow-card border border-border/50 p-8 max-w-lg mx-auto mb-8"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Calendar className="h-6 w-6 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="text-foreground font-semibold">
                {format(booking.date, "EEEE, MMMM d, yyyy")}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Clock className="h-6 w-6 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="text-foreground font-semibold">{booking.time}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <TypeIcon className="h-6 w-6 text-accent" />
            </div>
            <div className="text-left">
              <p className="text-sm text-muted-foreground">Consultation Type</p>
              <p className="text-foreground font-semibold capitalize">
                {booking.type === "inperson" ? "In Person" : booking.type} Consultation
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <div className="text-left flex-1">
              <p className="text-sm text-muted-foreground">Confirmation sent to</p>
              <p className="text-foreground font-semibold">{personalInfo.email}</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Important Notice */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gold/10 rounded-xl p-6 max-w-lg mx-auto mb-8 border border-gold/20"
      >
        <p className="text-sm text-foreground">
          <span className="font-semibold">Important:</span> Please check your email for 
          detailed instructions and any documents you may need to prepare for your consultation.
        </p>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <Button variant="outline" size="lg" asChild>
          <Link to="/">
            Return to Home
          </Link>
        </Button>
        <Button variant="hero" size="lg" asChild>
          <a href={`mailto:info@one-eka.ca?subject=Consultation Follow-up - ${personalInfo.fullName}`}>
            Contact Us
            <ArrowRight className="h-4 w-4 ml-2" />
          </a>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default BookingConfirmation;
