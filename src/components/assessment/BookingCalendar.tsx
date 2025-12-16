import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { Calendar, Clock, Video, ChevronLeft, ChevronRight, Globe, Languages, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BookingCalendarProps {
  onConfirm: (booking: { 
    date: Date; 
    time: string; 
    type: string;
    country: string;
    age: string;
    preferredLanguage: string;
    purpose: string;
  }) => void;
}

const BookingCalendar = ({ onConfirm }: BookingCalendarProps) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [consultationType, setConsultationType] = useState<string>("video");
  const [timezone, setTimezone] = useState("Canada/Eastern");
  
  const [country, setCountry] = useState("");
  const [age, setAge] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("");
  const [purpose, setPurpose] = useState("");

  const countries = [
    "United States", "United Kingdom", "India", "China", "Philippines",
    "Nigeria", "Pakistan", "Brazil", "Mexico", "Other"
  ];

  const ageRanges = ["18-24", "25-34", "35-44", "45-54", "55+"];

  const languages = ["English", "French", "Both English and French"];

  const purposes = [
    "To pass the IELTS test",
    "To improve English skills",
    "General Educational",
    "Work in Canada",
    "Study in Canada",
    "Invest in Canada",
    "Immigrate to Canada",
    "Visit Canada",
    "Family Sponsorship",
  ];

  // useEffect(() => {
  //   const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  //   setTimezone(tz);
  // }, []);

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ];

  // Simulate some unavailable slots
  const unavailableSlots: Record<string, string[]> = {
    [format(addDays(weekStart, 1), "yyyy-MM-dd")]: ["9:00 AM", "10:00 AM"],
    [format(addDays(weekStart, 3), "yyyy-MM-dd")]: ["2:00 PM", "3:00 PM"],
  };

  const isSlotAvailable = (date: Date, time: string) => {
    const dateKey = format(date, "yyyy-MM-dd");
    return !unavailableSlots[dateKey]?.includes(time);
  };

  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const isWeekend = (date: Date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const handleConfirm = () => {
    if (selectedDate && selectedTime && country && age && preferredLanguage && purpose) {
      onConfirm({
        date: selectedDate,
        time: selectedTime,
        type: consultationType,
        country,
        age,
        preferredLanguage,
        purpose
      });
    }
  };

  const consultationTypes = [
    { value: "video", label: "Video Call", icon: Video },
  ];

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
          Book Your Consultation
        </h2>
        <p className="text-muted-foreground">
          Schedule a meeting with L. B. Sanders, RCIC #R712724
        </p>
        {timezone && (
          <p className="text-sm text-muted-foreground mt-2">
            Timezone: {timezone}
          </p>
        )}
      </div>

      {/* Additional Details */}
      <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 space-y-6">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Target className="h-5 w-5 text-accent" />
          Additional Details
        </h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Country */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              Country of Residence
            </Label>
            <Select value={country} onValueChange={setCountry}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Select your country" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {countries.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Age */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              Age Range
            </Label>
            <Select value={age} onValueChange={setAge}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Select your age range" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {ageRanges.map((a) => (
                  <SelectItem key={a} value={a}>
                    {a}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Preferred Language */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Languages className="h-4 w-4 text-muted-foreground" />
              Preferred Language
            </Label>
            <Select value={preferredLanguage} onValueChange={setPreferredLanguage}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {languages.map((l) => (
                  <SelectItem key={l} value={l}>
                    {l}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Purpose */}
          <div className="space-y-2">
            <Label className="flex items-center gap-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              Purpose of Consultation
            </Label>
            <Select value={purpose} onValueChange={setPurpose}>
              <SelectTrigger className="bg-card">
                <SelectValue placeholder="What brings you to us?" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                {purposes.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Consultation Type Selection */}
      <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5 text-accent" />
          Consultation Type
        </h3>
        <RadioGroup
          value={consultationType}
          onValueChange={setConsultationType}
          className="grid grid-cols-1 gap-4"
        >
          {consultationTypes.map(({ value, label, icon: Icon }) => (
            <div key={value}>
              <RadioGroupItem
                value={value}
                id={value}
                className="peer sr-only"
              />
              <Label
                htmlFor={value}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  consultationType === value
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <Icon className="h-6 w-6" />
                <span className="text-sm font-medium">{label}</span>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Calendar */}
      <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Clock className="h-5 w-5 text-accent" />
            Select Date & Time
          </h3>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(addDays(currentWeek, -7))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentWeek(addDays(currentWeek, 7))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Week Days */}
        <div className="grid grid-cols-7 gap-2 mb-6">
          {weekDays.map((day) => {
            const isDisabled = isPastDate(day) || isWeekend(day);
            const isSelected = selectedDate && isSameDay(day, selectedDate);

            return (
              <button
                key={day.toISOString()}
                disabled={isDisabled}
                onClick={() => {
                  setSelectedDate(day);
                  setSelectedTime(null);
                }}
                className={`p-3 rounded-xl text-center transition-all ${
                  isDisabled
                    ? "opacity-50 cursor-not-allowed bg-muted"
                    : isSelected
                    ? "bg-accent text-accent-foreground shadow-md"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                <p className="text-xs text-current opacity-70">
                  {format(day, "EEE")}
                </p>
                <p className="text-lg font-semibold">{format(day, "d")}</p>
                <p className="text-xs text-current opacity-70">
                  {format(day, "MMM")}
                </p>
              </button>
            );
          })}
        </div>

        {/* Time Slots */}
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-border pt-6"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Available times for {format(selectedDate, "EEEE, MMMM d")}
            </p>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map((time) => {
                const isAvailable = isSlotAvailable(selectedDate, time);
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    disabled={!isAvailable}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all ${
                      !isAvailable
                        ? "opacity-50 cursor-not-allowed bg-muted text-muted-foreground line-through"
                        : isSelected
                        ? "bg-accent text-accent-foreground shadow-md"
                        : "bg-secondary hover:bg-secondary/80"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Summary */}
      {selectedDate && selectedTime && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary/5 rounded-xl p-6 border border-primary/20"
        >
          <h3 className="font-semibold text-foreground mb-4">
            Booking Summary
          </h3>
          <div className="space-y-2 text-sm">
            <p>
              <span className="text-muted-foreground">Date:</span>{" "}
              <span className="text-foreground font-medium">
                {format(selectedDate, "EEEE, MMMM d, yyyy")}
              </span>
            </p>
            <p>
              <span className="text-muted-foreground">Time:</span>{" "}
              <span className="text-foreground font-medium">{selectedTime}</span>
            </p>
            <p>
              <span className="text-muted-foreground">Type:</span>{" "}
              <span className="text-foreground font-medium capitalize">
                {consultationType === "inperson" ? "In Person" : consultationType}
              </span>
            </p>
            <p>
              <span className="text-muted-foreground">Consultant:</span>{" "}
              <span className="text-foreground font-medium">
                L. B. Sanders, RCIC #R712724
              </span>
            </p>
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex justify-end pt-6 border-t border-border">
        <Button
          variant="hero"
          size="lg"
          onClick={handleConfirm}
          disabled={!selectedDate || !selectedTime || !country || !age || !preferredLanguage || !purpose}
        >
          Confirm Booking
        </Button>
      </div>
    </motion.div>
  );
};

export default BookingCalendar;
