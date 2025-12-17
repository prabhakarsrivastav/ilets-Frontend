import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Shield, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import FloatingBubbles from "@/components/ui/FloatingBubbles";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={ref} className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        style={{ y: backgroundY }}
      >
        <img
          src="https://images.unsplash.com/photo-1517935706615-2717063c2225?q=80&w=2500&auto=format&fit=crop"
          alt="Toronto skyline at sunset"
          className="w-full h-[130%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      </motion.div>

      {/* Floating Bubbles Effect */}
      <FloatingBubbles />

      {/* Decorative Elements */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 right-20 w-64 h-64 bg-gold/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          animate={{ 
            y: [0, 20, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{ 
            duration: 10, 
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Content */}
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 relative z-20 py-20">
        <motion.div 
          className="max-w-4xl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
              },
            },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } }
            }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-6 backdrop-blur-sm border border-accent-foreground/20">
              Regulated Canadian Immigration Consultant
            </span>
          </motion.div>

          <div className="overflow-hidden mb-6">
            <motion.h1
              variants={{
                hidden: { y: "100%" },
                visible: { 
                  y: 0,
                  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
                }
              }}
              className="text-5xl md:text-6xl lg:text-7xl text-primary-foreground font-bold leading-tight"
              style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}
            >
              <span className="lowercase">one</span>-<span className="uppercase">EKA</span> Solutions
            </motion.h1>
          </div>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.6, ease: "easeOut" }
              }
            }}
            className="text-xl md:text-3xl text-primary-foreground/90 mb-6 font-light tracking-wide"
          >
            IELTS Preparation • Work • Study
          </motion.p>

          <motion.p
            variants={{
              hidden: { opacity: 0 },
              visible: { 
                opacity: 1, 
                transition: { duration: 0.8, delay: 0.2 }
              }
            }}
            className="text-lg md:text-xl text-primary-foreground/80 mb-10 italic border-l-4 border-gold pl-4"
          >
            "Realize Your Legacy Through Us"
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
              }
            }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button variant="hero" size="xl" asChild className="group">
              <Link to="/assessment">
                Start Your Assessment
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/assessment">
                Book Consultation
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { 
                opacity: 1, 
                y: 0,
                transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
              }
            }}
            className="flex flex-wrap gap-6"
          >
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <Shield className="h-5 w-5 text-gold" />
              <span className="text-sm">RCIC Licensed #R712724</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <Award className="h-5 w-5 text-gold" />
              <span className="text-sm">Regulated Consultant</span>
            </div>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <Users className="h-5 w-5 text-gold" />
              <span className="text-sm">Trusted by Families Worldwide</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Immigration Services Card - Desktop */}
        <motion.a
          href="http://one-ekaconsultants.ca/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:block absolute right-12 top-[35%] -translate-y-1/2 w-80 backdrop-blur-md bg-white/10 p-6 rounded-2xl border border-white/20 cursor-pointer group hover:bg-white/20 hover:border-white/30 hover:shadow-2xl transition-all duration-500 shadow-xl"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          whileHover={{ scale: 1.02, y: -5 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
          
          <div className="relative z-10 flex items-start gap-4">
            <div className="flex-shrink-0">
              <img 
                src="/oneimi.png" 
                alt="One-EKA Immigration" 
                className="h-12 w-12 object-contain drop-shadow-md"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-gold transition-colors font-sans tracking-wide drop-shadow-sm">
                Need Immigration Help?
              </h3>
              <p className="text-sm text-gray-100/90 leading-relaxed font-light">
                Expert services for PR, Work Permits & Citizenship
              </p>
            </div>
          </div>
          
          <div className="relative z-10 mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gold font-bold uppercase tracking-wider">
            <span className="drop-shadow-sm">Visit one-EKA Consultants</span>
            <div className="bg-white/10 p-1.5 rounded-full group-hover:bg-gold group-hover:text-primary transition-all duration-300 backdrop-blur-sm">
              <ArrowRight className="h-3 w-3" />
            </div>
          </div>
        </motion.a>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex items-start justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 bg-primary-foreground/50 rounded-full"
          />
        </div>
      </motion.div>

      {/* Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 z-10 translate-y-[1px]">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-[60px] md:h-[100px] text-background fill-current">
          <path d="M0 0L48 8.875C96 17.75 192 35.5 288 44.375C384 53.25 480 53.25 576 44.375C672 35.5 768 17.75 864 17.75C960 17.75 1056 35.5 1152 44.375C1248 53.25 1344 53.25 1392 53.25H1440V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V0Z" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
