import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Shield, ArrowUp, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-dark text-primary-foreground relative mt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-navy-dark to-black z-0" />
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] z-0 mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_40%)] z-0" />
      
      {/* Wave Separator */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[99%] z-10 overflow-hidden leading-none">
        <svg className="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-navy-dark"></path>
        </svg>
      </div>

      {/* Decorative Maple Leaf Background */}
      <motion.div 
        className="absolute bottom-0 right-0 opacity-[0.03] pointer-events-none overflow-hidden z-0"
        animate={{ rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="600" height="600" viewBox="0 0 24 24" fill="currentColor" className="text-white transform translate-x-1/4 translate-y-1/4">
          <path d="M12.0002 21.8182C12.0002 21.8182 13.0911 20.7273 13.0911 18.5455C13.0911 16.3636 12.0002 15.2727 12.0002 15.2727C12.0002 15.2727 10.9093 16.3636 10.9093 18.5455C10.9093 20.7273 12.0002 21.8182 12.0002 21.8182ZM12.0002 2L14.182 9.63636H18.5457L15.2729 13.4545L17.4547 20.7273L12.0002 16.3636L6.54565 20.7273L8.72747 13.4545L5.45471 9.63636H9.81835L12.0002 2Z" />
        </svg>
      </motion.div>

      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 relative z-20">
        
        {/* Newsletter Section */}
        <div className="py-12 border-b border-white/10">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 shadow-2xl">
            <div className="max-w-xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Stay Updated with Immigration News</h3>
              <p className="text-primary-foreground/70">Subscribe to our newsletter for the latest updates on Canadian immigration policies and news.</p>
            </div>
            <div className="w-full md:w-auto flex-1 max-w-md">
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <Input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-gold focus:ring-gold h-12"
                />
                <Button type="submit" className="bg-gold hover:bg-gold/90 text-primary font-semibold h-12 px-6">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-lg">
                <img src="/logo.png" alt="one-EKA Logo" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }} className="text-xl tracking-wide"><span className="lowercase">one</span>-<span className="uppercase">EKA</span></h3>
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Solutions</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Trusted immigration consulting services helping individuals and families realize their Canadian dream with professional guidance and support.
            </p>
            <div className="flex items-center gap-2 text-sm font-medium text-gold bg-gold/10 w-fit px-3 py-1.5 rounded-full border border-gold/20">
              <Shield className="h-4 w-4" />
              <span>RCIC #R712724</span>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4 pt-2">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="bg-white/5 p-2.5 rounded-full hover:bg-gold hover:text-primary transition-all duration-300 group">
                  <Icon className="h-4 w-4 text-white group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/#about" },
                { name: "Our Services", path: "/#services" },
                { name: "Free Assessment", path: "/assessment" },
                { name: "Contact", path: "/#contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/70 hover:text-gold transition-all duration-300 text-sm flex items-center gap-2 group translate-x-0 hover:translate-x-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Our Services</h4>
            <ul className="space-y-3">
              {[
                "Work Permits",
                "Study Permits",
                "Immigration",
                "Investment Programs",
                "Family Sponsorship",
              ].map((service) => (
                <li key={service}>
                  <Link to="/#services" className="text-primary-foreground/70 hover:text-white transition-colors text-sm block py-1 hover:pl-2 transition-all duration-300 border-l-2 border-transparent hover:border-gold pl-0">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Contact Us</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-4 group">
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-gold group-hover:text-primary transition-all duration-300 mt-1">
                  <MapPin className="h-5 w-5" />
                </div>
                <span className="text-primary-foreground/70 text-sm leading-relaxed">
                  Toronto, Ontario<br />Canada
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-gold group-hover:text-primary transition-all duration-300">
                  <Phone className="h-5 w-5" />
                </div>
                <a href="tel:+12895964900" className="text-primary-foreground/70 hover:text-white transition-colors text-sm">
                  +1 (289) 596-4900
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-gold group-hover:text-primary transition-all duration-300">
                  <Mail className="h-5 w-5" />
                </div>
                <a href="mailto:info@one-ekasolutions.ca" className="text-primary-foreground/70 hover:text-white transition-colors text-sm">
                  info@one-ekasolutions.ca
                </a>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="p-3 rounded-lg bg-white/5 group-hover:bg-gold group-hover:text-primary transition-all duration-300 mt-1">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="text-primary-foreground/70 text-sm leading-relaxed">
                  Mon - Fri: 9:00 AM - 6:00 PM<br />
                  Sat: By Appointment
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-20 bg-black/20 backdrop-blur-xl">
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
          <p>
            © {new Date().getFullYear()} one-EKA Solutions. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
            <p className="text-xs opacity-70 border-l border-white/10 pl-6">
              Inc. No: 724329008RC0001
            </p>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-gold text-primary shadow-[0_0_20px_rgba(212,175,55,0.5)] hover:bg-white hover:text-primary transition-all duration-300 focus:outline-none"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
