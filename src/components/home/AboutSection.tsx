import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Quote, Target, Heart, Handshake } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "Provide reliable assistance to people who wish to visit, immigrate to, study or work in Canada.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description: "Trustworthy and Honest are the words we wish our clients to use when they refer us.",
    },
    {
      icon: Handshake,
      title: "Our Promise",
      description: "Every client deserves to be treated fairly, with respect, by those entrusted to help them.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-secondary pattern-maple" ref={ref}>
      <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-gold mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* <div className="bg-card rounded-2xl p-8 shadow-card">
              <p className="text-lg text-foreground leading-relaxed mb-6">
                <span style={{ fontFamily: "'Athiti', sans-serif", fontWeight: 600 }} className="text-xl text-primary"><span className="lowercase">one</span>-<span className="uppercase">EKA</span> Solutions</span>{" "}
                holds the Canadian Incorporation Number <span className="font-semibold text-accent">724329008RC0001</span>
              </p>
              
              <div className="border-l-4 border-gold pl-6 py-2 bg-gold/5 rounded-r-lg">
                <p className="text-2xl text-foreground italic">
                  "Realize Your Legacy Through Us"
                </p>
                <p className="text-sm text-muted-foreground mt-2">Our Motto</p>
              </div>
            </div>*/}

            <div className="bg-card rounded-2xl p-8 shadow-card">
              <h3 className="text-xl font-bold text-foreground mb-4">Our Mission Statement</h3>
              <p className="text-muted-foreground leading-relaxed">
                It is our belief that when a person has the sincere desire to begin a new life in Canada,
                they should be able to trust those who are given the task of helping them, and be treated
                fairly, with respect. one-EKA Solutions was formed to provide reliable assistance to
                people who wish to: visit, immigrate to, study or work in, Canada. Trustworthy and Honest
                are the words that we wish our clients to use when they refer us to their family and friends.
              </p>
            </div>
            <div className="relative bg-primary rounded-2xl p-8 shadow-elegant overflow-hidden">
              <Quote className="absolute top-4 right-4 h-20 w-20 text-primary-foreground/10" />
              <div className="relative z-10">
                <p className="text-primary-foreground/90 leading-relaxed italic mb-6">
                  "As a country that is less than a superpower, Canada cannot rely on its muscle to make
                  itself heard. Our influence comes from a capacity for wisdom, from being a trusted source
                  of information, knowledge, and judgement on some of the most difficult issues facing the world."
                </p>
                <div className="border-t border-primary-foreground/20 pt-4">
                  <p className="font-semibold text-primary-foreground">Bob Rae</p>
                  <p className="text-sm text-primary-foreground/70">Former Premier of Ontario</p>
                  <p className="text-xs text-primary-foreground/50 italic">"What's Happened to Politics?"</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Values & Quote */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Values Grid */}
            <div className="grid gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="bg-card rounded-xl p-6 shadow-card card-hover flex gap-4"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote Block */}
            {/*<div className="relative bg-primary rounded-2xl p-8 shadow-elegant overflow-hidden">
              <Quote className="absolute top-4 right-4 h-20 w-20 text-primary-foreground/10" />
              <div className="relative z-10">
                <p className="text-primary-foreground/90 leading-relaxed italic mb-6">
                  "As a country that is less than a superpower, Canada cannot rely on its muscle to make
                  itself heard. Our influence comes from a capacity for wisdom, from being a trusted source
                  of information, knowledge, and judgement on some of the most difficult issues facing the world."
                </p>
                <div className="border-t border-primary-foreground/20 pt-4">
                  <p className="font-semibold text-primary-foreground">Bob Rae</p>
                  <p className="text-sm text-primary-foreground/70">Former Premier of Ontario</p>
                  <p className="text-xs text-primary-foreground/50 italic">"What's Happened to Politics?"</p>
                </div>
              </div>
            </div>*/}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
