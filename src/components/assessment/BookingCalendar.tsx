import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format, addDays, startOfWeek, isSameDay, parseISO } from "date-fns";
import { Calendar, Clock, Video, ChevronLeft, ChevronRight, Globe, Languages, Target, MessageSquare, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TimeSlot {
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

interface Schedule {
  _id: string;
  date: string;
  timeSlots: TimeSlot[];
  timezone: string;
}

interface BookingCalendarProps {
  onConfirm: (booking: { 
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
  }) => void;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const BookingCalendar = ({ onConfirm }: BookingCalendarProps) => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  const [selectedScheduleId, setSelectedScheduleId] = useState<string | null>(null);
  const [consultationType, setConsultationType] = useState<string>("video");
  const [timezone, setTimezone] = useState("Canada/Eastern");
  
  // Available schedules from backend
  const [availableSchedules, setAvailableSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Custom appointment mode
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [customDates, setCustomDates] = useState<Date[]>([]);
  const [customTimePreference, setCustomTimePreference] = useState<string>("");
  const [customMessage, setCustomMessage] = useState("");
  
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
  
  const timePreferences = [
    "Morning (9:00 AM - 12:00 PM)",
    "Afternoon (12:00 PM - 5:00 PM)",
    "Evening (5:00 PM - 8:00 PM)",
    "Flexible / Any time"
  ];

  useEffect(() => {
    fetchAvailableSchedules();
  }, []);

  const fetchAvailableSchedules = async () => {
    try {
      const response = await fetch(`${API_URL}/api/schedules/available`);
      const data = await response.json();
      if (data.success) {
        setAvailableSchedules(data.data);
      }
    } catch (error) {
      console.error("Error fetching schedules:", error);
    } finally {
      setLoading(false);
    }
  };

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  // Get schedule for a specific date
  const getScheduleForDate = (date: Date) => {
    return availableSchedules.find(s => isSameDay(parseISO(s.date), date));
  };

  // Get available time slots for selected date
  const getAvailableSlots = () => {
    if (!selectedDate) return [];
    const schedule = getScheduleForDate(selectedDate);
    if (!schedule) return [];
    return schedule.timeSlots.filter(slot => !slot.isBooked);
  };

  // Check if a date has available slots
  const hasAvailableSlots = (date: Date) => {
    const schedule = getScheduleForDate(date);
    if (!schedule) return false;
    return schedule.timeSlots.some(slot => !slot.isBooked);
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

  const handleDateSelect = (day: Date) => {
    const schedule = getScheduleForDate(day);
    setSelectedDate(day);
    setSelectedTime(null);
    setSelectedSlotIndex(null);
    setSelectedScheduleId(schedule?._id || null);
  };

  const handleTimeSelect = (slot: TimeSlot, index: number) => {
    setSelectedTime(`${slot.startTime} - ${slot.endTime}`);
    setSelectedSlotIndex(index);
  };

  const handleCustomDateToggle = (date: Date) => {
    const exists = customDates.some(d => isSameDay(d, date));
    if (exists) {
      setCustomDates(customDates.filter(d => !isSameDay(d, date)));
    } else if (customDates.length < 3) {
      setCustomDates([...customDates, date]);
    }
  };

  const handleConfirm = () => {
    if (isCustomMode) {
      // Custom appointment request
      if (customDates.length > 0 && country && age && preferredLanguage && purpose) {
        onConfirm({
          date: customDates[0],
          time: customTimePreference || "TBD",
          type: consultationType,
          country,
          age,
          preferredLanguage,
          purpose,
          isCustom: true,
          customRequest: {
            requestedDates: customDates,
            requestedTimes: customTimePreference ? [customTimePreference] : [],
            message: customMessage,
          },
        });
      }
    } else {
      // Standard booking
      if (selectedDate && selectedTime && country && age && preferredLanguage && purpose && selectedScheduleId !== null && selectedSlotIndex !== null) {
        onConfirm({
          date: selectedDate,
          time: selectedTime,
          type: consultationType,
          country,
          age,
          preferredLanguage,
          purpose,
          scheduleId: selectedScheduleId,
          slotIndex: selectedSlotIndex,
        });
      }
    }
  };

  const consultationTypes = [
    { value: "video", label: "Video Call", icon: Video },
  ];

  const availableSlots = getAvailableSlots();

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

      {/* Custom Appointment Toggle */}
      <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CalendarPlus className="h-5 w-5 text-accent" />
            <div>
              <h3 className="font-semibold text-foreground">Can't find a suitable time?</h3>
              <p className="text-sm text-muted-foreground">Request a custom appointment</p>
            </div>
          </div>
          <Switch
            checked={isCustomMode}
            onCheckedChange={(checked) => {
              setIsCustomMode(checked);
              setSelectedDate(null);
              setSelectedTime(null);
              setCustomDates([]);
            }}
          />
        </div>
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

      {/* Calendar - Standard Mode */}
      {!isCustomMode && (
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

          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              Loading available slots...
            </div>
          ) : availableSchedules.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">No scheduled slots available at the moment.</p>
              <p className="text-sm text-muted-foreground">Please use the custom appointment option above to request a specific time.</p>
            </div>
          ) : (
            <>
              {/* Week Days */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {weekDays.map((day) => {
                  const hasSlots = hasAvailableSlots(day);
                  const isDisabled = isPastDate(day) || !hasSlots;
                  const isSelected = selectedDate && isSameDay(day, selectedDate);

                  return (
                    <button
                      key={day.toISOString()}
                      disabled={isDisabled}
                      onClick={() => handleDateSelect(day)}
                      className={`p-3 rounded-xl text-center transition-all ${
                        isDisabled
                          ? "opacity-50 cursor-not-allowed bg-muted"
                          : isSelected
                          ? "bg-accent text-accent-foreground shadow-md"
                          : hasSlots
                          ? "bg-secondary hover:bg-secondary/80 ring-2 ring-accent/30"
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
                      {hasSlots && !isDisabled && (
                        <div className="w-2 h-2 rounded-full bg-accent mx-auto mt-1" />
                      )}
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
                  {availableSlots.length === 0 ? (
                    <p className="text-muted-foreground text-center py-4">
                      No available slots for this date
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                      {availableSlots.map((slot, index) => {
                        const timeLabel = `${slot.startTime} - ${slot.endTime}`;
                        const isSelected = selectedTime === timeLabel;

                        return (
                          <button
                            key={index}
                            onClick={() => handleTimeSelect(slot, index)}
                            className={`p-3 rounded-lg text-sm font-medium transition-all ${
                              isSelected
                                ? "bg-accent text-accent-foreground shadow-md"
                                : "bg-secondary hover:bg-secondary/80"
                            }`}
                          >
                            {slot.startTime}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}
            </>
          )}
        </div>
      )}

      {/* Custom Appointment Mode */}
      {isCustomMode && (
        <div className="bg-card rounded-xl p-6 shadow-card border border-accent/30 bg-accent/5">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <MessageSquare className="h-5 w-5 text-accent" />
            Request Custom Appointment
          </h3>
          
          <div className="space-y-6">
            {/* Date Selection for Custom */}
            <div>
              <Label className="mb-2 block">Select your preferred dates (up to 3)</Label>
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentWeek(addDays(currentWeek, -7))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground">
                  {format(weekStart, "MMM d")} - {format(addDays(weekStart, 6), "MMM d, yyyy")}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentWeek(addDays(currentWeek, 7))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day) => {
                  const isDisabled = isPastDate(day);
                  const isSelected = customDates.some(d => isSameDay(d, day));

                  return (
                    <button
                      key={day.toISOString()}
                      disabled={isDisabled}
                      onClick={() => handleCustomDateToggle(day)}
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
              {customDates.length > 0 && (
                <p className="text-sm text-accent mt-2">
                  Selected: {customDates.map(d => format(d, "MMM d")).join(", ")}
                </p>
              )}
            </div>

            {/* Time Preference */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                Preferred Time
              </Label>
              <Select value={customTimePreference} onValueChange={setCustomTimePreference}>
                <SelectTrigger className="bg-card">
                  <SelectValue placeholder="Select preferred time" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {timePreferences.map((t) => (
                    <SelectItem key={t} value={t}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />
                Additional Message (Optional)
              </Label>
              <Textarea
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                placeholder="Let us know about your availability or any special requirements..."
                className="bg-card min-h-24"
              />
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      {((selectedDate && selectedTime && !isCustomMode) || (isCustomMode && customDates.length > 0)) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary/5 rounded-xl p-6 border border-primary/20"
        >
          <h3 className="font-semibold text-foreground mb-4">
            {isCustomMode ? "Custom Request Summary" : "Booking Summary"}
          </h3>
          <div className="space-y-2 text-sm">
            {isCustomMode ? (
              <>
                <p>
                  <span className="text-muted-foreground">Preferred Dates:</span>{" "}
                  <span className="text-foreground font-medium">
                    {customDates.map(d => format(d, "MMM d, yyyy")).join(", ")}
                  </span>
                </p>
                {customTimePreference && (
                  <p>
                    <span className="text-muted-foreground">Time Preference:</span>{" "}
                    <span className="text-foreground font-medium">{customTimePreference}</span>
                  </p>
                )}
              </>
            ) : (
              <>
                <p>
                  <span className="text-muted-foreground">Date:</span>{" "}
                  <span className="text-foreground font-medium">
                    {format(selectedDate!, "EEEE, MMMM d, yyyy")}
                  </span>
                </p>
                <p>
                  <span className="text-muted-foreground">Time:</span>{" "}
                  <span className="text-foreground font-medium">{selectedTime}</span>
                </p>
              </>
            )}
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
          disabled={
            isCustomMode
              ? customDates.length === 0 || !country || !age || !preferredLanguage || !purpose
              : !selectedDate || !selectedTime || !country || !age || !preferredLanguage || !purpose
          }
        >
          {isCustomMode ? "Submit Custom Request" : "Confirm Booking"}
        </Button>
      </div>
    </motion.div>
  );
};

export default BookingCalendar;
