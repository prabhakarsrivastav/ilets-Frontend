import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Building2, Users, Plane, FileCheck, ArrowRight, Zap, MapPin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: Zap,
      title: "Express Entry",
      description: "Fast-track your permanent residence through Canada's premier immigration system.",
      features: ["Federal Skilled Worker", "Federal Skilled Trades", "Canadian Experience Class"],
    },
    {
      icon: MapPin,
      title: "Provincial Nominee Program",
      description: "Get nominated by a Canadian province or territory for permanent residence.",
      features: ["Provincial Streams", "Enhanced CRS Points", "Regional Opportunities"],
    },
    {
      icon: Heart,
      title: "Sponsorship Application",
      description: "Bring your family members to Canada through sponsorship programs.",
      features: ["Spouse & Partner", "Parents & Grandparents", "Dependent Children"],
    },
    {
      icon: Briefcase,
      title: "Work in Canada",
      description: "Work permits, LMIA applications, and pathways to employment in Canada.",
      features: ["Work Permit Applications", "LMIA Processing", "Employer Support"],
    },
    {
      icon: GraduationCap,
      title: "Study in Canada",
      description: "Student visas, study permits, and guidance on Canadian educational institutions.",
      features: ["Study Permit Applications", "Institution Selection", "Post-Graduate Work Permits"],
    },
    {
      icon: Building2,
      title: "Invest in Canada",
      description: "Business immigration programs and investment opportunities.",
      features: ["Start-up Visa Program", "Business Immigration", "Investment Pathways"],
    },
    {
      icon: Users,
      title: "Family Sponsorship",
      description: "Reunite with your loved ones through family sponsorship programs.",
      features: ["Spouse Sponsorship", "Parent & Grandparent", "Dependent Children"],
    },
    {
      icon: Plane,
      title: "Visit Canada",
      description: "Tourist visas and temporary resident permits for visiting Canada.",
      features: ["Visitor Visas", "Super Visas", "Transit Visas"],
    },
    {
      icon: FileCheck,
      title: "Permanent Residence",
      description: "Express Entry, Provincial Nominee Programs, and PR pathways.",
      features: ["Express Entry", "PNP Applications", "Canadian Experience Class"],
    },
  ];

  return (
    <section id="services" className="py-24 bg-background" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Immigration Solutions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive immigration consulting services tailored to your unique journey to Canada
          </p>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              transition={{ duration: 0.5, delay: 0.1 * index, ease: "easeOut" }}
              className="group bg-card rounded-2xl p-8 shadow-card card-hover border border-border/50"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <Button size="lg" asChild className="group text-lg px-8 py-6 shadow-lg shadow-primary/20">
            <a href="http://one-ekaconsultants.ca/" target="_blank" rel="noopener noreferrer">
              Visit Our Immigration Website
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
