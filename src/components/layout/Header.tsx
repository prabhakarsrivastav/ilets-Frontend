import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/#about" },
    { name: "Services", path: "/#services" },
    { name: "Assessment", path: "/assessment" },
    { name: "Contact", path: "/#contact" },
  ];

  return (
    <>
      {/* Main header */}
      <header
        className={cn(
          "fixed z-50 left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out",
          isScrolled
            ? "top-4 w-[95%] max-w-7xl rounded-2xl bg-background/80 backdrop-blur-xl shadow-lg border border-white/20"
            : cn(
                "top-0 w-full border-b border-white/10",
                isHome ? "bg-transparent" : "bg-background/80 backdrop-blur-md shadow-sm"
              )
        )}
      >
        <div className={cn(
          "w-full mx-auto px-6 md:px-8 transition-all duration-300",
          isScrolled ? "py-3" : "py-5"
        )}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src="/logo.png" alt="one-EKA Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain relative z-10" />
              </div>
              <div className="flex flex-col">
                <span className={cn(
                  "text-lg md:text-xl transition-colors",
                  isScrolled || !isHome ? "text-foreground" : "text-white"
                )} style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }}>
                  <span className="lowercase">one</span>-<span className="uppercase">EKA</span> Solutions
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className={cn(
              "hidden lg:flex items-center gap-1 p-1 rounded-full backdrop-blur-sm border",
              isScrolled || !isHome ? "bg-secondary/50 border-border/50" : "bg-background/5 border-white/5"
            )}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
                    location.pathname === link.path 
                      ? "text-primary bg-white shadow-sm" 
                      : (isScrolled || !isHome)
                        ? "text-foreground/80 hover:text-primary hover:bg-primary/5" 
                        : "text-white/90 hover:text-white hover:bg-white/10"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                asChild
                className={cn(
                  "transition-colors",
                  isScrolled || !isHome ? "text-foreground hover:bg-primary/5" : "text-white hover:bg-white/10 hover:text-white"
                )}
              >
                <Link to="/assessment">Free Assessment</Link>
              </Button>
              <Button 
                className="bg-gold hover:bg-gold/90 text-primary-foreground shadow-lg hover:shadow-gold/20 transition-all duration-300 rounded-full px-6"
                size="sm" 
                asChild
              >
                <Link to="/assessment">
                  Book Consultation
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className={cn(
                "lg:hidden p-2 rounded-full transition-colors",
                isMobileMenuOpen || isScrolled || !isHome ? "hover:bg-secondary text-foreground" : "hover:bg-white/10 text-white"
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden pt-24 px-6"
          >
            <nav className="flex flex-col gap-4">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="flex items-center justify-between text-lg font-medium py-4 border-b border-border/50 text-foreground"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col gap-4 mt-8"
              >
                <Button variant="outline" size="lg" className="w-full justify-center" asChild>
                  <Link to="/assessment" onClick={() => setIsMobileMenuOpen(false)}>
                    Free Assessment
                  </Link>
                </Button>
                <Button size="lg" className="w-full justify-center bg-gold hover:bg-gold/90 text-primary-foreground" asChild>
                  <Link to="/assessment" onClick={() => setIsMobileMenuOpen(false)}>
                    Book Consultation
                  </Link>
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
